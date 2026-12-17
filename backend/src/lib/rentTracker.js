// Computes the Rent Tracker's per-month table for one lease, and suggests
// how to split a lump payment across what's outstanding. Pure functions,
// no Prisma calls — same "compute on read" pattern as leaseClauseOrdering.js
// and MaintenanceSchedule.overdue, deliberately: no scheduler/cron writes
// any of this, it's recomputed fresh from Income rows every time the lease
// is loaded.
//
// A period is that calendar month's 1st (UTC), matching Income.appliesToPeriod
// and LateFeeWaiver.period's convention. Rent is due on the lease's rent due
// day in each period (Lease.rentDueDay, 1 to 28; blank means the 1st,
// Taylor 2026-11-28).
//
// Late fee accrual (per period, independent of other periods): a period's
// late fee is triggered — and stays triggered permanently, even once rent
// is eventually paid — if the rent (+ pet rent) expected for that period
// had not been fully collected by that period's own grace deadline
// (dueDate + lateFeeGraceDays), based only on Income rows dated on or
// before that deadline. This mirrors real practice: a late fee doesn't
// retroactively un-apply just because a late payment eventually arrives —
// see memory `project_late_fees_not_eviction_basis` for why this bookkeeping
// treatment is NOT the same thing as legal eviction eligibility.
//
// How a period's *balance* differs from whether a late fee is *triggered*:
// balance sums every Income row ever applied to that period regardless of
// date, so a later payment does pay the balance down (including paying off
// the fee itself) — it just doesn't erase the fact that a fee was incurred.
//
// Rent first, always: whatever a period's collected dollars were recorded
// as, status reads them as paying that period's rent (+ pet rent) before any
// late fee. So "$3,000 rent + $50 fee, $3,000 paid" is rent paid with a $50
// fee outstanding (FEE_DUE), never "$50 rent short". A fee is not rent, and
// the number this table shows is the one a landlord would carry onto a
// demand notice — see memory `project_late_fees_not_eviction_basis`.

const RENT_TRACKER_CATEGORIES = ["RENT", "LATE_FEE", "PET_RENT"];

function monthStart(date) {
  const d = new Date(date);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), 1));
}

function addMonths(date, n) {
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth() + n, 1));
}

function daysBetween(a, b) {
  return Math.floor((a.getTime() - b.getTime()) / (1000 * 60 * 60 * 24));
}

function toNumber(decimal) {
  return decimal == null ? 0 : Number(decimal);
}

// startDate..endDate inclusive, both truncated to their month. MONTH_TO_MONTH
// (or no endDate at all) ignores endDate entirely and grows to the current
// month instead — a lease that rolled over past its original fixed term is
// treated identically to one that was month-to-month from day one.
function periodRange(lease, today) {
  const start = monthStart(lease.startDate);
  // The same month-to-month test as the end day below (status or lease type).
  const useEndDate = lease.status !== "MONTH_TO_MONTH" && lease.leaseType !== "MONTH_TO_MONTH" && lease.endDate;
  const end = monthStart(useEndDate ? lease.endDate : today);

  const periods = [];
  for (let p = start; p.getTime() <= end.getTime(); p = addMonths(p, 1)) {
    periods.push(p);
  }
  return periods;
}

// `incomes` is a flat list of {id, leaseId, category, amount, appliesToPeriod,
// date, method} units — one per plain single-category Income row, or one per
// IncomeAllocation for a split payment (in which case several units share the
// same `id`, since they're line items on the same real Income row). That
// shared `id` is what a period's `payments` list reports back, so the UI can
// link straight to the one ledger row a given dollar actually lives on.
const { rentOn } = require("./rentSchedule");
const { firstPartialPeriod, firstPartialRent, lastPartialPeriod } = require("./firstMonth");
const { billingLease } = require("./moveOut");
const { addedPetRentOn, earlyPossessionRent } = require("./addenda");

// What a lease must be loaded with for Rent Tracker: its move-out and its
// signed addenda. Every caller (the lease page, payments, the settlement and
// the Dashboard's rent status) loads the lease with this, and the engine
// refuses a lease loaded without them, so no screen can bill from half the
// facts (the Dashboard missed move-outs until 2026-12-04).
// The property's state, for Minnesota's last-period proration (firstMonth.js).
// And last month's rent paid in advance (lastMonthRent.js).
const RENT_TRACKER_INCLUDE = { moveOut: true, sale: true, deposits: { where: { type: "LAST_MONTH" } }, addenda: { where: { stage: "SIGNED" } }, property: { select: { state: true } } };

