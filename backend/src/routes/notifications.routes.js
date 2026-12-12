// Notifications (docs/notifications.md; part 1 built 2026-12-11).
//   /api/notifications         the landlord app: the bell, settings, Needs attention, "seen"
//   /api/portal/notifications  the tenant portal: the bell, settings, "seen"
//   /api/dev/outbox            development only: every e-mail the app would have sent
// The bell is one per person: a landlord who also rents through the portal
// sees all of their own notifications in either place.
const express = require("express");
const prisma = require("../lib/prisma");
const { bellFor, markRead, markSeen, settingsFor, saveSetting, notify, runDailyJob } = require("../lib/notifications");
const { landlordNeedsAttention } = require("../lib/needsAttention");

const ids = (body) => (Array.isArray(body?.ids) ? body.ids.filter((x) => typeof x === "string").slice(0, 200) : null);

function createNotificationRoutes({ audience }) {
  const router = express.Router();

  router.get("/", async (req, res) => {
    res.json(await bellFor(req.currentUser.id));
  });

  // { ids: [...] } or { all: true }
  router.post("/read", async (req, res) => {
    const list = req.body?.all === true ? "all" : ids(req.body);
    if (!list) return res.status(400).json({ error: "ids must be a list, or all: true" });
    await markRead(req.currentUser.id, list);
    res.json(await bellFor(req.currentUser.id));
  });

  // Shown in Needs attention's "New" { ids }: it won't show there again.
  router.post("/seen", async (req, res) => {
    const list = ids(req.body);
    if (!list) return res.status(400).json({ error: "ids must be a list" });
    await markSeen(req.currentUser.id, list);
    res.status(204).send();
  });

  router.get("/settings", async (req, res) => {
    res.json({ settings: await settingsFor(req.currentUser.id, audience) });
  });

  router.put("/settings", async (req, res) => {
    const out = await saveSetting(req.currentUser.id, audience, req.body);
    if (out.error) return res.status(400).json({ error: out.error });
    res.json(out);
  });

  if (audience === "LANDLORD") {
    // ?propertyId= | ?leaseId= | ?tenantId=, or nothing for the Dashboard.
    router.get("/needs-attention", async (req, res) => {
      const scope = {};
      for (const k of ["propertyId", "leaseId", "tenantId"]) if (typeof req.query[k] === "string" && req.query[k]) scope[k] = req.query[k];
      res.json(await landlordNeedsAttention(req.currentUser.id, scope));
    });
    // "Mark done" on a reminder no record settles (part 3): { key }.
    router.post("/reminders/done", async (req, res) => {
      const out = await require("../lib/reminders").markDone(req.currentUser.id, req.body?.key);
      if (out.error) return res.status(out.status || 400).json({ error: out.error });
      res.status(204).end();
    });
  }

  return router;
}

// The development outbox (principle 4: nothing reaches a real person during
// development). Off in production.
function createDevOutboxRoutes() {
  const router = express.Router();
  router.use((req, res, next) => (process.env.NODE_ENV === "production" ? res.status(404).json({ error: "Not found" }) : next()));

  router.get("/", async (req, res) => {
    const rows = await prisma.delivery.findMany({ orderBy: { createdAt: "desc" }, take: 100 });
    res.json({ deliveries: rows, sendsCopies: Boolean(process.env.RESEND_API_KEY && process.env.NOTIFY_DEV_EMAIL), devAddress: process.env.NOTIFY_DEV_EMAIL || null, phoneAlerts: Boolean(process.env.NTFY_TOPIC) });
  });

  // A notification to yourself, to try the bell, the banner and the e-mail.
  router.post("/test", async (req, res) => {
    const n = await notify({ userId: req.currentUser.id, kind: "TEST", title: "Test notification", body: "This is a test from the development outbox.", link: "/dashboard" });
    res.status(201).json(n);
  });

  // Run the daily summary now, whatever the hour.
  router.post("/daily", async (req, res) => {
    res.json(await runDailyJob(new Date(), { force: true }));
  });

  // Ask the provider now what happened to recent e-mails (bounces).
  router.post("/check-deliveries", async (req, res) => {
    res.json(await require("../lib/deliveryStatus").checkDeliveries(new Date()));
  });

  return router;
}

module.exports = { createNotificationRoutes, createDevOutboxRoutes };
