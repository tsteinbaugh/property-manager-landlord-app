// Notifications (docs/notifications.md; part 1 built 2026-12-11).
//
// notify() stores one Notification for a person (their bell) and, by their
// setting for its kind, e-mails it at once or leaves it for the daily summary.
// E-mail goes through mailer.js, which keeps every message in the development
// outbox and sends nothing to the person it's for while in development.
const prisma = require("./prisma");
const { KINDS, TENANT_GROUPS, TIMINGS, PHONE_SETTING, settingKey } = require("./notificationKinds");
const { sendEmail } = require("./mailer");
const { sendPhoneAlert } = require("./phone");

const appUrl = () => process.env.FRONTEND_URL || "http://localhost:5173";

// The person's e-mail timing for a kind: their setting, else the kind's default.
// A tenant's setting is per group and only on or off; on means the kind's default.
async function timingFor(userId, kind) {
  const k = KINDS[kind];
  if (!k) return "OFF";
  const row = await prisma.notificationSetting.findUnique({ where: { userId_kind: { userId, kind: settingKey(kind) } } });
  if (!row) return k.email;
  if (k.audience === "TENANT") return row.email === "OFF" ? "OFF" : k.email;
  return TIMINGS.includes(row.email) ? row.email : k.email;
}

function emailText(n) {
  return [n.title, n.body || null, n.link ? `Open it: ${appUrl()}${n.link}` : null].filter(Boolean).join("\n\n");
}

// { userId, kind, title, body, link, propertyId, leaseId, tenantId, dedupeKey, fromName, replyTo }
// Returns the notification, or the existing one when dedupeKey was already used.
// A failure to e-mail never undoes the notification or the action behind it.
async function notify({ userId, kind, title, body = null, link = null, propertyId = null, leaseId = null, tenantId = null, dedupeKey = null, fromName, replyTo }) {
  if (!KINDS[kind]) throw new Error(`Unknown notification kind ${kind}`);
  if (dedupeKey) {
    const existing = await prisma.notification.findUnique({ where: { userId_dedupeKey: { userId, dedupeKey } } });
    if (existing) return existing;
  }
  let n;
  try {
    n = await prisma.notification.create({ data: { userId, kind, title, body, link, propertyId, leaseId, tenantId, dedupeKey } });
  } catch (e) {
    // Two saves at once with the same dedupeKey: the other one made it.
    if (e.code === "P2002" && dedupeKey) return prisma.notification.findUnique({ where: { userId_dedupeKey: { userId, dedupeKey } } });
    throw e;
  }
  try {
    if ((await timingFor(userId, kind)) === "IMMEDIATE") {
      const user = await prisma.user.findUnique({ where: { id: userId } });
      if (user?.email) {
        await sendEmail({ userId, to: user.email, subject: title, text: emailText(n), fromName, replyTo, notificationIds: [n.id], tenantId, leaseId });
        n = await prisma.notification.update({ where: { id: n.id }, data: { emailedAt: new Date() } });
      }
      // A landlord's phone alert, for what's set to "Right away" (part 2).
      if (KINDS[kind].audience !== "TENANT" && (await phoneAlertsOn(userId))) {
        await sendPhoneAlert({ userId, to: user?.email ? `phone of ${user.email}` : "phone", title, text: n.body || title, link: n.link ? `${appUrl()}${n.link}` : null, notificationIds: [n.id], tenantId, leaseId });
      }
    }
  } catch (e) {
    console.error("notify: e-mail or phone alert failed", e);
  }
  return n;
}

// A landlord's phone alerts: on unless turned off.
async function phoneAlertsOn(userId) {
  const row = await prisma.notificationSetting.findUnique({ where: { userId_kind: { userId, kind: PHONE_SETTING } } });
  return row?.email !== "OFF";
}

// Tell the tenants on a lease who use the portal (never a guarantor, never
// someone whose portal access is off). `tenantIds` limits it to some of them.
// The landlord's name goes on the e-mail ("[Owner] via Steinoak"), with
// replies to the landlord.
async function notifyLeaseTenants(leaseId, opts, options = {}) {
  try {
    return await notifyLeaseTenantsUnsafe(leaseId, opts, options);
  } catch (e) {
    console.error("notifyLeaseTenants failed", e);
    return [];
  }
}
async function notifyLeaseTenantsUnsafe(leaseId, opts, { tenantIds } = {}) {
  const lease = await prisma.lease.findUnique({
    where: { id: leaseId },
    include: {
      property: { include: { entity: true } },
      leaseTenants: { where: { role: { not: "GUARANTOR" } }, include: { tenant: { include: { portalAccess: true } } } },
    },
  });
  if (!lease) return [];
  const landlord = await prisma.user.findUnique({ where: { id: lease.userId } });
  const out = [];
  for (const lt of lease.leaseTenants) {
    if (tenantIds && !tenantIds.includes(lt.tenantId)) continue;
    const access = lt.tenant.portalAccess;
    if (!access || access.disabledAt) continue;
    out.push(
      await notify({
        ...opts,
        userId: access.userId,
        leaseId,
        propertyId: lease.propertyId,
        tenantId: lt.tenantId,
        link: typeof opts.link === "function" ? opts.link(access) : opts.link,
        fromName: lease.property?.entity?.legalName || landlord?.name || undefined,
        replyTo: landlord?.email || undefined,
      }),
    );
  }
  return out;
}

