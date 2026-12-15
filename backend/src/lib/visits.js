// Visits to a rented home (Notifications part 5, 2026-12-12; docs/notifications.md,
// "Entry and visits", part 5 design approved by Taylor 2026-12-12). A visit is
// checked against the place's entry rules (entryRules.js, all 56 read from
// official text) and the lease's own entry clause: the notice it needs and the
// earliest lawful start, the hours, whether the tenant's permission is needed
// or can shorten things, and the place's special rules as lines. Everything
// warns; nothing blocks (the landlord decides). The notice is a formal notice
// (formalNotices.sendNotice, kind VISIT_NOTICE); an emergency entry is recorded
// afterward and, where the law asks, followed by a notice of the entry
// (VISIT_AFTER).

const ENTRY = require("./entryRules");
const { emailDelivery } = require("./emailNotices");

const HOUR = 3600000;
const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : new Date(d).toISOString()).slice(0, 10));
const longDay = (day) => new Date(`${ymd(day)}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const TIME_RE = /^([01]\d|2[0-3]):[0-5]\d$/;
// A sentence ends with one period, even after "a.m." or a rule's own period.
const sentence = (x) => (/[.!?]$/.test(x) ? x : `${x}.`);

const PURPOSES = {
  REPAIR: "repairs or maintenance",
  INSPECTION: "an inspection",
  SHOWING: "showing the home",
  SERVICE: "a scheduled service, such as pest control",
  OTHER: "another reason",
};
const STATUSES = ["SCHEDULED", "DONE", "NOT_FINISHED", "NO_ENTRY", "REFUSED", "NOT_HOME", "CANCELLED"];
// How a visit went: three choices (Taylor, 2026-12-14). On a repair request's
// visit they read "request fulfilled" / "request not fulfilled"; fulfilled
// closes the request. REFUSED and NOT_HOME are only on visits recorded before.
const OUTCOMES = {
  DONE: "Entered, completed",
  NOT_FINISHED: "Entered, not completed",
  NO_ENTRY: "Unable to enter",
};
const OLD_OUTCOMES = { REFUSED: "Unable to enter: the tenant refused", NOT_HOME: "Unable to enter: the tenant wasn't home" };
function outcomeLabel(status, forRequest = false) {
  if (forRequest && status === "DONE") return "Entered, request fulfilled";
  if (forRequest && status === "NOT_FINISHED") return "Entered, request not fulfilled";
  return OUTCOMES[status] || OLD_OUTCOMES[status] || null;
}
// What the tenant sees.
const TENANT_OUTCOMES = { DONE: "Done", NOT_FINISHED: "Visited, more work needed", NO_ENTRY: "Couldn't get in", REFUSED: "Couldn't get in", NOT_HOME: "Couldn't get in" };

// Each place's main time zone (a visit's day and times are the property's local time).
const TZ = {
  AK: "America/Anchorage", AL: "America/Chicago", AR: "America/Chicago", AS: "Pacific/Pago_Pago", AZ: "America/Phoenix", CA: "America/Los_Angeles", CO: "America/Denver", CT: "America/New_York", DC: "America/New_York", DE: "America/New_York",
  FL: "America/New_York", GA: "America/New_York", GU: "Pacific/Guam", HI: "Pacific/Honolulu", IA: "America/Chicago", ID: "America/Boise", IL: "America/Chicago", IN: "America/Indiana/Indianapolis", KS: "America/Chicago", KY: "America/New_York",
  LA: "America/Chicago", MA: "America/New_York", MD: "America/New_York", ME: "America/New_York", MI: "America/Detroit", MN: "America/Chicago", MO: "America/Chicago", MP: "Pacific/Saipan", MS: "America/Chicago", MT: "America/Denver",
  NC: "America/New_York", ND: "America/Chicago", NE: "America/Chicago", NH: "America/New_York", NJ: "America/New_York", NM: "America/Denver", NV: "America/Los_Angeles", NY: "America/New_York", OH: "America/New_York", OK: "America/Chicago",
  OR: "America/Los_Angeles", PA: "America/New_York", PR: "America/Puerto_Rico", RI: "America/New_York", SC: "America/New_York", SD: "America/Chicago", TN: "America/Chicago", TX: "America/Chicago", UT: "America/Denver", VA: "America/New_York",
  VI: "America/St_Thomas", VT: "America/New_York", WA: "America/Los_Angeles", WI: "America/Chicago", WV: "America/New_York", WY: "America/Denver",
};

// Today's date where the property is ("YYYY-MM-DD"): a notice sent in the
// evening is dated that day, not the next day in UTC (2026-12-12).
function placeToday(state, now = new Date()) {
  return new Intl.DateTimeFormat("en-CA", { timeZone: TZ[state] || "America/Denver", year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
}

// A local day and time in a zone, as a Date.
function zoned(day, time, tz) {
  const guess = new Date(`${ymd(day)}T${time || "00:00"}:00Z`);
  const parts = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(guess).map((p) => [p.type, p.value]));
  const asLocal = Date.UTC(+parts.year, +parts.month - 1, +parts.day, +parts.hour, +parts.minute);
  return new Date(guess.getTime() - (asLocal - guess.getTime()));
}
// A Date shown in a zone ("Thursday, January 7, 2027 at 2:00 p.m.").
function localWords(date, tz) {
  const day = date.toLocaleDateString("en-US", { timeZone: tz, weekday: "long", month: "long", day: "numeric", year: "numeric" });
  return `${day} at ${clock(date.toLocaleTimeString("en-US", { timeZone: tz, hourCycle: "h23", hour: "2-digit", minute: "2-digit" }))}`;
}
function clock(hhmm) {
  if (!hhmm) return "";
  const [h, m] = hhmm.split(":").map(Number);
  if (m === 0 && h === 12) return "noon";
  if (m === 0 && h === 0) return "midnight";
  const suffix = h < 12 ? "a.m." : "p.m.";
  const h12 = h % 12 === 0 ? 12 : h % 12;
  return `${h12}:${String(m).padStart(2, "0")} ${suffix}`;
}
const weekday = (day) => new Date(`${ymd(day)}T12:00:00Z`).getUTCDay();

// Federal holidays (observed), for D.C.'s rule and business days.
function federalHolidays(year) {
  const d = (m, day) => new Date(Date.UTC(year, m, day));
  const nth = (m, wd, n) => {
    const first = d(m, 1);
    return d(m, 1 + ((wd - first.getUTCDay() + 7) % 7) + 7 * (n - 1));
  };
  const last = (m, wd) => {
    const end = d(m + 1, 0);
    return d(m, end.getUTCDate() - ((end.getUTCDay() - wd + 7) % 7));
  };
  const observed = (x) => (x.getUTCDay() === 6 ? new Date(x.getTime() - 86400000) : x.getUTCDay() === 0 ? new Date(x.getTime() + 86400000) : x);
  return new Set(
    [observed(d(0, 1)), nth(0, 1, 3), nth(1, 1, 3), last(4, 1), observed(d(5, 19)), observed(d(6, 4)), nth(8, 1, 1), nth(9, 1, 2), observed(d(10, 11)), nth(10, 4, 4), observed(d(11, 25))].map(ymd),
  );
}
const isHoliday = (day) => federalHolidays(Number(ymd(day).slice(0, 4))).has(ymd(day));

// The lease's own entry clause: the notice it promises and whether it says
// "normal business hours" (the shared clause: 24 hours, normal business hours).
function leasePromise(lease) {
  const clause = (lease.leaseClauses || []).find((c) => /^(landlords-access|landlord-entry)/.test(c.standsInFor || c.sourceTemplateId || ""));
  if (!clause) return null;
  const text = clause.frozenText || clause.bodyText || "";
  const m = text.match(/(\d+)\s*hours['’]?\s*(?:advance\s+|prior\s+|written\s+)?notice/i);
  return { hours: m ? Number(m[1]) : null, businessHours: /normal business hours/i.test(text), title: clause.title || "the lease's entry section" };
}

// A rule that applies to one purpose only (CO, FL, MA).
function purposeRule(rule, purpose) {
  const list = rule.byPurpose || [];
  if (purpose === "REPAIR" || purpose === "SERVICE") return list.find((p) => /repair|sanitary|habitab/i.test(p.purpose) && p.noticeHours) || null;
  return null;
}

// Where every entry needs the tenant's agreement (the visit asks each time).
function permissionEach(state, rule, purpose) {
  if (rule.consentBased) return rule.consent?.how || "Entry here rests on the tenant's consent.";
  if (state === "AK") return "Alaska: entry needs the tenant's consent each time, as well as 24 hours' notice; the tenant may not unreasonably withhold it.";
  if (state === "MI") return "Michigan: where the Housing Law of Michigan applies (cities, villages and townships of 10,000 or more), you must ask for and get the tenant's permission before each entry.";
  if (state === "FL" && ["INSPECTION", "SERVICE", "SHOWING"].includes(purpose)) return "Florida: for inspections, agreed services and showings, entry rests on the tenant's consent, which they may not unreasonably withhold.";
  return null;
}

// Whether this visit needs the tenant's agreement each time (the notice asks them to confirm).
function consentNeeded(state, purpose) {
  const rule = ENTRY[state];
  return rule ? permissionEach(state, rule, purpose || "OTHER") : null;
}

// The notice this visit needs: hours (or days) from when it's given, and the words.
function noticeNeeded(state, rule, purpose, lease) {
  const promise = leasePromise(lease);
  const byPurpose = purposeRule(rule, purpose);
  let hours = null;
  let businessDays = 0;
  let words;
  if (byPurpose) {
    hours = byPurpose.noticeHours;
    words = `${byPurpose.noticeHours} hours' notice for ${byPurpose.purpose}${byPurpose.writing ? ", in writing" : ""}`;
  } else if (rule.noticeHours) {
    hours = rule.noticeHours;
    words = `at least ${hours} hours' notice`;
  } else if (rule.noticeDays) {
    if (rule.businessDays) businessDays = rule.noticeDays;
    else hours = rule.noticeDays * 24;
    words = `at least ${rule.noticeDays} ${rule.businessDays ? "business " : ""}day${rule.noticeDays === 1 ? "" : "s"}' notice`;
  } else if (rule.presumed?.hours || rule.presumed?.days) {
    hours = rule.presumed.hours || rule.presumed.days * 24;
    words = `reasonable notice; ${rule.presumed.hours ? `${rule.presumed.hours} hours` : `${rule.presumed.days} day${rule.presumed.days === 1 ? "" : "s"}`} is presumed reasonable`;
  } else if (rule.noStatute) {
    words = promise?.hours ? "the lease's notice period" : "no notice period indicated";
  } else {
    hours = 24;
    words = "reasonable notice (the law sets no number)";
  }
  // The lease's promise counts too, when it's longer.
  let fromLease = false;
  if (promise?.hours && (hours == null || promise.hours > hours) && !businessDays) {
    hours = promise.hours;
    fromLease = true;
  }
  if (hours == null && !businessDays) {
    hours = 24;
    words += "; 24 hours is customary";
  }
  if (fromLease) words = rule.noStatute ? `${words}: ${promise.hours} hours` : `${words}; the lease promises ${promise.hours} hours`;
  else if (rule.noticeHours == null && !rule.noticeDays && !byPurpose && !rule.presumed?.hours && !rule.presumed?.days && !/customary/.test(words)) words += "; 24 hours is customary";
  return { hours, businessDays, words, writing: byPurpose?.writing ?? rule.writing ?? null };
}

