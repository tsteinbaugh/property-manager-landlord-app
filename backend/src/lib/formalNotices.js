// Formal notices (Notifications part 4, Taylor, 2026-12-12; docs/notifications.md,
// "Formal notices"): the app drafts the notice from the lease and the place's
// rules, the landlord reviews it and clicks Send. Nothing is sent on its own.
// Each tenant's delivery follows the place's rules (noticeDeliveryRules.js) and
// the e-mail agreement (emailNotices.js): where e-mail delivers the notice it is
// the notice; elsewhere it's a courtesy copy and the landlord delivers it on
// paper, recording how and when. What was sent is kept, frozen (SentNotice).
//
// The kinds built first:
//   BALANCE        a statement of what's owed, itemized from Rent Tracker; never
//                  a demand to pay or move out (those start an eviction and
//                  belong to the Legal Tracker);
//   RENT_INCREASE  the new rent and the day it starts, checked against the
//                  lease's rent schedule, a fixed term and the notice period;
//   NONRENEWAL     a fixed-term lease won't be renewed, checked against the
//                  place's notice deadline (renewal.js).
// Everything warns; nothing blocks (the landlord decides).

const prisma = require("./prisma");
const RULES = require("./noticeDeliveryRules");
const { emailDelivery } = require("./emailNotices");
const { buildRentTracker, RENT_TRACKER_INCLUDE } = require("./rentTracker");
const { loadRentTrackerIncomes } = require("./rentTrackerIncomes");
const { chargesForLeases } = require("./tenantCharges");
const { owedLines } = require("./tenantReminders");
const { rentOn } = require("./rentSchedule");
const { living } = require("./leaseParties");
const { INCREASE_NOTICE } = require("./reminders");
const PERIODIC = require("./landlordPeriodicRules");
const { earliestEnd, aligned, periodWords, alignOf } = require("./periodicEnd");
const { tenancyStartFor, autoRenewalClauseOf } = require("./leaseChain");
const { REMINDERS, autoRenewalDeadlines, withRenewals, renewsMonthly } = require("./renewal");

