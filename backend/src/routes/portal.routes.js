// The tenant's side of the tenant portal (docs/tenant-portal.md, 2026-12-08).
// Everything here reads only through the signed-in person's own PortalAccess
// rows: a tenant never reaches another tenant's or another landlord's records.
const express = require("express");
const prisma = require("../lib/prisma");
const { rentalView, fileFor } = require("../lib/portalView");
const { repairsView, createRepair, photoUploadUrl, confirmPhoto, photoFile } = require("../lib/portalRepairs");
const details = require("../lib/portalDetails");
const { openLink, publicProperty, verifiedEmail, latestConsent } = require("../lib/portal");

const DATE = /^\d{4}-\d{2}-\d{2}$/;
const text = (v, max) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);

// Before signing in: the home a link opens, or that the link no longer works.
const publicPortalRoutes = express.Router();
publicPortalRoutes.get("/:token", async (req, res) => {
  const link = await openLink(req.params.token);
  if (!link) return res.status(404).json({ error: "This link isn't active. Ask the landlord for a new one." });
  res.json({ property: publicProperty(link.property) });
});

const ACCESS_INCLUDE = {
  consents: true,
  tenant: {
    select: {
      id: true,
      firstName: true,
      lastName: true,
      applicationStatus: true,
      fromPortal: true,
      deleted: true,
      property: { select: { address1: true, address2: true, city: true, state: true, zip: true, entity: { select: { legalName: true } } } },
    },
  },
};

function rental(a) {
  const t = a.tenant;
  return {
    accessId: a.id,
    tenantId: t.id,
    name: `${t.firstName} ${t.lastName}`.trim(),
    how: a.how,
    connectedAt: a.connectedAt,
    applicationStatus: t.applicationStatus,
    fromPortal: t.fromPortal,
    property: publicProperty(t.property),
    landlordName: t.property.entity?.legalName || null,
    consent: latestConsent(a.consents),
  };
}

async function rentalsOf(userId) {
  const accesses = await prisma.portalAccess.findMany({
    where: { userId, disabledAt: null, tenant: { deleted: false } },
    include: ACCESS_INCLUDE,
    orderBy: { connectedAt: "desc" },
  });
  return accesses.map(rental);
}

