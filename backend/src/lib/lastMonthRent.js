// Last month's rent paid in advance (Taylor, 2026-12-17). Asked on the lease
// page's "First and last month" card; the money is a Deposit row of type
// LAST_MONTH, so receipts, voids, the portal and renewals treat it like the
// other deposits. Rent Tracker credits it to the tenancy's final rent period
// (rentTracker.js); what's left over goes on the Settlement card. Each place's
// treatment is from its library row (topic deposit-last-month-rent), with AZ,
// CA, CT, FL, MA, MD, MI, MN, NV, OR, SC, UT, VA, VT, WA, WI and WY's statutes
// read 2026-12-17.
const { lastPartialPeriod } = require("./firstMonth");
const { rentOn } = require("./rentSchedule");

// May not be collected at the start of a tenancy.
const NOT_OFFERED = ["GU", "HI", "ME"];
const ALL = ["AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO", "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY", "PR", "GU", "VI", "AS", "MP"];
const LAST_MONTH_STATES = ALL.filter((s) => !NOT_OFFERED.includes(s));

// The law treats it as part of the security deposit.
const BY_LAW = ["AK", "AZ", "CA", "CT", "IN", "MD", "MI", "NH", "NJ", "NV", "NY", "OR", "VT", "WI"];
// The law can be read either way; treated as part of the deposit, the cautious course (Taylor, 2026-12-17).
const CAUTIOUS = ["CO", "DC", "DE", "GA", "KS", "MO", "MT", "NC", "ND", "NE", "OH", "PA"];
const COUNTS_AS_DEPOSIT = [...BY_LAW, ...CAUTIOUS];

const NOTES = {
  AK: "Where the rent is $2,000 a month or less, this and the security deposit together can't be more than two months' rent, and it's kept in the trust account with the deposit.",
  FL: "Hold it the way Florida requires for a security deposit until that month's rent is due.",
  MA: "It can't be more than the first month's rent. You owe the tenant interest on it every year (5%, or the lower rate your bank pays), with a yearly statement.",
  MN: "The final month's rent is prorated to the day the lease ends, and any extra goes back to the tenant.",
  OR: "Oregon treats it as a security deposit. Give a receipt, and account for it separately from the other deposit at the end.",
  SC: "Whatever isn't used goes back to the tenant on the same deadline as the security deposit.",
  UT: "Whatever isn't used goes back to the tenant on the same deadline as the security deposit.",
  VA: "Put it in an escrow account within 5 business days of receiving it, and leave it there until that month's rent is due.",
  WA: "If the tenant asks in writing, let them pay it in installments.",
  WI: "If you still hold it when the tenant leaves, account for it and return it like the security deposit.",
  WY: "Whatever isn't used goes back to the tenant on the same deadline as the security deposit.",
};
function noteFor(state) {
  if (NOTES[state]) return NOTES[state];
  if (BY_LAW.includes(state)) return "The law here treats it as part of the security deposit, so it counts toward any deposit limit and is held and returned the same way.";
  if (CAUTIOUS.includes(state)) return "The safest course here is to treat it as part of the security deposit, so it counts toward any deposit limit and is held and returned the same way. A larger deposit, within the limit, covers the same risk more simply.";
  return null;
}

const cents = (n) => Math.round(Number(n || 0) * 100) / 100;
const day = (d) => new Date(d).toISOString().slice(0, 10);

const isLastMonth = (d) => d?.type === "LAST_MONTH";
// A renewal's earlier lease is loaded as `renews`.
const asked = (lease) => lease?.facts?.lastMonthRent === true;

// The amount the lease asks for: the landlord's figure, or the monthly rent.
function lastMonthAmount(lease) {
  if (!asked(lease)) return null;
  const a = lease.facts.lastMonthAmount;
  if (a != null && a !== "") return Number(a);
  return lease.monthlyRent == null ? null : Number(lease.monthlyRent);
}

// What an earlier lease holds that a renewal takes over.
function carriedLastMonth(lease) {
  const d = (lease?.renews?.deposits || []).find((x) => isLastMonth(x) && x.status === "HELD" && !x.appliesToPeriod);
  return d && Number(d.amountHeld) > 0 ? Number(d.amountHeld) : null;
}

// Counted toward the place's deposit limit.
const countsTowardLimit = (state) => COUNTS_AS_DEPOSIT.includes(state);

// What the card shows beside the question.
function lastMonthView(lease, state) {
  if (!LAST_MONTH_STATES.includes(state)) return { offered: false };
  const amount = lastMonthAmount(lease);
  const out = { offered: true, note: noteFor(state), countsAsDeposit: countsTowardLimit(state), amount, partial: null, carried: carriedLastMonth(lease) };
  const last = lease?.monthlyRent == null ? null : lastPartialPeriod({ ...lease, property: { state } });
  if (last?.partial) {
    const owed = cents((Number(rentOn(lease, last.lastDue) ?? lease.monthlyRent) * last.days) / last.periodDays);
    out.partial = { from: day(last.lastDue), to: day(last.end), rent: owed };
  }
  return out;
}

// Once the final month's rent was paid from it and the tenancy goes on anyway
// (month to month, a renewal), the money stays used on that month: the period
// is written on the deposit, so it can't drift to a later month.
async function pinLastMonth(leaseId, today = new Date()) {
  const prisma = require("./prisma");
  const held = await prisma.deposit.findFirst({ where: { leaseId, type: "LAST_MONTH", appliesToPeriod: null } });
  if (!held) return false;
  const { buildRentTracker, RENT_TRACKER_INCLUDE } = require("./rentTracker");
  const { loadRentTrackerIncomes } = require("./rentTrackerIncomes");
  const lease = await prisma.lease.findUnique({ where: { id: leaseId }, include: RENT_TRACKER_INCLUDE });
  if (!lease?.startDate) return false;
  const row = buildRentTracker({ lease, incomes: await loadRentTrackerIncomes(leaseId), today }).find((r) => r.lastMonthCredit > 0);
  if (!row || day(row.dueDate) > day(today)) return false;
  await prisma.deposit.update({ where: { id: held.id }, data: { appliesToPeriod: new Date(row.period) } });
  return true;
}

module.exports = { LAST_MONTH_STATES, COUNTS_AS_DEPOSIT, BY_LAW, CAUTIOUS, NOT_OFFERED, isLastMonth, lastMonthAmount, carriedLastMonth, countsTowardLimit, lastMonthView, noteFor, pinLastMonth };
