const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { tenantReminders, owedLines } = require("../lib/tenantReminders");
const { notifyReminders } = require("../lib/reminders");

// Notifications, part 3 (docs/notifications.md, 2026-12-11): the tenant's
// reminders, under To do on the rental page until they no longer apply and
// told once by the daily job; the rent reminder's switches and the tenant's
// request to stop them; the deposit statement sent.
const clerkUsers = { clerk_landlord: "landlord@example.com", clerk_ana: "ana@example.com" };
let signedIn = "clerk_landlord";
const app = createApp({
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: () => ({ userId: signedIn }),
  clerkClient: {
    users: {
      getUser: async (id) => ({ id, primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: clerkUsers[id], verification: { status: "verified" } }], firstName: null, lastName: null }),
    },
  },
});
const as = (who) => {
  signedIn = who;
  return request(app);
};

const DAY = 86400000;
const today = new Date().toISOString().slice(0, 10);
const day = (n) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);

async function resetDatabase() {
  await prisma.delivery.deleteMany();
  await prisma.dailyJobRun.deleteMany();
  await prisma.reminderDone.deleteMany();
  await prisma.portalChange.deleteMany();
  await prisma.portalConsent.deleteMany();
  await prisma.portalAccess.deleteMany();
  await prisma.portalLink.deleteMany();
  await prisma.leaseSettlement.deleteMany();
  await prisma.leaseMoveOut.deleteMany();
  await prisma.leaseTenant.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("the tenant's reminders (notifications part 3)", () => {
  let landlord;
  let property;
  let ana;
  let access;
  const todo = async () => (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body.needsAttention.todo;
  const kinds = async () => (await todo()).map((t) => t.kind).sort();
  const lease = async (data) => {
    const l = await prisma.lease.create({ data: { userId: landlord.id, propertyId: property.id, startDate: new Date(day(-50)), endDate: new Date(day(315)), monthlyRent: 1500, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", documentKey: "leases/x/signed.pdf", ...data } });
    await prisma.leaseTenant.create({ data: { leaseId: l.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    return l;
  };

  beforeEach(async () => {
    await resetDatabase();
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Town", state: "CO", zip: "80530", electricityProvider: "Xcel Energy", facts: { utilities: { electric: { whoPays: "TENANT_DIRECT" }, water: { whoPays: "INCLUDED" } } } } });
    const { body } = await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link`);
    ana = (await as("clerk_ana").post(`/api/portal/join/${body.link.token}`).send({ firstName: "Ana", lastName: "Lopez", consented: true })).body;
    await prisma.tenant.update({ where: { id: ana.tenantId }, data: { applicationStatus: "APPROVED" } });
    access = await prisma.portalAccess.findUnique({ where: { id: ana.accessId }, include: { tenant: true } });
  });
  afterAll(resetDatabase);

  it("reminds of rent owed, itemized with the late fee as its own line, and stops by either switch or an approved request", async () => {
    const l = await lease({ lateFeeCharged: true, lateFeeAmount: 75, lateFeeGraceDays: 5 });
    const items = await todo();
    const rent = items.find((t) => t.kind === "RENT_DUE");
    expect(rent.text).toMatch(/^\$[\d,]+\.\d\d is past due \(rent was due .+\)\.$/);
    expect(rent.details[0]).toMatch(/^Rent for \w+ \d{4}, due .+: \$1,500\.00$|^Rent for \w+ \d{4}, due .+: \$[\d,]+\.\d\d$/);
    expect(rent.details.some((d) => /^Late fee on .+'s rent, added .+: \$75\.00$/.test(d))).toBe(true);
    expect(rent.details.some((d) => /^Total due: \$/.test(d))).toBe(true);

    // The landlord's switch on the lease.
    expect((await as("clerk_landlord").put(`/api/leases/${l.id}/rent-reminders`).send({ on: false })).status).toBe(200);
    expect(await kinds()).not.toContain("RENT_DUE");
    await as("clerk_landlord").put(`/api/leases/${l.id}/rent-reminders`).send({ on: true });
    expect(await kinds()).toContain("RENT_DUE");

    // The tenant asks to stop: the landlord sees it under To do and decides.
    expect((await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/requests`).send({ kind: "RENT_REMINDERS_STOP" })).status).toBeLessThan(300);
    expect((await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/requests`).send({ kind: "RENT_REMINDERS_STOP" })).status).toBe(400);
    const landlordTodo = (await as("clerk_landlord").get(`/api/notifications/needs-attention?tenantId=${ana.tenantId}`)).body.todo;
    expect(landlordTodo.find((t) => t.kind === "REQUEST").text).toBe("Ana Lopez asked for rent reminders to stop: approve or decline it.");
    expect(await kinds()).toContain("RENT_DUE");
    const change = await prisma.portalChange.findFirst({ where: { kind: "RENT_REMINDERS_STOP" } });
    expect((await as("clerk_landlord").post(`/api/tenants/${ana.tenantId}/portal-requests/${change.id}/approve`)).status).toBeLessThan(300);
    expect(await kinds()).not.toContain("RENT_DUE");
    // The tenant can start them again; the landlord's tenant switch works too.
    await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/rent-reminders/start`);
    expect(await kinds()).toContain("RENT_DUE");
    await as("clerk_landlord").put(`/api/tenants/${ana.tenantId}/rent-reminders`).send({ on: false });
    expect(await kinds()).not.toContain("RENT_DUE");
  });

  it("itemizes each charge, the payments and the next late fee", () => {
    const row = (period, extra) => ({ period: `${period}T00:00:00.000Z`, dueDate: `${period}T00:00:00.000Z`, graceDeadline: `${period.slice(0, 8)}06T00:00:00.000Z`, expectedRent: 1500, expectedPetRent: 0, expectedLateFee: 0, rentBalance: 1500, feeBalance: 0, isLateFeeWaived: false, ...extra });
    const { lines, total } = owedLines({
      rows: [row("2026-11-01", { expectedLateFee: 75, feeBalance: 75, rentBalance: 1000 }), row("2099-12-01")],
      incomes: [{ appliesToPeriod: "2026-11-01T00:00:00.000Z", date: "2026-11-03T00:00:00.000Z", amount: 500 }],
      charges: [{ title: "Repair charge: broken blind", chargedOn: "2026-11-20", amount: 40, paid: 0, unpaid: 40 }],
      lease: { lateFeeCharged: true, lateFeeAmount: 75 },
    });
    expect(lines).toEqual([
      "Rent for November 2026, due November 1, 2026: $1,500.00",
      "Late fee on November 2026's rent, added November 7, 2026: $75.00",
      "Rent for December 2099, due December 1, 2099: $1,500.00",
      "Repair charge: broken blind (charged November 20, 2026): $40.00",
      "Paid November 3, 2026: -$500.00",
      "Total due: $2,615.00",
      "If December 2099's rent isn't paid by December 6, 2099, a $75.00 late fee is added.",
    ]);
    expect(total).toBe(2615);
  });

  it("reminds of the utilities before move-in, the move-out checklist and renter's insurance", async () => {
    const upcoming = await lease({ startDate: new Date(day(5)), endDate: new Date(day(370)), monthlyRent: 0 });
    let items = await todo();
    expect(items.map((t) => t.kind)).toEqual(["MOVE_IN_UTILITIES"]);
    expect(items[0].text).toMatch(/^Before you move in on .+, put these utilities in your name: Electric: Xcel Energy\.$/);
    await prisma.lease.update({ where: { id: upcoming.id }, data: { startDate: new Date(day(-30)) } });
    expect(await kinds()).toEqual([]);

    // Moving out in 10 days, from the Move-out card.
    await prisma.leaseMoveOut.create({ data: { leaseId: upcoming.id, tenancyEndsOn: new Date(day(10)) } });
    await prisma.tenant.update({ where: { id: ana.tenantId }, data: { rentersInsuranceExpirationDate: new Date(day(20)) } });
    items = await todo();
    expect(items.map((t) => t.kind).sort()).toEqual(["MOVE_OUT_CHECKLIST", "TENANT_INSURANCE_ENDING"]);
    expect(items.find((t) => t.kind === "MOVE_OUT_CHECKLIST").text).toMatch(/^Moving out .+: Give your landlord your new address \(My details\)\. Schedule the final reading/);

    // The daily job tells each once; the landlord's insurance reminder is separate.
    const sent = await notifyReminders(today);
    expect(sent.reminders).toBe(3);
    expect((await notifyReminders(today)).reminders).toBe(0);
    const bell = (await as("clerk_ana").get("/api/portal/notifications")).body.items.map((n) => n.kind).sort();
    expect(bell).toEqual(["MOVE_OUT_CHECKLIST", "TENANT_INSURANCE_ENDING"]);
    const checklist = await prisma.notification.findFirst({ where: { kind: "MOVE_OUT_CHECKLIST" } });
    expect(checklist.body).toContain("- Return every key");
  });

  it("tells the tenants when the deposit statement is sent", async () => {
    const l = await lease({ monthlyRent: 0, status: "EXPIRED" });
    await prisma.leaseMoveOut.create({ data: { leaseId: l.id, tenancyEndsOn: new Date(day(-5)), movedOutOn: new Date(day(-5)) } });
    expect((await as("clerk_landlord").put(`/api/leases/${l.id}/settlement`).send({ statementSentOn: today })).status).toBe(200);
    await as("clerk_landlord").put(`/api/leases/${l.id}/settlement`).send({ statementSentOn: today, notes: "again" });
    const n = await prisma.notification.findMany({ where: { kind: "DEPOSIT_STATEMENT_SENT" } });
    expect(n).toHaveLength(1);
    expect(n[0].link).toBe(`/portal/rentals/${ana.accessId}#deposit`);
    expect((await tenantReminders(access, today)).map((i) => i.kind)).toEqual([]);
  });
});
