// Counts the Legal Tracker's dates from courtTimelineRules.js (2026-12-17).
// Where a day's status is unsettled, or a court is closed only by its own
// schedule, the count takes the safe side: a wait runs past it and the
// landlord's own deadline is never stretched by it. Dates in and out are
// YYYY-MM-DD. Everything here informs; nothing blocks.
const RULES = require("./courtTimelineRules");

const DAY = 86400000;
const parse = (d) => {
  const day = new Date(`${d instanceof Date ? d.toISOString().slice(0, 10) : String(d).slice(0, 10)}T00:00:00Z`);
  if (Number.isNaN(day.getTime())) throw new Error(`Not a date: ${d}`);
  return day;
};
const fmt = (d) => d.toISOString().slice(0, 10);
const add = (d, n) => new Date(d.getTime() + n * DAY);

function nth(year, month, weekday, n) {
  const first = new Date(Date.UTC(year, month, 1));
  return new Date(Date.UTC(year, month, 1 + ((weekday - first.getUTCDay() + 7) % 7) + (n - 1) * 7));
}
function lastMonday(year, month) {
  const last = new Date(Date.UTC(year, month + 1, 0));
  return add(last, -((last.getUTCDay() + 6) % 7));
}

// settled: named by C.R.C.P. 306(a)(2). statute: named by C.R.S. 24-11-101(1)
// (a Sunday holiday is kept on Monday). A day on only one list, the National
// Day of Prayer, and the weekday beside a weekend holiday are unsettled.
const HOLIDAYS = {
  CO(year) {
    const fixed = (m, d) => new Date(Date.UTC(year, m, d));
    const both = [fixed(0, 1), nth(year, 0, 1, 3), nth(year, 1, 1, 3), lastMonday(year, 4), fixed(6, 4),
      nth(year, 8, 1, 1), fixed(10, 11), nth(year, 10, 4, 4), fixed(11, 25)];
    const juneteenth = fixed(5, 19);
    const cabrini = nth(year, 9, 1, 1);
    const monday = (d) => (d.getUTCDay() === 0 ? add(d, 1) : d);
    const beside = [...both, juneteenth].flatMap((d) =>
      d.getUTCDay() === 0 ? [add(d, 1)] : d.getUTCDay() === 6 ? [add(d, -1)] : []);
    const columbus = nth(year, 9, 1, 2);
    return {
      settled: [...both, columbus].map(fmt),
      statute: [...both, juneteenth, cabrini].map(monday).map(fmt),
      unsettled: [juneteenth, cabrini, nth(year, 4, 4, 1), ...beside].map(fmt),
    };
  },
};
function holidaySets(state, d) {
  const list = HOLIDAYS[RULES[state].counting.holidays];
  // January 1 on a Saturday can close December 31 of the year before.
  const years = [list(d.getUTCFullYear()), list(d.getUTCFullYear() + 1)];
  const has = (key) => years.some((y) => y[key].includes(fmt(d)));
  return { settled: has("settled"), statute: has("statute"), unsettled: has("unsettled") };
}
const weekend = (d) => d.getUTCDay() === 0 || d.getUTCDay() === 6;

// court: closedWeekdays, the court card's weekdays with no hours (0 Sunday to
// 6 Saturday), and closedDates, its one-off closures (YYYY-MM-DD). openWeeks
// ({ 5: [3] }: Fridays, the third only) counts for the filing day alone: a
// court closed most of the month would push every other date weeks out.
function isClosed(state, d, { cautious, closedWeekdays, closedDates }) {
  const h = holidaySets(state, d);
  return weekend(d) || h.settled || (cautious && (h.unsettled || h.statute
    || Boolean(closedWeekdays?.includes(d.getUTCDay())) || Boolean(closedDates?.includes(fmt(d)))));
}
function roll(state, d, step, opts) {
  let day = d;
  for (let i = 0; i < 31 && isClosed(state, day, opts); i += 1) day = add(day, step);
  return day;
}
function addBusiness(state, d, n, settledOnly) {
  let day = d;
  let left = n;
  while (left > 0) {
    day = add(day, 1);
    const h = holidaySets(state, day);
    if (!weekend(day) && !(h.statute && (!settledOnly || h.settled))) left -= 1;
  }
  return day;
}
function addYears(d, n) {
  const day = new Date(Date.UTC(d.getUTCFullYear() + n, d.getUTCMonth(), d.getUTCDate()));
  return day.getUTCMonth() === d.getUTCMonth() ? day : add(day, -1);
}

// The first day on or after d the clerk can take a filing.
function filingDay(state, d, opts) {
  const open = (day) => {
    const weeks = opts.openWeeks?.[day.getUTCDay()];
    return !isClosed(state, day, opts) && (!weeks || weeks.includes(Math.ceil(day.getUTCDate() / 7)));
  };
  let day = d;
  for (let i = 0; i < 120 && !open(day); i += 1) day = add(day, 1);
  return day;
}

