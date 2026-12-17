const express = require("express");
const { Prisma } = require("@prisma/client");
const { parties, living, changeLine } = require("../lib/leaseParties");
const { RECHECK_IDS, conditionsToConfirm, gateConditions } = require("../lib/conditionChecks");
const { isFrozen, currentClauses, clausesNeedingReview, frozenError, TEMPLATE_BY_ID } = require("../lib/leaseStage");
const { templateIdOf, versionsInUse, snapshotFor } = require("../lib/yourVersions");
const { tagIn } = require("../lib/stateScopedTags");
const crypto = require("crypto");
const { paymentMethodFields } = require("../lib/paymentMethods");
const prisma = require("../lib/prisma");
const { applyAddressParts } = require("../lib/address");
const { pickFields } = require("../lib/pickFields");
const defaultR2 = require("../lib/r2");
const { buildLeasePdf, documentTimeParts } = require("../lib/generateLeasePdf");
const { moneyBlock } = require("../lib/leaseSummary");
const { isValidGroup } = require("../lib/clauseGroups");
const { CLAUSE_TEMPLATES } = require("../lib/clauseTemplates");
const { buildVariableContext, substituteVariables, clauseBlanks, clauseTerms, blanksHoldingPdf, isRequiredClause, derivedFacts } = require("../lib/clauseVariables");
const { formatFor, ruleKeyFor, separateFor, formatMissing, subjectRulesFor, ownFormatOf } = require("../lib/clauseFormatting");
const { formatEducation } = require("../lib/clauseAbout");
const { TENANT_DOCUMENTS } = require("../lib/tenantDocumentsData");
const { notifyLeaseTenants } = require("../lib/notifications");
const { shownToTenant } = require("../lib/portalView");
const { orderAndLabelClauses } = require("../lib/leaseClauseOrdering");
const { isWrongForCauseVariant, coForCauseExemption } = require("../lib/forCauseEvictionVariant");
const { choiceGroupOf, findChoiceGroupConflict } = require("../lib/clauseChoiceGroups");
const { ruleApplies, ruleState, applicabilityNote, APPLICABILITY_RULE_IDS } = require("../lib/clauseApplicability");
const { saleView, normalizeSale, SALE_TOPICS } = require("../lib/leaseSale");
const { writerFor, normalizeAnswers, writtenView } = require("../lib/writtenDocuments");
const { specItemsFor } = require("../lib/inspections");
const { depositInterestEstimate, normalizeInterestInputs } = require("../lib/depositInterest");
const { buildWrittenDocumentPdf } = require("../lib/writtenDocumentPdf");
const { moveOutView, validateMoveOut, hasEarlyTerminationClause, rentOverlaps, METHODS: MOVE_OUT_METHODS, EDUCATION_TOPICS, RENT_AFTER_LEAVING_TOPICS, REASONS: MOVE_OUT_REASONS, LEGAL_RIGHTS, LEGAL_RIGHT_TOPICS } = require("../lib/moveOut");
const { stateEducationOn } = require("../lib/clauseAbout");
const { CLAUSE_RESEARCH_METADATA } = require("../lib/clauseResearchMetadata");
const { picked, pickedState, PICKED_RULES, LATE_FEE_IDS } = require("../lib/pickedClauses");
const { validateFacts, mergeFacts } = require("../lib/factCatalog");
const { missingFacts } = require("../lib/missingFacts");
const { hiddenTemplates, AUTO_RENEWAL, ENDS_ON_LAST_DAY } = require("../lib/pickerRules");
const { priorLeaseFor, tenancyStartFor, autoRenewalClauseOf } = require("../lib/leaseChain");
const { endingLeases } = require("../lib/leaseEnding");
const {
  buildRentTracker,
  suggestPaymentAllocation,
  dominantCategory,
  RENT_TRACKER_CATEGORIES,
  monthStart,
  RENT_TRACKER_INCLUDE,
} = require("../lib/rentTracker");

const { loadRentTrackerIncomes } = require("../lib/rentTrackerIncomes");
const { closeError, depositUpdates, settlementView, STATEMENT_METHODS, CLOSE_AS, settlementClosed } = require("../lib/settlement");
const { loadSettlementLease, liveSettlementFigures, depositReturnView, settlementTenants } = require("../lib/settlementLoad");
const { buildStatementPdf, buildFloridaNoticePdf, buildDeliveryReceiptPdf, money: pdfMoney, localDay } = require("../lib/settlementPdf");
const { MAIL: MAIL_SERVICES, depositReturnGuide } = require("../lib/depositReturn");
const { sendNotice, ymd: formalYmd, longDay: formalLongDay } = require("../lib/formalNotices");
const { sendEmail } = require("../lib/mailer");
// An inspection item's Specs link, as a maintenance request field (2026-12-04).
const SPEC_LINK_BY_TYPE = { paint: "paintSpecId", flooring: "flooringSpecId", countertop: "countertopSpecId", backsplash: "backsplashSpecId", fixture: "fixtureId", appliance: "applianceId", exterior: "exteriorFeatureId", water: "waterFeatureId" };

const REQUIRED_FIELDS = ["propertyId", "startDate", "monthlyRent"];

const ASSIGNABLE_FIELDS = [
  "startDate",
  "endDate",
  "monthlyRent",
  "rentDueDay",
  "securityDepositAmount",
  "securityDepositTaken",
  "lateFeeCharged",
  "leaseType",
  "lateFeeAmount",
  "lateFeeGraceDays",
  "petPolicy",
  "petRentAmount",
  "tenantInsuranceMinimumCoverage",
  "renewalRentIncreaseCap",
  "notes",
  "status",
];

const DATE_FIELDS = ["startDate", "endDate"];

const LEASE_TENANT_ROLES = ["PRIMARY", "CO_TENANT", "GUARANTOR"];

const ATTACHMENT_TYPES = ["application/pdf", "image/jpeg", "image/png"];

function pickAssignableFields(body) {
  return pickFields(body, ASSIGNABLE_FIELDS, DATE_FIELDS);
}

const LEASE_TYPES = ["FIXED", "MONTH_TO_MONTH"];

// The deposit is a Yes/No answer plus an amount (Taylor, 2026-11-22): Yes needs
// an amount over $0, No clears the amount, and an amount of $0 is never stored
// (it means No). An amount over $0 with no answer yet answers Yes.
function normalizeLeaseAnswers(data, existing = null) {
  if (data.rentDueDay !== undefined && data.rentDueDay !== null && data.rentDueDay !== "") {
    const day = Number(data.rentDueDay);
    if (!Number.isInteger(day) || day < 1 || day > 28) return { error: "rentDueDay must be a whole number from 1 to 28" };
    data.rentDueDay = day;
  } else if (data.rentDueDay === "") data.rentDueDay = null;
  if (data.leaseType !== undefined && data.leaseType !== null && !LEASE_TYPES.includes(data.leaseType)) {
    return { error: `leaseType must be one of: ${LEASE_TYPES.join(", ")}` };
  }
  if (data.securityDepositTaken !== undefined && data.securityDepositTaken !== null && typeof data.securityDepositTaken !== "boolean") {
    return { error: "securityDepositTaken must be true, false or null" };
  }
  if (data.securityDepositAmount !== undefined && data.securityDepositAmount !== null) {
    const amount = Number(data.securityDepositAmount);
    if (!Number.isFinite(amount) || amount < 0) return { error: "securityDepositAmount must be a positive amount" };
    if (amount === 0) {
      if (data.securityDepositTaken === true) return { error: "A security deposit must be more than $0; answer No if there's no deposit" };
      data.securityDepositAmount = null;
      data.securityDepositTaken = false;
    } else if (data.securityDepositTaken === undefined && (existing?.securityDepositTaken ?? null) === null) {
      data.securityDepositTaken = true;
    } else if (data.securityDepositTaken === undefined && existing?.securityDepositTaken === false) {
      data.securityDepositTaken = true;
    }
  }
  if (data.securityDepositTaken === false) data.securityDepositAmount = null;
  // The late fee works the same way: Yes needs an amount over $0, $0 means No.
  if (data.lateFeeCharged !== undefined && data.lateFeeCharged !== null && typeof data.lateFeeCharged !== "boolean") {
    return { error: "lateFeeCharged must be true, false or null" };
  }
  if (data.lateFeeAmount !== undefined && data.lateFeeAmount !== null) {
    const amount = Number(data.lateFeeAmount);
    if (!Number.isFinite(amount) || amount < 0) return { error: "lateFeeAmount must be a positive amount" };
    if (amount === 0) {
      if (data.lateFeeCharged === true) return { error: "A late fee must be more than $0; answer No if there's no late fee" };
      data.lateFeeAmount = null;
      data.lateFeeCharged = false;
    } else if (data.lateFeeCharged === undefined && existing?.lateFeeCharged !== true) {
      data.lateFeeCharged = true;
    }
  }
  if (data.lateFeeCharged === false) {
    data.lateFeeAmount = null;
    data.lateFeeGraceDays = null;
  }
  return { data };
}

function validateLeaseBody(body) {
  const missing = REQUIRED_FIELDS.filter((field) => !body[field]);
  if (missing.length > 0) {
    return `Missing required field(s): ${missing.join(", ")}`;
  }
  return null;
}

const { scheduleProblems, renewalRentProblems, rentOn } = require("../lib/rentSchedule");
const { renewalGuide, renewalWarnings, renewalDates, LIMITED_NONRENEWAL, withRenewals, renewsMonthly, renewalPeriodWarnings } = require("../lib/renewal");
const { owedAtRenewal } = require("../lib/owedAtRenewal");
const { depositCapProblem } = require("../lib/depositCaps");
const { carriedLastMonth, lastMonthView, pinLastMonth } = require("../lib/lastMonthRent");
const { addedPetRentOn, petRentProblem, victimCharge, victimOnMoveOut, victimCollectionsWarning } = require("../lib/addenda");
const { confidentialTenants } = require("../lib/victimNotice");
const { feeProblem, leaseFeeProblems } = require("../lib/petFees");
const { tenantDocumentsFor, TENANT_DOCUMENT_BY_ID } = require("../lib/tenantDocuments");
// "Give the tenant": the documents this lease needs, with what was recorded.
function givenDocuments(lease) {
  const ctx = { property: gateConditions(lease).property, lease, account: lease.property?.entity?.user?.facts || {} };
  return tenantDocumentsFor(lease, ctx, lease.tenantDocuments || [], lease.property?.documents || []);
}
// Signed addenda change what Rent Tracker bills (a pet addendum's pet rent, lib/addenda.js).
const SIGNED_ADDENDA = { where: { stage: "SIGNED" } };

const leaseInclude = {
  leaseTenants: { include: { tenant: { include: { occupants: true, pets: true } } } },
  // The landlord's own formatting for their clauses (phase 4).
  leaseClauses: { include: { sourceClause: { select: { format: true } } } },
  settlement: { select: { closedAs: true, closedAt: true } },
  property: {
    include: { entity: { include: { user: { select: { facts: true, name: true } } } }, documents: { where: { replacedAt: null }, select: { id: true, kind: true, fileName: true, uploadedAt: true } }, appliances: { where: { active: true } }, furnitureItems: { where: { active: true } }, flooringSpecs: { where: { active: true }, select: { type: true } } },
  },
  // The pet deposit fills its amount; the security deposit's received date
  // answers a receipt clause (2026-11-27).
  deposits: { where: { type: { in: ["PET", "SECURITY", "LAST_MONTH"] } } },
  attachments: { orderBy: { createdAt: "asc" } },
  fees: { orderBy: [{ sortOrder: "asc" }, { createdAt: "asc" }] },
  tenantDocuments: { include: { propertyDocument: { select: { id: true, fileName: true, uploadedAt: true, replacedAt: true } } } },
  moveOut: true,
  sale: true,
  // Signed addenda: which one added or released a tenant (tenantChanges).
  addenda: { where: { stage: "SIGNED" }, select: { id: true, number: true, kind: true, stage: true, terms: true } },
  // A renewal's earlier lease: its end and the deposits that carry over (2026-12-04).
  renews: { select: { id: true, endDate: true, deposits: { select: { type: true, amountHeld: true, status: true, appliesToPeriod: true } } } },
  // The furniture on the move-in inspection fills {{furnishings_inventory}}.
  inspections: { where: { kind: "MOVE_IN" }, select: { items: { where: { specType: "furniture" }, orderBy: { sortOrder: "asc" }, select: { name: true, room: true, condition: true, note: true } } } },
};

// A fee row on the lease page's Fees section (Taylor, 2026-11-28).
const FEE_FREQUENCIES = ["ONE_TIME", "MONTHLY"];
const FEE_DUE = ["SIGNING", "MOVE_IN", "WITH_RENT", "OTHER", "IF_EVENT"];
function validateFee(body, existing = {}, state = null) {
  const fee = { ...existing };
  for (const k of ["name", "amount", "amountNote", "frequency", "required", "refundable", "due", "dueNote", "purpose", "sortOrder"]) {
    if (body[k] !== undefined) fee[k] = body[k] === "" ? null : body[k];
  }
  if (!fee.name || typeof fee.name !== "string" || !fee.name.trim()) return { error: "A fee needs a name" };
  fee.name = fee.name.trim();
  if (fee.amount !== null && fee.amount !== undefined) {
    const n = Number(fee.amount);
    if (!Number.isFinite(n) || n < 0) return { error: "amount must be a positive amount" };
    fee.amount = n;
  }
  if ((fee.amount === null || fee.amount === undefined) && !fee.amountNote) return { error: "Give the fee an amount, or say how it's figured" };
  if (!FEE_FREQUENCIES.includes(fee.frequency)) return { error: `frequency must be one of: ${FEE_FREQUENCIES.join(", ")}` };
  // A charge owed only if something happens (a lockout, a lost key) is one
  // time, owed whenever its event happens, and not refundable.
  if (fee.due === "IF_EVENT") Object.assign(fee, { frequency: "ONE_TIME", required: true, refundable: null });
  if (typeof fee.required !== "boolean") return { error: "required must be true or false" };
  if (fee.refundable !== null && fee.refundable !== undefined && typeof fee.refundable !== "boolean") return { error: "refundable must be true, false or blank" };
  if (fee.frequency === "MONTHLY") fee.refundable = null;
  if (!FEE_DUE.includes(fee.due)) return { error: `due must be one of: ${FEE_DUE.join(", ")}` };
  if (fee.due === "OTHER" && !fee.dueNote) return { error: "Say when the fee is due" };
  if (fee.due === "IF_EVENT" && !fee.dueNote) return { error: "Say what makes the charge owed" };
  if (!["OTHER", "IF_EVENT"].includes(fee.due)) fee.dueNote = null;
  // NRS 118A.200(6)-(7): the lease's rent is one figure that includes every
  // mandatory fee, so a required monthly fee needs a set amount to go in it.
  if (state === "NV" && fee.required && fee.frequency === "MONTHLY" && (fee.amount === null || fee.amount === undefined)) {
    return { error: "In Nevada a required monthly fee needs a set amount: the lease states the rent as one figure that includes it. A utility billed at its actual cost goes in the property's Utilities instead." };
  }
  // NRS 118A.200(3)(e): the lease lists each required fee with its purpose.
  if (state === "NV" && fee.required && !(fee.purpose && String(fee.purpose).trim())) {
    return { error: "In Nevada the lease states what each required fee is for: say what it pays for." };
  }
  const { id, leaseId, createdAt, updatedAt, ...data } = fee;
  return { data };
}

const CLAUSE_REQUIRED_FIELDS = ["title", "bodyText", "group"];
const CLAUSE_ASSIGNABLE_FIELDS = ["title", "bodyText", "group", "order"];

function pickClauseFields(body) {
  return pickFields(body, CLAUSE_ASSIGNABLE_FIELDS);
}

function sanitizeFileName(fileName) {
  return fileName.replace(/[^a-zA-Z0-9.\-_]/g, "_");
}


// Renewal (Taylor, 2026-12-04; docs/renewal-research.md). The lease a renewal
// renews is its renewsLeaseId, or, for leases made before "Renew this lease",
// the earlier lease found by priorLeaseFor.
async function renewedLeaseOf(lease) {
  if (lease.renewsLeaseId) return prisma.lease.findUnique({ where: { id: lease.renewsLeaseId }, include: { deposits: true } });
  return null;
}


// Last month's rent is carried, and asked about, on its own.
const heldTotal = (deposits) => (deposits || []).filter((d) => d.status === "HELD" && d.type !== "LAST_MONTH").reduce((n, d) => n + Number(d.amountHeld || 0), 0);

// A signed renewal takes over the deposits held under the lease it renews
// (Taylor, 2026-12-04), as its carry-over clause says: each deposit keeps its
// date received and history. Not when that lease's settlement is open or
// closed (the deposit is being returned), or when the renewal already holds a
// deposit of that kind.
async function carryDepositsOver(renewal) {
  const prior = await prisma.lease.findUnique({ where: { id: renewal.renewsLeaseId }, include: { deposits: true, settlement: { select: { id: true } } } });
  if (!prior || prior.settlement) return;
  const have = new Set((await prisma.deposit.findMany({ where: { leaseId: renewal.id }, select: { type: true } })).map((d) => d.type));
  for (const d of prior.deposits) {
    if (d.status !== "HELD" || have.has(d.type)) continue;
    // Last month's rent moves only when the renewal says it carries over (2026-12-17).
    if (d.type === "LAST_MONTH" && (d.appliesToPeriod || renewal.facts?.lastMonthRent !== true)) continue;
    await prisma.deposit.update({ where: { id: d.id }, data: { leaseId: renewal.id } });
  }
}


// The checks for renewal periods recorded on a lease: each one against the
// lease as it stood before it (the notice dates, and the state's rent limits
// read across the whole stay, as for a renewal lease).
async function periodChecks(leaseIn, periods, tenancyStart, { lastOnly = false } = {}) {
  const state = leaseIn.property?.state;
  const out = [];
  for (let i = lastOnly ? periods.length - 1 : 0; i < periods.length; i++) {
    const before = withRenewals({ ...leaseIn, renewalPeriods: periods.slice(0, i) });
    const p = periods[i];
    out.push(...renewalPeriodWarnings({ state, before: { ...before, currentRent: rentOn(before, before.endDate) ?? before.monthlyRent }, period: p, tenancyStart }));
    if (Number(p.monthlyRent) > Number(rentOn(before, before.endDate) ?? before.monthlyRent)) {
      out.push(...renewalRentProblems({ startDate: p.startDate, endDate: p.endDate, monthlyRent: p.monthlyRent, facts: {} }, state, before).map((w) => `Renewal: ${w}`));
    }
  }
  return out;
}

