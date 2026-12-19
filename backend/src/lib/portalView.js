// What a tenant sees of one rental in the portal (part 2, read-only;
// docs/tenant-portal.md, 2026-12-09). Everything is read through the
// person's own PortalAccess: their Tenant record, the leases they're on as a
// tenant (never as a guarantor), and that lease's property. Never shown:
// landlord notes, clause research or education, screening records, other
// tenants' contact details, the landlord's books or other properties.
const prisma = require("./prisma");
const { decrypt } = require("./crypto");
const { CATALOG, UTILITY_KINDS, UTILITY_WHO_PAYS } = require("./factCatalog");
const { buildRentTracker, RENT_TRACKER_INCLUDE } = require("./rentTracker");
const { loadRentTrackerIncomes } = require("./rentTrackerIncomes");
const { chargesForLeases } = require("./tenantCharges");
const { loadSettlementLease, liveSettlementFigures } = require("./settlementLoad");
const { questionsFor } = require("./chargeQuestions");
const { noticesFor, guideFor } = require("./tenantNotices");
const { TENANT_DOCUMENT_BY_ID } = require("./tenantDocuments");
const { tenantFormRequired } = require("./inspectionResponses");
const { newsFor } = require("./notifications");

const { tenantEmailNotice } = require("./emailNotices");
const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);
const num = (d) => (d == null ? null : Number(d));
const text = (v) => (typeof v === "string" && v.trim() ? v.trim() : null);
const optionLabel = (target, id, value) => CATALOG[target].find((q) => q.id === id)?.options?.find((o) => o.value === value)?.label || null;

// A lease the tenant may see: out for signing or signed (a draft is still the
// landlord's), or an older lease with its signed copy uploaded.
const shownToTenant = (lease) => !lease.deleted && (lease.stage !== "DRAFT" || Boolean(lease.documentKey));
const signedOrOlder = (lease) => lease.stage === "SIGNED" || (lease.stage === "DRAFT" && Boolean(lease.documentKey));

// The leases this tenant is on (not as a guarantor) that they may see, newest first.
async function tenantLeases(tenantId) {
  const rows = await prisma.leaseTenant.findMany({
    where: { tenantId, role: { not: "GUARANTOR" }, lease: { deleted: false } },
    include: { lease: true },
  });
  return rows
    .filter((lt) => shownToTenant(lt.lease))
    .map((lt) => ({ ...lt.lease, myRole: lt.role, leftOn: lt.leftOn }))
    .sort((a, b) => new Date(b.startDate) - new Date(a.startDate));
}

// Notice of intent to move out (part 6): on the current lease, or a signed one
// that hasn't started yet (Taylor, 2026-12-10: backing out before moving in,
// always early).
function noticeOpen(lease, today = new Date()) {
  if (isCurrent(lease, today)) return true;
  if (!signedOrOlder(lease) || !["ACTIVE", "MONTH_TO_MONTH"].includes(lease.status) || lease.leftOn) return false;
  return new Date(lease.startDate) > today;
}

// Current: signed, begun, not ended, and this tenant hasn't left it.
function isCurrent(lease, today = new Date()) {
  if (!signedOrOlder(lease) || !["ACTIVE", "MONTH_TO_MONTH"].includes(lease.status) || lease.leftOn) return false;
  if (new Date(lease.startDate) > today) return false;
  return lease.status === "MONTH_TO_MONTH" || !lease.endDate || new Date(lease.endDate) >= new Date(day(today));
}

function contactsFor(property, entity, leaseFacts = {}) {
  const f = property.facts || {};
  const manager = {
    company: text(f.managerCompany),
    name: text(f.managerName),
    phone: text(f.managerPhone),
    email: text(f.managerEmail),
    address: text(f.managerAddress),
  };
  const utilities = [
    ["Electricity", property.electricityProvider, property.electricityContact],
    ["Gas", property.gasProvider, property.gasContact],
    ["Water", property.waterProvider, property.waterContact],
    ["Sewer", property.sewerProvider, property.sewerContact],
    ["Trash", property.trashProvider, property.trashContact],
    ["Internet", property.internetProvider, property.internetContact],
  ]
    .filter(([, name]) => text(name))
    .map(([kind, name, contact]) => ({ kind, name: text(name), contact: text(contact) }));
  return {
    owner: { name: entity?.legalName || null, phone: text(entity?.contactPhone), email: text(entity?.contactEmail) },
    manager: Object.values(manager).some(Boolean) ? manager : null,
    emergencyPhone: text(f.emergencyPhone),
    repairContact: text(f.repairContact),
    notices: {
      address: text(leaseFacts.noticeAddress),
      recipient: text(f.noticeRecipientContact),
      serviceAgent: text(f.serviceAgentName) ? { name: text(f.serviceAgentName), phone: text(f.serviceAgentPhone), address: text(f.serviceAgentAddress) } : null,
    },
    rent: {
      payee: text(leaseFacts.rentPayeeName),
      address: text(leaseFacts.rentPaymentAddress),
      phone: text(leaseFacts.rentPayeePhone),
      forms: text(leaseFacts.rentPaymentForms),
      hours: text(leaseFacts.rentPaymentDaysHours),
      portalUrl: text(leaseFacts.paymentPortalUrl),
    },
    utilities,
  };
}

