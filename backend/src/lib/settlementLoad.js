// Loading a lease for its move-out settlement and deposit return (2026-12-04),
// shared by the lease routes and the Dashboard.
const prisma = require("./prisma");
const { partColumns } = require("./address");
const { parties } = require("./leaseParties");
const { buildRentTracker, RENT_TRACKER_INCLUDE } = require("./rentTracker");
const { loadRentTrackerIncomes } = require("./rentTrackerIncomes");
const { computeSettlement } = require("./settlement");
const { depositReturnDeadline } = require("./depositReturn");
const { refundSplit } = require("./addenda");
const { confidentialTenants } = require("./victimNotice");
const { renewalChain, chargesForLeases, settlementTenantCharges } = require("./tenantCharges");
const { rentOwedFor } = require("./owedAtRenewal");
const { countsTowardLimit } = require("./lastMonthRent");

const SETTLEMENT_INCLUDE = {
  charges: {
    orderBy: { createdAt: "asc" },
    include: {
      // A tenant's dispute of the move-out item it came from (inspection responses, 2026-12-05).
      inspectionItem: { select: { reviews: { where: { party: "TENANT", verdict: "DISPUTED" }, select: { note: true } } } },
      maintenanceRequest: {
        select: {
          id: true,
          title: true,
          status: true,
          estimatedCost: true,
          actualCost: true,
          documents: { select: { id: true, fileName: true, documentKey: true } },
          expenses: { where: { deleted: false }, select: { payee: true, documents: { select: { id: true, fileName: true, documentKey: true } } } },
        },
      },
    },
  },
  payments: { where: { deleted: false }, orderBy: { date: "asc" } },
  deliveries: { orderBy: { createdAt: "asc" }, include: { files: { orderBy: { uploadedAt: "asc" } } } },
};

const SETTLEMENT_LEASE_INCLUDE = {
  ...RENT_TRACKER_INCLUDE,
  property: { select: { id: true, name: true, address1: true, address2: true, city: true, state: true, zip: true, facts: true, entityId: true, entity: { select: { legalName: true, mailingAddress: true, contactEmail: true, contactPhone: true } } } },
  leaseTenants: { include: { tenant: { select: { id: true, firstName: true, lastName: true, email: true, forwardingAddress: true, mailingAddress: true, forwardingStreet: true, forwardingUnit: true, forwardingCity: true, forwardingState: true, forwardingZip: true, mailingStreet: true, mailingUnit: true, mailingCity: true, mailingState: true, mailingZip: true, depositReturnMethod: true, depositReturnDetails: true } } } },
  settlement: { include: SETTLEMENT_INCLUDE },
};

const loadSettlementLease = (id) => prisma.lease.findUnique({ where: { id }, include: SETTLEMENT_LEASE_INCLUDE });

async function liveSettlementFigures(lease) {
  const [incomes, waivers, deposits] = await Promise.all([
    loadRentTrackerIncomes(lease.id),
    prisma.lateFeeWaiver.findMany({ where: { leaseId: lease.id } }),
    prisma.deposit.findMany({ where: { leaseId: lease.id }, include: { deductions: true } }),
  ]);
  const rows = buildRentTracker({ lease, incomes, waivers, today: new Date() });
  const chain = await renewalChain(lease.id);
  const tenantCharges = settlementTenantCharges(await chargesForLeases(chain), lease.settlement);
  // Rent and late fees still owed under the leases this one renews (2026-12-06):
  // a renewal leaves them on the earlier lease's Rent Tracker, and the deposits
  // that would cover them moved here.
  const earlier = await rentOwedFor(chain.slice(1));
  // Last month's rent a renewal didn't take over stays on the earlier lease;
  // what that lease's final month didn't use is settled here (2026-12-17).
  for (const d of await prisma.deposit.findMany({ where: { leaseId: { in: chain.slice(1) }, type: "LAST_MONTH", status: "HELD", amountHeld: { gt: 0 } }, include: { deductions: true } })) {
    const from = await prisma.lease.findUnique({ where: { id: d.leaseId }, include: RENT_TRACKER_INCLUDE });
    const used = buildRentTracker({ lease: from, incomes: await loadRentTrackerIncomes(d.leaseId), today: new Date() }).find((r) => r.lastMonthCredit > 0);
    if (Number(d.amountHeld) - (used?.lastMonthCredit || 0) > 0.004) deposits.push({ ...d, used: used?.lastMonthCredit || 0, usedFor: used?.period || null });
  }
  const figures = computeSettlement({ rows: [...rows, ...earlier.flatMap((l) => l.rows.map((r) => ({ ...r, lastMonthCredit: 0 })))], deposits, settlement: lease.settlement, tenantCharges });
  // Where it's held as part of the security deposit, it can cover what the deposit can.
  if (countsTowardLimit(lease.property?.state)) figures.lastMonthBeyondRent = 0;
  figures.earlierLeases = earlier.map(({ rows: _rows, periods: _periods, ...l }) => l);
  return figures;
}

// The tenants a statement goes to (not guarantors).
// Those still bound by the lease (a released tenant isn't, lib/leaseParties.js).
const settlementTenants = (lease) => parties(lease.leaseTenants).filter((lt) => lt.role !== "GUARANTOR" && lt.tenant).map((lt) => lt.tenant);