const DAY = 86400000;
const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : new Date(d).toISOString()).slice(0, 10));
const addDays = (day, n) => ymd(new Date(new Date(`${ymd(day)}T00:00:00Z`).getTime() + n * DAY));
const daysBetween = (a, b) => Math.round((new Date(`${ymd(b)}T00:00:00Z`) - new Date(`${ymd(a)}T00:00:00Z`)) / DAY);
const longDay = (day) => new Date(`${ymd(day)}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const fullName = (t) => [t?.firstName, t?.lastName].filter(Boolean).join(" ");
const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;

const KINDS = {
  BALANCE: { label: "Statement of what's owed", title: "Statement of Amounts Owed" },
  RENT_INCREASE: { label: "Rent increase notice", title: "Notice of Rent Increase" },
  NONRENEWAL: { label: "Notice the lease won't be renewed", title: "Notice of Nonrenewal" },
  MTM_END: { label: "Notice ending a month-to-month tenancy", title: "Notice of Termination of Month-to-Month Tenancy" },
  RENEWAL_REMINDER: { label: "Automatic renewal reminder", title: "Reminder: Your Lease Renews Automatically" },
};
// Sent from their own cards through the same path (2026-12-12).
const OTHER_KINDS = {
  DEPOSIT_STATEMENT: { label: "Deposit statement", title: "Security Deposit Statement" },
  NOTICE_ANSWER: { label: "Answer to a notice to move out", title: "Answer to Your Notice to Move Out" },
  // Visits (part 5, lib/visits.js): before a visit, and after an emergency entry.
  VISIT_NOTICE: { label: "Notice of a visit", title: "Notice of Intent to Enter" },
  VISIT_AFTER: { label: "Notice of an emergency entry", title: "Notice of Entry" },
  // A copy of a lease violation notice, e-mailed after it was delivered on paper (Legal Tracker, 2026-12-17).
  LEASE_VIOLATION_COPY: { label: "Copy of a lease violation notice", title: "Lease Violation Notice" },
  // Colorado's written question before an eviction (Legal Tracker phase 2, lib/mediation.js, 2026-12-18).
  BENEFITS_QUESTION: { label: "Question about benefits (mediation)", title: "Question About Benefits (Mediation Before an Eviction)" },
};
const kindLabel = (k) => (KINDS[k] || OTHER_KINDS[k])?.label || k;

// The paper methods, in words.
const METHOD_LABELS = {
  IN_HAND: "handed to the tenant",
  FIRST_CLASS: "first-class mail",
  CERTIFIED: "certified mail",
  POSTING: "posted on the door",
  POSTING_AND_MAIL: "posted on the door and mailed",
  LEFT_WITH_ADULT: "left with an adult at the home",
  LEFT_AT_HOME: "left at the tenant's home",
};
const PAPER_METHODS = ["HAND", "FIRST_CLASS", "CERTIFIED", "POSTED", "OTHER"];

const include = {
  property: { include: { entity: true } },
  leaseTenants: { include: { tenant: true } },
  leaseClauses: { select: { sourceTemplateId: true, standsInFor: true, title: true, frozenText: true, bodyText: true, order: true } },
  moveOut: { select: { id: true } },
  renewals: { where: { deleted: false }, select: { id: true, stage: true } },
  addenda: { select: { id: true, kind: true, stage: true, signedAt: true } },
  emailNoticeAnswers: { orderBy: { at: "asc" } },
};

const tenantsOf = (lease) => living(lease.leaseTenants).filter((lt) => lt.role !== "GUARANTOR" && lt.tenant && !lt.tenant.deleted);
// Month to month now: by its type or status, or a fixed term that has ended with
// the tenants still there (no move-out, no signed renewal).
const monthToMonth = (lease, today = ymd(new Date())) =>
  lease.leaseType === "MONTH_TO_MONTH" || lease.status === "MONTH_TO_MONTH" || (Boolean(lease.endDate) && ymd(lease.endDate) < today && !lease.moveOut && !(lease.renewals || []).some((r) => r.stage === "SIGNED"));
const fixedTerm = (lease) => Boolean(lease.endDate) && lease.leaseType !== "MONTH_TO_MONTH" && lease.status !== "MONTH_TO_MONTH";

// The kinds offered on this lease: a place whose rules don't have the notice
// (Wyoming's rent increase, D.C.'s nonrenewal) doesn't offer it; a nonrenewal
// only on a fixed-term lease (ending a month-to-month tenancy is its own notice).
// The day a nonrenewal names: the current term's end.
const nonrenewalEnd = (lease) => (withRenewals(lease)?.endDate ? ymd(withRenewals(lease).endDate) : null);

function kindsFor(lease) {
  const rules = RULES[lease.property?.state];
  if (!rules || lease.stage !== "SIGNED") return [];
  const mtm = monthToMonth(lease);
  return Object.keys(KINDS).filter((k) => {
    if (k === "MTM_END") return mtm && Boolean(PERIODIC[lease.property.state]);
    // The reminder the lease's automatic renewal clause promises, during a term.
    if (k === "RENEWAL_REMINDER") return Boolean(renewalInfo(lease)) && !mtm;
    return rules.notices[k]?.email !== "NOT_APPLICABLE" && (k !== "NONRENEWAL" || (fixedTerm(lease) && !mtm));
  });
}

// The automatic renewal reminder (Notifications, 2026-12-12): the lease's
// renewal clause promises it (renewal.js REMINDERS) in a window before the
// tenant's deadline, the term's end or the renewal. Null when the lease has no
// such clause or the current term has ended.
function renewalInfo(lease, today = ymd(new Date())) {
  const clauseId = autoRenewalClauseOf(lease);
  if (!clauseId || !REMINDERS[clauseId]) return null;
  const cur = withRenewals(lease);
  if (!cur.endDate || ymd(cur.endDate) < today) return null;
  const deadlines = autoRenewalDeadlines({ clauseId, lease: cur, today: new Date(`${today}T12:00:00Z`) });
  const reminders = deadlines.filter((d) => d.key.startsWith("leaseReminder"));
  if (!reminders.length) return null;
  return { clauseId, cur, termEnds: ymd(cur.endDate), renewalStart: addDays(ymd(cur.endDate), 1), tenantDeadline: deadlines.find((d) => d.key === "leaseTenantNotice")?.by || null, reminders };
}
// The renewal reminders already sent for the current term.
async function renewalRemindersSent(leaseId, termEnds) {
  const sent = await prisma.sentNotice.findMany({ where: { leaseId, kind: "RENEWAL_REMINDER" }, orderBy: { sentAt: "asc" } });
  return sent.filter((n) => n.fields?.termEnds === termEnds);
}
// How the reminder is delivered: where the clause names paper (served in
// person or by mail), on paper with the e-mail a copy; where it names e-mail,
// the e-mail; elsewhere as the lease's e-mail notice agreement says.
const RENEWAL_PAPER = {
  "automatic-renewal-nd": { methods: ["IN_HAND", "FIRST_CLASS"], text: "The lease's renewal section has this reminder delivered personally or by first-class mail." },
  "auto-renewal-ny": { methods: ["IN_HAND", "CERTIFIED"], text: "The lease's renewal section has this reminder served personally or by registered or certified mail." },
  "automatic-renewal-mn": { methods: ["IN_HAND", "CERTIFIED"], text: "The lease's renewal section has this reminder served personally or by certified mail." },
  "auto-renewal-wi": { methods: null, text: "The lease's renewal section has this reminder given in a way Wis. Stat. § 704.21 allows (first-class mail alone doesn't count)." },
};
const RENEWAL_EMAIL = {
  "automatic-renewal-co": "The lease's renewal section lets this reminder go by e-mail.",
  "automatic-renewal-nc": "The lease's renewal section lets this reminder go by e-mail.",
  "auto-renewal-vt": "The lease's renewal section lets this reminder be electronic.",
  "automatic-renewal-ma": "The lease has the tenant choose mail or e-mail for this reminder; if they chose mail, mail it too.",
};
function renewalDelivery(clauseId, lease, tenant) {
  if (RENEWAL_PAPER[clauseId]) return { delivers: false, why: `${RENEWAL_PAPER[clauseId].text} The e-mail is a copy.` };
  if (RENEWAL_EMAIL[clauseId]) return tenant.email ? { delivers: true, why: RENEWAL_EMAIL[clauseId] } : { delivers: false, why: "This tenant has no e-mail address on file." };
  return emailDelivery(lease, tenant, null);
}

// What's owed today, itemized, from Rent Tracker and unpaid charges.
async function owedNow(leaseId, today) {
  const full = await prisma.lease.findUnique({ where: { id: leaseId }, include: RENT_TRACKER_INCLUDE });
  const [incomes, waivers] = await Promise.all([loadRentTrackerIncomes(leaseId), prisma.lateFeeWaiver.findMany({ where: { leaseId } })]);
  const rows = buildRentTracker({ lease: full, incomes, waivers, today: new Date(`${today}T12:00:00Z`) }).filter((r) => ymd(r.dueDate) <= today && r.rentBalance + r.feeBalance > 0);
  const charges = (await chargesForLeases([leaseId])).filter((c) => c.unpaid > 0);
  if (!rows.length && !charges.length) return { lines: [], total: 0 };
  return owedLines({ rows, incomes, charges, lease: full });
}

// The notice period for a rent increase: computed where the lease's rent clause
// promises one (reminders.js INCREASE_NOTICE), else the place's guidance only.
function increasePeriod(state, lease, newRent, on) {
  const rule = INCREASE_NOTICE[String(state).toLowerCase()];
  if (!rule) return null;
  const prior = Number(rentOn(lease, addDays(on, -1)) ?? lease.monthlyRent);
  const yearBefore = rentOn(lease, addDays(on, -365));
  return { days: rule.days(newRent, prior, yearBefore == null ? null : Number(yearBefore)), rule: rule.rule };
}

// Normalize the landlord's answers for a kind: { fields } or { error }.
function normalizeFields(kind, body = {}, lease) {
  if (kind === "BALANCE") return { fields: {} };
  if (kind === "RENT_INCREASE") {
    const newRent = Number(body.newRent);
    if (!Number.isFinite(newRent) || newRent <= 0) return { error: "Enter the new monthly rent." };
    if (!DATE_RE.test(String(body.effectiveOn || ""))) return { error: "Enter the day the new rent starts." };
    return { fields: { newRent: Math.round(newRent * 100) / 100, effectiveOn: body.effectiveOn } };
  }
  if (kind === "NONRENEWAL") {
    // The lease's own end, never asked (Taylor, 2026-12-14): the current term's end,
    // counting renewal periods the lease already renewed for.
    const endsOn = nonrenewalEnd(lease);
    if (!endsOn) return { error: "This lease has no end date." };
    return { fields: { endsOn } };
  }
  if (kind === "RENEWAL_REMINDER") return { fields: {} };
  if (kind === "MTM_END") {
    if (!DATE_RE.test(String(body.endsOn || ""))) return { error: "Enter the day the tenancy ends." };
    const reason = typeof body.reason === "string" ? body.reason.trim().slice(0, 2000) : "";
    return { fields: { endsOn: body.endsOn, ...(reason ? { reason } : {}) } };
  }
  return { error: `kind must be one of: ${Object.keys(KINDS).join(", ")}` };
}

// The month-to-month rule's earliest end for this lease, given today.
async function periodicGuide(lease, today = ymd(new Date())) {
  let rule = PERIODIC[lease.property?.state]?.monthly;
  if (!rule) return null;
  // A fixed term that went month to month, where the law has its own rule for it (ND).
  if (rule.converted && lease.endDate && lease.leaseType !== "MONTH_TO_MONTH") rule = { ...rule, ...rule.converted, text: `${rule.text} ${rule.converted.text}` };
  const tenancyStart = ymd(await tenancyStartFor(lease));
  const e = rule.noNotice ? null : earliestEnd(rule, { given: today, rentDueDay: lease.rentDueDay || 1, tenancyStart });
  return { rule, tenancyStart, earliest: e?.earliest || null, period: e?.period || null };
}

// The draft: { title, paragraphs, lines, warnings, deliveries } for a lease and
// answers. `ending` is the lease's renewal guide from leaseEnding.js (or null).
async function draftNotice({ kind, lease, fields, today = ymd(new Date()), ending = null }) {
  const state = lease.property?.state;
  const rules = RULES[state];
  const entity = lease.property?.entity || {};
  const tenants = tenantsOf(lease);
  const names = tenants.map((lt) => fullName(lt.tenant));
  const address = [[lease.property.address1, lease.property.address2].filter(Boolean).join(", "), [lease.property.city, [lease.property.state, lease.property.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ")].filter(Boolean).join(", ");
  const landlord = entity.legalName || "Landlord";
  const to = `To: ${names.join(", ") || "Tenant"}, ${address}`;
  const leaseLine = `This notice is given under the lease for ${address} that ${ymd(lease.startDate) > today ? "begins" : "began"} on ${longDay(lease.startDate)}.`;
  const warnings = [];
  const paragraphs = [];
  let lines = [];
  // Sent today, too late for the date picked (Taylor, 2026-12-14; the visit notice's
  // too-soon flag turned around): { text, field?, date? }, with the earliest date when
  // picking a later one fixes it.
  let tooLate = null;

  if (kind === "BALANCE") {
    const owed = await owedNow(lease.id, today);
    lines = owed.lines;
    if (!owed.total) warnings.push("Rent Tracker shows nothing owed on this lease today.");
    paragraphs.push(`As of ${longDay(today)}, Landlord's records show the following owed under the lease:`);
    paragraphs.push("This is a statement of the account for your information. It is not a notice to move out. If you think something in it is wrong, please contact Landlord.");
  } else if (kind === "RENT_INCREASE") {
    const { newRent, effectiveOn } = fields;
    const current = Number(rentOn(lease, addDays(effectiveOn, -1)) ?? lease.monthlyRent);
    paragraphs.push(`Your monthly rent will change from ${money(current)} to ${money(newRent)}, starting with the rent due on or after ${longDay(effectiveOn)}.`);
    paragraphs.push("All other terms of the lease stay the same.");
    const scheduled = rentOn(lease, effectiveOn);
    if (scheduled != null && Number(scheduled) === newRent && Number(scheduled) !== current) paragraphs.splice(1, 0, "This is the change the lease's rent schedule provides for.");
    else if (fixedTerm(lease) && ymd(effectiveOn) <= ymd(lease.endDate)) warnings.push(`The new rent starts before this fixed-term lease ends (${longDay(lease.endDate)}), and the lease's rent schedule doesn't call for it. During the term, the rent changes only as the lease provides.`);
    if (newRent <= current) warnings.push(`The new rent isn't higher than the current rent (${money(current)}).`);
    const period = increasePeriod(state, lease, newRent, effectiveOn);
    const days = daysBetween(today, effectiveOn);
    if (period && days < period.days) {
      const date = addDays(today, period.days);
      tooLate = { field: "effectiveOn", date, text: `Sent today, this is too late for ${longDay(effectiveOn)}: the lease promises ${period.rule}, and this gives ${days} day${days === 1 ? "" : "s"}. The earliest start is ${longDay(date)}; allow time for delivery too.` };
    }
    if (rules?.notices.RENT_INCREASE?.text) warnings.push(rules.notices.RENT_INCREASE.text);
  } else if (kind === "NONRENEWAL") {
    const { endsOn } = fields;
    paragraphs.push(`Landlord will not renew the lease. The lease ends on ${longDay(endsOn)}, as its term provides.`);
    paragraphs.push(`Please move out and return all keys and access devices by the end of that day. Landlord will handle the security deposit as the lease and the law provide after you move out, and asks that you give Landlord your forwarding address in writing.`);
    for (const d of ending?.deadlines || []) {
      if (d.key === "nonrenewal" && ymd(today) > d.by) tooLate = { text: `Too late: the last day for this notice was ${longDay(d.by)} (${d.days} days before the lease ends). ${d.text || ""}`.trim() };
    }
    if (ending?.justCause) warnings.push("This place limits not renewing a lease to the reasons its law lists; check one applies before sending.");
    if (rules?.notices.NONRENEWAL?.text) warnings.push(rules.notices.NONRENEWAL.text);
  }

  if (kind === "MTM_END") {
    const { endsOn, reason } = fields;
    const g = await periodicGuide(lease, today);
    const rule = g?.rule;
    if (rule?.form === "CT_47A_23") {
      // The statute's notice to quit, filled in (C.G.S. § 47a-23(b)); its reason
      // for a tenancy ended by the notice is "lapse of time" (§ 47a-23(a)(1)(A)).
      paragraphs.push(`I (or we) hereby give you notice that you are to quit possession or occupancy of the dwelling unit now occupied by you at ${address}, on or before ${longDay(endsOn)} for the following reason: ${reason || "lapse of time"}.`);
    } else if (rule?.form === "RI_34_18_56") {
      // The statute's Notice of Termination of Tenancy (R.I.G.L. § 34-18-56(c)).
      paragraphs.push(`You are hereby directed to vacate and remove your property and personal possessions from the premises located at ${address} and deliver control of the premises to the landlord/owner on the first day after the end of your current rental period, namely ${longDay(addDays(endsOn, 1))}.`);
      paragraphs.push("This notice is given for the purpose of terminating your tenancy. You must continue to pay rent as it becomes due until the date indicated above. If you fail to pay that rent, a nonpayment eviction action may be instituted against you. If you fail to vacate the premises by the date specified, an eviction may be instituted against you without further notice. If you believe you have a defense to this termination, you will be able to raise that defense at the court hearing.");
      if (reason) paragraphs.push(`The reason: ${reason}`);
    } else {
      paragraphs.push(`Landlord is ending your month-to-month tenancy. Your tenancy ends on ${longDay(endsOn)}.`);
      if (rule?.dateNamed === "DAY_AFTER_PERIOD_END") paragraphs.push(`You must hand over possession on ${longDay(addDays(endsOn, 1))}, the first day after the end of your current rental period.`);
      if (reason) paragraphs.push(`The reason: ${reason}`);
    }
    for (const t of rule?.printText || []) paragraphs.push(t);
    paragraphs.push("Please move out and return all keys and access devices by the end of that day. Rent is due as usual until then. Landlord will handle the security deposit as the lease and the law provide after you move out, and asks that you give Landlord your forwarding address in writing.");
    if (!rule) warnings.push("The app has no rule for ending a month-to-month tenancy here yet.");
    else {
      if (rule.noNotice) warnings.push("Here a landlord can't end a month-to-month tenancy by notice alone (the rule is below).");
      if (rule.justCause) warnings.push(`A reason the law lists is needed ${rule.justCause.scope ? `(${rule.justCause.scope})` : ""}: ${rule.justCause.text}${reason ? "" : " Add the reason above."}`.replace(" ()", ""));
      if (g.earliest && endsOn < g.earliest) tooLate = { field: "endsOn", date: g.earliest, text: `Sent today, this is too late for ${longDay(endsOn)}. The earliest lawful end is ${longDay(g.earliest)} (${periodWords(g.period)} of notice${["RENT_DUE", "PERIOD_END"].includes(alignOf(rule)) ? ", ending at the end of a rental period" : alignOf(rule) === "MONTH_END" ? ", ending at a month's end" : ""}); allow time for delivery too.` };
      else if (!aligned(rule, endsOn, lease.rentDueDay || 1)) warnings.push(alignOf(rule) === "MONTH_END" ? "The law here has the tenancy end at the end of a calendar month." : "The law here has the tenancy end at the end of a rental period: the day before rent is due.");
      for (const c of rule.content || []) warnings.push(`The notice must include: ${c} Add it under "Additional notes" if it isn't in the text.`);
      for (const l of rule.longer || []) warnings.push(`A longer notice applies in some cases: ${l}`);
      warnings.push(`${rule.text} (${rule.cite})`);
    }
  }

  let extraFields = null;
  let renewal = null;
  if (kind === "RENEWAL_REMINDER") {
    renewal = renewalInfo(lease, today);
    if (!renewal) warnings.push("This lease has no automatic renewal reminder to send now.");
    else {
      const { clauseId, cur, termEnds, renewalStart, tenantDeadline, reminders } = renewal;
      const sent = await renewalRemindersSent(lease.id, termEnds);
      const r = reminders[Math.min(sent.length, reminders.length - 1)];
      extraFields = { termEnds, reminderKey: r.key };
      if (sent.length >= reminders.length) warnings.push(`The reminder${reminders.length > 1 ? "s" : ""} for this term ${reminders.length > 1 ? "were" : "was"} already sent (${sent.map((n) => longDay(ymd(n.sentAt))).join(", ")}).`);
      if (reminders.length > 1) warnings.push(`This is the ${r.label.toLowerCase()} (${reminders.indexOf(r) + 1} of ${reminders.length}).`);
      if (r.from && today < r.from) warnings.push(`Too early: the lease's window for this reminder opens ${longDay(r.from)}. ${r.text}`);
      else if (today > r.by) tooLate = { text: `Too late: the lease's window for this reminder closed ${longDay(r.by)}. ${r.text}${RENEWAL_PAPER[clauseId] ? " Sent late, the reminder may not count, and the lease may not renew automatically." : ""}` };
      const f = cur.facts || {};
      const monthly = renewsMonthly(clauseId, f);
      const term = f.renewalTerm ? `for a further term of ${f.renewalTerm}` : f.renewalTermMonths ? `for a further term of ${f.renewalTermMonths} months` : "for a further term, as the lease provides";
      const by = tenantDeadline ? `by ${longDay(tenantDeadline)}` : `before ${longDay(renewalStart)}`;
      paragraphs.push(`This is a reminder that your lease renews automatically. Unless notice is given ${by}, ${monthly ? `it continues month to month from ${longDay(renewalStart)}` : `it renews on ${longDay(renewalStart)} ${term}`}. The current term ends on ${longDay(termEnds)}.`);
      const rent = Number(rentOn(cur, renewalStart) ?? cur.monthlyRent);
      paragraphs.push(`The rent for the renewal will be ${money(rent)} a month, due on day ${cur.rentDueDay || 1} of each month, unless Landlord has given you written notice of a change as the lease provides. The lease's other terms stay the same.`);
      const ways = [f.renewalCancelAddress ? `written notice to ${f.renewalCancelAddress}` : null, f.renewalCancelMethod || null].filter(Boolean);
      paragraphs.push(`To stop the renewal, give notice ${by}${ways.length ? `: ${ways.join(", or ")}` : ""}, as your lease's renewal section below provides.`);
      const reach = [entity.contactEmail, entity.contactPhone].filter(Boolean).join(", ");
      if (reach) paragraphs.push(`To reach Landlord: ${reach}.`);
      const section = (cur.leaseClauses || []).find((c) => (c.standsInFor || c.sourceTemplateId) === clauseId);
      if (section) paragraphs.push(`Your lease's renewal section ("${section.title}") says:`, section.frozenText || section.bodyText);
      if (clauseId === "automatic-renewal-ma") warnings.push("Massachusetts: the reminder must state the rent and any other charges the tenant will owe if the lease renews. Add the other charges (pet rent, parking, fees) under \"Additional notes\".");
      if (!f.renewalCancelAddress && !f.renewalCancelMethod) warnings.push("The lease's answers don't say where the tenant sends notice; the reminder points to the renewal section.");
    }
  }

  const contact = [entity.contactEmail, entity.contactPhone].filter(Boolean).join(", ");
  // Dated at the top, "Date notice was sent" (Taylor, 2026-12-12); a statute's own form keeps its own date lines.
  let dateLine = `Date notice was sent: ${longDay(today)}`;
  let signoff = [`${landlord}${contact ? `, ${contact}` : ""}`];
  if (kind === "MTM_END") {
    // Served on paper and signed (several places require the signature).
    const form = PERIODIC[state]?.monthly?.form;
    const mailing = [entity.mailingStreet, entity.mailingUnit, entity.mailingCity, [entity.mailingState, entity.mailingZip].filter(Boolean).join(" ")].filter(Boolean).join(", ") || entity.mailingAddress || "";
    signoff = ["Signature: ______________________________", landlord + (mailing ? `, ${mailing}` : "") + (contact ? `, ${contact}` : "")];
    if (form === "CT_47A_23") {
      dateLine = null;
      signoff.push(`Signed on ${longDay(today)} at ______________________ (town)`);
    } else if (form === "RI_34_18_56") {
      dateLine = null;
      if (!mailing) warnings.push("The form has the landlord's address under the signature: add the owner's mailing address on the Owners page.");
      signoff.push("Date of mailing: ______________________", "I certify that I placed in regular U.S. mail, first class postage prepaid, a copy of this Notice, addressed to the tenant, on the _____ day of ____________, 20___.", "Landlord or owner signature: ______________________________");
    }
  }
  const deliveries = tenants.map((lt) => {
    // A notice ending the tenancy goes on paper, served as the law says; the e-mail is a copy.
    const d = kind === "MTM_END" ? { delivers: false, why: "A notice ending the tenancy is delivered on paper, as the law here says; the e-mail is a copy." } : kind === "RENEWAL_REMINDER" && renewal ? renewalDelivery(renewal.clauseId, lease, lt.tenant) : emailDelivery(lease, lt.tenant, kind);
    return { tenantId: lt.tenantId, name: fullName(lt.tenant), email: lt.tenant.email || null, emailCounts: d.delivers, why: d.why };
  });
  const renewalPaper = kind === "RENEWAL_REMINDER" && renewal ? RENEWAL_PAPER[renewal.clauseId] : null;
  const serve = kind === "MTM_END" ? PERIODIC[state]?.monthly?.serve : renewalPaper?.methods ? { methods: renewalPaper.methods, text: renewalPaper.text } : null;
  const paper = serve ? { methods: (serve.methods || []).map((m) => METHOD_LABELS[m] || m), text: serve.text, cite: null } : rules ? { methods: rules.methods.list.map((m) => METHOD_LABELS[m] || m), text: rules.methods.text, cite: rules.methods.cite } : null;
  if (!tenants.length) warnings.push("No tenant is on this lease.");
  // A statute's own form carries its own title.
  const form = kind === "MTM_END" ? PERIODIC[state]?.monthly?.form : null;
  const title = form === "RI_34_18_56" ? "Notice of Termination of Tenancy (R.I.G.L. 34-18-37)" : form === "CT_47A_23" ? "Notice to Quit Possession or Occupancy" : KINDS[kind].title;
  return { kind, title, ...(dateLine ? { dateLine } : {}), to, leaseLine, paragraphs, lines, signoff, warnings, tooLate, deliveries, paper, ...(extraFields ? { fields: extraFields } : {}) };
}