function propertyInfo(property) {
  const f = property.facts || {};
  const util = f.utilities || {};
  return {
    rules: f.hasWrittenRules === true && Array.isArray(f.propertyRulesList) ? f.propertyRulesList : [],
    smoking: f.smokingAllowed ? { policy: optionLabel("property", "smokingAllowed", f.smokingAllowed), areas: text(f.smokingAreas) } : null,
    petsAllowed: typeof f.petsAllowed === "boolean" ? f.petsAllowed : null,
    parking: {
      types: (Array.isArray(f.parkingTypes) ? f.parkingTypes : []).map((v) => optionLabel("property", "parkingTypes", v)).filter(Boolean),
      guest: f.guestParking === true ? { where: text(f.guestParkingWhere), limits: text(f.guestParkingLimits) } : null,
    },
    trash: {
      pickupDay: text(property.trashPickupDay),
      hauling: f.trashHauling ? optionLabel("property", "trashHauling", f.trashHauling) : null,
      canStorage: text(property.trashCanStorageLocation),
      recyclingLocation: f.recyclingElsewhere === true ? text(f.recyclingLocation) : null,
      recyclingInstructions: text(f.recyclingInstructions),
    },
    mailbox: text(property.mailboxLocation),
    utilities: UTILITY_KINDS.filter((u) => util[u.value]?.whoPays && util[u.value].whoPays !== "NOT_PROVIDED").map((u) => ({
      kind: u.label,
      whoPays: UTILITY_WHO_PAYS.find((o) => o.value === util[u.value].whoPays)?.label || null,
    })),
  };
}

async function sharedCodes(propertyId) {
  const rows = await prisma.propertyEntryCode.findMany({ where: { propertyId }, orderBy: [{ changedOn: "desc" }, { createdAt: "desc" }] });
  const seen = new Set();
  const out = [];
  for (const r of rows) {
    const key = r.label.trim().toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    if (r.shareWithTenant) out.push({ label: r.label, code: decrypt(r.codeEncrypted) });
  }
  return out.sort((a, b) => a.label.localeCompare(b.label));
}

