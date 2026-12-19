const request = require("supertest");
const { PDFDocument } = require("pdf-lib");
const createApp = require("../app");
const prisma = require("../lib/prisma");

// Legal Tracker, phase 1 (Taylor, 2026-12-17): Colorado's court notices (JDF
// 99 A and 99 B) filled in from the lease, one issue per violation, delivery
// attempts logged (a delivery fixes the notice; after no one's home, the next
// attempt's day and a new copy), the reservation of rights on receipts and the
// reminders. The CARES Act and county are the property's answers, employer
// housing the lease's, and the language each tenant's (2026-12-17).
let signedIn = "clerk_a";
const puts = [];
const app = createApp({
  r2: {
    getUploadUrl: (key) => Promise.resolve(`https://r2.example.com/upload/${key}`),
    getDownloadUrl: (key) => Promise.resolve(`https://r2.example.com/download/${key}`),
    deleteObject: () => Promise.resolve(),
    putObject: (key, buf) => {
      puts.push({ key, buf });
      return Promise.resolve();
    },
  },
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: () => ({ userId: signedIn }),
  clerkClient: { users: { getUser: async (id) => ({ id, primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: `${id}@example.com`, verification: { status: "verified" } }], firstName: "Lee", lastName: "Owner" }) } },
});
const month = (n) => {
  const d = new Date();
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, 1));
};
const DAY = 86400000;
const day = (n) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);

