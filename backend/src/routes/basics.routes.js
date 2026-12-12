// The Move-in basics form (Taylor, 2026-12-09; lib/moveInBasics.js).
// Mounted at /api/leases/:leaseId/basics for the landlord and, with
// `portal: true`, at /api/portal/rentals/:accessId/leases/:leaseId/basics for
// the tenant, who reads it once it's given and answers it (one shared answer
// per household, each with the name of who gave it).
const express = require("express");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { parties } = require("../lib/leaseParties");
const { shownToTenant } = require("../lib/portalView");
const { BASICS, required, inUse, allowed, basicsView, basicsParagraphs } = require("../lib/moveInBasics");
const { buildWrittenDocumentPdf } = require("../lib/writtenDocumentPdf");

const PORTAL_ROUTES = [
  ["GET", /^\/$/],
  ["PUT", /^\/answers\/[^/]+$/],
  ["POST", /^\/return$/],
];
const isDay = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(new Date(v).getTime());
const serverToday = () => new Date().toISOString().slice(0, 10);
// The tenant's own calendar day, accepted within 2 days of the server's.
const clientToday = (v) => (isDay(v) && Math.abs(new Date(v).getTime() - Date.now()) < 2 * 86400000 ? v : serverToday());

function createBasicsRoutes({ r2 = defaultR2, portal = false } = {}) {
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

  const include = {
    property: true,
    leaseClauses: { select: { sourceTemplateId: true, standsInFor: true } },
    leaseTenants: { include: { tenant: true } },
    basicsForm: { include: { answers: true } },
  };
  async function load(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId }, include });
    if (!lease || lease.deleted || (!req.portalTenant && lease.userId !== req.currentUser.id)) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    // The tenant sees it only once it's given, and only while it's in use:
    // before that, reading it gives nothing and answering it is refused.
    if (req.portalTenant && (!lease.basicsForm?.givenOn || !inUse(lease))) {
      if (req.method === "GET") res.json(null);
      else res.status(404).json({ error: "Not found" });
      return null;
    }
    return lease;
  }
  async function present(lease) {
    const names = new Map(lease.leaseTenants.map((lt) => [lt.tenantId, `${lt.tenant.firstName} ${lt.tenant.lastName}`]));
    const repairs = new Map();
    const ids = (lease.basicsForm?.answers || []).map((a) => a.id);
    const rows = ids.length ? await prisma.maintenanceRequest.findMany({ where: { basicsAnswerId: { in: ids }, deleted: false }, select: { id: true, title: true, status: true, basicsAnswerId: true } }) : [];
    for (const r of rows) repairs.set(r.basicsAnswerId, [...(repairs.get(r.basicsAnswerId) || []), { id: r.id, title: r.title, status: r.status }]);
    return basicsView(lease, lease.basicsForm, { names, repairs });
  }
  const reload = async (lease) => present(await prisma.lease.findUnique({ where: { id: lease.id }, include }));
  // In the portal the tenant doesn't see the landlord's note or repair requests.
  const forTenant = (view) => {
    const { landlordNote, ...rest } = view;
    return { ...rest, items: rest.items.map(({ repairs, ...i }) => i) };
  };
  const send = async (req, res, lease, status = 200) => {
    const view = await reload(lease);
    res.status(status).json(req.portalTenant ? forTenant(view) : view);
  };
  // Answers change only until it's returned; on the landlord's page only
  // until the tenant starts in the portal.
  function open(req, res, form) {
    if (!form?.givenOn) return res.status(409).json({ error: "Give the form to the tenant first." }), false;
    if (form.returnedOn) return res.status(409).json({ error: "The form was returned; its answers stay as they are." }), false;
    if (!req.portalTenant && form.tenantPortalAt) return res.status(409).json({ error: "The tenant is filling it in in the portal, so the answers are theirs to enter." }), false;
    return true;
  }
  async function markPortal(req, form) {
    if (req.portalTenant && !form.tenantPortalAt) await prisma.moveInBasicsForm.update({ where: { id: form.id }, data: { tenantPortalAt: new Date() } });
  }

  router.get("/", async (req, res) => {
    const lease = await load(req, res);
    if (!lease) return;
    await send(req, res, lease);
  });

  // Use the form on this lease? Arkansas's defect form clause makes it a yes.
  router.put("/use", async (req, res) => {
    const lease = await load(req, res);
    if (!lease) return;
    if (typeof req.body?.use !== "boolean") return res.status(400).json({ error: "use must be true or false" });
    if (!req.body.use && required(lease)) return res.status(409).json({ error: "The lease's Move-In Defect Form clause promises this form, so it stays on." });
    if (!req.body.use && lease.basicsForm?.givenOn) return res.status(409).json({ error: "It was already given to the tenant." });
    await prisma.lease.update({ where: { id: lease.id }, data: { basicsFormOff: !req.body.use } });
    await send(req, res, lease);
  });

  // Given to the tenant: the day it was handed over (or put in the portal).
  router.post("/give", async (req, res) => {
    const lease = await load(req, res);
    if (!lease) return;
    if (!inUse(lease)) return res.status(409).json({ error: "The form is turned off for this lease." });
    if (lease.basicsForm?.givenOn) return res.status(409).json({ error: "It was already given." });
    const on = req.body?.on ?? serverToday();
    if (!isDay(on)) return res.status(400).json({ error: "on must be a date (YYYY-MM-DD)" });
    if (on > serverToday()) return res.status(400).json({ error: "The day it was given can't be in the future." });
    await prisma.moveInBasicsForm.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id, givenOn: new Date(on) }, update: { givenOn: new Date(on) } });
    // The household hears it once the lease is one they see (part 2, 2026-12-11).
    if (!req.portalTenant) {
      const { shownToTenant } = require("../lib/portalView");
      const full = await prisma.lease.findUnique({ where: { id: lease.id } });
      if (full && shownToTenant(full)) {
        const { notifyLeaseTenants } = require("../lib/notifications");
        await notifyLeaseTenants(lease.id, { kind: "INSPECTION_GIVEN", title: "Your landlord gave you the move-in basics form: say whether the water, power, heat and the rest work.", link: (a) => `/portal/rentals/${a.id}/inspections`, dedupeKey: `basics:${lease.id}:given` });
      }
    }
    await send(req, res, lease);
  });

  // Taken back while nothing is answered.
  router.delete("/give", async (req, res) => {
    const lease = await load(req, res);
    if (!lease) return;
    const form = lease.basicsForm;
    if (!form?.givenOn) return res.status(409).json({ error: "It wasn't given." });
    if (form.answers.length || form.returnedOn) return res.status(409).json({ error: "The tenant has started answering it." });
    await prisma.moveInBasicsForm.delete({ where: { id: form.id } });
    await send(req, res, lease);
  });

  router.put("/answers/:key", async (req, res) => {
    const lease = await load(req, res);
    if (!lease) return;
    const form = lease.basicsForm;
    if (!open(req, res, form)) return;
    const { key } = req.params;
    if (!BASICS.some((b) => b.key === key)) return res.status(404).json({ error: "Unknown item." });
    await markPortal(req, form);
    const where = { formId_key: { formId: form.id, key } };
    const status = req.body?.status;
    if (status === null || status === "") {
      if (await prisma.moveInBasicsAnswer.findUnique({ where })) await prisma.moveInBasicsAnswer.delete({ where });
      return send(req, res, lease);
    }
    const refused = allowed(key, status);
    if (refused) return res.status(400).json({ error: refused });
    const note = String(req.body?.note ?? "").trim().slice(0, 2000) || null;
    const data = { status, note, tenantId: req.portalTenant?.id || null };
    await prisma.moveInBasicsAnswer.upsert({ where, create: { formId: form.id, key, ...data }, update: data });
    await send(req, res, lease);
  });

  // Returned: every item answered. In the portal the day is the tenant's own;
  // on the landlord's page, the day the paper form came back.
  router.post("/return", async (req, res) => {
    const lease = await load(req, res);
    if (!lease) return;
    const form = lease.basicsForm;
    if (!open(req, res, form)) return;
    if (form.answers.length < BASICS.length) return res.status(400).json({ error: "Answer every item first." });
    let on;
    if (req.portalTenant) on = clientToday(req.body?.on);
    else {
      on = req.body?.on ?? serverToday();
      if (!isDay(on)) return res.status(400).json({ error: "on must be a date (YYYY-MM-DD)" });
      if (on > serverToday()) return res.status(400).json({ error: "The day it came back can't be in the future." });
    }
    if (new Date(on) < new Date(form.givenOn)) return res.status(400).json({ error: "It can't come back before it was given." });
    const comments = String(req.body?.comments ?? "").trim().slice(0, 4000) || null;
    await prisma.moveInBasicsForm.update({ where: { id: form.id }, data: { returnedOn: new Date(on), returnedByTenantId: req.portalTenant?.id || null, tenantComments: comments } });
    // Returned in the portal: the landlord hears of it (2026-12-11).
    if (req.portalTenant) {
      const { notifyLandlordOfTenant } = require("../lib/notifications");
      await notifyLandlordOfTenant(req.portalTenant.id, { kind: "INSPECTION_ANSWER", title: (name) => `${name} returned the move-in basics form.`, leaseId: lease.id, link: `/leases/${lease.id}#move-in-basics`, dedupeKey: `basics:${form.id}` });
    }
    await send(req, res, lease);
  });

  // The landlord's own note, any time.
  router.patch("/note", async (req, res) => {
    const lease = await load(req, res);
    if (!lease) return;
    if (!lease.basicsForm) return res.status(409).json({ error: "Give the form to the tenant first." });
    await prisma.moveInBasicsForm.update({ where: { id: lease.basicsForm.id }, data: { landlordNote: String(req.body?.landlordNote ?? "").trim().slice(0, 4000) || null } });
    await send(req, res, lease);
  });

  // A "Not working" answer: a maintenance request for the repair, linked to it, once.
  router.post("/answers/:key/repair", async (req, res) => {
    const lease = await load(req, res);
    if (!lease) return;
    const answer = lease.basicsForm?.answers.find((a) => a.key === req.params.key);
    if (!answer || answer.status !== "NOT_WORKING") return res.status(400).json({ error: "A repair request is opened here from an item marked Not working." });
    if (await prisma.maintenanceRequest.findFirst({ where: { basicsAnswerId: answer.id, deleted: false } })) return res.status(409).json({ error: "This item already has a repair request." });
    const item = BASICS.find((b) => b.key === answer.key);
    await prisma.maintenanceRequest.create({
      data: {
        userId: lease.userId,
        entityId: lease.property.entityId,
        propertyId: lease.propertyId,
        tenantId: answer.tenantId || null,
        title: `${item.label}: not working`,
        description: `From the tenant's move-in basics form${answer.note ? `: ${answer.note}` : "."}`,
        reportedBy: "Tenant, move-in basics form",
        basicsAnswerId: answer.id,
        statusChanges: { create: { toStatus: "OPEN" } },
      },
    });
    await send(req, res, lease, 201);
  });

  // The form to print: blank to hand over on paper, or with the answers.
  router.post("/pdf", async (req, res) => {
    const lease = await load(req, res);
    if (!lease) return;
    const full = await prisma.lease.findUnique({ where: { id: lease.id }, include: { property: { include: { entity: true } }, leaseTenants: { include: { tenant: true } } } });
    const view = await present(lease);
    const tenants = parties(full.leaseTenants).filter((lt) => lt.role !== "GUARANTOR").map((lt) => `${lt.tenant.firstName} ${lt.tenant.lastName}`);
    const pdf = await buildWrittenDocumentPdf({ title: view.title, paragraphs: basicsParagraphs(view), property: full.property, entity: full.property.entity, tenants, lease: full, timeZone: req.body?.timeZone });
    const key = `leases/${lease.id}/basics/form.pdf`;
    await r2.putObject(key, pdf, "application/pdf");
    res.json({ downloadUrl: await r2.getDownloadUrl(key, view.arkansas ? "move-in-defect-form.pdf" : "move-in-basics.pdf") });
  });

  return router;
}

module.exports = createBasicsRoutes;
