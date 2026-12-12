const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { checkDeliveries } = require("../lib/deliveryStatus");

// Notifications, part 2 (docs/notifications.md, 2026-12-11): what the landlord
// does that the tenant hears about, the portal invite e-mail, the landlord's
// phone alerts (kept in the outbox; ntfy in development) and bounce checks.
const clerkUsers = { clerk_landlord: "landlord@example.com", clerk_ana: "ana@example.com", clerk_ben: "ben@example.com" };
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
  await prisma.tenantNotice.deleteMany();
  await prisma.inspectionReview.deleteMany();
  await prisma.inspection.deleteMany();
  await prisma.moveInBasicsForm.deleteMany();
  await prisma.leaseClause.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.appliance.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("notifications, part 2", () => {
  let landlord;
  let entity;
  let property;
  let lease;
  let ana;
  let ben;
  const bell = async (who) => (await as(who).get(who === "clerk_landlord" ? "/api/notifications" : "/api/portal/notifications")).body;
  const kinds = async (who) => (await bell(who)).items.map((n) => n.kind);

  async function connect(who, firstName) {
    const { body } = await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link`);
    const res = await as(who).post(`/api/portal/join/${body.link.token}`).send({ firstName, lastName: "Lopez", consented: true });
    expect(res.status).toBe(201);
    return res.body;
  }

  beforeEach(async () => {
    await resetDatabase();
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Town", state: "CO", zip: "80530" } });
    ana = await connect("clerk_ana", "Ana");
    ben = await connect("clerk_ben", "Ben");
    lease = await prisma.lease.create({
      data: { userId: landlord.id, propertyId: property.id, startDate: new Date("2026-01-01"), endDate: new Date("2099-12-31"), monthlyRent: 1500, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", documentKey: "leases/x/signed.pdf" },
    });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ben.tenantId, role: "CO_TENANT" } });
    await prisma.tenant.updateMany({ where: { id: { in: [ana.tenantId, ben.tenantId] } }, data: { applicationStatus: "APPROVED" } });
  });
  afterAll(resetDatabase);

  it("tells only the tenant who asked when their repair request's status changes, once per change", async () => {
    const asked = await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/repairs`).send({ title: "Leaking faucet", location: "Kitchen", urgency: "ROUTINE", entryAllowed: true });
    expect(asked.status).toBe(201);
    const repair = await prisma.maintenanceRequest.findFirst({ where: { portalAccessId: ana.accessId } });

    expect((await as("clerk_landlord").put(`/api/maintenance-requests/${repair.id}`).send({ status: "IN_PROGRESS" })).status).toBe(200);
    let items = (await bell("clerk_ana")).items.filter((n) => n.kind === "REPAIR_UPDATED");
    expect(items).toEqual([expect.objectContaining({ title: 'Your repair request "Leaking faucet" is being worked on.', link: `/portal/rentals/${ana.accessId}/repairs` })]);
    expect(await kinds("clerk_ben")).not.toContain("REPAIR_UPDATED");

    // The same status again isn't a change; a new one is.
    await as("clerk_landlord").put(`/api/maintenance-requests/${repair.id}`).send({ status: "IN_PROGRESS", notes: "Plumber booked" });
    await as("clerk_landlord").put(`/api/maintenance-requests/${repair.id}`).send({ status: "CLOSED" });
    items = (await bell("clerk_ana")).items.filter((n) => n.kind === "REPAIR_UPDATED");
    expect(items.map((n) => n.title)).toEqual(['Your repair request "Leaking faucet" is done.', 'Your repair request "Leaking faucet" is being worked on.']);
    // News: it shows once in Needs attention's New on the rental page.
    const rental = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body;
    expect(rental.needsAttention.news.map((n) => n.kind)).toContain("REPAIR_UPDATED");

    // A tenant whose access is off hears nothing.
    await prisma.portalAccess.update({ where: { id: ana.accessId }, data: { disabledAt: new Date() } });
    await as("clerk_landlord").put(`/api/maintenance-requests/${repair.id}`).send({ status: "OPEN" });
    expect(await prisma.notification.count({ where: { kind: "REPAIR_UPDATED" } })).toBe(2);
  });

  it("tells the tenant the landlord's answer to a request, and that a paper copy was sent", async () => {
    expect((await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/requests`).send({ kind: "NAME", firstName: "Ana", lastName: "Smith", reason: "Married" })).status).toBeLessThan(300);
    expect((await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/requests`).send({ kind: "PAPER_COPY", what: "the lease" })).status).toBeLessThan(300);
    const [name, paper] = await Promise.all(["NAME", "PAPER_COPY"].map((kind) => prisma.portalChange.findFirst({ where: { tenantId: ana.tenantId, kind } })));

    await as("clerk_landlord").post(`/api/tenants/${ana.tenantId}/portal-requests/${name.id}/decline`);
    await as("clerk_landlord").post(`/api/tenants/${ana.tenantId}/portal-requests/${paper.id}/approve`);
    const items = (await bell("clerk_ana")).items.filter((n) => n.kind === "REQUEST_ANSWERED");
    expect(items.map((n) => n.title).sort()).toEqual(["Your landlord declined your request to change your name.", "Your landlord sent the paper copy you asked for (the lease)."]);
    expect(await kinds("clerk_ben")).not.toContain("REQUEST_ANSWERED");
  });

  it("asks the other tenants when one says everyone is moving out", async () => {
    const day = new Date().toISOString().slice(0, 10);
    const later = new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10);
    expect((await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/leases/${lease.id}/notices`).send({ everyone: true, givenOn: day, moveOutOn: later })).status).toBe(201);

    const ask = (await bell("clerk_ben")).items.find((n) => n.kind === "COTENANT_NOTICE_ASK");
    expect(ask).toMatchObject({ link: `/portal/rentals/${ben.accessId}#moving-out` });
    expect(ask.title).toMatch(/^Ana Lopez gave notice that everyone is moving out .+: are you moving out too\?$/);
    expect(await kinds("clerk_ana")).not.toContain("COTENANT_NOTICE_ASK");
    // An action: it waits under To do, not New.
    const rental = (await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body;
    expect(rental.needsAttention.todo.map((t) => t.kind)).toContain("NOTICE");
    expect(rental.needsAttention.news.map((n) => n.kind)).not.toContain("COTENANT_NOTICE_ASK");
  });

  it("tells the household when the landlord gives an inspection or the basics form, never when entering the tenant's part from paper", async () => {
    await prisma.appliance.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: property.id, kind: "refrigerator", location: "Kitchen" } });
    const mine = (rest = "") => `/api/leases/${lease.id}/inspections${rest}`;
    const created = (await as("clerk_landlord").post(mine()).send({ kind: "move-in" })).body;
    for (const i of created.items) await as("clerk_landlord").patch(mine(`/move-in/items/${i.id}`)).send({ condition: "GOOD" });
    expect((await as("clerk_landlord").post(mine("/move-in/review/give")).send({})).status).toBe(200);

    for (const who of ["clerk_ana", "clerk_ben"]) {
      const n = (await bell(who)).items.find((x) => x.kind === "INSPECTION_GIVEN");
      expect(n).toMatchObject({ title: "Your landlord gave you the move-in inspection to review." });
    }

    expect((await as("clerk_landlord").post(`/api/leases/${lease.id}/basics/give`).send({})).status).toBeLessThan(300);
    const titles = (await bell("clerk_ana")).items.filter((x) => x.kind === "INSPECTION_GIVEN").map((x) => x.title);
    expect(titles).toContain("Your landlord gave you the move-in basics form: say whether the water, power, heat and the rest work.");

    // The landlord's reply on the tenants' answers is news; entering the
    // tenants' answers from paper (the response) isn't sent to them.
    const before = await prisma.notification.count({ where: { userId: { not: landlord.id }, kind: { in: ["INSPECTION_GIVEN", "INSPECTION_REPLIED"] } } });
    const insp = (await as("clerk_landlord").get(mine("/move-in"))).body;
    for (const i of insp.items) await as("clerk_landlord").put(mine(`/move-in/review/items/${i.id}`)).send({ verdict: "ACCURATE" });
    const submitted = await as("clerk_landlord").post(mine("/move-in/review/submit")).send({});
    expect(submitted.status).toBe(200);
    expect(await prisma.notification.count({ where: { userId: { not: landlord.id }, kind: { in: ["INSPECTION_GIVEN", "INSPECTION_REPLIED"] } } })).toBe(before);
  });

  it("e-mails a portal invite to a tenant on file, kept in the outbox and listed on their page", async () => {
    const dana = await prisma.tenant.create({ data: { userId: landlord.id, propertyId: property.id, firstName: "Dana", lastName: "Ruiz", email: "dana@example.com", applicationStatus: "APPROVED" } });
    let res = await as("clerk_landlord").post(`/api/tenants/${dana.id}/portal-invite`);
    expect(res.status).toBe(201);
    expect(res.body).toEqual([expect.objectContaining({ to: "dana@example.com", status: "OUTBOX" })]);
    const d = await prisma.delivery.findFirst({ where: { kind: "PORTAL_INVITE" } });
    expect(d).toMatchObject({ tenantId: dana.id, channel: "EMAIL", subject: "Your tenant portal for 123 Main St, Town" });
    const link = await prisma.portalLink.findFirst({ where: { propertyId: property.id, replacedAt: null } });
    expect(d.text).toContain(`/join/${link.token}`);
    expect(d.text).toContain("Steinbaugh Estates LLC invites you");
    expect((await as("clerk_landlord").get(`/api/tenants/${dana.id}/portal-invites`)).body).toHaveLength(1);

    // Already connected, no e-mail on file, the link off, or another landlord's tenant.
    expect((await as("clerk_landlord").post(`/api/tenants/${ana.tenantId}/portal-invite`)).status).toBe(409);
    await prisma.tenant.update({ where: { id: dana.id }, data: { email: null } });
    expect((await as("clerk_landlord").post(`/api/tenants/${dana.id}/portal-invite`)).status).toBe(400);
    await prisma.tenant.update({ where: { id: dana.id }, data: { email: "dana@example.com" } });
    await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link/off`);
    expect((await as("clerk_landlord").post(`/api/tenants/${dana.id}/portal-invite`)).status).toBe(409);
    expect((await as("clerk_ana").post(`/api/tenants/${dana.id}/portal-invite`)).status).toBe(403);
  });

  it("keeps a phone alert for the landlord's Right away items, unless turned off, and never for tenants", async () => {
    const day = new Date().toISOString().slice(0, 10);
    const later = new Date(Date.now() + 90 * 86400000).toISOString().slice(0, 10);
    await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/leases/${lease.id}/notices`).send({ everyone: true, givenOn: day, moveOutOn: later });
    // NOTICE_GIVEN is Right away by default: an e-mail and a phone alert.
    const phone = await prisma.delivery.findMany({ where: { channel: "PHONE" } });
    expect(phone).toEqual([expect.objectContaining({ userId: landlord.id, subject: "Ana Lopez gave notice to move out.", status: "OUTBOX", leaseId: lease.id })]);

    // The setting, and turning it off.
    const settings = (await as("clerk_landlord").get("/api/notifications/settings")).body.settings;
    expect(settings.find((s) => s.kind === "PHONE_ALERTS")).toMatchObject({ on: true });
    expect((await as("clerk_landlord").put("/api/notifications/settings").send({ kind: "PHONE_ALERTS", on: "yes" })).status).toBe(400);
    expect((await as("clerk_landlord").put("/api/notifications/settings").send({ kind: "PHONE_ALERTS", on: false })).status).toBe(200);
    expect((await as("clerk_ana").put("/api/portal/notifications/settings").send({ kind: "PHONE_ALERTS", on: false })).status).toBe(400);
    await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/repairs`).send({ title: "Water heater out", location: "Basement", urgency: "EMERGENCY", entryAllowed: true });
    expect(await prisma.delivery.count({ where: { channel: "PHONE" } })).toBe(1);
    expect(await prisma.delivery.count({ where: { channel: "EMAIL", subject: { contains: "Water heater" } } })).toBe(1);
  });

  it("checks what happened to e-mails and tells the landlord when one to a tenant bounced", async () => {
    const make = (providerId, extra = {}) => prisma.delivery.create({ data: { channel: "EMAIL", toAddress: "ana@example.com", subject: "Your tenant portal", text: "x", status: "SENT", providerId, ...extra } });
    await make("p-bounce", { tenantId: ana.tenantId, kind: "PORTAL_INVITE" });
    await make("p-ok", { userId: (await prisma.portalAccess.findUnique({ where: { id: ben.accessId } })).userId });
    await make("p-old", { tenantId: ana.tenantId, createdAt: new Date(Date.now() - 5 * 86400000) });
    const events = { "p-bounce": "bounced", "p-ok": "delivered" };
    const asked = [];
    const lookup = async (id) => (asked.push(id), events[id]);

    expect(await checkDeliveries(new Date(), { lookup, pause: 0 })).toEqual({ checked: 2, bounced: 1 });
    expect(asked.sort()).toEqual(["p-bounce", "p-ok"]);
    const n = (await bell("clerk_landlord")).items.find((x) => x.kind === "EMAIL_BOUNCED");
    expect(n).toMatchObject({ title: "An e-mail to Ana Lopez couldn't be delivered: give it to them on paper and check their e-mail address.", body: '"Your tenant portal" to ana@example.com' });
    expect((await prisma.delivery.findFirst({ where: { providerId: "p-ok" } })).lastEvent).toBe("delivered");

    // A final event isn't asked about again.
    asked.length = 0;
    expect(await checkDeliveries(new Date(), { lookup, pause: 0 })).toEqual({ checked: 0, bounced: 0 });
    expect(asked).toEqual([]);
  });
});
