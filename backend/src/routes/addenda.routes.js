// Addenda to a signed lease (Taylor, 2026-11-29 and 2026-12-04; lib/addenda.js).
// Mounted at /api/leases/:leaseId/addenda. Each addendum follows the lease's
// own steps: a draft (edited freely, with a preview PDF), locked for signing
// (its text frozen and the copy for signature made), and signed (the signed
// copy uploaded first; frozen forever, never deleted). Signing applies its
// effects: a termination agreement fills the Move-out card.
const express = require("express");
const crypto = require("crypto");
const { paymentMethodFields } = require("../lib/paymentMethods");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { settlementClosed } = require("../lib/settlement");
const { stateEducationOn } = require("../lib/clauseAbout");
const { documentTimeParts } = require("../lib/generateLeasePdf");
const { buildAddendumPdf } = require("../lib/addendumPdf");
const { KINDS, kindsFor, victimOnMoveOut, normalizeTerms, questionsLeft, addendumProblems, renderAddendum, terminationMoveOut, terminationFee, victimMoveOut, victimCharge, addendumEffects, tenantChange } = require("../lib/addenda");
const { victimRule, victimOutcome, othersWhoStay } = require("../lib/victimNotice");
const { parties, changeLine } = require("../lib/leaseParties");

const SIGNED_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const sanitizeFileName = (name) => String(name).replace(/[^A-Za-z0-9._-]+/g, "_").slice(0, 120);
const fileTime = (date, timeZone) => {
  const { day, time } = documentTimeParts(date, timeZone, "en-CA");
  return `${day} ${time.replace(":", ".")}`;
};

// The state's education beside each kind's questions.
const EDUCATION = {
  PET: ["pet-fees", "pet-policy"],
  TERMINATION: ["early-termination", "security-deposit-return"],
  REFUND_SPLIT: ["security-deposit-return"],
  ADD_TENANT: ["cotenant-add", "cotenant-deposit-share"],
  RELEASE_TENANT: ["cotenant-release", "cotenant-deposit-share"],
  EMAIL_NOTICES: ["notice-delivery-methods"],
  VICTIM_NOTICE: ["dv-lease-termination", "dv-qualifying-documents", "dv-confidentiality", "dv-deposit-timing", "dv-lockchange"],
  CUSTOM: [],
};
const fullName = (t) => [t?.firstName, t?.lastName].filter(Boolean).join(" ");

const leaseInclude = {
  property: { include: { entity: true } },
  // A fixed order (primary first, then as added), so names list the same way every time.
  leaseTenants: { orderBy: [{ role: "asc" }, { id: "asc" }], include: { tenant: { include: { pets: true } } } },
  fees: true,
  deposits: true,
  addenda: { orderBy: { number: "asc" } },
  moveOut: true,
};

function createAddendaRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router({ mergeParams: true });

  // The lease, with the tenants its add-a-tenant addenda name (not yet on it)
  // and the property's other tenants who could join.
  async function loadFull(leaseId) {
    const lease = await prisma.lease.findUnique({ where: { id: leaseId }, include: leaseInclude });
    if (!lease) return null;
    const ids = [...new Set(lease.addenda.filter((a) => a.kind === "ADD_TENANT" && a.terms?.tenantId).map((a) => a.terms.tenantId))];
    const named = ids.length ? await prisma.tenant.findMany({ where: { id: { in: ids } }, include: { pets: true } }) : [];
    lease.people = new Map(named.map((t) => [t.id, t]));
    const onLease = new Set(lease.leaseTenants.map((lt) => lt.tenantId));
    lease.candidates = (await prisma.tenant.findMany({ where: { propertyId: lease.propertyId, deleted: false }, orderBy: [{ lastName: "asc" }, { firstName: "asc" }] }))
      .filter((t) => !onLease.has(t.id))
      .map((t) => ({ id: t.id, name: fullName(t), approved: t.applicationStatus === "APPROVED", status: t.applicationStatus }));
    return lease;
  }

  async function loadLease(req, res, { write = false } = {}) {
    const lease = await loadFull(req.params.leaseId);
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

  const petCount = (lease) => parties(lease.leaseTenants).reduce((n, lt) => n + (lt.tenant?.pets?.length || 0), 0);
  const held = (lease, type) => lease.deposits.find((d) => d.type === type)?.amountHeld ?? null;
  const newTenantOf = (a, lease) => (a.kind === "ADD_TENANT" && a.terms?.tenantId ? lease.people?.get(a.terms.tenantId) || null : null);
  // { refuse, warn, hold }: refuse stops saving; hold only stops the PDF.
  const problemsFor = (addendum, lease) => {
    const p = addendumProblems({ addendum, lease, property: lease.property, fees: lease.fees, petDepositHeld: held(lease, "PET"), securityHeld: held(lease, "SECURITY"), others: lease.addenda, petCount: petCount(lease), newTenant: newTenantOf(addendum, lease) });
    return { refuse: p.refuse || [], warn: p.warn || [], hold: p.hold || [] };
  };
  const render = (a, lease) => renderAddendum({ addendum: a, lease, entity: lease.property.entity, newTenant: newTenantOf(a, lease) });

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
      recordOnly: Boolean(KINDS[a.kind]?.recordOnly),
      left: draft ? questionsLeft(a.kind, a.terms, lease) : [],
      problems: draft || a.kind === "VICTIM_NOTICE" ? (({ refuse, warn, hold }) => ({ refuse: [...refuse, ...hold], warn }))(problemsFor(a, lease)) : { refuse: [], warn: [] },
      // A recorded victim notice keeps reading live: its later answers (the
      // document, the losses statement) change what it says.
      text: draft || a.kind === "VICTIM_NOTICE" ? render(a, lease) : a.frozen,
      outcome: a.kind === "VICTIM_NOTICE" ? victimOutcome(a, lease) : null,
      effects: addendumEffects(a, lease),
    };
  }

  function payload(lease) {
    const state = lease.property?.state;
    return {
      canAdd: lease.stage === "SIGNED",
      // The e-mail notices addendum may be signed with the lease (2026-12-11).
      canAddEmailNotices: kindsFor(state, lease).some(([k]) => k === "EMAIL_NOTICES") && !lease.addenda.some((a) => a.kind === "EMAIL_NOTICES" && a.stage !== "SIGNED"),
      kinds: kindsFor(state, lease).map(([key, k]) => ({ key, label: k.label })),
      // The place's victim protection rule, for the notice's questions.
      // Each route's version too (variants: the law's second routes), picked by the notice's answer.
      victim: victimRule(state) ? (({ law, proofs, proofsHelp = null, proofNotes = {}, proofLater = null, allLeave = false, charge = null, fullDepositIfResponsibleOnLease = false, actDate = null, collectionsNoticeDays = null, variants = null }) => ({ law, proofs, proofsHelp, proofNotes, proofLater, allLeave, charge, fullDepositIfResponsibleOnLease, actDate, collectionsNoticeDays, variants: variants && Object.fromEntries(Object.entries(variants).map(([k, v]) => [k, { label: v.label, rule: (({ law: l, proofs: p, proofsHelp: h, proofNotes: n, proofLater: pl, charge: c }) => ({ law: l, proofs: p, proofsHelp: h, proofNotes: n, proofLater: pl, charge: c }))(v.rule) }])) }))(victimRule(state)) : null,
      // The pets on the lease's tenants, for a pet addendum to approve.
      pets: parties(lease.leaseTenants).flatMap((lt) => (lt.tenant?.pets || []).map((p) => ({ id: p.id, name: p.name, type: p.type, breed: p.breed, tenantId: lt.tenantId, tenantName: [lt.tenant.firstName, lt.tenant.lastName].filter(Boolean).join(" ") }))),
      // Everyone still bound by the lease, with when they joined or left.
      tenants: parties(lease.leaseTenants).map((lt) => ({ id: lt.tenantId, role: lt.role, name: fullName(lt.tenant), leftOn: lt.leftOn, changes: changeLine(lt, lease.addenda) })),
      // The property's tenants not on the lease, for "Add a tenant".
      candidates: lease.candidates || [],
      securityHeld: held(lease, "SECURITY"),
      // Every name an addendum may mention, those who left included.
      names: Object.fromEntries([...lease.leaseTenants.map((lt) => [lt.tenantId, fullName(lt.tenant)]), ...[...(lease.people || new Map()).values()].map((t) => [t.id, fullName(t)])]),
      education: state ? Object.fromEntries(Object.entries(EDUCATION).map(([k, topics]) => [k, topics.length ? stateEducationOn(state, topics) : []])) : {},
      addenda: lease.addenda.map((a) => view(a, lease)),
      // Fees from signed termination agreements, for the Settlement card's "Add charge".
      terminationFees: [...lease.addenda.map(terminationFee), ...lease.addenda.map((a) => victimCharge(a, lease))].filter(Boolean),
    };
  }

  async function send(res, leaseId, status = 200) {
    res.status(status).json(payload(await loadFull(leaseId)));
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
    // A victim protection notice: on the Addenda card while others stay, from
    // the Move-out card for the only tenant (who is then filled in).
    const soleVictim = kind === "VICTIM_NOTICE" && victimOnMoveOut(lease.property?.state, lease);
    if (kind === "EMAIL_NOTICES" && !kindsFor(lease.property?.state, lease).some(([k]) => k === kind)) return res.status(400).json({ error: "Answer Yes to \"Will you and the tenants send notices to each other by e-mail?\" under Where notices go first." });
    if (!soleVictim && !kindsFor(lease.property?.state, lease).some(([k]) => k === kind)) {
      return res.status(400).json({ error: kind === "VICTIM_NOTICE" && victimRule(lease.property?.state) ? "No tenant is left on this lease to give the notice." : "This place's victim protection rules aren't in the app yet; use the Move-out card's \"Tenant used a legal right\"." });
    }
    // The only tenant's notice goes with the Move-out card, which records any lease's move-out.
    if (kind === "EMAIL_NOTICES" && lease.addenda.some((a) => a.kind === "EMAIL_NOTICES" && a.stage !== "SIGNED")) return res.status(409).json({ error: "This lease's e-mail notices addendum is already started." });
    if (lease.stage !== "SIGNED" && !soleVictim && !KINDS[kind].anyStage) return res.status(409).json({ error: "An addendum changes a signed lease. Until the lease is signed, change the lease itself." });
    if (soleVictim && lease.addenda.some((a) => a.kind === "VICTIM_NOTICE" && a.stage === "DRAFT")) return res.status(409).json({ error: "The tenant's notice is already started on the Move-out card." });
    // A record (never signed or shown to anyone) takes no addendum number, so
    // the addenda the tenants see aren't numbered around it.
    const number = KINDS[kind].recordOnly ? 0 : lease.addenda.filter((a) => !KINDS[a.kind]?.recordOnly).reduce((n, a) => Math.max(n, a.number), 0) + 1;
    // Filled in only when there's one tenant to pick (where the law ends the lease for all, there may be more).
    const sole = soleVictim && othersWhoStay(lease, null).length === 1 ? othersWhoStay(lease, null)[0] : null;
    await prisma.leaseAddendum.create({ data: { leaseId: lease.id, number, kind, terms: kind === "PET" ? { petIds: [] } : kind === "REFUND_SPLIT" ? { shares: parties(lease.leaseTenants).filter((lt) => lt.role !== "GUARANTOR").map((lt) => ({ tenantId: lt.tenantId, percent: null })) } : sole ? { tenantId: sole.tenantId } : {} } });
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
    if (a.kind === "ADD_TENANT" && terms.tenantId && terms.tenantId !== a.terms?.tenantId) {
      const t = await prisma.tenant.findUnique({ where: { id: terms.tenantId }, include: { pets: true } });
      if (!t || t.userId !== req.currentUser.id) return res.status(400).json({ error: "Pick a tenant who applied for this property." });
      lease.people.set(t.id, t);
    }
    if (a.kind === "PET") {
      const onLease = new Set(parties(lease.leaseTenants).flatMap((lt) => (lt.tenant?.pets || []).map((p) => p.id)));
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
    if (a.stage !== "DRAFT") return res.status(409).json({ error: a.stage === "SIGNED" ? (KINDS[a.kind]?.recordOnly ? "A recorded notice is kept for good." : "A signed addendum is kept for good.") : "Cancel signing before deleting this addendum." });
    if (a.generatedDocumentKey) await r2.deleteObject(a.generatedDocumentKey);
    if (a.documentKey) await r2.deleteObject(a.documentKey);
    await prisma.leaseAddendum.delete({ where: { id: a.id } });
    await send(res, lease.id);
  });

  // What holds the PDF: questions left, or a limit the amounts break.
  function pdfHold(a, lease) {
    if (KINDS[a.kind]?.recordOnly) return "This is your record of the tenant's notice: it's recorded, never printed or signed.";
    const left = questionsLeft(a.kind, a.terms, lease);
    if (left.length) return `Answer every question first (${left.length} left).`;
    const { refuse, hold } = problemsFor(a, lease);
    return refuse.length || hold.length ? [...refuse, ...hold].join(" ") : null;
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
    const pdf = await buildAddendumPdf({ rendered: render(a, lease), copy: "DRAFT", generatedAt, timeZone: req.body?.timeZone });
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
    if (lease.stage !== "SIGNED" && !KINDS[a.kind]?.anyStage) return res.status(409).json({ error: "An addendum changes a signed lease. Sign the lease first." });
    const hold = pdfHold(a, lease);
    if (hold) return res.status(409).json({ error: hold });
    const lockedAt = new Date();
    const rendered = render(a, lease);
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
    // Who's on the lease may have changed since it was locked.
    if (a.kind === "ADD_TENANT" || a.kind === "RELEASE_TENANT") {
      const { refuse, hold } = problemsFor(a, lease);
      if (refuse.length || hold.length) return res.status(409).json({ error: [...refuse, ...hold].join(" ") });
    }
    const signedAt = new Date();
    const moveOut = terminationMoveOut(a, lease.moveOut, signedAt);
    const change = tenantChange(a, lease);
    await prisma.$transaction([
      prisma.leaseAddendum.update({ where: { id: a.id }, data: { stage: "SIGNED", signedAt } }),
      ...(moveOut ? [prisma.leaseMoveOut.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id, ...moveOut }, update: moveOut })] : []),
      ...(change?.create ? [prisma.leaseTenant.create({ data: change.create })] : []),
      ...(change?.update ? [prisma.leaseTenant.update(change.update)] : []),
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
    // A pet addendum's pet deposit, or an added tenant's security deposit.
    const kind = a.kind === "PET" ? { type: "PET", amount: t.petDepositCharged === true ? t.petDepositAmount : null } : a.kind === "ADD_TENANT" ? { type: "SECURITY", amount: t.depositCharged === true ? t.depositAmount : null } : null;
    if (!kind || a.stage !== "SIGNED" || !(kind.amount > 0)) return res.status(409).json({ error: "Only a signed addendum with a deposit has one to record." });
    if (t.depositRecordedOn) return res.status(409).json({ error: "This addendum's deposit is already recorded under Deposits held." });
    const on = String(req.body?.receivedOn || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(on) || Number.isNaN(new Date(on).getTime())) return res.status(400).json({ error: "receivedOn must be a date" });
    const paid = paymentMethodFields(req.body, { required: true });
    if (paid.error) return res.status(400).json({ error: paid.error });
    const amount = Number(kind.amount);
    const heldRow = lease.deposits.find((d) => d.type === kind.type);
    await prisma.$transaction([
      heldRow
        ? prisma.deposit.update({
            where: { id: heldRow.id },
            data: {
              amountHeld: Math.round((Number(heldRow.amountHeld) + amount) * 100) / 100,
              amountReceived: heldRow.amountReceived ?? heldRow.amountHeld,
              // Its own date, method and receipt (2026-12-16).
              additions: { create: { addendumId: a.id, amount, receivedOn: new Date(on), paidBy: paid.data.paidBy, method: paid.data.method || null } },
            },
          })
        : prisma.deposit.create({ data: { userId: lease.userId, entityId: lease.property.entityId, propertyId: lease.propertyId, leaseId: lease.id, type: kind.type, amountHeld: amount, amountReceived: amount, dateReceived: new Date(on), ...paid.data } }),
      prisma.leaseAddendum.update({ where: { id: a.id }, data: { terms: { ...t, depositRecordedOn: on, depositPaidBy: paid.data.paidBy, depositPaidMethod: paid.data.method || null } } }),
    ]);
    await send(res, lease.id);
  });

  // A departing tenant's refund, once paid: taken out of the security
  // deposit held (Deposits held), the addendum keeping the record. Once only.
  router.post("/:addendumId/record-refund", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    const t = a.terms || {};
    const refunds = a.kind === "RELEASE_TENANT" ? t.depositShare === "REFUNDED" : a.kind === "VICTIM_NOTICE" ? Boolean(victimOutcome(a, lease)?.depositToVictim) : false;
    if (!refunds || a.stage !== "SIGNED" || !(t.refundAmount > 0)) return res.status(409).json({ error: "Only a signed addendum refunding part of the deposit has a refund to record." });
    if (t.refundRecordedOn) return res.status(409).json({ error: "This refund is already recorded." });
    const on = String(req.body?.paidOn || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(on) || Number.isNaN(new Date(on).getTime())) return res.status(400).json({ error: "paidOn must be a date" });
    const heldRow = lease.deposits.find((d) => d.type === "SECURITY");
    if (!heldRow || Number(heldRow.amountHeld) + 0.004 < Number(t.refundAmount)) return res.status(409).json({ error: "The security deposit held is less than this refund. Record the deposit under Deposits held first." });
    await prisma.$transaction([
      prisma.deposit.update({ where: { id: heldRow.id }, data: { amountHeld: Math.round((Number(heldRow.amountHeld) - Number(t.refundAmount)) * 100) / 100, amountReceived: heldRow.amountReceived ?? heldRow.amountHeld } }),
      prisma.leaseAddendum.update({ where: { id: a.id }, data: { terms: { ...t, refundRecordedOn: on } } }),
    ]);
    await send(res, lease.id);
  });

  // A tenant's notice under a victim protection law (lib/victimNotice.js):
  // recorded, not signed. Recording applies it: the tenant leaves and is
  // released, and if no other tenant stays the Move-out card fills in.
  router.post("/:addendumId/record", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.kind !== "VICTIM_NOTICE") return res.status(409).json({ error: "Only a tenant's notice is recorded; an addendum is locked and signed." });
    if (a.stage !== "DRAFT") return res.status(409).json({ error: "This notice is already recorded." });
    const left = questionsLeft(a.kind, a.terms, lease);
    if (left.length) return res.status(409).json({ error: `Answer every question first (${left.length} left).` });
    const { refuse, hold } = problemsFor(a, lease);
    if (refuse.length || hold.length) return res.status(409).json({ error: [...refuse, ...hold].join(" ") });
    const recordedAt = new Date();
    const moveOut = victimMoveOut(a, lease, lease.moveOut);
    const change = tenantChange(a, lease);
    await prisma.$transaction([
      prisma.leaseAddendum.update({ where: { id: a.id }, data: { stage: "SIGNED", signedAt: recordedAt, frozen: render(a, lease) } }),
      ...(moveOut ? [prisma.leaseMoveOut.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id, ...moveOut }, update: moveOut })] : []),
      ...(change?.update ? [prisma.leaseTenant.update(change.update)] : []),
    ]);
    await send(res, lease.id);
  });

  // After recording, only what arrives later changes: the document, the
  // written statement of losses and the amount, and notes.
  const LATER = ["proofKind", "proofRequestedOn", "proofReceivedOn", "damagesAmount", "damagesStatementSentOn", "collectionsNoticeSentOn", "notes"];
  router.post("/:addendumId/update-record", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.kind !== "VICTIM_NOTICE" || a.stage !== "SIGNED") return res.status(409).json({ error: "Only a recorded notice is updated this way." });
    const body = Object.fromEntries(Object.entries(req.body || {}).filter(([k]) => LATER.includes(k)));
    const { terms, error } = normalizeTerms(a.kind, body, a.terms || {});
    if (error) return res.status(400).json({ error });
    const { refuse } = problemsFor({ ...a, terms }, lease);
    if (refuse.length) return res.status(400).json({ error: refuse.join(" ") });
    await prisma.leaseAddendum.update({ where: { id: a.id }, data: { terms } });
    await send(res, lease.id);
  });

  // The tenant's document, kept confidential: private storage, shown only on
  // this record, never in a PDF, report or attachment list. It can arrive
  // after recording (the law gives the tenant days after a written request).
  const PROOF_TYPES = ["application/pdf", "image/jpeg", "image/png", "image/heic", "image/heif"];
  router.post("/:addendumId/proof/upload-url", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.kind !== "VICTIM_NOTICE") return res.status(409).json({ error: "Only a tenant's notice has a document of proof." });
    if (a.stage === "SIGNED" && a.documentKey) return res.status(409).json({ error: "The document is kept for good once the notice is recorded." });
    const { fileName, contentType } = req.body || {};
    if (!fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): fileName, contentType" });
    if (!PROOF_TYPES.includes(contentType)) return res.status(400).json({ error: "Upload a PDF or a photo of the document." });
    const key = `leases/${lease.id}/addenda/${a.id}/confidential/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });

  router.post("/:addendumId/proof/confirm", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.kind !== "VICTIM_NOTICE") return res.status(409).json({ error: "Only a tenant's notice has a document of proof." });
    if (a.stage === "SIGNED" && a.documentKey) return res.status(409).json({ error: "The document is kept for good once the notice is recorded." });
    const { key, fileName } = req.body || {};
    if (!key || !fileName) return res.status(400).json({ error: "Missing required field(s): key, fileName" });
    if (!key.startsWith(`leases/${lease.id}/addenda/${a.id}/confidential/`)) return res.status(400).json({ error: "Key does not belong to this notice" });
    const before = a.documentKey;
    await prisma.leaseAddendum.update({ where: { id: a.id }, data: { documentKey: key, documentFileName: fileName, documentUploadedAt: new Date() } });
    if (before && before !== key) await r2.deleteObject(before);
    await send(res, lease.id, 201);
  });

  router.get("/:addendumId/proof/download-url", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.kind !== "VICTIM_NOTICE" || !a.documentKey) return res.status(404).json({ error: "No document uploaded" });
    res.json({ downloadUrl: await r2.getDownloadUrl(a.documentKey, a.documentFileName || "Document") });
  });

  router.delete("/:addendumId/proof", async (req, res) => {
    const lease = await loadLease(req, res, { write: true });
    if (!lease) return;
    const a = findAddendum(lease, req, res);
    if (!a) return;
    if (a.kind !== "VICTIM_NOTICE" || !a.documentKey) return res.status(404).json({ error: "No document uploaded" });
    if (a.stage === "SIGNED") return res.status(409).json({ error: "The document is kept for good once the notice is recorded." });
    await r2.deleteObject(a.documentKey);
    await prisma.leaseAddendum.update({ where: { id: a.id }, data: { documentKey: null, documentFileName: null, documentUploadedAt: null } });
    await send(res, lease.id);
  });

  return router;
}

module.exports = createAddendaRoutes;
