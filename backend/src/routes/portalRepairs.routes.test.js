const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");

// Tenant portal, part 4 (docs/tenant-portal.md, 2026-12-09): repair requests.
const clerkUsers = {
  clerk_landlord: "landlord@example.com",
  clerk_ana: "ana@example.com",
  clerk_ben: "ben@example.com",
};
let signedIn = "clerk_landlord";
const downloads = [];
const app = createApp({
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: () => ({ userId: signedIn }),
  clerkClient: {
    users: {
      getUser: async (id) => ({
        id,
        primaryEmailAddressId: "e1",
        emailAddresses: [{ id: "e1", emailAddress: clerkUsers[id], verification: { status: "verified" } }],
        firstName: null,
        lastName: null,
      }),
    },
  },
  r2: {
    getUploadUrl: async (key) => `https://upload.example/${key}`,
    getDownloadUrl: async (key, name) => {
      downloads.push({ key, name });
      return `https://files.example/${key}`;
    },
  },
});
const as = (who) => {
  signedIn = who;
  return request(app);
};

async function resetDatabase() {
  await prisma.portalConsent.deleteMany();
  await prisma.portalAccess.deleteMany();
  await prisma.portalLink.deleteMany();
  await prisma.maintenanceRequest.deleteMany();
  await prisma.leaseSettlement.deleteMany();
  await prisma.income.deleteMany();
  await prisma.deposit.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("tenant portal, part 4: repairs", () => {
  let landlord;
  let property;
  let ana;
  let ben;
  const url = (a, rest = "") => `/api/portal/rentals/${a.accessId}${rest}`;

  async function connect(who, firstName) {
    const { body } = await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link`);
    const res = await as(who).post(`/api/portal/join/${body.link.token}`).send({ firstName, lastName: "Lopez", consented: true });
    expect(res.status).toBe(201);
    return res.body;
  }

  beforeEach(async () => {
    await resetDatabase();
    downloads.length = 0;
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({
      data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Frederick", state: "CO", zip: "80530", facts: { emergencyPhone: "970-555-0199" } },
    });
    ana = await connect("clerk_ana", "Ana");
    ben = await connect("clerk_ben", "Ben");
    const lease = await prisma.lease.create({
      data: { userId: landlord.id, propertyId: property.id, startDate: new Date("2026-01-01"), endDate: new Date("2099-12-31"), monthlyRent: 1500, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", signedAt: new Date("2025-12-20"), documentKey: "leases/x/signed.pdf" },
    });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ana.tenantId, role: "PRIMARY" } });
  });
  afterAll(resetDatabase);

  it("sends a request that lands on the landlord's Maintenance page, and shows its status", async () => {
    let res = await as("clerk_ana").get(url(ana, "/repairs"));
    expect(res.body).toMatchObject({ canAsk: true, emergencyPhone: "970-555-0199", repairs: [] });
    expect((await as("clerk_ana").post(url(ana, "/repairs")).send({ title: "Sink leaks" })).status).toBe(400);
    res = await as("clerk_ana")
      .post(url(ana, "/repairs"))
      .send({ title: "Sink leaks", location: "Kitchen", description: "Under the sink", urgency: "URGENT", entryAllowed: true, entryTimes: "Weekdays after 3" });
    expect(res.status).toBe(201);
    const id = res.body.repair.id;
    expect(res.body.repair).toMatchObject({ status: "OPEN", urgency: "URGENT", entryAllowed: true, photos: [] });
    // The day sent is the tenant's own day, within a day of the server's.
    const today = new Date().toISOString().slice(0, 10);
    expect(res.body.repair.sentOn).toBe(today);
    const odd = await as("clerk_ana").post(url(ana, "/repairs")).send({ title: "Odd date", urgency: "ROUTINE", today: "2001-01-01" });
    expect(odd.body.repair.sentOn).toBe(today);
    await prisma.maintenanceRequest.delete({ where: { id: odd.body.repair.id } });

    const mine = (await as("clerk_landlord").get(`/api/maintenance-requests/${id}`)).body;
    expect(mine).toMatchObject({ propertyId: property.id, tenantId: ana.tenantId, title: "Sink leaks", location: "Kitchen", urgency: "URGENT", entryTimes: "Weekdays after 3", status: "OPEN" });
    expect(mine.portalAccessId).toBe(ana.accessId);

    // The landlord moves it along; the tenant sees the status, not the landlord's notes.
    await as("clerk_landlord").put(`/api/maintenance-requests/${id}`).send({ status: "IN_PROGRESS", notes: "Plumber Tuesday, $180 quote" });
    res = await as("clerk_ana").get(url(ana, "/repairs"));
    expect(res.body.repairs[0].status).toBe("IN_PROGRESS");
    expect(res.body.repairs[0].history.map((h) => h.status)).toEqual(["OPEN", "IN_PROGRESS"]);
    expect(JSON.stringify(res.body)).not.toMatch(/Plumber/);
  });

  it("adds the tenant's photos, which only they and the landlord see", async () => {
    const id = (await as("clerk_ana").post(url(ana, "/repairs")).send({ title: "Window cracked", urgency: "ROUTINE" })).body.repair.id;
    expect((await as("clerk_ana").post(url(ana, `/repairs/${id}/photos/upload-url`)).send({ fileName: "a.pdf", contentType: "application/pdf" })).status).toBe(400);
    const { key } = (await as("clerk_ana").post(url(ana, `/repairs/${id}/photos/upload-url`)).send({ fileName: "crack.jpg", contentType: "image/jpeg" })).body;
    expect(key).toMatch(new RegExp(`^maintenance-requests/${id}/tenant-`));
    expect((await as("clerk_ana").post(url(ana, `/repairs/${id}/photos/confirm`)).send({ key: `maintenance-requests/${id}/other.jpg`, fileName: "x.jpg" })).status).toBe(400);
    const res = await as("clerk_ana").post(url(ana, `/repairs/${id}/photos/confirm`)).send({ key, fileName: "crack.jpg" });
    expect(res.body.repair.photos).toEqual([expect.objectContaining({ fileName: "crack.jpg" })]);
    // A landlord's own file on the request isn't shown to the tenant.
    await prisma.maintenanceRequestDocument.create({ data: { maintenanceRequestId: id, fileName: "invoice.pdf", documentKey: `maintenance-requests/${id}/inv.pdf` } });
    const shown = (await as("clerk_ana").get(url(ana, "/repairs"))).body.repairs[0].photos;
    expect(shown.map((p) => p.fileName)).toEqual(["crack.jpg"]);
    expect((await as("clerk_ana").get(url(ana, `/repairs/${id}/photos/${shown[0].id}`))).body.url).toContain(key);

    // Another tenant can't see, add to or download from it.
    expect((await as("clerk_ben").get(url(ben, "/repairs"))).body.repairs).toEqual([]);
    expect((await as("clerk_ben").post(url(ben, `/repairs/${id}/photos/upload-url`)).send({ fileName: "b.jpg", contentType: "image/jpeg" })).status).toBe(404);
    expect((await as("clerk_ben").get(url(ben, `/repairs/${id}/photos/${shown[0].id}`))).status).toBe(404);
    expect((await as("clerk_ben").get(`/api/portal/rentals/${ana.accessId}/repairs`)).status).toBe(404);
  });

  it("takes requests only from someone on a current lease", async () => {
    // Ben has no lease here.
    const res = await as("clerk_ben").get(url(ben, "/repairs"));
    expect(res.body.canAsk).toBe(false);
    expect((await as("clerk_ben").post(url(ben, "/repairs")).send({ title: "Door", urgency: "ROUTINE" })).status).toBe(403);
    // A tenant can't reach the landlord's maintenance routes.
    expect((await as("clerk_ana").get("/api/maintenance-requests")).status).toBe(403);
  });
});
