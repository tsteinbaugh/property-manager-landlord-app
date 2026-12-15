// Visits (Notifications part 5, 2026-12-12; lib/visits.js). Mounted at
// /api/leases/:leaseId/visits (the lease page: visits during that lease) and
// /api/properties/:propertyId/visits (a repair request: every visit to the
// property). A visit's lease is the signed lease covering its day, worked out
// here (lib/visitLeases.js, Taylor 2026-12-12); with none the property is vacant
// then: no notice, no tenants, no law check.
//
// Schedule a visit (checked against the place's entry rules; everything warns,
// nothing blocks), send its notice (a formal notice; the tenant can answer
// "This works for me", and the notice asks for it where the law needs the
// tenant's agreement each time; Taylor 2026-12-12), record the outcome, cancel, and record an emergency entry
// afterward with its notice of entry. Sent notices are kept for good
// (formalNotices.sendNotice).
const express = require("express");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { include, tenantsOf, fullName, sendNotice } = require("../lib/formalNotices");
const { PURPOSES, OUTCOMES, outcomeLabel, TIME_RE, visitGuide, entryDelivery, visitNoticeText, afterNoticeRule, afterNoticeText, refusalLine, windowWords, ENTRY_METHODS } = require("../lib/visits");
const { signedLeases, leaseOn, syncVisitLeases } = require("../lib/visitLeases");
const ENTRY = require("../lib/entryRules");
const { buildNoticePdf } = require("../lib/noticePdf");
const { sendEmail } = require("../lib/mailer");
const { notifyLeaseTenants } = require("../lib/notifications");
const { wantsHome, currentNotice, agreedSince } = require("../lib/portalVisits");

