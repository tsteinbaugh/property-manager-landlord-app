const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");

// Tenant portal, part 3 (docs/tenant-portal.md, 2026-12-09): My details and
// moving out; what saves right away, and what waits for the landlord.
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
  await prisma.leaseSettlement.deleteMany();
  await prisma.income.deleteMany();
  await prisma.deposit.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("tenant portal, part 3: my details", () => {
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
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Frederick", state: "CO", zip: "80530" } });
    ana = await connect("clerk_ana", "Ana");
    ben = await connect("clerk_ben", "Ben");
  });
  afterAll(resetDatabase);

  it("saves contact details right away and logs each change", async () => {
    const res = await as("clerk_ana").put(url(ana, "/details")).send({ phone: "970-555-0123", emergencyContactName: "Rosa Lopez", rentersInsuranceCoverageAmount: "100000", rentersInsuranceExpirationDate: "2027-06-30" });
    expect(res.status).toBe(200);
    expect(res.body.fields).toMatchObject({ phone: "970-555-0123", emergencyContactName: "Rosa Lopez", rentersInsuranceCoverageAmount: 100000, rentersInsuranceExpirationDate: "2027-06-30" });
    const tenant = (await as("clerk_landlord").get(`/api/tenants/${ana.tenantId}`)).body;
    expect(tenant.phone).toBe("970-555-0123");
    expect(tenant.portalChanges[0]).toMatchObject({ kind: "DETAILS", status: "SAVED" });
    expect(tenant.portalChanges[0].changes.phone).toEqual({ from: null, to: "970-555-0123" });

    // Nothing logged when nothing changes; landlord-only fields refused.
    await as("clerk_ana").put(url(ana, "/details")).send({ phone: "970-555-0123" });
    expect(await prisma.portalChange.count({ where: { tenantId: ana.tenantId } })).toBe(1);
    expect((await as("clerk_ana").put(url(ana, "/details")).send({ firstName: "Anita" })).status).toBe(400);
    expect((await as("clerk_ana").put(url(ana, "/details")).send({ creditCheckStatus: "PASSED" })).status).toBe(400);
    expect((await as("clerk_ana").put(url(ana, "/details")).send({ email: "not an email" })).status).toBe(400);
    // The mailing address in parts makes its one line; it isn't the forwarding address.
    const mail = (await as("clerk_ana").put(url(ana, "/details")).send({ mailingStreet: "PO Box 9", mailingCity: "Denver", mailingState: "CO", mailingZip: "80202" })).body;
    expect(mail.fields).toMatchObject({ mailingAddress: "PO Box 9, Denver, CO 80202", currentState: null });
    expect((await as("clerk_ana").put(url(ana, "/details")).send({ mailingAddress: "free text" })).status).toBe(400);
  });

  it("adds, changes and removes the tenant's own vehicles, never another's", async () => {
    let res = await as("clerk_ana").post(url(ana, "/vehicles")).send({ make: "Subaru", licensePlate: "ABC123", state: "co" });
    expect(res.body.vehicles).toEqual([expect.objectContaining({ make: "Subaru", licensePlate: "ABC123", state: "CO" })]);
    const id = res.body.vehicles[0].id;
    expect((await as("clerk_ana").post(url(ana, "/vehicles")).send({ parkingSpot: "A1" })).status).toBe(400);
    res = await as("clerk_ana").put(url(ana, `/vehicles/${id}`)).send({ color: "Blue" });
    expect(res.body.vehicles[0].color).toBe("Blue");
    expect((await as("clerk_ben").put(url(ben, `/vehicles/${id}`)).send({ color: "Red" })).status).toBe(404);
    expect((await as("clerk_ben").delete(url(ben, `/vehicles/${id}`))).status).toBe(404);
    res = await as("clerk_ana").delete(url(ana, `/vehicles/${id}`));
    expect(res.body.vehicles).toEqual([]);
    const kinds = (await prisma.portalChange.findMany({ where: { tenantId: ana.tenantId }, orderBy: { createdAt: "asc" } })).map((c) => c.kind);
    expect(kinds).toEqual(["VEHICLE_ADD", "VEHICLE_EDIT", "VEHICLE_REMOVE"]);
  });

  it("sends a name, birth date, occupant or pet to the landlord, who approves or declines", async () => {
    await as("clerk_ana").post(url(ana, "/requests")).send({ kind: "NAME", firstName: "Ana", lastName: "Garcia", reason: "Married" });
    await as("clerk_ana").post(url(ana, "/requests")).send({ kind: "PET_ADD", type: "Dog", name: "Bo" });
    let mine = (await as("clerk_ana").post(url(ana, "/requests")).send({ kind: "OCCUPANT_ADD", name: "Luis Lopez", dateOfBirth: "2015-04-02" })).body;
    expect(mine.requests.map((r) => r.kind).sort()).toEqual(["NAME", "OCCUPANT_ADD", "PET_ADD"]);
    // Nothing changed yet.
    let tenant = (await as("clerk_landlord").get(`/api/tenants/${ana.tenantId}`)).body;
    expect(tenant.lastName).toBe("Lopez");
    expect(await prisma.pet.count({ where: { tenantId: ana.tenantId } })).toBe(0);

    const byKind = (k) => tenant.portalChanges.find((c) => c.kind === k);
    tenant = (await as("clerk_landlord").post(`/api/tenants/${ana.tenantId}/portal-requests/${byKind("NAME").id}/approve`)).body;
    expect(tenant.lastName).toBe("Garcia");
    tenant = (await as("clerk_landlord").post(`/api/tenants/${ana.tenantId}/portal-requests/${byKind("PET_ADD").id}/decline`)).body;
    expect(await prisma.pet.count({ where: { tenantId: ana.tenantId } })).toBe(0);
    tenant = (await as("clerk_landlord").post(`/api/tenants/${ana.tenantId}/portal-requests/${byKind("OCCUPANT_ADD").id}/approve`)).body;
    const occupants = await prisma.occupant.findMany({ where: { tenantId: ana.tenantId } });
    expect(occupants.map((o) => o.name)).toEqual(["Luis Lopez"]);
    // Decided once only.
    expect((await as("clerk_landlord").post(`/api/tenants/${ana.tenantId}/portal-requests/${byKind("NAME").id}/approve`)).status).toBe(404);

    // Removing someone is a request too; the tenant can withdraw a request.
    const occ = occupants[0];
    mine = (await as("clerk_ana").post(url(ana, "/requests")).send({ kind: "OCCUPANT_REMOVE", occupantId: occ.id })).body;
    expect((await as("clerk_ben").delete(url(ben, `/requests/${mine.requests[0].id}`))).status).toBe(404);
    mine = (await as("clerk_ana").delete(url(ana, `/requests/${mine.requests[0].id}`))).body;
    expect(mine.requests).toEqual([]);
    expect(mine.occupants).toHaveLength(1);
    expect((await as("clerk_ana").post(url(ana, "/requests")).send({ kind: "OCCUPANT_REMOVE", occupantId: "nope" })).status).toBe(400);
    expect((await as("clerk_ana").post(url(ana, "/requests")).send({ kind: "DELETE_LEASE" })).status).toBe(400);
  });

  it("records moving out: forwarding address and state saved, the date only as the tenant's plan", async () => {
    const res = await as("clerk_ana").put(url(ana, "/move-out")).send({ plannedOn: "2027-07-31", forwardingStreet: "1 Ocean Dr", forwardingUnit: "Apt 4", forwardingCity: "Miami", forwardingState: "fl", forwardingZip: "33139" });
    expect(res.status).toBe(200);
    expect(res.body.plannedMoveOut.on).toBe("2027-07-31");
    expect(res.body.fields).toMatchObject({ forwardingAddress: "1 Ocean Dr, Apt 4, Miami, FL 33139", forwardingState: "FL", currentState: "FL" });
    const tenant = (await as("clerk_landlord").get(`/api/tenants/${ana.tenantId}`)).body;
    expect(tenant).toMatchObject({ forwardingAddress: "1 Ocean Dr, Apt 4, Miami, FL 33139", currentState: "FL" });
    expect(tenant.portalChanges.map((c) => c.kind)).toContain("MOVE_OUT_PLAN");
    expect((await as("clerk_ana").put(url(ana, "/move-out")).send({ forwardingState: "ZZ" })).status).toBe(400);
    expect((await as("clerk_ana").put(url(ana, "/move-out")).send({ forwardingZip: "123" })).status).toBe(400);
    expect((await as("clerk_ana").put(url(ana, "/move-out")).send({ forwardingAddress: "free text" })).status).toBe(400);
    // The landlord's side builds the same line from the parts.
    const edited = (await as("clerk_landlord").put(`/api/tenants/${ana.tenantId}`).send({ forwardingCity: "Tampa", forwardingZip: "33602" })).body;
    expect(edited.forwardingAddress).toBe("1 Ocean Dr, Apt 4, Tampa, FL 33602");
    expect((await as("clerk_ana").put(url(ana, "/move-out")).send({ plannedOn: "soon" })).status).toBe(400);
  });
});