function buildRentTracker({ lease: leaseIn, incomes, waivers = [], today = new Date() }) {
  if (leaseIn.moveOut === undefined || leaseIn.addenda === undefined) {
    throw new Error("buildRentTracker: load the lease with RENT_TRACKER_INCLUDE (its move-out and signed addenda)");
  }
  // After a move-out, rent is billed through its rent charged through date (moveOut.js).
  let lease = billingLease(leaseIn);
  const relevantIncomes = (incomes || []).filter(
    (i) => i.leaseId === lease.id && i.appliesToPeriod && RENT_TRACKER_CATEGORIES.includes(i.category),
  );
  // An ended lease (Expired or Terminated) with no end date and no move-out
  // can't say when rent stopped: billing to today would show rent piling up
  // forever. It bills through the last period a payment went to (or the
  // first period), and the lease page asks for the move-out (2026-12-01).
  let endGuessed = false;
  if (["EXPIRED", "TERMINATED"].includes(lease.status) && !lease.endDate && lease.startDate) {
    endGuessed = true;
    const lastPaid = relevantIncomes.reduce((m, i) => Math.max(m, monthStart(i.appliesToPeriod).getTime()), monthStart(lease.startDate).getTime());
    const p = new Date(lastPaid);
    const dueDay = lease.rentDueDay || 1;
    lease = { ...lease, leaseType: "FIXED", endDate: new Date(Date.UTC(p.getUTCFullYear(), p.getUTCMonth() + 1, dueDay) - 86400000) };
  }
  const waivedPeriods = new Set((waivers || []).map((w) => monthStart(w.period).toISOString()));

  // The rent table, where the lease has one (Taylor, 2026-11-29).
  const baseRent = toNumber(lease.monthlyRent);
  // Pet rent is set only where pets are allowed (the property's Pets card, 2026-11-29).
  const monthlyPetRent = toNumber(lease.petRentAmount) || 0;
  const lateFeeAmount = toNumber(lease.lateFeeAmount);
  const graceDays = lease.lateFeeGraceDays ?? 0;

  // A lease that starts on a day other than its rent due day has a partial
  // first period (firstMonth.js), billed by the lease page's First month
  // answer (unanswered, the suggested prorated amount) and due on the start
  // date (Taylor, 2026-11-30). Starting after the due day, it takes the place
  // of the start month's row. Starting before it (rent due the 15th, starting
  // the 10th), it's its own row, keyed to the month before so the start
  // month's row stays the first full month. A fixed-term lease ending partway
  // through a rent period bills its last period by the days; rows due after
  // the end date are dropped. Pet rent is prorated with the rent.
  const dueDay = lease.rentDueDay || 1;
  const first = firstPartialPeriod(lease);
  const last = lastPartialPeriod(lease);
  const endDay = lease.status !== "MONTH_TO_MONTH" && lease.leaseType !== "MONTH_TO_MONTH" && lease.endDate ? new Date(lease.endDate) : null;
  const round = (n) => Math.round(n * 100) / 100;
  const fullRentOn = (date) => toNumber(rentOn(lease, date) ?? baseRent);

  const specs = [];
  for (const period of periodRange(lease, today)) {
    const dueDate = new Date(Date.UTC(period.getUTCFullYear(), period.getUTCMonth(), dueDay));
    // A signed pet addendum adds its pet rent from the first rent due on or after its date (addenda.js).
    specs.push({ period, dueDate, rent: fullRentOn(dueDate), petRent: round(monthlyPetRent + addedPetRentOn(lease, dueDate)), firstPeriod: null, lastPeriod: null });
  }
  if (first?.partial && specs.length) {
    const choice = (lease.facts || {}).firstMonthRent || null;
    const full = fullRentOn(first.start);
    const ratio = first.days / first.periodDays;
    const rent = choice ? firstPartialRent(lease, full) : first.prorated ?? round(full * ratio);
    const petRent = choice === "WAIVED" ? 0 : choice === "FULL" ? monthlyPetRent : round(monthlyPetRent * ratio);
    const ownRow = first.start.getUTCDate() < first.dueDay;
    const spec = {
      period: ownRow ? addMonths(specs[0].period, -1) : specs[0].period,
      dueDate: first.start,
      rent,
      petRent,
      firstPeriod: { from: first.start.toISOString(), to: first.lastDay.toISOString(), choice, amount: rent, ownRow },
      lastPeriod: null,
    };
    if (ownRow) specs.unshift(spec);
    else specs[0] = spec;
  }
  if (endDay) {
    for (let k = specs.length - 1; k >= 0; k--) if (!specs[k].firstPeriod && specs[k].dueDate > endDay) specs.splice(k, 1);
  }
  if (last?.partial) {
    const spec = specs.find((x) => !x.firstPeriod && x.dueDate.getTime() === last.lastDue.getTime());
    if (spec) {
      const ratio = last.days / last.periodDays;
      spec.rent = round(spec.rent * ratio);
      spec.petRent = round(spec.petRent * ratio);
      spec.lastPeriod = { from: last.lastDue.toISOString(), to: last.end.toISOString(), amount: spec.rent };
    }
  }

  // A signed early possession agreement (addenda.js, 2026-12-05): the rent for
  // the days before the lease starts, due on its date. Its own row, keyed to
  // the month it's due; in a month that already has a row, it's added there.
  const early = earlyPossessionRent(lease);
  if (early && early.amount > 0) {
    const due = new Date(`${early.dueDate}T00:00:00Z`);
    const key = monthStart(due);
    const earlyPossession = { from: early.from, amount: early.amount, addendumNumber: early.number };
    const same = specs.find((x) => x.period.getTime() === key.getTime());
    if (same) {
      same.rent = round(same.rent + early.amount);
      same.earlyPossession = earlyPossession;
    } else {
      specs.push({ period: key, dueDate: due, rent: early.amount, petRent: 0, firstPeriod: null, lastPeriod: null, earlyPossession });
      specs.sort((a, b) => a.period - b.period);
    }
  }

  const sold = !leaseIn.moveOut && Boolean(require("./leaseSale").saleRentThrough(leaseIn.sale));
  // Last month's rent paid in advance pays the tenancy's final period
  // (Taylor, 2026-12-17): the period written on it once the tenancy went on,
  // else the last one billed when the end is known. A lease that renews itself
  // has no final period until a move-out (or a sale) ends it.
  const prepaid = (leaseIn.deposits || []).find((d) => d.type === "LAST_MONTH" && d.status !== "TRANSFERRED" && toNumber(d.amountHeld) > 0);
  const ending = endDay && !endGuessed && !sold && !(leaseIn.facts?.automaticRenewal === true && lease.status !== "TERMINATED");
  const finalPeriod = !prepaid ? null : prepaid.appliesToPeriod ? monthStart(prepaid.appliesToPeriod).getTime() : ending && specs.length ? specs[specs.length - 1].period.getTime() : null;

  return specs.map(({ period, dueDate, rent: expectedRent, petRent: expectedPetRent, firstPeriod, lastPeriod, earlyPossession = null }) => {
    const periodKey = period.toISOString();
    const forPeriod = (category) =>
      relevantIncomes.filter((i) => i.category === category && monthStart(i.appliesToPeriod).toISOString() === periodKey);
    const sum = (rows) => rows.reduce((acc, r) => acc + toNumber(r.amount), 0);

    const rentRows = forPeriod("RENT");
    const petRentRows = forPeriod("PET_RENT");
    const lateFeeRows = forPeriod("LATE_FEE");

    const paidRent = sum(rentRows);
    const paidPetRent = sum(petRentRows);
    // Rent first, then pet rent; payments for the month reduce what it covers.
    const prepaidHere = prepaid && period.getTime() === finalPeriod ? toNumber(prepaid.amountHeld) : 0;
    const creditRent = round(Math.min(prepaidHere, Math.max(0, expectedRent - paidRent)));
    const creditPetRent = round(Math.min(prepaidHere - creditRent, Math.max(0, expectedPetRent - paidPetRent)));
    const lastMonthCredit = round(creditRent + creditPetRent);
    const collectedRent = round(paidRent + creditRent);
    const collectedPetRent = round(paidPetRent + creditPetRent);
    const collectedLateFeePaid = sum(lateFeeRows);

    const deadline = new Date(dueDate.getTime() + graceDays * 24 * 60 * 60 * 1000);
    const isWaived = waivedPeriods.has(periodKey);

    const creditInTime = lastMonthCredit > 0 && new Date(prepaid.dateReceived) <= deadline ? lastMonthCredit : 0;
    const earlyCollected = creditInTime + sum([...rentRows, ...petRentRows, ...lateFeeRows].filter((r) => new Date(r.date) <= deadline));
    const deadlinePassed = deadline.getTime() < today.getTime();
    const lateFeeTriggered = !isWaived && deadlinePassed && earlyCollected < expectedRent + expectedPetRent && lateFeeAmount > 0;

    const expectedLateFee = lateFeeTriggered ? lateFeeAmount : 0;
    const totalExpected = expectedRent + expectedPetRent + expectedLateFee;
    const totalCollected = collectedRent + collectedPetRent + collectedLateFeePaid;
    const balance = Math.round((totalExpected - totalCollected) * 100) / 100;
    const expectedRentTotal = expectedRent + expectedPetRent;
    const rentBalance = Math.round(Math.max(0, expectedRentTotal - totalCollected) * 100) / 100;
    const feeBalance = Math.round(Math.max(0, expectedLateFee - Math.max(0, totalCollected - expectedRentTotal)) * 100) / 100;

    const hasStarted = monthStart(dueDate).getTime() <= monthStart(today).getTime();
    let status;
    let daysLate = 0;

    if (!hasStarted) {
      status = "UPCOMING";
    } else if (rentBalance <= 0 && feeBalance > 0) {
      status = "FEE_DUE";
    } else if (balance <= 0) {
      const allRows = [...rentRows, ...petRentRows, ...lateFeeRows];
      const completedDate = allRows.length > 0 ? new Date(Math.max(...allRows.map((r) => new Date(r.date).getTime()))) : null;
      status = completedDate && completedDate.getTime() > deadline.getTime() ? "PAID_LATE" : "PAID";
    } else if (today.getTime() <= deadline.getTime()) {
      status = "DUE";
    } else {
      status = totalCollected > 0 ? "PARTIAL" : "OVERDUE";
      daysLate = Math.max(0, daysBetween(today, deadline));
    }

    const payments = [...rentRows, ...petRentRows, ...lateFeeRows].map((r) => ({
      incomeId: r.id,
      category: r.category,
      amount: toNumber(r.amount),
      paidBy: r.paidBy || null,
      method: r.method || null,
    }));

    return {
      period: period.toISOString(),
      dueDate: dueDate.toISOString(),
      graceDeadline: deadline.toISOString(),
      expectedRent,
      expectedPetRent,
      expectedLateFee,
      totalExpected: Math.round(totalExpected * 100) / 100,
      collectedRent,
      collectedPetRent,
      collectedLateFee: collectedLateFeePaid,
      totalCollected: Math.round(totalCollected * 100) / 100,
      balance,
      rentBalance,
      feeBalance,
      isLateFeeWaived: isWaived,
      firstPeriod,
      lastPeriod,
      earlyPossession,
      lastMonthCredit,
      status,
      daysLate,
      payments,
    };
  });
}