async function leaseView(lease, tenantId) {
  const full = await prisma.lease.findUnique({
    where: { id: lease.id },
    include: {
      fees: { orderBy: { sortOrder: "asc" } },
      leaseTenants: { where: { role: { not: "GUARANTOR" } }, include: { tenant: { select: { id: true, firstName: true, lastName: true } } } },
      addenda: { where: { stage: { not: "DRAFT" } }, orderBy: { number: "asc" } },
      tenantDocuments: { where: { givenOn: { not: null } }, include: { propertyDocument: { select: { id: true } } } },
      deposits: { include: { additions: { where: { voidedAt: null }, orderBy: { receivedOn: "asc" } } } },
      moveOut: true,
    },
  });
  const signed = signedOrOlder(full);
  const view = {
    id: full.id,
    stage: full.stage,
    signed,
    status: full.status,
    startDate: day(full.startDate),
    endDate: day(full.endDate),
    monthlyRent: num(full.monthlyRent),
    rentDueDay: full.rentDueDay,
    securityDeposit: num(full.securityDepositAmount),
    petRent: num(full.petRentAmount),
    myRole: lease.myRole,
    leftOn: day(lease.leftOn),
    // Co-tenants see each other's names only (Taylor, 2026-12-08).
    tenants: full.leaseTenants.map((lt) => ({ name: `${lt.tenant.firstName} ${lt.tenant.lastName}`.trim(), role: lt.role, you: lt.tenant.id === tenantId })),
    fees: full.fees.map((f) => ({ name: f.name, amount: num(f.amount), amountNote: f.amountNote, frequency: f.frequency, refundable: f.refundable })),
    files: {
      signedCopy: full.documentKey ? { at: full.documentUploadedAt } : null,
      copyForSignature: full.generatedDocumentKey && full.stage !== "DRAFT" ? { at: full.generatedDocumentAt } : null,
    },
    addenda: full.addenda.map((a) => ({
      id: a.id,
      number: a.number,
      title: a.kind === "CUSTOM" ? a.terms?.title || `Addendum ${a.number}` : `Addendum ${a.number}`,
      signed: a.stage === "SIGNED",
      signedCopy: Boolean(a.documentKey),
      copyForSignature: Boolean(a.generatedDocumentKey),
    })),
    documents: full.tenantDocuments
      .map((d) => {
        const doc = TENANT_DOCUMENT_BY_ID[d.documentId];
        if (!doc) return null;
        return {
          id: d.id,
          title: doc.title,
          givenOn: day(d.givenOn),
          signedCopy: Boolean(d.documentKey),
          written: Boolean(d.writtenDocumentKey),
          propertyFile: Boolean(d.propertyDocument),
          official: (doc.shipped || []).map((s) => ({ file: s.file, name: s.name })),
          officialPage: doc.download ? { url: doc.download.url, label: doc.download.label } : null,
        };
      })
      .filter(Boolean),
    deposits: full.deposits.map((d) => ({ type: d.type, amountHeld: num(d.amountHeld), received: [{ amount: num(d.amountReceived ?? d.amountHeld), on: day(d.dateReceived) }, ...d.additions.map((a) => ({ amount: num(a.amount), on: day(a.receivedOn) }))], dateReceived: day(d.dateReceived), status: d.status, returnedAmount: num(d.returnedAmount), returnedDate: day(d.returnedDate) })),
    depositHeldAt: text(full.facts?.depositLocation) || (text(full.facts?.depositBankName) ? [full.facts.depositBankName, full.facts.depositBankAddress, full.facts.depositBankCity].map(text).filter(Boolean).join(", ") : null),
    moveOut: full.moveOut ? { tenancyEndsOn: day(full.moveOut.tenancyEndsOn), movedOutOn: day(full.moveOut.movedOutOn) } : null,
    rent: null,
    payments: [],
    charges: [],
    settlement: null,
  };

  if (signed) {
    // Rent and charges, from Rent Tracker as the landlord recorded them: what's
    // come due, and the next period (bookkeeping, never an eviction decision).
    const rtLease = await prisma.lease.findUnique({ where: { id: full.id }, include: RENT_TRACKER_INCLUDE });
    const [incomes, waivers] = await Promise.all([loadRentTrackerIncomes(full.id), prisma.lateFeeWaiver.findMany({ where: { leaseId: full.id } })]);
    const rows = buildRentTracker({ lease: rtLease, incomes, waivers, today: new Date() });
    const due = rows.filter((r) => r.status !== "UPCOMING");
    const next = rows.find((r) => r.status === "UPCOMING");
    view.rent = [...due, ...(next ? [next] : [])].reverse().map((r) => ({
      period: day(r.period),
      dueDate: day(r.dueDate),
      expected: r.totalExpected,
      lateFee: r.expectedLateFee,
      lateFeeWaived: r.isLateFeeWaived,
      paid: r.totalCollected,
      balance: r.balance,
      status: r.status,
    }));
    view.charges = (await chargesForLeases([full.id])).map((c) => ({ ref: c.requestId, title: c.title, chargedOn: c.chargedOn, amount: c.amount, paid: c.paid, unpaid: c.unpaid }));

    // Each payment recorded, with its receipt (2026-12-16).
    view.payments = await require("./receiptRequests").paymentsForTenant(full.id, tenantId);

    // The deposit statement, once the landlord has sent it or closed the settlement.
    const sl = await loadSettlementLease(full.id);
    const s = sl?.settlement;
    if (s && (s.closedAs || s.statementSentOn)) {
      const fig = s.closedAs ? s.closedFigures : await liveSettlementFigures(sl);
      view.settlement = {
        final: Boolean(s.closedAs),
        statementSentOn: day(s.statementSentOn),
        statement: Boolean(s.statementPdfKey) || (await prisma.sentNotice.count({ where: { leaseId: full.id, kind: "DEPOSIT_STATEMENT" } })) > 0,
        rentOwed: fig.rentOwed,
        lateFeesOwed: fig.lateFeesOwed,
        charges: (fig.charges || []).map((c, i) => ({ ref: String(c.id || "line-" + i), description: c.description || c.title, amount: c.amount })),
        depositsHeld: fig.depositsHeld,
        interest: fig.interest,
        paymentsTotal: fig.paymentsTotal,
        balanceOwed: fig.balanceOwed,
        refundDue: fig.refundDue,
        refundPaidOn: day(s.refundPaidOn),
      };
    }
    // "Question this charge" (part 6): every question on this lease, with who asked.
    view.questions = await questionsFor(full.id);
    // Notice to move out (part 6): the household's notices, and on the current
    // lease what the law asks (guide) for a notice given today.
    view.notices = await noticesFor(full.id, tenantId);
    if (noticeOpen(lease)) view.noticeGuide = await guideFor(full.id);
  }
  return view;
}

