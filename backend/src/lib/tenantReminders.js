// The tenant's reminders (docs/notifications.md, part 3, built 2026-12-11).
//
// Worked out from the records, like the landlord's (lib/reminders.js): each
// shows under To do on the rental page while it applies and leaves by itself
// (a rent reminder once the rent is paid), and the daily job tells the tenant
// once. Only through the tenant's own PortalAccess, only for a lease the
// tenant can see, never as a guarantor.
//
// Items: { key, kind, leaseId, text, link, hidden, notify: { kind, title, body, dedupeKey } }
const prisma = require("./prisma");
const { buildRentTracker, RENT_TRACKER_INCLUDE } = require("./rentTracker");
const { loadRentTrackerIncomes } = require("./rentTrackerIncomes");
const { chargesForLeases } = require("./tenantCharges");
const { tenantLeases, isCurrent } = require("./portalView");
const { responseView } = require("./inspectionResponses");
const { dueOn: basicsDueOn } = require("./moveInBasics");

const DAY = 86400000;
const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : new Date(d).toISOString()).slice(0, 10));
const addDays = (day, n) => ymd(new Date(new Date(`${day}T00:00:00Z`).getTime() + n * DAY));
const longDay = (day) => new Date(`${String(day).slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const monthOf = (day) => new Date(`${String(day).slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const round = (n) => Math.round(n * 100) / 100;

// Rent: 3 days before the due day (Taylor, 2026-12-11), until it's paid.
const RENT_DAYS = 3;
// Move-in: the utilities, from a week before the start day through it.
const MOVE_IN_DAYS = 7;
// An inspection or form due within 2 days: told once (it's under To do already).
const FORM_DUE_DAYS = 2;
// Move-out: the checklist two weeks before the move-out day (the design).
const MOVE_OUT_DAYS = 14;
// Renter's insurance ending (the landlord is reminded at 60 days).
const INSURANCE_DAYS = 30;

const UTILITY_PROVIDERS = {
  electric: ["Electric", "electricityProvider", "electricityContact"],
  gas: ["Gas", "gasProvider", "gasContact"],
  water: ["Water", "waterProvider", "waterContact"],
  sewer: ["Sewer", "sewerProvider", "sewerContact"],
  trash: ["Trash", "trashProvider", "trashContact"],
};

// What's owed, itemized (docs/notifications.md, "What's owed, itemized"):
// each charge, then the payments received on them, the total, and when the
// next late fee starts. A late fee is always its own line, never rent.
function owedLines({ rows, incomes, charges, lease }) {
  const lines = [];
  const periods = new Set(rows.map((r) => r.period));
  for (const r of rows) {
    const rent = round(r.expectedRent + r.expectedPetRent);
    lines.push(`Rent for ${monthOf(r.period)}${r.expectedPetRent ? " (pet rent included)" : ""}, due ${longDay(r.dueDate)}: ${money(rent)}`);
    if (r.expectedLateFee > 0) lines.push(`Late fee on ${monthOf(r.period)}'s rent, added ${longDay(addDays(ymd(r.graceDeadline), 1))}: ${money(r.expectedLateFee)}`);
  }
  for (const c of charges) lines.push(`${c.title} (charged ${longDay(c.chargedOn)}): ${money(c.amount)}`);
  const paid = incomes.filter((i) => periods.has(new Date(i.appliesToPeriod).toISOString()));
  const byDay = new Map();
  for (const i of paid) byDay.set(ymd(i.date), round((byDay.get(ymd(i.date)) || 0) + Number(i.amount)));
  for (const [on, amt] of [...byDay].sort()) lines.push(`Paid ${longDay(on)}: -${money(amt)}`);
  for (const c of charges) if (c.paid > 0) lines.push(`Paid on ${c.title}: -${money(c.paid)}`);
  const total = round(rows.reduce((s, r) => s + r.rentBalance + r.feeBalance, 0) + charges.reduce((s, c) => s + c.unpaid, 0));
  lines.push(`Total due: ${money(total)}`);
  // The next late fee, from the lease's late fee answer.
  const fee = Number(lease.lateFeeAmount || 0);
  const next = rows.find((r) => r.rentBalance > 0 && !r.isLateFeeWaived && !(r.expectedLateFee > 0) && ymd(r.graceDeadline) >= ymd(new Date()));
  if (lease.lateFeeCharged !== false && fee > 0 && next) lines.push(`If ${monthOf(next.period)}'s rent isn't paid by ${longDay(next.graceDeadline)}, a ${money(fee)} late fee is added.`);
  return { lines, total };
}

async function rentItem(access, lease, today) {
  if (lease.rentRemindersOff || access.tenant.rentRemindersOff) return null;
  const full = await prisma.lease.findUnique({ where: { id: lease.id }, include: RENT_TRACKER_INCLUDE });
  const [incomes, waivers] = await Promise.all([loadRentTrackerIncomes(lease.id), prisma.lateFeeWaiver.findMany({ where: { leaseId: lease.id } })]);
  const rows = buildRentTracker({ lease: full, incomes, waivers, today: new Date(`${today}T12:00:00Z`) }).filter(
    (r) => ymd(r.dueDate) <= addDays(today, RENT_DAYS) && r.rentBalance + r.feeBalance > 0,
  );
  if (!rows.length) return null;
  const charges = (await chargesForLeases([lease.id])).filter((c) => c.unpaid > 0);
  const { lines, total } = owedLines({ rows, incomes, charges, lease: full });
  const oldest = ymd(rows[0].dueDate);
  const late = oldest < today;
  const text = late ? `${money(total)} is past due (rent was due ${longDay(oldest)}).` : `Rent is due ${longDay(oldest)}: ${money(total)} in all.`;
  return {
    key: `rent-due:${lease.id}`,
    kind: "RENT_DUE",
    leaseId: lease.id,
    text,
    details: lines,
    link: `/portal/rentals/${access.id}#rent`,
    notify: { kind: "RENT_DUE", title: late ? `Your rent is past due: ${money(total)}.` : `Rent reminder: ${money(total)} due ${longDay(oldest)}.`, body: lines.join("\n"), dedupeKey: `rent-due:${lease.id}:${oldest}` },
  };
}

async function moveInItem(access, lease, property, today) {
  const start = ymd(lease.startDate);
  if (!start || start < today || addDays(start, -MOVE_IN_DAYS) > today) return null;
  const utilities = property.facts?.utilities || {};
  const yours = Object.entries(UTILITY_PROVIDERS)
    .filter(([kind]) => utilities[kind]?.whoPays === "TENANT_DIRECT")
    .map(([, [label, provider, contact]]) => [label, [property[provider], property[contact]].filter(Boolean).join(", ")].filter(Boolean).join(": "));
  if (!yours.length) return null;
  const text = `Before you move in on ${longDay(start)}, put these utilities in your name: ${yours.join("; ")}.`;
  return { key: `move-in-utilities:${lease.id}`, kind: "MOVE_IN_UTILITIES", leaseId: lease.id, text, link: `/portal/rentals/${access.id}`, notify: { kind: "MOVE_IN_UTILITIES", title: `Moving in ${longDay(start)}: set up your utilities.`, body: text, dedupeKey: `move-in-utilities:${lease.id}` } };
}

// An inspection review or form due within 2 days: told once; To do lists it already.
async function formDueItems(access, lease, property, today) {
  const out = [];
  const inspections = await prisma.inspection.findMany({ where: { leaseId: lease.id, frozenAt: null, givenForReviewOn: { not: null }, responseSubmittedAt: null }, include: { items: true, reviews: true } });
  for (const i of inspections) {
    const view = responseView(i, lease, property.state);
    const due = ymd(view.responseDue);
    if (view.phase !== "response" || view.responder !== "TENANT" || !due || due < today || addDays(due, -FORM_DUE_DAYS) > today) continue;
    const what = { MOVE_IN: "move-in inspection", MOVE_OUT: "move-out inspection" }[i.kind] || "inspection";
    out.push({ key: `inspection-due:${i.id}`, kind: "FORM_DUE_SOON", leaseId: lease.id, hidden: true, notify: { kind: "FORM_DUE_SOON", title: `Your review of the ${what} is due ${longDay(due)}.`, link: `/portal/rentals/${access.id}/inspections`, dedupeKey: `inspection-due:${i.id}` } });
  }
  const basics = await prisma.moveInBasicsForm.findMany({ where: { leaseId: lease.id, givenOn: { not: null }, returnedOn: null } });
  for (const b of basics) {
    const due = ymd(basicsDueOn(b.givenOn, property.state));
    if (!due || due < today || addDays(due, -FORM_DUE_DAYS) > today) continue;
    out.push({ key: `basics-due:${b.id}`, kind: "FORM_DUE_SOON", leaseId: lease.id, hidden: true, notify: { kind: "FORM_DUE_SOON", title: `The move-in basics form is due ${longDay(due)}.`, link: `/portal/rentals/${access.id}/inspections`, dedupeKey: `basics-due:${b.id}` } });
  }
  return out;
}

// Two weeks before the move-out day: the Move-out card's day, or the tenant's own planned date.
async function moveOutItem(access, lease, today) {
  const mo = await prisma.leaseMoveOut.findUnique({ where: { leaseId: lease.id } });
  let on = ymd(mo?.movedOutOn) || ymd(mo?.tenancyEndsOn);
  if (!on) {
    const plan = await prisma.portalChange.findFirst({ where: { tenantId: access.tenantId, kind: "MOVE_OUT_PLAN" }, orderBy: { createdAt: "desc" } });
    on = plan?.changes?.plannedOn || null;
  }
  if (!on || on < today || addDays(on, -MOVE_OUT_DAYS) > today) return null;
  const t = access.tenant;
  const steps = [
    !t.forwardingAddress && "Give your landlord your new address (My details).",
    "Schedule the final reading or shut-off for the utilities in your name, as of your move-out day.",
    "Take out all your belongings and trash, and clean the home.",
    "Return every key, garage opener and access card, and note the day you return them.",
    "Ask your landlord when the move-out inspection is.",
    "Take photos and videos of each room as you leave.",
  ].filter(Boolean);
  return {
    key: `move-out:${lease.id}:${on}`,
    kind: "MOVE_OUT_CHECKLIST",
    leaseId: lease.id,
    text: `Moving out ${longDay(on)}: ${steps.join(" ")}`,
    link: `/portal/rentals/${access.id}#moving-out`,
    notify: { kind: "MOVE_OUT_CHECKLIST", title: `Moving out ${longDay(on)}: your checklist.`, body: steps.map((s) => `- ${s}`).join("\n"), dedupeKey: `move-out:${lease.id}:${on}` },
  };
}

function insuranceItem(access, today) {
  const on = ymd(access.tenant.rentersInsuranceExpirationDate);
  if (!on || on > addDays(today, INSURANCE_DAYS)) return null;
  const text = `Your renter's insurance ${on < today ? "ended" : "ends"} ${longDay(on)}. Once it's renewed, update it in My details.`;
  return { key: `insurance:${access.tenantId}:${on}`, kind: "TENANT_INSURANCE_ENDING", text, link: `/portal/rentals/${access.id}/details`, notify: { kind: "TENANT_INSURANCE_ENDING", title: text, dedupeKey: `insurance:${access.tenantId}:${on}` } };
}

// A visit tomorrow (part 5, 2026-12-12): told once, the day before, with whether to be home.
async function visitTomorrowItems(access, leaseIds, today) {
  if (!leaseIds.length) return [];
  const { windowWords, PURPOSES } = require("./visits");
  const day = addDays(today, 1);
  const visits = await prisma.visit.findMany({ where: { leaseId: { in: leaseIds }, status: "SCHEDULED", emergency: false, date: new Date(`${day}T00:00:00Z`) } });
  return visits.map((v) => {
    const text = `A visit is tomorrow, ${longDay(day)}, ${windowWords(v)}: ${PURPOSES[v.purpose]}${v.details ? ` (${v.details})` : ""}.${v.tenantShouldBeHome ? ` Please be home${v.homeReason ? `: ${v.homeReason}` : ""}.` : ""}`;
    return { key: `visit-tomorrow:${v.id}`, kind: "VISIT_TOMORROW", leaseId: v.leaseId, hidden: true, text, link: `/portal/rentals/${access.id}#visits`, notify: { kind: "VISIT_TOMORROW", title: text, dedupeKey: `visit-tomorrow:${v.id}:${day}` } };
  });
}

// Everything for one tenant's PortalAccess today, hidden ones included.
async function tenantReminders(access, today = ymd(new Date())) {
  if (!access || access.disabledAt) return [];
  if (!access.tenant) access = { ...access, tenant: await prisma.tenant.findUnique({ where: { id: access.tenantId } }) };
  const property = await prisma.property.findUnique({ where: { id: access.tenant.propertyId } });
  if (!property || property.archived) return [];
  const leases = (await tenantLeases(access.tenantId)).filter((l) => l.stage === "SIGNED" || l.documentKey);
  const now = new Date(`${today}T12:00:00Z`);
  const out = [];
  let current = false;
  for (const l of leases) {
    if (isCurrent(l, now)) {
      current = true;
      out.push(await rentItem(access, l, today));
      out.push(await moveOutItem(access, l, today));
      out.push(...(await formDueItems(access, l, property, today)));
    } else if (["ACTIVE", "MONTH_TO_MONTH"].includes(l.status) && !l.leftOn && ymd(l.startDate) >= today) {
      out.push(await moveInItem(access, l, property, today));
      out.push(...(await formDueItems(access, l, property, today)));
    }
  }
  if (current) out.push(insuranceItem(access, today));
  out.push(...(await visitTomorrowItems(access, leases.map((l) => l.id), today)));
  return out.filter(Boolean);
}

// The rental page's To do part.
async function tenantReminderTodo(access, today) {
  return (await tenantReminders(access, today)).filter((it) => !it.hidden).map(({ notify, hidden, ...it }) => it);
}

// The daily job: each told once, to every tenant with portal access.
async function notifyTenantReminders(today = ymd(new Date())) {
  const { notifyTenantAccess } = require("./notifications");
  const accesses = await prisma.portalAccess.findMany({ where: { disabledAt: null }, include: { tenant: true } });
  let sent = 0;
  for (const a of accesses) {
    if (a.tenant.deleted) continue;
    for (const it of await tenantReminders(a, today)) {
      const before = await prisma.notification.findUnique({ where: { userId_dedupeKey: { userId: a.userId, dedupeKey: it.notify.dedupeKey } } });
      if (before) continue;
      await notifyTenantAccess(a.id, { kind: it.notify.kind, title: it.notify.title, body: it.notify.body || null, link: it.notify.link || it.link, leaseId: it.leaseId || null, dedupeKey: it.notify.dedupeKey });
      sent += 1;
    }
  }
  return sent;
}

module.exports = { tenantReminders, tenantReminderTodo, notifyTenantReminders, owedLines, RENT_DAYS };