// The deposit return deadline for the lease's place, from its figures.
const settlementDeadline = (lease, figures) =>
  depositReturnDeadline({ state: lease.property?.state, county: lease.property?.facts?.county, lease, moveOut: lease.moveOut, settlement: lease.settlement, figures });

module.exports = { SETTLEMENT_INCLUDE, SETTLEMENT_LEASE_INCLUDE, loadSettlementLease, liveSettlementFigures, settlementTenants, settlementDeadline };

const { depositReturnGuide, deliveryWarnings, RECEIPT_STATES } = require("./depositReturn");
const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);
const fullName = (t) => `${t.firstName} ${t.lastName}`.trim();

// When the statement went out: the earliest of the recorded date and the
// statement deliveries' dates.
function statementSent(settlement) {
  const dates = [settlement?.statementSentOn, ...(settlement?.deliveries || []).filter((d) => d.what === "STATEMENT" && d.sentOn).map((d) => d.sentOn)].filter(Boolean).map((d) => new Date(d));
  return dates.length ? day(new Date(Math.min(...dates))) : null;
}

// A one-line status for the Deposits card and the Dashboard:
// { text, tone: "ok" | "due" | "soon" | "late" | "waiting", dueOn }.
function depositReturnStatus({ deadline, settlement, today = new Date() }) {
  const sent = statementSent(settlement);
  if (sent) return { text: `Statement sent ${sent}`, tone: "ok", dueOn: null, sentOn: sent };
  if (!deadline) return { text: "Statement not sent yet", tone: "due", dueOn: null };
  if (deadline.noDeadline) return { text: "Statement not sent yet (no deadline in the law here)", tone: "due", dueOn: null };
  const dueOn = deadline.second?.dueOn || deadline.dueOn;
  if (!dueOn) return { text: `Statement due date waits on ${deadline.waitingOn.map((w) => w.label).join(" and ")}`, tone: "waiting", dueOn: null };
  const days = Math.round((new Date(`${dueOn}T00:00:00Z`) - new Date(`${day(today)}T00:00:00Z`)) / 86400000);
  if (days < 0) return { text: `Statement overdue: it was due ${dueOn}`, tone: "late", dueOn, days };
  return { text: days === 0 ? "Statement due today" : `Statement due ${dueOn} (in ${days} day${days === 1 ? "" : "s"})`, tone: days <= 7 ? "soon" : "due", dueOn, days };
}

// The Settlement card's deposit return section.
function depositReturnView(lease, figures) {
  const state = lease.property?.state;
  const s = lease.settlement;
  const guide = depositReturnGuide(state, lease.property?.facts?.county);
  const tenants = settlementTenants(lease);
  const deadline = figures ? settlementDeadline(lease, figures) : null;
  const split = refundSplit(lease, figures ? figures.refundDue : null);
  const missingReceipts = RECEIPT_STATES.includes(state) && figures ? figures.charges.filter((c) => ["SETTLEMENT", "TENANT_CHARGE"].includes(c.from) && !(c.repair?.files?.length || c.repair?.receipts?.length)).map((c) => c.description) : [];
  return {
    state,
    forwardingAddressReceivedOn: day(s?.forwardingAddressReceivedOn),
    depositDemandedOn: day(s?.depositDemandedOn),
    noticeSentOn: day(s?.noticeSentOn),
    refundPayableTo: s?.refundPayableTo || null,
    statementPdfAt: s?.statementPdfAt || null,
    deadline,
    guide,
    status: depositReturnStatus({ deadline, settlement: s }),
    tenants: tenants.map((t) => ({ id: t.id, name: fullName(t), forwardingAddress: t.forwardingAddress || null, mailingAddress: t.mailingAddress || null, ...Object.fromEntries(partColumns("tenant").filter((k) => !k.startsWith("emergency")).map((k) => [k, t[k] || null])), email: t.email || null, addressConfidential: confidentialTenants(lease.addenda || []).includes(t.id) })),
    // A signed "How the deposit refund is split" addendum is the tenants'
    // written agreement: the refund goes to each by share (2026-12-04).
    refundSplit: split,
    payeeAll: !split && guide?.payee === "ALL" && tenants.length > 1 ? tenants.map(fullName).join(" and ") : null,
    missingReceipts,
    deliveries: (s?.deliveries || []).map((d) => ({
      id: d.id,
      tenantId: d.tenantId,
      recipientName: d.recipientName,
      what: d.what,
      method: d.method,
      address: d.address,
      ...Object.fromEntries(partColumns("settlementDelivery").map((k) => [k, d[k] || null])),
      email: d.email,
      sentOn: day(d.sentOn),
      mailService: d.mailService,
      trackingNumber: d.trackingNumber,
      handedTo: d.handedTo,
      cameBackOn: day(d.cameBackOn),
      notes: d.notes,
      receiptPdfAt: d.receiptPdfAt,
      files: d.files.map((f) => ({ id: f.id, kind: f.kind, fileName: f.fileName, uploadedAt: f.uploadedAt })),
      warnings: deliveryWarnings(state, d),
    })),
  };
}

module.exports.depositReturnView = depositReturnView;
module.exports.depositReturnStatus = depositReturnStatus;
module.exports.statementSent = statementSent;