const DATE_RE = /^\d{4}-\d{2}-\d{2}$/;
const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : new Date(d).toISOString()).slice(0, 10));
const longDay = (day) => new Date(`${ymd(day)}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "long", month: "long", day: "numeric", timeZone: "UTC" });
const text = (v, max) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
const NOTICE_KINDS = ["VISIT_NOTICE", "VISIT_AFTER"];
// A vacant day: no notice, no tenants.
const VACANT = "No one lives there on that day (no signed lease covers it), so this visit needs no notice.";

function createVisitsRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router({ mergeParams: true });

  // The property, and on the lease page the lease whose visits are shown.
  async function loadScope(req, res) {
    let propertyId = req.params.propertyId;
    let only = null;
    if (req.params.leaseId) {
      const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId }, select: { id: true, userId: true, deleted: true, propertyId: true, stage: true } });
      if (!lease || lease.userId !== req.currentUser.id || lease.deleted) {
        res.status(404).json({ error: "Lease not found" });
        return null;
      }
      only = lease;
      propertyId = lease.propertyId;
    }
    const property = await prisma.property.findUnique({ where: { id: propertyId }, include: { entity: true } });
    if (!property || property.userId !== req.currentUser.id) {
      res.status(404).json({ error: "Property not found" });
      return null;
    }
    await syncVisitLeases(property.id);
    return { property, only, leases: new Map() };
  }
  // A lease with everything the notices need, once per request.
  async function fullLease(scope, id) {
    if (!id) return null;
    if (!scope.leases.has(id)) scope.leases.set(id, await prisma.lease.findUnique({ where: { id }, include }));
    return scope.leases.get(id);
  }
  async function loadVisit(req, res, scope) {
    const v = await prisma.visit.findUnique({ where: { id: req.params.visitId }, include: { responses: { orderBy: { at: "asc" } } } });
    if (!v || v.propertyId !== scope.property.id || (scope.only && v.leaseId !== scope.only.id)) {
      res.status(404).json({ error: "Visit not found" });
      return {};
    }
    return { v, lease: await fullLease(scope, v.leaseId) };
  }
  // The lease covering a day, checked against the lease page's own lease.
  async function leaseForDay(scope, day) {
    const covering = leaseOn(await signedLeases(scope.property.id), day);
    if (scope.only) {
      if (scope.only.stage !== "SIGNED") return { error: "Visits go with a signed lease.", status: 409 };
      if (covering?.id !== scope.only.id) return { error: "That day isn't during this lease. A visit on another day goes with the lease then, or the repair request if the property is vacant." };
    }
    return { lease: await fullLease(scope, covering?.id) };
  }

  const names = (lease) => tenantsOf(lease).map((lt) => fullName(lt.tenant));

  // The tenants and their occupants, for "who was there" (Taylor, 2026-12-12).
  async function household(lease) {
    if (!lease) return [];
    const ts = tenantsOf(lease);
    const occ = await prisma.occupant.findMany({ where: { tenantId: { in: ts.map((lt) => lt.tenantId) } }, orderBy: { name: "asc" } });
    return [...ts.map((lt) => ({ name: fullName(lt.tenant), kind: "Tenant" })), ...occ.map((o) => ({ name: o.name, kind: "Occupant" }))];
  }

  async function view(scope, lease, v, notices) {
    const state = scope.property.state;
    const mine = notices.filter((n) => n.fields?.visitId === v.id);
    const before = mine.filter((n) => n.kind === "VISIT_NOTICE");
    const current = currentNotice(before, v);
    const ts = lease ? tenantsOf(lease) : [];
    const people = new Map(ts.map((lt) => [lt.tenantId, fullName(lt.tenant)]));
    const guide = !lease || v.emergency || v.status !== "SCHEDULED" ? null : visitGuide(lease, v, { sentAt: current?.sentAt || null });
    return {
      id: v.id,
      leaseId: v.leaseId,
      vacant: !lease,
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
      request: v.maintenanceRequest && !v.maintenanceRequest.deleted ? { id: v.maintenanceRequest.id, title: v.maintenanceRequest.title, status: v.maintenanceRequest.status } : null,
      inspectionId: v.inspectionId,
      emergency: v.emergency,
      emergencyWhat: v.emergencyWhat,
      status: v.status,
      outcomeLabel: outcomeLabel(v.status, Boolean(v.maintenanceRequestId)),
      outcomes: Object.keys(OUTCOMES).map((key) => ({ key, label: outcomeLabel(key, Boolean(v.maintenanceRequestId)) })),
      outcomeWho: v.outcomeWho,
      outcomeNote: v.outcomeNote,
      refusedBy: v.refusedByTenantId ? people.get(v.refusedByTenantId) || null : null,
      actualStart: v.actualStart,
      actualEnd: v.actualEnd,
      present: v.present,
      presentOthers: v.presentOthers,
      outcomeAt: v.outcomeAt,
      cancelledAt: v.cancelledAt,
      tenants: ts.map((lt) => ({ id: lt.tenantId, name: fullName(lt.tenant) })),
      household: v.status === "SCHEDULED" ? await household(lease) : [],
      responses: v.responses.map((r) => ({ id: r.id, tenantId: r.tenantId, name: people.get(r.tenantId) || "A tenant", kind: r.kind, note: r.note, fromPaper: r.fromPaper, at: r.at, answeredAt: r.answeredAt })),
      // The tenants' latest wish to be home, and who said the current notice's time works.
      wantsHome: ts.filter((lt) => wantsHome(v.responses, lt.tenantId)).map((lt) => fullName(lt.tenant)),
      agreement: current && lease && v.status === "SCHEDULED" ? { required: Boolean(guide?.permission?.required), why: guide?.permission?.why || null, tenants: ts.map((lt) => ({ tenantId: lt.tenantId, name: fullName(lt.tenant), agreed: agreedSince(v.responses, lt.tenantId, current.sentAt) })) } : null,
      notices: mine.map((n) => ({ id: n.id, kind: n.kind, title: n.title, sentAt: n.sentAt, current: n.kind === "VISIT_NOTICE" ? n === current : true })),
      noticeSentAt: current?.sentAt || null,
      noticeOutdated: Boolean(before.length && !current),
      guide,
      // Shown with "Unable to enter": the law's line on a refusal, and never forcing entry.
      refusal: lease && !v.emergency && ["SCHEDULED", "NO_ENTRY", "REFUSED"].includes(v.status) ? refusalLine(state) : null,
      after: v.emergency && lease ? afterNoticeRule(state) : null,
      afterNoticeSkippedAt: v.afterNoticeSkippedAt,
    };
  }

  async function listFor(scope) {
    const visits = await prisma.visit.findMany({
      where: { propertyId: scope.property.id, ...(scope.only ? { leaseId: scope.only.id } : {}) },
      include: { responses: { orderBy: { at: "asc" } }, maintenanceRequest: { select: { id: true, title: true, status: true, deleted: true } } },
      orderBy: [{ date: "desc" }, { startTime: "desc" }],
    });
    const leaseIds = [...new Set(visits.map((v) => v.leaseId).filter(Boolean))];
    for (const id of leaseIds) await fullLease(scope, id);
    const notices = leaseIds.length ? await prisma.sentNotice.findMany({ where: { leaseId: { in: leaseIds }, kind: { in: NOTICE_KINDS } }, orderBy: { sentAt: "desc" } }) : [];
    return Promise.all(visits.map((v) => view(scope, scope.leases.get(v.leaseId) || null, v, notices)));
  }
  async function reply(res, scope, id, status = 200) {
    const visits = await listFor(scope);
    let visit = visits.find((x) => x.id === id);
    // A visit that left this lease's list (it can't on the lease page) still comes back.
    if (!visit && id) visit = (await listFor({ ...scope, only: null })).find((x) => x.id === id);
    res.status(status).json({ visit, visits });
  }

  // The fields of a visit from a form; { error } when something's wrong. `lease`
  // is the lease covering the visit's day, or null (vacant).
  async function fieldsFrom(body, scope, lease, { emergency = false } = {}) {
    const purpose = emergency ? "REPAIR" : body.purpose;
    if (!PURPOSES[purpose]) return { error: `purpose must be one of: ${Object.keys(PURPOSES).join(", ")}` };
    if (!TIME_RE.test(String(body.startTime || ""))) return { error: emergency ? "Enter the time you went in." : "Enter when the visit starts." };
    if (!emergency && !TIME_RE.test(String(body.endTime || ""))) return { error: "Enter when the visit ends: the notice gives a time window." };
    if (body.endTime && !TIME_RE.test(String(body.endTime))) return { error: "Enter the end time as HH:MM." };
    if (body.endTime && body.endTime <= body.startTime) return { error: "The end time must be after the start time." };
    if (!emergency && lease && !text(body.who, 200)) return { error: "Say who is coming: the notice names them." };
    const home = Boolean(lease) && body.tenantShouldBeHome === true;
    const out = {
      purpose,
      details: text(body.details, 500),
      date: new Date(`${body.date}T00:00:00Z`),
      startTime: body.startTime,
      endTime: body.endTime || null,
      who: text(body.who, 200),
      tenantShouldBeHome: home,
      homeReason: home ? text(body.homeReason, 200) : null,
      leaseId: lease?.id || null,
    };
    // Repairs and services go with a repair request (Taylor, 2026-12-12); an emergency may link one.
    if (!emergency && ["REPAIR", "SERVICE"].includes(purpose) && !body.maintenanceRequestId) return { error: "Pick the repair request this visit is for, or start a new one." };
    if (body.maintenanceRequestId) {
      const r = await prisma.maintenanceRequest.findUnique({ where: { id: String(body.maintenanceRequestId) } });
      if (!r || r.userId !== scope.property.userId || r.propertyId !== scope.property.id) return { error: "That repair request isn't on this property." };
      out.maintenanceRequestId = r.id;
    }
    if (body.inspectionId) {
      const i = await prisma.inspection.findUnique({ where: { id: String(body.inspectionId) }, include: { lease: { select: { propertyId: true } } } });
      if (!i || i.lease?.propertyId !== scope.property.id) return { error: "That inspection isn't on this property." };
      out.inspectionId = i.id;
    }
    return { fields: out };
  }
  // The day first: it decides the lease.
  async function dayAndLease(body, scope) {
    if (!DATE_RE.test(String(body.date || ""))) return { error: "Enter the day of the visit." };
    return leaseForDay(scope, body.date);
  }

  // What actually happened: { actualStart, actualEnd, present: [names], presentOthers }.
  function actuals(b, lease) {
    const start = b.actualStart || null;
    const end = b.actualEnd || null;
    if (start && !TIME_RE.test(String(start))) return { error: "Enter the time as HH:MM." };
    if (end && !TIME_RE.test(String(end))) return { error: "Enter the time they left as HH:MM." };
    if (start && end && end <= start) return { error: "The time they left must be after the time they went in." };
    const present = lease && Array.isArray(b.present) ? [...new Set(b.present.map((x) => text(x, 200)).filter(Boolean))].slice(0, 30) : [];
    return { data: { present, presentOthers: text(b.presentOthers, 500) }, start, end };
  }
  const needsTenants = (lease, res) => {
    if (lease) return true;
    res.status(409).json({ error: VACANT });
    return false;
  };

  router.get("/", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const rule = ENTRY[scope.property.state];
    res.json({
      visits: await listFor(scope),
      purposes: Object.entries(PURPOSES).map(([key, label]) => ({ key, label })),
      // The property's open repair requests, for a repair or service visit.
      openRequests: await prisma.maintenanceRequest.findMany({ where: { propertyId: scope.property.id, userId: scope.property.userId, deleted: false, status: { not: "CLOSED" } }, orderBy: { reportedDate: "desc" }, select: { id: true, title: true } }),
      summary: rule ? rule.text : null,
      paperMethods: (rule?.methods || []).map((m) => ENTRY_METHODS[m] || m),
    });
  });

  // A day being filled in: { purpose, date, startTime, endTime }. Whether the
  // property is vacant then, who lives there, and the law's check.
  router.post("/check", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const b = req.body || {};
    const day = DATE_RE.test(String(b.date || "")) ? b.date : null;
    const lease = day ? await fullLease(scope, leaseOn(await signedLeases(scope.property.id), day)?.id) : null;
    const outside = Boolean(scope.only && day && lease?.id !== scope.only.id);
    const base = { vacant: Boolean(day) && !lease, outsideLease: outside, household: await household(lease), after: lease ? afterNoticeRule(scope.property.state) : null };
    if (!lease) return res.json(base);
    const visit = { purpose: PURPOSES[b.purpose] ? b.purpose : "OTHER", date: day, startTime: TIME_RE.test(String(b.startTime || "")) ? b.startTime : null, endTime: TIME_RE.test(String(b.endTime || "")) ? b.endTime : null };
    res.json({ ...visitGuide(lease, visit), ...base });
  });

  router.post("/", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const b = req.body || {};
    const d = await dayAndLease(b, scope);
    if (d.error) return res.status(d.status || 400).json({ error: d.error });
    const { fields, error } = await fieldsFrom(b, scope, d.lease);
    if (error) return res.status(400).json({ error });
    const v = await prisma.visit.create({ data: { ...fields, propertyId: scope.property.id, userId: req.currentUser.id } });
    await reply(res, scope, v.id, 201);
  });

  // Change a scheduled visit. A new time after the notice went out needs a new
  // notice (the visit shows it); the tenants are told it changed.
  router.patch("/:visitId", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease: was } = await loadVisit(req, res, scope);
    if (!v) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "Only a scheduled visit can be changed." });
    const b = { ...v, date: ymd(v.date), ...req.body };
    const d = await dayAndLease(b, scope);
    if (d.error) return res.status(d.status || 400).json({ error: d.error });
    const { fields, error } = await fieldsFrom(b, scope, d.lease);
    if (error) return res.status(400).json({ error });
    const moved = ymd(fields.date) !== ymd(v.date) || fields.startTime !== v.startTime || fields.endTime !== v.endTime;
    await prisma.visit.update({ where: { id: v.id }, data: fields });
    // Reschedule requests are answered by the new time.
    if (moved) await prisma.visitResponse.updateMany({ where: { visitId: v.id, kind: { in: ["RESCHEDULE", "REFUSE", "DECLINE"] }, answeredAt: null }, data: { answeredAt: new Date() } });
    const sent = was ? await prisma.sentNotice.count({ where: { leaseId: was.id, kind: "VISIT_NOTICE", fields: { path: ["visitId"], equals: v.id } } }) : 0;
    if (moved && sent) {
      const title = d.lease?.id === was.id ? `A visit moved to ${longDay(fields.date)}, ${windowWords(fields)}${windowWords(fields).endsWith(".") ? "" : "."} A new notice will follow.` : `The visit on ${longDay(v.date)}, ${windowWords(v)} is cancelled.`;
      await notifyLeaseTenants(was.id, { kind: "VISIT_UPDATED", title, dedupeKey: `visit:${v.id}:moved:${Date.now()}`, link: (a) => `/portal/rentals/${a.id}#visits` });
    }
    await reply(res, scope, v.id);
  });

  // The visit's notice: the draft, with each tenant's delivery.
  async function noticeDraft(lease, v) {
    const t = visitNoticeText(lease, v, { tenantNames: names(lease) });
    const deliveries = tenantsOf(lease).map((lt) => ({ ...entryDelivery(lease, lt.tenant), name: fullName(lt.tenant) }));
    const guide = visitGuide(lease, v);
    const rule = ENTRY[lease.property?.state] || {};
    // The law's warnings show on the visit, just above the preview, so not again inside it (Taylor, 2026-12-14).
    return { ...t, deliveries, warnings: [], tooSoon: guide.tooSoon, paper: { methods: (rule.methods || []).map((m) => ENTRY_METHODS[m] || m), text: null } };
  }
  const withNote = (draft, body) => {
    const note = text(body?.note, 2000);
    if (note) draft.paragraphs.push(note);
    return note;
  };

  router.post("/:visitId/notice/preview", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v || !needsTenants(lease, res)) return;
    const d = await noticeDraft(lease, v);
    withNote(d, req.body);
    res.json(d);
  });

  router.post("/:visitId/notice", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v || !needsTenants(lease, res)) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "This visit isn't scheduled." });
    const d = await noticeDraft(lease, v);
    if (!d.deliveries.length) return res.status(409).json({ error: "No tenant is on this lease to send it to." });
    const note = withNote(d, req.body);
    const t = { title: d.title, ...(d.dateLine ? { dateLine: d.dateLine } : {}), to: d.to, leaseLine: d.leaseLine, paragraphs: d.paragraphs, lines: d.lines, signoff: d.signoff };
    await sendNotice({ lease, userId: req.currentUser.id, kind: "VISIT_NOTICE", text: t, fields: { visitId: v.id, date: ymd(v.date), startTime: v.startTime, endTime: v.endTime, ...(note ? { note } : {}) }, pdfBuffer: await buildNoticePdf(t), deliveries: d.deliveries, r2, sendEmail });
    await reply(res, scope, v.id, 201);
  });

  // A tenant's OK given another way (paper, a call, a text), recorded by the landlord.
  router.post("/:visitId/paper-answer", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v || !needsTenants(lease, res)) return;
    const { tenantId } = req.body || {};
    const kind = "AGREE";
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "This visit isn't scheduled." });
    const notices = await prisma.sentNotice.findMany({ where: { leaseId: lease.id, kind: "VISIT_NOTICE" }, orderBy: { sentAt: "desc" } });
    if (!currentNotice(notices, v)) return res.status(409).json({ error: "Send the notice first." });
    if (!tenantsOf(lease).some((lt) => lt.tenantId === tenantId)) return res.status(400).json({ error: "That tenant isn't on this lease." });
    await prisma.visitResponse.create({ data: { visitId: v.id, tenantId, kind, note: text(req.body.note, 500), fromPaper: true } });
    await reply(res, scope, v.id);
  });

  // Mark a tenant's reschedule request (or Oregon refusal) answered without moving the visit.
  router.post("/:visitId/responses/:responseId/answered", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v } = await loadVisit(req, res, scope);
    if (!v) return;
    const r = v.responses.find((x) => x.id === req.params.responseId);
    if (!r) return res.status(404).json({ error: "Answer not found" });
    if (!r.answeredAt) await prisma.visitResponse.update({ where: { id: r.id }, data: { answeredAt: new Date() } });
    await reply(res, scope, v.id);
  });

  // The outcome (Taylor, 2026-12-14): { status: DONE | NOT_FINISHED | NO_ENTRY, who, note,
  // actualStart, actualEnd, present, presentOthers }. Not finished and no entry say why;
  // no entry is the note only.
  router.post("/:visitId/outcome", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "This visit's outcome is already recorded." });
    const b = req.body || {};
    if (!OUTCOMES[b.status]) return res.status(400).json({ error: `status must be one of: ${Object.keys(OUTCOMES).join(", ")}` });
    const note = text(b.note, 1000);
    if (b.status === "NOT_FINISHED" && !note) return res.status(400).json({ error: v.maintenanceRequestId ? "Say why the request wasn't fulfilled." : "Say why it wasn't completed." });
    if (b.status === "NO_ENTRY" && !note) return res.status(400).json({ error: "Say why you couldn't get in." });
    const entered = b.status !== "NO_ENTRY";
    const a = entered ? actuals(b, lease) : { data: { present: [], presentOthers: null }, start: null, end: null };
    if (a.error) return res.status(400).json({ error: a.error });
    await prisma.visit.update({ where: { id: v.id }, data: { status: b.status, outcomeWho: entered ? text(b.who, 200) : null, outcomeNote: note, refusedByTenantId: null, actualStart: a.start, actualEnd: a.end, ...a.data, outcomeAt: new Date() } });
    if (entered && lease) {
      const title = b.status === "DONE" ? `The visit on ${longDay(v.date)} is done.` : `The visit on ${longDay(v.date)} happened; more work is needed.`;
      await notifyLeaseTenants(lease.id, { kind: "VISIT_UPDATED", title, body: note, dedupeKey: `visit:${v.id}:${b.status.toLowerCase()}`, link: (x) => `/portal/rentals/${x.id}#visit-${v.id}` });
    }
    await reply(res, scope, v.id);
  });

  router.post("/:visitId/cancel", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "Only a scheduled visit can be cancelled." });
    await prisma.visit.update({ where: { id: v.id }, data: { status: "CANCELLED", cancelledAt: new Date() } });
    const told = lease && ((await prisma.sentNotice.count({ where: { leaseId: lease.id, kind: "VISIT_NOTICE", fields: { path: ["visitId"], equals: v.id } } })));
    if (told) await notifyLeaseTenants(lease.id, { kind: "VISIT_UPDATED", title: `The visit on ${longDay(v.date)}, ${windowWords(v)} is cancelled.`, dedupeKey: `visit:${v.id}:cancelled`, link: (a) => `/portal/rentals/${a.id}#visits` });
    await reply(res, scope, v.id);
  });

  // An emergency entry, recorded afterward: { date, startTime, endTime?, what, who, note }.
  router.post("/emergency", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const b = req.body || {};
    const what = text(b.what, 500);
    if (!what) return res.status(400).json({ error: "Say what the emergency was." });
    const d = await dayAndLease(b, scope);
    if (d.error) return res.status(d.status || 400).json({ error: d.error });
    const { fields, error } = await fieldsFrom({ ...b, tenantShouldBeHome: false }, scope, d.lease, { emergency: true });
    if (error) return res.status(400).json({ error });
    if (ymd(fields.date) > ymd(new Date())) return res.status(400).json({ error: "An emergency entry is recorded after it happens." });
    const a = actuals({ ...b, actualStart: null, actualEnd: null }, d.lease);
    const v = await prisma.visit.create({ data: { ...fields, details: null, propertyId: scope.property.id, userId: req.currentUser.id, emergency: true, emergencyWhat: what, status: "DONE", outcomeWho: text(b.who, 200), outcomeNote: text(b.note, 1000), actualStart: fields.startTime, actualEnd: fields.endTime, ...a.data, outcomeAt: new Date() } });
    await reply(res, scope, v.id, 201);
  });

  // The notice of entry after an emergency (required in OR and MN, offered elsewhere).
  async function afterDraft(lease, v) {
    const t = afterNoticeText(lease, v, { tenantNames: names(lease) });
    const deliveries = tenantsOf(lease).map((lt) => ({ ...entryDelivery(lease, lt.tenant), name: fullName(lt.tenant) }));
    return { ...t, deliveries, rule: afterNoticeRule(lease.property?.state), warnings: [] };
  }
  router.post("/:visitId/after-notice/preview", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v || !needsTenants(lease, res)) return;
    if (!v.emergency) return res.status(409).json({ error: "A notice of entry follows an emergency entry." });
    const d = await afterDraft(lease, v);
    withNote(d, req.body);
    res.json(d);
  });
  router.post("/:visitId/after-notice", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v || !needsTenants(lease, res)) return;
    if (!v.emergency) return res.status(409).json({ error: "A notice of entry follows an emergency entry." });
    const d = await afterDraft(lease, v);
    if (!d.deliveries.length) return res.status(409).json({ error: "No tenant is on this lease to send it to." });
    const note = withNote(d, req.body);
    const t = { title: d.title, ...(d.dateLine ? { dateLine: d.dateLine } : {}), to: d.to, leaseLine: d.leaseLine, paragraphs: d.paragraphs, lines: d.lines, signoff: d.signoff };
    if (v.afterNoticeSkippedAt) await prisma.visit.update({ where: { id: v.id }, data: { afterNoticeSkippedAt: null } });
    await sendNotice({ lease, userId: req.currentUser.id, kind: "VISIT_AFTER", text: t, fields: { visitId: v.id, ...(note ? { note } : {}) }, pdfBuffer: await buildNoticePdf(t), deliveries: d.deliveries, r2, sendEmail });
    await reply(res, scope, v.id, 201);
  });

  // "Don't send": optional except where the law requires it (OR, MN); the visit says
  // "No notice sent" (Taylor, 2026-12-14).
  router.post("/:visitId/after-notice/skip", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v || !needsTenants(lease, res)) return;
    if (!v.emergency) return res.status(409).json({ error: "A notice of entry follows an emergency entry." });
    if (afterNoticeRule(lease.property?.state).required) return res.status(409).json({ error: "The law here requires this notice." });
    await prisma.visit.update({ where: { id: v.id }, data: { afterNoticeSkippedAt: new Date() } });
    await reply(res, scope, v.id);
  });

  return router;
}

module.exports = createVisitsRoutes;
