// The landlord's reminders (docs/notifications.md, part 3 built 2026-12-11).
//
// Each reminder is worked out from the records every time, like the rest of
// To do: it shows in Needs attention while it applies and leaves by itself once
// it's handled (Taylor, 2026-12-11: reminders stay until addressed). The daily
// job tells the landlord once about each (notifyReminders), by e-mail at once
// or in the daily summary per its kind. A reminder no record can settle (a
// rent increase notice sent on paper, an annual report filed) has "Mark done"
// (`doneable`), kept as a ReminderDone row.
//
// Items: { key, kind, text, link, at, propertyId, leaseId, tenantIds, urgent,
//   doneable, notify: { kind, title, body, dedupeKey } }
// Dates added for them 2026-12-11 (Taylor): a tenant document's expiration
// (an ID's), the property's insurance renewal, property tax and association dues.
const prisma = require("./prisma");
const { endingLeases } = require("./leaseEnding");
const { buildRentTracker, summarizeRentStatus, RENT_TRACKER_INCLUDE } = require("./rentTracker");
const { loadRentTrackerIncomes } = require("./rentTrackerIncomes");
const { loadSettlementLease, liveSettlementFigures, settlementDeadline, depositReturnStatus } = require("./settlementLoad");
const { rentOn, increaseDates } = require("./rentSchedule");
const { responseView } = require("./inspectionResponses");
const { living } = require("./leaseParties");
const { receiptDuty, RULES: RECEIPT_RULES } = require("./receiptRules");

