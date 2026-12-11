// A tenant's notice to move out (tenant portal part 6, Taylor 2026-12-09):
// what the law of the property's place asks of the tenant (tenantNoticeRules.js,
// 56 places), the earliest date a notice given on a day can end the tenancy,
// and what the portal tells the tenant about the click. The button is never
// disabled; where the notice must be in writing, the click only tells the
// landlord, and the tenant is told to follow up in writing: only the written
// notice is the true notice (Taylor). Nothing here decides when a tenancy
// ended: the dates are the law's minimums as the app reads them, shown to both
// sides, and the cautious reading wherever the law leaves a choice.
const RULES = require("./tenantNoticeRules");

const DAY = 86400000;
const ymd = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);
const asDate = (s) => new Date(`${(s instanceof Date ? s.toISOString() : String(s)).slice(0, 10)}T00:00:00Z`);
const addDays = (s, n) => ymd(new Date(asDate(s).getTime() + n * DAY));
const daysBetween = (a, b) => Math.round((asDate(b) - asDate(a)) / DAY);
const longDay = (s) =>
  s
    ? asDate(s).toLocaleDateString("en-US", {
        year: "numeric",
        month: "long",
        day: "numeric",
        timeZone: "UTC",
      })
    : "";

// Day `day` of the month `n` months after s's month, clamped to the month's last day.
function monthDay(s, n, day) {
  const d = asDate(s);
  const y = d.getUTCFullYear();
  const m = d.getUTCMonth() + n;
  const last = new Date(Date.UTC(y, m + 1, 0)).getUTCDate();
  return ymd(new Date(Date.UTC(y, m, Math.min(day, last))));
}
const addMonths = (s, n) => monthDay(s, n, asDate(s).getUTCDate());

// Rent due dates on or after s (monthly rent, due on dueDay).
function* dueDates(s, dueDay) {
  let d = monthDay(s, 0, dueDay);
  if (d < ymd(asDate(s))) d = monthDay(s, 1, dueDay);
  for (let i = 0; i < 240; i++) yield monthDay(d, i, dueDay);
}

// Colorado scales the notice by the length of the tenancy (C.R.S. § 13-40-107(2)); the
// cautious reading counts how long it has lasted by the end date.
function tierDays(tiers, tenancyStart, end) {
  if (!tenancyStart) return tiers[0].days;
  const months = daysBetween(tenancyStart, end) / 30.4375;
  if (months >= 12) return tiers.find((t) => /year or longer/.test(t.tenancy))?.days ?? tiers[0].days;
  if (months >= 6) return tiers.find((t) => /six months/.test(t.tenancy))?.days ?? tiers[0].days;
  return tiers.find((t) => /one month or longer/.test(t.tenancy))?.days ?? tiers[0].days;
}

// The earliest day a notice given on `given` ends a periodic tenancy, or null
// where no law sets it (the lease does). DC and Delaware have their own
// counting; everywhere else it follows `align`.
function periodicEnd(state, period, { given, dueDay = 1, tenancyStart = null, weekly = false }) {
  if (!period) return null;
  const { days, periods, months, align, tiers } = period;
  if (weekly) {
    const n = days ?? (periods ? 7 * periods : null);
    return n == null ? null : addDays(given, n);
  }
  if (state === "DC" && days) {
    // "the first day of the first month at least 30 days after the date of the notice"
    const from = addDays(given, days);
    return monthDay(from, asDate(from).getUTCDate() === 1 ? 0 : 1, 1);
  }
  if (state === "DE" && days) return addDays(monthDay(given, 1, 1), days); // 60 days from the first of the next month
  if (align === "ANY_DAY") {
    if (months || periods) return addMonths(given, months || periods);
    return days != null ? addDays(given, days) : null;
  }
  if (align === "PERIOD_END") {
    if (days == null && !periods && !months && !tiers) return null;
    for (const due of dueDates(addDays(given, 1), dueDay)) {
      const end = addDays(due, -1); // a rental period ends the day before rent is due
      const need = tiers ? tierDays(tiers, tenancyStart, end) : days;
      if (need != null && daysBetween(given, end) < need) continue;
      // A full rental period: the notice is given by the day the last period starts.
      if ((periods || months) && given > monthDay(due, -1, dueDay)) continue;
      return end;
    }
  }
  if (align === "RENT_DUE") {
    for (const due of dueDates(addDays(given, 1), dueDay)) {
      if (days != null && daysBetween(given, due) < days) continue;
      if (periods && due < addMonths(given, periods)) continue;
      return due;
    }
  }
  return null;
}

