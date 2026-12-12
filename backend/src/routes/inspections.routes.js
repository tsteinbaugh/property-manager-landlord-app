// Move-in and move-out inspections on a lease (Taylor, 2026-12-03; lib/inspections.js).
// Mounted at /api/leases/:leaseId/inspections; `:kind` is move-in, move-out or
// renewal (the optional walk-through before a renewal, 2026-12-05).
// Reading a draft inspection syncs it with Property Specs first, so the two
// lists stay the same: an item added in Specs (or while inspecting, through
// the Specs routes) shows up here.
const express = require("express");
const { parties } = require("../lib/leaseParties");
const crypto = require("crypto");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { settlementClosed } = require("../lib/settlement");
const { CONDITIONS, MEDIA_TYPES, KINDS, specItemsFor, planSync, carryOver, effectiveCondition, inspectionView } = require("../lib/inspections");
const { buildInspectionPdf } = require("../lib/inspectionPdf");
const { michiganTerminationChecklist } = require("../lib/writtenDocuments");
const { buildWrittenDocumentPdf } = require("../lib/writtenDocumentPdf");
const { chargeView } = require("../lib/tenantCharges");
const { RESPONDS_TO, other, filledByOf, tenantFormRequired, responseView, mayReview } = require("../lib/inspectionResponses");
const { shownToTenant } = require("../lib/portalView");

// The Specs link a maintenance request for an item gets.
const SPEC_LINK_BY_TYPE = { paint: "paintSpecId", flooring: "flooringSpecId", countertop: "countertopSpecId", backsplash: "backsplashSpecId", fixture: "fixtureId", appliance: "applianceId", exterior: "exteriorFeatureId", water: "waterFeatureId" };

// Photos are shrunk for the PDF (a phone photo is 3-5 MB) and turned upright
// from the phone's orientation tag. HEIC can't be read here (it needs a
// licensed decoder); Safari turns it into a JPEG before upload
// (frontend/src/lib/heic.js), and a HEIC photo another browser sent is listed by name.
const sharp = require("sharp");
const PDF_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const PDF_IMAGE_MAX_BYTES = 40 * 1024 * 1024;
const forPdf = (bytes) => sharp(bytes).rotate().resize(1200, 1200, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 75 }).toBuffer();
// The tenant's signed copy: a scan (PDF) or a phone photo of the pages.
const SIGNED_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/heic", "image/heif"];

const media = { orderBy: { uploadedAt: "asc" } };
// The inspection's own media are the ones on no item (a walk-through video).
// A dispute's photos are on its review, not on the item or the inspection.
const include = {
  items: { orderBy: { sortOrder: "asc" }, include: { media: { ...media, where: { reviewId: null } } } },
  media: { ...media, where: { itemId: null, reviewId: null } },
  reviews: { orderBy: { createdAt: "asc" }, include: { media } },
};
// When a photo was taken, as the browser read it from the photo's own data (2026-12-05).
const takenAtOf = (body) => (/^\d{4}-\d{2}-\d{2}T\d{2}:\d{2}(:\d{2})?$/.test(String(body?.takenAt || "")) ? String(body.takenAt) : null);
const sanitizeFileName = (name) => String(name).replace(/[^A-Za-z0-9._-]+/g, "_").slice(0, 120);

// The tenant's own part, in the portal (part 5, 2026-12-09): the same routes,
// mounted at /api/portal/rentals/:accessId/leases/:leaseId/inspections, only
// these, and only the tenant's side of each (`partyAllowed`).
// The landlord hears when the tenant returns a form or submits an answer in the portal (2026-12-11).
async function tellLandlord(req, inspection, what) {
  if (!req.portalTenant) return;
  const { notifyLandlordOfTenant } = require("../lib/notifications");
  const { INSPECTION_WHAT } = require("../lib/needsAttention");
  const anchor = { MOVE_IN: "inspection-move-in", MOVE_OUT: "inspection-move-out", TENANT_FORM: "inspection-tenant-form" }[inspection.kind];
  await notifyLandlordOfTenant(req.portalTenant.id, {
    kind: "INSPECTION_ANSWER",
    title: (name) => `${name} ${what} the ${INSPECTION_WHAT[inspection.kind] || "inspection"}.`,
    leaseId: inspection.leaseId,
    link: `/leases/${inspection.leaseId}#${anchor || "inspections"}`,
    dedupeKey: `inspection:${inspection.id}:${what}`,
  });
}

// The landlord gave the tenants something to do on an inspection, or answered
// theirs (part 2, 2026-12-11): the household hears it, once the lease and the
// inspection are ones the tenant sees in the portal.
async function tellTenants(req, inspection, what) {
  if (req.portalTenant) return;
  // Only the landlord's own steps: giving their move-in or move-out for review,
  // answering the tenant's form, replying on the tenant's answers. The landlord
  // entering the tenant's part from paper isn't news to the tenant.
  const landlordsStep = { given: inspection.kind !== "TENANT_FORM", answered: inspection.kind === "TENANT_FORM", replied: inspection.kind !== "TENANT_FORM" }[what];
  if (!landlordsStep) return;
  try {
    const lease = await prisma.lease.findUnique({ where: { id: inspection.leaseId }, include: { property: { select: { state: true } } } });
    const fresh = await prisma.inspection.findUnique({ where: { id: inspection.id } });
    if (!lease || !fresh || !shownToTenant(lease) || !tenantSees(fresh, lease.property.state)) return;
    const name = { MOVE_IN: "move-in inspection", MOVE_OUT: "move-out inspection", TENANT_FORM: "move-in inspection form" }[fresh.kind] || "inspection";
    const title = {
      given: `Your landlord gave you the ${name} to review.`,
      answered: `Your landlord answered your ${name}: see what they added.`,
      replied: `Your landlord replied on your answers to the ${name}.`,
    }[what];
    const { notifyLeaseTenants } = require("../lib/notifications");
    await notifyLeaseTenants(lease.id, { kind: what === "replied" ? "INSPECTION_REPLIED" : "INSPECTION_GIVEN", title, link: (a) => `/portal/rentals/${a.id}/inspections`, dedupeKey: `inspection:${fresh.id}:${what}` });
  } catch (e) {
    console.error("tellTenants failed", e);
  }
}

const PORTAL_ROUTES = [
  ["GET", /^\/$/],
  ["GET", /^\/(move-in|move-out|tenant-form)$/],
  ["PATCH", /^\/tenant-form\/items\/[^/]+$/],
  ["POST", /^\/tenant-form\/media(\/upload-url)?$/],
  ["DELETE", /^\/tenant-form\/media\/[^/]+$/],
  ["POST", /^\/tenant-form\/review\/give$/],
  ["PUT", /^\/(move-in|move-out|tenant-form)\/review\/items\/[^/]+$/],
  ["POST", /^\/(move-in|move-out|tenant-form)\/review\/(accept-rest|additions|submit|media|media\/upload-url)$/],
  ["PATCH", /^\/(move-in|move-out|tenant-form)\/review\/additions\/[^/]+$/],
  ["DELETE", /^\/(move-in|move-out|tenant-form)\/review\/(additions|media)\/[^/]+$/],
];