const DAY = 86400000;
const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : new Date(d).toISOString()).slice(0, 10));
const addDays = (day, n) => ymd(new Date(new Date(`${day}T00:00:00Z`).getTime() + n * DAY));
const longDay = (day) => new Date(`${day}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const placeOf = (p) => p?.name || p?.address1 || "a property";
const fullName = (t) => [t?.firstName, t?.lastName].filter(Boolean).join(" ") || "A tenant";

// Lease ending (Taylor, 2026-12-11): from 60 days before the end, or 14 days
// before the earliest notice deadline if that comes first, until the landlord
// picks Renew, Month to month or Move out.
const LEASE_END_DAYS = 60;
const DEADLINE_LEAD_DAYS = 14;
// A notice deadline is e-mailed at once this many days before it.
const DEADLINE_ALERT_DAYS = 7;
const INSURANCE_DAYS = 60;
const ANNUAL_REPORT_DAYS = 60;
const MAINTENANCE_DAYS = 7;
const DEPOSIT_TONES = ["late", "soon"];
const ID_DAYS = 60;
const PROPERTY_INSURANCE_DAYS = 60;
const PROPERTY_TAX_DAYS = 30;
const DUES_DAYS = 7;
// How far back a missed dues payment still shows (then the next one takes over).
const DUES_BACK_DAYS = 14;
const DUES_MONTHS = { MONTHLY: 1, QUARTERLY: 3, TWICE_A_YEAR: 6, YEARLY: 12 };

// The month n months after a day, kept on its day (the 31st becomes the month's last day).
function addMonths(dayStr, n) {
  const [y, m, d] = dayStr.split("-").map(Number);
  const first = new Date(Date.UTC(y, m - 1 + n, 1));
  const last = new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth() + 1, 0)).getUTCDate();
  return ymd(new Date(Date.UTC(first.getUTCFullYear(), first.getUTCMonth(), Math.min(d, last))));
}

// The dues payment to remind about: the first one on or after DUES_BACK_DAYS
// ago, counted from the date entered by its frequency (none: that date only).
function duesOccurrence(start, frequency, today) {
  const months = DUES_MONTHS[frequency];
  if (!months) return start;
  const from = addDays(today, -DUES_BACK_DAYS);
  let on = start;
  for (let i = 1; on < from && i < 1200; i += 1) on = addMonths(start, months * i);
  return on;
}

// Rent increase notice where the scheduled rent clause promises one (ME, VT,
// MD, OR, CA, DC), each period as its clause states it (clauseTemplates.js,
// rent-escalation-<st>). `days(newRent, priorRent, rentYearBefore)` gives the
// notice days; DC counts to the first rent day more than 60 days after notice.
const INCREASE_NOTICE = {
  me: { days: (n, p, y) => (n >= p * 1.1 || (y && n >= y * 1.1) ? 75 : 45), rule: "45 days' written notice, 75 if it's 10% or more (alone or over 12 months)" },
  vt: { days: () => 60, rule: "60 days' written notice" },
  md: { days: () => 90, rule: "90 days' written notice" },
  or: { days: () => 90, rule: "90 days' written notice" },
  ca: { days: (n, p, y) => (y && n > y * 1.1 ? 90 : 30), rule: "30 days' written notice, 90 if increases total more than 10% in 12 months" },
  // DC's longer period (a lease requiring the tenant more than 30 days' notice to
  // end it: that period plus 30) isn't modeled; the text says so.
  dc: { days: () => 61, rule: "written notice more than 60 days before the rent day it takes effect, or longer if the lease requires the tenant to give more than 30 days' notice to end it" },
};
const INCREASE_LEAD_DAYS = 30;

async function doneKeys(userId) {
  return new Set((await prisma.reminderDone.findMany({ where: { userId }, select: { key: true } })).map((r) => r.key));
}

async function leaseEndingItems(userId, today) {
  const out = [];
  for (const { lease, guide, tenants } of await endingLeases(userId, { today: new Date(`${today}T12:00:00Z`), within: 400 })) {
    if (lease.renewals.length) continue;
    // An automatic renewal reminder already sent for this term is handled.
    const { renewalInfo, renewalRemindersSent } = require("./formalNotices"); // formalNotices reads this file
    const info = lease.stage === "SIGNED" ? renewalInfo(lease, today) : null;
    const sentReminders = info ? (await renewalRemindersSent(lease.id, info.termEnds)).length : 0;
    const handled = new Set(info ? info.reminders.slice(0, sentReminders).map((r) => r.key) : []);
    guide.deadlines = guide.deadlines.filter((d) => !handled.has(d.key));
    const open = guide.deadlines.filter((d) => !d.passed);
    const earliest = open[0]?.by || null;
    const from = [addDays(guide.endsOn, -LEASE_END_DAYS), earliest ? addDays(earliest, -DEADLINE_LEAD_DAYS) : null].filter(Boolean).sort()[0];
    if (from > today) continue;
    const place = placeOf(lease.property);
    const who = tenants.length ? ` (${tenants.join(", ")})` : "";
    const passed = guide.deadlines.filter((d) => d.passed);
    const ended = guide.endsOn < today;
    const parts = [`${place}${who}: the lease ${ended ? "ended" : "ends"} ${longDay(guide.endsOn)}. Renew, go month to month, or plan the move-out.`];
    if (open[0]) parts.push(`Next: ${open[0].label} by ${longDay(open[0].by)}.`);
    if (passed.length) parts.push(`Passed: ${passed.map((d) => `${d.label} (${longDay(d.by)})`).join("; ")}.`);
    const base = { propertyId: lease.property.id, leaseId: lease.id, tenantIds: lease.leaseTenants.map((lt) => lt.tenantId), link: `/leases/${lease.id}#lease-end` };
    out.push({
      ...base,
      key: `lease-ending:${lease.id}:${guide.endsOn}`,
      kind: "LEASE_ENDING",
      at: from,
      text: parts.join(" "),
      send: endingSend(lease, guide, info && sentReminders < info.reminders.length),
      notify: { kind: "LEASE_ENDING", title: `${place}: the lease ${ended ? "ended" : "ends"} ${longDay(guide.endsOn)}. Decide what's next.`, body: open[0] ? `Next: ${open[0].label} by ${longDay(open[0].by)}.` : null, dedupeKey: `lease-ending:${lease.id}:${guide.endsOn}` },
    });
    // Each notice deadline, a week out: e-mailed at once (it's in the item's text already).
    for (const d of open) {
      if (addDays(d.by, -DEADLINE_ALERT_DAYS) > today) continue;
      out.push({
        ...base,
        key: `deadline:${lease.id}:${d.key}:${d.by}`,
        kind: "NOTICE_DEADLINE",
        hidden: true,
        notify: { kind: "NOTICE_DEADLINE", title: `${place}: ${d.label} by ${longDay(d.by)}.`, body: d.text || null, dedupeKey: `deadline:${lease.id}:${d.key}:${d.by}` },
      });
    }
  }
  return out;
}

// "Send the notice" on a reminder (formal notices, part 4): opens the lease
// page's Notices sent card with the notice picked and filled in from the lease.
// Only a notice the card offers for this lease (`kindsFor`); sending stays a
// click there, after the preview.
function sendLink(lease, kind, params, label) {
  const { kindsFor } = require("./formalNotices"); // formalNotices reads this file
  if (!kindsFor(lease).includes(kind)) return null;
  const q = new URLSearchParams({ notice: kind, ...params }).toString();
  return { label, link: `/leases/${lease.id}?${q}#notices-sent` };
}
// A fixed term: the notice it won't be renewed; a lease already gone month to
// month: the notice ending that tenancy.
// A lease renewing itself whose reminder is still to send: the reminder first.
function endingSend(lease, guide, reminderDue) {
  return (reminderDue && sendLink(lease, "RENEWAL_REMINDER", {}, "Send the renewal reminder")) || sendLink(lease, "NONRENEWAL", { endsOn: guide.endsOn }, "Send a notice of nonrenewal") || sendLink(lease, "MTM_END", {}, "Send a notice ending the tenancy");
}