// The earliest a visit may start if its notice is given at `from`.
function earliestStart(from, need, tz) {
  if (!need.businessDays) return new Date(from.getTime() + need.hours * HOUR);
  // Business days: whole days after the day the notice is given, skipping weekends and federal holidays.
  const localDay = from.toLocaleDateString("en-CA", { timeZone: tz });
  let day = localDay;
  let left = need.businessDays;
  while (left > 0) {
    day = ymd(new Date(new Date(`${day}T12:00:00Z`).getTime() + 86400000));
    if (weekday(day) !== 0 && weekday(day) !== 6 && !isHoliday(day)) left -= 1;
  }
  return zoned(ymd(new Date(new Date(`${day}T12:00:00Z`).getTime() + 86400000)), "00:00", tz);
}

// The hours this visit falls in, checked against the law and the lease.
// The first time from `from` (rounded up to the quarter hour) that the hours
// checks allow: the place's entry hours, Sundays and holidays, business hours,
// and nothing before 8 a.m. or after 8 p.m. Two weeks at most.
function suggestStart(from, tz, state, rule, purpose, lease) {
  const step = 15 * 60000;
  let t = new Date(Math.ceil(from.getTime() / step) * step);
  for (let i = 0; i < 14 * 96; i++, t = new Date(t.getTime() + step)) {
    const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: tz, hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(t).map((x) => [x.type, x.value]));
    const visit = { date: `${p.year}-${p.month}-${p.day}`, startTime: `${p.hour}:${p.minute}`, endTime: `${p.hour}:${p.minute}` };
    if (!timeWarnings(state, rule, purpose, lease, visit).length) return t;
  }
  return from;
}

