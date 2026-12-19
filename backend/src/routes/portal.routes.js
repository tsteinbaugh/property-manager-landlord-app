const crypto = require("crypto");
// The tenant's side of the tenant portal (docs/tenant-portal.md, 2026-12-08).
// Everything here reads only through the signed-in person's own PortalAccess
// rows: a tenant never reaches another tenant's or another landlord's records.
const express = require("express");
const prisma = require("../lib/prisma");
const { receiptLink } = require("../lib/receiptRequests");
const { rentalView, leaseView, fileFor, tenantLeases } = require("../lib/portalView");
const chargeQuestions = require("../lib/chargeQuestions");
const tenantNotices = require("../lib/tenantNotices");
const { noticeOpen } = require("../lib/portalView");
const { repairsView, createRepair, photoUploadUrl, confirmPhoto, photoFile } = require("../lib/portalRepairs");
const details = require("../lib/portalDetails");
const { openLink, publicProperty, verifiedEmail, latestConsent } = require("../lib/portal");
const { notifyLandlordOfTenant, notifyLeaseTenants } = require("../lib/notifications");
const { REQUEST_WHAT } = require("../lib/needsAttention");
const { tenantEmailNotice, latestAnswers } = require("../lib/emailNotices");
const { currentEmailLease } = require("../lib/portalView");

