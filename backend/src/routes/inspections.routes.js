// Move-in and move-out inspections on a lease (Taylor, 2026-12-03; lib/inspections.js).
// Mounted at /api/leases/:leaseId/inspections; `:kind` is move-in, move-out or
// renewal (the optional walk-through before a renewal, 2026-12-05).
// Reading a draft inspection syncs it with Property Specs first, so the two
// lists stay the same: an item added in Specs (or while inspecting, through
// the Specs routes) shows up here.
const express = require("express");
const crypto = require("crypto");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { settlementClosed } = require("../lib/settlement");
const { CONDITIONS, MEDIA_TYPES, KINDS, specItemsFor, planSync, carryOver, inspectionView } = require("../lib/inspections");
const { buildInspectionPdf } = require("../lib/inspectionPdf");
const { michiganTerminationChecklist } = require("../lib/writtenDocuments");
const { buildWrittenDocumentPdf } = require("../lib/writtenDocumentPdf");
const { chargeView } = require("../lib/tenantCharges");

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
const include = { items: { orderBy: { sortOrder: "asc" }, include: { media } }, media: { ...media, where: { itemId: null } } };
const sanitizeFileName = (name) => String(name).replace(/[^A-Za-z0-9._-]+/g, "_").slice(0, 120);

function createInspectionsRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router({ mergeParams: true });

  // The inspection as the page reads it: each photo and video with a
  // short-lived view link (the bucket is private), never its storage key.
  async function present(inspection) {
    // The signed copy's storage key stays on the server; its URL comes from /signed-url.
    const { signedDocumentKey, ...view } = inspectionView(inspection);
    view.signed = Boolean(signedDocumentKey);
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
      const mi = await prisma.inspection.findUnique({ where: { leaseId_kind: { leaseId: inspection.leaseId, kind: "MOVE_IN" } }, include: { items: { include: { media } } } });
      moveIn = new Map((mi?.items || []).map((i) => [key(i), i]));
      const requests = await prisma.maintenanceRequest.findMany({ where: { inspectionItemId: { in: inspection.items.map((i) => i.id) }, deleted: false }, include: { chargePayments: { where: { deleted: false } } }, orderBy: { createdAt: "asc" } });
      for (const r of requests) {
        const c = chargeView(r);
        charges.set(r.inspectionItemId, [...(charges.get(r.inspectionItemId) || []), { maintenanceRequestId: r.id, description: r.title, amount: c?.amount ?? null, unpaid: c?.unpaid ?? null }]);
      }
    }
    if (inspection.kind === "MOVE_OUT") {
      const mi = await prisma.inspection.findUnique({ where: { leaseId_kind: { leaseId: inspection.leaseId, kind: "MOVE_IN" } }, include: { items: { include: { media } } } });
      moveIn = new Map((mi?.items || []).map((i) => [key(i), i]));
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

    return {
      ...view,
      media: await Promise.all(view.media.map(withUrl)),
      items: await Promise.all(
        view.items.map(async ({ media: itemMedia, ...item }) => ({
          ...item,
          media: await Promise.all((itemMedia || []).map(withUrl)),
          ...(inspection.kind === "MOVE_OUT" ? { moveIn: await earlier(moveIn.get(key(item))), charges: charges.get(item.id) || [], turnover: turnover.get(key(item)) || null } : {}),
          ...(inspection.kind === "RENEWAL" ? { moveIn: await earlier(moveIn.get(key(item))), charges: charges.get(item.id) || [] } : {}),
          ...(item.carriedFromItemId ? { carriedFrom: await earlier(carried.get(item.carriedFromItemId)) } : {}),
        })),
      ),
    };
  }

  async function leaseFor(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId } });
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) {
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
    if (write && (inspection.frozenAt || (kind === "MOVE_OUT" && (await settlementClosed(lease.id))))) {
      res.status(409).json({ error: kind === "MOVE_OUT" ? "This lease's move-out settlement is closed: the inspection can't be changed." : "The tenant signed this inspection, so it can't be changed." });
      return null;
    }
    return { lease, inspection };
  }

  async function sync(lease, inspection) {
    if (inspection.frozenAt) return inspection;
    if (inspection.kind === "MOVE_OUT" && (await settlementClosed(lease.id))) return inspection;
    const { add, update, remove } = planSync(inspection.items, await specItemsFor(prisma, lease.propertyId));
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
    const found = await prisma.inspection.findMany({ where: { leaseId: lease.id }, include, orderBy: { kind: "asc" } });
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
        items = carryOver(items, last.items);
        carriedFromId = last.id;
      }
    }
    const created = await prisma.inspection.create({ data: { leaseId: lease.id, kind, carriedFromId, items: { create: items } }, include });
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
    await prisma.inspectionItem.update({ where: { id: item.id }, data });
    res.json(await present(await prisma.inspection.findUnique({ where: { id: found.inspection.id }, include })));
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
    await prisma.inspectionMedia.create({
      data: { inspectionId: found.inspection.id, itemId: itemId || null, documentKey: key, fileName: String(fileName).slice(0, 200), contentType, sizeBytes: Number.isInteger(sizeBytes) ? sizeBytes : null },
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
    const tenants = full.leaseTenants.filter((lt) => lt.role !== "GUARANTOR").map((lt) => `${lt.tenant.firstName} ${lt.tenant.lastName}`);
    const stored = [...inspection.media, ...inspection.items.flatMap((i) => i.media || [])];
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
    const tenants = full.leaseTenants.filter((lt) => lt.role !== "GUARANTOR").map((lt) => `${lt.tenant.firstName} ${lt.tenant.lastName}`);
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
    if (!inspection.frozenAt && inspection.items.some((i) => !i.condition || i.carriedOver)) {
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