// What the portal and the lease page show about a tenant's notice on this lease.
// lease: endDate (with its renewal periods applied), leaseType, rentDueDay, facts.
// autoRenewalBy: the lease's own last day for the tenant's notice, if it renews itself.
function noticeGuide({ state, lease, given, tenancyStart = null, autoRenewalBy = null }) {
  const rule = RULES[state];
  if (!rule) return null;
  const f = lease.facts || {};
  const weekly = f.rentPaidWeekly === true;
  const period = weekly ? rule.weekly : rule.monthly;
  const dueDay = Number(lease.rentDueDay) || 1;
  const endDate = ymd(lease.endDate);
  const inTerm = endDate && lease.leaseType !== "MONTH_TO_MONTH" && given <= endDate;
  const out = {
    state,
    given,
    inTerm: !!inTerm,
    termEnds: inTerm ? endDate : null,
    earliestEnd: null,
    noticeBy: null,
    notes: [],
  };
  // A signed lease that hasn't started (Taylor, 2026-12-10): a day before it
  // starts is backing out; a day in or at the end of the term counts as usual.
  const startsOn = ymd(lease.startDate);
  if (startsOn && given < startsOn) out.notStarted = startsOn;

  if (inTerm) {
    const ft = rule.fixedTermEnd || {};
    if (autoRenewalBy) {
      out.noticeBy = autoRenewalBy;
      out.noticeDays = daysBetween(autoRenewalBy, endDate);
      out.notes.push(`Your lease renews itself unless notice is given by ${longDay(autoRenewalBy)}.`);
    } else if (ft.required === true && ft.days) {
      out.noticeBy = addDays(endDate, -ft.days);
      out.noticeDays = ft.days;
    }
    if (out.noticeBy && given > out.noticeBy) {
      // Too late to end at the term's end: what the lease turns into needs its own notice.
      const after = periodicEnd(state, period, {
        given,
        dueDay,
        tenancyStart,
        weekly,
      });
      out.late = true;
      out.earliestEnd = after && after > endDate ? after : null;
    } else out.earliestEnd = endDate;
  } else {
    out.earliestEnd = periodicEnd(state, period, {
      given,
      dueDay,
      tenancyStart,
      weekly,
    });
  }
  const leaseDays = Number(weekly ? f.tenantWeeklyNoticeDays : (f.tenantMonthlyNoticeDays ?? f.tenantNoticeDays));
  if (!inTerm && Number.isFinite(leaseDays) && leaseDays > 0) {
    out.leaseDays = leaseDays;
    // Where no law sets the tenant's notice, the lease's own period decides (Taylor, 2026-12-10).
    if (!out.earliestEnd) out.leaseEarliest = addDays(given, leaseDays);
  }
  out.rule = {
    period: inTerm ? rule.fixedTermEnd || null : period || null,
    writing: rule.writing || null,
    electronic: rule.electronic || null,
    methods: rule.methods || null,
  };
  out.writingRequired = rule.writing?.required === true;
  out.electronic = rule.electronic?.status || "SILENT";
  return out;
}