function timeWarnings(state, rule, purpose, lease, visit) {
  const out = [];
  if (!visit.startTime) return out;
  const end = visit.endTime || visit.startTime;
  const byPurpose = purposeRule(rule, purpose);
  const t = byPurpose?.times && typeof byPurpose.times === "object" ? byPurpose.times : rule.times;
  const promise = leasePromise(lease);
  const day = ymd(visit.date);
  if (t && typeof t === "object") {
    if (t.from && t.to && (visit.startTime < t.from || end > t.to)) out.push(sentence(`The law here allows entry ${t.rule || `between ${clock(t.from)} and ${clock(t.to)}`}`));
    if (t.excludeSunday && weekday(day) === 0) out.push(`The law here doesn't allow entry on a Sunday${t.rule ? ` (${t.rule})` : ""}.`);
    if (t.excludeFederalHolidays && isHoliday(day)) out.push("This day is a federal holiday, when the law here doesn't allow entry.");
  }
  const businessHours = (t && typeof t === "object" && (t.normalBusinessHours || /normal business hours/i.test(t.rule || ""))) || promise?.businessHours;
  if (businessHours && (weekday(day) === 0 || weekday(day) === 6 || visit.startTime < "08:00" || end > "18:00")) {
    out.push(`This may be outside normal business hours, which ${t && (t.normalBusinessHours || /normal business hours/i.test(t.rule || "")) ? "the law here" : "the lease's entry section"} asks for.`);
  } else if (!(t && typeof t === "object" && t.from) && (visit.startTime < "08:00" || end > "20:00")) {
    out.push("Early mornings and late evenings may not be a reasonable time to enter.");
  }
  return out;
}