// What a tenant sees: their own move-in form, and a move-in or move-out once
// it's given to them for review (not the landlord's own record in MI, AZ, WI).
function tenantSees(inspection, state) {
  if (inspection.kind === "TENANT_FORM") return true;
  if (!["MOVE_IN", "MOVE_OUT"].includes(inspection.kind) || !inspection.givenForReviewOn) return false;
  return !(inspection.kind === "MOVE_IN" && tenantFormRequired(state));
}

function createInspectionsRoutes({ r2 = defaultR2, portal = false } = {}) {
  const router = express.Router({ mergeParams: true });

  if (portal) {
    router.use(async (req, res, next) => {
      if (!PORTAL_ROUTES.some(([method, path]) => method === req.method && path.test(req.path))) return res.status(404).json({ error: "Not found" });
      const access = await prisma.portalAccess.findUnique({ where: { id: req.params.accessId }, include: { tenant: true } });
      if (!access || access.userId !== req.currentUser.id || access.disabledAt || access.tenant.deleted) return res.status(404).json({ error: "Not found" });
      const lt = await prisma.leaseTenant.findFirst({ where: { leaseId: req.params.leaseId, tenantId: access.tenantId, role: { not: "GUARANTOR" } }, include: { lease: true } });
      if (!lt || !shownToTenant(lt.lease)) return res.status(404).json({ error: "Lease not found" });
      req.portalTenant = access.tenant;
      next();
    });
  }

  // Who may enter a party's part: in the portal only the tenant's; on the
  // landlord's page the tenant's part (from paper) only until the tenant
  // starts in the portal.
  function partyAllowed(req, res, inspection, party) {
    if (req.portalTenant && party !== "TENANT") {
      res.status(403).json({ error: "That part is the landlord's." });
      return false;
    }
    if (!req.portalTenant && party === "TENANT" && inspection.tenantPortalAt) {
      res.status(409).json({ error: "The tenant is answering in the portal, so their part is theirs to enter." });
      return false;
    }
    return true;
  }
  // The tenant's first entry in the portal.
  async function markPortal(req, inspection) {
    if (req.portalTenant && !inspection.tenantPortalAt) await prisma.inspection.update({ where: { id: inspection.id }, data: { tenantPortalAt: new Date() } });
  }
  const byTenant = (req) => (req.portalTenant ? { tenantId: req.portalTenant.id } : {});

  // The inspection as the page reads it: each photo and video with a
  // short-lived view link (the bucket is private), never its storage key.
  async function present(inspection) {
    // The signed copy's storage key stays on the server; its URL comes from /signed-url.
    const { signedDocumentKey, reviews = [], ...view } = inspectionView(inspection);
    view.signed = Boolean(signedDocumentKey);
    const owner = await prisma.lease.findUnique({ where: { id: inspection.leaseId }, select: { startDate: true, property: { select: { state: true } } } });
    view.response = responseView(inspection, owner, owner?.property?.state);
    const withUrl = async ({ documentKey, ...m }) => ({ ...m, url: await r2.getDownloadUrl(documentKey, m.fileName, 60 * 60) });
    const earlier = async (item) => (item ? { condition: item.condition, note: item.note, media: await Promise.all((item.media || []).map(withUrl)) } : null);
    const key = (i) => `${i.specType}:${i.specId}`;

    // Move-out: each item beside its move-in, the charges added for it, and
    // lessons 4 and 5 (where the touch-up paint is, how many spare flooring boxes are left).
    let moveIn = new Map();
    let charges = new Map();
    let turnover = new Map();
    // A renewal walk-through also shows each item's move-in, and the charges
    // to the tenants made from it (maintenance requests, 2026-12-05).
    if (inspection.kind === "RENEWAL") {
      const mi = await prisma.inspection.findUnique({ where: { leaseId_kind: { leaseId: inspection.leaseId, kind: "MOVE_IN" } }, include: { items: { include: { media } }, reviews: true } });
      // As both parties left it: a dispute agreed to counts (2026-12-09).
      moveIn = new Map((mi?.items || []).map((i) => [key(i), { ...i, condition: effectiveCondition(i, mi.reviews) }]));
      const requests = await prisma.maintenanceRequest.findMany({ where: { inspectionItemId: { in: inspection.items.map((i) => i.id) }, deleted: false }, include: { chargePayments: { where: { deleted: false } } }, orderBy: { createdAt: "asc" } });
      for (const r of requests) {
        const c = chargeView(r);
        charges.set(r.inspectionItemId, [...(charges.get(r.inspectionItemId) || []), { maintenanceRequestId: r.id, description: r.title, amount: c?.amount ?? null, unpaid: c?.unpaid ?? null }]);
      }
    }
    if (inspection.kind === "MOVE_OUT") {
      const mi = await prisma.inspection.findUnique({ where: { leaseId_kind: { leaseId: inspection.leaseId, kind: "MOVE_IN" } }, include: { items: { include: { media } }, reviews: true } });
      // As both parties left it: a dispute agreed to counts (2026-12-09).
      moveIn = new Map((mi?.items || []).map((i) => [key(i), { ...i, condition: effectiveCondition(i, mi.reviews) }]));
      const linked = await prisma.settlementCharge.findMany({ where: { inspectionItemId: { in: inspection.items.map((i) => i.id) } }, orderBy: { createdAt: "asc" } });
      for (const c of linked) charges.set(c.inspectionItemId, [...(charges.get(c.inspectionItemId) || []), { id: c.id, description: c.description, amount: Number(c.amount) }]);
      const ids = (type) => inspection.items.filter((i) => i.specType === type).map((i) => i.specId);
      const [paint, floors] = await Promise.all([
        prisma.paintSpec.findMany({ where: { id: { in: ids("paint") } }, select: { id: true, touchUpStorageLocation: true } }),
        prisma.flooringSpec.findMany({ where: { id: { in: ids("flooring") } }, select: { id: true, boxesLeftover: true, leftoverStorageLocation: true } }),
      ]);
      for (const p of paint) turnover.set(`paint:${p.id}`, p.touchUpStorageLocation ? `Touch-up paint: ${p.touchUpStorageLocation}` : "Touch-up paint: where it's stored isn't recorded in Property Specs");
      for (const f of floors) {
        // Lesson 5: say plainly when the spare boxes have run out.
        const count = f.boxesLeftover == null ? "not recorded in Property Specs" : f.boxesLeftover === 0 ? "none left" : `${f.boxesLeftover} ${f.boxesLeftover === 1 ? "box" : "boxes"} left`;
        const kept = f.leftoverStorageLocation && f.boxesLeftover !== 0 ? `. Kept: ${f.leftoverStorageLocation}` : "";
        turnover.set(`flooring:${f.id}`, `Spare flooring: ${count}${kept}`);
      }
    }
    // Move-in: a carried-over item shows the move-out it came from, photos included.
    const fromIds = inspection.items.map((i) => i.carriedFromItemId).filter(Boolean);
    const carried = new Map(fromIds.length ? (await prisma.inspectionItem.findMany({ where: { id: { in: fromIds } }, include: { media } })).map((i) => [i.id, i]) : []);

    // Repair requests opened from a disputed item (not a renewal walk-through,
    // whose requests are its charges).
    const repairs = new Map();
    if (inspection.kind !== "RENEWAL") {
      const rows = await prisma.maintenanceRequest.findMany({ where: { inspectionItemId: { in: inspection.items.map((i) => i.id) }, deleted: false }, select: { id: true, title: true, status: true, inspectionItemId: true } });
      for (const r of rows) repairs.set(r.inspectionItemId, [...(repairs.get(r.inspectionItemId) || []), { id: r.id, title: r.title, status: r.status }]);
    }
    // Which tenant gave each answer in the portal, by name.
    const names = new Map((await prisma.leaseTenant.findMany({ where: { leaseId: inspection.leaseId }, select: { tenant: { select: { id: true, firstName: true, lastName: true } } } })).map((lt) => [lt.tenant.id, `${lt.tenant.firstName} ${lt.tenant.lastName}`.trim()]));
    const nameOf = (id) => (id ? names.get(id) || "A former tenant" : null);
    view.response = view.response && {
      ...view.response,
      inPortal: Boolean(inspection.tenantPortalAt),
      returnedBy: nameOf(inspection.returnedByTenantId),
      responseBy: nameOf(inspection.responseByTenantId),
      replyBy: nameOf(inspection.replyByTenantId),
    };
    const out = {
      ...view,
      media: await Promise.all(view.media.map(withUrl)),
      items: await Promise.all(
        view.items.map(async ({ media: itemMedia, ...item }) => ({
          ...item,
          media: await Promise.all((itemMedia || []).map(withUrl)),
          reviews: await Promise.all(reviews.filter((r) => r.itemId === item.id).map(async ({ media: rm, ...r }) => ({ ...r, media: await Promise.all((rm || []).map(withUrl)) }))),
          ...(inspection.kind === "MOVE_OUT" ? { moveIn: await earlier(moveIn.get(key(item))), charges: charges.get(item.id) || [], turnover: turnover.get(key(item)) || null } : {}),
          ...(inspection.kind === "RENEWAL" ? { moveIn: await earlier(moveIn.get(key(item))), charges: charges.get(item.id) || [] } : {}),
          ...(item.carriedFromItemId ? { carriedFrom: await earlier(carried.get(item.carriedFromItemId)) } : {}),
          byName: nameOf(item.tenantId),
          ...(inspection.kind !== "RENEWAL" ? { repairs: repairs.get(item.id) || [] } : {}),
        })),
      ),
    };
    for (const item of out.items) for (const r of item.reviews) r.byName = nameOf(r.tenantId);
    // The tenant doesn't see the landlord's charges and turnover notes, or the
    // earlier tenant's move-out it was carried over from.
    if (portal) {
      for (const item of out.items) {
        delete item.charges;
        delete item.turnover;
        delete item.carriedFrom;
        delete item.repairs;
      }
    }
    return out;
  }

  async function leaseFor(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId } });
    // In the portal the gate above has checked the tenant is on this lease.
    if (!lease || (!req.portalTenant && lease.userId !== req.currentUser.id) || lease.deleted) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    return lease;
  }

  // The inspection for :kind, refused for changes once it's frozen. A move-out
  // inspection freezes with the settlement.
  async function inspectionFor(req, res, { write = false } = {}) {
    const lease = await leaseFor(req, res);
    if (!lease) return null;
    const kind = KINDS[req.params.kind];
    if (!kind) {
      res.status(404).json({ error: "Inspections are move-in, move-out or renewal" });
      return null;
    }
    const inspection = await prisma.inspection.findUnique({ where: { leaseId_kind: { leaseId: lease.id, kind } }, include });
    if (!inspection) {
      res.status(404).json({ error: "This lease has no inspection of that kind yet" });
      return null;
    }
    if (req.portalTenant) {
      const property = await prisma.property.findUnique({ where: { id: lease.propertyId }, select: { state: true } });
      if (!tenantSees(inspection, property.state)) {
        res.status(404).json({ error: "This inspection isn't ready for you yet." });
        return null;
      }
    }
    // The tenant's form: once the tenant fills it in the portal, it's theirs.
    if (write && kind === "TENANT_FORM" && !partyAllowed(req, res, inspection, "TENANT")) return null;
    if (write && (inspection.frozenAt || (kind === "MOVE_OUT" && (await settlementClosed(lease.id))))) {
      res.status(409).json({ error: kind === "MOVE_OUT" ? "This lease's move-out settlement is closed: the inspection can't be changed." : "The tenant signed this inspection, so it can't be changed." });
      return null;
    }
    // Once it's given for review, the ratings answered stay as they were.
    if (write && inspection.givenForReviewOn) {
      res.status(409).json({ error: "This inspection was given for review, so its ratings can't be changed. Take it back first if no one has answered yet." });
      return null;
    }
    return { lease, inspection };
  }

  async function sync(lease, inspection) {
    if (inspection.frozenAt || inspection.givenForReviewOn) return inspection;
    if (inspection.kind === "MOVE_OUT" && (await settlementClosed(lease.id))) return inspection;
    // Additions from a response aren't Specs items.
    const { add, update, remove } = planSync(inspection.items.filter((i) => !i.addedBy), await specItemsFor(prisma, lease.propertyId));
    if (!add.length && !update.length && !remove.length) return inspection;
    await prisma.$transaction([
      ...(remove.length ? [prisma.inspectionItem.deleteMany({ where: { id: { in: remove } } })] : []),
      ...update.map(({ id, ...data }) => prisma.inspectionItem.update({ where: { id }, data })),
      ...(add.length ? [prisma.inspectionItem.createMany({ data: add.map((a) => ({ ...a, inspectionId: inspection.id })) })] : []),
    ]);
    return prisma.inspection.findUnique({ where: { id: inspection.id }, include });
  }

  router.get("/", async (req, res) => {
    const lease = await leaseFor(req, res);
    if (!lease) return;
    let found = await prisma.inspection.findMany({ where: { leaseId: lease.id }, include, orderBy: { kind: "asc" } });
    if (req.portalTenant) {
      const property = await prisma.property.findUnique({ where: { id: lease.propertyId }, select: { state: true } });
      found = found.filter((i) => tenantSees(i, property.state));
    }
    const synced = [];
    for (const i of found) synced.push(await present(await sync(lease, i)));
    res.json(synced);
  });

  router.post("/", async (req, res) => {
    const lease = await leaseFor(req, res);
    if (!lease) return;
    const kind = KINDS[req.body?.kind];
    if (!kind) return res.status(400).json({ error: "kind must be move-in, move-out or renewal" });
    if (kind === "RENEWAL" && lease.stage === "DRAFT") return res.status(409).json({ error: "A renewal walk-through is for a signed lease, before it's renewed." });
    if (await prisma.inspection.findUnique({ where: { leaseId_kind: { leaseId: lease.id, kind } } })) {
      return res.status(409).json({ error: "This lease already has that inspection" });
    }
    if (kind === "MOVE_OUT" && (await settlementClosed(lease.id))) {
      return res.status(409).json({ error: "This lease's move-out settlement is closed." });
    }
    if (kind === "TENANT_FORM") {
      const property = await prisma.property.findUnique({ where: { id: lease.propertyId }, select: { state: true } });
      if (!tenantFormRequired(property.state)) return res.status(400).json({ error: "The tenant's move-in form is for places where the law has the tenant fill one in (Michigan, Arizona, Wisconsin)." });
    }
    let items = await specItemsFor(prisma, lease.propertyId);
    let carriedFromId = null;
    if (kind === "MOVE_IN") {
      // The property's last move-out, from an earlier lease.
      const last = await prisma.inspection.findFirst({
        where: { kind: "MOVE_OUT", leaseId: { not: lease.id }, lease: { propertyId: lease.propertyId, deleted: false } },
        orderBy: [{ inspectedOn: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }],
        include,
      });
      if (last) {
        // Carried over as both parties left it: a dispute agreed to counts.
        items = carryOver(items, last.items.map((i) => ({ ...i, condition: effectiveCondition(i, last.reviews) })));
        carriedFromId = last.id;
      }
    }
    // The tenant's form starts blank: the same items, no conditions (never carried over).
    const created = await prisma.inspection.create({ data: { leaseId: lease.id, kind, carriedFromId, filledBy: kind === "TENANT_FORM" ? "TENANT" : "LANDLORD", items: { create: items } }, include });
    res.status(201).json(await present(created));
  });

  router.get("/:kind", async (req, res) => {
    const found = await inspectionFor(req, res);
    if (!found) return;
    res.json(await present(await sync(found.lease, found.inspection)));
  });

  router.patch("/:kind", async (req, res) => {
    const found = await inspectionFor(req, res, { write: true });
    if (!found) return;
    const data = {};
    const body = req.body || {};
    if (body.inspectedOn !== undefined) {
      const v = body.inspectedOn || null;
      if (v !== null && (!/^\d{4}-\d{2}-\d{2}/.test(String(v)) || Number.isNaN(new Date(v).getTime()))) return res.status(400).json({ error: "inspectedOn must be a date" });
      data.inspectedOn = v === null ? null : new Date(String(v).slice(0, 10));
    }
    if (body.notes !== undefined) data.notes = String(body.notes || "").trim() || null;
    const updated = await prisma.inspection.update({ where: { id: found.inspection.id }, data, include });
    res.json(await present(updated));
  });

  // Rate an item, note it, or confirm a carried-over one as it is.
  router.patch("/:kind/items/:itemId", async (req, res) => {
    const found = await inspectionFor(req, res, { write: true });
    if (!found) return;
    const item = found.inspection.items.find((i) => i.id === req.params.itemId);
    if (!item) return res.status(404).json({ error: "Item not found on this inspection" });
    const body = req.body || {};
    const data = {};
    if (body.condition !== undefined) {
      if (body.condition !== null && body.condition !== "" && !CONDITIONS.includes(body.condition)) {
        return res.status(400).json({ error: `condition must be one of: ${CONDITIONS.join(", ")}` });
      }
      data.condition = body.condition || null;
    }
    if (body.note !== undefined) data.note = String(body.note || "").trim() || null;
    if (body.confirm === true) {
      if (!(data.condition ?? item.condition)) return res.status(400).json({ error: "Pick a condition before confirming" });
    }
    // Changing or confirming a carried-over item makes it this inspection's own.
    if (item.carriedOver && (body.confirm === true || data.condition !== undefined || data.note !== undefined)) data.carriedOver = false;
    Object.assign(data, byTenant(req));
    await markPortal(req, found.inspection);
    await prisma.inspectionItem.update({ where: { id: item.id }, data });
    res.json(await present(await prisma.inspection.findUnique({ where: { id: found.inspection.id }, include })));
  });

  // An item that needs fixing (Taylor, 2026-12-09): a maintenance request
  // linked to the item, from a dispute ("leaking on floor") or, on a move-in or
  // the tenant's form, from a rating of Damaged or Missing (the move-out has
  // "Add charge", which opens one; the renewal walk-through charges on one).
  // Opening it doesn't settle a dispute. Allowed on a frozen inspection too:
  // it changes nothing on it.
  router.post("/:kind/items/:itemId/repair", async (req, res) => {
    const found = await inspectionFor(req, res);
    if (!found) return;
    const { lease, inspection } = found;
    const item = inspection.items.find((i) => i.id === req.params.itemId);
    if (!item) return res.status(404).json({ error: "Item not found on this inspection" });
    if (inspection.kind === "RENEWAL") return res.status(400).json({ error: "On the walk-through, damage is charged on a repair request with Charge the tenants." });
    const dispute = inspection.reviews.find((r) => r.itemId === item.id && r.verdict === "DISPUTED");
    const damaged = ["MOVE_IN", "TENANT_FORM"].includes(inspection.kind) && ["DAMAGED", "MISSING"].includes(item.condition);
    if (!dispute && !damaged) return res.status(400).json({ error: "A repair request is opened here from an item disputed, or rated Damaged or Missing at move-in." });
    if (await prisma.maintenanceRequest.findFirst({ where: { inspectionItemId: item.id, deleted: false } })) return res.status(409).json({ error: "This item already has a repair request." });
    const property = await prisma.property.findUnique({ where: { id: lease.propertyId } });
    const specField = SPEC_LINK_BY_TYPE[item.specType];
    const who = dispute?.party === "TENANT" ? "tenant" : "landlord";
    const kindWords = { MOVE_IN: "move-in inspection", MOVE_OUT: "move-out inspection", TENANT_FORM: "tenant's move-in form", RENEWAL: "renewal walk-through" }[inspection.kind];
    await prisma.maintenanceRequest.create({
      data: {
        userId: lease.userId,
        entityId: property.entityId,
        propertyId: lease.propertyId,
        tenantId: dispute?.tenantId || item.tenantId || null,
        title: `${item.name} (${item.room})`,
        description: dispute
          ? `From the ${who}'s dispute on the ${kindWords}: ${dispute.note || ""}`.trim()
          : `Rated ${item.condition === "MISSING" ? "Missing" : "Damaged"} on the ${kindWords}${item.note ? `: ${item.note}` : "."}`,
        reportedBy: dispute ? `${dispute.party === "TENANT" ? "Tenant" : "Landlord"}, ${kindWords} dispute` : `${item.addedBy === "TENANT" || inspection.kind === "TENANT_FORM" ? "Tenant" : "Landlord"}, ${kindWords}`,
        ...(specField ? { [specField]: item.specId } : {}),
        inspectionItemId: item.id,
        statusChanges: { create: { toStatus: "OPEN" } },
      },
    });
    res.status(201).json(await reload(inspection));
  });

  // Damage found at the renewal walk-through, charged to the current tenants
  // (Taylor, 2026-12-05): a maintenance request for the repair carries the
  // charge, linked to the item; a new one is opened unless one is picked.
  router.post("/:kind/items/:itemId/charge", async (req, res) => {
    const found = await inspectionFor(req, res, { write: true });
    if (!found) return;
    const { lease, inspection } = found;
    if (inspection.kind !== "RENEWAL") return res.status(400).json({ error: "Charges from a move-out inspection go on the Settlement card." });
    const item = inspection.items.find((i) => i.id === req.params.itemId);
    if (!item) return res.status(404).json({ error: "Item not found on this inspection" });
    if (!["DAMAGED", "MISSING"].includes(item.condition)) return res.status(400).json({ error: "Mark the item Damaged or Missing before charging for it." });
    const { description, maintenanceRequestId } = req.body || {};
    const amount = Number(req.body?.amount);
    if (!(amount > 0)) return res.status(400).json({ error: "Enter the amount to charge." });
    const today = new Date(new Date().toISOString().slice(0, 10));
    const charge = { chargeLeaseId: lease.id, chargeAmount: Math.round(amount * 100) / 100, chargedOn: today, inspectionItemId: item.id };
    if (maintenanceRequestId) {
      const r = await prisma.maintenanceRequest.findUnique({ where: { id: maintenanceRequestId } });
      if (!r || r.deleted || r.userId !== lease.userId || r.propertyId !== lease.propertyId) return res.status(404).json({ error: "Maintenance request not found on this property" });
      if (r.chargeLeaseId && r.chargeLeaseId !== lease.id) return res.status(409).json({ error: "That repair is already charged to another lease's tenants." });
      await prisma.maintenanceRequest.update({ where: { id: r.id }, data: charge });
    } else {
      const title = String(description || "").trim() || `Repair: ${item.name}`;
      const property = await prisma.property.findUnique({ where: { id: lease.propertyId } });
      const specField = SPEC_LINK_BY_TYPE[item.specType];
      await prisma.maintenanceRequest.create({
        data: {
          userId: lease.userId,
          entityId: property.entityId,
          propertyId: lease.propertyId,
          title,
          description: [`${item.room}: ${item.name}, ${String(item.condition).toLowerCase()} at the renewal walk-through.`, item.note].filter(Boolean).join(" "),
          reportedBy: "Renewal walk-through",
          estimatedCost: charge.chargeAmount,
          ...(specField ? { [specField]: item.specId } : {}),
          statusChanges: { create: { toStatus: "OPEN" } },
          ...charge,
        },
      });
    }
    res.status(201).json(await present(await prisma.inspection.findUnique({ where: { id: inspection.id }, include })));
  });

  // Photos and videos: a presigned upload straight to R2, then a record of it.
  // `itemId` puts it on an item; without one it's on the whole inspection.
  const prefix = (lease, kind) => `leases/${lease.id}/inspections/${kind}/`;
  function checkItem(inspection, itemId, res) {
    if (itemId && !inspection.items.some((i) => i.id === itemId)) {
      res.status(404).json({ error: "Item not found on this inspection" });
      return false;
    }
    return true;
  }
  router.post("/:kind/media/upload-url", async (req, res) => {
    const found = await inspectionFor(req, res, { write: true });
    if (!found) return;
    const { fileName, contentType, itemId } = req.body || {};
    if (!fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): fileName, contentType" });
    if (!MEDIA_TYPES.includes(contentType)) return res.status(400).json({ error: `Photos and videos only: ${MEDIA_TYPES.join(", ")}` });
    if (!checkItem(found.inspection, itemId, res)) return;
    const key = `${prefix(found.lease, req.params.kind)}${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });
  router.post("/:kind/media", async (req, res) => {
    const found = await inspectionFor(req, res, { write: true });
    if (!found) return;
    const { key, fileName, contentType, itemId, sizeBytes } = req.body || {};
    if (!key || !fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): key, fileName, contentType" });
    if (!String(key).startsWith(prefix(found.lease, req.params.kind))) return res.status(400).json({ error: "Key does not belong to this inspection" });
    if (!MEDIA_TYPES.includes(contentType)) return res.status(400).json({ error: `Photos and videos only: ${MEDIA_TYPES.join(", ")}` });
    if (!checkItem(found.inspection, itemId, res)) return;
    await markPortal(req, found.inspection);
    await prisma.inspectionMedia.create({
      data: { inspectionId: found.inspection.id, itemId: itemId || null, documentKey: key, fileName: String(fileName).slice(0, 200), contentType, sizeBytes: Number.isInteger(sizeBytes) ? sizeBytes : null, takenAt: takenAtOf(req.body) },
    });
    res.status(201).json(await present(await prisma.inspection.findUnique({ where: { id: found.inspection.id }, include })));
  });
  router.delete("/:kind/media/:mediaId", async (req, res) => {
    const found = await inspectionFor(req, res, { write: true });
    if (!found) return;
    const m = await prisma.inspectionMedia.findUnique({ where: { id: req.params.mediaId } });
    if (!m || m.inspectionId !== found.inspection.id) return res.status(404).json({ error: "Photo or video not found on this inspection" });
    await prisma.inspectionMedia.delete({ where: { id: m.id } });
    await r2.deleteObject(m.documentKey);
    res.json(await present(await prisma.inspection.findUnique({ where: { id: found.inspection.id }, include })));
  });

  // ---- Responses (2026-12-05; lib/inspectionResponses.js) ----
  // The inspection for a response: move-in or move-out, never after the
  // move-out settlement closes. The signed copy doesn't stop a response: it's a
  // separate layer, and nothing it adds changes what was signed.
  async function responseFor(req, res) {
    const found = await inspectionFor(req, res);
    if (!found) return null;
    const { lease, inspection } = found;
    if (!RESPONDS_TO.includes(inspection.kind)) {
      res.status(400).json({ error: "Responses are for move-in and move-out inspections." });
      return null;
    }
    if (inspection.kind === "MOVE_IN") {
      const property = await prisma.property.findUnique({ where: { id: lease.propertyId }, select: { state: true } });
      if (tenantFormRequired(property.state)) {
        res.status(400).json({ error: "Here your move-in inspection is your own record; the tenant's say is the tenant's move-in form." });
        return null;
      }
    }
    if (inspection.kind === "MOVE_OUT" && (await settlementClosed(lease.id))) {
      res.status(409).json({ error: "This lease's move-out settlement is closed: the inspection can't be changed." });
      return null;
    }
    return found;
  }
  const reload = async (inspection) => present(await prisma.inspection.findUnique({ where: { id: inspection.id }, include }));
  const dateOrToday = (v) => {
    if (!v) return new Date(new Date().toISOString().slice(0, 10));
    if (!/^\d{4}-\d{2}-\d{2}/.test(String(v)) || Number.isNaN(new Date(v).getTime())) return null;
    return new Date(String(v).slice(0, 10));
  };

  // Given to the other party for review: starts the response window.
  router.post("/:kind/review/give", async (req, res) => {
    const found = await responseFor(req, res);
    if (!found) return;
    const { inspection } = found;
    if (!partyAllowed(req, res, inspection, filledByOf(inspection))) return;
    if (inspection.givenForReviewOn) return res.status(409).json({ error: "It was already given for review." });
    if (inspectionView(inspection).left > 0) return res.status(400).json({ error: "Rate every item before giving it for review." });
    const on = dateOrToday(req.body?.on);
    if (!on) return res.status(400).json({ error: "on must be a date" });
    // A day that hasn't come yet can't be recorded (a day's grace for time zones).
    if (on.getTime() > Date.now() + 24 * 60 * 60 * 1000) return res.status(400).json({ error: inspection.kind === "TENANT_FORM" ? "The day the tenant returned it can't be in the future." : "The day it was given can't be in the future." });
    await markPortal(req, inspection);
    await prisma.inspection.update({ where: { id: inspection.id }, data: { givenForReviewOn: on, ...(req.portalTenant ? { returnedByTenantId: req.portalTenant.id } : {}) } });
    await tellLandlord(req, inspection, "returned");
    await tellTenants(req, inspection, "given");
    res.json(await reload(inspection));
  });
  // Take it back to change it, while no one has answered.
  router.delete("/:kind/review/give", async (req, res) => {
    const found = await responseFor(req, res);
    if (!found) return;
    const { inspection } = found;
    if (!partyAllowed(req, res, inspection, filledByOf(inspection))) return;
    if (inspection.reviews.length || inspection.items.some((i) => i.addedBy) || inspection.responseSubmittedAt) return res.status(409).json({ error: "The response has started, so it can't be taken back." });
    await prisma.inspection.update({ where: { id: inspection.id }, data: { givenForReviewOn: null } });
    res.json(await reload(inspection));
  });

  // True and accurate, or disputed (a note says why). Blank clears it.
  router.put("/:kind/review/items/:itemId", async (req, res) => {
    const found = await responseFor(req, res);
    if (!found) return;
    const { inspection } = found;
    const item = inspection.items.find((i) => i.id === req.params.itemId);
    if (!item) return res.status(404).json({ error: "Item not found on this inspection" });
    // After the response, the party who filled it in answers the additions and the disputes.
    const party = item.addedBy || inspection.responseSubmittedAt ? filledByOf(inspection) : other(filledByOf(inspection));
    if (!partyAllowed(req, res, inspection, party)) return;
    const refused = mayReview(inspection, item, party);
    if (refused) return res.status(409).json({ error: refused });
    await markPortal(req, inspection);
    const { verdict } = req.body || {};
    const where = { itemId_party: { itemId: item.id, party } };
    if (!verdict) {
      const had = await prisma.inspectionReview.findUnique({ where, include: { media: true } });
      if (had) {
        await prisma.inspectionReview.delete({ where });
        await Promise.all(had.media.map((m) => r2.deleteObject(m.documentKey)));
      }
      return res.json(await reload(inspection));
    }
    if (!["ACCURATE", "DISPUTED"].includes(verdict)) return res.status(400).json({ error: "verdict must be ACCURATE or DISPUTED" });
    const note = String(req.body?.note ?? "").trim().slice(0, 4000) || null;
    if (verdict === "DISPUTED" && !note) return res.status(400).json({ error: !item.addedBy && party === filledByOf(inspection) ? "Say why you disagree in the note." : "Say what's wrong in the note." });
    // Agreeing with a dispute may correct the condition (the item's own rating stays).
    const answeringDispute = !item.addedBy && party === filledByOf(inspection);
    let agreedCondition = null;
    if (answeringDispute && verdict === "ACCURATE" && req.body?.condition) {
      if (!CONDITIONS.includes(req.body.condition)) return res.status(400).json({ error: `condition must be one of: ${CONDITIONS.join(", ")}` });
      agreedCondition = req.body.condition === item.condition ? null : req.body.condition;
    }
    // A note is needed to disagree; agreeing with a dispute may carry one too.
    const data = { verdict, note: verdict === "DISPUTED" || answeringDispute ? note : null, agreedCondition, tenantId: req.portalTenant?.id || null };
    await prisma.inspectionReview.upsert({ where, create: { inspectionId: inspection.id, itemId: item.id, party, ...data }, update: data });
    res.json(await reload(inspection));
  });
  // Everything not yet answered is true and accurate.
  router.post("/:kind/review/accept-rest", async (req, res) => {
    const found = await responseFor(req, res);
    if (!found) return;
    const { inspection } = found;
    const phaseReply = Boolean(inspection.responseSubmittedAt);
    const party = phaseReply ? filledByOf(inspection) : other(filledByOf(inspection));
    if (!partyAllowed(req, res, inspection, party)) return;
    await markPortal(req, inspection);
    const targets = inspection.items.filter((i) => (phaseReply ? i.addedBy === other(filledByOf(inspection)) : !i.addedBy));
    const done = new Set(inspection.reviews.filter((r) => r.party === party).map((r) => r.itemId));
    const open = targets.filter((i) => !done.has(i.id) && !mayReview(inspection, i, party));
    if (open.length) await prisma.inspectionReview.createMany({ data: open.map((i) => ({ inspectionId: inspection.id, itemId: i.id, party, verdict: "ACCURATE", ...byTenant(req) })) });
    res.json(await reload(inspection));
  });

  // Something the responder thinks was missed: a room, a name, a condition if
  // they'd give one, a note, then photos. Not added to Property Specs.
  function additionFields(body, res) {
    const room = String(body.room ?? "").trim().slice(0, 100);
    const name = String(body.name ?? "").trim().slice(0, 200);
    if (!room || !name) {
      res.status(400).json({ error: "Give the room and what it is." });
      return null;
    }
    if (body.condition && !CONDITIONS.includes(body.condition)) {
      res.status(400).json({ error: `condition must be one of: ${CONDITIONS.join(", ")}` });
      return null;
    }
    return { room, name, condition: body.condition || null, note: String(body.note ?? "").trim().slice(0, 4000) || null };
  }
  function additionOpen(inspection, res, req) {
    if (req && !partyAllowed(req, res, inspection, other(filledByOf(inspection)))) return false;
    if (!inspection.givenForReviewOn || inspection.responseSubmittedAt) {
      res.status(409).json({ error: inspection.responseSubmittedAt ? "The response is submitted; it can't be changed." : "Give the inspection for review first." });
      return false;
    }
    return true;
  }
  router.post("/:kind/review/additions", async (req, res) => {
    const found = await responseFor(req, res);
    if (!found) return;
    const { inspection } = found;
    if (!additionOpen(inspection, res, req)) return;
    const fields = additionFields(req.body || {}, res);
    if (!fields) return;
    await markPortal(req, inspection);
    const sortOrder = Math.max(-1, ...inspection.items.map((i) => i.sortOrder)) + 1;
    await prisma.inspectionItem.create({ data: { inspectionId: inspection.id, specType: "addition", specId: crypto.randomUUID(), addedBy: other(filledByOf(inspection)), sortOrder, ...fields, ...byTenant(req) } });
    res.status(201).json(await reload(inspection));
  });
  router.patch("/:kind/review/additions/:itemId", async (req, res) => {
    const found = await responseFor(req, res);
    if (!found) return;
    const { inspection } = found;
    const item = inspection.items.find((i) => i.id === req.params.itemId && i.addedBy);
    if (!item) return res.status(404).json({ error: "Addition not found on this inspection" });
    if (!additionOpen(inspection, res, req)) return;
    const fields = additionFields({ room: item.room, name: item.name, condition: item.condition, note: item.note, ...req.body }, res);
    if (!fields) return;
    await prisma.inspectionItem.update({ where: { id: item.id }, data: { ...fields, ...byTenant(req) } });
    res.json(await reload(inspection));
  });
  router.delete("/:kind/review/additions/:itemId", async (req, res) => {
    const found = await responseFor(req, res);
    if (!found) return;
    const { inspection } = found;
    const item = inspection.items.find((i) => i.id === req.params.itemId && i.addedBy);
    if (!item) return res.status(404).json({ error: "Addition not found on this inspection" });
    if (!additionOpen(inspection, res, req)) return;
    await prisma.inspectionItem.delete({ where: { id: item.id } });
    await Promise.all(item.media.map((m) => r2.deleteObject(m.documentKey)));
    res.json(await reload(inspection));
  });

  // Submitting locks that side: every item answered first.
  router.post("/:kind/review/submit", async (req, res) => {
    const found = await responseFor(req, res);
    if (!found) return;
    const { lease, inspection } = found;
    const view = responseView(inspection, lease, (await prisma.property.findUnique({ where: { id: lease.propertyId }, select: { state: true } })).state);
    const comments = String(req.body?.comments ?? "").trim().slice(0, 8000) || null;
    if (view.phase === "response" || view.phase === "reply") {
      if (!partyAllowed(req, res, inspection, view.phase === "response" ? view.responder : view.filledBy)) return;
      await markPortal(req, inspection);
    }
    const who = (field) => (req.portalTenant ? { [field]: req.portalTenant.id } : {});
    if (view.phase === "response") {
      if (view.responseLeft) return res.status(400).json({ error: `Answer every item first (${view.responseLeft} left).` });
      await prisma.inspection.update({ where: { id: inspection.id }, data: { responseSubmittedAt: new Date(), responseComments: comments, ...who("responseByTenantId") } });
    } else if (view.phase === "reply") {
      if (view.replyLeft) return res.status(400).json({ error: `Answer every addition first (${view.replyLeft} left).` });
      await prisma.inspection.update({ where: { id: inspection.id }, data: { replySubmittedAt: new Date(), replyComments: comments, ...who("replyByTenantId") } });
    } else {
      return res.status(409).json({ error: view.phase === "not-given" ? "Give the inspection for review first." : "Nothing is waiting for an answer." });
    }
    await tellLandlord(req, inspection, view.phase === "response" ? "answered" : "replied on");
    // The landlord answered the tenant's own form, or replied on the tenant's answers.
    await tellTenants(req, inspection, view.phase === "response" ? "answered" : "replied");
    res.json(await reload(inspection));
  });

  // Photos for an addition (while the response is open) or a dispute (while its side is open).
  function mediaTarget(inspection, body, res, req) {
    const { itemId, reviewId } = body;
    if (Boolean(itemId) === Boolean(reviewId)) {
      res.status(400).json({ error: "Give itemId (an addition) or reviewId (an answer)" });
      return null;
    }
    if (itemId) {
      const item = inspection.items.find((i) => i.id === itemId && i.addedBy);
      if (!item) {
        res.status(404).json({ error: "Addition not found on this inspection" });
        return null;
      }
      return additionOpen(inspection, res, req) ? { itemId } : null;
    }
    const review = inspection.reviews.find((r) => r.id === reviewId);
    // A photo goes with either answer (Taylor, 2026-12-05): the record of what was agreed, or what was disputed.
    if (!review) {
      res.status(404).json({ error: "Answer not found on this inspection" });
      return null;
    }
    if (!partyAllowed(req, res, inspection, review.party)) return null;
    const refused = mayReview(inspection, inspection.items.find((i) => i.id === review.itemId), review.party);
    if (refused) {
      res.status(409).json({ error: refused });
      return null;
    }
    return { reviewId };
  }
  router.post("/:kind/review/media/upload-url", async (req, res) => {
    const found = await responseFor(req, res);
    if (!found) return;
    const { fileName, contentType } = req.body || {};
    if (!fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): fileName, contentType" });
    if (!MEDIA_TYPES.includes(contentType)) return res.status(400).json({ error: `Photos and videos only: ${MEDIA_TYPES.join(", ")}` });
    if (!mediaTarget(found.inspection, req.body, res, req)) return;
    const key = `${prefix(found.lease, req.params.kind)}review/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });
  router.post("/:kind/review/media", async (req, res) => {
    const found = await responseFor(req, res);
    if (!found) return;
    const { key, fileName, contentType, sizeBytes } = req.body || {};
    if (!key || !fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): key, fileName, contentType" });
    if (!String(key).startsWith(`${prefix(found.lease, req.params.kind)}review/`)) return res.status(400).json({ error: "Key does not belong to this inspection" });
    if (!MEDIA_TYPES.includes(contentType)) return res.status(400).json({ error: `Photos and videos only: ${MEDIA_TYPES.join(", ")}` });
    const target = mediaTarget(found.inspection, req.body, res, req);
    if (!target) return;
    await prisma.inspectionMedia.create({
      data: { inspectionId: found.inspection.id, itemId: target.itemId || null, reviewId: target.reviewId || null, documentKey: key, fileName: String(fileName).slice(0, 200), contentType, sizeBytes: Number.isInteger(sizeBytes) ? sizeBytes : null, takenAt: takenAtOf(req.body) },
    });
    res.status(201).json(await reload(found.inspection));
  });
  router.delete("/:kind/review/media/:mediaId", async (req, res) => {
    const found = await responseFor(req, res);
    if (!found) return;
    const m = await prisma.inspectionMedia.findUnique({ where: { id: req.params.mediaId } });
    if (!m || m.inspectionId !== found.inspection.id || !(m.reviewId || found.inspection.items.some((i) => i.id === m.itemId && i.addedBy))) return res.status(404).json({ error: "Photo not found on this response" });
    if (!mediaTarget(found.inspection, m.reviewId ? { reviewId: m.reviewId } : { itemId: m.itemId }, res, req)) return;
    await prisma.inspectionMedia.delete({ where: { id: m.id } });
    await r2.deleteObject(m.documentKey);
    res.json(await reload(found.inspection));
  });

  // The report to print and sign (lib/inspectionPdf.js), remade each time and
  // kept at one key, so old copies don't pile up.
  router.post("/:kind/pdf", async (req, res) => {
    const found = await inspectionFor(req, res);
    if (!found) return;
    const { lease } = found;
    const inspection = await sync(lease, found.inspection);
    const view = await present(inspection);
    const full = await prisma.lease.findUnique({
      where: { id: lease.id },
      include: { property: { include: { entity: true } }, leaseTenants: { include: { tenant: true } } },
    });
    const tenants = parties(full.leaseTenants).filter((lt) => lt.role !== "GUARANTOR").map((lt) => `${lt.tenant.firstName} ${lt.tenant.lastName}`);
    const stored = [...inspection.media, ...inspection.items.flatMap((i) => i.media || []), ...(inspection.reviews || []).flatMap((r) => r.media || [])];
    const images = new Map();
    for (const m of stored) {
      if (!PDF_IMAGE_TYPES.includes(m.contentType) || (m.sizeBytes && m.sizeBytes > PDF_IMAGE_MAX_BYTES)) continue;
      try {
        images.set(m.id, await forPdf(await r2.getObject(m.documentKey)));
      } catch {
        // Unreadable: listed by name in the PDF.
      }
    }
    const pdf = await buildInspectionPdf({ inspection: view, property: full.property, entity: full.property.entity, tenants, lease: full, images, timeZone: req.body?.timeZone });
    const key = `leases/${lease.id}/inspections/${req.params.kind}/report.pdf`;
    await r2.putObject(key, pdf, "application/pdf");
    res.json({ downloadUrl: await r2.getDownloadUrl(key, `${req.params.kind}-inspection.pdf`) });
  });

  // Michigan's termination inventory checklist (Mich. Comp. Laws § 554.608(5),
  // 2026-12-05): the commencement checklist's identical form, each item with its
  // move-out condition, listing the damages the landlord claims (the
  // settlement's charges, other than a termination agreement's fees).
  router.post("/:kind/termination-checklist", async (req, res) => {
    const found = await inspectionFor(req, res);
    if (!found) return;
    const { lease, inspection } = found;
    const full = await prisma.lease.findUnique({
      where: { id: lease.id },
      include: { property: { include: { entity: true } }, leaseTenants: { include: { tenant: true } }, settlement: { include: { charges: { orderBy: { createdAt: "asc" } } } } },
    });
    if (inspection.kind !== "MOVE_OUT" || full.property.state !== "MI") return res.status(404).json({ error: "The termination inventory checklist is Michigan's, from the move-out inspection" });
    const record = await prisma.leaseTenantDocument.findUnique({ where: { leaseId_documentId: { leaseId: lease.id, documentId: "move-in-inventory-checklist-mi" } } });
    const claims = (full.settlement?.charges || []).filter((c) => !c.addendumId).map((c) => c.description);
    const doc = michiganTerminationChecklist({ moveInAnswers: record?.writtenAnswers || {}, specItems: await specItemsFor(prisma, lease.propertyId), inspection, claims });
    const tenants = parties(full.leaseTenants).filter((lt) => lt.role !== "GUARANTOR").map((lt) => `${lt.tenant.firstName} ${lt.tenant.lastName}`);
    const pdf = await buildWrittenDocumentPdf({ title: doc.title, paragraphs: doc.paragraphs, property: full.property, entity: full.property.entity, tenants, lease: full, timeZone: req.body?.timeZone });
    const key = `leases/${lease.id}/inspections/move-out/termination-checklist.pdf`;
    await r2.putObject(key, pdf, "application/pdf");
    res.json({ downloadUrl: await r2.getDownloadUrl(key, "termination-inventory-checklist.pdf"), unrated: doc.unrated });
  });

  // The signed copy freezes the inspection for good (Taylor, 2026-12-03): the
  // record the tenant signed never changes. Replacing the file (a better scan)
  // stays possible; unfreezing doesn't.
  router.post("/:kind/signed/upload-url", async (req, res) => {
    const found = await inspectionFor(req, res);
    if (!found) return;
    const { fileName, contentType } = req.body || {};
    if (!fileName || !SIGNED_TYPES.includes(contentType)) return res.status(400).json({ error: "Upload a PDF or a photo (JPEG, PNG or HEIC) of the signed report." });
    const key = `leases/${found.lease.id}/inspections/${req.params.kind}/signed-${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });

  router.post("/:kind/signed", async (req, res) => {
    const found = await inspectionFor(req, res);
    if (!found) return;
    const { lease, inspection } = found;
    const { key, fileName } = req.body || {};
    if (!key || !fileName || !key.startsWith(`leases/${lease.id}/inspections/${req.params.kind}/signed-`)) return res.status(400).json({ error: "Upload the file first." });
    if (!inspection.frozenAt && inspection.items.some((i) => !i.addedBy && (!i.condition || i.carriedOver))) {
      return res.status(400).json({ error: "Rate every item (and confirm the carried-over ones) before saving the signed copy: it freezes the inspection." });
    }
    const now = new Date();
    const updated = await prisma.inspection.update({
      where: { id: inspection.id },
      data: { signedFileName: fileName, signedDocumentKey: key, signedUploadedAt: now, frozenAt: inspection.frozenAt || now },
      include,
    });
    if (inspection.signedDocumentKey && inspection.signedDocumentKey !== key) await r2.deleteObject(inspection.signedDocumentKey);
    res.json(await present(updated));
  });

  router.get("/:kind/signed-url", async (req, res) => {
    const found = await inspectionFor(req, res);
    if (!found) return;
    if (!found.inspection.signedDocumentKey) return res.status(404).json({ error: "No signed copy uploaded" });
    res.json({ downloadUrl: await r2.getDownloadUrl(found.inspection.signedDocumentKey, found.inspection.signedFileName) });
  });

  // Started by mistake: only while it can still change. Its files go too.
  router.delete("/:kind", async (req, res) => {
    const found = await inspectionFor(req, res, { write: true });
    if (!found) return;
    const files = await prisma.inspectionMedia.findMany({ where: { inspectionId: found.inspection.id }, select: { documentKey: true } });
    await prisma.inspection.delete({ where: { id: found.inspection.id } });
    for (const f of files) await r2.deleteObject(f.documentKey);
    await r2.deleteObject(`leases/${found.lease.id}/inspections/${req.params.kind}/report.pdf`);
    res.status(204).send();
  });

  return router;
}

module.exports = createInspectionsRoutes;
