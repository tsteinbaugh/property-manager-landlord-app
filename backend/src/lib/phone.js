// Phone alerts (docs/notifications.md, part 2 built 2026-12-11).
//
// Every alert is kept as a Delivery row first (channel PHONE), like e-mail.
// While the app is in development an alert goes only to Taylor's phone, as a
// push through ntfy (NTFY_TOPIC in backend/.env; the free Twilio trial sends
// only its own templates, Taylor 2026-12-11). Texts to tenants wait for their
// consent and a texting provider. Without NTFY_TOPIC, or under tests, it stays
// in the outbox.
const prisma = require("./prisma");

const NTFY_SERVER = process.env.NTFY_SERVER || "https://ntfy.sh";

function canAlert() {
  return Boolean(process.env.NTFY_TOPIC && !process.env.VITEST);
}

// A header value ntfy accepts: one line, plain characters.
const headerSafe = (s) => String(s || "").replace(/[^\x20-\x7E]/g, "").slice(0, 120);

// { userId, to, title, text, link, notificationIds, kind, tenantId, leaseId }
async function sendPhoneAlert({ userId = null, to, title, text, link = null, notificationIds = [], kind = "PHONE_ALERT", tenantId = null, leaseId = null }) {
  const delivery = await prisma.delivery.create({
    data: { userId, channel: "PHONE", toAddress: to || "phone", subject: title, text, notificationIds, status: "OUTBOX", kind, tenantId, leaseId },
  });
  if (!canAlert()) return delivery;
  try {
    const res = await fetch(`${NTFY_SERVER}/${encodeURIComponent(process.env.NTFY_TOPIC)}`, {
      method: "POST",
      headers: { Title: headerSafe(`Steinoak: ${title}`), Tags: "house", ...(link ? { Click: link } : {}) },
      body: text,
    });
    if (!res.ok) throw new Error(`ntfy answered ${res.status}`);
    const body = await res.json().catch(() => ({}));
    return prisma.delivery.update({ where: { id: delivery.id }, data: { status: "SENT", sentTo: "ntfy (development)", providerId: body.id || null } });
  } catch (e) {
    return prisma.delivery.update({ where: { id: delivery.id }, data: { status: "FAILED", error: String(e.message || e).slice(0, 500) } });
  }
}

// A text to a tenant (2026-12-17): kept in the outbox like any phone alert,
// and in development pushed to Taylor's phone through ntfy (Taylor: build the
// texts now, send them all to his phone until a texting provider and tenant
// consent exist). Only to a phone the tenant says can take texts.
async function sendTenantText({ tenant, title, text, link = null, kind = "TENANT_TEXT", leaseId = null }) {
  if (!tenant?.phone || tenant.phoneTexts === false) return null;
  return sendPhoneAlert({ to: tenant.phone, title, text, link, kind, tenantId: tenant.id, leaseId });
}

module.exports = { sendPhoneAlert, sendTenantText, canAlert };
