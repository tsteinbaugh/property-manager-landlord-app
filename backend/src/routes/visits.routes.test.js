const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { landlordTodo } = require("../lib/needsAttention");
const { tenantReminders } = require("../lib/tenantReminders");

// Visits (Notifications part 5, 2026-12-12): scheduled and checked against the
// place's entry rules (warn, never block), the notice sent as a formal notice,
// permission asked, the tenant's answers in the portal, the outcome, and an
// emergency entry recorded afterward with its notice of entry.
const clerkUsers = { clerk_landlord: "landlord@example.com", clerk_ana: "ana@example.com" };
let signedIn = "clerk_landlord";
const app = createApp({
  r2: {
    getUploadUrl: (key) => Promise.resolve(`https://r2.example.com/upload/${key}`),
    getDownloadUrl: (key) => Promise.resolve(`https://r2.example.com/download/${key}`),
    deleteObject: () => Promise.resolve(),
    putObject: () => Promise.resolve(),
  },
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: () => ({ userId: signedIn }),
  clerkClient: {
    users: {
      getUser: async (id) => ({ id, primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: clerkUsers[id], verification: { status: "verified" } }], firstName: null, lastName: null }),
    },
  },
});
const as = (who) => {
  signedIn = who;
  return request(app);
};
const DAY = 86400000;
const day = (n) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);

