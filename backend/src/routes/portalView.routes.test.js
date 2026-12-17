const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { encrypt } = require("../lib/crypto");

// Tenant portal, part 2 (docs/tenant-portal.md, 2026-12-09): the read-only
// rental page and its files, read only through the person's own access.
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

describe("tenant portal, part 2: the rental page", () => {
  let landlord;
  let entity;
  let property;
  let ana;
  let ben;

  // Ana and Ben come in through the link, then the landlord puts them on a lease.
  async function connect(who, firstName) {
    const { body } = await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link`);
    const res = await as(who).post(`/api/portal/join/${body.link.token}`).send({ firstName, lastName: "Lopez", consented: true });
    expect(res.status).toBe(201);
    return res.body;
  }

  async function makeLease(data = {}) {
    return prisma.lease.create({
      data: {
        userId: landlord.id,
        propertyId: property.id,
        startDate: new Date("2026-01-01"),
        endDate: new Date("2026-12-31"),
        monthlyRent: 1500,
        rentDueDay: 1,
        stage: "SIGNED",
        signedAt: new Date("2025-12-20"),
        documentKey: "leases/x/signed.pdf",
        documentUploadedAt: new Date("2025-12-20"),
        generatedDocumentKey: "leases/x/generated.pdf",
        facts: { noticeAddress: "PO Box 1, Frederick CO", rentPayeeName: "Steinbaugh Estates LLC" },
        ...data,
      },
    });
  }

  beforeEach(async () => {
    await resetDatabase();
    downloads.length = 0;
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC", contactPhone: "970-555-0100" } });
    property = await prisma.property.create({
      data: {
        userId: landlord.id,
        entityId: entity.id,
        address1: "123 Main St",
        city: "Frederick",
        state: "CO",
        zip: "80530",
        trashPickupDay: "Tuesday",
        mailboxLocation: "Cluster box by the street",
        electricityProvider: "Xcel Energy",
        insuranceNotes: "Policy 123, landlord only",
        facts: {
          hasWrittenRules: true,
          propertyRulesList: ["Quiet hours 10 PM to 7 AM"],
          smokingAllowed: "SMOKE_FREE",
          managerName: "Pat Manager",
          managerPhone: "970-555-0101",
          emergencyPhone: "970-555-0199",
          utilities: { electric: { whoPays: "TENANT_DIRECT" }, water: { whoPays: "INCLUDED" } },
        },
      },
    });
    ana = await connect("clerk_ana", "Ana");
    ben = await connect("clerk_ben", "Ben");
  });
  afterAll(resetDatabase);

  it("shows a prospect with no lease only the address", async () => {
    const res = await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`);
    expect(res.status).toBe(200);
    expect(res.body.leases).toEqual([]);
    expect(res.body.contacts).toBeUndefined();
    expect(res.body.entryCodes).toBeUndefined();
    expect(res.body.property.address1).toBe("123 Main St");
  });

  it("shows a signed lease's terms, files, rent, contacts, the property and shared codes", async () => {
    const lease = await makeLease();
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ben.tenantId, role: "CO_TENANT" } });
    await prisma.tenant.update({ where: { id: ben.tenantId }, data: { phone: "555-1234" } });
    await prisma.deposit.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: property.id, leaseId: lease.id, type: "SECURITY", amountHeld: 1500, dateReceived: new Date("2025-12-20") } });
    await prisma.income.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: property.id, leaseId: lease.id, category: "RENT", amount: 1500, date: new Date("2026-01-01"), appliesToPeriod: new Date("2026-01-01"), notes: "Landlord's private note" } });
    await prisma.propertyEntryCode.create({ data: { propertyId: property.id, label: "Front door", codeEncrypted: encrypt("1234"), changedOn: new Date("2026-01-01"), shareWithTenant: true } });
    await prisma.propertyEntryCode.create({ data: { propertyId: property.id, label: "Owner's closet", codeEncrypted: encrypt("9999"), changedOn: new Date("2026-01-01") } });

    const res = await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`);
    expect(res.status).toBe(200);
    const [l] = res.body.leases;
    expect(res.body.currentLeaseId).toBe(lease.id);
    expect(l).toMatchObject({ signed: true, monthlyRent: 1500, startDate: "2026-01-01", endDate: "2026-12-31" });
    expect(l.tenants).toEqual([
      { name: "Ana Lopez", role: "PRIMARY", you: true },
      { name: "Ben Lopez", role: "CO_TENANT", you: false },
    ]);
    expect(l.files.signedCopy).toBeTruthy();
    expect(l.deposits[0]).toMatchObject({ type: "SECURITY", amountHeld: 1500 });
    expect(l.deposits[0].received).toMatchObject([{ amount: 1500 }]);
    const jan = l.rent.find((r) => r.period === "2026-01-01");
    expect(jan).toMatchObject({ expected: 1500, paid: 1500, balance: 0 });
    expect(res.body.contacts.owner).toMatchObject({ name: "Steinbaugh Estates LLC", phone: "970-555-0100" });
    expect(res.body.contacts.manager).toMatchObject({ name: "Pat Manager", phone: "970-555-0101" });
    expect(res.body.contacts.emergencyPhone).toBe("970-555-0199");
    expect(res.body.contacts.notices.address).toBe("PO Box 1, Frederick CO");
    expect(res.body.contacts.utilities).toEqual([{ kind: "Electricity", name: "Xcel Energy", contact: null }]);
    expect(res.body.propertyInfo.rules).toEqual(["Quiet hours 10 PM to 7 AM"]);
    expect(res.body.propertyInfo.smoking.policy).toBe("Smoke-free");
    expect(res.body.propertyInfo.utilities).toEqual([
      { kind: "Electric", whoPays: "Tenant pays the company directly" },
      { kind: "Water", whoPays: "Included in rent" },
    ]);
    expect(res.body.entryCodes).toEqual([{ label: "Front door", code: "1234" }]);
    // Never the landlord's notes, other tenants' contact details or insurance notes.
    const all = JSON.stringify(res.body);
    expect(all).not.toMatch(/private note|555-1234|Policy 123|9999/);

    const file = await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}/files/lease-signed/${lease.id}`);
    expect(file.status).toBe(200);
    expect(downloads.at(-1).key).toBe("leases/x/signed.pdf");
  });

  it("hides drafts, guarantor leases and codes once the lease isn't current", async () => {
    const draft = await makeLease({ stage: "DRAFT", documentKey: null, signedAt: null });
    await prisma.leaseTenant.create({ data: { leaseId: draft.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    const guaranteed = await makeLease();
    await prisma.leaseTenant.create({ data: { leaseId: guaranteed.id, tenantId: ben.tenantId, role: "GUARANTOR" } });
    await prisma.propertyEntryCode.create({ data: { propertyId: property.id, label: "Front door", codeEncrypted: encrypt("1234"), changedOn: new Date("2026-01-01"), shareWithTenant: true } });

    expect((await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body.leases).toEqual([]);
    expect((await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}/files/lease-copy/${draft.id}`)).status).toBe(404);
    expect((await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body.leases).toEqual([]);

    const ended = await makeLease({ startDate: new Date("2024-01-01"), endDate: new Date("2024-12-31"), status: "EXPIRED" });
    await prisma.leaseTenant.create({ data: { leaseId: ended.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    const past = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body;
    expect(past.leases.map((l) => l.id)).toEqual([ended.id]);
    expect(past.currentLeaseId).toBeNull();
    expect(past.entryCodes).toEqual([]);
  });

  it("refuses another person's rental and files, and a turned-off access", async () => {
    const lease = await makeLease();
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    expect((await as("clerk_ben").get(`/api/portal/rentals/${ana.accessId}`)).status).toBe(404);
    expect((await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}/files/lease-signed/${lease.id}`)).status).toBe(404);
    expect((await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}/files/nonsense/${lease.id}`)).status).toBe(404);
    expect(downloads).toEqual([]);

    await as("clerk_landlord").post(`/api/tenants/${ana.tenantId}/portal-access/off`);
    expect((await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).status).toBe(404);
  });

  it("shares a lock's code, and a changed code keeps the answer", async () => {
    const base = `/api/properties/${property.id}/entry-codes`;
    let locks = (await as("clerk_landlord").post(base).send({ label: "Front door", code: "1111", changedOn: "2026-01-01" })).body;
    expect(locks[0].shareWithTenant).toBe(false);
    locks = (await as("clerk_landlord").post(`${base}/${locks[0].current.id}/share`).send({ share: true })).body;
    expect(locks[0].shareWithTenant).toBe(true);
    locks = (await as("clerk_landlord").post(base).send({ label: "front door", code: "2222", changedOn: "2026-02-01" })).body;
    expect(locks[0].shareWithTenant).toBe(true);
    expect((await as("clerk_landlord").post(`${base}/${locks[0].current.id}/share`).send({ share: "yes" })).status).toBe(400);
  });
});