// Who must be with the landlord, or where being away matters (lines, not rules for the tenant).
function presenceLines(state, purpose) {
  const out = [];
  if (state === "DE") out.push("Delaware: you're liable for theft or damage from an entry while the tenant is away if they hadn't specifically agreed to it (§ 5510(b)).");
  if (state === "HI") out.push("Hawaii: except in an emergency, you're liable for theft or damage from an entry while the tenant is away if, after notice, they refused that entry (§ 521-73(b)).");
  if (state === "AL" && purpose === "SHOWING") out.push("Alabama: a showing under the separate signed showing notice must have the prospective tenant or buyer with you.");
  return out;
}

// The check for one visit (saved or being filled in). `sentAt` is when the
// notice went (or now, for a notice not sent yet).
function visitGuide(lease, visit, { now = new Date(), sentAt = null } = {}) {
  const state = lease.property?.state;
  const rule = ENTRY[state];
  const tz = TZ[state] || "America/Denver";
  if (!rule) return { state, tz, warnings: ["This place's entry rules aren't in the app."], lines: [], permission: { required: null, offered: true }, notice: null };
  const purpose = visit.purpose || "OTHER";
  const need = noticeNeeded(state, rule, purpose, lease);
  const from = sentAt ? new Date(sentAt) : now;
  const earliest = earliestStart(from, need, tz);
  const starts = visit.date && visit.startTime ? zoned(visit.date, visit.startTime, tz) : null;
  const warnings = [];
  const short = Boolean(starts && starts < earliest);
  // Too soon for the notice: a flag on the notice preview, suggesting a later time (Taylor, 2026-12-12).
  const suggested = starts && short ? suggestStart(earliest, tz, state, rule, purpose, lease) : null;
  const tooSoon = suggested ? { earliest: suggested.toISOString(), text: sentence(`Sent now, this gives less than ${need.businessDays ? `${need.businessDays} business days'` : `${need.hours} hours'`} notice. Consider changing the visit to ${localWords(suggested, tz)} or later`) } : null;
  if (starts && starts < now) warnings.push("This visit's time has passed.");
  const outsideHours = timeWarnings(state, rule, purpose, lease, visit);
  warnings.push(...outsideHours);
  const each = permissionEach(state, rule, purpose);
  const shortens = rule.consent?.shortens !== false;
  // Where each entry needs the tenant's agreement, the notice asks them to
  // confirm; anywhere, a tenant can answer "This works for me" (Taylor, 2026-12-12).
  const permission = { required: Boolean(each), why: each, how: rule.consent?.how || null };
  if (!shortens && short) warnings.push(rule.consent?.how || "The tenant can't agree to less notice here.");
  const lines = [rule.text];
  const byPurpose = purposeRule(rule, purpose);
  if (byPurpose?.rule) lines.push(byPurpose.rule);
  if (purpose === "SHOWING" && rule.showings) lines.push(rule.showings);
  if (purpose === "REPAIR" && rule.repairRequest) lines.push(rule.repairRequest);
  if (purpose === "SERVICE" && rule.periodicServices) lines.push(rule.periodicServices);
  if (Array.isArray(rule.purposes) && rule.purposes.length && !rule.noStatute) lines.push(`The law here allows entry for: ${rule.purposes.join("; ")}.`);
  if (rule.mailAddsDays && (rule.methods || []).includes("MAIL")) lines.push(`A notice sent by mail needs ${rule.mailAddsDays} days${state === "CA" ? " (presumed reasonable)" : ""}.`);
  lines.push(...presenceLines(state, purpose));
  return {
    state,
    tz,
    notice: { words: need.words, hours: need.hours, businessDays: need.businessDays, writing: need.writing, earliest: earliest.toISOString(), earliestWords: localWords(earliest, tz) },
    short,
    tooSoon,
    warnings,
    lines: lines.filter(Boolean),
    permission,
    cite: rule.cite,
  };
}