async function rentItems(userId, today) {
  const leases = await prisma.lease.findMany({
    where: { userId, deleted: false, status: { in: ["ACTIVE", "MONTH_TO_MONTH"] }, property: { archived: false } },
    include: { ...RENT_TRACKER_INCLUDE, property: true, leaseTenants: { select: { tenantId: true } }, leaseClauses: { select: { sourceTemplateId: true, standsInFor: true } } },
  });
  const out = [];
  const now = new Date(`${today}T12:00:00Z`);
  for (const lease of leases) {
    const [incomes, waivers] = await Promise.all([loadRentTrackerIncomes(lease.id), prisma.lateFeeWaiver.findMany({ where: { leaseId: lease.id } })]);
    const all = buildRentTracker({ lease, incomes, waivers, today: now });
    const rows = all.filter((r) => r.status !== "UPCOMING");
    const status = summarizeRentStatus(all);
    const place = placeOf(lease.property);
    const base = { propertyId: lease.propertyId, leaseId: lease.id, tenantIds: lease.leaseTenants.map((lt) => lt.tenantId), link: `/finances/${lease.propertyId}` };
    if (["OVERDUE", "PARTIAL", "FEE_DUE"].includes(status)) {
      const rent = rows.reduce((s, r) => s + r.rentBalance, 0);
      const fees = rows.reduce((s, r) => s + r.feeBalance, 0);
      const late = rows.reduce((m, r) => Math.max(m, r.daysLate || 0), 0);
      const oldest = rows.find((r) => r.rentBalance > 0 || r.feeBalance > 0);
      // A late fee is never counted as rent (standing rule): its own figure.
      const owed = [rent > 0 ? `${money(rent)} rent` : null, fees > 0 ? `${money(fees)} in late fees` : null].filter(Boolean).join(" and ");
      const text = rent > 0 ? `${place}: ${owed} unpaid${late ? `, ${late} day${late === 1 ? "" : "s"} late` : ""}.` : `${place}: rent is paid; ${owed} outstanding.`;
      out.push({ ...base, key: `rent:${lease.id}`, kind: "RENT_OVERDUE", at: ymd(oldest?.dueDate) || today, urgent: false, text, notify: { kind: "RENT_OVERDUE", title: text, dedupeKey: `rent-overdue:${lease.id}:${oldest ? ymd(oldest.dueDate) : today}` } });
    }
    // A late fee that started in the last three days: news, once per period.
    for (const r of rows) {
      if (!(r.expectedLateFee > 0) || !(r.feeBalance > 0) || r.isLateFeeWaived) continue;
      const startsOn = addDays(ymd(r.graceDeadline), 1);
      if (startsOn > today || startsOn < addDays(today, -3)) continue;
      out.push({ ...base, key: `late-fee:${lease.id}:${ymd(r.dueDate)}`, kind: "LATE_FEE_APPLIES", hidden: true, notify: { kind: "LATE_FEE_APPLIES", title: `${place}: a ${money(r.expectedLateFee)} late fee applies to the rent due ${longDay(ymd(r.dueDate))}.`, body: "Rent Tracker counts it as owed. Waive it there if you choose not to charge it.", dedupeKey: `late-fee:${lease.id}:${ymd(r.dueDate)}` } });
    }
    // A scheduled rent increase whose notice the lease promises.
    out.push(...increaseNoticeItems(lease, today, base));
  }
  return out;
}

function increaseNoticeItems(lease, today, base) {
  const clause = (lease.leaseClauses || []).map((c) => c.standsInFor || c.sourceTemplateId).find((id) => /^rent-escalation-(me|vt|md|or|ca|dc)$/.test(id || ""));
  if (!clause || lease.stage !== "SIGNED") return [];
  const st = clause.slice(-2);
  const rule = INCREASE_NOTICE[st];
  const out = [];
  for (const on of increaseDates(lease)) {
    if (on <= today) continue;
    const newRent = Number(rentOn(lease, on));
    const prior = Number(rentOn(lease, addDays(on, -1)));
    const yearBefore = rentOn(lease, addDays(on, -365));
    const by = addDays(on, -rule.days(newRent, prior, yearBefore == null ? null : Number(yearBefore)));
    if (addDays(by, -INCREASE_LEAD_DAYS) > today) continue;
    const place = placeOf(lease.property);
    const text = `${place}: give the tenants written notice that the rent goes to ${money(newRent)} on ${longDay(on)}, by ${longDay(by)} (the lease promises ${rule.rule}).${by < today ? " That day has passed: the increase may have to wait." : ""}`;
    out.push({ ...base, link: `/leases/${lease.id}#rent-payment`, key: `rent-increase:${lease.id}:${on}`, kind: "RENT_INCREASE_NOTICE", at: by, doneable: true, text, send: sendLink(lease, "RENT_INCREASE", { newRent: String(newRent), effectiveOn: on }, "Send the notice"), notify: { kind: "RENT_INCREASE_NOTICE", title: `${place}: send the rent increase notice by ${longDay(by)}.`, dedupeKey: `rent-increase:${lease.id}:${on}` } });
  }
  return out;
}

