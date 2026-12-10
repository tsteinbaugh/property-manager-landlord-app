const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { validateFacts } = require("../lib/factCatalog");

// Addresses entered in parts (Taylor, 2026-12-09): each part is checked and
// the one line everything prints is built from them.
const app = createApp({
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: () => ({ userId: "clerk_addresses" }),
  clerkClient: { users: { getUser: async (id) => ({ id, primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: "addr@example.com", verification: { status: "verified" } }] }) } },
});

async function resetDatabase() {
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("addresses in parts", () => {
  beforeEach(resetDatabase);
  afterAll(resetDatabase);

  it("builds an owner's mailing and registered agent lines from their parts", async () => {
    const created = await request(app)
      .post("/api/entities")
      .send({ legalName: "Oak LLC", entityType: "LLC", mailingStreet: "1 Main St", mailingCity: "Denver", mailingState: "co", mailingZip: "80202" })
      .expect(201);
    expect(created.body.mailingAddress).toBe("1 Main St, Denver, CO 80202");
    const updated = await request(app)
      .put(`/api/entities/${created.body.id}`)
      .send({ mailingUnit: "Suite 4", registeredAgentStreet: "9 Elm St", registeredAgentCity: "Boulder", registeredAgentState: "CO", registeredAgentZip: "80301" })
      .expect(200);
    expect(updated.body.mailingAddress).toBe("1 Main St, Suite 4, Denver, CO 80202");
    expect(updated.body.registeredAgentAddress).toBe("9 Elm St, Boulder, CO 80301");
    await request(app).put(`/api/entities/${created.body.id}`).send({ mailingZip: "8020" }).expect(400);
  });

  it("builds a tenant's emergency contact address line", async () => {
    await request(app).get("/api/entities").expect(200);
    const entity = await prisma.entity.findFirst();
    const property = await prisma.property.create({ data: { userId: entity.userId, entityId: entity.id, name: "Home", address1: "5 Oak St", city: "Denver", state: "CO", zip: "80202" } });
    const t = await request(app)
      .post("/api/tenants")
      .send({ propertyId: property.id, firstName: "Ana", lastName: "Ruiz", emergencyContactName: "Rosa", emergencyContactStreet: "2 Pine Rd", emergencyContactCity: "Austin", emergencyContactState: "TX", emergencyContactZip: "78701" })
      .expect(201);
    expect(t.body.emergencyContactAddress).toBe("2 Pine Rd, Austin, TX 78701");
    await request(app).put(`/api/tenants/${t.body.id}`).send({ emergencyContactState: "ZZ" }).expect(400);
  });

  it("stores an address question as its line, with the parts beside it", () => {
    expect(validateFacts("property", { managerAddress: { street: "1 Main St", unit: "", city: "Denver", state: "co", zip: "80202" } }).facts).toEqual({
      managerAddress: "1 Main St, Denver, CO 80202",
      managerAddressParts: { street: "1 Main St", unit: null, city: "Denver", state: "CO", zip: "80202" },
    });
    expect(validateFacts("property", { managerAddress: { street: "", city: "" } }).facts).toEqual({ managerAddress: null, managerAddressParts: null });
    expect(validateFacts("property", { managerAddress: { street: "1 Main", zip: "12" } }).error).toMatch(/ZIP/);
    expect(validateFacts("property", { managerAddress: "1 Main St" }).error).toBeTruthy();
  });
});