// Tell one tenant, through their own portal account, about something that's
// theirs alone (their repair request, their request to the landlord). Nothing
// when the access is off. Never throws: a failure here must not undo or fail
// what the landlord did.
async function notifyTenantAccess(accessId, opts) {
  try {
    const access = await prisma.portalAccess.findUnique({ where: { id: accessId }, include: { tenant: { include: { property: { include: { entity: true } } } } } });
    if (!access || access.disabledAt) return null;
    const landlord = await prisma.user.findUnique({ where: { id: access.tenant.userId } });
    return await notify({
      ...opts,
      userId: access.userId,
      tenantId: access.tenantId,
      propertyId: access.tenant.propertyId,
      link: typeof opts.link === "function" ? opts.link(access) : opts.link,
      fromName: access.tenant.property?.entity?.legalName || landlord?.name || undefined,
      replyTo: landlord?.email || undefined,
    });
  } catch (e) {
    console.error("notifyTenantAccess failed", e);
    return null;
  }
}

// Tell the landlord about something a tenant did in the portal. `title` may be
// a function of the tenant's name. Never throws: a failure here must not undo
// or fail what the tenant did.
async function notifyLandlordOfTenant(tenantId, opts) {
  try {
    const t = await prisma.tenant.findUnique({ where: { id: tenantId } });
    if (!t) return null;
    const name = [t.firstName, t.lastName].filter(Boolean).join(" ") || "A tenant";
    const pick = (v) => (typeof v === "function" ? v(name, t) : v);
    return await notify({ ...opts, userId: t.userId, tenantId: t.id, propertyId: t.propertyId, title: pick(opts.title), link: pick(opts.link) ?? `/tenants/${t.id}` });
  } catch (e) {
    console.error("notifyLandlordOfTenant failed", e);
    return null;
  }
}

// The bell: the latest notifications and how many are unread.
async function bellFor(userId, { limit = 30 } = {}) {
  const [items, unread] = await Promise.all([
    prisma.notification.findMany({ where: { userId }, orderBy: { createdAt: "desc" }, take: limit }),
    prisma.notification.count({ where: { userId, readAt: null } }),
  ]);
  return { unread, items: items.map(shape) };
}

const shape = (n) => ({ id: n.id, kind: n.kind, title: n.title, body: n.body, link: n.link, read: Boolean(n.readAt), createdAt: n.createdAt });

// Read in the bell: also seen, so it leaves Needs attention's "New".
async function markRead(userId, ids) {
  const now = new Date();
  const where = ids === "all" ? { userId, readAt: null } : { userId, id: { in: ids }, readAt: null };
  await prisma.notification.updateMany({ where, data: { readAt: now } });
  await prisma.notification.updateMany({ where: { ...where, readAt: undefined, seenAt: null }, data: { seenAt: now } });
}

// Shown in Needs attention's "New": it won't show there again.
async function markSeen(userId, ids) {
  if (!ids.length) return;
  await prisma.notification.updateMany({ where: { userId, id: { in: ids }, seenAt: null }, data: { seenAt: new Date() } });
}

// Needs attention's "New": news this person hasn't seen yet, for a page's
// scope ({ propertyId } / { leaseId } / { tenantId } / { leaseIds }), or all of it.
async function newsFor(userId, scope = {}) {
  const newsKinds = Object.keys(KINDS).filter((k) => !KINDS[k].action);
  const where = { userId, seenAt: null, readAt: null, kind: { in: newsKinds } };
  if (scope.propertyId) where.propertyId = scope.propertyId;
  if (scope.leaseId) where.leaseId = scope.leaseId;
  // A tenant's rental page: theirs by tenant record, or by lease when one was sent without it.
  if (scope.tenantId && scope.leaseIds) where.OR = [{ tenantId: scope.tenantId }, { tenantId: null, leaseId: { in: scope.leaseIds } }];
  else if (scope.tenantId) where.tenantId = scope.tenantId;
  else if (scope.leaseIds) where.leaseId = { in: scope.leaseIds };
  const rows = await prisma.notification.findMany({ where, orderBy: { createdAt: "desc" }, take: 50 });
  return rows.map(shape);
}

// The settings screen: a landlord's kinds with their timing, or a tenant's groups on or off.
async function settingsFor(userId, audience) {
  const rows = await prisma.notificationSetting.findMany({ where: { userId } });
  const saved = Object.fromEntries(rows.map((r) => [r.kind, r.email]));
  if (audience === "TENANT") {
    return Object.entries(TENANT_GROUPS).map(([kind, g]) => ({ kind, label: g.label, on: saved[kind] !== "OFF" }));
  }
  const { landlordSettingKinds } = require("./notificationKinds");
  return [
    ...landlordSettingKinds().map((k) => ({ ...k, email: saved[k.kind] || k.default })),
    { kind: PHONE_SETTING, label: "Also alert my phone for anything set to Right away", on: saved[PHONE_SETTING] !== "OFF" },
  ];
}

