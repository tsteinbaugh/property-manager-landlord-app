const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { renewalGuide, renewalWarnings, renewalDates, RULES, autoRenewalDeadlines, withRenewals } = require("../lib/renewal");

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
      getUser: () =>
        Promise.resolve({ id: "clerk_test_user_1", primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: "landlord@example.com" }], firstName: "Taylor", lastName: null }),
    },
  },
});

async function resetDatabase() {
  await prisma.income.deleteMany();
  await prisma.maintenanceRequest.deleteMany();
  await prisma.leaseSettlement.deleteMany();
  await prisma.deposit.deleteMany();
  await prisma.leaseMoveOut.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

const day = (d) => new Date(d).toISOString().slice(0, 10);

describe("renewal rules", () => {
  it("has a rule for every one of the 56 places", () => {
    expect(Object.keys(RULES)).toHaveLength(56);
  });

  it("starts the renewal the day after and runs as long", () => {
    const d = renewalDates({ startDate: "2026-09-01", endDate: "2027-08-31" });
    expect(day(d.startDate)).toBe("2027-09-01");
    expect(day(d.endDate)).toBe("2028-08-31");
    const six = renewalDates({ startDate: "2026-01-15", endDate: "2026-07-14" });
    expect([day(six.startDate), day(six.endDate)]).toEqual(["2026-07-15", "2027-01-14"]);
  });

  it("counts each notice back from the renewal's start", () => {
    const lease = { startDate: "2026-09-01", endDate: "2027-08-31", monthlyRent: 1800 };
    const ct = renewalGuide({ state: "CT", lease, today: new Date("2027-05-01") });
    expect(ct.deadlines).toEqual([expect.objectContaining({ key: "increase", days: 45, by: "2027-07-18", passed: false })]);
    expect(ct.remindFrom).toBe("2027-06-02");
    expect(renewalGuide({ state: "WY", lease }).deadlines).toEqual([]);
  });

  it("varies the period where the law does (New York by stay, Maine by size, Colorado's early offer)", () => {
    const lease = { startDate: "2026-09-01", endDate: "2027-08-31", monthlyRent: 2000 };
    expect(renewalGuide({ state: "NY", lease, tenancyStart: "2026-09-01" }).deadlines.map((d) => d.days)).toEqual([60, 60]);
    expect(renewalGuide({ state: "NY", lease, tenancyStart: "2024-09-01" }).deadlines.map((d) => d.days)).toEqual([90, 90]);
    expect(renewalGuide({ state: "ME", lease, newRent: 2100 }).deadlines[0].days).toBe(45);
    expect(renewalGuide({ state: "ME", lease, newRent: 2200 }).deadlines[0].days).toBe(75);
    const co = renewalGuide({ state: "CO", lease });
    expect(co.justCause).toBe(true);
    expect(co.deadlines[0]).toMatchObject({ key: "nonrenewal", days: 91, by: "2027-06-02" });
    // 91 days plus two weeks to spare.
    expect(co.remindFrom).toBe("2027-05-18");
    expect(co.unpaidChargesCanHoldSigning).toBe(false);
    expect(renewalGuide({ state: "TX", lease }).unpaidChargesCanHoldSigning).toBe(true);
  });

  it("warns on a renewal: the increase notice, Oregon's deposit, a late signing where the deposit clock may start", () => {
    const prior = { startDate: "2026-09-01", endDate: "2027-08-31", monthlyRent: 1800 };
    const renewal = { startDate: "2027-09-01", endDate: "2028-08-31", monthlyRent: 1900, securityDepositAmount: 2400, stage: "DRAFT" };
    const wa = renewalWarnings({ state: "WA", renewal, prior, today: new Date("2027-07-01") });
    expect(wa[0]).toMatch(/^The notice date has passed: the rent goes up from \$1,800\.00 to \$1,900\.00, which needs written notice by June 3, 2027/);
    expect(renewalWarnings({ state: "OR", renewal, prior, tenancyStart: "2026-09-01", carriedOver: 1800 }).join(" ")).toMatch(/at least three months to pay/);
    expect(renewalWarnings({ state: "WY", renewal, prior }).join(" ")).toMatch(/Sign this renewal before August 31, 2027/);
    expect(renewalWarnings({ state: "WY", renewal: { ...renewal, stage: "SIGNED" }, prior }).join(" ")).not.toMatch(/Sign this renewal/);
    expect(renewalWarnings({ state: "CO", renewal: { ...renewal, startDate: "2027-09-15" }, prior }).join(" ")).toMatch(/a gap with no lease/);
  });
});

// A lease that renews itself (Taylor, 2026-12-07): its dates come from the
// Renewal card's answers and the clause's own reminder promise.
describe("automatic renewal dates", () => {
  const lease = { startDate: "2027-01-01", endDate: "2027-12-31", monthlyRent: 1400, facts: { renewalNoticeDays: 60, tenantNonrenewalNoticeDays: 30 } };
  const at = (clauseId, l = lease) => Object.fromEntries(autoRenewalDeadlines({ clauseId, lease: l, today: new Date("2027-06-01") }).map((d) => [d.key, [d.from, d.by]]));

  it("counts both notices back from the term's end, and the reminder from what the clause says", () => {
    expect(at("automatic-renewal-ct")).toEqual({ leaseLandlordNotice: [null, "2027-11-01"], leaseTenantNotice: [null, "2027-12-01"], leaseReminder0: ["2027-10-02", "2027-11-16"] });
    // North Carolina counts from the renewal date, Massachusetts from the tenant's deadline.
    expect(at("automatic-renewal-nc").leaseReminder0).toEqual(["2027-11-17", "2027-12-17"]);
    expect(at("automatic-renewal-ma").leaseReminder0).toEqual(["2027-11-01", "2027-11-26"]);
    // Wisconsin's two notices; D.C.'s tenant notice is the clause's own 30 days, and the landlord has none.
    expect(Object.keys(at("auto-renewal-wi"))).toEqual(expect.arrayContaining(["leaseReminder0", "leaseReminder1"]));
    expect(at("automatic-renewal-dc")).toMatchObject({ leaseTenantNotice: [null, "2027-12-01"] });
    expect(at("automatic-renewal-dc").leaseLandlordNotice).toBeUndefined();
    // Idaho's reminder only for a renewal of a year or more.
    expect(at("automatic-renewal-id").leaseReminder0).toBeUndefined();
    expect(at("automatic-renewal-id", { ...lease, facts: { ...lease.facts, renewalYearOrLonger: "yes" } }).leaseReminder0).toEqual(["2027-11-02", "2027-12-02"]);
  });

  it("checks a higher rent recorded for a renewal like a new lease's (Connecticut's 45 days)", () => {
    const { renewalPeriodWarnings } = require("../lib/renewal");
    const w = renewalPeriodWarnings({ state: "CT", before: { ...lease, currentRent: 1400 }, period: { startDate: "2028-01-01", monthlyRent: 1500 } });
    expect(w).toEqual([expect.stringMatching(/^Renewal: the rent went up from \$1,400\.00 to \$1,500\.00 on January 1, 2028, which needed written notice by November 17, 2027 \(45 days before\)/)]);
    expect(renewalPeriodWarnings({ state: "CT", before: { ...lease, currentRent: 1400 }, period: { startDate: "2028-01-01", monthlyRent: 1400 } })).toEqual([]);
  });

  it("lists the notice of a new rent this lease promises (Illinois)", () => {
    const l = { ...lease, facts: { ...lease.facts, renewalRentNoticeDays: 30 } };
    expect(at("automatic-renewal-il", l).leaseRentNotice).toEqual([null, "2027-11-01"]);
  });

  it("applies recorded renewal periods: the term's end, its rent, and the next renewal's length", () => {
    const l = withRenewals({ ...lease, renewalPeriods: [{ startDate: "2028-01-01", endDate: "2028-12-31", monthlyRent: 1500 }] });
    expect(day(l.endDate)).toBe("2028-12-31");
    expect(l.facts.rentSchedule).toEqual([{ start: "2028-01-01", amount: 1500 }]);
    expect(day(renewalDates(l).endDate)).toBe("2029-12-31");
    expect(at("automatic-renewal-ct", l).leaseTenantNotice).toEqual([null, "2028-12-01"]);
  });
});

describe("renewal routes", () => {
  let user, property, tenant, lease;

  afterAll(resetDatabase);

  beforeEach(async () => {
    mockGetAuth.mockReturnValue({ userId: "clerk_test_user_1" });
    await resetDatabase();
    user = await prisma.user.create({ data: { clerkId: "clerk_test_user_1", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: user.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { entityId: entity.id, userId: user.id, address1: "123 Main St", city: "Frederick", state: "CO", zip: "80530" } });
    tenant = await prisma.tenant.create({ data: { userId: user.id, propertyId: property.id, firstName: "Jamie", lastName: "Rivera", applicationStatus: "APPROVED" } });
    lease = await prisma.lease.create({
      data: {
        propertyId: property.id,
        userId: user.id,
        startDate: new Date("2026-09-01"),
        endDate: new Date("2027-08-31"),
        leaseType: "FIXED",
        monthlyRent: "1800.00",
        securityDepositTaken: true,
        securityDepositAmount: "1800.00",
        stage: "SIGNED",
        signedAt: new Date("2026-08-20"),
        facts: { holdingDeposit: true, holdingDepositAmount: 200, rentChanges: true, rentSchedule: [{ start: "2027-03-01", amount: 1850 }] },
      },
    });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: tenant.id, role: "PRIMARY" } });
    await prisma.leaseFee.create({ data: { leaseId: lease.id, name: "Trash", amount: "25.00", frequency: "MONTHLY", required: true, due: "WITH_RENT" } });
    await prisma.leaseClause.create({ data: { leaseId: lease.id, sourceTemplateId: "holdover", title: "Old title", bodyText: "Old wording", frozenText: "Old wording, filled in", group: "Default & Termination", order: 1 } });
    await prisma.deposit.create({ data: { userId: user.id, entityId: entity.id, propertyId: property.id, leaseId: lease.id, type: "SECURITY", amountHeld: "1800.00", dateReceived: new Date("2026-08-20") } });
  });

  it("makes a draft for the same tenants, starting the day after, at the rent the lease ends on", async () => {
    const res = await request(app).post(`/api/leases/${lease.id}/renew`).send({});
    expect(res.status).toBe(201);
    const r = res.body;
    expect(r.stage).toBe("DRAFT");
    expect(r.renewsLeaseId).toBe(lease.id);
    expect([day(r.startDate), day(r.endDate)]).toEqual(["2027-09-01", "2028-08-31"]);
    expect(Number(r.monthlyRent)).toBe(1850);
    expect(r.leaseTenants.map((lt) => lt.tenantId)).toEqual([tenant.id]);
    expect(r.fees.map((f) => f.name)).toEqual(["Trash"]);
    // Answers about the earlier lease only don't come along.
    expect(r.facts.holdingDeposit).toBeUndefined();
    expect(r.facts.rentSchedule).toBeUndefined();
    // Today's library wording, not the earlier lease's frozen text.
    const holdover = r.leaseClauses.find((c) => c.sourceTemplateId === "holdover");
    expect(holdover.bodyText).not.toBe("Old wording");
    expect(holdover.frozenText).toBeNull();
    // The carry-over clause goes on, filled from the earlier lease.
    const carry = r.leaseClauses.find((c) => c.sourceTemplateId === "deposit-carryover-renewal");
    expect(carry).toBeTruthy();
    const page = await request(app).get(`/api/leases/${r.id}`);
    const shown = page.body.leaseClauses.find((c) => c.sourceTemplateId === "deposit-carryover-renewal");
    expect(shown.resolvedBodyText).toMatch(/ends on 8\/31\/2027/);
    expect(shown.resolvedBodyText).toMatch(/totaling \$1,800\.00/);
    expect(page.body.renewal.renews).toMatchObject({ id: lease.id, carriedOver: 1800, depositsMoved: false });
    // A draft renewal shows what it renews, not its own end.
    expect(page.body.renewal.guide).toBeNull();
  });

  it("takes a new rent, and refuses a second renewal or one after a move-out", async () => {
    const res = await request(app).post(`/api/leases/${lease.id}/renew`).send({ monthlyRent: 1900 });
    expect(Number(res.body.monthlyRent)).toBe(1900);
    const again = await request(app).post(`/api/leases/${lease.id}/renew`).send({});
    expect(again.status).toBe(409);
    expect(again.body.renewalId).toBe(res.body.id);
    await prisma.lease.update({ where: { id: res.body.id }, data: { deleted: true, deletedAt: new Date() } });
    await prisma.leaseMoveOut.create({ data: { leaseId: lease.id, reason: "TERM_ENDED", movedOutOn: new Date("2027-08-31") } });
    expect((await request(app).post(`/api/leases/${lease.id}/renew`).send({})).body.error).toMatch(/moved out/);
  });

  it("shows the ending lease's deadlines and its renewal", async () => {
    const renewal = (await request(app).post(`/api/leases/${lease.id}/renew`).send({ monthlyRent: 1900 })).body;
    const page = await request(app).get(`/api/leases/${lease.id}`);
    expect(page.body.renewal.renewals.map((x) => x.id)).toEqual([renewal.id]);
    expect(page.body.renewal.guide).toMatchObject({ endsOn: "2027-08-31", justCause: true });
    expect(page.body.renewal.guide.deadlines[0]).toMatchObject({ key: "nonrenewal", by: "2027-06-02" });
  });

  it("moves the deposits held to the renewal when it's signed", async () => {
    const renewal = (await request(app).post(`/api/leases/${lease.id}/renew`).send({})).body;
    await prisma.lease.update({ where: { id: renewal.id }, data: { stage: "OUT_FOR_SIGNING", documentKey: `leases/${renewal.id}/signed.pdf` } });
    expect((await request(app).post(`/api/leases/${renewal.id}/mark-signed`).send({})).status).toBe(200);
    const deposits = await prisma.deposit.findMany({ where: { propertyId: property.id } });
    expect(deposits.map((d) => [d.leaseId, Number(d.amountHeld), day(d.dateReceived)])).toEqual([[renewal.id, 1800, "2026-08-20"]]);
  });

  it("doesn't move a deposit whose return has started", async () => {
    const renewal = (await request(app).post(`/api/leases/${lease.id}/renew`).send({})).body;
    await prisma.leaseSettlement.create({ data: { leaseId: lease.id } });
    await prisma.lease.update({ where: { id: renewal.id }, data: { stage: "OUT_FOR_SIGNING", documentKey: "k" } });
    await request(app).post(`/api/leases/${renewal.id}/mark-signed`).send({});
    expect((await prisma.deposit.findFirst()).leaseId).toBe(lease.id);
  });

  it("shows what's owed at renewal, and the Settlement card counts rent left on the earlier lease", async () => {
    // A lease that started three months ago: four rents due so far (the 1st of
    // each month), three paid on time, the first unpaid and late.
    const now = new Date();
    const start = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() - 3, 1));
    const end = new Date(Date.UTC(start.getUTCFullYear() + 1, start.getUTCMonth(), 0));
    const entityId = (await prisma.property.findUnique({ where: { id: property.id } })).entityId;
    await prisma.lease.update({ where: { id: lease.id }, data: { startDate: start, endDate: end, rentDueDay: 1, lateFeeAmount: "50.00", lateFeeGraceDays: 5, facts: {} } });
    for (let m = 1; m <= 3; m++) {
      const period = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + m, 1));
      await prisma.income.create({ data: { userId: user.id, entityId, propertyId: property.id, leaseId: lease.id, category: "RENT", amount: "1800.00", date: period, appliesToPeriod: period } });
    }
    await prisma.maintenanceRequest.create({ data: { userId: user.id, entityId, propertyId: property.id, title: "Broken blind", chargeLeaseId: lease.id, chargeAmount: "40.00", chargedOn: new Date() } });

    let owed = (await request(app).get(`/api/leases/${lease.id}`)).body.renewal.owed;
    expect(owed).toMatchObject({ rent: 1800, lateFees: 50, charges: 40, total: 1890, canHoldSigning: false, earlier: { total: 0, leases: [] } });
    expect(owed.leases[0].periods.map((p) => p.dueDate)).toEqual([day(start)]);
    expect(owed.chargeList.map((c) => [c.title, c.unpaid])).toEqual([["Broken blind", 40]]);

    // The renewal draft shows what's owed under the lease it renews; Texas may hold the signing.
    await prisma.property.update({ where: { id: property.id }, data: { state: "TX" } });
    const renewal = (await request(app).post(`/api/leases/${lease.id}/renew`).send({})).body;
    owed = (await request(app).get(`/api/leases/${renewal.id}`)).body.renewal.owed;
    expect(owed).toMatchObject({ total: 1890, canHoldSigning: true });

    // Signed and later moved out of: the deposit moved to the renewal, and the
    // settlement counts the earlier lease's unpaid rent and late fee.
    await prisma.lease.update({ where: { id: renewal.id }, data: { stage: "OUT_FOR_SIGNING", documentKey: "k" } });
    await request(app).post(`/api/leases/${renewal.id}/mark-signed`).send({});
    // The renewal starts clean: nothing owed on it, the earlier lease's debt only a note.
    owed = (await request(app).get(`/api/leases/${renewal.id}`)).body.renewal.owed;
    expect(owed).toMatchObject({ total: 0, leases: [], chargeList: [] });
    expect(owed.earlier.total).toBe(1890);
    expect(owed.earlier.leases).toEqual([expect.objectContaining({ leaseId: lease.id, endDate: day(end), rent: 1800, lateFees: 50, charges: 40, total: 1890 })]);
    await prisma.lease.update({ where: { id: renewal.id }, data: { startDate: start, endDate: end } });
    await prisma.leaseMoveOut.create({ data: { leaseId: renewal.id, reason: "TERM_ENDED", movedOutOn: start, rentChargedThrough: new Date(start.getTime() - 86400000) } });
    const { liveSettlementFigures, loadSettlementLease } = require("../lib/settlementLoad");
    const f = await liveSettlementFigures(await loadSettlementLease(renewal.id));
    expect(f.rentOwed).toBe(1800);
    expect(f.lateFeesOwed).toBe(50);
    expect(f.earlierLeases).toEqual([expect.objectContaining({ leaseId: lease.id, rent: 1800, lateFees: 50 })]);
    expect(f.depositsHeld).toBe(1800);
  });

  it("lists leases nearing their end for the Dashboard, until a renewal is signed", async () => {
    const end = new Date(Date.now() + 60 * 86400000);
    const start = new Date(end.getTime() - 364 * 86400000);
    await prisma.lease.update({ where: { id: lease.id }, data: { startDate: start, endDate: end, facts: {} } });
    const far = await prisma.lease.create({ data: { propertyId: property.id, userId: user.id, startDate: new Date(), endDate: new Date(Date.now() + 300 * 86400000), leaseType: "FIXED", monthlyRent: "1000.00", stage: "SIGNED" } });
    let list = (await request(app).get("/api/leases/ending")).body;
    expect(list.map((x) => x.leaseId)).toEqual([lease.id]);
    expect(list[0]).toMatchObject({ property: "123 Main St", tenants: ["Jamie Rivera"], renewalId: null, ended: false });
    // Colorado's 91-day nonrenewal notice is already past 60 days out.
    expect(list[0].passedDeadlines.map((d) => d.label)).toEqual(["Notice if you won't renew"]);
    const renewal = (await request(app).post(`/api/leases/${lease.id}/renew`).send({})).body;
    expect((await request(app).get("/api/leases/ending")).body[0]).toMatchObject({ renewalId: renewal.id, passedDeadlines: [] });
    await prisma.lease.update({ where: { id: renewal.id }, data: { stage: "SIGNED" } });
    list = (await request(app).get("/api/leases/ending")).body;
    expect(list).toEqual([]);
    expect(far.id).toBeTruthy();
  });
  it("records a lease renewing itself: Rent Tracker bills the new term at its rent, and Undo takes it back", async () => {
    const own = await prisma.lease.create({
      data: { propertyId: property.id, userId: user.id, startDate: new Date("2025-01-01"), endDate: new Date("2025-12-31"), leaseType: "FIXED", monthlyRent: "1500.00", stage: "SIGNED", signedAt: new Date("2024-12-20"), facts: { automaticRenewal: "yes", renewalPeriodType: "term", renewalNoticeDays: 60 } },
    });
    // Without the clause on the lease, it doesn't renew itself.
    expect((await request(app).post(`/api/leases/${own.id}/renewal-periods`).send({ endDate: "2026-12-31" })).status).toBe(409);
    await prisma.leaseClause.create({ data: { leaseId: own.id, sourceTemplateId: "automatic-renewal-co", title: "Automatic Renewal", bodyText: "x", group: "Default & Termination", order: 1 } });
    expect((await request(app).post(`/api/leases/${own.id}/renewal-periods`).send({ endDate: "2025-12-31" })).status).toBe(400);
    const res = await request(app).post(`/api/leases/${own.id}/renewal-periods`).send({ endDate: "2026-12-31", monthlyRent: 1600 });
    expect(res.status).toBe(201);
    const page = await request(app).get(`/api/leases/${own.id}`);
    expect(page.body.renewal.guide).toMatchObject({ endsOn: "2026-12-31", autoRenewal: { clauseId: "automatic-renewal-co", renewsOn: "2027-01-01" } });
    expect(page.body.renewal.guide.deadlines.find((d) => d.key === "leaseLandlordNotice")).toMatchObject({ by: "2026-11-01" });
    const rows = (await request(app).get(`/api/leases/${own.id}/rent-tracker`)).body;
    const rentFor = (m) => rows.find((r) => day(r.dueDate).startsWith(m))?.expectedRent;
    expect([rentFor("2025-12"), rentFor("2026-06")]).toEqual([1500, 1600]);
    expect(rows.some((r) => day(r.dueDate) >= "2027-01-01")).toBe(false);
    // A higher rent is checked like a new lease's: the notice and Colorado's once-a-year limit warn, nothing blocks.
    const check = await request(app).post(`/api/leases/${own.id}/renewal-periods`).send({ endDate: "2026-12-31", monthlyRent: 1700, check: true });
    expect(check.status).toBe(409); // not yet: it renews on 2027-01-01
    // One increase, and Colorado sets no notice period for a written lease: nothing to warn.
    expect(page.body.renewal.periodWarnings).toEqual([]);
    await request(app).delete(`/api/leases/${own.id}/renewal-periods/last`);
    expect((await request(app).get(`/api/leases/${own.id}`)).body.renewal.periods).toEqual([]);
  });
});