async function depositItems(userId) {
  const leases = await prisma.lease.findMany({
    where: { userId, deleted: false, moveOut: { isNot: null }, OR: [{ settlement: null }, { settlement: { closedAs: null } }], property: { archived: false } },
    select: { id: true, propertyId: true, leaseTenants: { select: { tenantId: true } } },
  });
  const out = [];
  for (const l of leases) {
    const lease = await loadSettlementLease(l.id);
    const status = depositReturnStatus({ deadline: settlementDeadline(lease, await liveSettlementFigures(lease)), settlement: lease.settlement });
    if (!DEPOSIT_TONES.includes(status.tone)) continue;
    const place = placeOf(lease.property);
    const text = `${place}: ${status.text}`;
    out.push({ propertyId: l.propertyId, leaseId: l.id, tenantIds: l.leaseTenants.map((t) => t.tenantId), link: `/leases/${l.id}#settlement`, key: `deposit:${l.id}`, kind: "DEPOSIT_STATEMENT_DUE", at: status.dueOn, urgent: status.tone === "late", text, notify: { kind: "DEPOSIT_STATEMENT_DUE", title: text, dedupeKey: `deposit:${l.id}:${status.tone}:${status.dueOn}` } });
  }
  return out;
}

// The tenant's window to answer an inspection closed with no answer: news.
async function inspectionWindowItems(userId, today) {
  const inspections = await prisma.inspection.findMany({
    where: { lease: { userId, deleted: false }, frozenAt: null, givenForReviewOn: { not: null }, responseSubmittedAt: null },
    include: { items: true, reviews: true, lease: { include: { property: true, leaseTenants: { select: { tenantId: true } } } } },
  });
  const out = [];
  for (const i of inspections) {
    const view = responseView(i, i.lease, i.lease.property?.state);
    if (view.phase !== "response" || view.responder !== "TENANT" || !view.responseDue || ymd(view.responseDue) >= today) continue;
    const what = { MOVE_IN: "move-in inspection", MOVE_OUT: "move-out inspection" }[i.kind] || "inspection";
    out.push({ propertyId: i.lease.propertyId, leaseId: i.leaseId, tenantIds: i.lease.leaseTenants.map((t) => t.tenantId), key: `inspection-window:${i.id}`, kind: "INSPECTION_WINDOW_CLOSED", hidden: true, notify: { kind: "INSPECTION_WINDOW_CLOSED", title: `${placeOf(i.lease.property)}: the tenants didn't answer the ${what} by ${longDay(ymd(view.responseDue))}.`, link: `/leases/${i.leaseId}#inspection-${i.kind === "MOVE_IN" ? "move-in" : "move-out"}`, dedupeKey: `inspection-window:${i.id}` } });
  }
  return out;
}

