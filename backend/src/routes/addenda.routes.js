// Addenda to a signed lease (Taylor, 2026-11-29 and 2026-12-04; lib/addenda.js).
// Mounted at /api/leases/:leaseId/addenda. Each addendum follows the lease's
// own steps: a draft (edited freely, with a preview PDF), locked for signing
// (its text frozen and the copy for signature made), and signed (the signed
// copy uploaded first; frozen forever, never deleted). Signing applies its
// effects: a termination agreement fills the Move-out card.
const express = require("express");
const crypto = require("crypto");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { settlementClosed } = require("../lib/settlement");
const { stateEducationOn } = require("../lib/clauseAbout");
const { documentTimeParts } = require("../lib/generateLeasePdf");
const { buildAddendumPdf } = require("../lib/addendumPdf");
const { KINDS, normalizeTerms, questionsLeft, addendumProblems, renderAddendum, terminationMoveOut, terminationFee, addendumEffects } = require("../lib/addenda");

const SIGNED_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const sanitizeFileName = (name) => String(name).replace(/[^A-Za-z0-9._-]+/g, "_").slice(0, 120);
const fileTime = (date, timeZone) => {
  const { day, time } = documentTimeParts(date, timeZone, "en-CA");
  return `${day} ${time.replace(":", ".")}`;
};

// The state's education beside each kind's questions.
const EDUCATION = { PET: ["pet-fees", "pet-policy"], TERMINATION: ["early-termination", "security-deposit-return"], REFUND_SPLIT: ["security-deposit-return"], CUSTOM: [] };

const leaseInclude = {
  property: { include: { entity: true } },
  leaseTenants: { include: { tenant: { include: { pets: true } } } },
  fees: true,
  deposits: { where: { type: "PET" } },
  addenda: { orderBy: { number: "asc" } },
  moveOut: true,
};

function createAddendaRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router({ mergeParams: true });

  async function loadLease(req, res, { write = false } = {}) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId }, include: leaseInclude });
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    if (write && (await settlementClosed(lease.id))) {
      res.status(409).json({ error: "This lease's move-out settlement is closed, so its addenda can't change." });
      return null;
    }
    return lease;
  }

  function findAddendum(lease, req, res) {
    const a = lease.addenda.find((x) => x.id === req.params.addendumId);
    if (!a) res.status(404).json({ error: "Addendum not found" });
    return a || null;
  }

  const petCount = (lease) => lease.leaseTenants.reduce((n, lt) => n + (lt.tenant?.pets?.length || 0), 0);
  const problemsFor = (addendum, lease) =>
    addendumProblems({ addendum, lease, property: lease.property, fees: lease.fees, petDepositHeld: lease.deposits[0]?.amountHeld ?? null, others: lease.addenda, petCount: petCount(lease) });

  function view(a, lease) {
    const draft = a.stage === "DRAFT";
    return {
      id: a.id,
      number: a.number,
      kind: a.kind,
      kindLabel: KINDS[a.kind]?.label,
      terms: a.terms,
      stage: a.stage,
      lockedAt: a.lockedAt,
      signedAt: a.signedAt,
      generatedDocumentAt: a.generatedDocumentAt,
      hasGeneratedDocument: Boolean(a.generatedDocumentKey),
      signedCopy: a.documentKey ? { fileName: a.documentFileName, uploadedAt: a.documentUploadedAt } : null,
      left: draft ? questionsLeft(a.kind, a.terms) : [],
      problems: draft ? problemsFor(a, lease) : { refuse: [], warn: [] },
      text: draft ? renderAddendum({ addendum: a, lease, entity: lease.property.entity }) : a.frozen,
      effects: addendumEffects(a, lease),
    };
  }

  function payload(lease) {
    const state = lease.property?.state;
    return {
      canAdd: lease.stage === "SIGNED",
      kinds: Object.entries(KINDS).map(([key, k]) => ({ key, label: k.label })),
      // The pets on the lease's tenants, for a pet addendum to approve.
      pets: lease.leaseTenants.flatMap((lt) => (lt.tenant?.pets || []).map((p) => ({ id: p.id, name: p.name, type: p.type, breed: p.breed, tenantId: lt.tenantId, tenantName: [lt.tenant.firstName, lt.tenant.lastName].filter(Boolean).join(" ") }))),
      tenants: lease.leaseTenants.map((lt) => ({ id: lt.tenantId, role: lt.role, name: [lt.tenant.firstName, lt.tenant.lastName].filter(Boolean).join(" ") })),
      education: state ? Object.fromEntries(Object.entries(EDUCATION).map(([k, topics]) => [k, topics.length ? stateEducationOn(state, topics) : []])) : {},
      addenda: lease.addenda.map((a) => view(a, lease)),
      // Fees from signed termination agreements, for the Settlement card's "Add charge".
      terminationFees: lease.addenda.map(terminationFee).filter(Boolean),
    };
  }

  async function send(res, leaseId, status = 200) {
    const lease = await prisma.lease.findUnique({ where: { id: leaseId }, include: leaseInclude });
    res.status(status).json(payload(lease));
  }

  router.get("/", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    res.json(payload(lease));
  });

  router.post("/", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const kind = req.body?.kind;
    if (!KINDS[kind]) return res.status(400).json({ error: `kind must be one of: ${Object.keys(KINDS).join(", ")}` });
    if (lease.stage !== "SIGNED") return res.status(409).json({ error: "An addendum changes a signed lease. Until the lease is signed, change the lease itself." });
    const number = lease.addenda.reduce((n, a) => Math.max(n, a.number), 0) + 1;
    await prisma.leaseAddendum.create({ data: { leaseId: lease.id, number, kind, terms: kind === "PET" ? { petIds: [] } : kind === "REFUND_SPLIT" ? { shares: lease.leaseTenants.filter((lt) => lt.role !== "GUARANTOR").map((lt) => ({ tenantId: lt.tenantId, percent: null })) } : {} } });
    await send(res, lease.id, 201);
  });

  router.put("/:addendumId", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.stage !== "DRAFT") return res.status(409).json({ error: a.stage === "SIGNED" ? "This addendum is signed, so it can't be changed. A further change is another addendum." : "This addendum is out for signing, so it's locked. Cancel signing to edit it." });
    const { terms, error } = normalizeTerms(a.kind, req.body || {}, a.terms || {});
    if (error) return res.status(400).json({ error });
    if (a.kind === "PET") {
      const onLease = new Set(lease.leaseTenants.flatMap((lt) => (lt.tenant?.pets || []).map((p) => p.id)));
      if ((terms.petIds || []).some((id) => !onLease.has(id))) return res.status(400).json({ error: "Pick pets belonging to this lease's tenants" });
    }
    const { refuse } = problemsFor({ ...a, terms }, lease);
    if (refuse.length) return res.status(400).json({ error: refuse.join(" ") });
    await prisma.leaseAddendum.update({ where: { id: a.id }, data: { terms } });
    await send(res, lease.id);
  });

  // A draft can be deleted; one out for signing is canceled first, and a signed one is kept for good.
  router.delete("/:addendumId", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.stage !== "DRAFT") return res.status(409).json({ error: a.stage === "SIGNED" ? "A signed addendum is kept for good." : "Cancel signing before deleting this addendum." });
    if (a.generatedDocumentKey) await r2.deleteObject(a.generatedDocumentKey);
    await prisma.leaseAddendum.delete({ where: { id: a.id } });
    await send(res, lease.id);
  });

  // What holds the PDF: questions left, or a limit the amounts break.
  function pdfHold(a, lease) {
    const left = questionsLeft(a.kind, a.terms);
    if (left.length) return `Answer every question first (${left.length} left).`;
    const { refuse } = problemsFor(a, lease);
    return refuse.length ? refuse.join(" ") : null;
  }

  router.post("/:addendumId/generate-document", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.stage !== "DRAFT") return res.status(409).json({ error: "This addendum is locked; its copy for signature is already made." });
    const hold = pdfHold(a, lease);
    if (hold) return res.status(409).json({ error: hold });
    const generatedAt = new Date();
    const pdf = await buildAddendumPdf({ rendered: renderAddendum({ addendum: a, lease, entity: lease.property.entity }), copy: "DRAFT", generatedAt, timeZone: req.body?.timeZone });
    const key = `leases/${lease.id}/addenda/${a.id}/draft-${generatedAt.getTime()}.pdf`;
    await r2.putObject(key, pdf, "application/pdf");
    if (a.generatedDocumentKey) await r2.deleteObject(a.generatedDocumentKey);
    await prisma.leaseAddendum.update({ where: { id: a.id }, data: { generatedDocumentKey: key, generatedDocumentAt: generatedAt } });
    await send(res, lease.id);
  });

  router.get("/:addendumId/generated-document-url", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (!a.generatedDocumentKey) return res.status(404).json({ error: "No PDF generated yet" });
    const name = `Addendum ${a.number}${a.stage === "DRAFT" ? ", draft" : ", for signature"}, ${fileTime(a.generatedDocumentAt, req.query.timeZone)}.pdf`;
    res.json({ downloadUrl: await r2.getDownloadUrl(a.generatedDocumentKey, name) });
  });

  router.post("/:addendumId/lock", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.stage !== "DRAFT") return res.status(409).json({ error: "This addendum is already locked." });
    if (lease.stage !== "SIGNED") return res.status(409).json({ error: "An addendum changes a signed lease. Sign the lease first." });
    const hold = pdfHold(a, lease);
    if (hold) return res.status(409).json({ error: hold });
    const lockedAt = new Date();
    const rendered = renderAddendum({ addendum: a, lease, entity: lease.property.entity });
    const pdf = await buildAddendumPdf({ rendered, copy: "FOR_SIGNATURE", generatedAt: lockedAt, timeZone: req.body?.timeZone });
    const key = `leases/${lease.id}/addenda/${a.id}/for-signature-${lockedAt.getTime()}.pdf`;
    await r2.putObject(key, pdf, "application/pdf");
    if (a.generatedDocumentKey) await r2.deleteObject(a.generatedDocumentKey);
    await prisma.leaseAddendum.update({ where: { id: a.id }, data: { stage: "OUT_FOR_SIGNING", frozen: rendered, lockedAt, generatedDocumentKey: key, generatedDocumentAt: lockedAt } });
    await send(res, lease.id);
  });

  router.post("/:addendumId/cancel-signing", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.stage !== "OUT_FOR_SIGNING") return res.status(409).json({ error: a.stage === "SIGNED" ? "A signed addendum is kept for good." : "This addendum isn't out for signing." });
    if (a.documentKey) return res.status(409).json({ error: "Remove the uploaded signed copy first." });
    if (a.generatedDocumentKey) await r2.deleteObject(a.generatedDocumentKey);
    await prisma.leaseAddendum.update({ where: { id: a.id }, data: { stage: "DRAFT", frozen: null, lockedAt: null, generatedDocumentKey: null, generatedDocumentAt: null } });
    await send(res, lease.id);
  });

  // The signed copy, same private presigned R2 pattern as every other file.
  router.post("/:addendumId/signed/upload-url", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.stage !== "OUT_FOR_SIGNING") return res.status(409).json({ error: a.stage === "SIGNED" ? "This addendum is signed; its signed copy is kept for good." : "Lock the addendum for signing first, so the signed copy matches what's locked." });
    const { fileName, contentType } = req.body || {};
    if (!fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): fileName, contentType" });
    if (!SIGNED_TYPES.includes(contentType)) return res.status(400).json({ error: "Upload a PDF or a photo (JPEG or PNG) of the signed addendum." });
    const key = `leases/${lease.id}/addenda/${a.id}/signed/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });

  router.post("/:addendumId/signed/confirm", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.stage !== "OUT_FOR_SIGNING") return res.status(409).json({ error: "Lock the addendum for signing first." });
    const { key, fileName } = req.body || {};
    if (!key || !fileName) return res.status(400).json({ error: "Missing required field(s): key, fileName" });
    if (!key.startsWith(`leases/${lease.id}/addenda/${a.id}/signed/`)) return res.status(400).json({ error: "Key does not belong to this addendum" });
    const before = a.documentKey;
    await prisma.leaseAddendum.update({ where: { id: a.id }, data: { documentKey: key, documentFileName: fileName, documentUploadedAt: new Date() } });
    if (before && before !== key) await r2.deleteObject(before);
    await send(res, lease.id, 201);
  });

  router.get("/:addendumId/signed/download-url", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (!a.documentKey) return res.status(404).json({ error: "No signed copy uploaded" });
    res.json({ downloadUrl: await r2.getDownloadUrl(a.documentKey, a.documentFileName || `Addendum ${a.number}, signed`) });
  });

  router.delete("/:addendumId/signed", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.stage === "SIGNED") return res.status(409).json({ error: "This addendum is signed; its signed copy is kept for good." });
    if (!a.documentKey) return res.status(404).json({ error: "No signed copy uploaded" });
    await r2.deleteObject(a.documentKey);
    await prisma.leaseAddendum.update({ where: { id: a.id }, data: { documentKey: null, documentFileName: null, documentUploadedAt: null } });
    await send(res, lease.id);
  });

  // Signed: frozen for good, and its terms reach the app's records. A
  // termination agreement fills the Move-out card (unless the card already
  // has another reason, which the landlord settles).
  router.post("/:addendumId/mark-signed", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.stage === "SIGNED") return res.status(409).json({ error: "This addendum is already signed." });
    if (a.stage !== "OUT_FOR_SIGNING") return res.status(409).json({ error: "Lock the addendum for signing first, so the signed copy matches what's locked." });
    if (!a.documentKey) return res.status(409).json({ error: "Upload the signed copy first." });
    const signedAt = new Date();
    const moveOut = terminationMoveOut(a, lease.moveOut, signedAt);
    await prisma.$transaction([
      prisma.leaseAddendum.update({ where: { id: a.id }, data: { stage: "SIGNED", signedAt } }),
      ...(moveOut ? [prisma.leaseMoveOut.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id, ...moveOut }, update: moveOut })] : []),
    ]);
    await send(res, lease.id);
  });

  // A signed pet addendum's deposit, once paid (backlog, addenda (b), 2026-12-05):
  // recorded under Deposits held, added to the lease's pet deposit. Once only.
  router.post("/:addendumId/record-deposit", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    const t = a.terms || {};
    if (a.kind !== "PET" || a.stage !== "SIGNED" || t.petDepositCharged !== true || !(t.petDepositAmount > 0)) return res.status(409).json({ error: "Only a signed pet addendum with a pet deposit has one to record." });
    if (t.depositRecordedOn) return res.status(409).json({ error: "This addendum's deposit is already recorded under Deposits held." });
    const on = String(req.body?.receivedOn || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(on) || Number.isNaN(new Date(on).getTime())) return res.status(400).json({ error: "receivedOn must be a date" });
    const amount = Number(t.petDepositAmount);
    const held = lease.deposits[0];
    await prisma.$transaction([
      held
        ? prisma.deposit.update({ where: { id: held.id }, data: { amountHeld: Math.round((Number(held.amountHeld) + amount) * 100) / 100 } })
        : prisma.deposit.create({ data: { userId: lease.userId, entityId: lease.property.entityId, propertyId: lease.propertyId, leaseId: lease.id, type: "PET", amountHeld: amount, dateReceived: new Date(on) } }),
      prisma.leaseAddendum.update({ where: { id: a.id }, data: { terms: { ...t, depositRecordedOn: on } } }),
    ]);
    await send(res, lease.id);
  });

  return router;
}

module.exports = createAddendaRoutes;
