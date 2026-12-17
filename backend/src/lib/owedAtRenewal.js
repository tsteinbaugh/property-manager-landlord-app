// What the tenants owe across a tenancy's leases (Taylor, 2026-12-06): the
// rent and late fees due and unpaid on each lease (Rent Tracker), and the
// unpaid charges for repairs (tenantCharges.js). "Owed at renewal" on the
// lease page lists this lease's part before a renewal is made or signed, so the
// landlord can collect it first (or, where not renewing is limited, bill it),
// with a note for what's still unpaid on earlier leases. A renewal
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
async function rentOwedFor(leaseIds, { today = new Date(), lastMonthMoves = [] } = {}) {
  const out = [];
  for (const id of leaseIds) {
    const lease = await prisma.lease.findUnique({ where: { id }, include: { ...RENT_TRACKER_INCLUDE, settlement: { select: { id: true } } } });
    if (!lease || lease.deleted || lease.stage === "DRAFT" || lease.settlement || !lease.startDate) continue;
    const [incomes, waivers] = await Promise.all([loadRentTrackerIncomes(id), prisma.lateFeeWaiver.findMany({ where: { leaseId: id } })]);
    // Last month's rent moving to the renewal doesn't pay this lease's final month.
    const rows = buildRentTracker({ lease: lastMonthMoves.includes(id) ? { ...lease, deposits: [] } : lease, incomes, waivers, today });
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

// What's owed at a renewal (Taylor, 2026-12-06): this lease's own unpaid rent,
// late fees and repair charges, which the landlord may ask to be paid before
// the renewal is signed ({ rent, lateFees, charges, total, leases, chargeList }),
// and, apart from it, what's still unpaid on the leases it renews (`earlier`:
// a note only; it stays on those leases and goes on the Settlement card at the
// final move-out, never carried from lease to lease).
async function owedAtRenewal(leaseId, { today = new Date() } = {}) {
  const chain = await renewalChain(leaseId);
  // A renewal being made that takes over last month's rent leaves this lease's final month to be paid.
  const draft = await prisma.lease.findFirst({ where: { renewsLeaseId: leaseId, deleted: false, stage: { not: "SIGNED" } }, select: { facts: true } });
  const rentOwed = (await rentOwedFor(chain, { today, lastMonthMoves: draft?.facts?.lastMonthRent === true ? [leaseId] : [] })).map(({ rows, ...l }) => l);
  const charges = (await chargesForLeases(chain))
    .filter((c) => c.unpaid > 0)
    .map((c) => ({ requestId: c.requestId, title: c.title, leaseId: c.leaseId, chargedOn: c.chargedOn, amount: c.amount, paid: c.paid, unpaid: c.unpaid, inspectionItemId: c.inspectionItemId }));
  const sumOf = (list, f) => cents(list.reduce((n, x) => n + f(x), 0));

  const leases = rentOwed.filter((l) => l.leaseId === leaseId);
  const chargeList = charges.filter((c) => c.leaseId === leaseId);
  const rent = sumOf(leases, (l) => l.rent);
  const lateFees = sumOf(leases, (l) => l.lateFees);
  const chargesTotal = sumOf(chargeList, (c) => c.unpaid);

  // The earlier leases, newest first, each with what's still unpaid on it.
  const ends = new Map();
  for (const id of chain.slice(1)) {
    const l = await prisma.lease.findUnique({ where: { id }, select: { endDate: true } });
    ends.set(id, day(l?.endDate));
  }
  const earlierLeases = chain
    .slice(1)
    .map((id) => {
      const r = rentOwed.find((l) => l.leaseId === id);
      const c = charges.filter((x) => x.leaseId === id);
      const entry = { leaseId: id, endDate: ends.get(id), rent: r?.rent || 0, lateFees: r?.lateFees || 0, charges: sumOf(c, (x) => x.unpaid), chargeList: c };
      return { ...entry, total: cents(entry.rent + entry.lateFees + entry.charges) };
    })
    .filter((l) => l.total > 0);

  return {
    rent,
    lateFees,
    charges: chargesTotal,
    total: cents(rent + lateFees + chargesTotal),
    leases,
    chargeList,
    earlier: { total: sumOf(earlierLeases, (l) => l.total), leases: earlierLeases },
  };
}

module.exports = { rentOwedFor, owedAtRenewal, owedRows };