const hasCourtTimeline = (state) => Boolean(RULES[state]);

// The notice a violation calls for, and the first day to file after it. Show
// `safe` first: `days` alone can be too early for unpaid rent, or where
// federal coverage isn't known.
// facts: exemptAgreement, employerHousing, federallyCovered (true, false or
// null for not known).
function noticeTimeline(state, violation, servedOn, facts = {}, court = {}) {
  const rule = RULES[state]?.notices[violation];
  if (!rule) return null;
  const { exemptAgreement = null, employerHousing = null, federallyCovered = null } = facts;
  let days = rule.days;
  if (employerHousing === true && rule.employer) days = rule.employer;
  else if (exemptAgreement === true && rule.exempt) days = rule.exempt;
  if (federallyCovered === true) days = Math.max(days, rule.federal);
  const safeDays = federallyCovered !== false ? Math.max(days, rule.federal) : days;
  const opts = { ...court, cautious: true };
  const count = (n) => {
    const ends = roll(state, add(parse(servedOn), n), 1, opts);
    return { ends: fmt(ends), fileFrom: fmt(filingDay(state, add(ends, 1), opts)) };
  };
  return { violation, canFix: rule.canFix, days, ...count(days), safeDays, safe: count(safeDays), cite: rule.cite, rowIds: rule.rowIds };
}

// One later step's date or window. facts: violation, benefits (the tenant
// receives SSI, SSDI or Colorado Works cash assistance), victimDefense,
// smallLandlord (five or fewer single-family rentals and five units in all).
function stepTimeline(state, stepId, from, facts = {}, court = {}) {
  const rule = RULES[state]?.steps[stepId];
  if (!rule) return null;
  const base = parse(from);
  const out = { step: stepId, type: rule.type, setBy: rule.setBy ?? null, cite: rule.cite, rowIds: rule.rowIds };
  const safe = { ...court, cautious: true };
  if (rule.hours) out.hours = rule.hours;
  if (rule.court) out.court = rule.court;
  if (rule.notFor?.includes(facts.violation) && !(rule.exceptVictim && facts.victimDefense === true)) return { ...out, earliest: null, latest: null, noFixedTime: true };
  if (rule.type === "WINDOW") {
    // The court or mediation office may use the next open day; a date the
    // landlord picks stays inside the window.
    const earliest = roll(state, add(base, rule.min), 1, safe);
    const latest = roll(state, add(base, rule.max), rule.setBy ? 1 : -1, safe);
    if (latest < earliest) return { ...out, earliest: null, latest: null, noOpenDay: true };
    return { ...out, earliest: fmt(earliest), latest: fmt(latest) };
  }
  if (rule.type === "BEFORE") return { ...out, latest: fmt(roll(state, add(base, -rule.days), -1, safe)) };
  if (rule.type === "EXPIRES") return { ...out, latest: fmt(add(base, rule.days)) };
  if (rule.type === "DEADLINE") {
    if (rule.unit === "business") return { ...out, latest: fmt(addBusiness(state, base, rule.days, rule.holidays === "SETTLED")) };
    // A time limit to sue isn't stretched: the last open day on or before it.
    if (rule.years) return { ...out, latest: fmt(roll(state, addYears(base, rule.years), -1, safe)) };
    if (rule.strict) return { ...out, latest: fmt(roll(state, add(base, rule.days), -1, safe)) };
    return { ...out, latest: fmt(roll(state, add(base, rule.days), 1, { cautious: false })) };
  }
  if (rule.courtDay) return { ...out, earliest: fmt(roll(state, add(base, rule.days), 1, safe)) };
  // The day after the wait ends, counted as a notice is.
  const after = (n) => fmt(roll(state, add(roll(state, add(base, n), 1, safe), 1), 1, safe));
  const benefits = rule.benefitsDays && facts.benefits !== false && facts.smallLandlord !== true
    && !rule.benefitsNotFor.includes(facts.violation);
  const victim = rule.victimDays && facts.victimDefense !== false;
  if ((benefits && facts.benefits === true) || (victim && facts.victimDefense === true)) {
    return { ...out, earliest: after(Math.max(rule.benefitsDays, rule.victimDays)) };
  }
  if (benefits || victim) out.maybe = after(Math.max(benefits ? rule.benefitsDays : 0, victim ? rule.victimDays : 0));
  return { ...out, earliest: after(rule.days) };
}

// The first day a case can be filed after a day (a notice's printed move-out
// date, say), at a court with these hours.
const fileAfter = (state, day, court = {}) => fmt(filingDay(state, add(parse(day), 1), { ...court, cautious: true }));

module.exports = { hasCourtTimeline, noticeTimeline, stepTimeline, fileAfter };
