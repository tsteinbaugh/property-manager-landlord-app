const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");

const mockGetAuth = vi.fn(() => ({ userId: "clerk_test_user_1" }));
const mockR2 = {
  getUploadUrl: vi.fn((key) => Promise.resolve(`https://r2.example.com/upload/${key}`)),
  getDownloadUrl: vi.fn((key) => Promise.resolve(`https://r2.example.com/download/${key}`)),
  deleteObject: vi.fn(() => Promise.resolve()),
  putObject: vi.fn(() => Promise.resolve()),
};
const app = createApp({
  r2: mockR2,
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: (req) => mockGetAuth(req),
  clerkClient: {
    users: {
      getUser: (id) => Promise.resolve({ id, primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: `${id}@example.com` }], firstName: "Taylor", lastName: null }),
    },
  },
});

async function resetDatabase() {
  await prisma.leaseSale.deleteMany();
  await prisma.deposit.deleteMany();
  await prisma.leaseMoveOut.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("the property sold with the tenants in place (2026-12-05)", () => {
  let user, entity, property, lease;
  afterAll(resetDatabase);
  beforeEach(async () => {
    mockGetAuth.mockReturnValue({ userId: "clerk_test_user_1" });
    await resetDatabase();
    user = await prisma.user.create({ data: { clerkId: "clerk_test_user_1", email: "landlord@example.com", name: "Taylor" } });
    entity = await prisma.entity.create({ data: { userId: user.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { entityId: entity.id, userId: user.id, address1: "1 Main St", city: "Frederick", state: "CO", zip: "80530" } });
    lease = await prisma.lease.create({ data: { propertyId: property.id, userId: user.id, startDate: new Date("2026-01-01"), endDate: new Date("2026-12-31"), monthlyRent: "1500.00", stage: "SIGNED", rentDueDay: 1 } });
    await prisma.deposit.create({ data: { userId: user.id, entityId: entity.id, propertyId: property.id, leaseId: lease.id, type: "SECURITY", amountHeld: "1500.00", dateReceived: new Date("2026-01-01") } });
  });

  it("records the sale, shows the place's rules, and counts what's left", async () => {
    const res = await request(app).put(`/api/leases/${lease.id}/sale`).send({ soldOn: "2026-06-15" });
    expect(res.status).toBe(200);
    expect(res.body.sale).toMatchObject({ soldOn: "2026-06-15", rentThroughUsed: "2026-06-14", left: ["buyerName", "depositsTransferred", "tenantNotified"] });
    expect(res.body.saleEducation.map((e) => e.topicKey)).toEqual(expect.arrayContaining(["security-deposit-on-sale", "sale-or-management-change"]));
    expect((await request(app).put(`/api/leases/${lease.id}/sale`).send({ rentThrough: "2026-08-01" })).status).toBe(400);
    expect((await request(app).put(`/api/leases/${lease.id}/sale`).send({ tenantNotified: "yes" })).status).toBe(400);
  });

  it("marks the deposits handed over as Transferred, and back", async () => {
    await request(app).put(`/api/leases/${lease.id}/sale`).send({ soldOn: "2026-06-15", buyerName: "Buyer LLC", depositsTransferred: true, depositsTransferredOn: "2026-06-15", tenantNotified: true, tenantNotifiedOn: "2026-06-16", tenantNotifiedHow: "Letter" });
    expect((await prisma.deposit.findFirst()).status).toBe("TRANSFERRED");
    const res = await request(app).put(`/api/leases/${lease.id}/sale`).send({ depositsTransferred: false });
    expect(res.body.sale).toMatchObject({ depositsTransferred: false, depositsTransferredOn: null });
    expect((await prisma.deposit.findFirst()).status).toBe("HELD");
    await request(app).put(`/api/leases/${lease.id}/sale`).send({ depositsTransferred: true });
    await request(app).delete(`/api/leases/${lease.id}/sale`);
    expect((await prisma.deposit.findFirst()).status).toBe("HELD");
    expect(await prisma.leaseSale.count()).toBe(0);
  });

  it("stops Rent Tracker billing at the sale", async () => {
    await request(app).put(`/api/leases/${lease.id}/sale`).send({ soldOn: "2026-06-15" });
    const rows = (await request(app).get(`/api/leases/${lease.id}/rent-tracker`)).body;
    const last = rows[rows.length - 1];
    expect(last.lastPeriod.to.slice(0, 10)).toBe("2026-06-14");
    expect(rows).toHaveLength(6);
  });

  it("refuses a sale on a lease with a move-out, and on a draft", async () => {
    await prisma.leaseMoveOut.create({ data: { leaseId: lease.id, reason: "TERM_ENDED", movedOutOn: new Date("2026-05-31") } });
    expect((await request(app).put(`/api/leases/${lease.id}/sale`).send({ soldOn: "2026-06-15" })).status).toBe(409);
    const draft = await prisma.lease.create({ data: { propertyId: property.id, userId: user.id, startDate: new Date("2027-01-01"), monthlyRent: "1500.00" } });
    expect((await request(app).put(`/api/leases/${draft.id}/sale`).send({ soldOn: "2026-06-15" })).status).toBe(409);
  });
});
