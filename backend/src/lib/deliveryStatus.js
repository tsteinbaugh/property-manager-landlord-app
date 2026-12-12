// What happened to the e-mails sent (docs/notifications.md, part 2 built 2026-12-11).
//
// Resend reports delivery events by calling the app, which a local app can't
// receive, so until the app is deployed the backend asks Resend about each
// recent e-mail instead (every 15 minutes, with the daily timer). A final event
// (delivered, bounced, complained) is kept on the Delivery row. An e-mail to a
// tenant that bounced tells the landlord, who delivers it on paper.
//
// In development the e-mail actually sent is the copy to NOTIFY_DEV_EMAIL, so
// the event is that copy's; the mechanism is what's being built.
const prisma = require("./prisma");

const FINAL = ["delivered", "bounced", "complained"];
const WINDOW_MS = 3 * 86400000;
const PER_RUN = 40;
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// The provider's answer for one e-mail; injectable for tests.
async function resendEvent(providerId) {
  const res = await fetch(`https://api.resend.com/emails/${encodeURIComponent(providerId)}`, { headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}` } });
  if (!res.ok) throw new Error(`Resend answered ${res.status}`);
  const body = await res.json();
  return body.last_event || null;
}

// The tenant an e-mail was for: the invite's tenant, or the tenant whose portal account it went to.
async function tenantOf(delivery) {
  if (delivery.tenantId) return prisma.tenant.findUnique({ where: { id: delivery.tenantId } });
  if (!delivery.userId) return null;
  const access = await prisma.portalAccess.findFirst({ where: { userId: delivery.userId }, include: { tenant: true } });
  return access?.tenant || null;
}

async function checkDeliveries(now = new Date(), { lookup = resendEvent, pause = 600 } = {}) {
  if (lookup === resendEvent && (!process.env.RESEND_API_KEY || process.env.VITEST)) return { checked: 0 };
  const rows = await prisma.delivery.findMany({
    where: {
      channel: "EMAIL",
      status: "SENT",
      providerId: { not: null },
      createdAt: { gte: new Date(now.getTime() - WINDOW_MS) },
      OR: [{ lastEvent: null }, { lastEvent: { notIn: FINAL } }],
    },
    orderBy: { checkedAt: { sort: "asc", nulls: "first" } },
    take: PER_RUN,
  });
  let checked = 0;
  let bounced = 0;
  for (const d of rows) {
    let event;
    try {
      event = await lookup(d.providerId);
    } catch (e) {
      console.error("checkDeliveries: lookup failed", d.id, e.message);
      await prisma.delivery.update({ where: { id: d.id }, data: { checkedAt: now } });
      continue;
    }
    checked += 1;
    const changed = event && event !== d.lastEvent;
    await prisma.delivery.update({ where: { id: d.id }, data: { checkedAt: now, ...(changed ? { lastEvent: event, eventAt: now } : {}) } });
    if (event === "bounced" || event === "complained") {
      bounced += 1;
      const notice = changed ? await noticeBounced(d, now) : null;
      await tellLandlord(d, event, notice);
    }
    if (pause) await sleep(pause);
  }
  return { checked, bounced };
}

// A formal notice's e-mail that bounced (formal notices, part 4): even where
// e-mail was the delivery, it didn't arrive, so the notice now needs paper
// (`paperNeeded`), and the log and the landlord say so. A deposit statement
// e-mailed from the Settlement card also marks its delivery row as come back.
async function noticeBounced(delivery, now) {
  try {
    const nd = await prisma.noticeDelivery.findFirst({ where: { deliveryId: delivery.id }, include: { sentNotice: true } });
    if (!nd) return null;
    if (!nd.paperNeeded) await prisma.noticeDelivery.update({ where: { id: nd.id }, data: { paperNeeded: true } });
    if (nd.sentNotice.kind === "DEPOSIT_STATEMENT") {
      const row = await prisma.settlementDelivery.findFirst({
        where: { settlement: { leaseId: nd.sentNotice.leaseId }, tenantId: nd.tenantId, method: "EMAIL", email: nd.emailTo, cameBackOn: null, sentOn: { lte: now } },
        orderBy: { createdAt: "desc" },
      });
      if (row) await prisma.settlementDelivery.update({ where: { id: row.id }, data: { cameBackOn: now, notes: [row.notes, "The e-mail couldn't be delivered."].filter(Boolean).join(" ") } });
    }
    return nd.sentNotice;
  } catch (e) {
    console.error("checkDeliveries: marking the notice failed", e);
    return null;
  }
}

async function tellLandlord(delivery, event, notice) {
  try {
    const tenant = await tenantOf(delivery);
    if (!tenant) return;
    const { notifyLandlordOfTenant } = require("./notifications");
    const what = notice ? `The ${notice.title} e-mailed to` : "An e-mail to";
    await notifyLandlordOfTenant(tenant.id, {
      kind: "EMAIL_BOUNCED",
      title: (name) =>
        event === "bounced"
          ? `${what} ${name} couldn't be delivered: give it to them on paper${notice ? ", record it on the lease page," : ""} and check their e-mail address.`
          : `${name} marked ${notice ? `the ${notice.title} e-mail` : "an e-mail"} as spam: give it to them on paper${notice ? " and record it on the lease page" : ""}.`,
      body: `"${delivery.subject}" to ${delivery.toAddress}`,
      leaseId: delivery.leaseId || null,
      ...(notice ? { link: `/leases/${notice.leaseId}#${notice.kind === "DEPOSIT_STATEMENT" ? "settlement" : "notices-sent"}` } : {}),
      dedupeKey: `bounce:${delivery.id}`,
    });
  } catch (e) {
    console.error("checkDeliveries: telling the landlord failed", e);
  }
}

module.exports = { checkDeliveries, FINAL };
