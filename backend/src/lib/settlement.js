// The move-out settlement (Taylor, 2026-12-01). Compute-on-read while open:
// what's owed (Rent Tracker's unpaid rent and late fees on their own lines,
// the charges typed in, and any deductions already recorded on the deposit
// cards), less the deposits held and their interest and any payments toward
// the balance, gives a refund or a balance owed. Closing saves those figures
// for good (`closedFigures`); after that only payments and correcting entries
// can be added, never edited, so the closed record can't be said to have
// been changed. Bookkeeping only: it never decides what the law lets the
// landlord keep or charge.

const CLOSE_AS = {
  SETTLED: "Settled",
  WRITTEN_OFF: "Written off",
  LEGAL_TRACKER: "Sent to Legal Tracker",
  COLLECTIONS: "Sent to collections",
};
const STATEMENT_METHODS = ["MAIL", "EMAIL", "IN_PERSON", "OTHER"];

const cents = (n) => Math.round(Number(n || 0) * 100) / 100;
const sum = (list, f = (x) => x) => cents(list.reduce((a, x) => a + Number(f(x) || 0), 0));

// rows: buildRentTracker's rows for the lease; deposits: Deposit rows with
// deductions; settlement: the record with charges and payments (or null).
// tenantCharges: the tenancy's unpaid charges on maintenance requests
// (tenantCharges.js settlementTenantCharges), taken in as charges (2026-12-05).
function computeSettlement({ rows, deposits, settlement, tenantCharges = [] }) {
  const rentOwed = sum(rows, (r) => r.rentBalance);
  const lateFeesOwed = sum(rows, (r) => r.feeBalance);
  const charges = [
    ...(settlement?.charges || []).map((c) => ({
      id: c.id,
      description: c.description,
      amount: cents(c.amount),
      from: "SETTLEMENT",
      inspectionItemId: c.inspectionItemId || null,
      // The tenant disputed that item in their response to the move-out inspection.
      tenantDispute: c.inspectionItem?.reviews?.[0]?.note ?? null,
      addendumId: c.addendumId || null,
      // The maintenance request for the repair (Taylor, 2026-12-04): its own
      // files and its expenses' receipts go with the statement.
      maintenanceRequestId: c.maintenanceRequestId || null,
      repair: c.maintenanceRequest
        ? {
            id: c.maintenanceRequest.id,
            title: c.maintenanceRequest.title,
            status: c.maintenanceRequest.status,
            estimatedCost: c.maintenanceRequest.estimatedCost != null ? cents(c.maintenanceRequest.estimatedCost) : null,
            actualCost: c.maintenanceRequest.actualCost != null ? cents(c.maintenanceRequest.actualCost) : null,
            files: (c.maintenanceRequest.documents || []).map((d) => ({ id: d.id, fileName: d.fileName })),
            receipts: (c.maintenanceRequest.expenses || []).flatMap((e) => (e.documents || []).map((d) => ({ id: d.id, fileName: d.fileName, payee: e.payee || null }))),
          }
        : null,
    })),
    ...tenantCharges.map((c) => ({ ...c, amount: cents(c.amount) })),
    ...deposits.flatMap((d) => (d.deductions || []).map((x) => ({ id: x.id, description: x.description, amount: cents(x.amount), from: d.type === "PET" ? "PET_DEPOSIT" : "SECURITY_DEPOSIT" }))),
  ];
  const chargesTotal = sum(charges, (c) => c.amount);
  const totalOwed = cents(rentOwed + lateFeesOwed + chargesTotal);

  // The security deposit is applied first, then the pet deposit, then what's
  // left of last month's rent once Rent Tracker took that month's rent from it.
  const lastMonthUsed = sum(rows, (r) => r.lastMonthCredit);
  const held = ["SECURITY", "PET", "LAST_MONTH"]
    .flatMap((type) => deposits.filter((d) => d.type === type))
    .map((d) => {
      if (d.type !== "LAST_MONTH") return { id: d.id, type: d.type, amountHeld: cents(d.amountHeld) };
      // One left on an earlier lease carries what that lease's Rent Tracker used (settlementLoad.js).
      if (d.used !== undefined) return { id: d.id, type: d.type, amountHeld: cents(d.amountHeld - d.used), used: cents(d.used), usedFor: d.usedFor || null };
      const credited = rows.find((r) => r.lastMonthCredit > 0);
      return { id: d.id, type: d.type, amountHeld: cents(d.amountHeld - lastMonthUsed), used: lastMonthUsed, usedFor: credited ? credited.period : null };
    });
  const depositsHeld = sum(held, (d) => d.amountHeld);
  const interest = cents(settlement?.depositInterest);
  const payments = (settlement?.payments || [])
    .filter((p) => !p.deleted)
    .map((p) => ({ id: p.id, date: p.date, amount: cents(p.amount), paidBy: p.paidBy || null, method: p.method || null, notes: p.notes || null, createdAt: p.createdAt }));
  const paymentsTotal = sum(payments, (p) => p.amount);

  const net = cents(totalOwed - depositsHeld - interest - paymentsTotal);
  // What each deposit covers, in order, and what comes back of it.
  let toCover = Math.max(0, cents(totalOwed - paymentsTotal));
  const applied = held.map((d) => {
    const kept = cents(Math.min(d.amountHeld, toCover));
    toCover = cents(toCover - kept);
    return { ...d, kept, returned: cents(d.amountHeld - kept) };
  });

  return {
    rentOwed,
    lateFeesOwed,
    charges,
    chargesTotal,
    totalOwed,
    deposits: applied,
    // The part of a plain last month's rent payment that would go to something other than rent.
    lastMonthBeyondRent: cents(applied.filter((d) => d.type === "LAST_MONTH").reduce((n, d) => n + Math.max(0, d.kept - rentOwed), 0)),
    depositsHeld,
    interest,
    payments,
    paymentsTotal,
    balanceOwed: net > 0 ? net : 0,
    refundDue: net < 0 ? -net : 0,
  };
}