// The lease page's Renewal card: what the place requires around this lease's
// end, a renewal already started, and on a renewal, the checks against the
// lease it renews.
async function renewalView(leaseIn) {
  // The current term: the signed one, or the last renewal period recorded.
  const lease = withRenewals(leaseIn);
  const state = lease.property?.state;
  if (!state || lease.deleted) return null;
  const renewals = await prisma.lease.findMany({ where: { renewsLeaseId: lease.id, deleted: false }, select: { id: true, stage: true, startDate: true, endDate: true, monthlyRent: true } });
  const renews = await renewedLeaseOf(lease);
  const tenancyStart = await tenancyStartFor(lease);
  const out = { renewals, renews: null, guide: null, warnings: [], periods: Array.isArray(leaseIn.renewalPeriods) ? leaseIn.renewalPeriods : [] };
  const ended = Boolean(lease.moveOut) || Boolean(lease.sale?.soldOn) || ["TERMINATED"].includes(lease.status);
  // A renewal not yet signed shows only what it renews, not its own end.
  if (lease.endDate && lease.leaseType !== "MONTH_TO_MONTH" && !ended && !(renews && lease.stage !== "SIGNED")) {
    out.guide = renewalGuide({ state, lease: { ...lease, monthlyRent: rentOn(lease, lease.endDate) ?? lease.monthlyRent }, tenancyStart, newRent: renewals[0]?.monthlyRent ?? null, autoRenewalClause: lease.stage === "DRAFT" ? null : autoRenewalClauseOf(lease) });
  }
  // An automatic renewal reminder sent from Notices sent: its date shows "Sent".
  if (out.guide?.deadlines?.some((d) => d.key.startsWith("leaseReminder"))) {
    const { renewalRemindersSent } = require("../lib/formalNotices");
    for (const n of await renewalRemindersSent(lease.id, lease.endDate.toISOString().slice(0, 10))) {
      const d = out.guide.deadlines.find((x) => x.key === n.fields?.reminderKey);
      if (d) Object.assign(d, { sentOn: n.sentAt.toISOString().slice(0, 10), passed: false });
    }
  }
  // "Did it renew?": a further term as long as the current one, at the current rent.
  if (out.guide?.autoRenewal && !out.guide.autoRenewal.monthly && lease.startDate) {
    out.guide.autoRenewal.suggestedEnd = renewalDates(lease).endDate.toISOString().slice(0, 10);
    out.guide.autoRenewal.currentRent = rentOn(lease, lease.endDate) ?? Number(lease.monthlyRent);
  }
  if (renews) {
    const carriedOver = lease.stage === "SIGNED" ? 0 : heldTotal(renews.deposits);
    out.renews = { id: renews.id, startDate: renews.startDate, endDate: renews.endDate, monthlyRent: rentOn(renews, renews.endDate) ?? renews.monthlyRent, carriedOver, lastMonthHeld: lease.stage === "SIGNED" ? null : carriedLastMonth({ renews }), lastMonthCarries: lease.facts?.lastMonthRent === true, depositsMoved: lease.stage === "SIGNED" };
    out.warnings = renewalWarnings({ state, renewal: lease, prior: { ...renews, monthlyRent: out.renews.monthlyRent }, tenancyStart, carriedOver });
    // The state's own rent limits, read across the two leases (rentSchedule.js).
    if (!(lease.facts?.rentChanges === true)) out.warnings.push(...renewalRentProblems({ ...lease, facts: {} }, state, renews));
  }
  // Each renewal period recorded: a higher rent checked like a new lease's.
  out.periodWarnings = out.periods.length ? await periodChecks(leaseIn, out.periods, tenancyStart) : [];
  // Owed at renewal (Taylor, 2026-12-06): what the tenants owe on this lease
  // and the ones it renews, while a renewal can still be made or signed. On a
  // renewal not yet signed, it's what's owed under the lease it renews.
  if (out.guide) out.owed = await owedAtRenewal(lease.id);
  else if (renews && lease.stage !== "SIGNED") out.owed = await owedAtRenewal(renews.id);
  if (out.owed) out.owed.canHoldSigning = !LIMITED_NONRENEWAL.includes(state);
  return out;
}


// The security deposit against the state's limit (depositCaps.js). A saved
// lease reads its tenants' dates of birth, the property's furnished answer and,
// in Pennsylvania, whether it renews an earlier lease.
async function depositCapFor(lease, { fees = null } = {}) {
  const property = await prisma.property.findUnique({ where: { id: lease.propertyId }, include: { furnitureItems: { where: { active: true }, select: { id: true } } } });
  const leaseTenants = lease.id ? await prisma.leaseTenant.findMany({ where: { leaseId: lease.id }, include: { tenant: { select: { dateOfBirth: true, _count: { select: { pets: true } } } } } }) : [];
  const prior = property?.state === "PA" && lease.id ? await priorLeaseFor({ ...lease, leaseTenants }) : null;
  const petDeposit = lease.id ? (await prisma.deposit.findFirst({ where: { leaseId: lease.id, type: "PET" }, select: { amountHeld: true } }))?.amountHeld ?? null : null;
  const feeRows = fees ?? (lease.id ? await prisma.leaseFee.findMany({ where: { leaseId: lease.id } }) : []);
  const petCount = leaseTenants.reduce((n, lt) => n + (lt.tenant?._count?.pets || 0), 0);
  return depositCapProblem({ lease, property, tenants: leaseTenants.map((lt) => lt.tenant), prior, petDeposit, fees: feeRows, petCount });
}
const DEPOSIT_CAP_FIELDS = ["securityDepositAmount", "securityDepositTaken", "monthlyRent", "leaseType", "startDate", "endDate"];