async function recordItems(userId, today) {
  const out = [];
  const soon = (days) => new Date(`${addDays(today, days)}T23:59:59Z`);
  // Renter's insurance, for tenants on a current lease.
  const tenants = await prisma.tenant.findMany({
    where: { userId, deleted: false, rentersInsuranceExpirationDate: { not: null, lte: soon(INSURANCE_DAYS) }, property: { archived: false }, leaseTenants: { some: { role: { not: "GUARANTOR" }, lease: { deleted: false, status: { in: ["ACTIVE", "MONTH_TO_MONTH"] } } } } },
    include: { leaseTenants: { include: { lease: { select: { id: true, status: true, deleted: true } } } } },
  });
  for (const t of tenants) {
    if (!living(t.leaseTenants).some((lt) => lt.role !== "GUARANTOR" && !lt.lease.deleted && ["ACTIVE", "MONTH_TO_MONTH"].includes(lt.lease.status))) continue;
    const on = ymd(t.rentersInsuranceExpirationDate);
    const text = `${fullName(t)}'s renter's insurance ${on < today ? "ended" : "ends"} ${longDay(on)}: ask for the renewed policy.`;
    out.push({ propertyId: t.propertyId, tenantIds: [t.id], link: `/tenants/${t.id}`, key: `insurance:${t.id}:${on}`, kind: "INSURANCE_EXPIRING", at: on, text, notify: { kind: "INSURANCE_EXPIRING", title: text, dedupeKey: `insurance:${t.id}:${on}` } });
  }
  // A tenant's ID expiring, for tenants on a current lease.
  const ids = await prisma.tenantDocument.findMany({
    where: { category: "ID", expiresOn: { not: null, lte: soon(ID_DAYS) }, tenant: { userId, deleted: false, property: { archived: false } } },
    include: { tenant: { include: { leaseTenants: { include: { lease: { select: { status: true, deleted: true } } } } } } },
  });
  for (const doc of ids) {
    const t = doc.tenant;
    if (!living(t.leaseTenants).some((lt) => lt.role !== "GUARANTOR" && !lt.lease.deleted && ["ACTIVE", "MONTH_TO_MONTH"].includes(lt.lease.status))) continue;
    // A newer ID on file that runs longer settles it.
    const newer = await prisma.tenantDocument.count({ where: { tenantId: t.id, category: "ID", id: { not: doc.id }, OR: [{ expiresOn: null, createdAt: { gt: doc.createdAt } }, { expiresOn: { gt: soon(ID_DAYS) } }] } });
    if (newer) continue;
    const on = ymd(doc.expiresOn);
    const text = `${fullName(t)}'s ID (${doc.fileName}) ${on < today ? "expired" : "expires"} ${longDay(on)}: ask for a current one.`;
    out.push({ propertyId: t.propertyId, tenantIds: [t.id], link: `/tenants/${t.id}#documents`, key: `id:${doc.id}:${on}`, kind: "ID_EXPIRING", at: on, doneable: true, text, notify: { kind: "ID_EXPIRING", title: text, dedupeKey: `id:${doc.id}:${on}` } });
  }
  // The property's own dates: insurance renewal, property tax, association dues.
  const properties = await prisma.property.findMany({
    where: { userId, archived: false, OR: [{ insuranceRenewalDate: { not: null } }, { propertyTaxDueDate: { not: null } }, { hoaDuesDueDate: { not: null } }] },
  });
  for (const p of properties) {
    const place = placeOf(p);
    const base = { propertyId: p.id, link: `/properties/${p.id}`, doneable: true };
    const ins = ymd(p.insuranceRenewalDate);
    if (ins && ins <= addDays(today, PROPERTY_INSURANCE_DAYS)) {
      const text = `${place}: the insurance policy ${ins < today ? "renewed" : "renews"} ${longDay(ins)}. Check the coverage and premium${ins < today ? ", then enter the next renewal date" : ""}.`;
      out.push({ ...base, link: `/properties/${p.id}#legal`, key: `property-insurance:${p.id}:${ins}`, kind: "PROPERTY_INSURANCE_RENEWAL", at: ins, text, notify: { kind: "PROPERTY_INSURANCE_RENEWAL", title: `${place}: the insurance policy renews ${longDay(ins)}.`, dedupeKey: `property-insurance:${p.id}:${ins}` } });
    }
    const tax = ymd(p.propertyTaxDueDate);
    if (tax && tax <= addDays(today, PROPERTY_TAX_DAYS)) {
      const text = `${place}: property tax ${tax < today ? "was" : "is"} due ${longDay(tax)}. Once it's paid, enter the next due date (or mark this done).`;
      out.push({ ...base, link: `/properties/${p.id}#legal`, key: `property-tax:${p.id}:${tax}`, kind: "PROPERTY_TAX_DUE", at: tax, urgent: tax < today, text, notify: { kind: "PROPERTY_TAX_DUE", title: `${place}: property tax is due ${longDay(tax)}.`, dedupeKey: `property-tax:${p.id}:${tax}` } });
    }
    const start = ymd(p.hoaDuesDueDate);
    if (start) {
      const on = duesOccurrence(start, p.hoaDuesFrequency, today);
      if (on <= addDays(today, DUES_DAYS) && on >= addDays(today, -DUES_BACK_DAYS)) {
        const text = `${place}: association dues ${on < today ? "were" : "are"} due ${longDay(on)}.`;
        out.push({ ...base, link: `/properties/${p.id}#association`, key: `dues:${p.id}:${on}`, kind: "ASSOCIATION_DUES_DUE", at: on, text, notify: { kind: "ASSOCIATION_DUES_DUE", title: text, dedupeKey: `dues:${p.id}:${on}` } });
      }
    }
  }
  // The owner's annual report.
  const entities = await prisma.entity.findMany({ where: { userId, annualReportDueDate: { not: null, lte: soon(ANNUAL_REPORT_DAYS) } } });
  for (const e of entities) {
    const on = ymd(e.annualReportDueDate);
    const text = `${e.legalName}'s annual report ${on < today ? "was" : "is"} due ${longDay(on)}. Once it's filed, enter next year's date (or mark this done).`;
    out.push({ link: `/entities/${e.id}`, key: `annual-report:${e.id}:${on}`, kind: "ANNUAL_REPORT_DUE", at: on, doneable: true, text, notify: { kind: "ANNUAL_REPORT_DUE", title: `${e.legalName}'s annual report is due ${longDay(on)}.`, dedupeKey: `annual-report:${e.id}:${on}` } });
  }
  return out;
}

