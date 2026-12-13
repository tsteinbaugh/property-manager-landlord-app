// Visits (Notifications part 5, 2026-12-12; lib/visits.js). Mounted at
// /api/leases/:leaseId/visits (the lease page: visits during that lease) and
// /api/properties/:propertyId/visits (a repair request: every visit to the
// property). A visit's lease is the signed lease covering its day, worked out
// here (lib/visitLeases.js, Taylor 2026-12-12); with none the property is vacant
// then: no notice, no tenants, no law check.
//
// Schedule a visit (checked against the place's entry rules; everything warns,
// nothing blocks), send its notice (a formal notice), ask the tenants'
// permission, record the outcome, cancel, and record an emergency entry
// afterward with its notice of entry. Sent notices are kept for good
// (formalNotices.sendNotice).
const express = require("express");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { include, tenantsOf, fullName, sendNotice } = require("../lib/formalNotices");
const { PURPOSES, OUTCOMES, TIME_RE, visitGuide, entryDelivery, visitNoticeText, afterNoticeRule, afterNoticeText, refusalLine, windowWords, ENTRY_METHODS } = require("../lib/visits");
const { signedLeases, leaseOn, syncVisitLeases } = require("../lib/visitLeases");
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
// At a vacant property no one can refuse or be out.
const VACANT_OUTCOMES = ["DONE", "NO_ENTRY"];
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
  const sameTime = (n, v) => n.fields?.date === ymd(v.date) && (n.fields?.startTime || null) === (v.startTime || null) && (n.fields?.endTime || null) === (v.endTime || null);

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
    const current = before.find((n) => sameTime(n, v)) || null;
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
      outcomeLabel: OUTCOMES[v.status] || null,
      outcomes: Object.entries(OUTCOMES)
        .filter(([key]) => lease || VACANT_OUTCOMES.includes(key))
        .map(([key, label]) => ({ key, label: lease ? label : label.replace(/: another reason$/, "") })),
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
      tenants: ts.map((lt) => ({ id: lt.tenantId, name: fullName(lt.tenant) })),
      household: v.status === "SCHEDULED" ? await household(lease) : [],
      responses: v.responses.map((r) => ({ id: r.id, tenantId: r.tenantId, name: people.get(r.tenantId) || "A tenant", kind: r.kind, note: r.note, fromPaper: r.fromPaper, at: r.at, answeredAt: r.answeredAt })),
      // The tenants' latest wish to be home, and each one's latest answer to a permission request.
      wantsHome: ts.filter((lt) => wantsHome(v.responses, lt.tenantId)).map((lt) => fullName(lt.tenant)),
      permission: v.permissionAskedAt && lease ? ts.map((lt) => ({ tenantId: lt.tenantId, name: fullName(lt.tenant), answer: [...v.responses].reverse().find((r) => r.tenantId === lt.tenantId && ["AGREE", "DECLINE"].includes(r.kind) && r.at >= v.permissionAskedAt)?.kind || null })) : null,
      notices: mine.map((n) => ({ id: n.id, kind: n.kind, title: n.title, sentAt: n.sentAt, current: n.kind === "VISIT_NOTICE" ? n === current : true })),
      noticeSentAt: current?.sentAt || null,
      noticeOutdated: Boolean(before.length && !current),
      guide,
      refusal: v.status === "REFUSED" ? refusalLine(state) : null,
      after: v.emergency && lease ? afterNoticeRule(state) : null,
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
    return { ...t, deliveries, warnings: guide.warnings, tooSoon: guide.tooSoon, paper: { methods: (rule.methods || []).map((m) => ENTRY_METHODS[m] || m), text: null } };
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

  // Ask the tenants whether the visit's day and time work (Agree or Decline in the portal).
  router.post("/:visitId/ask-permission", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v || !needsTenants(lease, res)) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "This visit isn't scheduled." });
    const at = new Date();
    await prisma.visit.update({ where: { id: v.id }, data: { permissionAskedAt: at } });
    await notifyLeaseTenants(lease.id, { kind: "VISIT_PERMISSION", title: `Your landlord asks if a visit on ${longDay(v.date)}, ${windowWords(v)} works for you.`, body: `${PURPOSES[v.purpose]}${v.details ? `: ${v.details}` : ""}. Answer Agree or Decline in your tenant portal.`, dedupeKey: `visit:${v.id}:ask:${at.getTime()}`, link: (a) => `/portal/rentals/${a.id}#visits` });
    await reply(res, scope, v.id);
  });

  // A tenant's answer given on paper (or by phone), recorded by the landlord.
  router.post("/:visitId/paper-answer", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v || !needsTenants(lease, res)) return;
    const { tenantId, kind } = req.body || {};
    if (!["AGREE", "DECLINE"].includes(kind)) return res.status(400).json({ error: "kind must be AGREE or DECLINE" });
    if (!v.permissionAskedAt) return res.status(409).json({ error: "Ask for permission first." });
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

  // The outcome: { status: DONE | REFUSED | NOT_HOME | NO_ENTRY, who, note, refusedByTenantId }.
  router.post("/:visitId/outcome", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "This visit's outcome is already recorded." });
    const b = req.body || {};
    if (!OUTCOMES[b.status] || (!lease && !VACANT_OUTCOMES.includes(b.status))) return res.status(400).json({ error: `status must be one of: ${(lease ? Object.keys(OUTCOMES) : VACANT_OUTCOMES).join(", ")}` });
    if (b.status === "NO_ENTRY" && !text(b.note, 1000)) return res.status(400).json({ error: "Say why you couldn't get in." });
    let refusedBy = null;
    if (b.status === "REFUSED" && b.refusedByTenantId) {
      if (!tenantsOf(lease).some((lt) => lt.tenantId === b.refusedByTenantId)) return res.status(400).json({ error: "That tenant isn't on this lease." });
      refusedBy = b.refusedByTenantId;
    }
    const a = actuals(b, lease);
    if (a.error) return res.status(400).json({ error: a.error });
    await prisma.visit.update({ where: { id: v.id }, data: { status: b.status, outcomeWho: text(b.who, 200), outcomeNote: text(b.note, 1000), refusedByTenantId: refusedBy, actualStart: a.start, actualEnd: b.status === "DONE" ? a.end : null, ...(b.status === "NOT_HOME" ? { present: [], presentOthers: null } : a.data), outcomeAt: new Date() } });
    if (b.status === "DONE" && lease) await notifyLeaseTenants(lease.id, { kind: "VISIT_UPDATED", title: `The visit on ${longDay(v.date)} is done.`, body: text(b.note, 1000), dedupeKey: `visit:${v.id}:done`, link: (x) => `/portal/rentals/${x.id}#visits` });
    await reply(res, scope, v.id);
  });

  router.post("/:visitId/cancel", async (req, res) => {
    const scope = await loadScope(req, res);
    if (!scope) return;
    const { v, lease } = await loadVisit(req, res, scope);
    if (!v) return;
    if (v.status !== "SCHEDULED" || v.emergency) return res.status(409).json({ error: "Only a scheduled visit can be cancelled." });
    await prisma.visit.update({ where: { id: v.id }, data: { status: "CANCELLED", cancelledAt: new Date() } });
    const told = lease && ((await prisma.sentNotice.count({ where: { leaseId: lease.id, kind: "VISIT_NOTICE", fields: { path: ["visitId"], equals: v.id } } })) || v.permissionAskedAt);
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
    await sendNotice({ lease, userId: req.currentUser.id, kind: "VISIT_AFTER", text: t, fields: { visitId: v.id, ...(note ? { note } : {}) }, pdfBuffer: await buildNoticePdf(t), deliveries: d.deliveries, r2, sendEmail });
    await reply(res, scope, v.id, 201);
  });

  return router;
}

module.exports = createVisitsRoutes;