// Refusals for closing (null when fine).
function closeError(figures, settlement, closedAs) {
  if (!CLOSE_AS[closedAs]) return `closedAs must be one of: ${Object.keys(CLOSE_AS).join(", ")}`;
  if (settlement?.closedAs) return "This settlement is closed and can't be closed again.";
  if (closedAs === "SETTLED") {
    if (figures.balanceOwed > 0) return `The tenant still owes $${figures.balanceOwed.toFixed(2)}. Record their payment, or close it as written off, sent to Legal Tracker or sent to collections.`;
    if (figures.refundDue > 0 && !settlement?.refundPaidOn) return `A refund of $${figures.refundDue.toFixed(2)} is due. Record when it was paid before closing.`;
  } else if (figures.balanceOwed <= 0) {
    return "Nothing is owed, so close it as settled.";
  }
  return null;
}

// What closing writes to each deposit record.
function depositUpdates(figures, settlement) {
  return figures.deposits.map((d) => ({
    id: d.id,
    data: {
      returnedAmount: d.returned,
      returnedDate: d.returned > 0 ? settlement.refundPaidOn || null : null,
      status: d.returned === 0 && d.used > 0 ? "APPLIED" : d.returned === 0 ? "FORFEITED" : d.returned === d.amountHeld && !(d.used > 0) ? "FULLY_RETURNED" : "PARTIALLY_RETURNED",
    },
  }));
}

// The card's view: live figures while open; the saved ones once closed, with
// what was received after closing (a new entry, never an edit).
function settlementView({ settlement, live, laterIncomes = [] }) {
  const closed = Boolean(settlement?.closedAs);
  const figures = closed ? settlement.closedFigures : live;
  const view = {
    id: settlement?.id || null,
    depositInterest: settlement?.depositInterest != null ? cents(settlement.depositInterest) : null,
    statementSentOn: settlement?.statementSentOn || null,
    statementMethod: settlement?.statementMethod || null,
    refundPaidOn: settlement?.refundPaidOn || null,
    refundMethod: settlement?.refundMethod || null,
    refundNote: settlement?.refundNote || null,
    notes: settlement?.notes || null,
    closedAs: settlement?.closedAs || null,
    closedAsLabel: closed ? CLOSE_AS[settlement.closedAs] : null,
    closedAt: settlement?.closedAt || null,
    figures,
    closeOptions: Object.entries(CLOSE_AS).map(([key, label]) => ({ key, label })),
  };
  if (closed) {
    const since = laterIncomes.map((p) => ({ id: p.id, date: p.date, amount: cents(p.amount), category: p.category, paidBy: p.paidBy || null, method: p.method || null, notes: p.notes || null }));
    const receivedSince = sum(since, (p) => p.amount);
    view.sinceClosing = { entries: since, total: receivedSince, balanceNow: cents(Math.max(0, figures.balanceOwed - receivedSince)) };
  }
  return view;
}

module.exports = { CLOSE_AS, STATEMENT_METHODS, computeSettlement, closeError, depositUpdates, settlementView };

// Whether the lease's settlement is closed (everything it covers is frozen).
async function settlementClosed(leaseId) {
  if (!leaseId) return false;
  const prisma = require("./prisma");
  const s = await prisma.leaseSettlement.findUnique({ where: { leaseId }, select: { closedAs: true } });
  return Boolean(s?.closedAs);
}
module.exports.settlementClosed = settlementClosed;