async function maintenanceItems(userId, today) {
  const out = [];
  const schedules = await prisma.maintenanceSchedule.findMany({
    where: { userId, deleted: false, nextDueDate: { not: null, lte: new Date(`${addDays(today, MAINTENANCE_DAYS)}T23:59:59Z`) }, property: { archived: false } },
    include: { property: true },
  });
  for (const s of schedules) {
    const on = ymd(s.nextDueDate);
    const text = `${placeOf(s.property)}: ${s.title} ${on < today ? `was due ${longDay(on)}` : `is due ${longDay(on)}`}.`;
    out.push({ propertyId: s.propertyId, link: `/maintenance?propertyId=${s.propertyId}`, key: `schedule:${s.id}:${on}`, kind: "MAINTENANCE_DUE", at: on, text, notify: { kind: "MAINTENANCE_DUE", title: text, dedupeKey: `schedule:${s.id}:${on}` } });
  }
  // Spare flooring at zero (Taylor's lesson 5: keep 2-3 spare boxes per floor type).
  const floors = await prisma.flooringSpec.findMany({ where: { userId, boxesLeftover: { not: null, lte: 0 }, property: { archived: false } }, include: { property: true } });
  for (const f of floors) {
    const what = [f.type, f.location ? `in the ${f.location}` : null].filter(Boolean).join(" ") || "a floor";
    const text = `${placeOf(f.property)}: no spare flooring left for ${what}. Keep 2 or 3 boxes.`;
    out.push({ propertyId: f.propertyId, link: `/properties/${f.propertyId}/specs`, key: `flooring:${f.id}`, kind: "SPARE_FLOORING_OUT", at: ymd(f.updatedAt || f.createdAt) || today, text, notify: { kind: "SPARE_FLOORING_OUT", title: text, dedupeKey: `flooring:${f.id}` } });
  }
  return out;
}

// Visits (part 5, 2026-12-12; lib/visits.js): a scheduled visit within a week
// whose notice (for its current time) isn't sent, and a past one with no outcome.
const VISIT_NOTICE_DAYS = 7;
async function visitItems(userId, today) {
  const { visitGuide, windowWords } = require("./visits");
  // A lease signed since: its scheduled visits now need notice.
  const { syncVisitLeases } = require("./visitLeases");
  const props = await prisma.visit.findMany({ where: { userId, status: "SCHEDULED", emergency: false }, distinct: ["propertyId"], select: { propertyId: true } });
  for (const p of props) await syncVisitLeases(p.propertyId);
  const visits = await prisma.visit.findMany({
    where: { userId, status: "SCHEDULED", emergency: false, date: { lte: new Date(`${addDays(today, VISIT_NOTICE_DAYS)}T00:00:00Z`) }, property: { archived: false }, OR: [{ leaseId: null }, { lease: { deleted: false } }] },
    include: { property: true, lease: { include: { property: true, leaseClauses: { select: { sourceTemplateId: true, standsInFor: true, frozenText: true, bodyText: true, title: true } } } } },
  });
  if (!visits.length) return [];
  const notices = await prisma.sentNotice.findMany({ where: { leaseId: { in: [...new Set(visits.map((v) => v.leaseId).filter(Boolean))] }, kind: "VISIT_NOTICE" } });
  const out = [];
  for (const v of visits) {
    const day = ymd(v.date);
    const when = `${longDay(day)}, ${windowWords(v)}`;
    // A visit while the property is vacant opens from its repair request (Taylor, 2026-12-12).
    const link = v.leaseId ? `/leases/${v.leaseId}#visits` : v.maintenanceRequestId ? `/maintenance?request=${v.maintenanceRequestId}` : `/properties/${v.propertyId}`;
    const base = { leaseId: v.leaseId, propertyId: v.propertyId, link };
    if (day < today) {
      const text = `${placeOf(v.property)}: record how the visit on ${when} went.`;
      out.push({ ...base, key: `visit-outcome:${v.id}`, kind: "VISIT_OUTCOME_DUE", at: day, text, notify: { kind: "VISIT_OUTCOME_DUE", title: text, dedupeKey: `visit-outcome:${v.id}` } });
      continue;
    }
    if (!v.lease) continue; // vacant then: no notice
    const sent = notices.some((n) => n.fields?.visitId === v.id && n.fields?.date === day && (n.fields?.startTime || null) === v.startTime && (n.fields?.endTime || null) === (v.endTime || null));
    if (sent) continue;
    const g = visitGuide(v.lease, v);
    const text = `${placeOf(v.property)}: send the notice for the visit on ${when}${g.notice ? ` (${g.notice.words})` : ""}.${g.short ? " Sent now, it's too late for the full notice: ask the tenants' permission or move the visit." : ""}`;
    out.push({ ...base, key: `visit-notice:${v.id}:${day}:${v.startTime}`, kind: "VISIT_NOTICE_DUE", at: day, urgent: g.short, text, notify: { kind: "VISIT_NOTICE_DUE", title: text, dedupeKey: `visit-notice:${v.id}:${day}:${v.startTime}` } });
  }
  return out;
}