// Paper methods for entry notices, in words.
const ENTRY_METHODS = {
  IN_HAND: "handed to the tenant",
  LEFT_WITH_ADULT: "left with an adult at the home",
  POSTED: "posted on the main entry door",
  MAIL: "mailed",
  DELIVERED_TO_UNIT: "delivered to the home",
  POSTED_AND_MAILED_OR_HANDED: "posted on the door and mailed or handed over",
  ACTUAL_NOTICE: "actually received by the tenant (in person, a call or a message they get)",
  PAPER: "on paper",
};

// How the visit notice reaches one tenant (docs/notifications.md part 5 design):
// where the entry law names methods, those count; where it wants writing and
// names none, e-mail counts only where the e-mail notice agreement makes it
// delivery for this lease; where oral notice is allowed or the law is silent,
// the e-mail and the portal copy are the notice.
function entryDelivery(lease, tenant) {
  const rule = ENTRY[lease.property?.state] || {};
  const methods = rule.methods || [];
  const agreement = emailDelivery(lease, tenant);
  const base = { tenantId: tenant.id, email: tenant.email || null };
  if (!tenant.email) return { ...base, emailCounts: false, paperNeeded: true, why: "This tenant has no e-mail address on file: give the notice on paper." };
  if (methods.length) {
    const electronic = methods.some((m) => ["EMAIL", "TEXT", "PORTAL"].includes(m));
    if (electronic && agreement.delivers) return { ...base, emailCounts: true, paperNeeded: false, why: `The law here allows electronic notice where the tenant agreed; ${agreement.why}` };
    if (methods.includes("ACTUAL_NOTICE") && methods.length === 1) return { ...base, emailCounts: true, paperNeeded: false, why: "The law here asks that the tenant actually get the notice; the e-mail and the portal copy are the record of it (keep any reply)." };
    return { ...base, emailCounts: false, paperNeeded: true, why: `The law here names how it's given: ${methods.map((m) => ENTRY_METHODS[m] || m).join(", ")}. The e-mail is a copy.` };
  }
  if (rule.writing === true) {
    return agreement.delivers ? { ...base, emailCounts: true, paperNeeded: false, why: `The notice must be written; e-mail delivers it here: ${agreement.why}` } : { ...base, emailCounts: false, paperNeeded: true, why: `The notice must be written, and e-mail isn't delivery for this lease (${agreement.why}) Post it or hand it over too.` };
  }
  return { ...base, emailCounts: true, paperNeeded: false, why: rule.writing === false ? "Written or oral notice is allowed here; the e-mail and the portal copy are the notice." : "The e-mail and the tenant portal copy serve as the notice." };
}

