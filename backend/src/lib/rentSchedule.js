// Variable rent (Taylor, 2026-11-29): "Does the rent change during the
// lease?" on the Rent card, and a table of the changes (`rentSchedule` in the
// lease's facts: [{ start: "YYYY-MM-DD", amount }]). The first period is the
// lease's own start date and Monthly Rent; each row is a later change. The
// table prints in the lease, Rent Tracker follows it, and fixed rules here
// check it against each state's limits (only Colorado so far, read from the
// official 2026 C.R.S. on 2026-11-29).

const DAY = 24 * 60 * 60 * 1000;

const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10));
const asDate = (s) => new Date(`${ymd(s)}T00:00:00Z`);
const addMonths = (s, n) => {
  const d = asDate(s);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, d.getUTCDate()));
};
const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const longDate = (s) => asDate(s).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

// The changes the landlord entered, in date order (only when the answer is Yes).
function scheduleRows(lease) {
  const f = lease?.facts || {};
  if (f.rentChanges !== true || !Array.isArray(f.rentSchedule)) return [];
  return f.rentSchedule
    .filter((r) => r && r.start && r.amount != null)
    .map((r) => ({ start: ymd(r.start), amount: Number(r.amount) }))
    .sort((a, b) => a.start.localeCompare(b.start));
}

// Every rent period: the lease's start and Monthly Rent, then each change.
function rentPeriods(lease) {
  if (!lease?.startDate || lease.monthlyRent == null) return [];
  return [{ start: ymd(lease.startDate), amount: Number(lease.monthlyRent) }, ...scheduleRows(lease)];
}

// The Monthly Rent in effect on a date.
function rentOn(lease, date) {
  const day = ymd(date);
  let amount = lease?.monthlyRent == null ? null : Number(lease.monthlyRent);
  for (const p of rentPeriods(lease)) if (p.start <= day) amount = p.amount;
  return amount;
}

// The lease text: "from January 1, 2027 (the start of the Term), $1,400.00;
// from July 1, 2028, $1,450.00". Null until at least one change is entered.
function scheduleText(lease) {
  const periods = rentPeriods(lease);
  if (periods.length < 2) return null;
  return periods.map((p, i) => `from ${longDate(p.start)}${i === 0 ? " (the start of the Term)" : ""}, ${money(p.amount)}`).join("; ");
}

// The dates the rent goes up, in this lease and (for a renewal) the earlier
// lease at the same property with the same tenant.
function increaseDates(lease, prior) {
  const out = [];
  if (prior) {
    const pp = rentPeriods(prior);
    for (let i = 1; i < pp.length; i++) if (pp[i].amount > pp[i - 1].amount) out.push(pp[i].start);
    const last = pp.length ? pp[pp.length - 1].amount : null;
    if (last != null && Number(lease.monthlyRent) > last) out.push(ymd(lease.startDate));
  }
  const p = rentPeriods(lease);
  for (let i = 1; i < p.length; i++) if (p[i].amount > p[i - 1].amount) out.push(p[i].start);
  return out.sort();
}

// What's wrong with the table, in plain words; empty when it's fine.
function scheduleProblems(lease, state, prior = null) {
  const rows = scheduleRows(lease);
  if (rows.length === 0) return [];
  const problems = [];
  const start = ymd(lease.startDate);
  const end = ymd(lease.endDate);
  const seen = new Set();
  for (const r of rows) {
    if (r.start <= start) problems.push(`The change on ${longDate(r.start)} must come after the lease's start date, ${longDate(start)}.`);
    if (end && r.start > end) problems.push(`The change on ${longDate(r.start)} is after the lease ends, ${longDate(end)}.`);
    if (seen.has(r.start)) problems.push(`There are two changes on ${longDate(r.start)}.`);
    if (!(r.amount > 0)) problems.push(`The rent from ${longDate(r.start)} must be more than $0.`);
    seen.add(r.start);
  }
  if (state === "CO") {
    // C.R.S. § 38-12-702(1): no more than one increase in any twelve-month
    // period of consecutive occupancy, for any kind of tenancy.
    const ups = increaseDates(lease, prior);
    for (let i = 1; i < ups.length; i++) {
      if (asDate(ups[i]) < addMonths(ups[i - 1], 12)) {
        problems.push(`Colorado allows at most one rent increase in any 12 months of a tenant's stay (C.R.S. § 38-12-702). The increases on ${longDate(ups[i - 1])} and ${longDate(ups[i])} are less than 12 months apart.`);
      }
    }
    // C.R.S. § 6-1-737(4)(b): no required amount may rise more than 2% over a
    // rental agreement of one year or less. Whether rent counts as an
    // "amount" there is for the courts; the app keeps to the cautious reading.
    // An open-ended lease is treated as one year or less.
    const oneYearOrLess = !end || asDate(end) <= addMonths(start, 12);
    const top = Math.max(...rows.map((r) => r.amount));
    const cap = Math.floor(Number(lease.monthlyRent) * 1.02 * 100) / 100;
    if (oneYearOrLess && top > cap) {
      problems.push(`In a Colorado lease of one year or less, an amount the tenant must pay can't go up more than 2% over the lease (C.R.S. § 6-1-737(4)(b)). Whether that includes rent is for the courts, so the app keeps to it: the most this lease's rent can reach is ${money(cap)}.`);
    }
  }
  return [...new Set(problems)];
}

module.exports = { scheduleRows, rentPeriods, rentOn, scheduleText, scheduleProblems, increaseDates, DAY };