// A receipt the place's law requires unasked (Notifications part 6, 2026-12-15),
// until one is made, or "Mark done" for one given another way. Where the law
// calls for a signature an e-mailed receipt isn't enough. Only payments recorded
// since receipts were built, and not old ones entered to catch up the books.
const RECEIPTS_SINCE = new Date("2026-12-15T00:00:00Z");
const RECEIPT_BACK_DAYS = 60;
function receiptBy(paidOn, w) {
  if (!w || w.now) return null;
  if (!w.business) return addDays(paidOn, w.days);
  let day = paidOn;
  for (let left = w.days; left > 0; ) {
    day = addDays(day, 1);
    if (![0, 6].includes(new Date(`${day}T00:00:00Z`).getUTCDay())) left -= 1;
  }
  return day;
}
async function receiptItems(userId, today) {
  // Loaded here: receipts.js reaches back to this file through formalNotices.js.
  const { kindOf, owesOtherCharges, CATEGORY, DEPOSIT, depositPayment } = require("./receipts");
  const where = { userId, createdAt: { gte: RECEIPTS_SINCE }, property: { archived: false, state: { in: Object.keys(RECEIPT_RULES) } } };
  const include = { property: true, lease: { select: { deleted: true, leaseTenants: { select: { tenantId: true } } } }, paymentReceipts: { where: { voidedAt: null }, orderBy: { number: "desc" } } };
  const [incomes, deposits] = await Promise.all([
    prisma.income.findMany({ where: { ...where, deleted: false, leaseId: { not: null }, amount: { gt: 0 } }, include }),
    // Not by createdAt: money can be added to an older deposit.
    prisma.deposit.findMany({
      where: { userId, property: where.property, OR: [{ createdAt: where.createdAt }, { additions: { some: { createdAt: where.createdAt, voidedAt: null } } }] },
      include: { ...include, additions: { where: { voidedAt: null }, include: { addendum: { select: { number: true } } } } },
    }),
  ]);
  // A deposit, and each amount added to it, are separate payments.
  const held = deposits.flatMap((d) => [
    { deposit: depositPayment(d), key: `deposit:${d.id}`, receipts: d.paymentReceipts.filter((r) => !r.depositAdditionId) },
    ...d.additions.map((a) => ({ deposit: depositPayment(d, a), key: `addition:${a.id}`, receipts: d.paymentReceipts.filter((r) => r.depositAdditionId === a.id) })),
  ]);
  const requests = await prisma.portalChange.findMany({ where: { kind: "RECEIPT", tenant: { userId } }, select: { changes: true, createdAt: true } });
  const out = [];
  for (const p of [...incomes.map((income) => ({ income, key: `income:${income.id}`, receipts: income.paymentReceipts })), ...held]) {
    const row = p.income || p.deposit;
    const paidOn = ymd(p.income ? row.date : row.dateReceived);
    if (row.createdAt < RECEIPTS_SINCE || !(Number(p.income ? row.amount : row.amountHeld) > 0)) continue;
    if (row.lease.deleted || paidOn > today || paidOn < addDays(ymd(row.createdAt), -RECEIPT_BACK_DAYS)) continue;
    const amount = p.income ? row.amount : row.amountHeld;
    const duty = receiptDuty(row.property.state, { method: row.paidBy, kind: kindOf(p), amount, county: row.property.facts?.county });
    const checkBalance = !duty.required && row.paidBy === "PERSONAL_CHECK" && RECEIPT_RULES[row.property.state].personalCheckBalance;
    // New York: a tenant's written request covers rent paid by personal check from then on.
    const standing = !duty.required && duty.onRequest && RECEIPT_RULES[row.property.state].standingRequest && requests.some((c) => c.changes?.leaseId === row.leaseId && ymd(c.createdAt) <= paidOn);
    const live = p.receipts;
    const signed = live.some((r) => r.how === "PRINT" || r.signedAt);
    if (live.length && (!duty.signed || signed)) continue;
    if (!duty.required && !standing && !(checkBalance && (await owesOtherCharges(row.leaseId, today)))) continue;
    const what = `${money(amount)} ${(p.income ? CATEGORY[row.category] || "payment" : DEPOSIT[row.type]).toLowerCase()}${CATEGORY[row.category] || p.deposit ? " payment" : ""} of ${longDay(paidOn)}`;
    const by = receiptBy(paidOn, duty.within?.otherwise || duty.within);
    const when = duty.within?.inPerson ? `right away if it was paid in person, otherwise by ${longDay(by)}` : by ? `by ${longDay(by)}` : "now";
    const text = `${placeOf(row.property)}: ${
      live.length
        ? `Receipt No. ${live[0].number} was e-mailed, but the ${what} needs a signed one. Print it, sign it and hand it over.`
        : `give a ${duty.signed ? "signed " : ""}receipt for the ${what}, ${when}.`
    }`;
    const key = `receipt:${p.key}`;
    out.push({
      propertyId: row.propertyId, leaseId: row.leaseId, tenantIds: row.lease.leaseTenants.map((t) => t.tenantId),
      link: p.income ? `/finances/${row.propertyId}?receipt=${row.id}` : `/leases/${row.leaseId}#deposits-held`,
      key, kind: "RECEIPT_DUE", at: by || paidOn, urgent: !!by && by < today, doneable: true, text,
      notify: { kind: "RECEIPT_DUE", title: text, dedupeKey: key },
    });
  }
  return out;
}