// The whole rental page for one PortalAccess.
// The lease formal notices by e-mail are about (2026-12-11, lib/emailNotices.js):
// the newest signed one this tenant is still on, started or not.
async function currentEmailLease(tenantId, today = new Date()) {
  const l = (await tenantLeases(tenantId)).find((x) => signedOrOlder(x) && !x.leftOn && ["ACTIVE", "MONTH_TO_MONTH"].includes(x.status) && (x.status === "MONTH_TO_MONTH" || !x.endDate || new Date(x.endDate) >= new Date(day(today))));
  if (!l) return null;
  return prisma.lease.findUnique({ where: { id: l.id }, include: { property: true, emailNoticeAnswers: { orderBy: { at: "asc" } } } });
}

const { visitsForTenant, visitTodo } = require("./portalVisits");

async function rentalView(access) {
  const tenant = access.tenant;
  const property = await prisma.property.findUnique({ where: { id: tenant.propertyId }, include: { entity: true } });
  const leases = await tenantLeases(tenant.id);
  const base = {
    accessId: access.id,
    applicationStatus: tenant.applicationStatus,
    property: { address1: property.address1, address2: property.address2, city: property.city, state: property.state, zip: property.zip },
    leases: [],
  };
  // Someone with no lease to see yet (a prospect) gets the address only.
  if (leases.length === 0) return base;
  const current = leases.find((l) => isCurrent(l));
  const emailLease = await currentEmailLease(tenant.id);
  const emailAsk = emailLease ? tenantEmailNotice(emailLease, tenant.id) : null;
  const views = [];
  for (const l of leases) views.push(await leaseView(l, tenant.id));
  // Visits (part 5, 2026-12-12): on the signed leases this tenant can see.
  const visits = await visitsForTenant(tenant.id, views.filter((v) => v.signed).map((v) => v.id), property.state);
  // Colorado's question about benefits before an eviction (Legal Tracker phase 2, lib/mediation.js).
  const benefitsQuestions = await require("./mediation").openForTenant(tenant.id, views.filter((v) => v.signed).map((v) => v.id));
  return {
    ...base,
    // Needs attention (docs/notifications.md, 2026-12-11; "What needs you" before).
    needsAttention: {
      // Reminders (part 3): rent, move-in, move-out, renter's insurance.
      todo: [...(await tenantTodo(views, property.state)), ...visitTodo(visits), ...benefitsQuestions.map((q) => ({ key: `benefits:${q.id}`, kind: "BENEFITS_QUESTION", leaseId: q.leaseId, text: `Your landlord asks whether you receive SSI, SSDI or Colorado Works cash assistance. Answer by ${longDay(q.answerBy)} under Question from your landlord.` })), ...(await unopenedNotices(tenant.id)), ...(await require("./tenantReminders").tenantReminderTodo({ ...access, tenant })), ...emailTodo(emailAsk, emailLease)],
      // This rental is one tenant record: its notifications, lease or not (part 2: a repair update has no lease).
      news: await newsFor(access.userId, { tenantId: access.tenantId, leaseIds: views.map((v) => v.id) }),
    },
    visits,
    benefitsQuestions,
    // Notices from your landlord (part 4, 2026-12-12): this tenant's own copies, newest first.
    notices: await tenantNotices(tenant.id),
    // Formal notices by e-mail (2026-12-11): the question, where the law needs the tenant's answer or lets them ask for paper.
    emailNotices: emailAsk && { ...emailAsk, leaseId: emailLease.id, email: tenant.email || null },
    // The tenant's own requests for paper copies (2026-12-10).
    paperCopies: (await prisma.portalChange.findMany({ where: { tenantId: tenant.id, kind: "PAPER_COPY" }, orderBy: { createdAt: "desc" } })).map((c) => ({ what: c.changes?.what, status: c.status, at: c.createdAt, decidedAt: c.decidedAt })),
    landlordName: property.entity?.legalName || null,
    currentLeaseId: current?.id || null,
    leases: views,
    contacts: contactsFor(property, property.entity, (current || leases[0]).facts || {}),
    propertyInfo: propertyInfo(property),
    // Entry codes the landlord shares, only while this tenant's lease is current.
    entryCodes: current ? await sharedCodes(property.id) : [],
  };
}