// Suggests how to split a lump payment across what's outstanding: rent (and
// pet rent) before fees, oldest period first within each — the library's
// "Application of Payments" default, and the order that never turns an
// unpaid fee into apparent unpaid rent. This is bookkeeping categorization only — see
// memory `project_late_fees_not_eviction_basis` for why this must never be
// used to decide legal eviction eligibility. Any leftover after every
// period in the table is satisfied (an overpayment) is applied forward as a
// rent prepayment against the next period(s) in order; `unapplied` catches
// the rare case where the payment exceeds the entire lease term's rows.
function suggestPaymentAllocation({ rows, amount }) {
  let remaining = Math.round(amount * 100) / 100;
  const allocations = [];

  function take(period, category, owed) {
    if (remaining <= 0 || owed <= 0) return;
    const alloc = Math.min(remaining, Math.round(owed * 100) / 100);
    allocations.push({ period, category, amount: alloc });
    remaining = Math.round((remaining - alloc) * 100) / 100;
  }

  const balances = rows.map((r) => ({
    period: r.period,
    feeOwed: Math.max(0, r.expectedLateFee - r.collectedLateFee),
    rentOwed: Math.max(0, r.expectedRent - r.collectedRent),
    petRentOwed: Math.max(0, r.expectedPetRent - r.collectedPetRent),
  }));

  for (const b of balances) {
    take(b.period, "RENT", b.rentOwed);
    take(b.period, "PET_RENT", b.petRentOwed);
  }
  for (const b of balances) take(b.period, "LATE_FEE", b.feeOwed);

  return { allocations, unapplied: remaining };
}

