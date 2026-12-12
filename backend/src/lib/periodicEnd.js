// A landlord's notice ending a month-to-month tenancy (Notifications part 4,
// 2026-12-12): the earliest lawful end date from each place's rule
// (landlordPeriodicRules.js, read from each statute). The end date is always the
// tenancy's last day. Where the law ties it to a rent date ("before the periodic
// rental date specified") or a period's end, the app ends it on the last day of a
// rental period (the day before rent is due), at least the notice period after
// the notice is given: that meets either reading of the date the law names.
// Everything warns; nothing blocks.

const DAY = 86400000;
const ymd = (d) => (d instanceof Date ? d.toISOString() : new Date(d).toISOString()).slice(0, 10);
const at = (day) => new Date(`${String(day).slice(0, 10)}T00:00:00Z`);
const addDays = (day, n) => ymd(new Date(at(day).getTime() + n * DAY));
const lastOfMonth = (y, m) => new Date(Date.UTC(y, m + 1, 0)).getUTCDate();

// Add calendar months, holding the day where the month has it (else its last day).
function addMonths(day, n) {
  const d = at(day);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + n;
  const target = new Date(Date.UTC(y, m, 1));
  const dd = Math.min(d.getUTCDate(), lastOfMonth(target.getUTCFullYear(), target.getUTCMonth()));
  return ymd(new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth(), dd)));
}

// Whole months from one day to another.
function monthsBetween(from, to) {
  const a = at(from);
  const b = at(to);
  let m = (b.getUTCFullYear() - a.getUTCFullYear()) * 12 + (b.getUTCMonth() - a.getUTCMonth());
  if (b.getUTCDate() < a.getUTCDate()) m -= 1;
  return Math.max(0, m);
}

// The rent due date in a month for a due day (29-31 fall to the month's last day).
function dueIn(y, m, dueDay) {
  return ymd(new Date(Date.UTC(y, m, Math.min(dueDay, lastOfMonth(y, m)))));
}

// The first rental period end (the day before a rent due date) on or after `day`.
function periodEndOnOrAfter(day, dueDay) {
  const d = at(day);
  for (let i = 0; i < 3; i++) {
    const due = dueIn(d.getUTCFullYear(), d.getUTCMonth() + i, dueDay);
    const end = addDays(due, -1);
    if (end >= ymd(d)) return end;
  }
  return null;
}

function monthEndOnOrAfter(day) {
  const d = at(day);
  return ymd(new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), lastOfMonth(d.getUTCFullYear(), d.getUTCMonth()))));
}

// The notice period that applies: { days } or { months }, by how long the tenant
// has lived there (`tiers`) where the law scales it.
function periodFor(rule, livedMonths) {
  if (Array.isArray(rule.tiers) && rule.tiers.length) {
    const tier = [...rule.tiers].sort((a, b) => b.minMonths - a.minMonths).find((t) => livedMonths >= t.minMonths) || rule.tiers[0];
    return tier.months ? { months: tier.months } : { days: tier.days };
  }
  if (rule.months && rule.days != null) return { months: rule.months, days: rule.days };
  if (rule.months) return { months: rule.months };
  if (rule.days != null) return { days: rule.days };
  return null;
}

// { earliest, period, aligned } for a notice given on `given`, or null where the
// rule sets no period. `rentDueDay` is the lease's due day; `tenancyStart` when
// the tenant moved in (for tiers).
function earliestEnd(rule, { given, rentDueDay = 1, tenancyStart = null }) {
  if (!rule) return null;
  const lived = tenancyStart ? monthsBetween(tenancyStart, given) : 0;
  const period = periodFor(rule, lived);
  if (!period) return null;
  let start = given;
  if (rule.fromNextMonth) {
    const g = at(given);
    start = ymd(new Date(Date.UTC(g.getUTCFullYear(), g.getUTCMonth() + 1, 1)));
  }
  // Both set: the longer of the two applies.
  const ends = [period.months ? addMonths(start, period.months) : null, period.days != null ? addDays(start, period.days) : null].filter(Boolean).sort();
  const minEnd = ends.at(-1);
  let earliest = minEnd;
  const align = alignOf(rule);
  if (align === "RENT_DUE" || align === "PERIOD_END") earliest = periodEndOnOrAfter(minEnd, rentDueDay || 1);
  else if (align === "MONTH_END") earliest = monthEndOnOrAfter(minEnd);
  return { earliest, minEnd, period, livedMonths: lived };
}

// The alignment the app computes with: the cautious one where the text leaves
// it to the courts (`cautiousAlign`), else the literal one.
const alignOf = (rule) => rule.cautiousAlign || rule.align;

// Does `endsOn` fall where the rule needs it to?
function aligned(rule, endsOn, rentDueDay = 1) {
  const align = alignOf(rule);
  if (align === "RENT_DUE" || align === "PERIOD_END") return periodEndOnOrAfter(endsOn, rentDueDay || 1) === endsOn;
  if (align === "MONTH_END") return monthEndOnOrAfter(endsOn) === endsOn;
  return true;
}

const one = (p) => (p.months ? `${p.months} month${p.months === 1 ? "" : "s"}` : `${p.days} day${p.days === 1 ? "" : "s"}`);
const periodWords = (p) => (p.months && p.days != null ? `the longer of ${one({ months: p.months })} and ${one({ days: p.days })}` : one(p));

module.exports = { alignOf, earliestEnd, aligned, periodFor, periodWords, addMonths, monthsBetween, periodEndOnOrAfter };
