const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");

const mockGetAuth = vi.fn(() => ({ userId: "clerk_test_user_1" }));
const app = createApp({
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: (req) => mockGetAuth(req),
  clerkClient: {
    users: {
      getUser: (id) =>
        Promise.resolve({ id, primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: `${id}@example.com` }], firstName: "Taylor", lastName: null }),
    },
  },
});

async function resetDatabase() {
  await prisma.propertyEntryCode.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("entry codes (2026-12-05)", () => {
  let property;
  const base = () => `/api/properties/${property.id}/entry-codes`;
  afterAll(resetDatabase);
  beforeEach(async () => {
    mockGetAuth.mockReturnValue({ userId: "clerk_test_user_1" });
    await resetDatabase();
    const user = await prisma.user.create({ data: { clerkId: "clerk_test_user_1", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: user.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { entityId: entity.id, userId: user.id, address1: "1 Main St", city: "Frederick", state: "CO", zip: "80530" } });
  });

  it("stores codes encrypted, lists each lock's current code masked with its history, and shows a code on request", async () => {
    expect((await request(app).post(base()).send({ label: "Front door" })).status).toBe(400);
    await request(app).post(base()).send({ label: "Front door", code: "1234", changedOn: "2026-01-05" });
    const res = await request(app).post(base()).send({ label: "front door", code: "9876", changedOn: "2026-09-01" });
    expect(res.status).toBe(201);
    expect(res.body).toHaveLength(1);
    expect(res.body[0]).toMatchObject({ label: "front door", current: { changedOn: "2026-09-01" }, history: [{ changedOn: "2026-01-05" }] });
    expect(JSON.stringify(res.body)).not.toContain("9876");
    const stored = await prisma.propertyEntryCode.findMany();
    expect(stored.every((r) => !r.codeEncrypted.includes("9876") && !r.codeEncrypted.includes("1234"))).toBe(true);
    expect((await request(app).get(`${base()}/${res.body[0].current.id}/reveal`)).body).toEqual({ code: "9876" });
    const after = await request(app).delete(`${base()}/${res.body[0].history[0].id}`);
    expect(after.body[0].history).toEqual([]);
  });

  it("hides another landlord's codes", async () => {
    const res = await request(app).post(base()).send({ label: "Garage keypad", code: "5555" });
    mockGetAuth.mockReturnValue({ userId: "clerk_test_user_2" });
    expect((await request(app).get(base())).status).toBe(404);
    expect((await request(app).get(`${base()}/${res.body[0].current.id}/reveal`)).status).toBe(404);
  });
});