// { kind, email } for a landlord kind (IMMEDIATE, SUMMARY, OFF), or { kind, on } for a tenant group.
async function saveSetting(userId, audience, body = {}) {
  const kind = body.kind;
  let email;
  if (audience === "TENANT") {
    if (!TENANT_GROUPS[kind]) return { error: "Unknown setting" };
    if (typeof body.on !== "boolean") return { error: "on must be true or false" };
    email = body.on ? "ON" : "OFF";
  } else if (kind === PHONE_SETTING) {
    if (typeof body.on !== "boolean") return { error: "on must be true or false" };
    email = body.on ? "ON" : "OFF";
  } else {
    const { landlordSettingKinds } = require("./notificationKinds");
    if (!landlordSettingKinds().some((k) => k.kind === kind)) return { error: "Unknown setting" };
    if (!TIMINGS.includes(body.email)) return { error: "email must be IMMEDIATE, SUMMARY or OFF" };
    email = body.email;
  }
  await prisma.notificationSetting.upsert({ where: { userId_kind: { userId, kind } }, create: { userId, kind, email }, update: { email } });
  return { settings: await settingsFor(userId, audience) };
}

// The daily summary (one e-mail a day, only if there's something in it): each
// person's notifications from the last two days that weren't e-mailed and
// whose kind is set to the summary. Later parts add reminders to the same job.
const SUMMARY_WINDOW_MS = 2 * 86400000;
async function sendDailySummaries(now = new Date()) {
  const since = new Date(now.getTime() - SUMMARY_WINDOW_MS);
  const pending = await prisma.notification.findMany({
    where: { emailedAt: null, createdAt: { gte: since, lte: now } },
    orderBy: { createdAt: "asc" },
  });
  const byUser = new Map();
  for (const n of pending) {
    if (!byUser.has(n.userId)) byUser.set(n.userId, []);
    byUser.get(n.userId).push(n);
  }
  let sent = 0;
  for (const [userId, list] of byUser) {
    const items = [];
    for (const n of list) if ((await timingFor(userId, n.kind)) === "SUMMARY") items.push(n);
    if (!items.length) continue;
    const user = await prisma.user.findUnique({ where: { id: userId } });
    if (!user?.email) continue;
    const lines = items.map((n) => [`- ${n.title}`, n.body ? `  ${n.body}` : null, n.link ? `  ${appUrl()}${n.link}` : null].filter(Boolean).join("\n"));
    const subject = `Your daily summary: ${items.length} new item${items.length === 1 ? "" : "s"}`;
    await sendEmail({ userId, to: user.email, subject, text: `${subject}\n\n${lines.join("\n\n")}`, notificationIds: items.map((n) => n.id), summary: true });
    await prisma.notification.updateMany({ where: { id: { in: items.map((n) => n.id) } }, data: { emailedAt: now } });
    sent += 1;
  }
  return { summaries: sent };
}

// The daily job, once a day at or after SUMMARY_HOUR (server time): a
// DailyJobRun row per day makes a restart or a second check a no-op.
const SUMMARY_HOUR = Number(process.env.NOTIFY_SUMMARY_HOUR || 7);
const dayKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
async function runDailyJob(now = new Date(), { force = false } = {}) {
  if (!force && now.getHours() < SUMMARY_HOUR) return null;
  const day = dayKey(now);
  try {
    await prisma.dailyJobRun.create({ data: { day: force ? `${day} ${now.toISOString()}` : day } });
  } catch (e) {
    if (e.code === "P2002") return null;
    throw e;
  }
  // Reminders first (part 3), so today's are in today's summary.
  const reminders = await require("./reminders").notifyReminders(now.toISOString().slice(0, 10));
  const result = { ...reminders, ...(await sendDailySummaries(now)) };
  await prisma.dailyJobRun.updateMany({ where: { day: force ? `${day} ${now.toISOString()}` : day }, data: { finishedAt: new Date(), result } });
  return result;
}

// Locally a timer in the backend (docs/notifications.md); at deploy a scheduled job.
function startDailyTimer() {
  const tick = () => {
    runDailyJob().catch((e) => console.error("daily job failed", e));
    // What happened to recent e-mails (bounces), every tick (part 2).
    require("./deliveryStatus").checkDeliveries().catch((e) => console.error("delivery check failed", e));
  };
  tick();
  return setInterval(tick, 15 * 60 * 1000);
}

module.exports = { notify, notifyLeaseTenants, notifyTenantAccess, notifyLandlordOfTenant, timingFor, phoneAlertsOn, bellFor, markRead, markSeen, newsFor, settingsFor, saveSetting, sendDailySummaries, runDailyJob, startDailyTimer, emailText };