// A notice a later one replaced (Taylor, 2026-12-14): a newer statement replaces the
// last; a rent increase or a notice ending the tenancy is replaced by another of its
// kind sent before its date; a visit's notice by a newer one for the same visit.
// Returns Map(id -> the replacing notice's sentAt). `notices`: { id, kind, leaseId, fields, sentAt }.
const REPLACED_BY_NEWER = ["BALANCE", "DEPOSIT_STATEMENT"];
const REPLACED_BEFORE_DATE = { RENT_INCREASE: "effectiveOn", NONRENEWAL: "endsOn", MTM_END: "endsOn" };
function replacements(notices) {
  const out = new Map();
  for (const n of notices) {
    const later = notices
      .filter((m) => m.id !== n.id && m.leaseId === n.leaseId && m.kind === n.kind && new Date(m.sentAt) > new Date(n.sentAt))
      .filter((m) => {
        if (REPLACED_BY_NEWER.includes(n.kind)) return true;
        const f = REPLACED_BEFORE_DATE[n.kind];
        if (f) return Boolean(n.fields?.[f]) && ymd(m.sentAt) <= n.fields[f];
        if (n.kind === "VISIT_NOTICE") return m.fields?.visitId === n.fields?.visitId;
        return false;
      })
      .sort((a, b) => new Date(a.sentAt) - new Date(b.sentAt));
    if (later.length) out.set(n.id, later[0].sentAt);
  }
  return out;
}

