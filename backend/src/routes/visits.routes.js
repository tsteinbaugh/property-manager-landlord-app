// Visits on a lease (Notifications part 5, 2026-12-12; lib/visits.js). Mounted
// at /api/leases/:leaseId/visits. Schedule a visit (checked against the place's
// entry rules; everything warns, nothing blocks), send its notice (a formal
// notice), ask the tenants' permission, record the outcome, cancel, and record
// an emergency entry afterward with its notice of entry. Sent notices are kept
// for good (formalNotices.sendNotice).
const express = require("express");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { include, tenantsOf, fullName, sendNotice } = require("../lib/formalNotices");
const { PURPOSES, OUTCOMES, TIME_RE, visitGuide, entryDelivery, visitNoticeText, afterNoticeRule, afterNoticeText, refusalLine, windowWords, ENTRY_METHODS } = require("../lib/visits");
const ENTRY = require("../lib/entryRules");
const { buildNoticePdf } = require("../lib/noticePdf");
const { sendEmail } = require("../lib/mailer");
const { notifyLeaseTenants } = require("../lib/notifications");
const { wantsHome } = require("../lib/portalVisits");

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : new Date(d).toISOString()).slice(0, 10));
const longDay = (day) => new Date(`${ymd(day)}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
const text = (v, max) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
const NOTICE_KINDS = ["VISIT_NOTICE", "VISIT_AFTER"];

function createVisitsRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router({ mergeParams: true });

  async function loadLease(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId }, include });
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    return lease;
  }
  async function loadVisit(req, res, lease) {
    const v = await prisma.visit.findUnique({ where: { id: req.params.visitId }, include: { responses: { orderBy: { at: "asc" } } } });
    if (!v || v.leaseId !== lease.id) {
      res.status(404).json({ error: "Visit not found" });
      return null;
    }
    return v;
  }

  const names = (lease) => tenantsOf(lease).map((lt) => fullName(lt.tenant));
  const sameTime = (n, v) => n.fields?.date === ymd(v.date) && (n.fields?.startTime || null) === (v.startTime || null) && (n.fields?.endTime || null) === (v.endTime || null);

  async function view(lease, v, notices) {
    const mine = notices.filter((n) => n.fields?.visitId === v.id);
    const before = mine.filter((n) => n.kind === "VISIT_NOTICE");
    const current = before.find((n) => sameTime(n, v)) || null;
    const people = new Map(tenantsOf(lease).map((lt) => [lt.tenantId, fullName(lt.tenant)]));
    const guide = v.emergency || v.status !== "SCHEDULED" ? null : visitGuide(lease, v, { sentAt: current?.sentAt || null });
    return {
      id: v.id,
      purpose: v.purpose,
      purposeLabel: PURPOSES[v.purpose],
      details: v.details,
      date: ymd(v.date),
      startTime: v.startTime,
      endTime: v.endTime,
      when: `${longDay(v.date)}${v.startTime ? `, ${windowWords(v)}` : ""}`,
      who: v.who,
      tenantShouldBeHome: v.tenantShouldBeHome,
      homeReason: v.homeReason,
      maintenanceRequestId: v.maintenanceRequestId,
      inspectionId: v.inspectionId,
      emergency: v.emergency,
      emergencyWhat: v.emergencyWhat,
      status: v.status,
      outcomeLabel: OUTCOMES[v.status] || null,
      outcomeWho: v.outcomeWho,
      outcomeNote: v.outcomeNote,
      refusedBy: v.refusedByTenantId ? people.get(v.refusedByTenantId) || null : null,
      actualStart: v.actualStart,
      actualEnd: v.actualEnd,
      present: v.present,
      presentOthers: v.presentOthers,
      outcomeAt: v.outcomeAt,
      cancelledAt: v.cancelledAt,
      permissionAskedAt: v.permissionAskedAt,
      responses: v.responses.map((r) => ({ id: r.id, tenantId: r.tenantId, name: people.get(r.tenantId) || "A tenant", kind: r.kind, note: r.note, fromPaper: r.fromPaper, at: r.at, answeredAt: r.answeredAt })),
      // The tenants' latest wish to be home, and each one's latest answer to a permission request.
      wantsHome: tenantsOf(lease).filter((lt) => wantsHome(v.responses, lt.tenantId)).map((lt) => fullName(lt.tenant)),
      permission: v.permissionAskedAt ? tenantsOf(lease).map((lt) => ({ tenantId: lt.tenantId, name: fullName(lt.tenant), answer: [...v.responses].reverse().find((r) => r.tenantId === lt.tenantId && ["AGREE", "DECLINE"].includes(r.kind) && r.at >= v.permissionAskedAt)?.kind || null })) : null,
      notices: mine.map((n) => ({ id: n.id, kind: n.kind, title: n.title, sentAt: n.sentAt, current: n.kind === "VISIT_NOTICE" ? n === current : true })),
      noticeSentAt: current?.sentAt || null,
      noticeOutdated: Boolean(before.length && !current),
      guide,
      refusal: v.status === "REFUSED" ? refusalLine(lease.property?.state) : null,
      after: v.emergency ? afterNoticeRule(lease.property?.state) : null,
    };
  }

  async function listFor(lease) {
    const [visits, notices] = await Promise.all([
      prisma.visit.findMany({ where: { leaseId: lease.id }, include: { responses: { orderBy: { at: "asc" } } }, orderBy: [{ date: "desc" }, { startTime: "desc" }] }),
      prisma.sentNotice.findMany({ where: { leaseId: lease.id, kind: { in: NOTICE_KINDS } }, orderBy: { sentAt: "desc" } }),
    ]);
    return Promise.all(visits.map((v) => view(lease, v, notices)));
  }
  async function oneView(lease, id) {
    return (await listFor(lease)).find((v) => v.id === id);
  }

  // The fields of a visit from a form; { error } when something's wrong.
  async function fieldsFrom(body, lease, { emergency = false } = {}) {
    const purpose = emergency ? "REPAIR" : body.purpose;
    if (!PURPOSES[purpose]) return { error: `purpose must be one of: ${Object.keys(PURPOSES).join(", ")}` };
    if (!DATE_RE.test(String(body.date || ""))) return { error: "Enter the day of the visit." };
    if (!TIME_RE.test(String(body.startTime || ""))) return { error: emergency ? "Enter the time you went in." : "Enter when the visit starts." };
    if (!emergency && !TIME_RE.test(String(body.endTime || ""))) return { error: "Enter when the visit ends: the notice gives a time window." };
    if (body.endTime && !TIME_RE.test(String(body.endTime))) return { error: "Enter the end time as HH:MM." };
    if (body.endTime && body.endTime <= body.startTime) return { error: "The end time must be after the start time." };
    if (!emergency && !text(body.who, 200)) return { error: "Say who is coming: the notice names them." };
    const out = {
      purpose,
      details: text(body.details, 500),
      date: new Date(`${body.date}T00:00:00Z`),
      startTime: body.startTime,
      endTime: body.endTime || null,
      who: text(body.who, 200),
      tenantShouldBeHome: body.tenantShouldBeHome === true,
      homeReason: body.tenantShouldBeHome === true ? text(body.homeReason, 200) : null,
    };
    if (body.maintenanceRequestId) {
      const r = await prisma.maintenanceRequest.findUnique({ where: { id: String(body.maintenanceRequestId) } });
      if (!r || r.userId !== lease.userId || r.propertyId !== lease.propertyId) return { error: "That repair request isn't on this property." };
      out.maintenanceRequestId = r.id;
    }
    if (body.inspectionId) {
      const i = await prisma.inspection.findUnique({ where: { id: String(body.inspectionId) } });
      if (!i || i.leaseId !== lease.id) return { error: "That inspection isn't on this lease." };
      out.inspectionId = i.id;
    }
    return { fields: out };
  }

  // The tenants and their occupants, for "who was there" (Taylor, 2026-12-12).
  async function household(lease) {
    const ts = tenantsOf(lease);
    const occ = await prisma.occupant.findMany({ where: { tenantId: { in: ts.map((lt) => lt.tenantId) } }, orderBy: { name: "asc" } });
    return [...ts.map((lt) => ({ name: fullName(lt.tenant), kind: "Tenant" })), ...occ.map((o) => ({ name: o.name, kind: "Occupant" }))];
  }
  // What actually happened: { actualStart, actualEnd, present: [names], presentOthers }.
  function actuals(b) {
    const start = b.actualStart || null;
    const end = b.actualEnd || null;
    if (start && !TIME_RE.test(String(start))) return { error: "Enter the time as HH:MM." };
    if (end && !TIME_RE.test(String(end))) return { error: "Enter the time they left as HH:MM." };
    if (start && end && end <= start) return { error: "The time they left must be after the time they went in." };
    const present = Array.isArray(b.present) ? [...new Set(b.present.map((x) => text(x, 200)).filter(Boolean))].slice(0, 30) : [];
    return { data: { present, presentOthers: text(b.presentOthers, 500) }, start, end };
  }

  const signedOnly = (lease, res) => {
    if (lease.stage === "SIGNED") return true;
    res.status(409).json({ error: "Visits go with a signed lease." });
    return false;
  };

  router.get("/", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const rule = ENTRY[lease.property?.state];
    res.json({
      visits: await listFor(lease),
      purposes: Object.entries(PURPOSES).map(([key, label]) => ({ key, label })),
      outcomes: Object.entries(OUTCOMES).map(([key, label]) => ({ key, label })),
      tenants: tenantsOf(lease).map((lt) => ({ id: lt.tenantId, name: fullName(lt.tenant) })),
      household: await household(lease),
      summary: rule ? rule.text : null,
      after: afterNoticeRule(lease.property?.state),
      paperMethods: (rule?.methods || []).map((m) => ENTRY_METHODS[m] || m),
    });
  });

  // The check for a visit being filled in: { purpose, date, startTime, endTime }.
  router.post("/check", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const b = req.body || {};
    const visit = { purpose: PURPOSES[b.purpose] ? b.purpose : "OTHER", date: DATE_RE.test(String(b.date || "")) ? b.date : null, startTime: TIME_RE.test(String(b.startTime || "")) ? b.startTime : null, endTime: TIME_RE.test(String(b.endTime || "")) ? b.endTime : null };
    res.json(visitGuide(lease, visit));
  });

  router.post("/", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease || !signedOnly(lease, res)) return;
    const { fields, error } = await fieldsFrom(req.body || {}, lease);
    if (error) return res.status(400).json({ error });
    const v = await prisma.visit.create({ data: { ...fields, leaseId: lease.id, userId: req.currentUser.id } });
    res.status(201).json({ visit: await oneView(lease, v.id), visits: await listFor(lease) });
  });

  // Change a scheduled visit. A new time after the notice went out needs a new
  // notice (the visit shows it); the tenants are told it changed.
  router.patch("/:visitId", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const v = await loadVisit(req, res, lease);
    if (!v) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "Only a scheduled visit can be changed." });
    const { fields, error } = await fieldsFrom({ ...v, date: ymd(v.date), ...req.body }, lease);
    if (error) return res.status(400).json({ error });
    const moved = ymd(fields.date) !== ymd(v.date) || fields.startTime !== v.startTime || fields.endTime !== v.endTime;
    await prisma.visit.update({ where: { id: v.id }, data: fields });
    // Reschedule requests are answered by the new time.
    if (moved) await prisma.visitResponse.updateMany({ where: { visitId: v.id, kind: { in: ["RESCHEDULE", "REFUSE", "DECLINE"] }, answeredAt: null }, data: { answeredAt: new Date() } });
    const sent = await prisma.sentNotice.count({ where: { leaseId: lease.id, kind: "VISIT_NOTICE", fields: { path: ["visitId"], equals: v.id } } });
    if (moved && sent) {
      await notifyLeaseTenants(lease.id, { kind: "VISIT_UPDATED", title: `A visit moved to ${longDay(fields.date)}, ${windowWords(fields)}${windowWords(fields).endsWith(".") ? "" : "."} A new notice will follow.`, dedupeKey: `visit:${v.id}:moved:${Date.now()}`, link: (a) => `/portal/rentals/${a.id}#visits` });
    }
    res.json({ visit: await oneView(lease, v.id), visits: await listFor(lease) });
  });

  // The visit's notice: the draft, with each tenant's delivery.
  async function noticeDraft(lease, v) {
    const t = visitNoticeText(lease, v, { tenantNames: names(lease) });
    const deliveries = tenantsOf(lease).map((lt) => ({ ...entryDelivery(lease, lt.tenant), name: fullName(lt.tenant) }));
    const guide = visitGuide(lease, v);
    const rule = ENTRY[lease.property?.state] || {};
    return { ...t, deliveries, warnings: guide.warnings, paper: { methods: (rule.methods || []).map((m) => ENTRY_METHODS[m] || m), text: null } };
  }
  const withNote = (draft, body) => {
    const note = text(body?.note, 2000);
    if (note) draft.paragraphs.push(note);
    return note;
  };

  router.post("/:visitId/notice/preview", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const v = await loadVisit(req, res, lease);
    if (!v) return;
    const d = await noticeDraft(lease, v);
    withNote(d, req.body);
    res.json(d);
  });

  router.post("/:visitId/notice", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease || !signedOnly(lease, res)) return;
    const v = await loadVisit(req, res, lease);
    if (!v) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "This visit isn't scheduled." });
    const d = await noticeDraft(lease, v);
    if (!d.deliveries.length) return res.status(409).json({ error: "No tenant is on this lease to send it to." });
    const note = withNote(d, req.body);
    const t = { title: d.title, ...(d.dateLine ? { dateLine: d.dateLine } : {}), to: d.to, leaseLine: d.leaseLine, paragraphs: d.paragraphs, lines: d.lines, signoff: d.signoff };
    await sendNotice({ lease, userId: req.currentUser.id, kind: "VISIT_NOTICE", text: t, fields: { visitId: v.id, date: ymd(v.date), startTime: v.startTime, endTime: v.endTime, ...(note ? { note } : {}) }, pdfBuffer: await buildNoticePdf(t), deliveries: d.deliveries, r2, sendEmail });
    res.status(201).json({ visit: await oneView(lease, v.id), visits: await listFor(lease) });
  });

  // Ask the tenants whether the visit's day and time work (Agree or Decline in the portal).
  router.post("/:visitId/ask-permission", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease || !signedOnly(lease, res)) return;
    const v = await loadVisit(req, res, lease);
    if (!v) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "This visit isn't scheduled." });
    const at = new Date();
    await prisma.visit.update({ where: { id: v.id }, data: { permissionAskedAt: at } });
    await notifyLeaseTenants(lease.id, { kind: "VISIT_PERMISSION", title: `Your landlord asks if a visit on ${longDay(v.date)}, ${windowWords(v)} works for you.`, body: `${PURPOSES[v.purpose]}${v.details ? `: ${v.details}` : ""}. Answer Agree or Decline in your tenant portal.`, dedupeKey: `visit:${v.id}:ask:${at.getTime()}`, link: (a) => `/portal/rentals/${a.id}#visits` });
    res.json({ visit: await oneView(lease, v.id), visits: await listFor(lease) });
  });

  // A tenant's answer given on paper (or by phone), recorded by the landlord.
  router.post("/:visitId/paper-answer", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const v = await loadVisit(req, res, lease);
    if (!v) return;
    const { tenantId, kind } = req.body || {};
    if (!["AGREE", "DECLINE"].includes(kind)) return res.status(400).json({ error: "kind must be AGREE or DECLINE" });
    if (!v.permissionAskedAt) return res.status(409).json({ error: "Ask for permission first." });
    if (!tenantsOf(lease).some((lt) => lt.tenantId === tenantId)) return res.status(400).json({ error: "That tenant isn't on this lease." });
    await prisma.visitResponse.create({ data: { visitId: v.id, tenantId, kind, note: text(req.body.note, 500), fromPaper: true } });
    res.json({ visit: await oneView(lease, v.id), visits: await listFor(lease) });
  });

  // Mark a tenant's reschedule request (or Oregon refusal) answered without moving the visit.
  router.post("/:visitId/responses/:responseId/answered", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const v = await loadVisit(req, res, lease);
    if (!v) return;
    const r = v.responses.find((x) => x.id === req.params.responseId);
    if (!r) return res.status(404).json({ error: "Answer not found" });
    if (!r.answeredAt) await prisma.visitResponse.update({ where: { id: r.id }, data: { answeredAt: new Date() } });
    res.json({ visit: await oneView(lease, v.id), visits: await listFor(lease) });
  });

  // The outcome: { status: DONE | REFUSED | NOT_HOME | NO_ENTRY, who, note, refusedByTenantId }.
  router.post("/:visitId/outcome", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const v = await loadVisit(req, res, lease);
    if (!v) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "This visit's outcome is already recorded." });
    const b = req.body || {};
    if (!OUTCOMES[b.status]) return res.status(400).json({ error: `status must be one of: ${Object.keys(OUTCOMES).join(", ")}` });
    if (b.status === "NO_ENTRY" && !text(b.note, 1000)) return res.status(400).json({ error: "Say why you couldn't get in." });
    let refusedBy = null;
    if (b.status === "REFUSED" && b.refusedByTenantId) {
      if (!tenantsOf(lease).some((lt) => lt.tenantId === b.refusedByTenantId)) return res.status(400).json({ error: "That tenant isn't on this lease." });
      refusedBy = b.refusedByTenantId;
    }
    const a = actuals(b);
    if (a.error) return res.status(400).json({ error: a.error });
    await prisma.visit.update({ where: { id: v.id }, data: { status: b.status, outcomeWho: text(b.who, 200), outcomeNote: text(b.note, 1000), refusedByTenantId: refusedBy, actualStart: a.start, actualEnd: b.status === "DONE" ? a.end : null, ...(b.status === "NOT_HOME" ? { present: [], presentOthers: null } : a.data), outcomeAt: new Date() } });
    if (b.status === "DONE") await notifyLeaseTenants(lease.id, { kind: "VISIT_UPDATED", title: `The visit on ${longDay(v.date)} is done.`, body: text(b.note, 1000), dedupeKey: `visit:${v.id}:done`, link: (a) => `/portal/rentals/${a.id}#visits` });
    res.json({ visit: await oneView(lease, v.id), visits: await listFor(lease) });
  });

  router.post("/:visitId/cancel", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const v = await loadVisit(req, res, lease);
    if (!v) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "Only a scheduled visit can be cancelled." });
    await prisma.visit.update({ where: { id: v.id }, data: { status: "CANCELLED", cancelledAt: new Date() } });
    const told = (await prisma.sentNotice.count({ where: { leaseId: lease.id, kind: "VISIT_NOTICE", fields: { path: ["visitId"], equals: v.id } } })) || v.permissionAskedAt;
    if (told) await notifyLeaseTenants(lease.id, { kind: "VISIT_UPDATED", title: `The visit on ${longDay(v.date)}, ${windowWords(v)} is cancelled.`, dedupeKey: `visit:${v.id}:cancelled`, link: (a) => `/portal/rentals/${a.id}#visits` });
    res.json({ visit: await oneView(lease, v.id), visits: await listFor(lease) });
  });

  // An emergency entry, recorded afterward: { date, startTime, endTime?, what, who, note }.
  router.post("/emergency", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease || !signedOnly(lease, res)) return;
    const b = req.body || {};
    const what = text(b.what, 500);
    if (!what) return res.status(400).json({ error: "Say what the emergency was." });
    const { fields, error } = await fieldsFrom({ ...b, tenantShouldBeHome: false }, lease, { emergency: true });
    if (error) return res.status(400).json({ error });
    if (ymd(fields.date) > ymd(new Date())) return res.status(400).json({ error: "An emergency entry is recorded after it happens." });
    const a = actuals({ ...b, actualStart: null, actualEnd: null });
    const v = await prisma.visit.create({ data: { ...fields, details: null, leaseId: lease.id, userId: req.currentUser.id, emergency: true, emergencyWhat: what, status: "DONE", outcomeWho: text(b.who, 200), outcomeNote: text(b.note, 1000), actualStart: fields.startTime, actualEnd: fields.endTime, ...a.data, outcomeAt: new Date() } });
    res.status(201).json({ visit: await oneView(lease, v.id), visits: await listFor(lease) });
  });

  // The notice of entry after an emergency (required in OR and MN, offered elsewhere).
  async function afterDraft(lease, v) {
    const t = afterNoticeText(lease, v, { tenantNames: names(lease) });
    const deliveries = tenantsOf(lease).map((lt) => ({ ...entryDelivery(lease, lt.tenant), name: fullName(lt.tenant) }));
    return { ...t, deliveries, rule: afterNoticeRule(lease.property?.state), warnings: [] };
  }
  router.post("/:visitId/after-notice/preview", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const v = await loadVisit(req, res, lease);
    if (!v) return;
    if (!v.emergency) return res.status(409).json({ error: "A notice of entry follows an emergency entry." });
    const d = await afterDraft(lease, v);
    withNote(d, req.body);
    res.json(d);
  });
  router.post("/:visitId/after-notice", async (req, res) => {
    const lease = await loadLease(req, res);
    if (!lease) return;
    const v = await loadVisit(req, res, lease);
    if (!v) return;
    if (!v.emergency) return res.status(409).json({ error: "A notice of entry follows an emergency entry." });
    const d = await afterDraft(lease, v);
    if (!d.deliveries.length) return res.status(409).json({ error: "No tenant is on this lease to send it to." });
    const note = withNote(d, req.body);
    const t = { title: d.title, ...(d.dateLine ? { dateLine: d.dateLine } : {}), to: d.to, leaseLine: d.leaseLine, paragraphs: d.paragraphs, lines: d.lines, signoff: d.signoff };
    await sendNotice({ lease, userId: req.currentUser.id, kind: "VISIT_AFTER", text: t, fields: { visitId: v.id, ...(note ? { note } : {}) }, pdfBuffer: await buildNoticePdf(t), deliveries: d.deliveries, r2, sendEmail });
    res.status(201).json({ visit: await oneView(lease, v.id), visits: await listFor(lease) });
  });

  return router;
}

module.exports = createVisitsRoutes;
