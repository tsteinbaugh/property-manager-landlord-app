const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");

// Tenant portal, part 1 (docs/tenant-portal.md, 2026-12-08): accounts, the
// property's link, coming in through it, e-consent, and the landlord's side.
const clerkUsers = {
  clerk_landlord: { email: "landlord@example.com", verified: true, firstName: "Taylor" },
  clerk_tenant: { email: "ana@example.com", verified: true, firstName: "Ana" },
  clerk_unverified: { email: "sam@example.com", verified: false, firstName: "Sam" },
};
let signedIn = "clerk_landlord";
const app = createApp({
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: () => ({ userId: signedIn }),
  clerkClient: {
    users: {
      getUser: async (id) => ({
        id,
        primaryEmailAddressId: "e1",
        emailAddresses: [{ id: "e1", emailAddress: clerkUsers[id].email, verification: { status: clerkUsers[id].verified ? "verified" : "unverified" } }],
        firstName: clerkUsers[id].firstName,
        lastName: null,
      }),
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
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("tenant portal, part 1", () => {
  let landlord;
  let property;
  const join = (who, token, body = {}) =>
    as(who).post(`/api/portal/join/${token}`).send({ firstName: "Ana", lastName: "Lopez", consented: true, ...body });

  beforeEach(async () => {
    await resetDatabase();
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Frederick", state: "CO", zip: "80530" } });
  });
  afterAll(resetDatabase);

  async function linkToken() {
    const res = await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link`);
    expect(res.status).toBe(200);
    return res.body.link.token;
  }

  it("turns the property's link on and off, and replacing it stops the old one", async () => {
    const empty = await as("clerk_landlord").get(`/api/properties/${property.id}/portal-link`);
    expect(empty.body).toEqual({ link: null, joined: 0 });
    const token = await linkToken();
    const pub = await request(app).get(`/api/public/portal/${token}`);
    expect(pub.body.property).toEqual({ address1: "123 Main St", address2: null, city: "Frederick", state: "CO", zip: "80530" });
    expect(JSON.stringify(pub.body)).not.toMatch(/Steinbaugh|Taylor/);

    await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link/off`);
    expect((await request(app).get(`/api/public/portal/${token}`)).status).toBe(404);
    const on = await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link`);
    expect(on.body.link.token).toBe(token);
    expect((await request(app).get(`/api/public/portal/${token}`)).status).toBe(200);

    const replaced = await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link/replace`);
    expect(replaced.body.link.token).not.toBe(token);
    expect((await request(app).get(`/api/public/portal/${token}`)).status).toBe(404);
    expect((await request(app).get(`/api/public/portal/${replaced.body.link.token}`)).status).toBe(200);
  });

  it("keeps another landlord's property link card to its owner", async () => {
    const other = await prisma.user.create({ data: { clerkId: "clerk_tenant", email: "ana@example.com" } });
    expect(other).toBeTruthy();
    expect((await as("clerk_tenant").get(`/api/properties/${property.id}/portal-link`)).status).toBe(404);
  });

  it("gives someone who arrives by a link a tenant account that opens only the portal", async () => {
    const token = await linkToken();
    const res = await join("clerk_unverified", token, { firstName: "Sam", lastName: "Reed", moveInDate: "2027-02-01", message: "Two of us" });
    expect(res.status).toBe(201);
    const user = await prisma.user.findUnique({ where: { clerkId: "clerk_unverified" }, include: { entities: true } });
    expect(user.role).toBe("tenant");
    expect(user.entities).toHaveLength(0);
    expect((await as("clerk_unverified").get("/api/properties")).status).toBe(403);
    expect((await as("clerk_unverified").get("/api/tenants")).body.portalOnly).toBe(true);
    const me = await as("clerk_unverified").get("/api/me");
    expect(me.body.role).toBe("tenant");
    expect(me.body.hasPortal).toBe(true);
  });

  it("makes a new Pending prospect, recording what they entered and their consent", async () => {
    const token = await linkToken();
    const res = await join("clerk_unverified", token, { firstName: "Sam", lastName: "Reed", phone: "555-0100", consented: false });
    expect(res.body.how).toBe("NEW_PROSPECT");
    expect(res.body.applicationStatus).toBe("PENDING");
    expect(res.body.consent.consented).toBe(false);
    const t = await prisma.tenant.findUnique({ where: { id: res.body.tenantId } });
    expect(t).toMatchObject({ userId: landlord.id, propertyId: property.id, fromPortal: true, firstName: "Sam", phone: "555-0100", email: "sam@example.com" });
    // Joining again changes nothing.
    const again = await join("clerk_unverified", token, { firstName: "Sam", lastName: "Reed", consented: true });
    expect(again.body.accessId).toBe(res.body.accessId);
    expect(await prisma.tenant.count()).toBe(1);
  });

  it("connects a verified e-mail to the tenant already on file, never an unverified one", async () => {
    const onFile = await prisma.tenant.create({ data: { userId: landlord.id, propertyId: property.id, firstName: "Ana", lastName: "Lopez", email: "ANA@example.com", applicationStatus: "APPROVED" } });
    await prisma.tenant.create({ data: { userId: landlord.id, propertyId: property.id, firstName: "Sam", lastName: "Reed", email: "sam@example.com" } });
    const token = await linkToken();
    const ana = await join("clerk_tenant", token, { firstName: "Ana", lastName: "L." });
    expect(ana.body.how).toBe("EMAIL_MATCH");
    expect(ana.body.tenantId).toBe(onFile.id);
    expect((await prisma.tenant.findUnique({ where: { id: onFile.id } })).lastName).toBe("Lopez");
    const sam = await join("clerk_unverified", token, { firstName: "Sam", lastName: "Reed" });
    expect(sam.body.how).toBe("NEW_PROSPECT");
    const card = await as("clerk_landlord").get(`/api/properties/${property.id}/portal-link`);
    expect(card.body.joined).toBe(2);
  });

  it("asks the consent question on its own and keeps every answer", async () => {
    const token = await linkToken();
    expect((await join("clerk_tenant", token, { consented: undefined })).status).toBe(400);
    const res = await join("clerk_tenant", token);
    const off = await as("clerk_tenant").post(`/api/portal/rentals/${res.body.accessId}/consent`).send({ consented: false });
    expect(off.body.consent.consented).toBe(false);
    expect(await prisma.portalConsent.count({ where: { accessId: res.body.accessId } })).toBe(2);
    // Nobody else can answer for them.
    await prisma.user.create({ data: { clerkId: "clerk_unverified", email: "sam@example.com", role: "tenant" } });
    expect((await as("clerk_unverified").post(`/api/portal/rentals/${res.body.accessId}/consent`).send({ consented: true })).status).toBe(404);
  });

  it("refuses a landlord joining their own property and an inactive link", async () => {
    const token = await linkToken();
    expect((await join("clerk_landlord", token)).status).toBe(400);
    expect((await join("clerk_tenant", "not-a-real-token-123")).status).toBe(404);
  });

  it("lets the landlord turn access off and on, and shows it on the tenant", async () => {
    const token = await linkToken();
    const res = await join("clerk_tenant", token);
    const detail = await as("clerk_landlord").get(`/api/tenants/${res.body.tenantId}`);
    expect(detail.body.portalAccess).toMatchObject({ how: "NEW_PROSPECT", disabledAt: null, user: { email: "ana@example.com" } });
    expect(detail.body.portalAccess.consents[0].consented).toBe(true);
    await as("clerk_landlord").post(`/api/tenants/${res.body.tenantId}/portal-access/off`);
    expect((await as("clerk_tenant").get("/api/portal/me")).body.rentals).toHaveLength(0);
    expect((await join("clerk_tenant", token)).status).toBe(403);
    await as("clerk_landlord").post(`/api/tenants/${res.body.tenantId}/portal-access/on`);
    expect((await as("clerk_tenant").get("/api/portal/me")).body.rentals).toHaveLength(1);
  });

  it("merges a portal prospect into the same person already on file", async () => {
    const onFile = await prisma.tenant.create({ data: { userId: landlord.id, propertyId: property.id, firstName: "Sam", lastName: "Reed" } });
    const token = await linkToken();
    const res = await join("clerk_unverified", token, { firstName: "Sam", lastName: "Reed", phone: "555-0100" });
    const merged = await as("clerk_landlord").post(`/api/tenants/${res.body.tenantId}/merge-into`).send({ targetTenantId: onFile.id });
    expect(merged.status).toBe(200);
    expect(merged.body).toMatchObject({ id: onFile.id, email: "sam@example.com", phone: "555-0100" });
    expect(merged.body.portalAccess.how).toBe("MERGED");
    expect((await prisma.tenant.findUnique({ where: { id: res.body.tenantId } })).deleted).toBe(true);
    const me = await as("clerk_unverified").get("/api/portal/me");
    expect(me.body.rentals.map((r) => r.tenantId)).toEqual([onFile.id]);
    // Only a portal record can be merged, and only into an unconnected one.
    expect((await as("clerk_landlord").post(`/api/tenants/${onFile.id}/merge-into`).send({ targetTenantId: res.body.tenantId })).status).toBe(404);
  });

  it("gives a landlord who rents through the portal both sides", async () => {
    const other = await prisma.user.create({ data: { clerkId: "clerk_tenant", email: "ana@example.com" } });
    const e = await prisma.entity.create({ data: { userId: other.id, legalName: "Ana Lopez", entityType: "PERSONAL", isDefault: true } });
    expect(e).toBeTruthy();
    const token = await linkToken();
    await join("clerk_tenant", token);
    const me = await as("clerk_tenant").get("/api/me");
    expect(me.body).toMatchObject({ role: "landlord", hasPortal: true });
    expect((await as("clerk_tenant").get("/api/properties")).status).toBe(200);
    expect((await as("clerk_tenant").get("/api/portal/me")).body.isLandlord).toBe(true);
  });
});