// Rolls a lease's per-period rows up into one status, for places that need
// "is this lease okay at a glance" (the property list, the Dashboard) without
// showing the full table. Worst-case wins: one overdue period anywhere in
// the lease's history outranks a since-caught-up PARTIAL, which outranks a
// fee left unpaid on a rent-paid month (FEE_DUE), which outranks the
// current period merely being DUE.
function summarizeRentStatus(rows) {
  if (!rows || rows.length === 0) return "NONE";
  if (rows.some((r) => r.status === "OVERDUE")) return "OVERDUE";
  if (rows.some((r) => r.status === "PARTIAL")) return "PARTIAL";
  if (rows.some((r) => r.status === "FEE_DUE")) return "FEE_DUE";
  if (rows.some((r) => r.status === "DUE")) return "DUE";
  return "PAID";
}

// The single ledger row for a split payment still needs one top-level
// IncomeCategory (for the existing category badge/filtering everywhere else
// in Finances) — whichever category the payment was mostly for, by dollar
// amount. The real breakdown lives on the row's IncomeAllocation children;
// this is just a reasonable one-word summary of it.
function dominantCategory(allocations) {
  const totals = {};
  for (const a of allocations) totals[a.category] = (totals[a.category] || 0) + Number(a.amount);
  return Object.entries(totals).sort((a, b) => b[1] - a[1])[0][0];
}

module.exports = {
  RENT_TRACKER_INCLUDE,
  buildRentTracker,
  suggestPaymentAllocation,
  summarizeRentStatus,
  dominantCategory,
  RENT_TRACKER_CATEGORIES,
  monthStart,
};
