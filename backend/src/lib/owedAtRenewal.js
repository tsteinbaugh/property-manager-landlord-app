// What the tenants owe across a tenancy's leases (Taylor, 2026-12-06): the
// rent and late fees due and unpaid on each lease (Rent Tracker), and the
// unpaid charges for repairs (tenantCharges.js). "Owed at renewal" on the
// lease page lists it before a renewal is made or signed, so the landlord can
// collect it first (or, where not renewing is limited, bill it). A renewal
// leaves rent owed under the earlier lease on that lease's Rent Tracker, so
// the Settlement card at the eventual move-out reads the earlier leases' rent
// and late fees too (rentOwedFor). Bookkeeping only: the deposit isn't touched
// during the tenancy (most places apply it only when the tenancy ends,
// docs/renewal-research.md, "Deposit during a tenancy and at renewal").

const prisma = require("./prisma");
const { buildRentTracker, RENT_TRACKER_INCLUDE } = require("./rentTracker");
const { loadRentTrackerIncomes } = require("./rentTrackerIncomes");
const { renewalChain, chargesForLeases } = require("./tenantCharges");

const cents = (n) => Math.round(Number(n || 0) * 100) / 100;
const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);

// Rows due on or before `today` with rent or a late fee unpaid.
function owedRows(rows, today) {
  const t = day(today);
  return rows
    .filter((r) => day(r.dueDate) <= t && (r.rentBalance > 0 || r.feeBalance > 0))
    .map((r) => ({ period: day(r.period), dueDate: day(r.dueDate), rent: cents(r.rentBalance), lateFee: cents(r.feeBalance) }));
}

// Each lease's unpaid rent and late fees, due by `today`. Drafts and deleted
// leases bill nothing; a lease with its own settlement is settled there.
async function rentOwedFor(leaseIds, { today = new Date() } = {}) {
  const out = [];
  for (const id of leaseIds) {
    const lease = await prisma.lease.findUnique({ where: { id }, include: { ...RENT_TRACKER_INCLUDE, settlement: { select: { id: true } } } });
    if (!lease || lease.deleted || lease.stage === "DRAFT" || lease.settlement || !lease.startDate) continue;
    const [incomes, waivers] = await Promise.all([loadRentTrackerIncomes(id), prisma.lateFeeWaiver.findMany({ where: { leaseId: id } })]);
    const rows = buildRentTracker({ lease, incomes, waivers, today });
    const periods = owedRows(rows, today);
    if (!periods.length) continue;
    out.push({
      leaseId: id,
      startDate: day(lease.startDate),
      endDate: day(lease.endDate),
      rent: cents(periods.reduce((n, p) => n + p.rent, 0)),
      lateFees: cents(periods.reduce((n, p) => n + p.lateFee, 0)),
      periods,
      rows: rows.filter((r) => day(r.dueDate) <= day(today)),
    });
  }
  return out;
}

// Everything owed on a lease and the leases it renews:
// { rent, lateFees, charges, total, leases, chargeList }.
async function owedAtRenewal(leaseId, { today = new Date() } = {}) {
  const chain = await renewalChain(leaseId);
  const leases = (await rentOwedFor(chain, { today })).map(({ rows, ...l }) => l);
  const chargeList = (await chargesForLeases(chain))
    .filter((c) => c.unpaid > 0)
    .map((c) => ({ requestId: c.requestId, title: c.title, leaseId: c.leaseId, chargedOn: c.chargedOn, amount: c.amount, paid: c.paid, unpaid: c.unpaid, inspectionItemId: c.inspectionItemId }));
  const rent = cents(leases.reduce((n, l) => n + l.rent, 0));
  const lateFees = cents(leases.reduce((n, l) => n + l.lateFees, 0));
  const charges = cents(chargeList.reduce((n, c) => n + c.unpaid, 0));
  return { rent, lateFees, charges, total: cents(rent + lateFees + charges), leases, chargeList };
}

module.exports = { rentOwedFor, owedAtRenewal, owedRows };
