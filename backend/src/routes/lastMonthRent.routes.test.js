const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { buildRentTracker } = require("../lib/rentTracker");
const { computeSettlement, depositUpdates } = require("../lib/settlement");
const { depositCapProblem } = require("../lib/depositCaps");
const { LAST_MONTH_STATES, COUNTS_AS_DEPOSIT } = require("../lib/lastMonthRent");
const { CLAUSE_TEMPLATES } = require("../lib/clauseTemplates");
const { allReminders } = require("../lib/reminders");

// Last month's rent paid in advance, and the First and last month card (Taylor, 2026-12-17).
const app = createApp({
  r2: { getUploadUrl: async () => "u", getDownloadUrl: async () => "d", deleteObject: async () => {}, putObject: async () => {} },
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: () => ({ userId: "clerk_lmr" }),
  clerkClient: { users: { getUser: async () => ({ id: "clerk_lmr", primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: "landlord@example.com" }], firstName: "Taylor", lastName: null }) } },
});

async function resetDatabase() {
  await prisma.delivery.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.paymentReceipt.deleteMany();
  await prisma.income.deleteMany();
  await prisma.leaseSettlement.deleteMany();
  await prisma.deposit.deleteMany();
  await prisma.leaseMoveOut.deleteMany();
  await prisma.leaseClause.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("which places, and their clauses", () => {
  const TEMPLATES = Array.isArray(CLAUSE_TEMPLATES) ? CLAUSE_TEMPLATES : Object.values(CLAUSE_TEMPLATES);
  const ids = (st) => TEMPLATES.filter((t) => /^last-month-rent/.test(t.id) && t.states.includes(st)).map((t) => t.id);
  it("one last month's rent clause in each place that allows it, none in HI, GU and ME, and deposit wording where it counts as one", () => {
    expect(LAST_MONTH_STATES).toHaveLength(53);
    for (const st of LAST_MONTH_STATES) expect([st, ids(st).length]).toEqual([st, 1]);
    for (const st of ["HI", "GU", "ME"]) expect(ids(st)).toEqual([]);
    for (const st of COUNTS_AS_DEPOSIT.filter((s) => s !== "OR")) expect([st, ids(st)]).toEqual([st, ["last-month-rent-deposit"]]);
    expect(TEMPLATES.find((t) => t.id === "partial-first-month").states).not.toContain("MN");
  });
});

describe("Rent Tracker", () => {
  const lease = (o = {}) => ({ id: "l", startDate: "2026-01-01", endDate: "2026-12-31", status: "ACTIVE", leaseType: "FIXED", monthlyRent: "1000.00", lateFeeAmount: "50.00", lateFeeGraceDays: 3, facts: {}, moveOut: null, addenda: [], deposits: [{ id: "d", type: "LAST_MONTH", status: "HELD", amountHeld: "1000.00", dateReceived: "2026-01-01", appliesToPeriod: null }], ...o });
  const rows = (l, incomes = [], today = "2027-02-01") => buildRentTracker({ lease: l, incomes, today: new Date(today) });
  const credited = (r) => r.filter((x) => x.lastMonthCredit > 0).map((x) => [x.period.slice(0, 7), x.lastMonthCredit, x.balance, x.status]);

  it("pays the final month, with no late fee, and leaves the difference owed when rent has gone up", () => {
    expect(credited(rows(lease()))).toEqual([["2026-12", 1000, 0, "PAID"]]);
    const up = rows(lease({ monthlyRent: "1100.00" }));
    expect(up.find((r) => r.lastMonthCredit)).toMatchObject({ period: expect.stringMatching(/^2026-12/), rentBalance: 100 });
  });
  it("a partial final month uses only its rent", () => {
    expect(credited(rows(lease({ endDate: "2026-12-15" })))).toEqual([["2026-12", 483.87, 0, "PAID"]]);
  });
  it("no final month while the tenancy has no known end, until a move-out sets one", () => {
    expect(credited(rows(lease({ status: "MONTH_TO_MONTH" })))).toEqual([]);
    expect(credited(rows(lease({ facts: { automaticRenewal: true } })))).toEqual([]);
    const out = rows(lease({ facts: { automaticRenewal: true }, moveOut: { reason: "TERM_ENDED", movedOutOn: "2026-06-30", tenancyEndsOn: "2026-06-30", rentChargedThrough: "2026-06-30" } }));
    expect(credited(out)).toEqual([["2026-06", 1000, 0, "PAID"]]);
  });
  it("only what payments for that month don't cover, and only the month it's pinned to", () => {
    const paid = [{ id: "i", leaseId: "l", category: "RENT", amount: "1000", date: "2026-12-01", appliesToPeriod: "2026-12-01" }];
    expect(credited(rows(lease(), paid))).toEqual([]);
    const pinned = lease({ status: "MONTH_TO_MONTH" });
    pinned.deposits[0].appliesToPeriod = "2026-12-01";
    expect(credited(rows(pinned))).toEqual([["2026-12", 1000, 0, "PAID"]]);
  });
});

describe("settlement and deposit limits", () => {
  it("only what's left over counts, and a plain payment flags money going past rent", () => {
    const deposits = [{ id: "s", type: "SECURITY", amountHeld: "500", deductions: [] }, { id: "m", type: "LAST_MONTH", amountHeld: "1000", deductions: [] }];
    const rows = [{ period: "2026-12-01T00:00:00.000Z", rentBalance: 0, feeBalance: 0, lastMonthCredit: 600 }];
    const f = computeSettlement({ rows, deposits, settlement: null });
    expect(f).toMatchObject({ depositsHeld: 900, refundDue: 900, lastMonthBeyondRent: 0 });
    expect(depositUpdates(f, {}).map((u) => u.data.status)).toEqual(["FULLY_RETURNED", "PARTIALLY_RETURNED"]);
    const damage = computeSettlement({ rows, deposits, settlement: { charges: [{ id: "c", description: "Door", amount: "700" }], payments: [] } });
    expect(damage).toMatchObject({ refundDue: 200, lastMonthBeyondRent: 200 });
    const used = computeSettlement({ rows: [{ ...rows[0], lastMonthCredit: 1000 }], deposits, settlement: null });
    expect(depositUpdates(used, {})[1].data).toMatchObject({ status: "APPLIED", returnedAmount: 0 });
  });
  it("counts toward the limit only where it's treated as a deposit; Massachusetts holds it to the first month's rent", () => {
    const check = (state, facts, deposit = 1000) => depositCapProblem({ lease: { monthlyRent: 1000, startDate: "2027-01-01", endDate: "2027-12-31", leaseType: "FIXED", securityDepositTaken: deposit > 0, securityDepositAmount: deposit || null, facts }, property: { state, facts: {} }, tenants: [], prior: null });
    expect(check("NE", { lastMonthRent: true }).refuse).toMatch(/last month's rent of \$1,000\.00 come to \$2,000\.00/);
    expect(check("NE", { lastMonthRent: true }, 0).refuse).toBeNull();
    expect(check("AL", { lastMonthRent: true }).refuse).toBeNull();
    expect(check("MA", { lastMonthRent: true, lastMonthAmount: 1200 }).refuse).toMatch(/no more than the first month's rent/);
    expect(check("MA", { lastMonthRent: true }).refuse).toBeNull();
  });
});

describe("on a lease", () => {
  let landlord, entity;
  beforeEach(async () => {
    await resetDatabase();
    landlord = await prisma.user.create({ data: { clerkId: "clerk_lmr", email: "landlord@example.com", name: "Taylor" } });
    entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
  });
  afterAll(resetDatabase);
  const make = async (state, data = {}) => {
    const p = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "1 Elm St", city: "Town", state, zip: "80530" } });
    const t = await prisma.tenant.create({ data: { userId: landlord.id, propertyId: p.id, firstName: "Ann", lastName: "Lee", applicationStatus: "APPROVED" } });
    const l = await prisma.lease.create({ data: { userId: landlord.id, propertyId: p.id, startDate: new Date("2026-01-01"), endDate: new Date("2026-12-31"), leaseType: "FIXED", status: "ACTIVE", monthlyRent: 1500, rentDueDay: 1, ...data } });
    await prisma.leaseTenant.create({ data: { leaseId: l.id, tenantId: t.id, role: "PRIMARY" } });
    return l;
  };
  const facts = (id, f) => request(app).put(`/api/leases/${id}/facts`).send({ facts: f });
  const hold = (l, data = {}) => prisma.deposit.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: l.propertyId, leaseId: l.id, type: "LAST_MONTH", amountHeld: 1500, dateReceived: new Date("2026-01-01"), paidBy: "CASH", ...data } });

  it("a Yes adds the clause and fills it, a No takes it off; a partial first month is stated", async () => {
    const l = await make("WY", { startDate: new Date("2026-01-06") });
    const yes = await facts(l.id, { firstMonthRent: "PRORATED", firstRentDue: "SIGNING", depositsDue: "SIGNING", chargesFees: false, lastMonthRent: true, lastMonthDue: "SIGNING" });
    expect(yes.status).toBe(200);
    const text = (body, id) => body.leaseClauses.find((c) => c.sourceTemplateId === id);
    const resolved = (c) => JSON.stringify(c);
    expect(resolved(text(yes.body, "last-month-rent"))).toContain("Tenant will pay Landlord $1,500.00 when this Lease is signed.");
    const partial = resolved(text(yes.body, "partial-first-month"));
    expect(partial).toContain("Rent for the days from January 6, 2026 through January 31, 2026 is prorated. Tenant will pay $1,258.06 for those days when this Lease is signed.");
    expect(partial).toContain("The first full month's Rent is due on February 1, 2026.");
    expect(yes.body.lastMonth).toMatchObject({ offered: true, amount: 1500, carried: null });
    const no = await facts(l.id, { lastMonthRent: false });
    expect(text(no.body, "last-month-rent")).toBeUndefined();
  });

  it("isn't offered in Maine", async () => {
    const l = await make("ME");
    const r = await request(app).get(`/api/leases/${l.id}`);
    expect(r.body.lastMonth).toEqual({ offered: false });
  });

  it("is refused past a place's deposit limit", async () => {
    const l = await make("NE", { securityDepositTaken: true, securityDepositAmount: 1500 });
    expect((await facts(l.id, { lastMonthRent: true })).status).toBe(400);
  });

  it("is recorded like a deposit, with its own receipt wording in Massachusetts", async () => {
    const l = await make("MA", { stage: "SIGNED" });
    const made = await request(app).post("/api/deposits").send({ leaseId: l.id, type: "LAST_MONTH", amountHeld: 1500, dateReceived: "2026-01-01", paidBy: "CASH" });
    expect(made.status).toBe(201);
    const { kindOf } = require("../lib/receipts");
    expect(kindOf({ deposit: made.body })).toBe("LAST_MONTH");
    // G.L. c. 186, § 15B(2)(a): the amount, date, purpose, who received it and for whom, the premises, and the statements on interest and a forwarding address.
    const r = await request(app).post("/api/receipts/preview").send({ depositId: made.body.id, how: "PRINT" });
    expect(r.status).toBe(200);
    const text = JSON.stringify(r.body.text);
    for (const part of ["$1,500.00", "January 1, 2026", "1 Elm St", "Steinbaugh Estates LLC", "Received by", "applied as rent for the last month of the tenancy", "interest on this rent payment at the rate of five per cent per year", "forwarding address"]) expect(text).toContain(part);
  });

  it("reminds of the Massachusetts receipt, even for a check, until it's given", async () => {
    const l = await make("MA", { stage: "SIGNED" });
    const today = new Date().toISOString().slice(0, 10);
    const d = await hold(l, { dateReceived: new Date(today), paidBy: "PERSONAL_CHECK" });
    const due = async () => (await allReminders(landlord.id, today)).filter((i) => i.kind === "RECEIPT_DUE");
    expect((await due()).map((i) => i.key)).toEqual([`receipt:deposit:${d.id}`]);
    expect((await request(app).post("/api/receipts").send({ depositId: d.id, how: "PRINT" })).status).toBe(201);
    expect(await due()).toEqual([]);
  });

  it("carries over to a renewal that says so, when it's signed", async () => {
    const l = await make("WY", { stage: "SIGNED", facts: { lastMonthRent: true, lastMonthDue: "SIGNING" } });
    const d = await hold(l);
    const made = await request(app).post(`/api/leases/${l.id}/renew`).send({ monthlyRent: 1600 });
    expect(made.status).toBe(201);
    expect(made.body.facts).toMatchObject({ lastMonthRent: true, lastMonthAmount: 1500 });
    expect(made.body.lastMonth.carried).toBe(1500);
    const clause = JSON.stringify(made.body.leaseClauses.find((c) => c.sourceTemplateId === "last-month-rent"));
    expect(clause).toContain("Landlord holds $1,500.00 that Tenant paid as last month's Rent under the earlier lease. It carries over to this Lease.");
    expect(clause).not.toContain("Tenant will pay Landlord another");
    await prisma.lease.update({ where: { id: made.body.id }, data: { stage: "OUT_FOR_SIGNING", documentKey: "k" } });
    expect((await request(app).post(`/api/leases/${made.body.id}/mark-signed`)).status).toBe(200);
    expect((await prisma.deposit.findUnique({ where: { id: d.id } })).leaseId).toBe(made.body.id);
  });

  it("stays with the earlier lease when the renewal doesn't collect it, and what's left is settled at move-out", async () => {
    const l = await make("WY", { stage: "SIGNED", endDate: new Date("2026-06-15") });
    const d = await hold(l);
    const made = await request(app).post(`/api/leases/${l.id}/renew`).send({});
    await facts(made.body.id, { lastMonthRent: false });
    await prisma.lease.update({ where: { id: made.body.id }, data: { stage: "OUT_FOR_SIGNING", documentKey: "k" } });
    await request(app).post(`/api/leases/${made.body.id}/mark-signed`);
    expect((await prisma.deposit.findUnique({ where: { id: d.id } })).leaseId).toBe(l.id);
    const { loadSettlementLease, liveSettlementFigures } = require("../lib/settlementLoad");
    const figures = await liveSettlementFigures(await loadSettlementLease(made.body.id));
    // June 1 to 15 is $750; the other $750 is the tenant's.
    expect(figures.deposits).toEqual([expect.objectContaining({ id: d.id, used: 750, amountHeld: 750 })]);
  });

  it("going month to month keeps it on the month it paid, until the landlord says it wasn't used", async () => {
    const l = await make("WY", { stage: "SIGNED", startDate: new Date("2025-01-01"), endDate: new Date("2025-12-31") });
    const d = await hold(l, { dateReceived: new Date("2025-01-01") });
    expect((await request(app).put(`/api/leases/${l.id}`).send({ status: "MONTH_TO_MONTH" })).status).toBe(200);
    expect((await prisma.deposit.findUnique({ where: { id: d.id } })).appliesToPeriod.toISOString().slice(0, 7)).toBe("2025-12");
    await request(app).put(`/api/deposits/${d.id}`).send({ appliesToPeriod: null });
    expect((await prisma.deposit.findUnique({ where: { id: d.id } })).appliesToPeriod).toBeNull();
  });

  it("reminds a Massachusetts landlord of the yearly interest", async () => {
    const ma = await make("MA", { stage: "SIGNED", startDate: new Date("2026-03-01"), endDate: new Date("2028-02-28") });
    await hold(ma, { dateReceived: new Date("2026-03-01"), createdAt: new Date("2026-03-01") });
    const due = async (on) => (await allReminders(landlord.id, on)).filter((i) => i.kind === "LAST_MONTH_INTEREST_DUE");
    expect(await due("2027-02-27")).toEqual([]);
    expect(await due("2027-03-02")).toEqual([expect.objectContaining({ at: "2027-03-31", doneable: true, urgent: false })]);
  });
});
