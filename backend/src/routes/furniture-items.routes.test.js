const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");

const mockGetAuth = vi.fn(() => ({ userId: "clerk_test_user_1" }));
const mockGetUser = vi.fn(() =>
  Promise.resolve({
    id: "clerk_test_user_1",
    primaryEmailAddressId: "email_1",
    emailAddresses: [{ id: "email_1", emailAddress: "landlord@example.com" }],
    firstName: "Taylor",
    lastName: null,
  }),
);

const app = createApp({
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: (req) => mockGetAuth(req),
  clerkClient: { users: { getUser: (...args) => mockGetUser(...args) } },
});

async function resetDatabase() {
  await prisma.furnitureItem.deleteMany();
  await prisma.appliance.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

async function createOtherUsersProperty() {
  const otherUser = await prisma.user.create({
    data: { clerkId: "clerk_other_user", email: "other@example.com" },
  });
  const otherEntity = await prisma.entity.create({
    data: { userId: otherUser.id, legalName: "Someone Else LLC", entityType: "LLC" },
  });
  return prisma.property.create({
    data: {
      entityId: otherEntity.id,
      userId: otherUser.id,
      address1: "456 Oak St",
      city: "Frederick",
      state: "CO",
      zip: "80530",
    },
  });
}

// Furniture items and appliance types on Property Specs (Taylor, 2026-11-28).
describe("furniture items and appliance types", () => {
  let property;

  beforeEach(async () => {
    mockGetAuth.mockReturnValue({ userId: "clerk_test_user_1" });
    await resetDatabase();
    const user = await prisma.user.create({ data: { clerkId: "clerk_test_user_1", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: user.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { entityId: entity.id, userId: user.id, address1: "123 Main St", city: "Firestone", state: "CO", zip: "80504" } });
  });

  afterAll(resetDatabase);

  it("adds a piece of furniture with its type, room and count", async () => {
    const res = await request(app).post("/api/furniture-items").send({ propertyId: property.id, kind: "diningChairs", location: "Dining room", quantity: 4 });
    expect(res.status).toBe(201);
    expect(res.body).toMatchObject({ kind: "diningChairs", location: "Dining room", quantity: 4, entityId: property.entityId });
    const list = await request(app).get(`/api/furniture-items?propertyId=${property.id}`);
    expect(list.body).toHaveLength(1);
  });

  it("refuses an unknown furniture type, a missing type and a count below 1", async () => {
    expect((await request(app).post("/api/furniture-items").send({ propertyId: property.id, kind: "throne" })).status).toBe(400);
    expect((await request(app).post("/api/furniture-items").send({ propertyId: property.id })).status).toBe(400);
    expect((await request(app).post("/api/furniture-items").send({ propertyId: property.id, kind: "couch", quantity: 0 })).status).toBe(400);
  });

  it("refuses another user's property", async () => {
    const other = await createOtherUsersProperty();
    expect((await request(app).post("/api/furniture-items").send({ propertyId: other.id, kind: "couch" })).status).toBe(400);
  });

  it("takes an appliance or system type, and a lease term only for a type on the lease's list", async () => {
    const fridge = await request(app).post("/api/appliances").send({ propertyId: property.id, kind: "refrigerator", leaseTerm: "AS_IS", location: "Kitchen" });
    expect(fridge.status).toBe(201);
    expect(fridge.body).toMatchObject({ kind: "refrigerator", leaseTerm: "AS_IS" });
    expect((await request(app).post("/api/appliances").send({ propertyId: property.id, kind: "securitySystem" })).status).toBe(201);
    expect((await request(app).post("/api/appliances").send({ propertyId: property.id, kind: "toaster" })).status).toBe(400);
    expect((await request(app).post("/api/appliances").send({ propertyId: property.id, kind: "furnace", leaseTerm: "COVERED" })).status).toBe(400);
    expect((await request(app).post("/api/appliances").send({ propertyId: property.id, kind: "dryer", leaseTerm: "MAYBE" })).status).toBe(400);
  });
});
