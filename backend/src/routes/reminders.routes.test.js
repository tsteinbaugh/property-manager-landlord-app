const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { allReminders, notifyReminders, duesOccurrence } = require("../lib/reminders");
const { runDailyJob } = require("../lib/notifications");

// Notifications, part 3 (docs/notifications.md, 2026-12-11): the landlord's
// reminders, worked out from the records; under To do until handled, told
// once by the daily job, and "Mark done" where no record settles them.
let signedIn = "clerk_landlord";
const app = createApp({
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: () => ({ userId: signedIn }),
  clerkClient: { users: { getUser: async (id) => ({ id, primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: "landlord@example.com", verification: { status: "verified" } }], firstName: null, lastName: null }) } },
});
const as = () => request(app);

const DAY = 86400000;
const today = new Date().toISOString().slice(0, 10);
const day = (n) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);

async function resetDatabase() {
  await prisma.delivery.deleteMany();
  await prisma.dailyJobRun.deleteMany();
  await prisma.reminderDone.deleteMany();
  await prisma.tenantDocument.deleteMany();
  await prisma.flooringSpec.deleteMany();
  await prisma.maintenanceSchedule.deleteMany();
  await prisma.paymentReceipt.deleteMany();
  await prisma.income.deleteMany();
  await prisma.deposit.deleteMany();
  await prisma.leaseClause.deleteMany();
  await prisma.leaseTenant.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("reminders (notifications part 3)", () => {
  let landlord;
  let entity;
  const property = (address1, state = "CO") => prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1, city: "Town", state, zip: "80530" } });
  const lease = (p, data) =>
    prisma.lease.create({ data: { userId: landlord.id, propertyId: p.id, startDate: new Date(day(-20)), endDate: new Date(day(345)), monthlyRent: 1500, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", ...data } });
  const kinds = async () => (await allReminders(landlord.id, today)).filter((i) => !i.hidden).map((i) => i.kind).sort();

  beforeEach(async () => {
    await resetDatabase();
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
  });
  afterAll(resetDatabase);

  it("reminds of a receipt only where the law requires one, until it's given", async () => {
    const pay = async (state, data = {}, facts) => {
      const p = await property(`${state} St`, state);
      if (facts) await prisma.property.update({ where: { id: p.id }, data: { facts } });
      const l = await lease(p);
      return prisma.income.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: p.id, leaseId: l.id, category: "RENT", amount: 1500, date: new Date(day(-1)), paidBy: "CASH", ...data } });
    };
    const due = async () => (await allReminders(landlord.id, today)).filter((i) => i.kind === "RECEIPT_DUE");
    await pay("CO"); // no rule
    await pay("CA"); // only when asked
    await pay("TX", { paidBy: "PERSONAL_CHECK" });
    await pay("TX", { date: new Date(day(-90)) }); // catching up old books
    await pay("DC", { paidBy: "PERSONAL_CHECK" });
    expect(await due()).toEqual([]);

    const tx = await pay("TX");
    let items = await due();
    expect(items).toHaveLength(1);
    expect(items[0]).toMatchObject({ key: `receipt:income:${tx.id}`, doneable: true, urgent: false, link: `/finances/${tx.propertyId}?receipt=${tx.id}` });
    expect(items[0].text).toMatch(/^TX St: give a receipt for the \$1,500\.00 rent payment of .*, now\.$/);
    const receipt = await prisma.paymentReceipt.create({ data: { userId: landlord.id, leaseId: tx.leaseId, incomeId: tx.id, number: 49, how: "SEND", text: {}, payment: {}, pdfKey: "x", sentTo: [] } });
    expect(await due()).toEqual([]);
    await prisma.paymentReceipt.update({ where: { id: receipt.id }, data: { voidedAt: new Date() } });
    expect(await due()).toHaveLength(1);
    await prisma.paymentReceipt.update({ where: { id: receipt.id }, data: { voidedAt: null } });
    expect(await due()).toEqual([]);

    // Delaware's 15 days: late after that.
    const de = await pay("DE", { date: new Date(day(-20)) });
    expect((await due())[0]).toMatchObject({ at: day(-5), urgent: true });
    expect((await as().post("/api/notifications/reminders/done").send({ key: `receipt:income:${de.id}` })).status).toBeLessThan(300);
    expect(await due()).toEqual([]);

    // Maine wants a signature: an e-mailed receipt leaves the reminder.
    const me = await pay("ME");
    await prisma.paymentReceipt.create({ data: { userId: landlord.id, leaseId: me.leaseId, incomeId: me.id, number: 50, how: "SEND", text: {}, payment: {}, pdfKey: "x", sentTo: [] } });
    expect((await due())[0].text).toMatch(/Receipt No\. 50 was e-mailed, but .* needs a signed one/);
    await prisma.paymentReceipt.updateMany({ where: { number: 50 }, data: { signedAt: new Date() } });
    expect(await due()).toEqual([]);

    // New York: a personal check needs one only once a tenant has asked in writing.
    const ny = await pay("NY", { paidBy: "PERSONAL_CHECK", date: new Date(today) });
    expect(await due()).toEqual([]);
    const user = await prisma.user.create({ data: { clerkId: "clerk_ny", email: "ny@example.com", role: "tenant" } });
    const t = await prisma.tenant.create({ data: { userId: landlord.id, propertyId: ny.propertyId, firstName: "Ny", lastName: "Lee" } });
    const access = await prisma.portalAccess.create({ data: { userId: user.id, tenantId: t.id, how: "LINK" } });
    await prisma.portalChange.create({ data: { accessId: access.id, tenantId: t.id, kind: "RECEIPT", status: "APPROVED", createdAt: new Date(day(-3)), changes: { leaseId: ny.leaseId, incomeId: "an-earlier-payment", what: "x" } } });
    expect((await due()).map((i) => i.key)).toEqual([`receipt:income:${ny.id}`]);
    await prisma.income.delete({ where: { id: ny.id } });

    const ma = await pay("MA");
    expect(await due()).toEqual([]);
    await prisma.deposit.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: ma.propertyId, leaseId: ma.leaseId, type: "SECURITY", amountHeld: 1500, dateReceived: new Date(day(-1)), paidBy: "PERSONAL_CHECK" } });
    expect((await due())[0]).toMatchObject({ link: `/leases/${ma.leaseId}#deposits-held`, text: expect.stringMatching(/give a signed receipt for the \$1,500\.00 security deposit payment/) });
    // Money added to it later is its own payment.
    const dep = await prisma.deposit.findFirst({ where: { leaseId: ma.leaseId } });
    await prisma.deposit.update({ where: { id: dep.id }, data: { amountHeld: 1700, amountReceived: 1500, additions: { create: { amount: 200, receivedOn: new Date(day(-1)), paidBy: "CASH" } } } });
    expect((await due()).map((i) => i.text.match(/\$[\d,.]+\d/)[0]).sort()).toEqual(["$1,500.00", "$200.00"]);
  }, 20000); // Takes about 7 seconds, over the 5-second default.

  it("reminds of a lease ending from 60 days out until a renewal is started", async () => {
    const p = await property("1 Elm St");
    const far = await lease(p, { startDate: new Date(day(-300)), endDate: new Date(day(65)) });
    // 65 days out in Colorado: nothing yet unless a notice deadline is within 14 days.
    const first = (await allReminders(landlord.id, today)).filter((i) => i.kind === "LEASE_ENDING");
    const near = await lease(await property("2 Oak St"), { startDate: new Date(day(-300)), endDate: new Date(day(45)) });
    const items = (await allReminders(landlord.id, today)).filter((i) => i.kind === "LEASE_ENDING");
    expect(items.map((i) => i.leaseId)).toContain(near.id);
    expect(items.length - first.length).toBe(1);
    const it = items.find((i) => i.leaseId === near.id);
    expect(it.text).toMatch(/^2 Oak St: the lease ends .+\. Renew, go month to month, or plan the move-out\./);
    expect(it.link).toBe(`/leases/${near.id}#lease-end`);
    // A fixed term: "Send a notice of nonrenewal", opening the notice filled in.
    expect(it.send).toEqual({ label: "Send a notice of nonrenewal", link: `/leases/${near.id}?notice=NONRENEWAL&endsOn=${day(45)}#notices-sent` });
    // Scoped to its lease page and property page; not another lease's.
    expect((await as().get(`/api/notifications/needs-attention?leaseId=${near.id}`)).body.todo.map((t) => t.kind)).toContain("LEASE_ENDING");
    expect((await as().get(`/api/notifications/needs-attention?leaseId=${far.id}`)).body.todo.some((t) => t.leaseId === near.id)).toBe(false);

    // Renew: a renewal draft exists, so it's handled.
    await lease(await prisma.property.findUnique({ where: { id: near.propertyId } }), { renewsLeaseId: near.id, stage: "DRAFT", startDate: new Date(day(46)), endDate: new Date(day(410)) });
    expect((await allReminders(landlord.id, today)).filter((i) => i.kind === "LEASE_ENDING" && i.leaseId === near.id)).toEqual([]);
  });

  it("lists overdue rent with the late fee as its own figure, until it's paid", async () => {
    const p = await property("3 Pine St");
    const l = await lease(p, { startDate: new Date(day(-50)), endDate: new Date(day(315)), lateFeeCharged: true, lateFeeAmount: 75, lateFeeGraceDays: 5 });
    const rent = (await allReminders(landlord.id, today)).find((i) => i.kind === "RENT_OVERDUE");
    expect(rent).toMatchObject({ leaseId: l.id, link: `/finances/${p.id}` });
    expect(rent.text).toMatch(/^3 Pine St: \$[\d,]+\.\d\d rent and \$[\d,]+\.\d\d in late fees unpaid, \d+ days? late\.$/);
  });

  it("reminds of renter's insurance, maintenance, spare flooring and the annual report, each scoped to its page", async () => {
    const p = await property("4 Ash St");
    const l = await lease(p);
    const t = await prisma.tenant.create({ data: { userId: landlord.id, propertyId: p.id, firstName: "Ana", lastName: "Lopez", applicationStatus: "APPROVED", rentersInsuranceExpirationDate: new Date(day(20)) } });
    await prisma.leaseTenant.create({ data: { leaseId: l.id, tenantId: t.id, role: "PRIMARY" } });
    // A tenant not on a current lease isn't reminded about.
    await prisma.tenant.create({ data: { userId: landlord.id, propertyId: p.id, firstName: "Old", lastName: "Tenant", rentersInsuranceExpirationDate: new Date(day(10)) } });
    await prisma.maintenanceSchedule.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: p.id, title: "HVAC filter", intervalDays: 90, nextDueDate: new Date(day(-1)) } });
    await prisma.maintenanceSchedule.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: p.id, title: "Gutters", intervalDays: 180, nextDueDate: new Date(day(30)) } });
    await prisma.flooringSpec.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: p.id, type: "LVP", location: "Kitchen", boxesLeftover: 0 } });
    await prisma.entity.update({ where: { id: entity.id }, data: { annualReportDueDate: new Date(day(30)) } });

    // (The lease started 20 days ago with nothing paid, so its rent is overdue too.)
    expect(await kinds()).toEqual(["ANNUAL_REPORT_DUE", "INSURANCE_EXPIRING", "MAINTENANCE_DUE", "RENT_OVERDUE", "SPARE_FLOORING_OUT"]);
    const items = await allReminders(landlord.id, today);
    expect(items.find((i) => i.kind === "INSURANCE_EXPIRING").text).toMatch(/^Ana Lopez's renter's insurance ends .+: ask for the renewed policy\.$/);
    expect(items.find((i) => i.kind === "MAINTENANCE_DUE").text).toMatch(/^4 Ash St: HVAC filter was due /);
    expect(items.find((i) => i.kind === "SPARE_FLOORING_OUT").text).toBe("4 Ash St: no spare flooring left for LVP in the Kitchen. Keep 2 or 3 boxes.");

    const tenantPage = (await as().get(`/api/notifications/needs-attention?tenantId=${t.id}`)).body.todo.map((x) => x.kind).sort();
    expect(tenantPage).toEqual(["INSURANCE_EXPIRING", "RENT_OVERDUE"]);
    const propertyPage = (await as().get(`/api/notifications/needs-attention?propertyId=${p.id}`)).body.todo.map((x) => x.kind).sort();
    expect(propertyPage).toEqual(["INSURANCE_EXPIRING", "MAINTENANCE_DUE", "RENT_OVERDUE", "SPARE_FLOORING_OUT"]);

    // Mark done: only a reminder no record settles.
    const report = items.find((i) => i.kind === "ANNUAL_REPORT_DUE");
    expect(report.doneable).toBe(true);
    expect((await as().post("/api/notifications/reminders/done").send({ key: items.find((i) => i.kind === "MAINTENANCE_DUE").key })).status).toBe(404);
    expect((await as().post("/api/notifications/reminders/done").send({ key: report.key })).status).toBe(204);
    expect(await kinds()).not.toContain("ANNUAL_REPORT_DUE");
    // Next year's date is a new reminder.
    await prisma.entity.update({ where: { id: entity.id }, data: { annualReportDueDate: new Date(day(40)) } });
    expect(await kinds()).toContain("ANNUAL_REPORT_DUE");
  });

  it("reminds of the notice a scheduled rent increase needs where the lease promises it (Oregon, 90 days)", async () => {
    const p = await property("5 Fir St", "OR");
    const l = await lease(p, { facts: { rentChanges: true, rentSchedule: [{ start: day(100), amount: 1600 }] } });
    await prisma.leaseClause.create({ data: { leaseId: l.id, title: "Scheduled rent", bodyText: "x", group: "RENT", order: 1, sourceTemplateId: "rent-escalation-or" } });
    const it = (await allReminders(landlord.id, today)).find((i) => i.kind === "RENT_INCREASE_NOTICE");
    expect(it).toMatchObject({ leaseId: l.id, doneable: true, at: day(10) });
    expect(it.send).toEqual({ label: "Send the notice", link: `/leases/${l.id}?notice=RENT_INCREASE&newRent=1600&effectiveOn=${day(100)}#notices-sent` });
    expect(it.text).toMatch(/^5 Fir St: give the tenants written notice that the rent goes to \$1,600\.00 on .+, by .+ \(the lease promises 90 days' written notice\)\.$/);
    // Without the clause, nothing.
    await prisma.leaseClause.deleteMany({ where: { leaseId: l.id } });
    expect((await allReminders(landlord.id, today)).some((i) => i.kind === "RENT_INCREASE_NOTICE")).toBe(false);
  });

  it("reminds of a tenant's ID, the property's insurance, property tax and association dues from the dates entered", async () => {
    const p = await property("7 Cedar St");
    const l = await lease(p, { monthlyRent: 0 });
    const t = await prisma.tenant.create({ data: { userId: landlord.id, propertyId: p.id, firstName: "Ana", lastName: "Lopez", applicationStatus: "APPROVED" } });
    await prisma.leaseTenant.create({ data: { leaseId: l.id, tenantId: t.id, role: "PRIMARY" } });
    const doc = await prisma.tenantDocument.create({ data: { tenantId: t.id, category: "ID", fileName: "license.jpg", documentKey: `tenants/${t.id}/x` } });
    expect(await kinds()).toEqual([]);

    // The expiration date is set on the tenant's page.
    expect((await as().patch(`/api/tenants/${t.id}/documents/${doc.id}`).send({ expiresOn: "nope" })).status).toBe(400);
    expect((await as().patch(`/api/tenants/${t.id}/documents/${doc.id}`).send({ expiresOn: day(30) })).status).toBe(200);
    // The property's dates on its page; a bad frequency is refused.
    expect((await as().put(`/api/properties/${p.id}`).send({ hoaDuesFrequency: "WEEKLY" })).status).toBe(400);
    const saved = await as().put(`/api/properties/${p.id}`).send({ insuranceRenewalDate: day(50), propertyTaxDueDate: day(20), hoaDuesDueDate: day(-28), hoaDuesFrequency: "MONTHLY" });
    expect(saved.status).toBe(200);

    expect(await kinds()).toEqual(["ASSOCIATION_DUES_DUE", "ID_EXPIRING", "PROPERTY_INSURANCE_RENEWAL", "PROPERTY_TAX_DUE"]);
    const items = await allReminders(landlord.id, today);
    expect(items.find((i) => i.kind === "ID_EXPIRING").text).toMatch(/^Ana Lopez's ID \(license\.jpg\) expires .+: ask for a current one\.$/);
    expect(items.find((i) => i.kind === "ASSOCIATION_DUES_DUE").at).toBe(duesOccurrence(day(-28), "MONTHLY", today));

    // A newer ID with no date, or a later one, settles it; a blank date clears a property date.
    await prisma.tenantDocument.create({ data: { tenantId: t.id, category: "ID", fileName: "new.jpg", documentKey: `tenants/${t.id}/y` } });
    await as().put(`/api/properties/${p.id}`).send({ propertyTaxDueDate: "" });
    expect(await kinds()).toEqual(["ASSOCIATION_DUES_DUE", "PROPERTY_INSURANCE_RENEWAL"]);
  });

  it("counts association dues forward from the date entered by their frequency", () => {
    expect(duesOccurrence("2026-01-31", "MONTHLY", "2026-03-20")).toBe("2026-03-31");
    expect(duesOccurrence("2026-01-31", "MONTHLY", "2026-03-10")).toBe("2026-02-28");
    expect(duesOccurrence("2026-01-15", "QUARTERLY", "2026-04-20")).toBe("2026-04-15");
    expect(duesOccurrence("2026-01-15", "QUARTERLY", "2026-05-01")).toBe("2026-07-15");
    expect(duesOccurrence("2026-01-15", "YEARLY", "2026-05-01")).toBe("2027-01-15");
    expect(duesOccurrence("2026-01-15", null, "2026-05-01")).toBe("2026-01-15");
  });

  it("tells each reminder once through the daily job, in today's summary", async () => {
    const p = await property("6 Birch St");
    await prisma.maintenanceSchedule.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: p.id, title: "Smoke detectors", intervalDays: 365, nextDueDate: new Date(day(3)) } });
    expect(await notifyReminders(today)).toEqual({ reminders: 1 });
    expect(await notifyReminders(today)).toEqual({ reminders: 0 });
    const n = await prisma.notification.findFirst({ where: { userId: landlord.id, kind: "MAINTENANCE_DUE" } });
    expect(n).toMatchObject({ propertyId: p.id, link: `/maintenance?propertyId=${p.id}` });
    // An action kind: in the bell, not under New.
    expect((await as().get("/api/notifications/needs-attention")).body.news).toEqual([]);

    // The daily job runs reminders, then the summary with them in it.
    await prisma.flooringSpec.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: p.id, type: "Tile", boxesLeftover: 0 } });
    await prisma.notification.updateMany({ data: { createdAt: new Date(Date.now() - 60000) } });
    const result = await runDailyJob(new Date(Date.now() + 60000), { force: true });
    expect(result).toMatchObject({ reminders: 1, summaries: 1 });
    const summary = await prisma.delivery.findFirst({ where: { summary: true } });
    expect(summary.text).toContain("Smoke detectors");
    expect(summary.text).toContain("no spare flooring left for Tile");
  });
});