// Needs attention's "To do" on the rental page (docs/notifications.md; the
// tenant's "What needs you" of 2026-12-10, rebuilt on the shared structure
// 2026-12-11): what's waiting on this tenant (an inspection to review or a
// move-in form to fill in, a co-tenant's notice to answer). Each item leaves
// once it's done. News (an answer, a document given) is a notification
// instead: "New" once, then in the bell.
const longDay = (d) => new Date(`${String(d).slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
async function tenantTodo(views, state) {
  const signed = views.filter((v) => v.signed);
  if (!signed.length) return [];
  const ids = signed.map((v) => v.id);
  const [inspections, basics] = await Promise.all([
    prisma.inspection.findMany({ where: { leaseId: { in: ids }, frozenAt: null } }),
    prisma.moveInBasicsForm.findMany({ where: { leaseId: { in: ids }, givenOn: { not: null }, returnedOn: null } }),
  ]);
  const out = [];
  const what = { MOVE_IN: "move-in inspection", MOVE_OUT: "move-out inspection" };
  for (const i of inspections) {
    const key = `inspection:${i.id}`;
    if (i.kind === "TENANT_FORM") {
      if (!i.givenForReviewOn) out.push({ key, kind: "INSPECTION", leaseId: i.leaseId, text: "Fill in your move-in inspection form and return it to your landlord." });
      else if (i.responseSubmittedAt && !i.replySubmittedAt) out.push({ key, kind: "INSPECTION", leaseId: i.leaseId, text: "Your landlord answered your move-in inspection form: see what they added." });
    } else if (what[i.kind] && i.givenForReviewOn && !i.responseSubmittedAt && !(i.kind === "MOVE_IN" && tenantFormRequired(state))) {
      out.push({ key, kind: "INSPECTION", leaseId: i.leaseId, text: `Review your ${what[i.kind]}: mark each item true and accurate, or say what's wrong.` });
    }
  }
  for (const b of basics) out.push({ key: `basics:${b.id}`, kind: "INSPECTION", leaseId: b.leaseId, text: "Fill in the move-in basics form: whether the water, power, heat and the rest work." });
  for (const v of signed) {
    for (const n of v.notices || []) {
      if (n.revokedAt || (n.response === "DECLINED" && !n.mine)) continue;
      if (!n.mine && n.everyone && n.myReply == null) out.push({ key: `notice:${n.id}`, kind: "NOTICE", leaseId: v.id, text: `${n.givenBy || "A tenant on your lease"} says everyone is moving out ${longDay(n.moveOutOn)}: are you moving out too?` });
    }
  }
  return out;
}

// The formal notices sent to this tenant (lib/formalNotices.js).
async function tenantNotices(tenantId) {
  const rows = await prisma.noticeDelivery.findMany({ where: { tenantId }, include: { sentNotice: true }, orderBy: { sentNotice: { sentAt: "desc" } } });
  const replaced = require("./formalNotices").replacements(rows.map((d) => d.sentNotice));
  return rows.map((d) => ({ id: d.id, noticeId: d.sentNotice.id, kind: d.sentNotice.kind, replacedBy: replaced.get(d.sentNotice.id) || null, title: d.sentNotice.title, sentAt: d.sentNotice.sentAt, leaseId: d.sentNotice.leaseId, visitId: d.sentNotice.kind.startsWith("VISIT_") ? d.sentNotice.fields?.visitId || null : null, openedAt: d.openedAt, byEmail: d.emailCounts, paper: d.paperMethod ? { method: d.paperMethod, on: d.paperOn } : null }));
}

// To do until the tenant opens a notice.
async function unopenedNotices(tenantId) {
  const rows = await prisma.noticeDelivery.findMany({ where: { tenantId, openedAt: null }, include: { sentNotice: true } });
  return rows.map((d) => {
    // A visit's notice is opened from the visit (Taylor, 2026-12-14).
    const visitId = d.sentNotice.kind.startsWith("VISIT_") ? d.sentNotice.fields?.visitId || null : null;
    return { key: `notice-received:${d.id}`, kind: "NOTICE_RECEIVED", leaseId: d.sentNotice.leaseId, visitId, noticeId: d.id, text: `Your landlord sent you a notice: ${d.sentNotice.title}. ${visitId ? "Open it under Visits." : "Open it under Notices from your landlord."}` };
  });
}

