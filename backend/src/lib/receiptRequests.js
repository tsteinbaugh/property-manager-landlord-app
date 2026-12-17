// Receipts in the tenant portal (Notifications part 6, 2026-12-16): the
// payments on a lease as the landlord recorded them, each with its receipt, and
// "Ask for a receipt" (a PortalChange, kind RECEIPT; some places require a
// receipt when the tenant asks). Making the receipt answers the request.
const prisma = require("./prisma");
const { covered, depositPayment, depositRef, howPaid, kindOf } = require("./receipts");
const { receiptDuty } = require("./receiptRules");
const { money, ymd, longDay } = require("./formalNotices");

const REFS = ["incomeId", "depositId", "depositAdditionId"];
const sameRef = (a, b) => REFS.every((k) => (a?.[k] || null) === (b?.[k] || null));

// Newest first. The landlord's own notes on a payment are never shown.
async function paymentsFor(leaseId) {
  const lease = await prisma.lease.findUnique({ where: { id: leaseId }, include: { property: { select: { state: true, facts: true } } } });
  const [incomes, deposits] = await Promise.all([
    prisma.income.findMany({ where: { leaseId, deleted: false, amount: { gt: 0 } }, include: { allocations: { orderBy: { period: "asc" } }, maintenanceRequest: { select: { title: true } } } }),
    prisma.deposit.findMany({ where: { leaseId }, include: { additions: { where: { voidedAt: null }, include: { addendum: { select: { number: true } } } } } }),
  ]);
  const rows = [
    ...incomes.map((income) => ({ ref: { incomeId: income.id }, income: { ...income, notes: null } })),
    ...deposits.flatMap((d) => [{ ref: depositRef(d.id), deposit: depositPayment(d) }, ...d.additions.map((a) => ({ ref: depositRef(d.id, a.id), deposit: depositPayment(d, a) }))]),
  ];
  const receipts = await prisma.paymentReceipt.findMany({ where: { OR: [{ leaseId }, { depositId: { in: deposits.map((d) => d.id) } }] }, orderBy: { number: "desc" } });
  const shown = (r) => r && { id: r.id, number: r.number, at: r.createdAt, onPaper: r.how === "PRINT", signed: Boolean(r.signedKey), void: r.voidedAt ? { at: r.voidedAt, reason: r.voidReason } : null };
  const out = rows.map(({ ref, income, deposit }) => {
    const p = income || deposit;
    const amount = Number(income ? income.amount : deposit.amountHeld);
    const duty = receiptDuty(lease.property.state, { method: p.paidBy, kind: kindOf({ income, deposit }), amount, county: lease.property.facts?.county });
    const its = receipts.filter((r) => sameRef(r, ref));
    return {
      ref,
      paidOn: ymd(income ? income.date : deposit.dateReceived),
      amount,
      paidBy: howPaid(p),
      covered: covered({ income, deposit }, []).map(([l]) => l),
      receipt: shown(its.find((r) => !r.voidedAt) || its[0] || null),
      byLaw: duty.required || duty.onRequest,
    };
  });
  // A voided payment is gone from the list; its voided receipt stays, so the
  // tenant holding a copy can see it doesn't count.
  for (const r of receipts.filter((x) => x.voidedAt && !rows.some((p) => sameRef(p.ref, x)))) {
    out.push({ ref: null, paidOn: r.payment.paidOn, amount: Number(r.payment.amount), paidBy: null, covered: (r.text.covered || []).map(([l]) => l), receipt: shown(r), byLaw: false });
  }
  return out.filter((p) => p.amount > 0).sort((a, b) => b.paidOn.localeCompare(a.paidOn));
}

const askedOf = (changes) => Object.fromEntries(REFS.filter((k) => changes?.[k]).map((k) => [k, changes[k]]));

// The tenant's own view: each payment with whether they've asked.
async function paymentsForTenant(leaseId, tenantId) {
  const asked = await prisma.portalChange.findMany({ where: { tenantId, kind: "RECEIPT" }, orderBy: { createdAt: "desc" } });
  return (await paymentsFor(leaseId)).map(({ byLaw, ...p }) => {
    const a = p.ref && asked.find((c) => sameRef(c.changes, p.ref));
    return { ...p, asked: a ? { status: a.status, at: a.createdAt, decidedAt: a.decidedAt } : null };
  });
}

// A request, checked against the leases the tenant can see: { changes } or { error }.
async function checkReceiptRequest(tenantId, leaseIds, body) {
  const ref = askedOf(body);
  for (const leaseId of leaseIds) {
    const p = (await paymentsFor(leaseId)).find((x) => x.ref && sameRef(x.ref, ref));
    if (!p) continue;
    if (p.receipt && !p.receipt.void) return { error: "This payment already has a receipt" };
    const open = await prisma.portalChange.findMany({ where: { tenantId, kind: "RECEIPT", status: "PENDING" } });
    if (open.some((c) => sameRef(c.changes, ref))) return { error: "You've already asked" };
    return { changes: { ...ref, leaseId, what: `${money(p.amount)} payment of ${longDay(p.paidOn)}`, byLaw: p.byLaw } };
  }
  return { error: "Payment not found" };
}

// Where the landlord makes the receipt someone asked for.
const receiptLink = (changes, propertyId) => (changes.incomeId ? `/finances/${propertyId}?receipt=${changes.incomeId}` : `/leases/${changes.leaseId}#deposits-held`);

// Every open request for a payment is answered once its receipt is made, or
// closed when the payment is voided (`reason`). An e-mailed receipt already
// reached the tenants, so only the others are told here.
async function closeRequests(userId, matches, { reason = null, emailed = [] } = {}) {
  const open = (await prisma.portalChange.findMany({ where: { kind: "RECEIPT", status: "PENDING", tenant: { userId } } })).filter((c) => matches(c.changes));
  const { notifyTenantAccess } = require("./notifications");
  for (const c of open) {
    await prisma.portalChange.update({ where: { id: c.id }, data: { status: reason ? "DECLINED" : "APPROVED", decidedAt: new Date() } });
    if (emailed.includes(c.tenantId)) continue;
    await notifyTenantAccess(c.accessId, {
      kind: "REQUEST_ANSWERED",
      title: reason ? `Your landlord voided the ${c.changes.what}, so there's no receipt for it.` : `Your landlord made the receipt you asked for (${c.changes.what}).`,
      body: reason ? `Reason: ${reason}` : null,
      link: (a) => `/portal/rentals/${a.id}#payments`,
      dedupeKey: `request:${c.id}`,
    });
  }
}

module.exports = { sameRef, paymentsForTenant, checkReceiptRequest, receiptLink, closeRequests };
