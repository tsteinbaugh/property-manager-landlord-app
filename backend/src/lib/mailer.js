// Sending e-mail (docs/notifications.md; part 1 built 2026-12-11).
//
// Every message is kept as a Delivery row first: the development outbox. While
// the app is in development nothing reaches the person a message is for
// (principle 4): a copy goes only to NOTIFY_DEV_EMAIL (Taylor's own address)
// through Resend, with who it was for in the subject. Without RESEND_API_KEY
// and NOTIFY_DEV_EMAIL, or under tests, it stays in the outbox.
const prisma = require("./prisma");

const FROM_ADDRESS = process.env.NOTIFY_FROM_ADDRESS || "onboarding@resend.dev";

function canSend() {
  return Boolean(process.env.RESEND_API_KEY && process.env.NOTIFY_DEV_EMAIL && !process.env.VITEST);
}

// A display name safe for a From header.
const cleanName = (s) => String(s || "").replace(/[<>"\r\n]/g, "").trim().slice(0, 80);

// { userId, to, subject, text, fromName, replyTo, notificationIds, summary, kind, tenantId, leaseId, attachments }
// attachments: [{ filename, content (a Buffer) }], sent through Resend as base64.
async function sendEmail({ userId = null, to, subject, text, fromName, replyTo, notificationIds = [], summary = false, kind = null, tenantId = null, leaseId = null, attachments = [] }) {
  const delivery = await prisma.delivery.create({
    data: { userId, channel: "EMAIL", toAddress: to, subject, text, summary, notificationIds, status: "OUTBOX", kind: kind || (summary ? "SUMMARY" : "NOTIFICATION"), tenantId, leaseId },
  });
  if (!canSend()) return delivery;
  const devTo = process.env.NOTIFY_DEV_EMAIL;
  const from = `${cleanName(fromName ? `${fromName} via Steinoak` : "Steinoak")} <${FROM_ADDRESS}>`;
  try {
    const res = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${process.env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from,
        to: [devTo],
        subject: `[Development copy, for ${to}] ${subject}`,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
        ...(attachments.length ? { attachments: attachments.map((a) => ({ filename: a.filename, content: Buffer.from(a.content).toString("base64") })) } : {}),
      }),
    });
    const body = await res.json().catch(() => ({}));
    if (!res.ok) throw new Error(body.message || `Resend answered ${res.status}`);
    return prisma.delivery.update({ where: { id: delivery.id }, data: { status: "SENT", sentTo: devTo, providerId: body.id || null } });
  } catch (e) {
    return prisma.delivery.update({ where: { id: delivery.id }, data: { status: "FAILED", error: String(e.message || e).slice(0, 500) } });
  }
}

module.exports = { sendEmail, canSend };