function addressOf(p) {
  return [[p.address1, p.address2].filter(Boolean).join(", "), [p.city, [p.state, p.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ")].filter(Boolean).join(", ");
}
const windowWords = (v) => (v.endTime ? `between ${clock(v.startTime)} and ${clock(v.endTime)}` : `at ${clock(v.startTime)}`);

// The notice of a visit: who, when, why, whether to be home, and what the
// place's law asks the notice to say (CA: date, approximate time, purpose; CO:
// date, time and how long; SD: a way to ask to reschedule).
function visitNoticeText(lease, visit, { today = placeToday(lease.property?.state), tenantNames = [] } = {}) {
  const p = lease.property;
  const entity = p.entity || {};
  const landlord = entity.legalName || "Landlord";
  const contact = [entity.contactEmail, entity.contactPhone].filter(Boolean).join(", ");
  // The window is when they'll arrive (Taylor, 2026-12-12; "stay as long as the visit takes" dropped 2026-12-14).
  const arrive = visit.endTime ? `between ${clock(visit.startTime)} and ${clock(visit.endTime)}` : `at ${clock(visit.startTime)}`;
  const paragraphs = [`${visit.who || landlord} will arrive to enter ${addressOf(p)} on ${longDay(visit.date)}, ${arrive}.`];
  paragraphs.push(sentence(`Purpose: ${PURPOSES[visit.purpose] || "a visit"}${visit.details ? ` (${visit.details})` : ""}`));
  paragraphs.push(visit.tenantShouldBeHome ? sentence(`Please be home for this visit${visit.homeReason ? `: ${visit.homeReason}` : ""}`) : "Your presence is not required for this visit.");
  if (consentNeeded(p.state, visit.purpose)) {
    paragraphs.push(`Please confirm that this time works for you: answer "This works for me" in your tenant portal${contact ? ` or tell ${landlord} at ${contact}` : ""}. If it doesn't work, ask to reschedule.`);
  } else {
    paragraphs.push(`If this time doesn't work for you, ask to reschedule in your tenant portal${contact ? ` or contact ${landlord} at ${contact}` : ""}.`);
  }
  return {
    title: "Notice of Intent to Enter",
    dateLine: `Date notice was sent: ${longDay(today).replace(/^\w+, /, "")}`,
    to: `To: ${tenantNames.join(", ") || "Tenant"}, ${addressOf(p)}`,
    leaseLine: `This notice is given under the lease for ${addressOf(p)} that began on ${longDay(lease.startDate).replace(/^\w+, /, "")}.`,
    paragraphs,
    lines: [],
    signoff: [`${landlord}${contact ? `, ${contact}` : ""}`],
  };
}

// After an emergency entry: what the law asks for, read from the place's entry
// rule (OR: actual notice within 24 hours when the tenant was away; MN: a note
// left inside after entering without notice while the tenant was out; PR: the
// cautious course, telling the tenant). Required where the statute says so.
const AFTER_REQUIRED = new Set(["OR", "MN"]);
function afterNoticeRule(state) {
  const after = ENTRY[state]?.emergency?.after;
  if (after) return { required: AFTER_REQUIRED.has(state), text: after, leaveInside: state === "MN" };
  return { required: false, text: null, leaveInside: false };
}

function afterNoticeText(lease, visit, { today = placeToday(lease.property?.state), tenantNames = [] } = {}) {
  const p = lease.property;
  const entity = p.entity || {};
  const landlord = entity.legalName || "Landlord";
  const contact = [entity.contactEmail, entity.contactPhone].filter(Boolean).join(", ");
  // Taylor's wording (2026-12-14).
  const paragraphs = [sentence(`This is to notify you that ${visit.outcomeWho || landlord} entered ${addressOf(p)} on ${longDay(visit.date)}${visit.startTime ? ` at ${clock(visit.startTime)}` : ""} to address an emergency: ${visit.emergencyWhat || "an emergency"}`)];
  if (visit.endTime) paragraphs.push(sentence(`They left at ${clock(visit.endTime)}`));
  if (visit.outcomeNote) paragraphs.push(sentence(`What was done: ${visit.outcomeNote}`));
  paragraphs.push("No action is needed from you; this notice is for your records.");
  paragraphs.push(`If you have questions, contact ${landlord}${contact ? ` at ${contact}` : ""}.`);
  return {
    title: "Notice of Entry",
    dateLine: `Date notice was sent: ${longDay(today).replace(/^\w+, /, "")}`,
    to: `To: ${tenantNames.join(", ") || "Tenant"}, ${addressOf(p)}`,
    leaseLine: `This notice is given under the lease for ${addressOf(p)} that began on ${longDay(lease.startDate).replace(/^\w+, /, "")}.`,
    paragraphs,
    lines: [],
    signoff: [`${landlord}${contact ? `, ${contact}` : ""}`],
  };
}

// A visit's remedy line when the tenant refused (most places: the tenant may not
// unreasonably refuse; the remedy is the court or the lease, never forcing entry).
function refusalLine(state) {
  const rule = ENTRY[state] || {};
  const line = [...(rule.limits || []), rule.text || ""].find((x) => /refus|withhold/i.test(x));
  // "Don't force entry" dropped: the outcome is recorded after the fact (Taylor, 2026-12-14).
  return [line].filter(Boolean);
}

module.exports = { consentNeeded, placeToday, PURPOSES, STATUSES, OUTCOMES, outcomeLabel, TENANT_OUTCOMES, TZ, TIME_RE, ENTRY_METHODS, zoned, clock, localWords, federalHolidays, leasePromise, noticeNeeded, earliestStart, visitGuide, entryDelivery, visitNoticeText, afterNoticeRule, afterNoticeText, refusalLine, windowWords };