// The words the portal shows beside the button (Taylor, 2026-12-09/10): the
// click is intent, never the end of the lease; the landlord answers it; ending
// the tenancy takes notice the way the law and the lease require, in writing
// where the law says so (then only the written notice is the true notice).
// When notice counts as given differs by place and delivery, so the tenant is
// told the safe course (count from the day the landlord receives it), never a rule.
function followUp(guide) {
  const e = guide?.electronic;
  const eText =
    e === "NOT_ALLOWED"
      ? " An e-mail or a message in this portal doesn't count as notice."
      : e === "BY_AGREEMENT"
        ? " A message in this portal counts as notice only if you and your landlord agreed to give notices that way, so don't rely on it."
        : "";
  // Where the law requires writing it's an instruction; elsewhere a recommendation (Taylor, 2026-12-10).
  const how = guide?.writingRequired
    ? `The law here requires written notice, so sending this isn't enough: only the written notice is the true notice. Once you've sent this, print the written notice, have everyone moving out sign it, and deliver it as described below. Use a way you can prove, like certified mail with a return receipt, or hand it over and have your landlord sign the receipt. To be safe, count your notice from the day your landlord receives it.${eText}`
    : `The law here doesn't require written notice, but we recommend giving your landlord a signed, written one too: it's the best proof of when you gave notice. You can print one here after you send this.${eText}`;
  return `This tells your landlord you intend to move out. It doesn't end your lease on its own: your landlord answers it here, and until then nothing has changed. ${how}`;
}

// Where a move-out day falls (Taylor, 2026-12-10), from what the guide said
// when the notice was given (`shown`):
//   BEFORE_START  before a signed lease starts: backing out of it
//   BEFORE_END    before the term ends: ending the lease early
//   SHORT_NOTICE  at the term's end after the notice deadline, or sooner than
//                 the law or the lease allows a periodic tenancy to end
//   ON_TIME       the time the law or the lease gives the tenant: acknowledged,
//                 never refused (a fixed term's end with no deadline missed, or
//                 the law's earliest end once a late notice carries it on)
//   AFTER_END     after the term ends with nothing carrying the tenancy on:
//                 staying needs the landlord's agreement (holdover)
//   UNKNOWN       a periodic tenancy where neither law nor lease sets notice
// Everything but ON_TIME the landlord accepts or declines. The portal's form
// has its own copy (frontend/src/lib/noticeTiming.js); a test checks they agree.
function timing(moveOutOn, shown) {
  if (!shown || !moveOutOn) return "UNKNOWN";
  if (shown.notStarted && moveOutOn < shown.notStarted) return "BEFORE_START";
  const end = shown.termEnds;
  if (end) {
    if (moveOutOn < end) return "BEFORE_END";
    if (!shown.late) return moveOutOn === end ? "ON_TIME" : "AFTER_END";
    // Too late for the term's end: a self-renewing lease renews (its new term
    // is the landlord's to waive), otherwise the law carries the tenancy on.
    if (shown.autoRenews || !shown.earliestEnd) return moveOutOn === end ? "SHORT_NOTICE" : "AFTER_END";
    return moveOutOn < shown.earliestEnd ? "SHORT_NOTICE" : "ON_TIME";
  }
  const by = shown.earliestEnd || shown.leaseEarliest;
  if (by) return moveOutOn < by ? "SHORT_NOTICE" : "ON_TIME";
  return "UNKNOWN";
}
const isEarly = (t) => t === "BEFORE_START" || t === "BEFORE_END";

// The day the date box starts on: the term's end, or the earliest end the law
// or the lease gives.
function suggestedDay(g) {
  if (!g) return null;
  if (g.termEnds) return g.late && !g.autoRenews && g.earliestEnd ? g.earliestEnd : g.termEnds;
  return g.earliestEnd || g.leaseEarliest || null;
}

module.exports = {
  RULES,
  noticeGuide,
  followUp,
  timing,
  isEarly,
  suggestedDay,
  periodicEnd,
  addMonths,
};