// A To do item until the tenant answers, where their own consent is needed.
function emailTodo(ask, lease) {
  if (!ask || ask.mode !== "CONSENT") return [];
  if (!ask.latest) return [{ key: `email-notices:${lease.id}`, kind: "EMAIL_NOTICES", leaseId: lease.id, text: "Your landlord asks whether you agree to receive notices by e-mail. Answer under Notices by e-mail." }];
  if (ask.latest.agreed && ask.confirmReply && !ask.latest.confirmedAt) return [{ key: `email-notices-confirm:${lease.id}`, kind: "EMAIL_NOTICES", leaseId: lease.id, text: "To finish agreeing to notices by e-mail, open the test notice and enter its code." }];
  return [];
}

// The R2 key behind a file the tenant asks for, or null when it isn't theirs.
async function fileFor(access, kind, id) {
  const leases = await tenantLeases(access.tenantId);
  const leaseIds = new Set(leases.map((l) => l.id));
  if (kind === "lease-signed" || kind === "lease-copy") {
    const l = leases.find((x) => x.id === id);
    if (!l) return null;
    if (kind === "lease-signed") return l.documentKey ? { key: l.documentKey, name: "Signed lease.pdf" } : null;
    return l.generatedDocumentKey && l.stage !== "DRAFT" ? { key: l.generatedDocumentKey, name: "Lease.pdf" } : null;
  }
  if (kind === "addendum-signed" || kind === "addendum-copy") {
    const a = await prisma.leaseAddendum.findUnique({ where: { id } });
    if (!a || !leaseIds.has(a.leaseId) || a.stage === "DRAFT") return null;
    const key = kind === "addendum-signed" ? a.documentKey : a.generatedDocumentKey;
    return key ? { key, name: `Addendum ${a.number}${kind === "addendum-signed" ? ", signed" : ""}.pdf` } : null;
  }
  if (kind === "document-signed" || kind === "document-written" || kind === "document-property") {
    const d = await prisma.leaseTenantDocument.findUnique({ where: { id }, include: { propertyDocument: true } });
    if (!d || !leaseIds.has(d.leaseId) || !d.givenOn) return null;
    const title = TENANT_DOCUMENT_BY_ID[d.documentId]?.title || "Document";
    if (kind === "document-signed") return d.documentKey ? { key: d.documentKey, name: d.fileName || `${title}.pdf` } : null;
    if (kind === "document-written") return d.writtenDocumentKey ? { key: d.writtenDocumentKey, name: `${title}.pdf` } : null;
    return d.propertyDocument ? { key: d.propertyDocument.documentKey, name: d.propertyDocument.fileName } : null;
  }
  // A receipt: the signed copy where there is one.
  if (kind === "receipt") {
    const r = await prisma.paymentReceipt.findUnique({ where: { id }, include: { deposit: { select: { leaseId: true } } } });
    if (!r || ![r.leaseId, r.deposit?.leaseId].some((x) => leaseIds.has(x))) return null;
    const key = r.signedKey || r.pdfKey;
    return key ? { key, name: r.signedKey ? r.signedFileName || `Receipt ${r.number}, signed` : `Receipt ${r.number}.pdf` } : null;
  }
  if (kind === "statement") {
    const l = leases.find((x) => x.id === id);
    if (!l || !signedOrOlder(l)) return null;
    const s = await prisma.leaseSettlement.findUnique({ where: { leaseId: l.id } });
    // The copy sent from the app wins (frozen); else the latest one the landlord made.
    const sent = await prisma.sentNotice.findFirst({ where: { leaseId: l.id, kind: "DEPOSIT_STATEMENT", pdfKey: { not: null } }, orderBy: { sentAt: "desc" } });
    if (sent) return { key: sent.pdfKey, name: "Deposit statement.pdf" };
    return s?.statementPdfKey && (s.closedAs || s.statementSentOn) ? { key: s.statementPdfKey, name: "Deposit statement.pdf" } : null;
  }
  return null;
}

module.exports = { signedOrOlder, currentEmailLease, rentalView, leaseView, fileFor, isCurrent, noticeOpen, tenantLeases, shownToTenant };