// The day, for one "updated their details" notification per tenant per day.
const today = () => new Date().toISOString().slice(0, 10);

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
    // Someone new: the landlord approves or rejects them (docs/notifications.md, 2026-12-11).
    if (!match) {
      await notifyLandlordOfTenant(access.tenantId, { kind: "PROSPECT_JOINED", title: (name) => `${name} connected through the portal link for ${property.address1}.`, dedupeKey: `prospect:${access.tenantId}` });
    }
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
    if (!access) return;
    const r = await details.saveFields(access, req.body);
    if (!r.error) await notifyLandlordOfTenant(access.tenantId, { kind: "DETAILS_SAVED", title: (name) => `${name} updated their details in the portal.`, dedupeKey: `details:${access.tenantId}:${today()}` });
    await answer(res, access)(r);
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
    if (!access) return;
    const r = await details.saveMoveOut(access, req.body);
    if (!r.error) await notifyLandlordOfTenant(access.tenantId, { kind: "DETAILS_SAVED", title: (name) => `${name} updated their moving-out plans in the portal.`, dedupeKey: `move-out-plan:${access.tenantId}:${today()}` });
    await answer(res, access)(r);
  });
  router.post("/rentals/:accessId/requests", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    const r = await details.requestChange(access, req.body);
    if (!r.error) {
      const c = await prisma.portalChange.findFirst({ where: { tenantId: access.tenantId, status: "PENDING", kind: req.body.kind }, orderBy: { createdAt: "desc" } });
      if (c) {
        await notifyLandlordOfTenant(access.tenantId, c.kind === "RECEIPT" ? {
          kind: "RECEIPT_REQUEST",
          title: (name) => `${name} asked for a receipt for the ${c.changes.what}.`,
          body: c.changes.byLaw ? "The law here requires a receipt for this payment when the tenant asks." : null,
          link: (name, t) => receiptLink(c.changes, t.propertyId),
          dedupeKey: `change:${c.id}`,
        } : {
          kind: c.kind === "PAPER_COPY" ? "PAPER_COPY_REQUEST" : "DETAILS_REQUEST",
          title: (name) => `${name} asked for ${REQUEST_WHAT[c.kind] || "a change"}.`,
          body: c.kind === "PAPER_COPY" ? c.changes?.what || null : null,
          link: `/tenants/${access.tenantId}#tenant-portal`,
          dedupeKey: `change:${c.id}`,
        });
      }
    }
    await answer(res, access)(r);
  });
  // Repair requests (part 4, 2026-12-09).
  const send = (res, out, status = 200) => (out.error ? res.status(out.status || 400).json({ error: out.error }) : res.status(status).json(out));
  router.get("/rentals/:accessId/repairs", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) res.json(await repairsView(access));
  });
  router.post("/rentals/:accessId/repairs", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    const out = await createRepair(access, req.body);
    if (out.repair) {
      const r = await prisma.maintenanceRequest.findUnique({ where: { id: out.repair.id } });
      const emergency = r?.urgency === "EMERGENCY";
      await notifyLandlordOfTenant(access.tenantId, {
        kind: emergency ? "REPAIR_EMERGENCY" : "REPAIR_REQUESTED",
        title: (name) => `${emergency ? "Emergency repair request" : "Repair request"} from ${name}: ${r?.title || "a repair"}.`,
        body: r?.description || null,
        link: `/maintenance?propertyId=${r?.propertyId || ""}`,
        dedupeKey: `repair:${out.repair.id}`,
      });
    }
    send(res, out, 201);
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

  // Visits (part 5, 2026-12-12; lib/portalVisits.js): be home, reschedule, agree or decline, Oregon's refusal.
  router.post("/rentals/:accessId/visits/:visitId/respond", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    const leases = await tenantLeases(access.tenantId);
    const ids = [];
    for (const l of leases) if ((await leaseView(l, access.tenantId)).signed) ids.push(l.id);
    const out = await require("../lib/portalVisits").respond(access, req.params.visitId, req.body, ids);
    if (out.error) return res.status(out.status || 400).json({ error: out.error });
    res.json(await rentalView({ ...access, tenant: await prisma.tenant.findUnique({ where: { id: access.tenantId } }) }));
  });

  // Colorado's question about benefits before an eviction (Legal Tracker phase 2, lib/mediation.js).
  router.post("/rentals/:accessId/benefits/:questionId", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    const ids = [];
    for (const l of await tenantLeases(access.tenantId)) if ((await leaseView(l, access.tenantId)).signed) ids.push(l.id);
    const out = await require("../lib/mediation").tenantAnswer(access, req.params.questionId, req.body, ids);
    if (out.error) return res.status(out.status || 400).json({ error: out.error });
    res.json(await rentalView({ ...access, tenant: await prisma.tenant.findUnique({ where: { id: access.tenantId } }) }));
  });

  // "Question this charge" (part 6, 2026-12-09): about a rent period, a repair
  // charge or a deposit statement line on one of this tenant's signed leases.
  router.post("/rentals/:accessId/leases/:leaseId/questions", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    const lease = (await tenantLeases(access.tenantId)).find((l) => l.id === req.params.leaseId);
    if (!lease) return res.status(404).json({ error: "Lease not found" });
    const view = await leaseView(lease, access.tenantId);
    if (!view.signed) return res.status(409).json({ error: "Questions are about the charges on a signed lease." });
    const out = await chargeQuestions.ask(view, access.tenantId, req.body);
    if (!out.error) {
      const q = await prisma.chargeQuestion.findFirst({ where: { leaseId: lease.id, tenantId: access.tenantId }, orderBy: { askedAt: "desc" } });
      if (q) await notifyLandlordOfTenant(access.tenantId, { kind: "CHARGE_QUESTION", title: (name) => `${name} asked about ${q.label}.`, body: q.question, leaseId: lease.id, link: `/leases/${lease.id}#charge-questions`, dedupeKey: `question:${q.id}` });
    }
    send(res, out, 201);
  });

  // Notice of intent to move out (part 6, Taylor 2026-12-09/10): never disabled
  // on a current lease; intent the landlord answers, with what the law asks
  // shown beside it (lib/tenantNotice.js).
  async function currentLease(req, res) {
    const access = await ownAccess(req, res);
    if (!access) return null;
    const lease = (await tenantLeases(access.tenantId)).find((l) => l.id === req.params.leaseId);
    if (!lease) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    if (!noticeOpen(lease)) {
      res.status(409).json({ error: "Notice to move out is given on your current lease, or a signed one that hasn't started." });
      return null;
    }
    return { access, lease };
  }
  router.get("/rentals/:accessId/leases/:leaseId/notice-guide", async (req, res) => {
    const found = await currentLease(req, res);
    if (!found) return;
    const given = tenantNotices.isDay(req.query.given) ? req.query.given : undefined;
    res.json(await tenantNotices.guideFor(found.lease.id, given));
  });
  router.post("/rentals/:accessId/leases/:leaseId/notices", async (req, res) => {
    const found = await currentLease(req, res);
    if (!found) return;
    const out = await tenantNotices.give(found.lease.id, found.access.tenantId, req.body, found.access);
    if (!out.error) {
      const n = await prisma.tenantNotice.findFirst({ where: { leaseId: found.lease.id, tenantId: found.access.tenantId }, orderBy: { createdAt: "desc" } });
      if (n) await notifyLandlordOfTenant(found.access.tenantId, { kind: "NOTICE_GIVEN", title: (name) => `${name} gave notice to move out.`, leaseId: found.lease.id, link: `/leases/${found.lease.id}#tenant-notices`, dedupeKey: `notice:${n.id}` });
      // The other tenants on the lease hear it (part 2, 2026-12-11), asked "Are
      // you moving out too?" when it says everyone is; never a private notice
      // (a victim protection reason stays between the tenant and the landlord).
      if (n && !n.private) {
        const others = await prisma.leaseTenant.findMany({ where: { leaseId: found.lease.id, role: { not: "GUARANTOR" }, leftOn: null, tenantId: { not: found.access.tenantId } }, include: { tenant: true } });
        if (others.length) {
          const giver = await prisma.tenant.findUnique({ where: { id: found.access.tenantId } });
          const who = [giver?.firstName, giver?.lastName].filter(Boolean).join(" ") || "Another tenant on your lease";
          const day = new Date(n.moveOutOn).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
          await notifyLeaseTenants(
            found.lease.id,
            n.everyone
              ? { kind: "COTENANT_NOTICE_ASK", title: `${who} gave notice that everyone is moving out ${day}: are you moving out too?`, link: (a) => `/portal/rentals/${a.id}#moving-out`, dedupeKey: `notice:${n.id}:others` }
              : { kind: "COTENANT_NOTICE", title: `${who} gave notice to move out ${day}.`, link: (a) => `/portal/rentals/${a.id}#moving-out`, dedupeKey: `notice:${n.id}:others` },
            { tenantIds: others.map((o) => o.tenantId) },
          );
        }
      }
    }
    send(res, out, 201);
  });
  // Another tenant on the lease: "Are you moving out too?" { movingOut }.
  router.post("/rentals/:accessId/leases/:leaseId/notices/:noticeId/reply", async (req, res) => {
    const found = await currentLease(req, res);
    if (found) send(res, await tenantNotices.reply(found.lease.id, found.access.tenantId, req.params.noticeId, req.body?.movingOut));
  });
  router.post("/rentals/:accessId/leases/:leaseId/notices/:noticeId/revoke", async (req, res) => {
    const found = await currentLease(req, res);
    if (found) send(res, await tenantNotices.revoke(found.lease.id, found.access.tenantId, req.params.noticeId));
  });

  // Rent reminders back on (part 3): the tenant's own choice, saved at once.
  router.post("/rentals/:accessId/rent-reminders/start", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) await answer(res, access)(await details.restartRentReminders(access));
  });

  // Formal notices by e-mail (2026-12-11, lib/emailNotices.js): the tenant's
  // answer on their current lease, where the law needs it or lets them ask for
  // paper. { agreed } true agrees (after the disclosures shown), false
  // refuses, withdraws or asks for paper. The landlord is told each time.
  router.post("/rentals/:accessId/email-notices", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    const { agreed } = req.body || {};
    if (typeof agreed !== "boolean") return res.status(400).json({ error: "agreed must be true or false" });
    const lease = await currentEmailLease(access.tenantId);
    const ask = lease && tenantEmailNotice(lease, access.tenantId);
    if (!ask) return res.status(409).json({ error: "Your lease doesn't use e-mail for notices." });
    if (agreed && !access.tenant.email) return res.status(400).json({ error: "Add your e-mail address under My details first." });
    if (ask.latest && ask.latest.agreed === agreed) return res.json(await rentalView(access));
    // Where the tenant confirms they can open what will be sent, a test notice (a PDF) carries a code.
    const confirmCode = agreed && ask.confirmReply ? String(crypto.randomInt(100000, 1000000)) : null;
    await prisma.emailNoticeAnswer.create({ data: { leaseId: lease.id, tenantId: access.tenantId, agreed, source: "PORTAL", email: access.tenant.email || null, shown: agreed ? ask.disclosures : null, confirmedAt: agreed && !ask.confirmReply ? new Date() : null, confirmCode } });
    const what = ask.mode === "CONSENT" ? (agreed ? "agreed to receive notices by e-mail" : ask.latest?.agreed ? "withdrew their consent to notices by e-mail; send notices on paper" : "said no to notices by e-mail; send notices on paper") : agreed ? "agreed to receive notices by e-mail again" : "asked for notices on paper instead of e-mail";
    await notifyLandlordOfTenant(access.tenantId, { kind: "EMAIL_NOTICE_ANSWER", title: (name) => `${name} ${what}.`, dedupeKey: `email-notice:${access.tenantId}:${Date.now()}`, leaseId: lease.id, link: `/leases/${lease.id}#notices` });
    res.json(await rentalView(access));
  });

  // A notice from the landlord: its PDF; the first opening is recorded (part 4, 2026-12-12).
  router.get("/rentals/:accessId/notices/:deliveryId/pdf-url", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    const d = await prisma.noticeDelivery.findUnique({ where: { id: req.params.deliveryId }, include: { sentNotice: true } });
    if (!d || d.tenantId !== access.tenantId || !d.sentNotice.pdfKey) return res.status(404).json({ error: "Notice not found" });
    if (!d.openedAt) await prisma.noticeDelivery.update({ where: { id: d.id }, data: { openedAt: new Date() } });
    res.json({ url: await r2.getDownloadUrl(d.sentNotice.pdfKey, `${d.sentNotice.title}.pdf`) });
  });

  // The test notice: a PDF with the code the tenant enters to confirm they can open notices.
  router.get("/rentals/:accessId/email-notices/test-notice", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    const lease = await currentEmailLease(access.tenantId);
    const latest = lease && latestAnswers(lease.emailNoticeAnswers)[access.tenantId];
    if (!latest?.agreed || !latest.confirmCode || latest.confirmedAt) return res.status(404).json({ error: "No test notice to open" });
    const PDFDocument = require("pdfkit");
    const doc = new PDFDocument({ size: "LETTER", margin: 72 });
    res.setHeader("Content-Type", "application/pdf");
    res.setHeader("Content-Disposition", 'inline; filename="test-notice.pdf"');
    doc.pipe(res);
    doc.fontSize(16).text("Test notice", { underline: false });
    doc.moveDown().fontSize(12).text("This is a test of how your landlord's notices will reach you. Nothing in it needs action.");
    doc.moveDown().text("Your confirmation code:");
    doc.moveDown(0.5).fontSize(28).text(latest.confirmCode);
    doc.moveDown().fontSize(12).text("Enter this code in the tenant portal, under Notices by e-mail, to finish agreeing to notices by e-mail.");
    doc.end();
  });

  router.post("/rentals/:accessId/email-notices/confirm", async (req, res) => {
    const access = await ownAccess(req, res);
    if (!access) return;
    const lease = await currentEmailLease(access.tenantId);
    const latest = lease && latestAnswers(lease.emailNoticeAnswers)[access.tenantId];
    if (!latest?.agreed || !latest.confirmCode || latest.confirmedAt) return res.status(409).json({ error: "There's nothing to confirm." });
    if (String(req.body?.code || "").trim() !== latest.confirmCode) return res.status(400).json({ error: "That code doesn't match the test notice. Open it again and check the code." });
    await prisma.emailNoticeAnswer.update({ where: { id: latest.id }, data: { confirmedAt: new Date() } });
    await notifyLandlordOfTenant(access.tenantId, { kind: "EMAIL_NOTICE_ANSWER", title: (name) => `${name} confirmed they can open notices sent by e-mail.`, dedupeKey: `email-notice-confirm:${latest.id}`, leaseId: lease.id, link: `/leases/${lease.id}#notices` });
    res.json(await rentalView(access));
  });

  router.delete("/rentals/:accessId/requests/:changeId", async (req, res) => {
    const access = await ownAccess(req, res);
    if (access) await answer(res, access)(await details.withdrawRequest(access, req.params.changeId));
  });

  return router;
}

module.exports = { createPortalRoutes, publicPortalRoutes };