// The {{variables}} the lease's clauses use, so a lease-page question that
// only fills an optional clause shows while that clause is on (2026-11-29).
function clauseVariablesOf(clauses) {
  const names = new Set();
  for (const c of clauses) for (const [, v] of (c.bodyText || "").matchAll(/\{\{\s*#?([a-z_]+)/g)) names.add(v);
  return [...names].sort();
}

// Compute-on-read: orders/groups/numbers the lease's clauses (see
// leaseClauseOrdering.js) and resolves each clause's {{variables}} against
// the lease's own linked Property/Entity/Tenant data — the same ordering and
// substitution the generated PDF uses, so on-screen display can never drift
// from what generate-document actually produces.
function withComputedLeaseFields(lease) {
  const out = withMoveOut(computeLeaseFields(lease));
  // Who joined or left after signing, by addendum (lib/leaseParties.js).
  // Tenants whose forwarding address is confidential (a recorded victim protection notice).
  out.addressConfidential = confidentialTenants(lease.addenda || []);
  out.tenantChanges = Object.fromEntries((lease.leaseTenants || []).map((lt) => [lt.tenantId, changeLine(lt, lease.addenda || [])]).filter(([, c]) => c));
  return out;
}

// The Move-out card (Taylor, 2026-12-01): the record with what the reason
// makes of it, the state's education on ending a tenancy, and the lease's own
// clauses a landlord rereads before deciding whether rent continues.
const clauseTopic = (c) => CLAUSE_RESEARCH_METADATA[c.sourceTemplateId ?? c.standsInFor]?.topicKey;
function withMoveOut(lease) {
  const state = lease.property?.state;
  const rentClauses = (lease.leaseClauses || [])
    .filter((c) => RENT_AFTER_LEAVING_TOPICS.includes(clauseTopic(c)))
    .map((c) => ({ id: c.id, title: c.title, number: c.sectionLabel ?? null }));
  return {
    ...lease,
    moveOut: moveOutView(lease, lease.moveOut),
    // Deposits still held, for the Sale card's count; Transferred ones are the buyer's now.
    sale: saleView(lease.sale, { depositsHeld: (lease.deposits || []).filter((d) => ["HELD", "TRANSFERRED"].includes(d.status) && Number(d.amountHeld) > 0).length }),
    saleEducation: lease.sale !== undefined && state ? stateEducationOn(state, SALE_TOPICS) : [],
    moveOutEducation: state ? stateEducationOn(state, Object.values(EDUCATION_TOPICS).flat()) : [],
    moveOutRentClauses: rentClauses,
    moveOutReasons: Object.entries(MOVE_OUT_REASONS).map(([key, r]) => ({ key, label: r.label, endsLabel: r.endsLabel || null, noticeLabel: r.noticeLabel || null, asksWho: r.asksWho || null, needsClause: Boolean(r.needsClause), asksRentAfterLeaving: r.rentFrom === "ASK", status: r.status })),
    moveOutHasEarlyClause: hasEarlyTerminationClause(lease, clauseTopic),
    // "Tenant used a legal right": which one. The victim option only for the
    // only tenant where the place's rule is built (or once recorded).
    moveOutLegalRights: Object.entries(LEGAL_RIGHTS)
      .filter(([key]) => key !== "VICTIM" || lease.moveOut?.legalRight === "VICTIM" || (lease.leaseTenants && victimOnMoveOut(state, lease)))
      .map(([key, label]) => ({ key, label, topics: LEGAL_RIGHT_TOPICS[key] })),
    // The lease's own notice periods for ending at the end of the term.
    moveOutNoticeTerms: { renewalNoticeDays: lease.facts?.renewalNoticeDays ?? null, tenantNonrenewalNoticeDays: lease.facts?.tenantNonrenewalNoticeDays ?? null },
  };
}

function computeLeaseFields(lease) {
  // Out for signing or signed: the clauses read exactly as they were locked,
  // with nothing asked and nothing filled in fresh (Taylor, 2026-11-29).
  if (isFrozen(lease)) {
    const leaseClauses = orderAndLabelClauses(lease.leaseClauses || []).map((clause) => ({
      ...clause,
      resolvedBodyText: clause.frozenText ?? clause.bodyText,
      terms: [],
      required: isRequiredClause(clause),
      // Printed as its own document, or on its own page (phase 3).
      printsAs: printsAs(clause),
      printsFrom: printsFrom(clause, lease.property?.state),
      formatWarnings: [],
      ownFormat: ownFormatOf(clause),
      library: null,
    }));
    return { ...lease, leaseClauses, clauseVariables: clauseVariablesOf(leaseClauses), clauseBlanks: [], derivedFacts: {}, conditionsToConfirm: [], clausesToReview: [], tenantDocuments: givenDocuments(lease) };
  }
  const { context } = leaseContext(lease);
  // A draft shows the library's current wording, flagged where it changed.
  const leaseClauses = orderAndLabelClauses(currentClauses(lease)).map((clause) => ({
    ...clause,
    resolvedBodyText: substituteVariables(clause.bodyText, context, { named: true }),
    // The Renewal card's question shows under the renewal clauses too (Taylor, 2026-12-07).
    terms: clauseTerms(clause.bodyText, lease.property?.state, [...AUTO_RENEWAL, ...ENDS_ON_LAST_DAY].includes(ruleKeyFor(clause)) ? ["automaticRenewal"] : []),
    required: isRequiredClause(clause),
    // Printed as its own document, or on its own page (phase 3).
    printsAs: printsAs(clause),
    printsFrom: printsFrom(clause, lease.property?.state),
    // Phase 4: a copy's edit that dropped formatted text, and a landlord's
    // own clause on a subject with a formatting rule it doesn't meet.
    formatWarnings: formatWarningsFor(clause, lease.property?.state),
    ownFormat: ownFormatOf(clause),
  }));
  const pending = conditionsToConfirm(lease);
  return {
    ...lease,
    leaseClauses,
    clauseVariables: clauseVariablesOf(leaseClauses),
    // The Rent card's table against the state's limits (an earlier lease is
    // checked too when one is passed in, before the PDF and on saving).
    rentScheduleProblems: scheduleProblems(lease, lease.property?.state, lease.priorLease || null),
    tenantDocuments: givenDocuments({ ...lease, leaseClauses }),
    // The lease's own pet rent against the state's limit (addenda.js), shown on the Rent card.
    petRentLimit: petRentProblem({ state: lease.property?.state, lease, totalPetRent: Number(lease.petRentAmount || 0) }),
    // A nonrefundable pet fee against the place's rules (petFees.js), shown on the Fees card.
    feeProblems: leaseFeeProblems(lease, lease.property?.state),
    // The First and last month card (lastMonthRent.js).
    lastMonth: lastMonthView(lease, lease.property?.state),
    depositCap: depositCapProblem({
      lease,
      property: lease.property,
      tenants: parties(lease.leaseTenants).map((lt) => lt.tenant),
      prior: lease.priorLease || null,
      petDeposit: (lease.deposits || []).find((d) => d.type === "PET")?.amountHeld ?? null,
      fees: lease.fees || [],
      petCount: parties(lease.leaseTenants).reduce((n, lt) => n + (lt.tenant?.pets?.length || 0), 0),
    }),
    priorLease: undefined,
    clauseBlanks: notPending(clauseBlanks(leaseClauses, context), pending, (b) => b.question?.id),
    derivedFacts: derivedFacts(context),
    conditionsToConfirm: pending,
    clausesToReview: clausesNeedingReview(leaseClauses),
  };
}

// A file name's date and time: "2026-11-29 1.34 PM MST" (no colons, which
// some systems refuse in file names).
function fileTime(date, timeZone) {
  if (!date) return "undated";
  const { day, time } = documentTimeParts(date, timeZone, "en-CA");
  return `${day} ${time.replace(":", ".")}`;
}

// What a draft's clauses are filled in from: its own linked records, with the
// property's changeable answers counted only once confirmed for this lease.
// Phase 4 (2026-12-07): what the builder warns about a clause's formatting.
function formatWarningsFor(clause, state) {
  const out = [];
  const dropped = formatMissing(clause);
  if (dropped.length) out.push({ kind: "DROPPED", text: `Your edit changed text the law wants printed a certain way, so it prints plain: "${dropped.join('", "')}". Put that wording back, or check the law (${formatFor(clause)?.cite}).`, learnMore: formatEducation(ruleKeyFor(clause), [state]) });
  for (const r of subjectRulesFor(clause, state)) out.push({ kind: "SUBJECT", ruleId: r.id, format: r.format, text: `${r.says} (${r.cite})` });
  return out;
}

// The "Give the tenant" item a separate clause prints from, for the
// builder's link to it.
function printsFrom(clause, state) {
  const rule = separateFor(clause);
  if (!rule || rule.ownPage) return null;
  return TENANT_DOCUMENTS.find((d) => d.states.includes(state) && (d.clauses || []).includes(ruleKeyFor(clause)))?.id || null;
}

// Where a clause prints when the law keeps it apart (phase 3, 2026-12-07).
function printsAs(clause) {
  const rule = separateFor(clause);
  if (!rule) return null;
  if (rule.kind === "omit") return "OMITTED";
  if (rule.kind) return "SEPARATE";
  if (rule.also) return "ALSO";
  return rule.ownPage ? "OWN_PAGE" : null;
}

function leaseContext(lease) {
  const property = gateConditions(lease).property;
  const entity = lease.property?.entity;
  const tenants = (lease.leaseTenants || []).map((lt) => ({ ...lt.tenant, role: lt.role }));
  const occupants = (lease.leaseTenants || []).flatMap((lt) => lt.tenant.occupants || []);
  const petDeposit = (lease.deposits || []).find((d) => d.type === "PET");
  const context = buildVariableContext({
    lease,
    property,
    entity,
    tenants,
    occupants,
    appliances: lease.property?.appliances || [],
    account: entity?.user?.facts || {},
    accountName: entity?.user?.name || null,
    petDepositAmount: petDeposit?.amountHeld ?? null,
  });
  return { context, property, entity, tenants };
}

// An answer waiting on the "Still true?" card is asked there only, never again
// as a blank or a fill-in-the-gaps question (Taylor, 2026-11-29).
function notPending(list, pending, idOf) {
  const ids = new Set(pending.map((c) => c.id));
  return list.filter((x) => !(x.target === "property" && ids.has(idOf(x))));
}

// What the applicability rules can see about a lease: its property, the
// landlord's account answers and how many properties they have (each unit is
// a property), in all and by state.
async function ruleContext(lease, userId) {
  const [owner, ownedStates] = await Promise.all([
    prisma.user.findUnique({ where: { id: userId }, select: { facts: true } }),
    prisma.property.findMany({ where: { userId }, select: { state: true } }),
  ]);
  const propertyCountByState = {};
  for (const { state } of ownedStates) propertyCountByState[state] = (propertyCountByState[state] || 0) + 1;
  return {
    property: gateConditions(lease).property,
    lease,
    account: owner?.facts || {},
    landlord: { propertyCount: ownedStates.length, propertyCountByState },
  };
}

// The provided clauses the law requires for this lease right now (Taylor,
// 2026-11-21/22): `required` are locked in (a Required clause that always
// applies, or whose rule applies), `legalDuty` are on by default unless the
// landlord unticked them. Each says whether the lease has it; a clause counts as
// there when it, or another member of its pick-one group, is attached.
async function requiredClauses(lease, userId, ctx) {
  const state = lease.property?.state ?? null;
  const forThisState = CLAUSE_TEMPLATES.filter((t) => (t.states || []).includes(state));
  const supersededHere = new Set(forThisState.map((t) => t.supersedes).filter(Boolean));
  const links = await prisma.defaultClauseTemplate.findMany({ where: { userId, excluded: true } });
  const excludedIds = new Set(links.map((l) => l.templateId));
  // Your version of a clause counts as that clause (2026-11-29).
  const attachedIds = new Set((lease.leaseClauses || []).map(templateIdOf).filter(Boolean));
  // Another member of the clause's pick-one group counts, unless the facts rule
  // that member out (the property is now smoke-free but the lease has the
  // designated-areas version, 2026-11-28).
  const ruledOutHere = (id) => (APPLICABILITY_RULE_IDS.includes(id) && ruleState(id, ctx) === false) || pickedState(id, ctx) === false;
  const has = (t) =>
    attachedIds.has(t.id) || (t.choiceGroup && [...attachedIds].some((a) => a !== t.id && choiceGroupOf(a) === t.choiceGroup && !ruledOutHere(a)));
  const required = [];
  const legalDuty = [];
  // Recommended clauses the property's answers pick: added by default and
  // removable, with a warning when missing.
  const recommended = [];
  for (const t of forThisState) {
    if (supersededHere.has(t.id) || isWrongForCauseVariant(t.id, coForCauseExemption(lease.property, lease))) continue;
    const applies = ruleApplies(t.id, ctx);
    const tag = tagIn(t, state);
    const entry = { templateId: t.id, title: t.title, note: applicabilityNote(t.id), attached: Boolean(has(t)) };
    if (t.alwaysDefault || (applies && tag === "REQUIRED")) required.push(entry);
    else if (["REQUIRED", "LEGAL_DUTY"].includes(tag) && (applies || t.defaultOn) && !excludedIds.has(t.id)) legalDuty.push(entry);
    else if (picked(t.id, ctx)) recommended.push({ ...entry, note: PICKED_RULES[t.id].warning });
  }
  return { required, legalDuty, recommended };
}

// A draft's clauses follow its answers (Taylor, 2026-11-29; first built for the
// late fee clause, 2026-11-28). On a draft only, run after its answers may have
// changed (on load, and after a lease edit): provided clauses the answers rule
// out come off, listed on the lease with why until acknowledged; the clauses
// the answers call for go on (Required, Legal duty unless unticked, and the
// Recommended clauses an answer picks, such as smoking, pets and the late fee),
// each saying why until acknowledged. Swapping a pair is one of each. A clause
// the landlord removed stays off (removedClauseKeys), unless the law requires
// it. The landlord's own clauses and marked defaults aren't touched here:
// defaults go on when the lease is created, or with "Add my defaults to this
// lease". A lease out for signing or signed never changes.
const syncing = new Map();
function syncDraftClauses(leaseId, userId) {
  // One sync per lease at a time, so two page requests can't both add a clause.
  const prior = syncing.get(leaseId) || Promise.resolve();
  const run = prior.then(() => syncDraftClausesNow(leaseId, userId));
  const tail = run.catch(() => {});
  syncing.set(leaseId, tail);
  tail.then(() => {
    if (syncing.get(leaseId) === tail) syncing.delete(leaseId);
  });
  return run;
}

function addedNote(entry, kind) {
  if (kind === "picked") return PICKED_RULES[entry.templateId]?.added || "Added because of this lease's answers.";
  const why = applicabilityNote(entry.templateId);
  if (kind === "required") return why ? `Added because the law requires it ${why}.` : "Added because the law requires it in this lease.";
  return why ? `Added because the law requires you to give the tenant this ${why}.` : "Added because the law requires you to give the tenant this.";
}

function removedNote(templateId, pickerNote) {
  if (pickerNote) return `Removed because it doesn't apply ${pickerNote}.`;
  const why = applicabilityNote(templateId);
  return why ? `Removed because the law calls for it only ${why}, and that no longer fits this lease.` : "Removed because this lease's answers no longer call for it.";
}

async function syncDraftClausesNow(leaseId, userId) {
  let lease = await prisma.lease.findUnique({ where: { id: leaseId }, include: leaseInclude });
  if (!lease || lease.stage !== "DRAFT" || lease.deleted) return false;
  const state = lease.property?.state ?? null;
  if (!state) return false;
  let ctx = await ruleContext(lease, userId);
  const forThisState = CLAUSE_TEMPLATES.filter((t) => (t.states || []).includes(state));
  const pickerNotes = new Map(hiddenTemplates(forThisState, ctx).map((h) => [h.templateId, h.note]));
  const exemption = coForCauseExemption(lease.property, lease);

  // Off: provided clauses (or your version of one) the answers rule out.
  const removed = [];
  for (const lc of lease.leaseClauses) {
    const id = templateIdOf(lc);
    if (!id) continue;
    const ruledOut = pickerNotes.has(id) || (APPLICABILITY_RULE_IDS.includes(id) && ruleState(id, ctx) === false) || isWrongForCauseVariant(id, exemption);
    if (ruledOut) removed.push({ lc, note: isWrongForCauseVariant(id, exemption) ? "Removed because the other version fits this property's for-cause eviction answers." : removedNote(id, pickerNotes.get(id)) });
  }
  if (removed.length) {
    await prisma.leaseClause.deleteMany({ where: { id: { in: removed.map((r) => r.lc.id) } } });
    const removedIds = new Set(removed.map((r) => templateIdOf(r.lc)));
    const notes = (Array.isArray(lease.clauseChangeNotes) ? lease.clauseChangeNotes : []).filter((n) => !removedIds.has(n.templateId));
    const at = new Date().toISOString();
    await prisma.lease.update({
      where: { id: leaseId },
      data: { clauseChangeNotes: [...notes, ...removed.map((r) => ({ templateId: templateIdOf(r.lc), title: r.lc.title, note: r.note, at }))] },
    });
    lease = await prisma.lease.findUnique({ where: { id: leaseId }, include: leaseInclude });
    ctx = await ruleContext(lease, userId);
  }

  // On: what the answers call for.
  const removedKeys = new Set(lease.removedClauseKeys || []);
  const excluded = await prisma.defaultClauseTemplate.findMany({ where: { userId, excluded: true }, select: { templateId: true } });
  const optedOut = new Set(excluded.map((l) => l.templateId));
  const { required, legalDuty, recommended } = await requiredClauses(lease, userId, ctx);
  const wanted = [
    ...required.map((e) => ({ e, kind: "required" })),
    ...legalDuty.filter((e) => !removedKeys.has(`t:${e.templateId}`)).map((e) => ({ e, kind: "legalDuty" })),
    ...recommended.filter((e) => !removedKeys.has(`t:${e.templateId}`) && !optedOut.has(e.templateId)).map((e) => ({ e, kind: "picked" })),
  ].filter(({ e }) => !e.attached);
  const versions = await versionsInUse(userId);
  const taken = new Set(lease.leaseClauses.map(templateIdOf).filter(Boolean).map(choiceGroupOf).filter(Boolean));
  const toAdd = [];
  for (const w of wanted) {
    const t = TEMPLATE_BY_ID.get(w.e.templateId);
    if (!t || toAdd.some((x) => x.t.id === t.id)) continue;
    if (t.choiceGroup) {
      if (taken.has(t.choiceGroup)) continue;
      taken.add(t.choiceGroup);
    }
    toAdd.push({ t, note: addedNote(w.e, w.kind) });
  }
  if (toAdd.length) {
    const { _max } = await prisma.leaseClause.aggregate({ where: { leaseId }, _max: { order: true } });
    let order = (_max.order ?? 0) + 1;
    await prisma.leaseClause.createMany({ data: toAdd.map(({ t, note }) => ({ leaseId, order: order++, changeNote: note, ...snapshotFor(t, versions) })) });
    // A clause back on the lease is no longer listed as taken off.
    const back = new Set(toAdd.map(({ t }) => t.id));
    const notes = (await prisma.lease.findUnique({ where: { id: leaseId }, select: { clauseChangeNotes: true } })).clauseChangeNotes || [];
    if (notes.some((n) => back.has(n.templateId))) await prisma.lease.update({ where: { id: leaseId }, data: { clauseChangeNotes: notes.filter((n) => !back.has(n.templateId)) } });
  }
  return removed.length > 0 || toAdd.length > 0;
}

// Attaches every clause the landlord has marked "include by default" (their
// own Clause rows with isDefault: true, plus provided templates they ticked via
// DefaultClauseTemplate) and the clauses the answers call for. Run when a lease
// is created (Taylor, 2026-11-29: a new lease starts with its clauses on) and
// by "Add my defaults to this lease". Already-attached clauses are skipped, so
// it's safe to run more than once; a clause the landlord removed from this
// lease stays off, unless the law requires it.
async function addDefaultClauses(lease, userId) {
  const removedKeys = new Set(lease.removedClauseKeys || []);

  const alreadyAttachedClauseIds = new Set(lease.leaseClauses.map((lc) => lc.sourceClauseId).filter(Boolean));
  const alreadyAttachedTemplateIds = new Set(lease.leaseClauses.map(templateIdOf).filter(Boolean));
  const versions = await versionsInUse(userId);

  const [defaultClauses, defaultTemplateLinks] = await Promise.all([
    prisma.clause.findMany({ where: { userId: userId, isDefault: true } }),
    prisma.defaultClauseTemplate.findMany({ where: { userId: userId } }),
  ]);

  // A default only applies automatically if its states list includes this lease's property
  // state, or (personal clauses only) it's genuinely universal because the landlord never
  // tagged it. A Colorado-tagged default shouldn't get silently attached to a lease for a
  // property in another state just because the landlord marked it as a default.
  //
  // Provided templates pass treatBlankAsUniversal: false — per clauseTemplates.js's header,
  // blank `states` there means "not yet verified for any state," not "safe everywhere," so a
  // blank template must never auto-attach to a specific-state lease (see the
  // security-deposit-return latent-trap finding Ohio's research surfaced and Taylor decided to
  // fix, 2026-09-18). Personal Clause rows have no such verification concept — the landlord
  // wrote the text themselves — so a never-tagged personal default keeps auto-attaching
  // everywhere, unchanged.
  const propertyState = lease.property?.state ?? null;
  const appliesToThisLease = (states, { treatBlankAsUniversal = true } = {}) => {
    if (!states || states.length === 0) return treatBlankAsUniversal;
    return states.includes(propertyState);
  };

  const takenChoiceGroups = new Set([...alreadyAttachedTemplateIds].map(choiceGroupOf).filter(Boolean));

  // Clauses the law requires are defaults whether or not the landlord marked them (Taylor,
  // 2026-11-21): those it always requires, and those whose applicability rule says this
  // property needs them (clauseApplicability.js; e.g. the lead disclosure for a home built
  // before 1978). Only ones verified for this lease's state, and not one that a
  // state-specific clause for this state replaces (`supersedes`).
  const forThisState = CLAUSE_TEMPLATES.filter((t) => appliesToThisLease(t.states, { treatBlankAsUniversal: false }));
  const supersededHere = new Set(forThisState.map((t) => t.supersedes).filter(Boolean));
  // Legal duties that always apply (`defaultOn`), or whose rule says this lease needs them, are
  // included too unless the landlord unticked them (Taylor, 2026-11-22); an `excluded` row
  // records that opt-out.
  const excludedIds = new Set(defaultTemplateLinks.filter((link) => link.excluded).map((link) => link.templateId));
  const ctx = await ruleContext(lease, userId);
  const isRequiredHere = (t) => {
    if (t.alwaysDefault) return true;
    const optedOut = excludedIds.has(t.id);
    if (ruleApplies(t.id, ctx)) return tagIn(t, lease.property?.state) === "REQUIRED" || !optedOut;
    // A Recommended clause the property's answers pick (its smoking clause).
    if (picked(t.id, ctx)) return !optedOut;
    return Boolean(t.defaultOn) && !optedOut;
  };
  const requiredIds = forThisState
    .filter((t) => isRequiredHere(t) && !supersededHere.has(t.id))
    .map((t) => t.id);
  // A clause the landlord marked as a default is skipped when this lease's
  // answers rule it out (pool rules for a property without a pool).
  const ruledOut = new Set(hiddenTemplates(forThisState, ctx).map((h) => h.templateId));
  const markedIds = defaultTemplateLinks
    .filter((link) => !link.excluded && !ruledOut.has(link.templateId))
    .map((link) => link.templateId);
  const defaultTemplateIds = [...new Set([...requiredIds, ...markedIds])];

  const snapshots = [
    ...defaultClauses
      // Your version of a provided clause comes in through that clause, below.
      .filter((c) => !c.replacesTemplateId && !alreadyAttachedClauseIds.has(c.id) && !removedKeys.has(`c:${c.id}`) && appliesToThisLease(c.states))
      .map((c) => ({ sourceClauseId: c.id, title: c.title, bodyText: c.bodyText, group: c.group })),
    ...defaultTemplateIds
      .map((templateId) => CLAUSE_TEMPLATES.find((t) => t.id === templateId))
      .filter(
        (t) =>
          t &&
          !alreadyAttachedTemplateIds.has(t.id) &&
          (!removedKeys.has(`t:${t.id}`) || t.alwaysDefault || (ruleApplies(t.id, ctx) && tagIn(t, propertyState) === "REQUIRED")) &&
          appliesToThisLease(t.states, { treatBlankAsUniversal: false }) &&
          !isWrongForCauseVariant(t.id, coForCauseExemption(lease.property, lease)),
      )
      // At most one member per choice group: skip any whose group is
      // already on the lease or already picked in this batch, preferring
      // the group's designated default if the landlord somehow has more
      // than one member marked.
      .sort((a, b) => Number(Boolean(b.choiceGroupDefault)) - Number(Boolean(a.choiceGroupDefault)))
      .filter((t) => {
        if (!t.choiceGroup) return true;
        if (takenChoiceGroups.has(t.choiceGroup)) return false;
        takenChoiceGroups.add(t.choiceGroup);
        return true;
      })
      .map((t) => snapshotFor(t, versions)),
  ];

  if (snapshots.length > 0) {
    const { _max } = await prisma.leaseClause.aggregate({
      where: { leaseId: lease.id },
      _max: { order: true },
    });
    let nextOrder = (_max.order ?? 0) + 1;

    await prisma.leaseClause.createMany({
      data: snapshots.map((snapshot) => ({ leaseId: lease.id, order: nextOrder++, ...snapshot })),
    });
  }
}

function createLeasesRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router();

  // A lease out for signing or signed can't change (Taylor, 2026-11-29): its
  // terms, answers, tenants, clauses and fees are refused here. Records kept
  // about the lease that aren't in it (status, notes, deposits, payments,
  // attachments) still change.
  const FROZEN_PATHS = [/^\/[^/]+\/facts$/, /^\/[^/]+\/tenants(\/[^/]+)?$/, /^\/[^/]+\/clauses(\/.*)?$/, /^\/[^/]+\/fees(\/[^/]+)?$/, /^\/[^/]+\/confirm-conditions$/, /^\/[^/]+\/generate-document$/];
  const RECORD_FIELDS = ["status", "notes"];
  router.use(async (req, res, next) => {
    try {
      if (req.method === "GET") return next();
      const id = req.path.match(/^\/([^/]+)/)?.[1];
      if (!id) return next();
      const termsEdit = req.method === "PUT" && req.path === `/${id}` && Object.keys(req.body || {}).some((k) => !RECORD_FIELDS.includes(k));
      if (!termsEdit && !FROZEN_PATHS.some((r) => r.test(req.path))) return next();
      const lease = await prisma.lease.findUnique({ where: { id }, select: { stage: true, userId: true } });
      if (!lease || lease.userId !== req.currentUser.id) return next();
      const error = frozenError(lease);
      if (error) return res.status(409).json({ error });
      next();
    } catch (err) {
      next(err);
    }
  });

  router.post("/", async (req, res) => {
    const validationError = validateLeaseBody(req.body);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const { propertyId } = req.body;

    const property = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!property || property.userId !== req.currentUser.id) {
      return res.status(400).json({ error: `Property ${propertyId} not found` });
    }
    if (property.archived) {
      return res.status(400).json({ error: "Property is archived — unarchive it before adding new records" });
    }

    const answers = normalizeLeaseAnswers(pickAssignableFields(req.body));
    if (answers.error) return res.status(400).json({ error: answers.error });
    const cap = await depositCapFor({ propertyId, facts: {}, ...answers.data });
    if (cap.refuse) return res.status(400).json({ error: cap.refuse });
    const petRent = petRentProblem({ state: property.state, lease: { facts: {}, ...answers.data }, totalPetRent: Number(answers.data.petRentAmount || 0) });
    if (petRent) return res.status(400).json({ error: petRent });

    let lease = await prisma.lease.create({
      data: {
        propertyId,
        userId: req.currentUser.id,
        ...answers.data,
      },
      include: leaseInclude,
    });
    // A new lease starts with its clauses on (Taylor, 2026-11-29): the ones the
    // answers call for and the landlord's defaults, with no "added" notes.
    await addDefaultClauses(lease, req.currentUser.id);
    lease = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });

    res.status(201).json(withComputedLeaseFields(lease));
  });

  router.get("/", async (req, res) => {
    const { propertyId, deleted } = req.query;

    // Same archived-property hiding as tenants.routes.js's list — cross-property hub view
    // only, a property-scoped request always shows that property's leases regardless.
    // `deleted` is independent of the property's archived status — same 3-mode convention
    // as tenants.routes.js (absent = active, "true" = only deleted, "all" = both — "all" also
    // bypasses the archived-property hide, same reasoning as tenants.routes.js).
    const leases = await prisma.lease.findMany({
      where: {
        userId: req.currentUser.id,
        ...(propertyId ? { propertyId } : deleted === "all" ? {} : { property: { archived: false } }),
        ...(deleted === "all" ? {} : { deleted: deleted === "true" }),
      },
      include: leaseInclude,
      orderBy: { createdAt: "desc" },
    });

    res.json(leases.map(withComputedLeaseFields));
  });

  // Leases nearing their end, for the Dashboard (Taylor, 2026-12-04): from 90
  // days before (earlier where a notice deadline needs it) until a renewal is
  // signed, the lease goes month to month, or a move-out is recorded.
  router.get("/ending", async (req, res) => {
    const today = new Date();
    const day = today.toISOString().slice(0, 10);
    const out = [];
    for (const { lease, guide, tenants } of await endingLeases(req.currentUser.id, { today })) {
      if (guide.remindFrom > day) continue;
      const next = guide.deadlines.find((d) => !d.passed) || null;
      out.push({
        leaseId: lease.id,
        propertyId: lease.property.id,
        property: lease.property.name || lease.property.address1,
        tenants,
        endsOn: guide.endsOn,
        ended: guide.endsOn < day,
        nextDeadline: next ? { label: next.label, by: next.by } : null,
        // Notice dates already past with no renewal started (2026-12-05): the
        // lease page says so, and now the Dashboard does too.
        passedDeadlines: lease.renewals.length ? [] : guide.deadlines.filter((d) => d.passed).map((d) => ({ label: d.label, by: d.by })),
        renewalId: lease.renewals[0]?.id || null,
      });
    }
    res.json(out.sort((a, b) => a.endsOn.localeCompare(b.endsOn)));
  });

  // "Renew this lease" (Taylor, 2026-12-04): a new full lease for the same
  // tenants, as a draft, starting the day after this one ends and running as
  // long. It copies the tenants, answers, fees and clauses, each clause in
  // today's library wording (the draft then follows its answers), and the rent
  // the lease ends on unless a new rent is given. The deposits held move to it
  // when it's signed; the lease says they carry over.
  // "Did it renew?" (Taylor, 2026-12-07): a lease with an automatic renewal
  // clause that renewed itself for a further term records the period here, on
  // the same lease. The signed terms don't change; Rent Tracker bills the period
  // at its rent and the next term's dates follow (renewal.js withRenewals). A
  // month-to-month renewal is "Month to month" instead.
  router.post("/:id/renewal-periods", async (req, res) => {
    const loaded = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { leaseClauses: { select: { sourceTemplateId: true, standsInFor: true } }, moveOut: true, sale: true } });
    if (!loaded || loaded.userId !== req.currentUser.id || loaded.deleted) return res.status(404).json({ error: "Lease not found" });
    if (loaded.moveOut || loaded.sale) return res.status(409).json({ error: "The tenancy has ended (see the Move-out or Sale card), so it can't renew." });
    const clauseId = autoRenewalClauseOf(loaded);
    if (loaded.stage === "DRAFT" || !clauseId) return res.status(409).json({ error: "This lease has no automatic renewal clause in force, so it doesn't renew itself. Use Renew for a new lease." });
    const lease = withRenewals(loaded);
    if (!lease.endDate || lease.leaseType === "MONTH_TO_MONTH" || lease.status === "MONTH_TO_MONTH") return res.status(409).json({ error: "This lease is month to month, so there's no term to renew." });
    if (renewsMonthly(clauseId, lease.facts || {})) return res.status(409).json({ error: "This lease renews month to month: choose Month to month instead." });
    const startDate = new Date(new Date(lease.endDate).getTime() + 86400000).toISOString().slice(0, 10);
    if (new Date().toISOString().slice(0, 10) < startDate) return res.status(409).json({ error: `It renews on ${startDate}: record the renewal from then.` });
    const endDate = String(req.body?.endDate || "").slice(0, 10);
    if (!/^\d{4}-\d{2}-\d{2}$/.test(endDate) || endDate <= startDate) return res.status(400).json({ error: `Enter the renewal's last day, after ${startDate}.` });
    let monthlyRent = rentOn(lease, lease.endDate) ?? Number(lease.monthlyRent);
    if (req.body?.monthlyRent !== undefined && req.body.monthlyRent !== "" && req.body.monthlyRent !== null) {
      const n = Number(req.body.monthlyRent);
      if (!Number.isFinite(n) || n <= 0) return res.status(400).json({ error: "The rent must be more than $0." });
      monthlyRent = n;
    }
    const periods = [...(Array.isArray(loaded.renewalPeriods) ? loaded.renewalPeriods : []), { startDate, endDate, monthlyRent, recordedAt: new Date().toISOString() }];
    // "Check" shows the warnings before anything is recorded; nothing blocks.
    const warnings = (await periodChecks({ ...loaded, property: await prisma.property.findUnique({ where: { id: loaded.propertyId }, select: { state: true } }) }, periods, await tenancyStartFor(loaded), { lastOnly: true }));
    if (req.body?.check) return res.json({ warnings, startDate, endDate, monthlyRent });
    await prisma.lease.update({ where: { id: loaded.id }, data: { renewalPeriods: periods, ...(loaded.status === "EXPIRED" ? { status: "ACTIVE" } : {}) } });
    res.status(201).json({ periods, warnings });
  });

  // Undo the last renewal period recorded (a mistake), while the tenancy goes on.
  router.delete("/:id/renewal-periods/last", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { moveOut: true, sale: true } });
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) return res.status(404).json({ error: "Lease not found" });
    if (lease.moveOut || lease.sale) return res.status(409).json({ error: "The tenancy has ended, so its renewals stay as recorded." });
    const periods = Array.isArray(lease.renewalPeriods) ? lease.renewalPeriods.slice(0, -1) : [];
    await prisma.lease.update({ where: { id: lease.id }, data: { renewalPeriods: periods.length ? periods : Prisma.DbNull } });
    res.json({ periods });
  });

  router.post("/:id/renew", async (req, res) => {
    const loaded = await prisma.lease.findUnique({
      where: { id: req.params.id },
      include: { leaseTenants: { include: { tenant: { select: { deleted: true } } } }, leaseClauses: { orderBy: { order: "asc" } }, fees: true, moveOut: true, property: { select: { state: true, archived: true } } },
    });
    if (!loaded || loaded.userId !== req.currentUser.id || loaded.deleted) return res.status(404).json({ error: "Lease not found" });
    // A lease that renewed itself is renewed from the end of its current term.
    const lease = withRenewals(loaded);
    if (!lease.endDate) return res.status(409).json({ error: "This lease has no end date. A month-to-month tenancy goes on without renewing." });
    if (lease.moveOut) return res.status(409).json({ error: "The tenants have moved out (see the Move-out card), so there's nothing to renew. Start a new lease instead." });
    if (lease.property.archived) return res.status(409).json({ error: "Property is archived — unarchive it before adding new records" });
    const existing = await prisma.lease.findFirst({ where: { renewsLeaseId: lease.id, deleted: false }, select: { id: true } });
    if (existing) return res.status(409).json({ error: "This lease already has a renewal.", renewalId: existing.id });
    // Those still living there when the lease ends (a tenant who left under an addendum isn't renewed).
    const tenants = living(lease.leaseTenants, lease.endDate).filter((lt) => !lt.tenant.deleted);
    if (!tenants.some((lt) => lt.role !== "GUARANTOR")) return res.status(409).json({ error: "This lease has no tenants left to renew with." });

    let monthlyRent = rentOn(lease, lease.endDate) ?? Number(lease.monthlyRent);
    if (req.body?.monthlyRent !== undefined && req.body.monthlyRent !== "") {
      const n = Number(req.body.monthlyRent);
      if (!Number.isFinite(n) || n <= 0) return res.status(400).json({ error: "The new rent must be more than $0." });
      monthlyRent = n;
    }
    const { startDate, endDate } = renewalDates(lease);
    // Answers about this lease only (the holding deposit, the table of rent
    // changes) don't carry over; the "Still true?" checks are asked again.
    const facts = { ...(lease.facts || {}) };
    for (const k of Object.keys(facts)) if (/^holdingDeposit/.test(k) || ["rentChanges", "rentSchedule", "lastMonthRent", "lastMonthAmount", "lastMonthDue"].includes(k)) delete facts[k];
    // Last month's rent still held carries over to the renewal (Taylor, 2026-12-17).
    const lastMonthHeld = carriedLastMonth({ renews: { deposits: await prisma.deposit.findMany({ where: { leaseId: lease.id, type: "LAST_MONTH" } }) } });
    if (lastMonthHeld) Object.assign(facts, { lastMonthRent: true, lastMonthAmount: lastMonthHeld });

    const versions = await versionsInUse(req.currentUser.id);
    const ownClauses = await prisma.clause.findMany({ where: { id: { in: lease.leaseClauses.map((c) => c.sourceClauseId).filter(Boolean) } } });
    const ownById = new Map(ownClauses.map((c) => [c.id, c]));
    const clauses = [];
    for (const c of lease.leaseClauses) {
      if (c.sourceTemplateId) {
        const tpl = TEMPLATE_BY_ID.get(c.sourceTemplateId);
        if (!tpl) continue; // retired from the library
        clauses.push(snapshotFor(tpl, versions));
      } else if (c.sourceClauseId && ownById.get(c.sourceClauseId)) {
        const own = ownById.get(c.sourceClauseId);
        clauses.push({ sourceClauseId: own.id, standsInFor: c.standsInFor, title: own.title, bodyText: own.bodyText, group: own.group });
      } else {
        clauses.push({ title: c.title, bodyText: c.bodyText, group: c.group, standsInFor: c.standsInFor });
      }
    }

    const created = await prisma.$transaction(async (tx) => {
      const renewal = await tx.lease.create({
        data: {
          userId: req.currentUser.id,
          propertyId: lease.propertyId,
          renewsLeaseId: lease.id,
          startDate,
          endDate,
          leaseType: "FIXED",
          monthlyRent,
          rentDueDay: lease.rentDueDay,
          securityDepositAmount: lease.securityDepositAmount,
          securityDepositTaken: lease.securityDepositTaken,
          facts,
          removedClauseKeys: lease.removedClauseKeys,
          lateFeeCharged: lease.lateFeeCharged,
          lateFeeAmount: lease.lateFeeAmount,
          lateFeeGraceDays: lease.lateFeeGraceDays,
          petPolicy: lease.petPolicy,
          petRentAmount: lease.petRentAmount,
          tenantInsuranceMinimumCoverage: lease.tenantInsuranceMinimumCoverage,
          renewalRentIncreaseCap: lease.renewalRentIncreaseCap,
        },
      });
      await tx.leaseTenant.createMany({ data: tenants.map((lt) => ({ leaseId: renewal.id, tenantId: lt.tenantId, role: lt.role })) });
      if (lease.fees.length) {
        await tx.leaseFee.createMany({
          data: lease.fees.map(({ id, leaseId, createdAt, updatedAt, ...f }) => ({ ...f, leaseId: renewal.id })),
        });
      }
      if (clauses.length) await tx.leaseClause.createMany({ data: clauses.map((c, i) => ({ ...c, leaseId: renewal.id, order: i + 1 })) });
      return renewal;
    });
    await syncDraftClauses(created.id, req.currentUser.id);
    const full = await prisma.lease.findUnique({ where: { id: created.id }, include: leaseInclude });
    res.status(201).json(withComputedLeaseFields(full));
  });

  router.get("/:id", async (req, res) => {
    let lease = await prisma.lease.findUnique({
      where: { id: req.params.id },
      include: leaseInclude,
    });

    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    // An answer changed on any page (property, tenant, owner) reaches the draft here.
    if (await syncDraftClauses(lease.id, req.currentUser.id)) lease = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });

    // Earlier tenants on this property still billed past this lease's start (2026-12-01).
    const others = await prisma.lease.findMany({
      where: { propertyId: lease.propertyId, id: { not: lease.id }, deleted: false },
      include: { moveOut: true, settlement: { select: { closedAs: true } }, leaseTenants: { include: { tenant: { select: { firstName: true, lastName: true } } } } },
    });
    res.json(withComputedLeaseFields({ ...lease, priorLease: lease.facts?.rentChanges === true || lease.property?.state === "PA" ? await priorLeaseFor(lease) : null, rentOverlaps: rentOverlaps(lease, others), renewal: await renewalView(lease) }));
  });

  router.put("/:id", async (req, res) => {
    const existing = await prisma.lease.findUnique({
      where: { id: req.params.id },
      include: { property: { select: { state: true } }, addenda: SIGNED_ADDENDA },
    });
    if (!existing || existing.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    const answers = normalizeLeaseAnswers(pickAssignableFields(req.body), existing);
    if (answers.error) return res.status(400).json({ error: answers.error });
    if (DEPOSIT_CAP_FIELDS.some((k) => k in answers.data)) {
      const cap = await depositCapFor({ ...existing, ...answers.data });
      if (cap.refuse) return res.status(400).json({ error: cap.refuse });
    }
    // Pet rent against the state's limit (addenda.js), with all the pet rent signed addenda add.
    if ("petRentAmount" in answers.data || "monthlyRent" in answers.data) {
      const next = { ...existing, ...answers.data };
      const fromAddenda = addedPetRentOn(next, new Date("9999-12-31"));
      const problem = petRentProblem({ state: existing.property?.state, lease: next, totalPetRent: Number(next.petRentAmount || 0) + fromAddenda });
      if (problem) return res.status(400).json({ error: problem });
    }

    // Going month to month: last month's rent that paid the old final month stays used on it.
    if ([answers.data.status, answers.data.leaseType].includes("MONTH_TO_MONTH") && ![existing.status, existing.leaseType].includes("MONTH_TO_MONTH")) await pinLastMonth(existing.id);

    let lease = await prisma.lease.update({
      where: { id: req.params.id },
      data: answers.data,
      include: leaseInclude,
    });
    if (await syncDraftClauses(lease.id, req.currentUser.id)) lease = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });

    res.json(withComputedLeaseFields(lease));
  });

  // Saves answers to the lease's applicability questions (factCatalog.js);
  // a null answer clears it.
  router.put("/:id/facts", async (req, res) => {
    const existing = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { property: { select: { state: true, yearBuilt: true, facts: true } } } });
    if (!existing || existing.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    const { facts, error } = validateFacts("lease", req.body?.facts, existing.property?.state, { monthlyRent: existing.monthlyRent });
    if (error) return res.status(400).json({ error });
    const merged = mergeFacts(existing.facts, facts);
    // The rent table follows the state's limits (Taylor, 2026-11-29).
    if ("rentSchedule" in facts || "rentChanges" in facts) {
      const full = await prisma.lease.findUnique({ where: { id: existing.id }, include: { leaseTenants: true, leaseClauses: { select: { sourceTemplateId: true } } } });
      const problems = scheduleProblems({ ...full, property: existing.property, facts: merged }, existing.property?.state, await priorLeaseFor(full));
      if (problems.length > 0) return res.status(400).json({ error: problems.join(" ") });
    }
    if (["rentSchedule", "rentChanges", "seasonal", "lastMonthRent", "lastMonthAmount"].some((k) => k in facts)) {
      const cap = await depositCapFor({ ...existing, facts: merged });
      if (cap.refuse) return res.status(400).json({ error: cap.refuse });
    }
    // A lease can't assign more parking spaces than the property has (Taylor, 2026-11-23).
    if (merged.parkingAssigned != null) {
      const property = await prisma.property.findUnique({ where: { id: existing.propertyId }, select: { facts: true } });
      const spaces = property?.facts?.parkingSpaces;
      if (spaces != null && Number(merged.parkingAssigned) > Number(spaces)) {
        return res.status(400).json({ error: `The property has ${spaces} parking space${Number(spaces) === 1 ? "" : "s"}, so this lease can't assign more.` });
      }
    }
    let lease = await prisma.lease.update({
      where: { id: existing.id },
      data: { facts: merged },
      include: leaseInclude,
    });
    if (await syncDraftClauses(lease.id, req.currentUser.id)) lease = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });
    res.json(withComputedLeaseFields(lease));
  });

  router.delete("/:id", async (req, res) => {
    const existing = await prisma.lease.findUnique({
      where: { id: req.params.id },
    });
    if (!existing || existing.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    // A signed lease is a legal record and is never deleted; one out for
    // signing goes back to a draft first (Taylor, 2026-11-29).
    if (existing.stage === "SIGNED") return res.status(409).json({ error: "A signed lease can't be deleted." });
    if (existing.stage === "OUT_FOR_SIGNING") return res.status(409).json({ error: "Cancel signing first, then delete the draft." });

    // Soft delete — see tenants.routes.js's DELETE handler for the full reasoning.
    await prisma.lease.update({ where: { id: req.params.id }, data: { deleted: true, deletedAt: new Date() } });

    res.status(204).send();
  });

  router.post("/:id/restore", async (req, res) => {
    const existing = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!existing || existing.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (!existing.deleted) {
      return res.status(400).json({ error: "Lease is not deleted" });
    }

    const lease = await prisma.lease.update({
      where: { id: req.params.id },
      data: { deleted: false, deletedAt: null },
      include: leaseInclude,
    });

    res.json(withComputedLeaseFields(lease));
  });

  router.post("/:id/tenants", async (req, res) => {
    const { tenantId, role } = req.body;

    if (!tenantId || !role) {
      return res.status(400).json({ error: "Missing required field(s): tenantId, role" });
    }
    if (!LEASE_TENANT_ROLES.includes(role)) {
      return res.status(400).json({
        error: `Invalid role. Must be one of: ${LEASE_TENANT_ROLES.join(", ")}`,
      });
    }

    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } });
    if (!tenant || tenant.userId !== req.currentUser.id) {
      return res.status(400).json({ error: `Tenant ${tenantId} not found` });
    }
    if (tenant.applicationStatus !== "APPROVED") {
      return res.status(400).json({ error: "Only approved tenants can be attached to a lease" });
    }

    const existingLink = await prisma.leaseTenant.findUnique({
      where: { leaseId_tenantId: { leaseId: lease.id, tenantId } },
    });
    if (existingLink) {
      return res.status(400).json({ error: "Tenant is already on this lease" });
    }

    await prisma.leaseTenant.create({
      data: { leaseId: lease.id, tenantId, role },
    });

    const updatedLease = await prisma.lease.findUnique({
      where: { id: lease.id },
      include: leaseInclude,
    });

    res.status(201).json(withComputedLeaseFields(updatedLease));
  });

  router.delete("/:id/tenants/:tenantId", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    const link = await prisma.leaseTenant.findUnique({
      where: { leaseId_tenantId: { leaseId: lease.id, tenantId: req.params.tenantId } },
    });
    if (!link) {
      return res.status(404).json({ error: "Tenant is not on this lease" });
    }

    await prisma.leaseTenant.delete({ where: { id: link.id } });

    res.status(204).send();
  });

  // Client asks for a presigned PUT URL, uploads the PDF bytes directly to
  // R2, then calls /document-confirm — the file body never touches this
  // backend.
  router.post("/:id/document-upload-url", async (req, res) => {
    const { fileName, contentType } = req.body;

    if (!fileName || !contentType) {
      return res.status(400).json({ error: "Missing required field(s): fileName, contentType" });
    }
    if (contentType !== "application/pdf") {
      return res.status(400).json({ error: "Only application/pdf is supported for lease documents" });
    }

    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (lease.stage === "SIGNED") return res.status(409).json({ error: frozenError(lease) });

    const key = `leases/${lease.id}/signed-copy-${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    const uploadUrl = await r2.getUploadUrl(key, contentType);

    res.json({ uploadUrl, key });
  });

  // Confirms a completed upload and attaches it to the lease. Replacing an
  // existing document deletes the old R2 object so files don't orphan.
  router.post("/:id/document-confirm", async (req, res) => {
    const { key } = req.body;

    if (!key) {
      return res.status(400).json({ error: "Missing required field: key" });
    }

    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (!key.startsWith(`leases/${lease.id}/`)) {
      return res.status(400).json({ error: "Key does not belong to this lease" });
    }
    if (lease.stage === "SIGNED") return res.status(409).json({ error: frozenError(lease) });

    if (lease.documentKey && lease.documentKey !== key) {
      await r2.deleteObject(lease.documentKey);
    }

    const updatedLease = await prisma.lease.update({
      where: { id: lease.id },
      data: { documentKey: key, documentUploadedAt: new Date() },
      include: leaseInclude,
    });

    res.json(withComputedLeaseFields(updatedLease));
  });

  router.get("/:id/document-url", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (!lease.documentKey) {
      return res.status(404).json({ error: "Lease has no document uploaded" });
    }

    const downloadUrl = await r2.getDownloadUrl(lease.documentKey, `Signed lease, uploaded ${fileTime(lease.documentUploadedAt, req.query.timeZone)}.pdf`);

    res.json({ downloadUrl });
  });

  router.delete("/:id/document", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (!lease.documentKey) {
      return res.status(404).json({ error: "Lease has no document uploaded" });
    }
    if (lease.stage === "SIGNED") return res.status(409).json({ error: frozenError(lease) });

    await r2.deleteObject(lease.documentKey);
    await prisma.lease.update({ where: { id: lease.id }, data: { documentKey: null, documentUploadedAt: null } });

    res.status(204).send();
  });

  // "Give the tenant" (2026-11-30): record a document as given (its date), as
  // not applying (an "Only if" one), and its signed copy. Allowed on a locked
  // or signed lease: documents are given at and after signing.
  async function documentFor(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { property: { select: { state: true } } } });
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    const doc = TENANT_DOCUMENT_BY_ID.get(req.params.documentId);
    if (!doc || !doc.states.includes(lease.property?.state)) {
      res.status(404).json({ error: "No such document for this lease's state" });
      return null;
    }
    return { lease, doc };
  }
  const recordKey = (lease, doc) => ({ leaseId_documentId: { leaseId: lease.id, documentId: doc.id } });

  router.put("/:id/tenant-documents/:documentId", async (req, res) => {
    const found = await documentFor(req, res);
    if (!found) return;
    const { lease, doc } = found;
    const data = {};
    if (req.body.givenOn !== undefined) {
      if (req.body.givenOn === null || req.body.givenOn === "") data.givenOn = null;
      else {
        const d = new Date(req.body.givenOn);
        if (Number.isNaN(d.getTime())) return res.status(400).json({ error: "givenOn must be a date" });
        data.givenOn = d;
      }
    }
    if (req.body.notApplicable !== undefined) {
      if (typeof req.body.notApplicable !== "boolean") return res.status(400).json({ error: "notApplicable must be true or false" });
      if (req.body.notApplicable && !doc.onlyIf) return res.status(400).json({ error: "This document is needed for every lease it shows on" });
      data.notApplicable = req.body.notApplicable;
    }
    if (req.body.notApplicableReason !== undefined) {
      const r = req.body.notApplicableReason;
      if (r !== null && typeof r !== "string") return res.status(400).json({ error: "notApplicableReason must be text" });
      data.notApplicableReason = r && r.trim() ? r.trim() : null;
    }
    if (data.notApplicable === false) data.notApplicableReason = null;
    // A file kept on the property: the version current when it's given is
    // recorded on the lease, so a later replacement doesn't change what was handed over.
    if (doc.propertyDoc && data.givenOn !== undefined) {
      if (data.givenOn === null) data.propertyDocumentId = null;
      else {
        const existing = await prisma.leaseTenantDocument.findUnique({ where: recordKey(lease, doc) });
        if (!existing?.propertyDocumentId) {
          const kept = await prisma.propertyDocument.findFirst({ where: { propertyId: lease.propertyId, kind: doc.propertyDoc, replacedAt: null }, orderBy: { uploadedAt: "desc" } });
          if (kept) data.propertyDocumentId = kept.id;
        }
      }
    }
    const before = await prisma.leaseTenantDocument.findUnique({ where: recordKey(lease, doc) });
    const row = await prisma.leaseTenantDocument.upsert({ where: recordKey(lease, doc), create: { leaseId: lease.id, documentId: doc.id, ...data }, update: data });
    // Given now: the tenants who can see this lease in the portal hear of it (docs/notifications.md, 2026-12-11).
    if (row.givenOn && !before?.givenOn && shownToTenant(lease)) {
      await notifyLeaseTenants(lease.id, { kind: "DOCUMENT_GIVEN", title: `New from your landlord: ${doc.title}.`, dedupeKey: `document:${lease.id}:${doc.id}`, link: (a) => `/portal/rentals/${a.id}#documents` });
    }
    res.json(row);
  });

  // Help writing the landlord's own document (2026-12-05; writtenDocuments.js):
  // the questions, the answers saved on the lease's record, and the PDF.
  async function writtenFor(req, res) {
    const found = await documentFor(req, res);
    if (!found) return null;
    const writer = writerFor(found.doc.id);
    if (!writer) {
      res.status(404).json({ error: "The app doesn't write this document yet" });
      return null;
    }
    const property = await prisma.property.findUnique({ where: { id: found.lease.propertyId }, include: { entity: true } });
    const record = await prisma.leaseTenantDocument.findUnique({ where: recordKey(found.lease, found.doc) });
    // A checklist of what the landlord owns in the unit lists Property Specs' items.
    const specItems = writer.needsSpecs ? await specItemsFor(prisma, found.lease.propertyId) : [];
    // A document printed from a lease clause (phase 3): that clause, filled in
    // as the lease prints it.
    let clauses = [];
    if (writer.fromClauses) {
      const full = await prisma.lease.findUnique({ where: { id: found.lease.id }, include: leaseInclude });
      const { context } = leaseContext(full);
      clauses = orderAndLabelClauses(currentClauses(full))
        .filter((c) => writer.fromClauses.includes(ruleKeyFor(c)))
        .map((lc) => ({ title: lc.title, text: substituteVariables(lc.bodyText, context), bold: Boolean(formatFor(lc)?.whole?.bold) }));
    }
    // A writer that warns about the lease's other clauses gets their keys.
    let clauseKeys = [];
    if (writer.needsClauseKeys) {
      const full = await prisma.lease.findUnique({ where: { id: found.lease.id }, include: leaseInclude });
      clauseKeys = currentClauses(full).map(ruleKeyFor);
    }
    return { ...found, writer, property, record, specItems, clause: clauses[0] || null, clauses, clauseKeys };
  }
  const writtenCtx = (w) => ({ property: w.property, lease: w.lease, specItems: w.specItems, clause: w.clause, clauses: w.clauses, clauseKeys: w.clauseKeys });
  const sendWritten = (res, w, answers) =>
    res.json({ ...writtenView(w.writer, answers, writtenCtx(w)), writtenAt: w.record?.writtenAt || null, hasPdf: Boolean(w.record?.writtenDocumentKey) });
  router.get("/:id/tenant-documents/:documentId/written", async (req, res) => {
    const w = await writtenFor(req, res);
    if (!w) return;
    sendWritten(res, w, w.record?.writtenAnswers || {});
  });
  router.put("/:id/tenant-documents/:documentId/written", async (req, res) => {
    const w = await writtenFor(req, res);
    if (!w) return;
    const { answers, error } = normalizeAnswers(w.writer, req.body || {}, w.record?.writtenAnswers || {});
    if (error) return res.status(400).json({ error });
    w.record = await prisma.leaseTenantDocument.upsert({ where: recordKey(w.lease, w.doc), create: { leaseId: w.lease.id, documentId: w.doc.id, writtenAnswers: answers }, update: { writtenAnswers: answers } });
    sendWritten(res, w, answers);
  });
  router.post("/:id/tenant-documents/:documentId/written/pdf", async (req, res) => {
    const w = await writtenFor(req, res);
    if (!w) return;
    const answers = w.record?.writtenAnswers || {};
    const view = writtenView(w.writer, answers, writtenCtx(w));
    if (view.left.length) return res.status(400).json({ error: "Answer every question first." });
    if (view.blocked) return res.status(400).json({ error: view.blocked });
    const lts = await prisma.leaseTenant.findMany({ where: { leaseId: w.lease.id, role: { not: "GUARANTOR" } }, include: { tenant: { select: { firstName: true, lastName: true } } } });
    const tenants = lts.map((lt) => `${lt.tenant.firstName} ${lt.tenant.lastName}`.trim());
    const pdf = await buildWrittenDocumentPdf({ title: view.title, paragraphs: view.paragraphs, copies: view.copies, property: w.property, entity: w.property.entity, tenants, lease: w.lease, timeZone: req.body?.timeZone });
    const key = `leases/${w.lease.id}/given/${w.doc.id}/written.pdf`;
    await r2.putObject(key, pdf, "application/pdf");
    // Michigan's move-out checklist must be the identical form, so the items
    // printed are kept with the answers (michiganTerminationChecklist).
    const keptItems = w.writer.needsSpecs ? { writtenAnswers: { ...answers, _items: w.specItems.map(({ specType, specId, room, name }) => ({ specType, specId, room, name })) } } : {};
    // A document with no questions (one printed from a lease clause) has no record yet.
    const made = { writtenDocumentKey: key, writtenAt: new Date(), ...keptItems };
    await prisma.leaseTenantDocument.upsert({ where: recordKey(w.lease, w.doc), create: { leaseId: w.lease.id, documentId: w.doc.id, ...made }, update: made });
    res.json({ downloadUrl: await r2.getDownloadUrl(key, `${w.doc.id}.pdf`) });
  });

  router.get("/:id/tenant-documents/:documentId/written/pdf-url", async (req, res) => {
    const w = await writtenFor(req, res);
    if (!w) return;
    if (!w.record?.writtenDocumentKey) return res.status(404).json({ error: "Make the document first" });
    res.json({ downloadUrl: await r2.getDownloadUrl(w.record.writtenDocumentKey, `${w.doc.id}.pdf`) });
  });

  // A file kept on the property: download it from the lease, and confirm it's
  // still the current version for this lease ("Up to date?").
  async function keptFile(found, res) {
    if (!found.doc.propertyDoc) {
      res.status(404).json({ error: "This document isn't kept on the property" });
      return null;
    }
    // ?given=1: the version recorded as handed over on this lease (2026-12-05).
    if (found.given) {
      const rec = await prisma.leaseTenantDocument.findUnique({ where: recordKey(found.lease, found.doc), include: { propertyDocument: true } });
      if (rec?.propertyDocument) return rec.propertyDocument;
    }
    const row = await prisma.propertyDocument.findFirst({ where: { propertyId: found.lease.propertyId, kind: found.doc.propertyDoc, replacedAt: null }, orderBy: { uploadedAt: "desc" } });
    if (!row) res.status(404).json({ error: "No file uploaded on the property" });
    return row;
  }
  router.get("/:id/tenant-documents/:documentId/property-file-url", async (req, res) => {
    const found = await documentFor(req, res);
    if (!found) return;
    const row = await keptFile({ ...found, given: req.query.given === "1" }, res);
    if (!row) return;
    res.json({ downloadUrl: await r2.getDownloadUrl(row.documentKey) });
  });
  router.post("/:id/tenant-documents/:documentId/confirm-property-file", async (req, res) => {
    const found = await documentFor(req, res);
    if (!found) return;
    if (!(await keptFile(found, res))) return;
    const data = { propertyDocConfirmedAt: new Date() };
    const row = await prisma.leaseTenantDocument.upsert({ where: recordKey(found.lease, found.doc), create: { leaseId: found.lease.id, documentId: found.doc.id, ...data }, update: data });
    res.json(row);
  });

  router.post("/:id/tenant-documents/:documentId/upload-url", async (req, res) => {
    const found = await documentFor(req, res);
    if (!found) return;
    const { fileName, contentType } = req.body;
    if (!fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): fileName, contentType" });
    if (!ATTACHMENT_TYPES.includes(contentType)) return res.status(400).json({ error: `contentType must be one of: ${ATTACHMENT_TYPES.join(", ")}` });
    const key = `leases/${found.lease.id}/given/${found.doc.id}/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });

  router.post("/:id/tenant-documents/:documentId/confirm", async (req, res) => {
    const found = await documentFor(req, res);
    if (!found) return;
    const { lease, doc } = found;
    const { key, fileName } = req.body;
    if (!key || !fileName) return res.status(400).json({ error: "Missing required field(s): key, fileName" });
    if (!key.startsWith(`leases/${lease.id}/given/${doc.id}/`)) return res.status(400).json({ error: "Key does not belong to this document" });
    const before = await prisma.leaseTenantDocument.findUnique({ where: recordKey(lease, doc) });
    const data = { fileName, documentKey: key, uploadedAt: new Date() };
    const row = await prisma.leaseTenantDocument.upsert({ where: recordKey(lease, doc), create: { leaseId: lease.id, documentId: doc.id, ...data }, update: data });
    if (before?.documentKey && before.documentKey !== key) await r2.deleteObject(before.documentKey);
    res.status(201).json(row);
  });

  router.get("/:id/tenant-documents/:documentId/download-url", async (req, res) => {
    const found = await documentFor(req, res);
    if (!found) return;
    const row = await prisma.leaseTenantDocument.findUnique({ where: recordKey(found.lease, found.doc) });
    if (!row?.documentKey) return res.status(404).json({ error: "No file uploaded for this document" });
    res.json({ downloadUrl: await r2.getDownloadUrl(row.documentKey) });
  });

  router.delete("/:id/tenant-documents/:documentId/file", async (req, res) => {
    const found = await documentFor(req, res);
    if (!found) return;
    const row = await prisma.leaseTenantDocument.findUnique({ where: recordKey(found.lease, found.doc) });
    if (!row?.documentKey) return res.status(404).json({ error: "No file uploaded for this document" });
    await r2.deleteObject(row.documentKey);
    await prisma.leaseTenantDocument.update({ where: { id: row.id }, data: { fileName: null, documentKey: null, uploadedAt: null } });
    res.status(204).send();
  });

  // Supporting documents attached to the lease beyond the generated lease PDF itself — HOA
  // rules, a rules addendum, etc. Multiple files, free-text category (unlike TenantDocument's
  // fixed category enum, since these are open-ended/landlord-defined), same presigned-URL R2
  // pattern as every other document endpoint in this app.
  router.get("/:id/attachments", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    // Ascending — Taylor wants these to read as "appended in the order they were uploaded"
    // (unlike TenantDocument's newest-first listing, which is a browsing convenience, not a
    // sequence that matters).
    const attachments = await prisma.leaseAttachment.findMany({
      where: { leaseId: lease.id },
      orderBy: { createdAt: "asc" },
    });

    res.json(attachments);
  });

  router.post("/:id/attachments/upload-url", async (req, res) => {
    const { fileName, contentType, category } = req.body;

    if (!fileName || !contentType || !category) {
      return res.status(400).json({ error: "Missing required field(s): fileName, contentType, category" });
    }
    if (!ATTACHMENT_TYPES.includes(contentType)) {
      return res.status(400).json({ error: `contentType must be one of: ${ATTACHMENT_TYPES.join(", ")}` });
    }

    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    const key = `leases/${lease.id}/attachments/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    const uploadUrl = await r2.getUploadUrl(key, contentType);

    res.json({ uploadUrl, key });
  });

  router.post("/:id/attachments/confirm", async (req, res) => {
    const { key, category, fileName } = req.body;

    if (!key || !category || !fileName) {
      return res.status(400).json({ error: "Missing required field(s): key, category, fileName" });
    }

    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (!key.startsWith(`leases/${lease.id}/attachments/`)) {
      return res.status(400).json({ error: "Key does not belong to this lease" });
    }

    const attachment = await prisma.leaseAttachment.create({
      data: { leaseId: lease.id, category, fileName, documentKey: key },
    });

    res.status(201).json(attachment);
  });

  router.get("/:id/attachments/:attachmentId/download-url", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    const attachment = await prisma.leaseAttachment.findUnique({ where: { id: req.params.attachmentId } });
    if (!attachment || attachment.leaseId !== lease.id) {
      return res.status(404).json({ error: "Attachment not found" });
    }

    const downloadUrl = await r2.getDownloadUrl(attachment.documentKey);

    res.json({ downloadUrl });
  });

  router.delete("/:id/attachments/:attachmentId", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    const attachment = await prisma.leaseAttachment.findUnique({ where: { id: req.params.attachmentId } });
    if (!attachment || attachment.leaseId !== lease.id) {
      return res.status(404).json({ error: "Attachment not found" });
    }

    await r2.deleteObject(attachment.documentKey);
    await prisma.leaseAttachment.delete({ where: { id: attachment.id } });

    res.status(204).send();
  });

  // Attach a clause to this lease from one of three sources — the
  // landlord's own library (`clauseId`), the provided/locked starter set
  // (`templateId`), or a custom one-off clause for this lease only (never
  // touches the library). All three snapshot the fields onto a fresh
  // LeaseClause rather than referencing the source live, so editing the
  // library — or us shipping a change to the provided set later — never
  // rewrites what a past, possibly signed, lease says.
  router.post("/:id/clauses", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    let snapshot;
    if (req.body.clauseId) {
      const clause = await prisma.clause.findUnique({ where: { id: req.body.clauseId } });
      if (!clause || clause.userId !== req.currentUser.id) {
        return res.status(400).json({ error: `Clause ${req.body.clauseId} not found` });
      }
      snapshot = {
        sourceClauseId: clause.id,
        // Your version of a provided clause stands in for it on the lease.
        ...(clause.replacesTemplateId ? { standsInFor: clause.replacesTemplateId } : {}),
        title: clause.title,
        bodyText: clause.bodyText,
        group: clause.group,
      };
      if (clause.replacesTemplateId) {
        const attached = await prisma.leaseClause.findMany({ where: { leaseId: lease.id }, select: { sourceTemplateId: true, standsInFor: true } });
        const conflict = findChoiceGroupConflict(clause.replacesTemplateId, attached.map(templateIdOf).filter(Boolean));
        if (conflict) {
          return res.status(409).json({
            error: `This lease already has "${conflict.title}", which is an alternative to "${clause.title}" — remove it first if you want to switch.`,
          });
        }
      }
    } else if (req.body.templateId) {
      const template = CLAUSE_TEMPLATES.find((t) => t.id === req.body.templateId);
      if (!template) {
        return res.status(400).json({ error: `Template ${req.body.templateId} not found` });
      }
      // Templates in a choice group are mutually exclusive alternatives (see
      // clauseChoiceGroups.js) — refuse a second one rather than produce a
      // lease that contradicts itself.
      const attached = await prisma.leaseClause.findMany({
        where: { leaseId: lease.id },
        select: { sourceTemplateId: true, standsInFor: true },
      });
      const conflict = findChoiceGroupConflict(
        template.id,
        attached.map(templateIdOf).filter(Boolean),
      );
      if (conflict) {
        return res.status(409).json({
          error: `This lease already has "${conflict.title}", which is an alternative to "${template.title}" — remove it first if you want to switch.`,
        });
      }
      // Your version in use goes on in its place (2026-11-29).
      snapshot = snapshotFor(template, await versionsInUse(req.currentUser.id));
    } else {
      const missing = CLAUSE_REQUIRED_FIELDS.filter((f) => !req.body[f]);
      if (missing.length > 0) {
        return res.status(400).json({ error: `Missing required field(s): ${missing.join(", ")}` });
      }
      if (!isValidGroup(req.body.group)) {
        return res.status(400).json({ error: `Invalid group: ${req.body.group}` });
      }
      snapshot = pickClauseFields(req.body);
    }

    const { _max } = await prisma.leaseClause.aggregate({
      where: { leaseId: lease.id },
      _max: { order: true },
    });

    await prisma.leaseClause.create({
      data: { leaseId: lease.id, order: (_max.order ?? 0) + 1, ...snapshot },
    });
    // Added back by hand: no longer "removed by you", nor listed as taken off.
    const key = snapshot.sourceTemplateId || snapshot.standsInFor ? `t:${snapshot.sourceTemplateId || snapshot.standsInFor}` : snapshot.sourceClauseId ? `c:${snapshot.sourceClauseId}` : null;
    const back = snapshot.sourceTemplateId || snapshot.standsInFor;
    const notes = Array.isArray(lease.clauseChangeNotes) ? lease.clauseChangeNotes : [];
    if ((key && (lease.removedClauseKeys || []).includes(key)) || notes.some((n) => n.templateId === back)) {
      await prisma.lease.update({
        where: { id: lease.id },
        data: { removedClauseKeys: (lease.removedClauseKeys || []).filter((k) => k !== key), clauseChangeNotes: notes.filter((n) => n.templateId !== back) },
      });
    }

    const updatedLease = await prisma.lease.findUnique({
      where: { id: lease.id },
      include: leaseInclude,
    });

    res.status(201).json(withComputedLeaseFields(updatedLease));
  });

  // Attaches every clause the landlord has marked "include by default" —
  // their own Clause rows with isDefault: true, plus any provided templates
  // they've toggled via DefaultClauseTemplate — in one action, instead of
  // attaching their usual set by hand on every new lease. Already-attached
  // defaults (by sourceClauseId/sourceTemplateId) are skipped rather than
  // duplicated, so this is safe to click more than once.
  // For the lease builder: the blank answers this lease's Required and Legal
  // duty rules still wait on (missingFacts.js), and the clauses the law
  // requires for it now, each marked attached or missing.
  router.get("/:id/applicability", async (req, res) => {
    let lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: leaseInclude });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (await syncDraftClauses(lease.id, req.currentUser.id)) lease = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });
    // A locked lease asks nothing and needs nothing more.
    if (isFrozen(lease)) return res.json({ questions: [], clauses: { required: [], legalDuty: [], recommended: [] }, hidden: [] });
    const state = lease.property?.state;
    const templates = CLAUSE_TEMPLATES.filter((t) => (t.states || []).includes(state));
    const ctx = await ruleContext(lease, req.currentUser.id);
    res.json({
      questions: notPending(missingFacts(templates, ctx), conditionsToConfirm(lease), (q) => q.id),
      clauses: await requiredClauses(lease, req.currentUser.id, ctx),
      // Recommended and Optional clauses this lease's answers rule out, hidden in the picker.
      hidden: hiddenTemplates(templates, ctx),
    });
  });

  router.post("/:id/clauses/add-defaults", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: leaseInclude });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    await addDefaultClauses(lease, req.currentUser.id);

    const updatedLease = await prisma.lease.findUnique({
      where: { id: lease.id },
      include: leaseInclude,
    });

    res.status(201).json(withComputedLeaseFields(updatedLease));
  });

  // Acknowledge (Taylor, 2026-11-29): clears the note saying why the app
  // added this clause to the draft.
  router.post("/:id/clauses/:leaseClauseId/acknowledge", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) return res.status(404).json({ error: "Lease not found" });
    const lc = await prisma.leaseClause.findUnique({ where: { id: req.params.leaseClauseId } });
    if (!lc || lc.leaseId !== lease.id) return res.status(404).json({ error: "Clause not found on this lease" });
    await prisma.leaseClause.update({ where: { id: lc.id }, data: { changeNote: null } });
    res.json(withComputedLeaseFields(await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude })));
  });
  // Acknowledge a clause the app took off the draft.
  router.post("/:id/clause-changes/acknowledge", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) return res.status(404).json({ error: "Lease not found" });
    const notes = Array.isArray(lease.clauseChangeNotes) ? lease.clauseChangeNotes : [];
    const left = req.body?.templateId ? notes.filter((n) => n.templateId !== req.body.templateId) : [];
    await prisma.lease.update({ where: { id: lease.id }, data: { clauseChangeNotes: left } });
    res.json(withComputedLeaseFields(await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude })));
  });

  // "Reviewed and approved" (Taylor, 2026-11-29): a draft's clause whose
  // library wording changed takes the new wording, and stops holding the PDF.
  router.post("/:id/clauses/:leaseClauseId/approve-update", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { property: { select: { state: true } } } });
    if (!lease || lease.userId !== req.currentUser.id) return res.status(404).json({ error: "Lease not found" });
    const leaseClause = await prisma.leaseClause.findUnique({ where: { id: req.params.leaseClauseId } });
    if (!leaseClause || leaseClause.leaseId !== lease.id) return res.status(404).json({ error: "Clause not found on this lease" });
    const [current] = currentClauses({ ...lease, leaseClauses: [leaseClause] });
    if (current.library?.status !== "UPDATED") return res.status(409).json({ error: "This clause's wording hasn't changed." });
    await prisma.leaseClause.update({ where: { id: leaseClause.id }, data: { title: current.title, bodyText: current.bodyText, group: current.group } });
    const updated = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });
    res.json(withComputedLeaseFields(updated));
  });

  // A clause the library no longer offers in this state: keep its wording as
  // the landlord's own clause (as "Copy to customize" does) instead of
  // removing it.
  router.post("/:id/clauses/:leaseClauseId/keep-as-own", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { property: { select: { state: true } } } });
    if (!lease || lease.userId !== req.currentUser.id) return res.status(404).json({ error: "Lease not found" });
    const leaseClause = await prisma.leaseClause.findUnique({ where: { id: req.params.leaseClauseId } });
    if (!leaseClause || leaseClause.leaseId !== lease.id) return res.status(404).json({ error: "Clause not found on this lease" });
    const [current] = currentClauses({ ...lease, leaseClauses: [leaseClause] });
    if (current.library?.status !== "RETIRED") return res.status(409).json({ error: "This clause is still in the library." });
    const own = await prisma.clause.create({
      data: { userId: req.currentUser.id, title: leaseClause.title, bodyText: leaseClause.bodyText, group: leaseClause.group, states: lease.property?.state ? [lease.property.state] : [] },
    });
    await prisma.leaseClause.update({ where: { id: leaseClause.id }, data: { sourceTemplateId: null, sourceClauseId: own.id } });
    const updated = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });
    res.json(withComputedLeaseFields(updated));
  });

  router.put("/:id/clauses/:leaseClauseId", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    const leaseClause = await prisma.leaseClause.findUnique({ where: { id: req.params.leaseClauseId } });
    if (!leaseClause || leaseClause.leaseId !== lease.id) {
      return res.status(404).json({ error: "Clause not found on this lease" });
    }
    // A provided clause's wording is fixed; a landlord changes it by copying it (Taylor, 2026-11-24).
    if (leaseClause.sourceTemplateId) {
      return res.status(400).json({
        error: "A provided clause can't be edited. Copy it in the Clause Library to customize it.",
      });
    }
    if (req.body.group !== undefined && !isValidGroup(req.body.group)) {
      return res.status(400).json({ error: `Invalid group: ${req.body.group}` });
    }

    await prisma.leaseClause.update({
      where: { id: leaseClause.id },
      data: pickClauseFields(req.body),
    });

    const updatedLease = await prisma.lease.findUnique({
      where: { id: lease.id },
      include: leaseInclude,
    });

    res.json(withComputedLeaseFields(updatedLease));
  });

  router.delete("/:id/clauses/:leaseClauseId", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    const leaseClause = await prisma.leaseClause.findUnique({ where: { id: req.params.leaseClauseId } });
    if (!leaseClause || leaseClause.leaseId !== lease.id) {
      return res.status(404).json({ error: "Clause not found on this lease" });
    }

    // A clause the law requires for this lease is locked in (Taylor, 2026-11-22).
    // Your version of a Required clause is locked in the same way.
    if (templateIdOf(leaseClause)) {
      const full = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });
      const { required } = await requiredClauses(full, req.currentUser.id, await ruleContext(full, req.currentUser.id));
      if (required.some((c) => c.templateId === templateIdOf(leaseClause))) {
        return res.status(409).json({ error: "The law requires this clause in this lease, so it can't be removed" });
      }
    }

    await prisma.leaseClause.delete({ where: { id: leaseClause.id } });
    // It stays off this draft: the answers won't put it back (Taylor, 2026-11-29).
    const key = templateIdOf(leaseClause) ? `t:${templateIdOf(leaseClause)}` : leaseClause.sourceClauseId ? `c:${leaseClause.sourceClauseId}` : null;
    if (key && !(lease.removedClauseKeys || []).includes(key)) {
      await prisma.lease.update({ where: { id: lease.id }, data: { removedClauseKeys: [...(lease.removedClauseKeys || []), key] } });
    }

    res.status(204).send();
  });

  // The lease's fee rows (Taylor, 2026-11-28).
  async function ownedLease(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { property: { select: { state: true } } } });
    if (!lease || lease.userId !== req.currentUser.id) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    return lease;
  }
  // Rent reminders to this lease's tenants on or off (part 3, 2026-12-11): { on }.
  // Not a lease term, so a locked or signed lease takes it too.
  // "Will you and the tenants send notices to each other by e-mail?" (2026-12-11,
  // lib/emailNotices.js): saves at any stage; a draft's clauses follow it.
  router.put("/:id/email-notices", async (req, res) => {
    const lease = await ownedLease(req, res);
    if (!lease) return;
    const on = req.body?.on;
    if (on !== null && typeof on !== "boolean") return res.status(400).json({ error: "on must be true, false or blank" });
    await prisma.lease.update({ where: { id: lease.id }, data: { emailNotices: on } });
    await syncDraftClauses(lease.id, req.currentUser.id);
    res.json({ emailNotices: on });
  });

  router.put("/:id/rent-reminders", async (req, res) => {
    const lease = await ownedLease(req, res);
    if (!lease) return;
    if (typeof req.body?.on !== "boolean") return res.status(400).json({ error: "on must be true or false" });
    await prisma.lease.update({ where: { id: lease.id }, data: { rentRemindersOff: !req.body.on } });
    res.json({ rentRemindersOff: !req.body.on });
  });

  // The Move-out card (Taylor, 2026-12-01): a record kept beside the lease, so
  // it saves on a signed lease too. `setStatus: true` also marks the lease
  // Expired or Terminated for the reason, once the landlord has confirmed it.
  const MOVE_OUT_FIELDS = ["reason", "noticeGivenOn", "noticeGivenBy", "tenancyEndsOn", "movedOutOn", "keysReturned", "keysReturnedOn", "belongingsLeft", "rentOwedAfterMoveOut", "rentChargedThrough", "rentChargedThroughNote", "leaseHasEarlyClause", "legalRight", "notes"];
  const MOVE_OUT_DATES = ["noticeGivenOn", "tenancyEndsOn", "movedOutOn", "keysReturnedOn", "rentChargedThrough"];
  const MOVE_OUT_YES_NO = ["keysReturned", "belongingsLeft", "rentOwedAfterMoveOut", "leaseHasEarlyClause"];
  router.put("/:id/move-out", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { moveOut: true } });
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) return res.status(404).json({ error: "Lease not found" });
    if (await settlementClosed(lease.id)) return res.status(409).json({ error: "This lease's move-out settlement is closed: nothing on it can be changed. Add a payment or a correcting entry instead." });
    if (lease.status === "MONTH_TO_MONTH" && req.body?.reason === "TERM_ENDED") return res.status(400).json({ error: "This lease is month-to-month: pick \"Month-to-month ended by notice\"." });
    const body = req.body || {};
    const data = {};
    for (const f of MOVE_OUT_FIELDS) {
      if (body[f] === undefined) continue;
      let v = body[f] === "" ? null : body[f];
      if (MOVE_OUT_DATES.includes(f) && v !== null) {
        if (!/^\d{4}-\d{2}-\d{2}/.test(String(v)) || Number.isNaN(new Date(v).getTime())) return res.status(400).json({ error: `${f} must be a date` });
        v = new Date(String(v).slice(0, 10));
      }
      if (MOVE_OUT_YES_NO.includes(f) && v !== null && typeof v !== "boolean") return res.status(400).json({ error: `${f} must be true, false or blank` });
      if (["rentChargedThroughNote", "notes"].includes(f) && v !== null) v = String(v).trim() || null;
      data[f] = v;
    }
    const { id: _i, leaseId: _l, createdAt: _c, updatedAt: _u, ...current } = lease.moveOut || {};
    const next = { ...current, ...data };
    const clauses = await prisma.leaseClause.findMany({ where: { leaseId: lease.id }, select: { sourceTemplateId: true, standsInFor: true, title: true } });
    const error = validateMoveOut(lease, next, { earlyClause: hasEarlyTerminationClause({ leaseClauses: clauses }, clauseTopic), current: lease.moveOut });
    if (error) return res.status(400).json({ error });
    const fields = Object.fromEntries(MOVE_OUT_FIELDS.map((f) => [f, next[f] ?? null]));
    const status = body.setStatus === true ? MOVE_OUT_REASONS[next.reason]?.status : null;
    if (body.setStatus === true && !status) return res.status(400).json({ error: "Pick how the tenancy ended before changing the lease's status" });
    await prisma.$transaction([
      prisma.leaseMoveOut.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id, ...fields }, update: fields }),
      ...(status ? [prisma.lease.update({ where: { id: lease.id }, data: { status } })] : []),
    ]);
    res.json(withComputedLeaseFields(await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude })));
  });

  // The move-out's paper (the signed agreement or the notice), same private
  // presigned R2 pattern as every other file.
  async function moveOutFor(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { moveOut: true } });
    if (!lease || lease.userId !== req.currentUser.id) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    if (!lease.moveOut) {
      res.status(404).json({ error: "Record the move-out first" });
      return null;
    }
    if (req.method !== "GET" && (await settlementClosed(lease.id))) {
      res.status(409).json({ error: "This lease's move-out settlement is closed: nothing on it can be changed." });
      return null;
    }
    return lease;
  }
  router.post("/:id/move-out/upload-url", async (req, res) => {
    const lease = await moveOutFor(req, res);
    if (!lease) return;
    const { fileName, contentType } = req.body;
    if (!fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): fileName, contentType" });
    if (!ATTACHMENT_TYPES.includes(contentType)) return res.status(400).json({ error: `contentType must be one of: ${ATTACHMENT_TYPES.join(", ")}` });
    const key = `leases/${lease.id}/move-out/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });
  router.post("/:id/move-out/confirm", async (req, res) => {
    const lease = await moveOutFor(req, res);
    if (!lease) return;
    const { key, fileName } = req.body;
    if (!key || !fileName) return res.status(400).json({ error: "Missing required field(s): key, fileName" });
    if (!key.startsWith(`leases/${lease.id}/move-out/`)) return res.status(400).json({ error: "Key does not belong to this move-out" });
    const before = lease.moveOut.documentKey;
    await prisma.leaseMoveOut.update({ where: { leaseId: lease.id }, data: { fileName, documentKey: key, uploadedAt: new Date() } });
    if (before && before !== key) await r2.deleteObject(before);
    res.status(201).json(withComputedLeaseFields(await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude })));
  });
  router.get("/:id/move-out/download-url", async (req, res) => {
    const lease = await moveOutFor(req, res);
    if (!lease) return;
    if (!lease.moveOut.documentKey) return res.status(404).json({ error: "No file uploaded" });
    res.json({ downloadUrl: await r2.getDownloadUrl(lease.moveOut.documentKey) });
  });
  router.delete("/:id/move-out/file", async (req, res) => {
    const lease = await moveOutFor(req, res);
    if (!lease) return;
    if (!lease.moveOut.documentKey) return res.status(404).json({ error: "No file uploaded" });
    await r2.deleteObject(lease.moveOut.documentKey);
    await prisma.leaseMoveOut.update({ where: { leaseId: lease.id }, data: { fileName: null, documentKey: null, uploadedAt: null } });
    res.status(204).send();
  });

  // Started by mistake: removes the move-out record. The lease's status stays as it is.
  router.delete("/:id/move-out", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) return res.status(404).json({ error: "Lease not found" });
    if (await settlementClosed(lease.id)) return res.status(409).json({ error: "This lease's move-out settlement is closed: nothing on it can be changed. Add a payment or a correcting entry instead." });
    const existing = await prisma.leaseMoveOut.findUnique({ where: { leaseId: lease.id } });
    if (existing?.documentKey) await r2.deleteObject(existing.documentKey);
    await prisma.leaseMoveOut.deleteMany({ where: { leaseId: lease.id } });
    res.json(withComputedLeaseFields(await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude })));
  });

  // The Sale card (Taylor, 2026-12-05; lib/leaseSale.js): the property sold
  // with the tenants in place. A record beside the lease, so it saves on a
  // signed lease. "Handed over" marks the deposits Transferred (and back).
  async function saleLease(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { sale: true, moveOut: true } });
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    return lease;
  }
  router.put("/:id/sale", async (req, res) => {
    const lease = await saleLease(req, res);
    if (!lease) return;
    if (lease.moveOut) return res.status(409).json({ error: "This lease has a move-out recorded: the tenancy ended before the sale." });
    if (lease.stage === "DRAFT") return res.status(409).json({ error: "A draft lease isn't in force: delete it or let the buyer make their own." });
    const { id: _i, leaseId: _l, createdAt: _c, updatedAt: _u, ...current } = lease.sale || {};
    const { data, next, error } = normalizeSale(req.body || {}, current);
    if (error) return res.status(400).json({ error });
    const deposits = [];
    if (data.depositsTransferred !== undefined && next.depositsTransferred !== lease.sale?.depositsTransferred) {
      if (next.depositsTransferred === true) deposits.push(prisma.deposit.updateMany({ where: { leaseId: lease.id, status: "HELD" }, data: { status: "TRANSFERRED" } }));
      else deposits.push(prisma.deposit.updateMany({ where: { leaseId: lease.id, status: "TRANSFERRED" }, data: { status: "HELD" } }));
    }
    await prisma.$transaction([prisma.leaseSale.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id, ...data }, update: data }), ...deposits]);
    res.json(withComputedLeaseFields(await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude })));
  });
  // Started by mistake: removes the record, and puts handed-over deposits back as held.
  router.delete("/:id/sale", async (req, res) => {
    const lease = await saleLease(req, res);
    if (!lease) return;
    if (lease.sale?.documentKey) await r2.deleteObject(lease.sale.documentKey);
    await prisma.$transaction([
      ...(lease.sale?.depositsTransferred ? [prisma.deposit.updateMany({ where: { leaseId: lease.id, status: "TRANSFERRED" }, data: { status: "HELD" } })] : []),
      prisma.leaseSale.deleteMany({ where: { leaseId: lease.id } }),
    ]);
    res.json(withComputedLeaseFields(await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude })));
  });
  // The sale's paper (the notice to the tenants, or the closing's assignment of leases).
  router.post("/:id/sale/upload-url", async (req, res) => {
    const lease = await saleLease(req, res);
    if (!lease) return;
    if (!lease.sale) return res.status(404).json({ error: "Record the sale first" });
    const { fileName, contentType } = req.body;
    if (!fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): fileName, contentType" });
    if (!ATTACHMENT_TYPES.includes(contentType)) return res.status(400).json({ error: `contentType must be one of: ${ATTACHMENT_TYPES.join(", ")}` });
    const key = `leases/${lease.id}/sale/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });
  router.post("/:id/sale/confirm", async (req, res) => {
    const lease = await saleLease(req, res);
    if (!lease) return;
    if (!lease.sale) return res.status(404).json({ error: "Record the sale first" });
    const { key, fileName } = req.body;
    if (!key || !fileName) return res.status(400).json({ error: "Missing required field(s): key, fileName" });
    if (!key.startsWith(`leases/${lease.id}/sale/`)) return res.status(400).json({ error: "Key does not belong to this sale" });
    const before = lease.sale.documentKey;
    await prisma.leaseSale.update({ where: { leaseId: lease.id }, data: { fileName, documentKey: key, uploadedAt: new Date() } });
    if (before && before !== key) await r2.deleteObject(before);
    res.status(201).json(withComputedLeaseFields(await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude })));
  });
  router.get("/:id/sale/download-url", async (req, res) => {
    const lease = await saleLease(req, res);
    if (!lease) return;
    if (!lease.sale?.documentKey) return res.status(404).json({ error: "No file uploaded" });
    res.json({ downloadUrl: await r2.getDownloadUrl(lease.sale.documentKey) });
  });

  // The move-out settlement (Taylor, 2026-12-01); lib/settlement.js.
  const SETTLEMENT_FIELDS = ["depositInterest", "statementSentOn", "statementMethod", "refundPaidOn", "refundMethod", "refundNote", "notes", "forwardingAddressReceivedOn", "depositDemandedOn", "noticeSentOn", "refundPayableTo", "newTenantMovedInOn"];
  const SETTLEMENT_DATES = ["statementSentOn", "refundPaidOn", "forwardingAddressReceivedOn", "depositDemandedOn", "noticeSentOn", "newTenantMovedInOn"];
  async function settlementLease(req, res, { write = false } = {}) {
    const lease = await loadSettlementLease(req.params.id);
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    if (!lease.moveOut) {
      res.status(400).json({ error: "Record the move-out first." });
      return null;
    }
    if (write && lease.settlement?.closedAs) {
      res.status(409).json({ error: "This settlement is closed: it can't be changed or reopened. Add a payment or a correcting entry instead." });
      return null;
    }
    return lease;
  }
  const liveFigures = liveSettlementFigures;
  async function sendSettlement(res, leaseId, status = 200) {
    const lease = await loadSettlementLease(leaseId);
    const closed = lease.settlement?.closedAs;
    const live = closed ? null : await liveFigures(lease);
    const laterIncomes = closed
      ? await prisma.income.findMany({ where: { leaseId, deleted: false, createdAt: { gt: lease.settlement.closedAt } }, orderBy: { createdAt: "asc" } })
      : [];
    const view = settlementView({ settlement: lease.settlement, live, laterIncomes });
    view.depositReturn = depositReturnView(lease, view.figures);
    // What the law's interest works out to, offered beside the landlord's figure.
    view.interestInputs = lease.settlement?.interestInputs || {};
    // Shown when "Sent to collections" is picked (a victim notice's charge, 2026-12-06).
    view.collectionsWarning = closed ? null : victimCollectionsWarning({ ...lease, addenda: await prisma.leaseAddendum.findMany({ where: { leaseId } }) }, lease.settlement);
    view.interestEstimate = closed
      ? null
      : depositInterestEstimate({ state: lease.property?.state, lease, deposits: await prisma.deposit.findMany({ where: { leaseId } }), moveOut: lease.moveOut, settlement: lease.settlement, property: lease.property });
    res.status(status).json(view);
  }

  router.get("/:id/settlement", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    await sendSettlement(res, lease.id);
  });

  router.put("/:id/settlement", async (req, res) => {
    const lease = await settlementLease(req, res, { write: true });
    if (!lease) return;
    const body = req.body || {};
    const data = {};
    for (const f of SETTLEMENT_FIELDS) {
      if (!(f in body)) continue;
      const v = body[f] === "" ? null : body[f];
      data[f] = SETTLEMENT_DATES.includes(f) && v ? new Date(v) : v;
    }
    if (data.depositInterest != null && !(Number(data.depositInterest) >= 0)) return res.status(400).json({ error: "Interest must be $0 or more." });
    if (body.interestInputs !== undefined) {
      const n = normalizeInterestInputs(body.interestInputs || {}, lease.settlement?.interestInputs || {});
      if (n.error) return res.status(400).json({ error: n.error });
      data.interestInputs = n.inputs;
    }
    if (data.statementMethod != null && !STATEMENT_METHODS.includes(data.statementMethod)) return res.status(400).json({ error: `statementMethod must be one of: ${STATEMENT_METHODS.join(", ")}` });
    if (data.refundMethod != null && !MOVE_OUT_METHODS.includes(data.refundMethod)) return res.status(400).json({ error: `refundMethod must be one of: ${MOVE_OUT_METHODS.join(", ")}` });
    await prisma.leaseSettlement.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id, ...data }, update: data });
    // The tenants hear when the statement is first recorded as sent (part 3); the portal shows it from then.
    if (data.statementSentOn && !lease.settlement?.statementSentOn) {
      await notifyLeaseTenants(lease.id, { kind: "DEPOSIT_STATEMENT_SENT", title: "Your landlord sent the deposit statement: what was kept from the deposits, and why.", dedupeKey: `deposit-statement:${lease.id}`, link: (a) => `/portal/rentals/${a.id}#deposit` });
    }
    await sendSettlement(res, lease.id);
  });

  router.post("/:id/settlement/charges", async (req, res) => {
    const lease = await settlementLease(req, res, { write: true });
    if (!lease) return;
    const { description, amount, inspectionItemId, addendumId, createMaintenanceRequest } = req.body || {};
    let { maintenanceRequestId } = req.body || {};
    if (!description?.trim() || !(Number(amount) > 0)) return res.status(400).json({ error: "A charge needs a description and an amount over $0." });
    const linkError = await chargeLinkError(lease, { maintenanceRequestId });
    if (linkError) return res.status(404).json({ error: linkError });
    // From the move-out inspection: an item on this lease's move-out marked Damaged or Missing.
    if (inspectionItemId) {
      const item = await prisma.inspectionItem.findUnique({ where: { id: inspectionItemId }, include: { inspection: true } });
      if (!item || item.inspection.leaseId !== lease.id || item.inspection.kind !== "MOVE_OUT") return res.status(404).json({ error: "Item not found on this lease's move-out inspection" });
      if (!["DAMAGED", "MISSING"].includes(item.condition)) return res.status(400).json({ error: "Mark the item Damaged or Missing before adding a charge for it." });
    }
    // A signed termination agreement's fee (addenda.js), added once.
    if (addendumId) {
      const a = await prisma.leaseAddendum.findUnique({ where: { id: addendumId } });
      if (!a || a.leaseId !== lease.id || !["TERMINATION", "VICTIM_NOTICE"].includes(a.kind) || a.stage !== "SIGNED") return res.status(404).json({ error: "Signed termination agreement not found on this lease" });
      if (lease.settlement?.charges.some((c) => c.addendumId === a.id)) return res.status(409).json({ error: "This agreement's fee is already on the settlement." });
      // A victim protection notice: only the amount it allows (lib/addenda.js victimCharge).
      if (a.kind === "VICTIM_NOTICE") {
        const full = await prisma.lease.findUnique({ where: { id: lease.id }, include: { property: true, leaseTenants: true } });
        const allowed = victimCharge(a, full);
        if (!allowed) return res.status(409).json({ error: "The law doesn't allow this charge: record the written statement of your losses, in time, on the notice first." });
        if (Number(amount) > allowed.amount + 0.004) return res.status(400).json({ error: `The law allows at most ${allowed.amount.toFixed(2)} for this.` });
      }
    }
    const s = await prisma.leaseSettlement.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id }, update: {} });
    // From the move-out inspection, a maintenance request for the repair can be
    // opened at the same time (Taylor, 2026-12-04), tied to the Specs item.
    if (createMaintenanceRequest && inspectionItemId && !maintenanceRequestId) {
      const item = await prisma.inspectionItem.findUnique({ where: { id: inspectionItemId } });
      const specField = SPEC_LINK_BY_TYPE[item.specType];
      const property = await prisma.property.findUnique({ where: { id: lease.propertyId } });
      const request = await prisma.maintenanceRequest.create({
        data: {
          userId: lease.userId,
          entityId: property.entityId,
          propertyId: lease.propertyId,
          title: description.trim(),
          description: [`${item.room}: ${item.name}, ${String(item.condition).toLowerCase()} at the move-out inspection.`, item.note].filter(Boolean).join(" "),
          reportedBy: "Move-out inspection",
          estimatedCost: Number(amount),
          ...(specField ? { [specField]: item.specId } : {}),
          statusChanges: { create: { toStatus: "OPEN" } },
        },
      });
      maintenanceRequestId = request.id;
    }
    await prisma.settlementCharge.create({ data: { settlementId: s.id, description: description.trim(), amount: Number(amount), inspectionItemId: inspectionItemId || null, addendumId: addendumId || null, maintenanceRequestId: maintenanceRequestId || null } });
    await sendSettlement(res, lease.id, 201);
  });

  router.delete("/:id/settlement/charges/:chargeId", async (req, res) => {
    const lease = await settlementLease(req, res, { write: true });
    if (!lease) return;
    const charge = lease.settlement?.charges.find((c) => c.id === req.params.chargeId);
    if (!charge) return res.status(404).json({ error: "Charge not found" });
    await prisma.settlementCharge.delete({ where: { id: charge.id } });
    await sendSettlement(res, lease.id);
  });

  // A charge's repair: the maintenance request for it, on this lease's
  // property (Taylor, 2026-12-04).
  async function chargeLinkError(lease, { maintenanceRequestId }) {
    if (maintenanceRequestId) {
      const m = await prisma.maintenanceRequest.findUnique({ where: { id: maintenanceRequestId } });
      if (!m || m.deleted || m.propertyId !== lease.propertyId || m.userId !== lease.userId) return "Maintenance request not found on this property";
    }
    return null;
  }

  router.put("/:id/settlement/charges/:chargeId", async (req, res) => {
    const lease = await settlementLease(req, res, { write: true });
    if (!lease) return;
    const charge = lease.settlement?.charges.find((c) => c.id === req.params.chargeId);
    if (!charge) return res.status(404).json({ error: "Charge not found" });
    const body = req.body || {};
    const data = {};
    if ("maintenanceRequestId" in body) data.maintenanceRequestId = body.maintenanceRequestId || null;
    const linkError = await chargeLinkError(lease, data);
    if (linkError) return res.status(404).json({ error: linkError });
    await prisma.settlementCharge.update({ where: { id: charge.id }, data });
    await sendSettlement(res, lease.id);
  });

  // The repairs a charge can be linked to: the property's maintenance
  // requests since the lease began, with their cost and how many files.
  router.get("/:id/settlement/link-options", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const since = lease.startDate ? new Date(lease.startDate) : undefined;
    const requests = await prisma.maintenanceRequest.findMany({
      where: { propertyId: lease.propertyId, userId: lease.userId, deleted: false, ...(since ? { reportedDate: { gte: since } } : {}) },
      orderBy: { reportedDate: "desc" },
      include: { documents: { select: { id: true } }, expenses: { where: { deleted: false }, select: { documents: { select: { id: true } } } } },
    });
    res.json({
      maintenanceRequests: requests.map((m) => ({
        id: m.id,
        title: m.title,
        reportedDate: m.reportedDate,
        status: m.status,
        cost: m.actualCost != null ? Number(m.actualCost) : m.estimatedCost != null ? Number(m.estimatedCost) : null,
        costIsEstimate: m.actualCost == null && m.estimatedCost != null,
        files: m.documents.length + m.expenses.reduce((a, e) => a + e.documents.length, 0),
      })),
    });
  });

  // Delivery records (Taylor, 2026-12-04): how the statement, a notice or the
  // refund reached each tenant. Editable after closing too.
  const DELIVERY_WHAT = ["STATEMENT", "NOTICE", "REFUND"];
  const DELIVERY_METHODS = ["MAIL", "HAND", "EMAIL"];
  const DELIVERY_FILE_KINDS = ["MAIL_RECEIPT", "RETURN_RECEIPT", "SIGNED_RECEIPT", "OTHER"];
  const DELIVERY_FIELDS = ["tenantId", "recipientName", "what", "method", "address", "addressStreet", "addressUnit", "addressCity", "addressState", "addressZip", "email", "sentOn", "mailService", "trackingNumber", "handedTo", "cameBackOn", "notes"];
  function deliveryData(body, lease, existing = {}) {
    // The address in parts (2026-12-09); its one line is what the delivery shows.
    const addressError = applyAddressParts(body, existing, "settlementDelivery");
    if (addressError) return { error: addressError };
    const data = {};
    for (const f of DELIVERY_FIELDS) {
      if (!(f in body)) continue;
      const v = typeof body[f] === "string" ? body[f].trim() : body[f];
      data[f] = v === "" || v === undefined ? null : v;
    }
    for (const f of ["sentOn", "cameBackOn"]) if (data[f]) data[f] = new Date(data[f]);
    if ("what" in data && !DELIVERY_WHAT.includes(data.what)) return { error: `what must be one of: ${DELIVERY_WHAT.join(", ")}` };
    if ("method" in data && !DELIVERY_METHODS.includes(data.method)) return { error: `method must be one of: ${DELIVERY_METHODS.join(", ")}` };
    if (data.mailService && !MAIL_SERVICES[data.mailService]) return { error: `mailService must be one of: ${Object.keys(MAIL_SERVICES).join(", ")}` };
    if (data.tenantId && !settlementTenants(lease).some((t) => t.id === data.tenantId)) return { error: "That tenant isn't on this lease." };
    return { data };
  }
  function findDelivery(lease, req, res) {
    const d = lease.settlement?.deliveries.find((x) => x.id === req.params.deliveryId);
    if (!d) res.status(404).json({ error: "Delivery not found" });
    return d;
  }

  router.post("/:id/settlement/deliveries", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const { data, error } = deliveryData(req.body || {}, lease);
    if (error) return res.status(400).json({ error });
    if (!data.recipientName || !data.method) return res.status(400).json({ error: "Missing required field(s): recipientName, method" });
    const s = await prisma.leaseSettlement.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id }, update: {} });
    await prisma.settlementDelivery.create({ data: { what: "STATEMENT", ...data, settlementId: s.id } });
    await sendSettlement(res, lease.id, 201);
  });

  router.put("/:id/settlement/deliveries/:deliveryId", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const d = findDelivery(lease, req, res);
    if (!d) return;
    const { data, error } = deliveryData(req.body || {}, lease, d);
    if (error) return res.status(400).json({ error });
    if ("recipientName" in data && !data.recipientName) return res.status(400).json({ error: "A delivery needs who it went to." });
    if ("method" in data && !data.method) return res.status(400).json({ error: "A delivery needs how it went." });
    await prisma.settlementDelivery.update({ where: { id: d.id }, data });
    await sendSettlement(res, lease.id);
  });

  router.delete("/:id/settlement/deliveries/:deliveryId", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const d = findDelivery(lease, req, res);
    if (!d) return;
    for (const f of d.files) await r2.deleteObject(f.documentKey);
    if (d.receiptPdfKey) await r2.deleteObject(d.receiptPdfKey);
    await prisma.settlementDelivery.delete({ where: { id: d.id } });
    await sendSettlement(res, lease.id);
  });

  router.post("/:id/settlement/deliveries/:deliveryId/files/upload-url", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const d = findDelivery(lease, req, res);
    if (!d) return;
    const { fileName, contentType } = req.body || {};
    if (!fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): fileName, contentType" });
    if (!ATTACHMENT_TYPES.includes(contentType)) return res.status(400).json({ error: "Upload a PDF or a photo (JPEG or PNG)." });
    const key = `leases/${lease.id}/settlement/deliveries/${d.id}/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });

  router.post("/:id/settlement/deliveries/:deliveryId/files/confirm", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const d = findDelivery(lease, req, res);
    if (!d) return;
    const { key, fileName, kind } = req.body || {};
    if (!key || !fileName || !kind) return res.status(400).json({ error: "Missing required field(s): key, fileName, kind" });
    if (!DELIVERY_FILE_KINDS.includes(kind)) return res.status(400).json({ error: `kind must be one of: ${DELIVERY_FILE_KINDS.join(", ")}` });
    if (!key.startsWith(`leases/${lease.id}/settlement/deliveries/${d.id}/`)) return res.status(400).json({ error: "Key does not belong to this delivery" });
    await prisma.settlementDeliveryFile.create({ data: { deliveryId: d.id, kind, fileName, documentKey: key } });
    await sendSettlement(res, lease.id, 201);
  });

  router.get("/:id/settlement/deliveries/:deliveryId/files/:fileId/download-url", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const d = findDelivery(lease, req, res);
    if (!d) return;
    const f = d.files.find((x) => x.id === req.params.fileId);
    if (!f) return res.status(404).json({ error: "File not found" });
    res.json({ downloadUrl: await r2.getDownloadUrl(f.documentKey, f.fileName) });
  });

  router.delete("/:id/settlement/deliveries/:deliveryId/files/:fileId", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const d = findDelivery(lease, req, res);
    if (!d) return;
    const f = d.files.find((x) => x.id === req.params.fileId);
    if (!f) return res.status(404).json({ error: "File not found" });
    await r2.deleteObject(f.documentKey);
    await prisma.settlementDeliveryFile.delete({ where: { id: f.id } });
    await sendSettlement(res, lease.id);
  });

  // The statement's figures and parties, for the PDFs.
  async function statementData(lease) {
    const closed = lease.settlement?.closedAs;
    const figures = closed ? lease.settlement.closedFigures : await liveFigures(lease);
    const view = depositReturnView(lease, figures);
    const p = lease.property;
    const entity = p.entity || {};
    const REFUND_WORDS = { CHECK_MAIL: "by check in the mail", ELECTRONIC: "electronically", IN_PERSON: "in person" };
    return {
      figures,
      view,
      date: new Date(),
      landlord: entity.legalName || "Landlord",
      landlordAddress: entity.mailingAddress || null,
      tenants: view.tenants.map((t) => t.name),
      property: [p.address1, p.address2, `${p.city}, ${p.state} ${p.zip}`].filter(Boolean).join(", "),
      tenancyEnded: lease.moveOut?.tenancyEndsOn || (lease.moveOut?.reason === "TERM_ENDED" ? lease.endDate : null),
      movedOut: lease.moveOut?.movedOutOn || null,
      refundMethod: REFUND_WORDS[lease.settlement?.refundMethod] || null,
      payableTo: view.refundSplit ? null : lease.settlement?.refundPayableTo || view.payeeAll,
      split: view.refundSplit,
      requiredText: view.guide?.requiredText || null,
      sworn: p.state === "MA",
    };
  }
  const shrink = (bytes) => require("sharp")(bytes).rotate().resize(1200, 1200, { fit: "inside", withoutEnlargement: true }).jpeg({ quality: 75 }).toBuffer();
  const IMAGE_NAME = /\.(jpe?g|png|webp|heic|heif)$/i;

  // The itemized statement (kind STATEMENT) or Florida's notice of intention
  // (kind FL_NOTICE). Made again whenever asked; the statement's latest copy
  // is kept on the settlement.
  // The itemized statement PDF, with the repair's files and its expenses' receipts
  // and the move-out photos of the inspection items charged for: images drawn in,
  // other files listed.
  async function statementPdf(lease, d, opts) {
    // The repair's files and its expenses' receipts, and the move-out photos of the
    // inspection items charged for: images drawn in, other files listed.
    const images = [];
    const enclosures = [];
    for (const c of d.figures.charges) {
      const charge = lease.settlement?.charges.find((x) => x.id === c.id);
      const repairDocs = [...(charge?.maintenanceRequest?.documents || []), ...(charge?.maintenanceRequest?.expenses || []).flatMap((e) => e.documents)];
      for (const doc of repairDocs) {
        if (IMAGE_NAME.test(doc.fileName) && images.length < 30) {
          try {
            images.push({ caption: `For "${c.description}": ${doc.fileName}`, buffer: await shrink(await r2.getObject(doc.documentKey)) });
            continue;
          } catch {
            /* listed below instead */
          }
        }
        enclosures.push(`For "${c.description}": ${doc.fileName}`);
      }
      if (c.inspectionItemId) {
        const media = await prisma.inspectionMedia.findMany({ where: { itemId: c.inspectionItemId, contentType: { startsWith: "image/" } }, orderBy: { uploadedAt: "asc" }, take: 3 });
        for (const m of media) {
          if (images.length >= 30) break;
          try {
            images.push({ caption: `Move-out photo for "${c.description}"`, buffer: await shrink(await r2.getObject(m.documentKey)) });
          } catch {
            enclosures.push(`Move-out photo for "${c.description}": ${m.fileName}`);
          }
        }
      }
    }
    return buildStatementPdf({ ...d, images, enclosures }, opts);
  }

  // Send the statement (Notifications part 4, 2026-12-12; lib/formalNotices.js):
  // the PDF frozen and e-mailed to each tenant, as the delivery where e-mail counts
  // under the place's deposit law and a copy elsewhere; each e-mail is recorded as
  // a delivery on the card, and the portal shows it. Allowed after the settlement
  // closes (the statement often goes with it).
  router.post("/:id/settlement/send-statement", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const d = await statementData(lease);
    const generatedAt = new Date();
    d.dateText = localDay(generatedAt, req.body?.timeZone);
    const pdfBuffer = await statementPdf(lease, d, { generatedAt, timeZone: req.body?.timeZone });
    const guide = depositReturnGuide(lease.property.state, lease.property.facts?.county);
    const counts = guide?.email === "counts";
    const why = counts ? "E-mail counts as delivery of the statement here." : guide?.email ? `E-mail counts here only ${guide.email}; mail it or hand it over too unless that's so.` : "E-mail doesn't count as delivery of the statement here: mail it or hand it over too.";
    const tenants = settlementTenants(lease);
    if (!tenants.length) return res.status(409).json({ error: "No tenant is on this lease to send it to." });
    const deliveries = tenants.map((t) => ({ tenantId: t.id, name: [t.firstName, t.lastName].filter(Boolean).join(" "), email: t.email || null, emailCounts: counts, why }));
    const text = {
      title: "Security Deposit Statement",
      dateLine: `Date notice was sent: ${d.dateText || formalLongDay(generatedAt)}`,
      to: `To: ${d.tenants.join(", ")}, ${d.property}`,
      leaseLine: `This statement is given under the lease for ${d.property}.`,
      paragraphs: ["Landlord's itemized statement of the security deposit is attached: what was kept from the deposits, and why, and any refund or balance."],
      lines: [],
      signoff: [d.landlord],
    };
    const notice = await sendNotice({ lease, userId: req.currentUser.id, kind: "DEPOSIT_STATEMENT", text, pdfBuffer, deliveries, r2, sendEmail });
    // Each e-mail on the card's deliveries; the statement's sent day if not set yet.
    const s = await prisma.leaseSettlement.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id }, update: {} });
    const day = new Date(`${formalYmd(generatedAt)}T00:00:00Z`);
    for (const t of deliveries.filter((x) => x.email)) {
      await prisma.settlementDelivery.create({ data: { settlementId: s.id, tenantId: t.tenantId, recipientName: t.name, what: "STATEMENT", method: "EMAIL", email: t.email, sentOn: day, notes: `Sent from the app (${notice.title}).` } });
    }
    if (!s.statementSentOn) await prisma.leaseSettlement.update({ where: { id: s.id }, data: { statementSentOn: day, ...(s.statementMethod ? {} : { statementMethod: "EMAIL" }) } });
    await sendSettlement(res, lease.id, 201);
  });

  router.post("/:id/settlement/statement-pdf", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const kind = req.body?.kind === "FL_NOTICE" ? "FL_NOTICE" : "STATEMENT";
    if (kind === "FL_NOTICE" && lease.property.state !== "FL") return res.status(400).json({ error: "This notice is Florida's." });
    const d = await statementData(lease);
    const generatedAt = new Date();
    d.dateText = localDay(generatedAt, req.body?.timeZone);
    const opts = { generatedAt, timeZone: req.body?.timeZone };
    let bytes;
    if (kind === "FL_NOTICE") bytes = await buildFloridaNoticePdf(d, opts);
    else bytes = await statementPdf(lease, d, opts);
    const s = await prisma.leaseSettlement.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id }, update: {} });
    const key = `leases/${lease.id}/settlement/${kind === "FL_NOTICE" ? "notice" : "statement"}-${generatedAt.getTime()}.pdf`;
    await r2.putObject(key, bytes, "application/pdf");
    if (kind === "STATEMENT") {
      if (s.statementPdfKey) await r2.deleteObject(s.statementPdfKey);
      await prisma.leaseSettlement.update({ where: { id: s.id }, data: { statementPdfKey: key, statementPdfAt: generatedAt } });
    }
    const name = `${kind === "FL_NOTICE" ? "Notice of intention to impose claim" : "Deposit statement"}, ${fileTime(generatedAt, req.body?.timeZone)}.pdf`;
    res.json({ downloadUrl: await r2.getDownloadUrl(key, name) });
  });

  // The receipt a tenant signs when the statement, notice or refund is
  // handed over: printed, signed and uploaded (a finger signature comes with
  // "Lease signing").
  router.post("/:id/settlement/deliveries/:deliveryId/receipt-pdf", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const d = findDelivery(lease, req, res);
    if (!d) return;
    if (d.method !== "HAND") return res.status(400).json({ error: "A receipt is for something handed over." });
    const sd = await statementData(lease);
    const f = sd.figures;
    const what = [];
    if (d.what === "NOTICE") what.push(lease.property.state === "FL" ? "The notice of intention to impose a claim on the security deposit" : "The notice about the security deposit");
    if (d.what === "STATEMENT") what.push("The itemized statement of the security deposit");
    if ((d.what === "STATEMENT" || d.what === "REFUND") && f.refundDue > 0) {
      // Under a refund split, the person handed it receives their own share.
      const share = sd.split?.shares.find((s) => s.tenantId === d.tenantId);
      if (sd.split && share) what.push(`A refund of ${pdfMoney(share.amount)}, ${share.name}'s ${share.percent}% share under Addendum ${sd.split.number}${sd.refundMethod ? `, ${sd.refundMethod}` : ""}`);
      else what.push(`A refund of ${pdfMoney(f.refundDue)}${sd.refundMethod ? `, ${sd.refundMethod}` : ""}${sd.payableTo ? `, payable to ${sd.payableTo}` : ""}`);
    }
    const generatedAt = new Date();
    const bytes = await buildDeliveryReceiptPdf({ landlord: sd.landlord, property: sd.property, recipient: d.handedTo || d.recipientName, handedOn: d.sentOn, what }, { generatedAt, timeZone: req.body?.timeZone });
    const key = `leases/${lease.id}/settlement/deliveries/${d.id}/receipt-${generatedAt.getTime()}.pdf`;
    await r2.putObject(key, bytes, "application/pdf");
    if (d.receiptPdfKey) await r2.deleteObject(d.receiptPdfKey);
    await prisma.settlementDelivery.update({ where: { id: d.id }, data: { receiptPdfKey: key, receiptPdfAt: generatedAt } });
    res.json({ downloadUrl: await r2.getDownloadUrl(key, `Receipt for ${d.recipientName}, ${fileTime(generatedAt, req.body?.timeZone)}.pdf`) });
  });

  // A payment toward the balance beyond rent and late fees, or a correcting
  // entry (negative, with a note). Allowed after closing too: it's added,
  // never an edit. One Income row, like every real payment.
  router.post("/:id/settlement/payments", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const { date, notes } = req.body || {};
    const paid = paymentMethodFields(req.body || {}, { required: !(Number(req.body?.amount) < 0) }); // a correcting entry isn't a payment
    if (paid.error) return res.status(400).json({ error: paid.error });
    const amount = Number(req.body?.amount);
    if (!date || !amount) return res.status(400).json({ error: "Missing required field(s): date, amount" });
    if (amount < 0 && !notes?.trim()) return res.status(400).json({ error: "A correcting entry (a negative amount) needs a note saying what it corrects." });
    const property = await prisma.property.findUnique({ where: { id: lease.propertyId } });
    const s = await prisma.leaseSettlement.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id }, update: {} });
    await prisma.income.create({
      data: { userId: lease.userId, entityId: property.entityId, propertyId: lease.propertyId, leaseId: lease.id, settlementId: s.id, category: "OTHER", amount, date: new Date(date), ...paid.data, notes: notes?.trim() || "Move-out settlement" },
    });
    await sendSettlement(res, lease.id, 201);
  });

  // Closing freezes the settlement for good (Taylor, 2026-12-01): its figures
  // are saved, the deposits record what came back, and nothing reopens it.
  router.post("/:id/settlement/close", async (req, res) => {
    const lease = await settlementLease(req, res);
    if (!lease) return;
    const { closedAs } = req.body || {};
    const figures = await liveFigures(lease);
    const error = closeError(figures, lease.settlement, closedAs);
    if (error) return res.status(400).json({ error });
    const settlement = lease.settlement || (await prisma.leaseSettlement.create({ data: { leaseId: lease.id } }));
    await prisma.$transaction([
      ...depositUpdates(figures, settlement).map((u) => prisma.deposit.update({ where: { id: u.id }, data: u.data })),
      prisma.leaseSettlement.update({ where: { id: settlement.id }, data: { closedAs, closedAt: new Date(), closedFigures: figures } }),
    ]);
    await sendSettlement(res, lease.id);
  });

  router.post("/:id/fees", async (req, res) => {
    const lease = await ownedLease(req, res);
    if (!lease) return;
    const { data, error } = validateFee(req.body || {}, {}, lease.property?.state);
    if (error) return res.status(400).json({ error });
    const feeRule = feeProblem(data, lease.property?.state);
    if (feeRule?.refuse) return res.status(400).json({ error: feeRule.refuse });
    // A refundable fee is security, counted toward the deposit limit (depositCaps.js).
    if (data.refundable === true) {
      const fees = [...(await prisma.leaseFee.findMany({ where: { leaseId: lease.id } })), data];
      const cap = await depositCapFor(lease, { fees });
      if (cap.refuse) return res.status(400).json({ error: cap.refuse });
    }
    const fee = await prisma.leaseFee.create({ data: { ...data, leaseId: lease.id } });
    res.status(201).json(fee);
  });
  router.put("/:id/fees/:feeId", async (req, res) => {
    const lease = await ownedLease(req, res);
    if (!lease) return;
    const existing = await prisma.leaseFee.findUnique({ where: { id: req.params.feeId } });
    if (!existing || existing.leaseId !== lease.id) return res.status(404).json({ error: "Fee not found" });
    const { data, error } = validateFee(req.body || {}, { ...existing, amount: existing.amount === null ? null : Number(existing.amount) }, lease.property?.state);
    if (error) return res.status(400).json({ error });
    const feeRule = feeProblem(data, lease.property?.state);
    if (feeRule?.refuse) return res.status(400).json({ error: feeRule.refuse });
    if ((data.refundable ?? existing.refundable) === true) {
      const fees = (await prisma.leaseFee.findMany({ where: { leaseId: lease.id } })).map((f) => (f.id === existing.id ? { ...f, ...data } : f));
      const cap = await depositCapFor(lease, { fees });
      if (cap.refuse) return res.status(400).json({ error: cap.refuse });
    }
    res.json(await prisma.leaseFee.update({ where: { id: existing.id }, data }));
  });
  router.delete("/:id/fees/:feeId", async (req, res) => {
    const lease = await ownedLease(req, res);
    if (!lease) return;
    const existing = await prisma.leaseFee.findUnique({ where: { id: req.params.feeId } });
    if (!existing || existing.leaseId !== lease.id) return res.status(404).json({ error: "Fee not found" });
    await prisma.leaseFee.delete({ where: { id: existing.id } });
    res.status(204).send();
  });

  // "Still true" for the property's changeable answers (Known conditions,
  // Taylor, 2026-11-28): records the time for each id given.
  router.post("/:id/confirm-conditions", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    const ids = Array.isArray(req.body?.ids) ? req.body.ids : [];
    if (ids.length === 0 || ids.some((id) => !RECHECK_IDS.has(id))) {
      return res.status(400).json({ error: "ids must list the property answers being confirmed" });
    }
    const now = new Date().toISOString();
    const confirmedConditions = { ...(lease.confirmedConditions || {}), ...Object.fromEntries(ids.map((id) => [id, now])) };
    await prisma.lease.update({ where: { id: lease.id }, data: { confirmedConditions } });
    const full = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });
    res.json(withComputedLeaseFields(full));
  });

  // The PDF's checks and inputs, shared by a draft's preview and the copy for
  // signature: every question that decides a Required clause answered, every
  // Required clause that applies on the lease (Legal duty ones only warn;
  // Taylor, 2026-11-22), no blank holding the PDF, and no library change the
  // landlord hasn't reviewed (Taylor, 2026-11-24). Returns { status, body }
  // when something holds it, else what the PDF and the freeze need.
  async function preparePdf(lease, userId) {
    const rentProblems = scheduleProblems(lease, lease.property?.state, await priorLeaseFor(lease));
    if (rentProblems.length > 0) {
      return { status: 409, body: { error: `Fix the rent changes on the Rent card first: ${rentProblems.join(" ")}`, rentScheduleProblems: rentProblems } };
    }
    const cap = await depositCapFor(lease);
    if (cap.refuse) return { status: 409, body: { error: `Lower the security deposit first: ${cap.refuse}` } };
    const petRent = petRentProblem({ state: lease.property?.state, lease, totalPetRent: Number(lease.petRentAmount || 0) });
    if (petRent) return { status: 409, body: { error: `Lower the pet rent first: ${petRent}` } };
    const feeRules = leaseFeeProblems(lease, lease.property?.state);
    if (feeRules.refuse.length) return { status: 409, body: { error: `Fix the fees first. ${feeRules.refuse.join(" ")}` } };
    const ruleCtx = await ruleContext(lease, userId);
    const forState = CLAUSE_TEMPLATES.filter((t) => (t.states || []).includes(lease.property?.state));
    const blockingQuestions = notPending(missingFacts(forState, ruleCtx), conditionsToConfirm(lease), (q) => q.id).filter((q) => q.blocks);
    if (blockingQuestions.length > 0) {
      return {
        status: 409,
        body: {
          error: `Answer ${blockingQuestions.length === 1 ? "the question" : `the ${blockingQuestions.length} questions`} at the top of the Lease Builder first; ${blockingQuestions.length === 1 ? "it decides" : "they decide"} which required clauses this lease needs.`,
          blockingQuestions: blockingQuestions.map((q) => ({ key: q.key, label: q.label })),
        },
      };
    }
    const { required } = await requiredClauses(lease, userId, ruleCtx);
    const missingRequired = required.filter((c) => !c.attached);
    if (missingRequired.length > 0) {
      return {
        status: 409,
        body: { error: `This lease is missing clauses the law requires: ${missingRequired.map((c) => c.title).join("; ")}. Add them in the Lease Builder first.`, missingRequired },
      };
    }
    const current = currentClauses(lease);
    const toReview = clausesNeedingReview(current);
    if (toReview.length > 0) {
      return {
        status: 409,
        body: {
          error: `Review ${toReview.length === 1 ? "this clause" : "these clauses"} in the Lease Builder first: ${toReview.map((c) => `${c.title} (${c.status === "UPDATED" ? "wording updated" : "no longer in the library"})`).join(", ")}.`,
          clausesToReview: toReview,
        },
      };
    }
    const { context, property, entity, tenants } = leaseContext(lease);
    const holding = blanksHoldingPdf(current, context);
    if (holding.length > 0) {
      return {
        status: 409,
        body: {
          error: `Fill these in in the Lease Builder first: ${holding.map((b) => `${b.label} (${b.clauses.join("; ")})`).join(", ")}.`,
          holdingBlanks: holding.map((b) => ({ key: b.key, label: b.label, clauses: b.clauses })),
        },
      };
    }
    const clauses = orderAndLabelClauses(current).map((clause) => ({ ...clause, resolvedBodyText: substituteVariables(clause.bodyText, context) }));
    // The first page's money block, from the same data as the fee clauses.
    const summary = moneyBlock({ lease, property, context });
    return { property, entity, tenants, clauses, summary };
  }

  // A draft's preview PDF, marked DRAFT on every page and in its file name.
  // It goes in its own slot and never touches the signed copy (2026-11-29).
  router.post("/:id/generate-document", async (req, res) => {
    let lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: leaseInclude });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (await syncDraftClauses(lease.id, req.currentUser.id)) lease = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });
    const prepared = await preparePdf(lease, req.currentUser.id);
    if (prepared.status) return res.status(prepared.status).json(prepared.body);
    const generatedAt = new Date();
    const pdfBuffer = await buildLeasePdf({ lease, ...prepared, copy: "DRAFT", generatedAt, timeZone: req.body?.timeZone });
    const key = `leases/${lease.id}/draft-lease-${generatedAt.getTime()}.pdf`;
    if (lease.generatedDocumentKey) await r2.deleteObject(lease.generatedDocumentKey);
    await r2.putObject(key, pdfBuffer, "application/pdf");
    const updatedLease = await prisma.lease.update({ where: { id: lease.id }, data: { generatedDocumentKey: key, generatedDocumentAt: generatedAt }, include: leaseInclude });
    // What the PDF's pages couldn't hold where the law puts it (2026-12-07).
    res.json({ ...withComputedLeaseFields(updatedLease), pdfWarnings: pdfBuffer.warnings || [] });
  });

  router.get("/:id/generated-document-url", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (!lease.generatedDocumentKey) return res.status(404).json({ error: "No PDF generated yet" });
    const name = `${lease.stage === "DRAFT" ? "Draft lease" : "Lease for signature"}, ${fileTime(lease.generatedDocumentAt, req.query.timeZone)}.pdf`;
    res.json({ downloadUrl: await r2.getDownloadUrl(lease.generatedDocumentKey, name) });
  });

  // Lock for signing (Taylor, 2026-11-29): the same checks as the PDF, then
  // every clause keeps the text it reads now, filled in, and the copy
  // for signature is made. Nothing on the lease changes until signing is
  // canceled.
  router.post("/:id/lock", async (req, res) => {
    let lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: leaseInclude });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (await syncDraftClauses(lease.id, req.currentUser.id)) lease = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });
    if (lease.stage !== "DRAFT") return res.status(409).json({ error: frozenError(lease) });
    if ((lease.leaseClauses || []).length === 0) return res.status(409).json({ error: "Add the lease's clauses before locking it for signing." });
    const prepared = await preparePdf(lease, req.currentUser.id);
    if (prepared.status) return res.status(prepared.status).json(prepared.body);
    const lockedAt = new Date();
    const pdfBuffer = await buildLeasePdf({ lease, ...prepared, copy: "FOR_SIGNATURE", generatedAt: lockedAt, timeZone: req.body?.timeZone });
    const key = `leases/${lease.id}/lease-for-signature-${lockedAt.getTime()}.pdf`;
    await r2.putObject(key, pdfBuffer, "application/pdf");
    if (lease.generatedDocumentKey) await r2.deleteObject(lease.generatedDocumentKey);
    await prisma.$transaction([
      ...prepared.clauses.map((c) => prisma.leaseClause.update({ where: { id: c.id }, data: { frozenText: c.resolvedBodyText, frozenFormat: ownFormatOf(c) ?? Prisma.DbNull } })),
      prisma.lease.update({ where: { id: lease.id }, data: { stage: "OUT_FOR_SIGNING", lockedAt, generatedDocumentKey: key, generatedDocumentAt: lockedAt } }),
    ]);
    const updated = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });
    res.json({ ...withComputedLeaseFields(updated), pdfWarnings: pdfBuffer.warnings || [] });
  });

  // Signing canceled (the deal fell through, or the lease needs a change): back
  // to a draft, which follows the library and the linked records again. The
  // copy for signature goes; an uploaded signed copy has to be removed first.
  router.post("/:id/cancel-signing", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (lease.stage !== "OUT_FOR_SIGNING") {
      return res.status(409).json({ error: lease.stage === "SIGNED" ? frozenError(lease) : "This lease isn't out for signing." });
    }
    if (lease.documentKey) return res.status(409).json({ error: "Remove the uploaded signed copy first." });
    if (lease.generatedDocumentKey) await r2.deleteObject(lease.generatedDocumentKey);
    await prisma.$transaction([
      prisma.leaseClause.updateMany({ where: { leaseId: lease.id }, data: { frozenText: null, frozenFormat: Prisma.DbNull } }),
      prisma.lease.update({ where: { id: lease.id }, data: { stage: "DRAFT", lockedAt: null, generatedDocumentKey: null, generatedDocumentAt: null } }),
    ]);
    const updated = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });
    res.json(withComputedLeaseFields(updated));
  });

  // Mark as signed (Taylor, 2026-11-29): only with the signed copy uploaded, so
  // a wrong upload can't freeze a lease by accident. A lease written outside
  // the app (no clauses here) can be marked signed from a draft. Signed is
  // frozen forever.
  router.post("/:id/mark-signed", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { leaseClauses: { select: { id: true } } } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }
    if (lease.stage === "SIGNED") return res.status(409).json({ error: "This lease is already signed." });
    if (lease.stage === "DRAFT" && lease.leaseClauses.length > 0) {
      return res.status(409).json({ error: "Lock the lease for signing first, so the signed copy matches what's locked." });
    }
    if (!lease.documentKey) return res.status(409).json({ error: "Upload the signed copy first." });
    await prisma.lease.update({ where: { id: lease.id }, data: { stage: "SIGNED", signedAt: new Date() } });
    if (lease.renewsLeaseId) await carryDepositsOver(lease);
    const updated = await prisma.lease.findUnique({ where: { id: lease.id }, include: leaseInclude });
    res.json(withComputedLeaseFields(updated));
  });

  // Compute-on-read per-month payment history for this lease — see
  // rentTracker.js for the full logic. Nothing here is stored; it's
  // recomputed fresh from this lease's own RENT/LATE_FEE/PET_RENT Income
  // rows (matched by appliesToPeriod, not `date`) and any LateFeeWaiver rows
  // every time this endpoint is called.
  router.get("/:id/rent-tracker", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { ...RENT_TRACKER_INCLUDE } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    const [incomes, waivers] = await Promise.all([
      loadRentTrackerIncomes(lease.id),
      prisma.lateFeeWaiver.findMany({ where: { leaseId: lease.id } }),
    ]);

    res.json(buildRentTracker({ lease, incomes, waivers, today: new Date() }));
  });

  // Suggests how a lump payment would split across what's outstanding, per
  // the library's Application of Payments default (rent first, oldest
  // period first, then fees) — a preview only, nothing is written. Bookkeeping
  // only; never a legal eviction-eligibility determination (see memory
  // `project_late_fees_not_eviction_basis`).
  router.post("/:id/rent-payments/preview", async (req, res) => {
    const amount = Number(req.body.amount);
    if (!amount || amount <= 0) {
      return res.status(400).json({ error: "amount must be a positive number" });
    }

    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { ...RENT_TRACKER_INCLUDE } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    const [incomes, waivers] = await Promise.all([
      loadRentTrackerIncomes(lease.id),
      prisma.lateFeeWaiver.findMany({ where: { leaseId: lease.id } }),
    ]);

    const rows = buildRentTracker({ lease, incomes, waivers, today: new Date() });
    res.json(suggestPaymentAllocation({ rows, amount }));
  });

  // Logs a payment against this lease as exactly one Income row — matching
  // the one real transaction it is, so it's one place to attach a receipt
  // and one line in the Ledger, not a lump sum artificially broken apart.
  // The rent/fee/period breakdown a split payment covers is still tracked,
  // just as IncomeAllocation children *underneath* that single row (only
  // created when the payment actually spans more than one category/period —
  // most payments don't). Pass `allocations` directly (from a possibly-
  // edited preview) to use an exact split; otherwise the suggested
  // rent-first/oldest-first split is used, and a payment larger than
  // everything currently owed is rejected rather than silently dropping the
  // extra — the landlord has to say explicitly where an overpayment/
  // prepayment goes.
  router.post("/:id/rent-payments", async (req, res) => {
    const { date, notes } = req.body;
    const paid = paymentMethodFields(req.body, { required: true });
    if (paid.error) return res.status(400).json({ error: paid.error });
    if (!date) {
      return res.status(400).json({ error: "Missing required field(s): date" });
    }

    const lease = await prisma.lease.findUnique({ where: { id: req.params.id }, include: { ...RENT_TRACKER_INCLUDE } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    let allocations = req.body.allocations;
    if (!allocations) {
      const amount = Number(req.body.amount);
      if (!amount || amount <= 0) {
        return res.status(400).json({ error: "amount must be a positive number" });
      }

      const [incomes, waivers] = await Promise.all([
        loadRentTrackerIncomes(lease.id),
        prisma.lateFeeWaiver.findMany({ where: { leaseId: lease.id } }),
      ]);
      const rows = buildRentTracker({ lease, incomes, waivers, today: new Date() });
      const suggestion = suggestPaymentAllocation({ rows, amount });
      if (suggestion.unapplied > 0) {
        return res.status(400).json({
          error: `$${suggestion.unapplied} of this payment doesn't match anything currently owed — specify allocations explicitly to apply it (e.g. as a prepayment).`,
        });
      }
      allocations = suggestion.allocations;
    }

    if (!Array.isArray(allocations) || allocations.length === 0) {
      return res.status(400).json({ error: "allocations must be a non-empty array" });
    }
    for (const a of allocations) {
      if (!RENT_TRACKER_CATEGORIES.includes(a.category) || !a.period || !(Number(a.amount) > 0)) {
        return res.status(400).json({ error: "Each allocation needs a valid category, period, and positive amount" });
      }
    }

    const property = await prisma.property.findUnique({ where: { id: lease.propertyId } });
    const totalAmount = Math.round(allocations.reduce((sum, a) => sum + Number(a.amount), 0) * 100) / 100;

    const baseData = {
      userId: req.currentUser.id,
      entityId: property.entityId,
      propertyId: property.id,
      leaseId: lease.id,
      amount: totalAmount,
      date: new Date(date),
      ...paid.data,
      notes: notes || null,
    };

    const income =
      allocations.length === 1
        ? await prisma.income.create({
            data: { ...baseData, category: allocations[0].category, appliesToPeriod: monthStart(allocations[0].period) },
            include: { allocations: true },
          })
        : await prisma.income.create({
            data: {
              ...baseData,
              category: dominantCategory(allocations),
              allocations: {
                create: allocations.map((a) => ({ period: monthStart(a.period), category: a.category, amount: Number(a.amount) })),
              },
            },
            include: { allocations: true },
          });

    res.status(201).json({ income });
  });

  router.get("/:id/late-fee-waivers", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    const waivers = await prisma.lateFeeWaiver.findMany({ where: { leaseId: lease.id } });
    res.json(waivers);
  });

  // Records a landlord's decision to waive a period's accrued late fee —
  // see rentTracker.js's header comment for why this can't just be inferred
  // by the compute-on-read logic. One waiver per lease+period.
  router.post("/:id/late-fee-waivers", async (req, res) => {
    const { period, note } = req.body;
    if (!period) {
      return res.status(400).json({ error: "Missing required field(s): period" });
    }

    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    if (await settlementClosed(lease.id)) return res.status(409).json({ error: "This lease's move-out settlement is closed: late fee waivers can't change." });
    const normalizedPeriod = monthStart(period);
    const existing = await prisma.lateFeeWaiver.findUnique({
      where: { leaseId_period: { leaseId: lease.id, period: normalizedPeriod } },
    });
    if (existing) {
      return res.status(400).json({ error: "This period's late fee is already waived" });
    }

    const waiver = await prisma.lateFeeWaiver.create({
      data: { leaseId: lease.id, period: normalizedPeriod, note: note || null },
    });

    res.status(201).json(waiver);
  });

  router.delete("/:id/late-fee-waivers/:waiverId", async (req, res) => {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.id } });
    if (!lease || lease.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Lease not found" });
    }

    if (await settlementClosed(lease.id)) return res.status(409).json({ error: "This lease's move-out settlement is closed: late fee waivers can't change." });
    const waiver = await prisma.lateFeeWaiver.findUnique({ where: { id: req.params.waiverId } });
    if (!waiver || waiver.leaseId !== lease.id) {
      return res.status(404).json({ error: "Waiver not found" });
    }

    await prisma.lateFeeWaiver.delete({ where: { id: waiver.id } });

    res.status(204).send();
  });

  return router;
}

module.exports = createLeasesRoutes;