async function resetDatabase() {
  await prisma.visitResponse.deleteMany();
  await prisma.visit.deleteMany();
  await prisma.maintenanceStatusChange.deleteMany();
  await prisma.maintenanceRequest.deleteMany();
  await prisma.noticeDelivery.deleteMany();
  await prisma.sentNotice.deleteMany();
  await prisma.delivery.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.reminderDone.deleteMany();
  await prisma.emailNoticeAnswer.deleteMany();
  await prisma.portalChange.deleteMany();
  await prisma.portalConsent.deleteMany();
  await prisma.portalAccess.deleteMany();
  await prisma.portalLink.deleteMany();
  await prisma.leaseClause.deleteMany();
  await prisma.leaseTenant.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("visits", () => {
  let landlord;
  let entity;
  let ana;
  let access;
  let repair;
  const setup = async (state, leaseData = {}) => {
    const p = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Town", state, zip: "80530" } });
    const { body } = await as("clerk_landlord").post(`/api/properties/${p.id}/portal-link`);
    ana = (await as("clerk_ana").post(`/api/portal/join/${body.link.token}`).send({ firstName: "Ana", lastName: "Lopez", consented: true })).body;
    await prisma.tenant.update({ where: { id: ana.tenantId }, data: { applicationStatus: "APPROVED", email: "ana@example.com" } });
    access = await prisma.portalAccess.findFirst({ where: { tenantId: ana.tenantId } });
    const l = await prisma.lease.create({ data: { userId: landlord.id, propertyId: p.id, startDate: new Date(day(-40)), endDate: new Date(day(300)), monthlyRent: 1500, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", documentKey: "leases/x/signed.pdf", ...leaseData } });
    await prisma.leaseTenant.create({ data: { leaseId: l.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    repair = await prisma.maintenanceRequest.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: p.id, title: "Kitchen faucet drips" } });
    return l;
  };
  const base = (l) => `/api/leases/${l.id}/visits`;
  const visit = (over = {}) => ({ maintenanceRequestId: repair.id, purpose: "REPAIR", details: "fix the kitchen faucet", date: day(6), startTime: "10:00", endTime: "12:00", who: "Steinbaugh Plumbing", ...over });
  const schedule = async (l, over) => (await as("clerk_landlord").post(base(l)).send(visit(over))).body.visit;
  const rental = async () => (await as("clerk_ana").get(`/api/portal/rentals/${access.id}`)).body;
  const respond = (v, body) => as("clerk_ana").post(`/api/portal/rentals/${access.id}/visits/${v.id}/respond`).send(body);

  beforeEach(async () => {
    await resetDatabase();
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC", contactEmail: "owner@example.com" } });
  });
  afterAll(resetDatabase);

  it("schedules a visit on a signed lease with a time window, and checks it", async () => {
    const l = await setup("CO");
    const r = await as("clerk_landlord").get(base(l));
    expect(r.body.purposes.map((p) => p.key)).toEqual(["REPAIR", "INSPECTION", "SHOWING", "SERVICE", "OTHER"]);
    expect((await as("clerk_landlord").post(base(l)).send(visit({ endTime: "09:00" }))).status).toBe(400);
    expect((await as("clerk_landlord").post(base(l)).send(visit({ endTime: "" }))).body.error).toMatch(/time window/);
    expect((await as("clerk_landlord").post(base(l)).send(visit({ who: " " }))).body.error).toMatch(/who is coming/);
    // A repair or service visit goes with a repair request; an inspection doesn't need one.
    expect((await as("clerk_landlord").post(base(l)).send(visit({ maintenanceRequestId: null }))).body.error).toMatch(/repair request/);
    expect((await as("clerk_landlord").post(base(l)).send(visit({ purpose: "SERVICE", maintenanceRequestId: null }))).status).toBe(400);
    expect((await as("clerk_landlord").post(base(l)).send(visit({ purpose: "INSPECTION", maintenanceRequestId: null }))).status).toBe(201);
    expect(r.body.openRequests).toEqual([{ id: repair.id, title: "Kitchen faucet drips" }]);
    const v = await schedule(l);
    expect(v.status).toBe("SCHEDULED");
    expect(v.request).toEqual({ id: repair.id, title: "Kitchen faucet drips", status: "OPEN" });
    expect(v.guide.notice.words).toMatch(/24 hours' notice/);
    expect(v.guide.short).toBe(false);
    await prisma.lease.update({ where: { id: l.id }, data: { stage: "DRAFT", documentKey: null } });
    expect((await as("clerk_landlord").post(base(l)).send(visit())).status).toBe(409);
  });

  it("warns, never blocks: Vermont's 48 hours and 9 a.m. to 9 p.m.", async () => {
    const l = await setup("VT");
    // Tomorrow (in UTC, so at most two local days away) at 9 a.m. is always under 48 hours.
    const g = (await as("clerk_landlord").post(`${base(l)}/check`).send(visit({ date: day(1), startTime: "09:00", endTime: "10:00" }))).body;
    expect(g.short).toBe(true);
    expect(g.tooSoon.text).toMatch(/^Sent now, this gives less than 48 hours' notice\. Consider changing the visit to .* or later\.$/);
    const late = (await as("clerk_landlord").post(`${base(l)}/check`).send(visit({ startTime: "20:00", endTime: "22:00" }))).body;
    expect(late.short).toBe(false);
    expect(late.warnings.join(" ")).toMatch(/9:00 a\.m\. and 9:00 p\.m\./);
    // Saved anyway: the landlord decides.
    expect((await as("clerk_landlord").post(base(l)).send(visit({ date: day(1), startTime: "20:00", endTime: "22:00" }))).status).toBe(201);
  });

  it("where the law needs consent each time (North Dakota), the notice asks the tenant to confirm", async () => {
    const l = await setup("ND");
    const v = await schedule(l);
    expect(v.guide.permission.required).toBe(true);
    const pre = (await as("clerk_landlord").post(`${base(l)}/${v.id}/notice/preview`).send({})).body;
    expect(pre.paragraphs.join(" ")).toMatch(/Please confirm that this time works for you: answer "This works for me"/);
    await as("clerk_landlord").post(`${base(l)}/${v.id}/notice`).send({});
    let page = await rental();
    expect(page.visits[0]).toMatchObject({ confirmAsked: true, canAgree: true, iAgreed: false });
    expect(page.needsAttention.todo.some((t) => t.kind === "VISIT" && /confirm the visit/.test(t.text))).toBe(true);
    const list = (await as("clerk_landlord").get(base(l))).body.visits;
    expect(list[0].agreement).toMatchObject({ required: true, tenants: [{ name: "Ana Lopez", agreed: false }] });
    await respond(v, { kind: "AGREE" });
    page = await rental();
    expect(page.needsAttention.todo.some((t) => t.kind === "VISIT")).toBe(false);
  });

  it("sends the notice as a formal notice; e-mail is the notice where the law is silent on how", async () => {
    const l = await setup("CO");
    const v = await schedule(l, { tenantShouldBeHome: true, homeReason: "to show us the leak" });
    const pre = (await as("clerk_landlord").post(`${base(l)}/${v.id}/notice/preview`).send({})).body;
    expect(pre.title).toBe("Notice of Intent to Enter");
    expect(pre.paragraphs[0]).toBe("Steinbaugh Plumbing will arrive to enter 123 Main St, Town, CO 80530 on " + pre.paragraphs[0].match(/on (.*?), between/)[1] + ", between 10:00 a.m. and noon.");
    expect(pre.dateLine).toMatch(/^Date notice was sent: /);
    expect(pre.signoff.join(" ")).not.toMatch(/Date:/);
    expect(pre.paragraphs.join(" ")).toMatch(/Please be home for this visit: to show us the leak\./);
    expect(pre.paragraphs.join(" ")).not.toMatch(/Who is coming|up to 2 hours/);
    expect(pre.paragraphs.join(" ")).toMatch(/ask to reschedule in your tenant portal/);
    expect(pre.deliveries[0]).toMatchObject({ emailCounts: true, paperNeeded: false });
    const sent = await as("clerk_landlord").post(`${base(l)}/${v.id}/notice`).send({});
    expect(sent.status).toBe(201);
    expect(sent.body.visit.noticeSentAt).toBeTruthy();
    const n = await prisma.sentNotice.findFirst({ where: { leaseId: l.id, kind: "VISIT_NOTICE" }, include: { deliveries: true } });
    expect(n.fields).toMatchObject({ visitId: v.id, date: day(6), startTime: "10:00", endTime: "12:00" });
    expect(n.text.dateLine).toMatch(/^Date notice was sent: /);
    expect(n.deliveries[0]).toMatchObject({ emailCounts: true, paperNeeded: false });
    // The tenant sees the visit and the notice.
    const page = await rental();
    expect(page.visits[0]).toMatchObject({ id: v.id, tenantShouldBeHome: true, homeReason: "to show us the leak", scheduled: true });
    expect(page.notices.some((x) => x.title === "Notice of Intent to Enter")).toBe(true);
    // The bell and the notice both lead to the visit, where the tenant answers it.
    expect(page.notices.find((x) => x.title === "Notice of Intent to Enter").visitId).toBe(v.id);
    expect((await prisma.notification.findFirst({ where: { kind: "NOTICE_RECEIVED" } })).link).toMatch(new RegExp(`#visit-${v.id}$`));
    // The visit carries the tenant's copy of its notice, and the To do to open it points at the visit.
    expect(page.visits[0].notices).toMatchObject([{ kind: "VISIT_NOTICE", title: "Notice of Intent to Enter", current: true, openedAt: null }]);
    expect(page.needsAttention.todo.find((t) => t.kind === "NOTICE_RECEIVED")).toMatchObject({ visitId: v.id, text: expect.stringMatching(/Open it under Visits\.$/) });
  });

  it("puts it on paper where the law names how entry notice is given (California)", async () => {
    const l = await setup("CA");
    const v = await schedule(l);
    const pre = (await as("clerk_landlord").post(`${base(l)}/${v.id}/notice/preview`).send({})).body;
    expect(pre.deliveries[0]).toMatchObject({ emailCounts: false, paperNeeded: true });
    expect(pre.deliveries[0].why).toMatch(/posted on the main entry door/);
  });

  it("a reschedule request is a To do until the visit moves; the moved visit needs a new notice", async () => {
    const l = await setup("CO");
    const v = await schedule(l);
    await as("clerk_landlord").post(`${base(l)}/${v.id}/notice`).send({});
    expect((await respond(v, { kind: "RESCHEDULE" })).status).toBe(400);
    expect((await respond(v, { kind: "RESCHEDULE", note: "Mornings after 9 work better" })).status).toBe(200);
    expect((await respond(v, { kind: "REFUSE" })).status).toBe(409);
    let todo = await landlordTodo(landlord.id);
    expect(todo.some((t) => t.kind === "VISIT" && /asked to reschedule/.test(t.text))).toBe(true);
    const moved = await as("clerk_landlord").patch(`${base(l)}/${v.id}`).send({ date: day(7), startTime: "09:30", endTime: "11:00" });
    expect(moved.body.visit.noticeOutdated).toBe(true);
    todo = await landlordTodo(landlord.id);
    expect(todo.some((t) => t.kind === "VISIT")).toBe(false);
    expect(await prisma.notification.count({ where: { kind: "VISIT_UPDATED" } })).toBe(1);
  });

  it("lets a tenant say they want to be home, and Oregon's tenant refuse a particular entry", async () => {
    const l = await setup("OR");
    const v = await schedule(l);
    await respond(v, { kind: "WANT_HOME" });
    let list = (await as("clerk_landlord").get(base(l))).body.visits;
    expect(list[0].wantsHome).toEqual(["Ana Lopez"]);
    await respond(v, { kind: "NO_WANT_HOME" });
    list = (await as("clerk_landlord").get(base(l))).body.visits;
    expect(list[0].wantsHome).toEqual([]);
    expect((await rental()).visits[0].canRefuse).toBe(true);
    expect((await respond(v, { kind: "REFUSE", note: "I'll be out of town" })).status).toBe(200);
    expect(await prisma.notification.count({ where: { kind: "VISIT_ANSWER" } })).toBe(3);
  });

  it("the tenant says the time works once the notice is sent; a new time or a reschedule request takes it back", async () => {
    const l = await setup("CO");
    const v = await schedule(l);
    expect((await respond(v, { kind: "AGREE" })).status).toBe(409);
    expect((await respond(v, { kind: "DECLINE" })).status).toBe(400);
    expect((await as("clerk_landlord").post(`${base(l)}/${v.id}/paper-answer`).send({ tenantId: ana.tenantId })).status).toBe(409);
    expect((await as("clerk_landlord").post(`${base(l)}/${v.id}/ask-permission`).send({})).status).toBe(404);
    await as("clerk_landlord").post(`${base(l)}/${v.id}/notice`).send({});
    let page = await rental();
    expect(page.visits[0]).toMatchObject({ confirmAsked: false, canAgree: true });
    // Not a To do where the law doesn't need the tenant's agreement.
    expect(page.needsAttention.todo.some((t) => t.kind === "VISIT")).toBe(false);
    expect((await respond(v, { kind: "AGREE" })).status).toBe(200);
    let list = (await as("clerk_landlord").get(base(l))).body.visits;
    expect(list[0].agreement).toEqual({ required: false, why: null, tenants: [{ tenantId: ana.tenantId, name: "Ana Lopez", agreed: true }] });
    expect((await rental()).visits[0]).toMatchObject({ iAgreed: true, canAgree: false, iAgreedAt: expect.any(String) });
    await respond(v, { kind: "RESCHEDULE", note: "Afternoons are better" });
    list = (await as("clerk_landlord").get(base(l))).body.visits;
    expect(list[0].agreement.tenants[0].agreed).toBe(false);
    // An OK by phone, recorded by the landlord.
    await as("clerk_landlord").post(`${base(l)}/${v.id}/paper-answer`).send({ tenantId: ana.tenantId });
    list = (await as("clerk_landlord").get(base(l))).body.visits;
    expect(list[0].agreement.tenants[0].agreed).toBe(true);
    // A new time needs a new notice, and a new OK.
    list = (await as("clerk_landlord").patch(`${base(l)}/${v.id}`).send({ startTime: "13:00", endTime: "14:00" })).body.visits;
    expect(list[0].agreement).toBe(null);
  });

  it("records the outcome: three choices; unable to enter is the note only, with the remedy and never forcing entry", async () => {
    const l = await setup("CT");
    const v = await schedule(l);
    // On a repair request's visit the choices name the request.
    expect(v.outcomes).toEqual([
      { key: "DONE", label: "Entered, request fulfilled" },
      { key: "NOT_FINISHED", label: "Entered, request not fulfilled" },
      { key: "NO_ENTRY", label: "Unable to enter" },
    ]);
    expect(v.refusal.join(" ")).not.toMatch(/force entry/);
    expect((await as("clerk_landlord").post(`${base(l)}/${v.id}/outcome`).send({ status: "REFUSED", note: "x" })).status).toBe(400);
    expect((await as("clerk_landlord").post(`${base(l)}/${v.id}/outcome`).send({ status: "NO_ENTRY" })).status).toBe(400);
    const r = await as("clerk_landlord").post(`${base(l)}/${v.id}/outcome`).send({ status: "NO_ENTRY", note: "Tenant said it wasn't a good time", actualStart: "10:00", present: ["Ana Lopez"] });
    expect(r.body.visit).toMatchObject({ status: "NO_ENTRY", outcomeLabel: "Unable to enter", actualStart: null, present: [] });
    expect(r.body.visit.refusal.join(" ")).toMatch(/court order|declaratory judgment/);
    expect((await as("clerk_landlord").post(`${base(l)}/${v.id}/outcome`).send({ status: "DONE" })).status).toBe(409);
    // The tenant sees the outcome, not the landlord's note.
    const tv = (await rental()).visits[0];
    expect(tv.outcomeLabel).toBe("Couldn't get in");
    expect(tv.outcomeNote).toBeNull();
  });

  it("entered, not completed: says why, and the tenant sees it", async () => {
    const l = await setup("CO");
    const v = await schedule(l);
    expect((await as("clerk_landlord").post(`${base(l)}/${v.id}/outcome`).send({ status: "NOT_FINISHED" })).body.error).toBe("Say why the request wasn't fulfilled.");
    const r = await as("clerk_landlord").post(`${base(l)}/${v.id}/outcome`).send({ status: "NOT_FINISHED", note: "The part is on order", actualStart: "10:00", actualEnd: "10:30" });
    expect(r.body.visit).toMatchObject({ status: "NOT_FINISHED", outcomeLabel: "Entered, request not fulfilled" });
    expect((await rental()).visits[0]).toMatchObject({ outcomeLabel: "Visited, more work needed", outcomeNote: "The part is on order", actualStart: "10:00" });
    expect(await prisma.notification.count({ where: { kind: "VISIT_UPDATED", title: { contains: "more work is needed" } } })).toBe(1);
  });

  it("records when they went in and left and who was there; the tenant sees the times, not who was there", async () => {
    const l = await setup("CO");
    await prisma.occupant.create({ data: { tenantId: ana.tenantId, name: "Leo Lopez" } });
    const household = [{ name: "Ana Lopez", kind: "Tenant" }, { name: "Leo Lopez", kind: "Occupant" }];
    expect((await as("clerk_landlord").post(`${base(l)}/check`).send({ date: day(2) })).body).toMatchObject({ vacant: false, household });
    const v = await schedule(l);
    expect(v.household).toEqual(household);
    expect((await as("clerk_landlord").post(`${base(l)}/${v.id}/outcome`).send({ status: "DONE", actualStart: "10:20", actualEnd: "10:05" })).status).toBe(400);
    const r = await as("clerk_landlord").post(`${base(l)}/${v.id}/outcome`).send({ status: "DONE", who: "Steinbaugh Plumbing", note: "Replaced the faucet cartridge", actualStart: "10:20", actualEnd: "11:45", present: ["Ana Lopez", "Leo Lopez"], presentOthers: "a neighbor" });
    expect(r.body.visit).toMatchObject({ actualStart: "10:20", actualEnd: "11:45", present: ["Ana Lopez", "Leo Lopez"], presentOthers: "a neighbor" });
    const tv = (await rental()).visits[0];
    expect(tv).toMatchObject({ actualStart: "10:20", actualEnd: "11:45", outcomeNote: "Replaced the faucet cartridge" });
    expect(tv.present).toBeUndefined();
  });

  it("records an emergency entry afterward; Oregon requires the notice of entry", async () => {
    const l = await setup("OR");
    expect((await as("clerk_landlord").post(`${base(l)}/emergency`).send({ date: day(1), startTime: "02:00", what: "water pouring through the ceiling" })).status).toBe(400);
    const r = await as("clerk_landlord").post(`${base(l)}/emergency`).send({ date: day(0), startTime: "02:00", endTime: "03:15", what: "water pouring through the ceiling", who: "Taylor Steinbaugh", note: "shut off the water and dried the floor", present: ["Ana Lopez"], maintenanceRequestId: repair.id });
    expect(r.status).toBe(201);
    expect(r.body.visit).toMatchObject({ emergency: true, status: "DONE" });
    expect(r.body.visit.after.required).toBe(true);
    expect(r.body.visit).toMatchObject({ actualStart: "02:00", actualEnd: "03:15", present: ["Ana Lopez"], request: { id: repair.id } });
    const pre = (await as("clerk_landlord").post(`${base(l)}/${r.body.visit.id}/after-notice/preview`).send({})).body;
    expect(pre.title).toBe("Notice of Entry");
    expect(pre.paragraphs[0]).toMatch(/^This is to notify you that Taylor Steinbaugh entered .* at 2:00 a\.m\. to address an emergency: water pouring through the ceiling\.$/);
    expect(pre.paragraphs[1]).toBe("They left at 3:15 a.m.");
    expect(pre.paragraphs).toContain("No action is needed from you; this notice is for your records.");
    // Required in Oregon: no "Don't send".
    expect((await as("clerk_landlord").post(`${base(l)}/${r.body.visit.id}/after-notice/skip`).send({})).status).toBe(409);
    expect((await as("clerk_landlord").post(`${base(l)}/${r.body.visit.id}/after-notice`).send({})).status).toBe(201);
    expect(await prisma.sentNotice.count({ where: { kind: "VISIT_AFTER" } })).toBe(1);
  });

  it("lets the landlord skip an emergency entry's notice where it's optional", async () => {
    const l = await setup("CO");
    const r = await as("clerk_landlord").post(`${base(l)}/emergency`).send({ date: day(0), startTime: "02:00", what: "smoke alarm sounding" });
    expect(r.body.visit.after.required).toBe(false);
    const s = await as("clerk_landlord").post(`${base(l)}/${r.body.visit.id}/after-notice/skip`).send({});
    expect(s.status).toBe(200);
    expect(s.body.visit.afterNoticeSkippedAt).toBeTruthy();
    // Sending later anyway clears the skip.
    const sent = await as("clerk_landlord").post(`${base(l)}/${r.body.visit.id}/after-notice`).send({});
    expect(sent.body.visit.afterNoticeSkippedAt).toBe(null);
  });

  it("reminds the landlord to send the notice and to record the outcome; the tenant the day before", async () => {
    const l = await setup("CO");
    const v = await schedule(l, { date: day(3) });
    let todo = await landlordTodo(landlord.id, { leaseId: l.id });
    expect(todo.some((t) => t.kind === "VISIT_NOTICE_DUE")).toBe(true);
    await as("clerk_landlord").post(`${base(l)}/${v.id}/notice`).send({});
    todo = await landlordTodo(landlord.id, { leaseId: l.id });
    expect(todo.some((t) => t.kind === "VISIT_NOTICE_DUE")).toBe(false);
    const past = await prisma.visit.create({ data: { leaseId: l.id, propertyId: l.propertyId, userId: landlord.id, purpose: "INSPECTION", date: new Date(day(-2)), startTime: "10:00", endTime: "11:00" } });
    todo = await landlordTodo(landlord.id, { leaseId: l.id });
    expect(todo.some((t) => t.kind === "VISIT_OUTCOME_DUE" && t.key === `visit-outcome:${past.id}`)).toBe(true);
    await prisma.visit.update({ where: { id: v.id }, data: { date: new Date(day(1)) } });
    const items = await tenantReminders(access);
    expect(items.find((i) => i.kind === "VISIT_TOMORROW").text).toMatch(/A visit is tomorrow/);
  });

  it("works out the lease from the visit's day: a day no signed lease covers is vacant, with no notice and no tenants", async () => {
    const l = await setup("CO");
    const prop = `/api/properties/${l.propertyId}/visits`;
    // The lease runs day(-40) to day(300); day(310) is vacant.
    expect((await as("clerk_landlord").post(`${prop}/check`).send({ date: day(310) })).body).toMatchObject({ vacant: true, household: [] });
    expect((await as("clerk_landlord").post(`${base(l)}/check`).send({ date: day(310) })).body).toMatchObject({ vacant: true, outsideLease: true });
    // The lease page keeps to its own lease's days.
    expect((await as("clerk_landlord").post(base(l)).send(visit({ date: day(310) }))).body.error).toMatch(/isn't during this lease/);
    // From the repair request: no "who" needed, no tenant at home, no notice.
    const r = await as("clerk_landlord").post(prop).send(visit({ date: day(310), who: "", tenantShouldBeHome: true }));
    expect(r.status).toBe(201);
    const v = r.body.visit;
    expect(v).toMatchObject({ vacant: true, leaseId: null, tenantShouldBeHome: false, guide: null, household: [] });
    expect(v.outcomes.map((o) => o.key)).toEqual(["DONE", "NOT_FINISHED", "NO_ENTRY"]);
    expect(v.refusal).toBe(null);
    expect((await as("clerk_landlord").post(`${prop}/${v.id}/notice/preview`).send({})).status).toBe(409);
    expect((await as("clerk_landlord").post(`${prop}/${v.id}/paper-answer`).send({ tenantId: ana.tenantId })).status).toBe(409);
    expect((await as("clerk_landlord").get(base(l))).body.visits.some((x) => x.id === v.id)).toBe(false);
    expect((await as("clerk_landlord").post(`${prop}/${v.id}/outcome`).send({ status: "REFUSED" })).status).toBe(400);
    const done = await as("clerk_landlord").post(`${prop}/${v.id}/outcome`).send({ status: "DONE", note: "Fixed", present: ["Ana Lopez"], presentOthers: "the plumber's helper" });
    expect(done.body.visit).toMatchObject({ status: "DONE", present: [], presentOthers: "the plumber's helper" });
  });

  it("a scheduled vacant visit joins a lease signed later that covers its day", async () => {
    const l = await setup("CO");
    const prop = `/api/properties/${l.propertyId}/visits`;
    const v = (await as("clerk_landlord").post(prop).send(visit({ date: day(310) }))).body.visit;
    expect(v.vacant).toBe(true);
    const next = await prisma.lease.create({ data: { userId: landlord.id, propertyId: l.propertyId, startDate: new Date(day(301)), endDate: new Date(day(660)), monthlyRent: 1500, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE" } });
    await prisma.leaseTenant.create({ data: { leaseId: next.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    const now = (await as("clerk_landlord").get(base(next))).body.visits.find((x) => x.id === v.id);
    expect(now).toMatchObject({ vacant: false, leaseId: next.id });
    expect(now.guide.notice).toBeTruthy();
    // One with no repair request stays with its lease even on a day outside it: a vacant visit shows only on its request.
    const odd = await prisma.visit.create({ data: { leaseId: l.id, propertyId: l.propertyId, userId: landlord.id, purpose: "INSPECTION", date: new Date(day(-50)), startTime: "10:00", endTime: "11:00" } });
    expect((await as("clerk_landlord").get(base(l))).body.visits.some((x) => x.id === odd.id)).toBe(true);
    // Moving it back out of every lease makes it vacant again.
    const moved = await as("clerk_landlord").patch(`${prop}/${v.id}`).send({ date: day(700) });
    expect(moved.body.visit).toMatchObject({ vacant: true, leaseId: null });
  });
});