function createPortalRoutes({ clerkClient, r2 = require("../lib/r2") } = {}) {
  const router = express.Router();

  router.get("/me", async (req, res) => {
    const u = req.currentUser;
    res.json({ email: u.email, name: u.name, isLandlord: u.role !== "tenant", rentals: await rentalsOf(u.id) });
  });

  // Signed in, on a property's link: the home, and whether this person is already connected there.
  router.get("/join/:token", async (req, res) => {
    const link = await openLink(req.params.token);
    if (!link) return res.status(404).json({ error: "This link isn't active. Ask the landlord for a new one." });
    const existing = await prisma.portalAccess.findFirst({
      where: { userId: req.currentUser.id, tenant: { propertyId: link.propertyId, deleted: false } },
    });
    res.json({
      property: publicProperty(link.property),
      ownProperty: link.property.userId === req.currentUser.id,
      connected: existing ? { accessId: existing.id, disabled: Boolean(existing.disabledAt) } : null,
    });
  });

  // Coming in through a property's link: connect to the tenant already on file
  // with this verified e-mail, or become a new Pending (prospective) tenant.
  router.post("/join/:token", async (req, res) => {
    const link = await openLink(req.params.token);
    if (!link) return res.status(404).json({ error: "This link isn't active. Ask the landlord for a new one." });
    const property = link.property;
    if (property.userId === req.currentUser.id) return res.status(400).json({ error: "This is one of your own properties." });

    const firstName = text(req.body?.firstName, 100);
    const lastName = text(req.body?.lastName, 100);
    const phone = text(req.body?.phone, 40);
    const message = text(req.body?.message, 2000);
    const moveInDate = req.body?.moveInDate || null;
    const consented = req.body?.consented;
    if (!firstName || !lastName) return res.status(400).json({ error: "First and last name are required." });
    if (moveInDate !== null && !(typeof moveInDate === "string" && DATE.test(moveInDate))) return res.status(400).json({ error: "moveInDate must be a date (YYYY-MM-DD)." });
    if (typeof consented !== "boolean") return res.status(400).json({ error: "Answer whether you agree to receive documents electronically (yes or no)." });

    const existing = await prisma.portalAccess.findFirst({
      where: { userId: req.currentUser.id, tenant: { propertyId: property.id, deleted: false } },
      include: ACCESS_INCLUDE,
    });
    if (existing?.disabledAt) return res.status(403).json({ error: "The landlord has turned off your portal access for this home." });
    if (existing) return res.json(rental(existing));

    const intake = { firstName, lastName, phone, moveInDate, message };
    const { email, verified } = await verifiedEmail(clerkClient, req.currentUser.clerkId);
    // Only a verified e-mail connects to a record already on file.
    const match = verified
      ? await prisma.tenant.findFirst({
          where: { propertyId: property.id, deleted: false, email: { equals: email, mode: "insensitive" }, portalAccess: null },
          orderBy: { createdAt: "desc" },
        })
      : null;

    const access = await prisma.$transaction(async (tx) => {
      const tenant =
        match ||
        (await tx.tenant.create({
          data: { userId: property.userId, propertyId: property.id, firstName, lastName, phone, email: email || req.currentUser.email, fromPortal: true },
        }));
      return tx.portalAccess.create({
        data: {
          userId: req.currentUser.id,
          tenantId: tenant.id,
          how: match ? "EMAIL_MATCH" : "NEW_PROSPECT",
          portalLinkId: link.id,
          intake,
          consents: { create: { consented } },
        },
        include: ACCESS_INCLUDE,
      });
    });
    res.status(201).json(rental(access));
  });

  // Agreeing to, or withdrawing from, receiving documents electronically; every answer is kept.
  router.post("/rentals/:accessId/consent", async (req, res) => {
    if (typeof req.body?.consented !== "boolean") return res.status(400).json({ error: "consented must be true or false" });
    const access = await prisma.portalAccess.findUnique({ where: { id: req.params.accessId } });
    if (!access || access.userId !== req.currentUser.id || access.disabledAt) return res.status(404).json({ error: "Not found" });
    await prisma.portalConsent.create({ data: { accessId: access.id, consented: req.body.consented } });
    const updated = await prisma.portalAccess.findUnique({ where: { id: access.id }, include: ACCESS_INCLUDE });
    res.json(rental(updated));
  });

  // One rental's read-only page (part 2, 2026-12-09): the lease and its
  // documents, rent and charges, deposits, contacts and the property, read
  // only through this person's own access.
  async function ownAccess(req, res) {
    const access = await prisma.portalAccess.findUnique({ where: { id: req.params.accessId }, include: { tenant: true } });
    if (!access || access.userId !== req.currentUser.id || access.disabledAt || access.tenant.deleted) {
      res.status(404).json({ error: "Not found" });
      return null;
    }
    return access;
  }

  router.get("/rentals/:accessId", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    res.json(await rentalView(access));
  });

  // A file of theirs, as a short-lived download link.
  router.get("/rentals/:accessId/files/:kind/:id", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    const file = await fileFor(access, req.params.kind, req.params.id);
    if (!file) return res.status(404).json({ error: "File not found" });
    res.json({ url: await r2.getDownloadUrl(file.key, file.name) });
  });

  // My details and moving out (part 3, 2026-12-09): contact details save
  // right away; a name, birth date, occupant or pet goes to the landlord.
  const answer = (res, access) => async (r) => {
    if (r.error) return res.status(r.status || 400).json({ error: r.error });
    res.json(await details.detailsView(access));
  };
  router.get("/rentals/:accessId/details", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) res.json(await details.detailsView(access));
  });
  router.put("/rentals/:accessId/details", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) await answer(res, access)(await details.saveFields(access, req.body));
  });
  router.post("/rentals/:accessId/vehicles", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) await answer(res, access)(await details.saveVehicle(access, null, req.body));
  });
  router.put("/rentals/:accessId/vehicles/:vehicleId", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) await answer(res, access)(await details.saveVehicle(access, req.params.vehicleId, req.body));
  });
  router.delete("/rentals/:accessId/vehicles/:vehicleId", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) await answer(res, access)(await details.removeVehicle(access, req.params.vehicleId));
  });
  router.put("/rentals/:accessId/move-out", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) await answer(res, access)(await details.saveMoveOut(access, req.body));
  });
  router.post("/rentals/:accessId/requests", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) await answer(res, access)(await details.requestChange(access, req.body));
  });
  // Repair requests (part 4, 2026-12-09).
  const send = (res, out, status = 200) => (out.error ? res.status(out.status || 400).json({ error: out.error }) : res.status(status).json(out));
  router.get("/rentals/:accessId/repairs", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) res.json(await repairsView(access));
  });
  router.post("/rentals/:accessId/repairs", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) send(res, await createRepair(access, req.body), 201);
  });
  router.post("/rentals/:accessId/repairs/:repairId/photos/upload-url", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) send(res, await photoUploadUrl(access, req.params.repairId, req.body, r2));
  });
  router.post("/rentals/:accessId/repairs/:repairId/photos/confirm", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) send(res, await confirmPhoto(access, req.params.repairId, req.body), 201);
  });
  router.get("/rentals/:accessId/repairs/:repairId/photos/:photoId", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    const file = await photoFile(access, req.params.repairId, req.params.photoId);
    if (!file) return res.status(404).json({ error: "Photo not found" });
    res.json({ url: await r2.getDownloadUrl(file.key, file.name) });
  });

  router.delete("/rentals/:accessId/requests/:changeId", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) await answer(res, access)(await details.withdrawRequest(access, req.params.changeId));
  });

  return router;
}

module.exports = { createPortalRoutes, publicPortalRoutes };