// Send a notice (the one path for every kind): freeze the text, store the PDF,
// e-mail it to each tenant in `deliveries` ([{ tenantId, name, email,
// emailCounts, why, paperNeeded }]), and put it in each tenant's portal.
// Returns the SentNotice.
async function sendNotice({ lease, userId, kind, text, fields = {}, pdfBuffer, deliveries, r2, sendEmail }) {
  const notice = await prisma.sentNotice.create({ data: { leaseId: lease.id, userId, kind, title: text.title, text, fields } });
  const pdfKey = `leases/${lease.id}/notices/${notice.id}.pdf`;
  await r2.putObject(pdfKey, pdfBuffer, "application/pdf");
  await prisma.sentNotice.update({ where: { id: notice.id }, data: { pdfKey } });
  const entity = lease.property?.entity || {};
  const fromName = entity.legalName || null;
  const accesses = await prisma.portalAccess.findMany({ where: { tenantId: { in: deliveries.map((x) => x.tenantId) }, disabledAt: null } });
  for (const t of deliveries) {
    let paperNeeded = t.paperNeeded !== false;
    let deliveryId = null;
    if (t.email) {
      const body = [
        `${fromName || "Your landlord"} sent you: ${text.title}. It's attached as a PDF${accesses.some((a) => a.tenantId === t.tenantId) ? " and is in your tenant portal" : ""}.`,
        !t.emailCounts && paperNeeded ? "This e-mail is a copy. It is also being delivered to you on paper." : "",
        "",
        ...(text.dateLine ? [text.dateLine] : []),
        text.to,
        "",
        ...text.paragraphs.slice(0, 1),
        ...(text.lines || []),
        ...text.paragraphs.slice(1),
      ].filter((x, i, a) => x !== "" || a[i - 1] !== "").join("\n");
      const del = await sendEmail({ userId: null, to: t.email, subject: text.title, text: body, fromName, replyTo: entity.contactEmail || undefined, kind: "FORMAL_NOTICE", tenantId: t.tenantId, leaseId: lease.id, attachments: [{ filename: `${text.title}.pdf`, content: pdfBuffer }] });
      deliveryId = del.id;
      // The e-mail couldn't go out: paper, whatever the law here says about e-mail.
      if (del.status === "FAILED") paperNeeded = true;
    }
    const nd = await prisma.noticeDelivery.create({ data: { sentNoticeId: notice.id, tenantId: t.tenantId, emailTo: t.email || null, emailCounts: Boolean(t.email) && Boolean(t.emailCounts), why: t.why || null, paperNeeded, deliveryId } });
    // In the tenant's portal: the bell, and To do until it's opened (no second e-mail).
    for (const a of accesses.filter((x) => x.tenantId === t.tenantId)) {
      await prisma.notification.create({ data: { userId: a.userId, kind: "NOTICE_RECEIVED", title: `${fromName || "Your landlord"} sent you: ${text.title}.`, link: `/portal/rentals/${a.id}#${kind.startsWith("VISIT_") && fields.visitId ? `visit-${fields.visitId}` : `notice-${nd.id}`}`, leaseId: lease.id, tenantId: t.tenantId, dedupeKey: `notice:${notice.id}:${t.tenantId}` } });
    }
  }
  return notice;
}

module.exports = { nonrenewalEnd, replacements, renewalInfo, renewalRemindersSent, periodicGuide, monthToMonth, OTHER_KINDS, kindLabel, sendNotice, fullName, money, KINDS, METHOD_LABELS, PAPER_METHODS, include, kindsFor, normalizeFields, draftNotice, tenantsOf, ymd, longDay };
