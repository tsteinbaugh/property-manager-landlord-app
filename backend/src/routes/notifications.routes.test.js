const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { runDailyJob, notify } = require("../lib/notifications");

// Notifications, part 1 (docs/notifications.md, 2026-12-11): the bell, the
// "Needs attention" banner (To do stays until handled; New shows once, then
// lives in the bell), e-mail at once or in the daily summary, settings, and
// the development outbox (nothing is sent to the person it's for).
const clerkUsers = { clerk_landlord: "landlord@example.com", clerk_ana: "ana@example.com", clerk_ben: "ben@example.com", clerk_other: "other@example.com" };
let signedIn = "clerk_landlord";
const app = createApp({
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: () => ({ userId: signedIn }),
  clerkClient: {
    users: {
      getUser: async (id) => ({ id, primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: clerkUsers[id], verification: { status: "verified" } }], firstName: null, lastName: null }),
    },
  },
  r2: {
    getUploadUrl: async (key) => `https://upload.example/${key}`,
    getDownloadUrl: async (key) => `https://files.example/${key}`,
    putObject: async () => {},
    deleteObject: async () => {},
  },
});
const as = (who) => {
  signedIn = who;
  return request(app);
};

async function resetDatabase() {
  await prisma.delivery.deleteMany();
  await prisma.dailyJobRun.deleteMany();
  await prisma.portalChange.deleteMany();
  await prisma.portalConsent.deleteMany();
  await prisma.portalAccess.deleteMany();
  await prisma.portalLink.deleteMany();
  await prisma.maintenanceStatusChange.deleteMany();
  await prisma.maintenanceRequest.deleteMany();
  await prisma.chargeQuestion.deleteMany();
  await prisma.tenantNotice.deleteMany();
  await prisma.leaseTenantDocument.deleteMany();
  await prisma.leaseClause.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("notifications", () => {
  let landlord;
  let property;
  let lease;
  let ana;
  let ben;

  async function connect(who, firstName) {
    const { body } = await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link`);
    const res = await as(who).post(`/api/portal/join/${body.link.token}`).send({ firstName, lastName: "Lopez", consented: true });
    expect(res.status).toBe(201);
    return res.body;
  }

  beforeEach(async () => {
    await resetDatabase();
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Town", state: "CO", zip: "80530" } });
    ana = await connect("clerk_ana", "Ana");
    ben = await connect("clerk_ben", "Ben");
    lease = await prisma.lease.create({
      data: { userId: landlord.id, propertyId: property.id, startDate: new Date("2026-01-01"), endDate: new Date("2099-12-31"), monthlyRent: 0, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", documentKey: "leases/x/signed.pdf" },
    });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ben.tenantId, role: "CO_TENANT" } });
    await prisma.tenant.updateMany({ where: { id: { in: [ana.tenantId, ben.tenantId] } }, data: { applicationStatus: "APPROVED" } });
  });
  afterAll(resetDatabase);

  it("tells the landlord about a new prospect, keeps it under To do until it's handled, and lists it in the bell", async () => {
    const bell = (await as("clerk_landlord").get("/api/notifications")).body;
    expect(bell.unread).toBe(2);
    expect(bell.items.map((n) => n.kind)).toEqual(["PROSPECT_JOINED", "PROSPECT_JOINED"]);
    expect(bell.items[1]).toMatchObject({ title: "Ana Lopez connected through the portal link for 123 Main St.", link: `/tenants/${ana.tenantId}`, read: false });

    // Approved in beforeEach, so nothing is waiting: an action kind never shows under New.
    const needs = (await as("clerk_landlord").get("/api/notifications/needs-attention")).body;
    expect(needs).toEqual({ todo: [], news: [] });

    // A new pending prospect is To do until approved.
    await prisma.tenant.update({ where: { id: ana.tenantId }, data: { applicationStatus: "PENDING" } });
    const todo = (await as("clerk_landlord").get("/api/notifications/needs-attention")).body.todo;
    expect(todo).toEqual([expect.objectContaining({ kind: "PROSPECT", text: "Ana Lopez connected through the portal link: approve or reject them.", link: `/tenants/${ana.tenantId}` })]);
    // Scoped to a tenant page, a property page, and not on another tenant's.
    expect((await as("clerk_landlord").get(`/api/notifications/needs-attention?tenantId=${ana.tenantId}`)).body.todo).toHaveLength(1);
    expect((await as("clerk_landlord").get(`/api/notifications/needs-attention?propertyId=${property.id}`)).body.todo).toHaveLength(1);
    expect((await as("clerk_landlord").get(`/api/notifications/needs-attention?tenantId=${ben.tenantId}`)).body.todo).toHaveLength(0);

    // Reading in the bell.
    const after = (await as("clerk_landlord").post("/api/notifications/read").send({ ids: [bell.items[0].id] })).body;
    expect(after.unread).toBe(1);
    expect((await as("clerk_landlord").post("/api/notifications/read").send({ all: true })).body.unread).toBe(0);
    expect((await as("clerk_landlord").post("/api/notifications/read").send({})).status).toBe(400);
  });

  it("puts a notice, a question and a repair from the portal under the landlord's To do, and they leave once handled", async () => {
    const base = `/api/portal/rentals/${ana.accessId}/leases/${lease.id}`;
    const day = new Date().toISOString().slice(0, 10);
    const later = new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10);
    expect((await as("clerk_ana").post(`${base}/notices`).send({ everyone: true, givenOn: day, moveOutOn: later })).status).toBe(201);
    expect((await as("clerk_ana").post(`${base}/questions`).send({ kind: "RENT", ref: "2026-02-01", question: "I paid this on the 1st." })).status).toBe(201);
    expect((await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/repairs`).send({ title: "Water heater out", location: "Basement", urgency: "EMERGENCY", entryAllowed: true })).status).toBe(201);

    const todo = (await as("clerk_landlord").get("/api/notifications/needs-attention")).body.todo;
    // The emergency first, then oldest first.
    expect(todo.map((t) => t.kind)).toEqual(["REPAIR", "NOTICE", "QUESTION"]);
    expect(todo[0]).toMatchObject({ text: "Emergency repair request from the tenant: Water heater out.", link: `/maintenance?propertyId=${property.id}` });
    expect(todo[1]).toMatchObject({ text: "Ana Lopez gave notice to move out: answer it.", link: `/leases/${lease.id}#tenant-notices` });
    // A lease page shows what's about the lease, not the home's repairs.
    expect((await as("clerk_landlord").get(`/api/notifications/needs-attention?leaseId=${lease.id}`)).body.todo.map((t) => t.kind)).toEqual(["NOTICE", "QUESTION"]);

    // Each also told the landlord once, in the bell; the emergency and the notice by e-mail at once.
    const kinds = (await as("clerk_landlord").get("/api/notifications")).body.items.map((n) => n.kind);
    expect(kinds).toEqual(expect.arrayContaining(["REPAIR_EMERGENCY", "NOTICE_GIVEN", "CHARGE_QUESTION"]));
    const mail = await prisma.delivery.findMany({ where: { userId: landlord.id, channel: "EMAIL" }, orderBy: { createdAt: "asc" } });
    expect(mail.map((d) => d.subject)).toEqual(["Ana Lopez gave notice to move out.", "Emergency repair request from Ana Lopez: Water heater out."]);
    // Nothing reaches anyone in tests: it stays in the outbox.
    expect(mail.every((d) => d.status === "OUTBOX" && d.toAddress === "landlord@example.com" && !d.sentTo)).toBe(true);

    // Handled: the question answered, the repair started, the notice answered.
    const q = await prisma.chargeQuestion.findFirst();
    await as("clerk_landlord").put(`/api/leases/${lease.id}/charge-questions/${q.id}/answer`).send({ answer: "Found it." });
    await prisma.maintenanceRequest.updateMany({ data: { status: "IN_PROGRESS" } });
    const n = await prisma.tenantNotice.findFirst();
    const answered = await as("clerk_landlord").put(`/api/leases/${lease.id}/tenant-notices/${n.id}/response`).send({ response: "ACKNOWLEDGED" });
    const word = answered.status < 300 ? "acknowledged" : "accepted";
    if (answered.status >= 300) expect((await as("clerk_landlord").put(`/api/leases/${lease.id}/tenant-notices/${n.id}/response`).send({ response: "ACCEPTED" })).status).toBeLessThan(300);
    expect((await as("clerk_landlord").get("/api/notifications/needs-attention")).body.todo).toEqual([]);

    // Ana hears both answers; Ben (the household) hears the question's answer but not her notice's.
    const anaNews = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body.needsAttention.news.map((x) => x.kind);
    expect(anaNews.sort()).toEqual(["NOTICE_ANSWERED", "QUESTION_ANSWERED"]);
    const benNews = (await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body.needsAttention.news.map((x) => x.kind);
    expect(benNews).toEqual(["QUESTION_ANSWERED"]);
    // The tenant's e-mail goes "[owner] via Steinoak": kept in the outbox for Ana's address.
    expect(await prisma.delivery.count({ where: { toAddress: "ana@example.com", subject: `Your landlord ${word} your notice to move out.` } })).toBe(1);
  });

  it("tells the tenants when a document is given, once, only on a lease they can see", async () => {
    const put = (body) => as("clerk_landlord").put(`/api/leases/${lease.id}/tenant-documents/parking-rules-co`).send(body);
    expect((await put({ givenOn: "2026-01-01" })).status).toBe(200);
    // Saved again: no second notification.
    await put({ givenOn: "2026-01-02" });
    const news = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body.needsAttention.news;
    expect(news.filter((x) => x.kind === "DOCUMENT_GIVEN")).toEqual([expect.objectContaining({ link: `/portal/rentals/${ana.accessId}#documents` })]);
    expect(await prisma.notification.count({ where: { kind: "DOCUMENT_GIVEN" } })).toBe(2); // Ana and Ben

    // A draft lease the tenants can't see tells no one.
    await prisma.notification.deleteMany({ where: { kind: "DOCUMENT_GIVEN" } });
    await prisma.leaseTenantDocument.deleteMany();
    await prisma.lease.update({ where: { id: lease.id }, data: { stage: "DRAFT", documentKey: null } });
    expect((await put({ givenOn: "2026-01-01" })).status).toBe(200);
    expect(await prisma.notification.count({ where: { kind: "DOCUMENT_GIVEN" } })).toBe(0);
  });

  it("e-mails by each kind's timing and the landlord's settings, and sends one daily summary", async () => {
    const settings = (await as("clerk_landlord").get("/api/notifications/settings")).body.settings;
    expect(settings.find((s) => s.kind === "CHARGE_QUESTION")).toMatchObject({ email: "SUMMARY", default: "SUMMARY" });
    expect(settings.some((s) => s.kind === "NOTICE_ANSWERED" || s.kind === "TEST")).toBe(false);
    expect((await as("clerk_landlord").put("/api/notifications/settings").send({ kind: "CHARGE_QUESTION", email: "SOMETIMES" })).status).toBe(400);
    expect((await as("clerk_landlord").put("/api/notifications/settings").send({ kind: "NOTICE_ANSWERED", email: "OFF" })).status).toBe(400);
    // The notice: e-mailed at once by default; turned off, it's only in the bell.
    await as("clerk_landlord").put("/api/notifications/settings").send({ kind: "NOTICE_GIVEN", email: "OFF" });
    // The question: in the summary by default; asked for at once instead.
    await as("clerk_landlord").put("/api/notifications/settings").send({ kind: "DETAILS_SAVED", email: "IMMEDIATE" });

    const base = `/api/portal/rentals/${ana.accessId}/leases/${lease.id}`;
    const day = new Date().toISOString().slice(0, 10);
    const later = new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10);
    await as("clerk_ana").post(`${base}/notices`).send({ everyone: true, givenOn: day, moveOutOn: later });
    await as("clerk_ana").post(`${base}/questions`).send({ kind: "RENT", ref: "2026-02-01", question: "?" });
    await as("clerk_ana").put(`/api/portal/rentals/${ana.accessId}/details`).send({ phone: "555-0100" });
    await as("clerk_ana").put(`/api/portal/rentals/${ana.accessId}/details`).send({ phone: "555-0101" });

    const subjects = async () => (await prisma.delivery.findMany({ where: { userId: landlord.id, channel: "EMAIL" }, orderBy: { createdAt: "asc" } })).map((d) => d.subject);
    // One "updated their details" a day, e-mailed at once; no notice e-mail.
    expect(await subjects()).toEqual(["Ana Lopez updated their details in the portal."]);

    // The daily job: before the hour it waits; then one summary with the question and the prospects; never twice a day.
    const morning = new Date();
    morning.setHours(3, 0, 0, 0);
    expect(await runDailyJob(morning)).toBeNull();
    // Just after now, and at or after the summary hour (7 AM).
    const noon = new Date(Date.now() + 60000);
    if (noon.getHours() < 7) noon.setHours(7, 0, 0, 0);
    expect(await runDailyJob(noon)).toEqual({ reminders: 0, summaries: 1 });
    expect(await runDailyJob(noon)).toBeNull();
    const summary = await prisma.delivery.findFirst({ where: { summary: true } });
    expect(summary.subject).toBe("Your daily summary: 3 new items");
    expect(summary.text).toMatch(/Ana Lopez asked about Rent for the period from February 1, 2026/);
    expect(summary.text).not.toMatch(/gave notice/);
    // Nothing is in it twice.
    const again = new Date(noon.getTime() + 86400000);
    expect(await runDailyJob(again)).toEqual({ reminders: 0, summaries: 0 });
  });

  it("keeps a tenant's settings on or off by group, and New shows once", async () => {
    expect((await as("clerk_ana").get("/api/portal/notifications/settings")).body.settings).toEqual([
      { kind: "TENANT_UPDATES", label: "Updates from your landlord", on: true },
      { kind: "TENANT_REMINDERS", label: "Reminders", on: true },
    ]);
    expect((await as("clerk_ana").put("/api/portal/notifications/settings").send({ kind: "CHARGE_QUESTION", on: false })).status).toBe(400);
    await as("clerk_ana").put("/api/portal/notifications/settings").send({ kind: "TENANT_UPDATES", on: false });
    const anaUser = await prisma.user.findFirst({ where: { email: "ana@example.com" } });
    await notify({ userId: anaUser.id, kind: "NOTICE_ANSWERED", title: "Your landlord accepted your notice to move out.", leaseId: lease.id });
    // Off: in the bell and the banner, but no e-mail.
    expect(await prisma.delivery.count({ where: { toAddress: "ana@example.com" } })).toBe(0);
    const page = () => as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`).then((r) => r.body.needsAttention.news);
    const news = await page();
    expect(news).toHaveLength(1);
    expect((await as("clerk_ana").post("/api/portal/notifications/seen").send({ ids: news.map((x) => x.id) })).status).toBe(204);
    expect(await page()).toEqual([]);
    // Still in the bell, unread.
    expect((await as("clerk_ana").get("/api/portal/notifications")).body).toMatchObject({ unread: 1 });
    // A tenant account can't reach the landlord's routes or the outbox.
    expect((await as("clerk_ana").get("/api/notifications")).status).toBe(403);
    expect((await as("clerk_ana").get("/api/dev/outbox")).status).toBe(403);
  });

  it("dedupes one event, and keeps the outbox for development", async () => {
    const a = await notify({ userId: landlord.id, kind: "TEST", title: "Hello", dedupeKey: "x" });
    const b = await notify({ userId: landlord.id, kind: "TEST", title: "Hello", dedupeKey: "x" });
    expect(b.id).toBe(a.id);
    await expect(notify({ userId: landlord.id, kind: "NOPE", title: "?" })).rejects.toThrow(/Unknown notification kind/);
    const outbox = (await as("clerk_landlord").get("/api/dev/outbox")).body;
    expect(outbox.sendsCopies).toBe(false);
    expect(outbox.deliveries.some((d) => d.subject === "Hello")).toBe(true);
    expect((await as("clerk_landlord").post("/api/dev/outbox/test")).status).toBe(201);
    // Another landlord sees none of this landlord's notifications.
    await prisma.user.create({ data: { clerkId: "clerk_other", email: "other@example.com" } });
    expect((await as("clerk_other").get("/api/notifications")).body.unread).toBe(0);
  });
});
