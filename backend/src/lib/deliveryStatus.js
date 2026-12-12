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
      await tellLandlord(d, event);
    }
    if (pause) await sleep(pause);
  }
  return { checked, bounced };
}

async function tellLandlord(delivery, event) {
  try {
    const tenant = await tenantOf(delivery);
    if (!tenant) return;
    const { notifyLandlordOfTenant } = require("./notifications");
    await notifyLandlordOfTenant(tenant.id, {
      kind: "EMAIL_BOUNCED",
      title: (name) =>
        event === "bounced"
          ? `An e-mail to ${name} couldn't be delivered: give it to them on paper and check their e-mail address.`
          : `${name} marked an e-mail as spam: give it to them on paper.`,
      body: `"${delivery.subject}" to ${delivery.toAddress}`,
      leaseId: delivery.leaseId || null,
      dedupeKey: `bounce:${delivery.id}`,
    });
  } catch (e) {
    console.error("checkDeliveries: telling the landlord failed", e);
  }
}

module.exports = { checkDeliveries, FINAL };