// Massachusetts: interest on last month's rent, with a statement, at the end of
// each year of the tenancy; after 30 days the tenant may take it from the rent
// (G.L. c. 186, § 15B(2)(a), read 2026-12-17).
async function lastMonthInterestItems(userId, today) {
  const held = await prisma.deposit.findMany({
    where: { userId, type: "LAST_MONTH", status: "HELD", amountHeld: { gt: 0 }, appliesToPeriod: null, property: { archived: false, state: "MA" }, lease: { deleted: false, moveOut: { is: null } } },
    include: { property: true, lease: { select: { startDate: true, renewsLeaseId: true, leaseTenants: { select: { tenantId: true } } } } },
  });
  const out = [];
  for (const d of held) {
    if (!d.lease.startDate) continue;
    // The tenancy's own years: from the first lease of a chain of renewals.
    let { startDate, renewsLeaseId } = d.lease;
    while (renewsLeaseId) {
      const prior = await prisma.lease.findUnique({ where: { id: renewsLeaseId }, select: { startDate: true, renewsLeaseId: true } });
      startDate = prior?.startDate || startDate;
      renewsLeaseId = prior?.renewsLeaseId || null;
    }
    const start = ymd(startDate);
    const years = Number(today.slice(0, 4)) - Number(start.slice(0, 4)) - (today.slice(5) < start.slice(5) ? 1 : 0);
    if (years < 1) continue;
    const yearEnd = `${Number(start.slice(0, 4)) + years}${start.slice(4)}`.replace(/^(\d{4})-02-29$/, "$1-03-01");
    if (ymd(d.dateReceived) >= yearEnd || ymd(d.createdAt) > addDays(yearEnd, 30)) continue;
    const by = addDays(yearEnd, 30);
    const key = `last-month-interest:${d.id}:${yearEnd}`;
    const text = `${placeOf(d.property)}: send the tenant the yearly statement on the last month's rent you hold, and the interest on it (or let them take it off the next rent), by ${longDay(by)}.`;
    out.push({
      propertyId: d.propertyId, leaseId: d.leaseId, tenantIds: d.lease.leaseTenants.map((t) => t.tenantId), link: `/leases/${d.leaseId}#deposits-held`,
      key, kind: "LAST_MONTH_INTEREST_DUE", at: by, urgent: by < today, doneable: true, text,
      notify: { kind: "LAST_MONTH_INTEREST_DUE", title: text, dedupeKey: key },
    });
  }
  return out;
}

// Everything for a landlord today, hidden ones included (they only notify).
async function allReminders(userId, today = ymd(new Date())) {
  const done = await doneKeys(userId);
  const groups = await Promise.all([leaseEndingItems(userId, today), rentItems(userId, today), depositItems(userId), inspectionWindowItems(userId, today), recordItems(userId, today), maintenanceItems(userId, today), visitItems(userId, today), lastMonthInterestItems(userId, today), receiptItems(userId, today), require("./legalNotices").legalReminders(userId, today)]);
  return groups.flat().filter((it) => !done.has(it.key));
}

// The To do part, for a page's scope.
async function reminderTodo(userId, scope = {}, today) {
  return (await allReminders(userId, today))
    .filter((it) => !it.hidden)
    .filter((it) => (scope.propertyId ? it.propertyId === scope.propertyId : true))
    .filter((it) => (scope.leaseId ? it.leaseId === scope.leaseId : true))
    .filter((it) => (scope.tenantId ? (it.tenantIds || []).includes(scope.tenantId) : true))
    .map(({ notify, tenantIds, hidden, ...it }) => it);
}

// The daily job: each reminder told once (its dedupeKey), for every landlord.
async function notifyReminders(today = ymd(new Date())) {
  const { notify } = require("./notifications");
  const users = await prisma.user.findMany({ where: { role: { not: "tenant" } }, select: { id: true } });
  let sent = 0;
  for (const u of users) {
    for (const it of await allReminders(u.id, today)) {
      if (!it.notify) continue;
      const before = await prisma.notification.findUnique({ where: { userId_dedupeKey: { userId: u.id, dedupeKey: it.notify.dedupeKey } } });
      if (before) continue;
      await notify({ userId: u.id, kind: it.notify.kind, title: it.notify.title, body: it.notify.body || null, link: it.notify.link || it.link || null, propertyId: it.propertyId || null, leaseId: it.leaseId || null, tenantId: it.tenantIds?.length === 1 ? it.tenantIds[0] : null, dedupeKey: it.notify.dedupeKey });
      sent += 1;
    }
  }
  // The tenants' reminders (lib/tenantReminders.js), the same way.
  sent += await require("./tenantReminders").notifyTenantReminders(today);
  return { reminders: sent };
}

async function markDone(userId, key) {
  if (typeof key !== "string" || !key || key.length > 300) return { error: "key is required" };
  const doneable = (await allReminders(userId)).some((it) => it.key === key && it.doneable);
  if (!doneable) return { status: 404, error: "Reminder not found" };
  await prisma.reminderDone.upsert({ where: { userId_key: { userId, key } }, create: { userId, key }, update: {} });
  return {};
}

module.exports = { allReminders, reminderTodo, notifyReminders, markDone, duesOccurrence, INCREASE_NOTICE, LEASE_END_DAYS };