async function resetDatabase() {
  await prisma.noticeAttempt.deleteMany();
  await prisma.legalNoticeIssue.deleteMany();
  await prisma.legalNotice.deleteMany();
  await prisma.legalIssue.deleteMany();
  await prisma.noticeDelivery.deleteMany();
  await prisma.sentNotice.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.reminderDone.deleteMany();
  await prisma.paymentReceipt.deleteMany();
  await prisma.delivery.deleteMany();
  await prisma.income.deleteMany();
  await prisma.leaseClause.deleteMany();
  await prisma.leaseTenant.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

// Several requests per test; 20 seconds leaves room on a busy machine.
describe("legal notices (Colorado JDF 99 A and 99 B)", { timeout: 20000 }, () => {
  let lease;
  let property;
  let user;

  async function setup(state = "CO", leaseData = {}) {
    await request(app).get("/api/me");
    user = await prisma.user.findUnique({ where: { clerkId: "clerk_a" } });
    const entity = await prisma.entity.create({ data: { userId: user.id, legalName: "Oak Homes LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { userId: user.id, entityId: entity.id, address1: "123 Main St", address2: "Unit 2", city: "Brighton", state, zip: "80601", facts: { propertyRulesList: ["No grills on the balcony"], caresActCovered: "NO", county: "Adams" } } });
    const ana = await prisma.tenant.create({ data: { userId: user.id, propertyId: property.id, firstName: "Ana", lastName: "Lopez", applicationStatus: "APPROVED", primaryLanguage: "ENGLISH" } });
    const ben = await prisma.tenant.create({ data: { userId: user.id, propertyId: property.id, firstName: "Ben", lastName: "Lopez", applicationStatus: "APPROVED", primaryLanguage: "ENGLISH" } });
    lease = await prisma.lease.create({ data: { userId: user.id, propertyId: property.id, startDate: month(-1), endDate: month(11), monthlyRent: 1000, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", lateFeeCharged: false, ...leaseData } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ana.id, role: "PRIMARY" } });
    firstTenant = ana.id;
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ben.id, role: "CO_TENANT" } });
    await prisma.leaseClause.create({ data: { leaseId: lease.id, sourceTemplateId: "pets-co", title: "Pets", bodyText: "No pets without written consent.", frozenText: "No pets without the Landlord's written consent.", group: "Pets", order: 1 } });
  }
  const base = () => `/api/leases/${lease.id}/legal-notices`;
  // The amount and due dates come from Rent Tracker: last month's and this month's rent.
  const rent = { kind: "RENT" };
  const mdy = (d) => `${String(d.getUTCMonth() + 1).padStart(2, "0")}/01/${d.getUTCFullYear()}`;
  const setFacts = async (facts) => prisma.property.update({ where: { id: property.id }, data: { facts: { ...(await prisma.property.findUnique({ where: { id: property.id } })).facts, ...facts } } });
  const pets = { kind: "TERM", term: "Pets", termKey: "clause:pets-co", description: "A dog has lived in the home since November 30." };
  const answers = {};
  const make = async (body) => {
    const r = await request(app).post(base()).send({ plannedOn: "2027-01-04", ...answers, ...body });
    expect(r.status).toBe(201);
    return r.body.notices;
  };
  const tryOn = (n, at, outcome, extra = {}) => request(app).post(`/api/legal-notices/${n.id}/attempts`).send({ at, outcome, ...(outcome === "HANDED" && !extra.tenantId && !extra.noTenant ? { tenantId: firstTenant } : {}), ...extra });
  let firstTenant;

  beforeEach(async () => {
    signedIn = "clerk_a";
    puts.length = 0;
    await resetDatabase();
  });
  afterAll(resetDatabase);

  it("offers the forms on a signed Colorado lease only, with the lease's terms and the rent owed", async () => {
    await setup();
    const r = await request(app).get(base());
    expect(r.body.offered).toBe(true);
    expect(r.body.terms.map((t) => t.label)).toEqual(["Pets", "Property rule 1"]);
    expect(r.body.terms[0].text).toBe("No pets without the Landlord's written consent.");
    expect(r.body.rent.amount).toBeGreaterThan(0);
    expect(r.body.rent.dueDates.length).toBeGreaterThan(0);
    await prisma.lease.update({ where: { id: lease.id }, data: { stage: "DRAFT" } });
    expect((await request(app).post(`${base()}/plan`).send({ plannedOn: "2027-01-04", reasons: [rent] })).status).toBe(409);
  });

  it("lists every active lease on the Legal page, the ones that can't take a notice last with why", async () => {
    await setup();
    await prisma.lease.create({ data: { userId: user.id, propertyId: property.id, startDate: month(0), endDate: month(12), monthlyRent: 1000, rentDueDay: 1, stage: "DRAFT", status: "ACTIVE" } });
    const list = (await request(app).get("/api/legal-issues/leases")).body;
    expect(list.map((l) => [l.id === lease.id, l.whyNot])).toEqual([[true, null], [false, "not signed yet"]]);
    expect(list[0].tenants).toBe("Ana Lopez, Ben Lopez");
  });

  it("isn't offered outside Colorado yet", async () => {
    await setup("WY");
    expect((await request(app).get(base())).body.offered).toBe(false);
    expect((await request(app).post(base()).send({ plannedOn: "2027-01-04", reasons: [rent] })).status).toBe(409);
  });

  it("counts the move-out date from the planned delivery day, 30 days unless the property page says it isn't covered", async () => {
    await setup();
    const plan = async (cares, extra = {}) => {
      await setFacts({ caresActCovered: cares, ...extra });
      return (await request(app).post(`${base()}/plan`).send({ plannedOn: "2027-01-04", reasons: [rent], caresActCovered: "NO" })).body.notices[0];
    };
    const no = await plan("NO");
    expect(no.form).toBe("JDF_99A");
    expect(no.days).toBe(10);
    expect(no.moveOutOn).toBe("2027-01-14");
    const unsure = await plan("UNSURE");
    expect(unsure.days).toBe(30);
    expect(unsure.moveOutOn).toBe("2027-02-03");
    expect(unsure.why).toMatch(/aren't sure/);
    // Unanswered counts as covered, and says to answer it on the property page.
    const blank = await plan(undefined);
    expect(blank.days).toBe(30);
    expect(blank.warnings.join(" ")).toMatch(/CARES Act question on the property page/);
    // A voucher or other covered program counts as covered.
    expect((await plan("NO", { programHousing: ["VOUCHER"] })).days).toBe(30);
  });

  it("warns for a tenant whose language isn't answered or isn't English", async () => {
    await setup();
    const [ana, ben] = await prisma.tenant.findMany({ where: { propertyId: property.id }, orderBy: { firstName: "asc" } });
    await prisma.tenant.update({ where: { id: ana.id }, data: { primaryLanguage: "SPANISH" } });
    await prisma.tenant.update({ where: { id: ben.id }, data: { primaryLanguage: null } });
    const w = (await request(app).post(`${base()}/plan`).send({ plannedOn: "2027-01-04", reasons: [rent] })).body.notices[0].warnings.join(" ");
    expect(w).toMatch(/Ana Lopez's primary language is Spanish: the notice must be in it\. The court publishes this form in Spanish/);
    expect(w).toMatch(/Add Ben Lopez's primary language on their page/);
    // The tenant page saves it, from the list only.
    expect((await request(app).put(`/api/tenants/${ben.id}`).send({ primaryLanguage: "KLINGON" })).status).toBe(400);
    expect((await request(app).put(`/api/tenants/${ben.id}`).send({ primaryLanguage: "OTHER", primaryLanguageOther: "Tigrinya" })).body.primaryLanguageOther).toBe("Tigrinya");
    const w2 = (await request(app).post(`${base()}/plan`).send({ plannedOn: "2027-01-04", reasons: [rent] })).body.notices[0].warnings.join(" ");
    expect(w2).toMatch(/Ben Lopez's primary language is Tigrinya: the notice must be in it\. The court doesn't publish this form in that language/);
  });

  it("gives 5 days only for a rent demand under the lease's exempt agreement clause, and 3 for employer housing", async () => {
    await setup();
    await prisma.leaseClause.create({ data: { leaseId: lease.id, sourceTemplateId: "exempt-residential-agreement-notice-co", title: "Notice of Exempt Residential Agreement", bodyText: "x", group: "Default & Termination", order: 2 } });
    const plan = (body) => request(app).post(`${base()}/plan`).send({ plannedOn: "2027-01-04", ...answers, ...body });
    // Only when the property is a single-family home and the owner has five or fewer (C.R.S. 13-40-104(5)(d)).
    let w = (await plan({ reasons: [rent] })).body.notices[0];
    expect(w.days).toBe(10);
    expect(w.warnings.join(" ")).toMatch(/Answer "Does this owner own five or fewer single-family rental homes\?" on the owner page/);
    await setFacts({ propertyType: "SINGLE_FAMILY" });
    await prisma.entity.update({ where: { id: property.entityId }, data: { facts: { fiveOrFewerSingleFamilyCO: false } } });
    w = (await plan({ reasons: [rent] })).body.notices[0];
    expect(w.days).toBe(10);
    expect(w.warnings.join(" ")).toMatch(/more than five single-family rental homes, so the notice gives 10 days/);
    await prisma.entity.update({ where: { id: property.entityId }, data: { facts: { fiveOrFewerSingleFamilyCO: true } } });
    expect((await plan({ reasons: [rent] })).body.notices[0].days).toBe(5);
    expect((await plan({ reasons: [rent, pets] })).body.notices[0].days).toBe(10);
    // Employer housing is the lease's own answer, never asked on the notice.
    expect((await plan({ reasons: [pets], employerHousing: true })).body.notices[0].days).toBe(10);
    await prisma.lease.update({ where: { id: lease.id }, data: { facts: { tenantIsEmployee: true, employeeHousingLink: "PART_OF_PAY" } } });
    expect((await plan({ reasons: [pets] })).body.notices[0].days).toBe(3);
    await prisma.lease.update({ where: { id: lease.id }, data: { facts: { tenantIsEmployee: true, employeeHousingLink: "NOT_TIED" } } });
    expect((await plan({ reasons: [pets] })).body.notices[0].days).toBe(10);
  });

  it("puts rent, a lease term and conduct on one 99 A with an issue for each", async () => {
    await setup();
    const [n] = await make({ reasons: [rent, pets, { kind: "CONDUCT", description: "Loud music after midnight, three times in December." }] });
    expect(n.form).toBe("JDF_99A");
    expect(n.issueIds).toHaveLength(3);
    const issues = await prisma.legalIssue.findMany({ where: { leaseId: lease.id } });
    expect(issues.map((i) => i.kind).sort()).toEqual(["CONDUCT", "LEASE_TERM", "UNPAID_RENT"]);
  });

  it("fills in the court's own form: tenants, reasons, home, rent and the move-out date", async () => {
    await setup();
    const [n] = await make({ reasons: [rent, pets] });
    const r = await request(app).post(`/api/legal-notices/${n.id}/print`);
    expect(r.body.downloadUrl).toMatch(/legal-notices/);
    const doc = await PDFDocument.load(puts[0].buf);
    const form = doc.getForm();
    expect(doc.getPageCount()).toBe(3);
    expect(form.getTextField("0.0").getText()).toBe("Ana Lopez, Ben Lopez");
    expect(form.getCheckBox("0.1").isChecked()).toBe(true);
    expect(form.getRadioGroup("Group3.0").getSelected()).toBe("The tenant had a regular residential agreement.");
    expect(form.getCheckBox("1A.0").isChecked()).toBe(true);
    expect(form.getTextField("1A.1").getText()).toBe("2000.00");
    expect(form.getTextField("1A.2").getText()).toBe(`${mdy(month(-1))}, ${mdy(month(0))}`);
    expect(form.getTextField("1B.1").getText()).toBe("Pets");
    expect(form.getTextField("1B.2").getText()).toMatch(/dog/);
    expect(form.getCheckBox("1C.0").isChecked()).toBe(false);
    expect(form.getTextField("4.1").getText()).toBe("123 Main St, Unit 2");
    expect(form.getTextField("4.3").getText()).toBe("Adams");
    expect(form.getTextField("4.7").getText()).toBe("1000.00");
    expect(form.getTextField("0.2").getText()).toBe("01/14/2027");
    expect(form.getTextField("0.3").getText()).toBe("11:59");
    expect(form.getRadioGroup("Group4.0").getSelected()).toBe("PM");
    // Date Served is the day it's printed for; how it was served waits for the log.
    expect(form.getTextField("7.1").getText()).toBe("01/04/2027");
    expect(form.getTextField("7.2").getText()).toBeUndefined();
    expect(form.getTextField("6.1").getText()).toBeUndefined();
    // Printing doesn't fix it.
    const fresh = (await request(app).get(`/api/legal-notices/${n.id}`)).body;
    expect(fresh.printedAt).toBeTruthy();
    expect(fresh.lockedAt).toBeNull();
  });

  it("stays editable until delivered; after no one's home only the next attempt's day changes", async () => {
    await setup();
    const [n] = await make({ reasons: [rent, pets] });
    const petsId = n.issueIds[1];
    const edited = await request(app).patch(`/api/legal-notices/${n.id}`).send({ plannedOn: "2027-01-11", reasons: [{ issueId: petsId, description: "Two dogs." }] });
    expect(edited.status).toBe(200);
    expect(edited.body.moveOutOn).toBe("2027-01-21");
    expect(edited.body.reasons[0].amount).toBe(2000);
    expect(edited.body.reasons[1].description).toBe("Two dogs.");
    await request(app).post(`/api/legal-notices/${n.id}/print`);
    expect((await tryOn(n, "2027-01-11T17:30", "NO_ONE_HOME")).status).toBe(201);
    let v = (await request(app).get(`/api/legal-notices/${n.id}`)).body;
    expect(v.lockedAt).toBeNull();
    expect(v.delivery.needsDay).toBe(true);
    expect(v.delivery.next).toMatch(/Pick the day of your next attempt and print a new copy/);
    expect((await request(app).patch(`/api/legal-notices/${n.id}`).send({ plannedOn: "2027-01-11" })).status).toBe(400);
    const next = await request(app).patch(`/api/legal-notices/${n.id}`).send({ plannedOn: "2027-01-12", reasons: [{ issueId: petsId, description: "Changed" }] });
    expect(next.status).toBe(200);
    expect(next.body.moveOutOn).toBe("2027-01-22");
    expect(next.body.reasons[1].description).toBe("Two dogs.");
    expect(next.body.needsReprint).toBe(true);
    expect(next.body.delivery.next).toMatch(/Next attempt: January 12, 2027/);
    await request(app).post(`/api/legal-notices/${n.id}/print`);
    expect((await request(app).get(`/api/legal-notices/${n.id}`)).body.needsReprint).toBe(false);
    const [ana] = await prisma.tenant.findMany({ where: { propertyId: property.id }, orderBy: { firstName: "asc" } });
    expect((await tryOn(n, "2027-01-12T17:30", "HANDED", { noTenant: true })).status).toBe(400);
    const handed = await tryOn(n, "2027-01-12T17:30", "HANDED", { tenantId: ana.id });
    expect(handed.status).toBe(201);
    expect(handed.body.attempts[1].tenantName).toBe("Ana Lopez");
    expect(handed.body.lockedAt).toBeTruthy();
    expect((await request(app).patch(`/api/legal-notices/${n.id}`).send({ plannedOn: "2027-01-13" })).status).toBe(409);
  });

  it("logs the attempts: posting after two days with no one home, with a photo, warning when posted too soon", async () => {
    await setup();
    const [a] = await make({ reasons: [rent] });
    await tryOn(a, "2027-01-04T17:30", "NO_ONE_HOME");
    await request(app).patch(`/api/legal-notices/${a.id}`).send({ plannedOn: "2027-01-05" });
    let v = (await request(app).get(`/api/legal-notices/${a.id}`)).body;
    expect(v.delivery.next).toMatch(/If no one's home then, you can post it on the door/);
    expect(v.moveOutOn).toBe("2027-01-15");
    await tryOn(a, "2027-01-05T09:00", "NO_ONE_HOME");
    v = (await request(app).get(`/api/legal-notices/${a.id}`)).body;
    expect(v.delivery.needsDay).toBe(false);
    expect(v.delivery.next).toMatch(/You can post the copy printed for January 5, 2027 on the door now/);
    // Left with someone needs their name.
    expect((await tryOn(a, "2027-01-05T09:05", "LEFT_WITH_RESIDENT")).status).toBe(400);
    const posted = await tryOn(a, "2027-01-05T09:10", "POSTED");
    expect(posted.body.servedOn).toBe("2027-01-05");
    // A photo of the notice on the door.
    const up = await request(app).post(`/api/legal-notices/${a.id}/attempts/${posted.body.attemptId}/photos/upload-url`).send({ fileName: "door.jpg", contentType: "image/jpeg" });
    expect(up.body.key).toMatch(new RegExp(`^leases/${lease.id}/legal-notices/${a.id}/attempts/${posted.body.attemptId}/`));
    expect((await request(app).post(`/api/legal-notices/${a.id}/attempts/${posted.body.attemptId}/photos`).send({ key: "leases/other/door.jpg" })).status).toBe(400);
    const withPhoto = await request(app).post(`/api/legal-notices/${a.id}/attempts/${posted.body.attemptId}/photos`).send({ key: up.body.key });
    expect(withPhoto.body.attempts.at(-1).photoCount).toBe(1);
    expect((await request(app).get(`/api/legal-notices/${a.id}/attempts/${posted.body.attemptId}/photos`)).body[0].url).toMatch(/door\.jpg/);
    expect(posted.body.serviceMethod).toBe("POSTING");
    expect(posted.body.warnings).toEqual([]);
    expect((await tryOn(a, "2027-01-06T09:00", "HANDED")).status).toBe(409);
    // The completed form for the court file.
    await request(app).post(`/api/legal-notices/${a.id}/print`);
    const form = (await PDFDocument.load(puts.at(-1).buf)).getForm();
    expect(form.getTextField("7.1").getText()).toBe("01/05/2027");
    expect(form.getTextField("7.2").getText()).toBe("01/04/2027, 01/05/2027");

    // Posting before the law's attempts isn't allowed (Taylor, 2026-12-17).
    const [b] = await make({ reasons: [{ kind: "CONDUCT", description: "Noise" }] });
    expect((await tryOn(b, "2027-01-04T17:00", "POSTED")).status).toBe(400);
    await tryOn(b, "2027-01-04T17:30", "NO_ONE_HOME");
    expect((await request(app).get(`/api/legal-notices/${b.id}`)).body.delivery.canPost).toBe(false);
    const early = await tryOn(b, "2027-01-04T18:00", "POSTED");
    expect(early.status).toBe(400);
    expect(early.body.error).toMatch(/only after 2 attempts on separate days with no one home \(1 so far\)/);
  });

  it("warns when it's delivered too late for its move-out date, and starts a new notice for the same issues", async () => {
    await setup();
    const [n] = await make({ reasons: [rent] });
    const late = await tryOn(n, "2027-01-08T12:00", "LEFT_WITH_RESIDENT", { person: "Sam Lopez" });
    expect(late.body.attempts[0].person).toBe("Sam Lopez");
    expect(late.body.delivery.late).toBe("2027-01-19");
    expect(late.body.warnings.join(" ")).toMatch(/too early/);
    const redo = await request(app).post(`/api/legal-notices/${n.id}/redo`).send({ plannedOn: "2027-01-11" });
    expect(redo.status).toBe(201);
    expect(redo.body.issueIds).toEqual(n.issueIds);
    expect(redo.body.lockedAt).toBeNull();
    expect((await prisma.legalNotice.findUnique({ where: { id: n.id } })).cancelledAt).toBeTruthy();
  });

  it("finds an earlier 99 A for the same term and offers a 99 B, with the Demand for the rest as a backup", async () => {
    await setup();
    const [first] = await make({ reasons: [pets, { kind: "CONDUCT", description: "Noise" }], caresActCovered: "NO" });
    await tryOn(first, "2027-01-04T17:30", "HANDED");
    // Another chance, if the landlord chooses it.
    const again = await request(app).post(`${base()}/plan`).send({ plannedOn: "2027-02-01", ...answers, reasons: [{ ...pets, repeat: "99A" }] });
    expect(again.body.notices.map((n) => n.form)).toEqual(["JDF_99A"]);
    expect(again.body.offers[0].earlier.servedOn).toBe("2027-01-04");
    // The repeat, with unpaid rent: choose the 99 B alone or both.
    const p = await request(app).post(`${base()}/plan`).send({ plannedOn: "2027-02-01", ...answers, reasons: [pets, rent] });
    expect(p.body.backupNeeded).toBe(true);
    expect(p.body.notes.join(" ")).toMatch(/starts the eviction by itself/);
    expect((await request(app).post(base()).send({ plannedOn: "2027-02-01", ...answers, reasons: [pets, rent] })).status).toBe(400);
    const only = await make({ plannedOn: "2027-02-01", reasons: [pets, rent], backup: "TERMINATE_ONLY" });
    expect(only.map((n) => n.form)).toEqual(["JDF_99B"]);
    const both = await make({ plannedOn: "2027-02-01", reasons: [pets, rent], backup: "BOTH" });
    expect(both.map((n) => n.form)).toEqual(["JDF_99B", "JDF_99A"]);
    const repeat = await prisma.legalIssue.findUnique({ where: { id: both[0].issueIds[0] } });
    expect(repeat.repeatOfId).toBe(first.issueIds[0]);
    // The 99 B names the term and the earlier Demand's served date.
    await request(app).post(`/api/legal-notices/${both[0].id}/print`);
    const form = (await PDFDocument.load(puts.at(-1).buf)).getForm();
    expect(form.getRadioGroup("Group2.0").getSelected()).toBe("Becuase of repeat violation of a material lease term.");
    expect(form.getTextField("2C.2").getText()).toBe("01/04/2027");
    expect(form.getCheckBox("2C.1").isChecked()).toBe(false);
    expect(form.getTextField("3.0").getText()).toMatch(/^Lease term violated: Pets\. A dog/);
    expect(form.getTextField("1.1").getText()).toBe("02/11/2027");
  });

  it("puts a serious violation on its own 99 B: 3 days, posting after one attempt", async () => {
    await setup();
    const [n] = await make({ reasons: [{ kind: "SUBSTANTIAL", substantialKind: "ENDANGERED", description: "Started a fire in the hallway." }] });
    expect(n.form).toBe("JDF_99B");
    expect(n.moveOutOn).toBe("2027-01-07");
    await tryOn(n, "2027-01-04T17:30", "NO_ONE_HOME");
    expect((await tryOn(n, "2027-01-04T17:40", "POSTED")).body.warnings).toEqual([]);
    await request(app).post(`/api/legal-notices/${n.id}/print`);
    const form = (await PDFDocument.load(puts.at(-1).buf)).getForm();
    expect(form.getRadioGroup("2B.0").getSelected()).toBe("Endangered the property or other tenants.");
  });

  it("closes only the issue that was settled, and lists issues on the Legal page", async () => {
    await setup();
    const [n] = await make({ reasons: [rent, pets] });
    const [rentId, petsId] = n.issueIds;
    const closed = await request(app).post(`/api/legal-issues/${rentId}/close`).send({ how: "PAID" });
    expect(closed.body.status).toBe("CLOSED");
    expect(closed.body.related.map((r) => r.status)).toEqual(["OPEN"]);
    const list = (await request(app).get("/api/legal-issues")).body.issues;
    expect(list.map((i) => [i.id, i.status])).toEqual([[petsId, "OPEN"], [rentId, "CLOSED"]]);
    const detail = (await request(app).get(`/api/legal-issues/${petsId}`)).body;
    expect(detail.title).toBe("Lease term: Pets");
    expect(detail.clauseText).toBe("No pets without the Landlord's written consent.");
    expect(detail.court.county).toBe("Adams");
    expect(detail.proofWarning).toMatch(/proof/);
  });

  it("shows the earliest safe day to file once the tenant's time runs out", async () => {
    await setup();
    const [n] = await make({ plannedOn: day(-30), reasons: [rent] });
    await tryOn(n, `${day(-30)}T12:00`, "HANDED");
    const issue = (await request(app).get(`/api/legal-issues/${n.issueIds[0]}`)).body;
    expect(issue.tone).toBe("act");
    expect(issue.fileFrom > n.moveOutOn).toBe(true);
    const todo = (await request(app).get("/api/notifications/needs-attention")).body.todo || [];
    expect(todo.some((t) => t.kind === "LEGAL_TIME_UP")).toBe(true);
  });

  it("reminds the landlord to deliver it once the planned day comes", async () => {
    await setup();
    await make({ plannedOn: day(-1), reasons: [rent] });
    const todo = (await request(app).get("/api/notifications/needs-attention")).body.todo || [];
    expect(todo.find((t) => t.kind === "LEGAL_DELIVER").text).toMatch(/deliver the Demand for Compliance/);
  });

  it("reserves the landlord's rights on receipts while a delivered Notice to Terminate is open", async () => {
    await setup();
    const [n] = await make({ reasons: [{ kind: "SUBSTANTIAL", substantialKind: "FELONY", description: "x" }] });
    const income = await prisma.income.create({ data: { userId: user.id, entityId: property.entityId, propertyId: property.id, leaseId: lease.id, category: "RENT", amount: 1000, date: month(0), appliesToPeriod: month(-1), paidBy: "CASH" } });
    const note = async () => ((await request(app).post("/api/receipts/preview").send({ incomeId: income.id })).body.text.notes || []).find((x) => x.startsWith("Accepted with reservation"));
    expect(await note()).toBeUndefined();
    await tryOn(n, "2027-01-04T12:00", "HANDED");
    expect(await note()).toMatch(/payment of \$1,000\.00, received .*, is applied to Rent for .*\. Accepting it does not withdraw or waive the Notice to Terminate Tenancy served January 4, 2027/);
    await request(app).post(`/api/legal-issues/${n.issueIds[0]}/close`).send({ how: "MOVED_OUT" });
    expect(await note()).toBeUndefined();
  });

  it("e-mails a copy once delivered, into the portal and the lease's Notices log, once", async () => {
    await setup();
    const [ana] = await prisma.tenant.findMany({ where: { propertyId: property.id }, orderBy: { firstName: "asc" } });
    await prisma.tenant.update({ where: { id: ana.id }, data: { email: "ana@example.com", phone: "303-555-0100", phoneTexts: false } });
    const ben = (await prisma.tenant.findMany({ where: { propertyId: property.id }, orderBy: { firstName: "asc" } }))[1];
    await prisma.tenant.update({ where: { id: ben.id }, data: { phone: "303-555-0101", phoneTexts: true } });
    const [n] = await make({ reasons: [rent] });
    expect((await request(app).post(`/api/legal-notices/${n.id}/send-copy`)).status).toBe(409);
    await tryOn(n, "2027-01-04T12:00", "HANDED");
    const sent = await request(app).post(`/api/legal-notices/${n.id}/send-copy`);
    expect(sent.status).toBe(201);
    expect(sent.body.sent).toEqual({ emailed: ["Ana Lopez"], texted: ["Ben Lopez"], portal: [], none: [] });
    const text = await prisma.delivery.findFirst({ where: { channel: "PHONE", kind: "LEGAL_NOTICE_TEXT" } });
    expect(text.toAddress).toBe("303-555-0101");
    expect(text.text).toMatch(/Demand for Compliance was delivered to your home on .*January 4, 2027/);
    expect(sent.body.answers.copySentAt).toBeTruthy();
    const log = await prisma.sentNotice.findMany({ where: { leaseId: lease.id }, include: { deliveries: true } });
    expect(log.map((x) => [x.kind, x.title])).toEqual([["LEASE_VIOLATION_COPY", "Demand for Compliance (JDF 99 A)"]]);
    expect(log[0].deliveries.map((d) => [d.paperMethod, d.paperOn.toISOString().slice(0, 10)])).toEqual([["HAND", "2027-01-04"], ["HAND", "2027-01-04"]]);
    expect(log[0].text.paragraphs[0]).toMatch(/delivered to your home on paper on .*January 4, 2027 \(handed over in person\)\. This e-mail is a copy/);
    const mail = await prisma.delivery.findFirst({ where: { kind: "FORMAL_NOTICE", tenantId: ana.id } });
    expect(mail).toBeTruthy();
    expect((await request(app).post(`/api/legal-notices/${n.id}/send-copy`)).status).toBe(409);
  });

  it("sends again only to tenants not reached, once they can be", async () => {
    await setup();
    const [n] = await make({ reasons: [rent] });
    await tryOn(n, "2027-01-04T12:00", "HANDED");
    const first = await request(app).post(`/api/legal-notices/${n.id}/send-copy`);
    expect(first.body.sent.none).toEqual(["Ana Lopez", "Ben Lopez"]);
    const [ana] = await prisma.tenant.findMany({ where: { propertyId: property.id }, orderBy: { firstName: "asc" } });
    await prisma.tenant.update({ where: { id: ana.id }, data: { phone: "303-555-0100" } });
    const again = await request(app).post(`/api/legal-notices/${n.id}/send-copy`);
    expect(again.body.sent).toEqual({ emailed: [], texted: ["Ana Lopez"], portal: [], none: ["Ben Lopez"] });
    expect(again.body.answers.copySentTo.texted).toEqual(["Ana Lopez"]);
    expect(again.body.answers.copySentTo.none).toEqual(["Ben Lopez"]);
  });

  // "Give with this notice" (Taylor, 2026-12-18): a city's own paper, kept
  // separate from the court's form, listed on the notice and recorded at delivery.
  it("lists Boulder's legal-help notice with every notice there, and records it at delivery", async () => {
    await setup();
    await prisma.property.update({ where: { id: property.id }, data: { city: "Boulder" } });
    const [n] = await make({ reasons: [pets] });
    expect(n.documents.map((d) => [d.id, d.required])).toEqual([["eviction-legal-help-notice-boulder", true]]);
    expect(n.documents[0].files[0].file).toBe("/notice-documents/boulder-eviction-legal-help-notice-1.pdf");
    // The city limits aren't answered yet: listed, with a warning.
    expect(n.warnings.join(" ")).toMatch(/inside the city or town limits/);
    await setFacts({ insideCityLimits: true });
    expect((await request(app).get(`/api/legal-notices/${n.id}`)).body.warnings.join(" ")).not.toMatch(/city or town limits/);
    // A delivery says whether it went with the notice.
    const blank = await tryOn(n, "2027-01-04T12:00", "HANDED");
    expect(blank.status).toBe(400);
    expect(blank.body.error).toMatch(/Notice of Legal and Rental Assistance/);
    const done = await tryOn(n, "2027-01-04T12:00", "HANDED", { documentsGiven: { "eviction-legal-help-notice-boulder": false } });
    expect(done.status).toBe(201);
    expect(done.body.attempts[0].documentsGiven).toEqual([{ id: "eviction-legal-help-notice-boulder", title: "Notice of Legal and Rental Assistance for Tenants Facing Eviction", given: false }]);
    expect(done.body.delivery.documentsMissing).toBe(true);
    const issue = (await request(app).get(`/api/legal-issues/${n.issueIds[0]}`)).body;
    expect([issue.tone, issue.line]).toEqual(["todo", expect.stringMatching(/without the city's "Notice of Legal and Rental Assistance.*start a new notice/)]);
    expect(done.body.warnings.join(" ")).toMatch(/didn't go with the notice.*start a new notice/);
    // The log keeps what was recorded, even after the limits answer changes.
    await setFacts({ insideCityLimits: false });
    expect((await request(app).get(`/api/legal-notices/${n.id}`)).body.attempts[0].documentsGiven).toEqual(done.body.attempts[0].documentsGiven);
    // No-one-home attempts aren't asked.
    const [m] = await make({ reasons: [rent] });
    expect((await tryOn(m, "2027-01-04T12:00", "NO_ONE_HOME")).status).toBe(201);
  });

  it("requires Denver's tenant rights notice with a rent demand only, offers it otherwise, and nothing outside the city", async () => {
    await setup();
    await prisma.property.update({ where: { id: property.id }, data: { city: "Denver" } });
    await prisma.tenant.update({ where: { id: firstTenant }, data: { primaryLanguage: "SPANISH" } });
    const p = (await request(app).post(`${base()}/plan`).send({ plannedOn: "2027-01-04", reasons: [rent, pets], backup: "BOTH" })).body.notices;
    const docs = p[0].documents;
    expect(docs.map((d) => [d.id, d.required])).toEqual([["tenant-rights-resources-denver", true]]);
    expect(docs[0].files.map((f) => [f.language, f.forTenant])).toEqual([["ENGLISH", true], ["SPANISH", true]]);
    const termOnly = (await request(app).post(`${base()}/plan`).send({ plannedOn: "2027-01-04", reasons: [pets] })).body.notices[0].documents[0];
    expect(termOnly.required).toBe(false);
    expect(termOnly.why).toMatch(/isn't required/);
    // Not required: a delivery saves without an answer.
    const [n] = await make({ reasons: [pets] });
    expect((await tryOn(n, "2027-01-04T12:00", "HANDED")).status).toBe(201);
    await setFacts({ insideCityLimits: false });
    expect((await request(app).post(`${base()}/plan`).send({ plannedOn: "2027-01-04", reasons: [rent] })).body.notices[0].documents).toEqual([]);
  });

  it("keeps each landlord's notices to themselves", async () => {
    await setup();
    const [n] = await make({ reasons: [rent] });
    signedIn = "clerk_b";
    await request(app).get("/api/me");
    expect((await request(app).get(`/api/legal-notices/${n.id}`)).status).toBe(404);
    expect((await request(app).get(`/api/legal-issues/${n.issueIds[0]}`)).status).toBe(404);
    expect((await request(app).get("/api/legal-issues")).body.issues).toEqual([]);
  });
});
