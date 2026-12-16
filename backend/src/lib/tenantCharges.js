// Charging a lease's tenants for a repair (Taylor, 2026-12-05): the charge
// lives on the maintenance request for the repair (damage found at a renewal
// walk-through, or any time during the tenancy). Payments toward it are Income
// rows (category OTHER) pointing at the request. Whatever is still unpaid when
// the tenancy ends goes on the Settlement card, where the deposit can cover
// it. Never rent: Rent Tracker doesn't bill it, and it's never a late fee.
// Bookkeeping only: what the law lets the landlord charge is the landlord's call.

const prisma = require("./prisma");

const cents = (n) => Math.round(Number(n || 0) * 100) / 100;
const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);

// The lease and the leases it renews, back to the first (a tenancy renewed
// several times settles on its last lease).
async function renewalChain(leaseId) {
  const ids = [];
  let id = leaseId;
  while (id && !ids.includes(id) && ids.length < 50) {
    ids.push(id);
    const l = await prisma.lease.findUnique({ where: { id }, select: { renewsLeaseId: true } });
    id = l?.renewsLeaseId || null;
  }
  return ids;
}

// A request's charge as the pages show it, or null when it has none.
function chargeView(request) {
  if (!request?.chargeLeaseId || request.chargeAmount == null) return null;
  const payments = (request.chargePayments || []).filter((p) => !p.deleted);
  const paid = cents(payments.reduce((n, p) => n + Number(p.amount), 0));
  const amount = cents(request.chargeAmount);
  return {
    leaseId: request.chargeLeaseId,
    amount,
    chargedOn: day(request.chargedOn),
    inspectionItemId: request.inspectionItemId || null,
    paid,
    unpaid: cents(Math.max(0, amount - paid)),
    payments: payments.map((p) => ({ id: p.id, date: day(p.date), amount: cents(p.amount), paidBy: p.paidBy || null, method: p.method || null, notes: p.notes || null })),
  };
}

const CHARGE_INCLUDE = { chargePayments: { where: { deleted: false }, orderBy: { date: "asc" } } };

// The charges on a lease and the leases it renews, with what's unpaid.
async function chargesForLeases(leaseIds) {
  const requests = await prisma.maintenanceRequest.findMany({
    where: { chargeLeaseId: { in: leaseIds }, deleted: false, chargeAmount: { not: null } },
    include: {
      ...CHARGE_INCLUDE,
      documents: { select: { id: true, fileName: true } },
      expenses: { where: { deleted: false }, select: { payee: true, documents: { select: { id: true, fileName: true } } } },
    },
    orderBy: { chargedOn: "asc" },
  });
  return requests.map((r) => ({
    requestId: r.id,
    title: r.title,
    ...chargeView(r),
    // Its files and its expenses' receipts go with the statement, as a settlement charge's do.
    repair: {
      id: r.id,
      title: r.title,
      status: r.status,
      estimatedCost: r.estimatedCost != null ? cents(r.estimatedCost) : null,
      actualCost: r.actualCost != null ? cents(r.actualCost) : null,
      files: r.documents.map((d) => ({ id: d.id, fileName: d.fileName })),
      receipts: r.expenses.flatMap((e) => e.documents.map((d) => ({ id: d.id, fileName: d.fileName, payee: e.payee || null }))),
    },
  }));
}

// "Dec 20, 2025" and "$1,500.00", as the rest of the app shows them.
const shortDate = (d) => new Date(`${String(d).slice(0, 10)}T00:00:00Z`).toLocaleDateString("en-US", { timeZone: "UTC", month: "short", day: "numeric", year: "numeric" });
const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// The unpaid charges a settlement takes in: the tenancy's (this lease and the
// ones it renews), less any already on the settlement as its own charge.
function settlementTenantCharges(charges, settlement) {
  const onSettlement = new Set((settlement?.charges || []).map((c) => c.maintenanceRequestId).filter(Boolean));
  return charges
    .filter((c) => c.unpaid > 0 && !onSettlement.has(c.requestId))
    .map((c) => ({
      id: `charge:${c.requestId}`,
      description: `${c.title} (charged ${c.chargedOn ? shortDate(c.chargedOn) : "during the tenancy"}${c.paid > 0 ? `; ${money(c.paid)} of ${money(c.amount)} paid` : ""})`,
      amount: c.unpaid,
      from: "TENANT_CHARGE",
      maintenanceRequestId: c.requestId,
      repair: c.repair,
    }));
}

// Refusals for setting a charge (null when fine).
function chargeError({ request, lease, amount, chargedOn }) {
  if (!lease || lease.deleted || lease.userId !== request.userId) return "Lease not found";
  if (lease.propertyId !== request.propertyId) return "That lease is on another property.";
  if (lease.stage === "DRAFT") return "Charge the tenants of a signed lease, not a draft.";
  if (!(Number(amount) > 0)) return "Enter the amount to charge.";
  if (chargedOn && (!/^\d{4}-\d{2}-\d{2}/.test(String(chargedOn)) || Number.isNaN(new Date(chargedOn).getTime()))) return "chargedOn must be a date";
  return null;
}

module.exports = { renewalChain, chargeView, chargesForLeases, settlementTenantCharges, chargeError, CHARGE_INCLUDE };
