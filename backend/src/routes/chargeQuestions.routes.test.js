const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");

// "Question this charge" (tenant portal part 6, 2026-12-09): a tenant asks
// about a charge the portal shows them; the household sees it with the
// asker's name; the landlord answers on the lease page.
const clerkUsers = { clerk_landlord: "landlord@example.com", clerk_ana: "ana@example.com", clerk_ben: "ben@example.com", clerk_cy: "cy@example.com" };
let signedIn = "clerk_landlord";
const put = [];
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
    putObject: async (key) => put.push(key),
    deleteObject: async () => {},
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
  await prisma.maintenanceStatusChange.deleteMany();
  await prisma.maintenanceRequest.deleteMany();
  await prisma.chargeQuestion.deleteMany();
  await prisma.leaseClause.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("questions on charges", () => {
  let property;
  let lease;
  let ana;
  let ben;
  let cy;
  const ask = (a, leaseId = lease.id) => `/api/portal/rentals/${a.accessId}/leases/${leaseId}/questions`;
  const mine = (rest = "") => `/api/leases/${lease.id}/charge-questions${rest}`;

  async function connect(who, firstName) {
    const { body } = await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link`);
    const res = await as(who).post(`/api/portal/join/${body.link.token}`).send({ firstName, lastName: "Lopez", consented: true });
    expect(res.status).toBe(201);
    return res.body;
  }

  beforeEach(async () => {
    await resetDatabase();
    const landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Town", state: "CO", zip: "80530" } });
    ana = await connect("clerk_ana", "Ana");
    ben = await connect("clerk_ben", "Ben");
    cy = await connect("clerk_cy", "Cy");
    lease = await prisma.lease.create({
      data: { userId: landlord.id, propertyId: property.id, startDate: new Date("2026-01-01"), endDate: new Date("2099-12-31"), monthlyRent: 1500, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", documentKey: "leases/x/signed.pdf" },
    });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ben.tenantId, role: "CO_TENANT" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: cy.tenantId, role: "GUARANTOR" } });
  });
  afterAll(resetDatabase);

  it("takes a question on a rent period, shows it to the household, and the landlord answers it", async () => {
    expect((await as("clerk_ana").post(ask(ana)).send({ kind: "RENT", ref: "2026-02-01" })).status).toBe(400);
    expect((await as("clerk_ana").post(ask(ana)).send({ kind: "RENT", ref: "1999-01-01", question: "Why?" })).status).toBe(404);
    const res = await as("clerk_ana").post(ask(ana)).send({ kind: "RENT", ref: "2026-02-01", question: "I paid this on the 1st." });
    expect(res.status).toBe(201);
    expect(res.body.questions[0]).toMatchObject({ kind: "RENT", label: "Rent for the period from February 1, 2026: $1,500.00 due February 1, 2026", askedBy: "Ana Lopez", answer: null });

    // Ben sees it on the rental page.
    const rental = (await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body;
    expect(rental.leases[0].questions).toEqual([expect.objectContaining({ question: "I paid this on the 1st.", askedBy: "Ana Lopez" })]);

    // The landlord answers; a guarantor and another lease are refused.
    const [q] = (await as("clerk_landlord").get(mine())).body;
    expect((await as("clerk_landlord").put(mine(`/${q.id}/answer`)).send({ answer: " " })).status).toBe(400);
    const answered = (await as("clerk_landlord").put(mine(`/${q.id}/answer`)).send({ answer: "Found it, thanks: recorded." })).body;
    expect(answered[0]).toMatchObject({ answer: "Found it, thanks: recorded.", answeredAt: expect.any(String) });
    expect((await as("clerk_cy").post(ask(cy)).send({ kind: "RENT", ref: "2026-02-01", question: "?" })).status).toBe(404);
    expect((await as("clerk_ana").post(ask(ana, "nope")).send({ kind: "RENT", ref: "2026-02-01", question: "?" })).status).toBe(404);
    // A tenant can't answer, and another landlord can't see them.
    expect((await as("clerk_ana").get(mine())).status).toBe(403);
  });
});
