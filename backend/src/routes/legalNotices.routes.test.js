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
const objects = {};
const app = createApp({
  r2: {
    getObject: (key) => Promise.resolve(objects[key]),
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
  await prisma.legalProof.deleteMany();
  await prisma.legalFiling.deleteMany();
  await prisma.occupant.deleteMany();
  await prisma.benefitsQuestion.deleteMany();
  await prisma.portalAccess.deleteMany();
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
    expect(detail.proof.warning).toMatch(/No proof added yet/);
    // Rent proof is the ledger: no warning, and Rent Tracker listed.
    const rentDetail = (await request(app).get(`/api/legal-issues/${rentId}`)).body;
    expect(rentDetail.proof.warning).toBe(null);
    expect(rentDetail.proof.fromApp.map((x) => x.key)).toEqual(["ledger"]);
  });

  it("keeps proof by when it happened, never the upload day, with files, and flags a piece with no date (phase 2)", async () => {
    await setup();
    const [n] = await make({ reasons: [pets] });
    const issueId = n.issueIds[0];
    const proofUrl = `/api/legal-issues/${issueId}/proof`;
    const text = await request(app).post(proofUrl).send({ kind: "TEXT", happenedOn: "2026-12-02", happenedTime: "21:15", people: "Ana to me", description: "Says the dog is staying.", tenantIds: [firstTenant] });
    expect(text.status).toBe(201);
    const visit = await request(app).post(proofUrl).send({ kind: "IN_PERSON", happenedOn: "2026-11-30", people: "Me and Ben", description: "Saw the dog in the yard." });
    const undated = await request(app).post(proofUrl).send({ kind: "VOICEMAIL", description: "Neighbor's complaint." });
    expect(undated.status).toBe(201);
    const view = undated.body;
    expect(view.items.map((x) => x.kind)).toEqual(["IN_PERSON", "TEXT", "VOICEMAIL"]);
    expect(view.items[1]).toMatchObject({ happenedOn: "2026-12-02", happenedTime: "21:15", tenantNames: ["Ana Lopez"], warning: null });
    expect(view.items[2].warning).toMatch(/Add the day/);
    expect(view.warning).toBe(null);
    // Dating it later clears the flag.
    expect((await request(app).patch(`${proofUrl}/${undated.body.proofId}`).send({ happenedOn: "2026-12-05" })).body.items.at(-1).warning).toBe(null);
    // Bad dates, kinds and tenants are refused.
    expect((await request(app).post(proofUrl).send({ kind: "TEXT", happenedOn: "Dec 2" })).status).toBe(400);
    expect((await request(app).post(proofUrl).send({ kind: "SMOKE_SIGNAL" })).status).toBe(400);
    expect((await request(app).post(proofUrl).send({ kind: "TEXT", tenantIds: ["someone-else"] })).status).toBe(400);
    // A voicemail's audio file: an upload URL under this proof, then the key.
    const id = text.body.proofId;
    const up = await request(app).post(`${proofUrl}/${id}/files/upload-url`).send({ fileName: "voicemail 1.m4a", contentType: "audio/mp4" });
    expect(up.body.key).toMatch(new RegExp(`^leases/${lease.id}/legal-issues/${issueId}/proof/${id}/.+voicemail_1\\.m4a$`));
    expect((await request(app).post(`${proofUrl}/${id}/files/upload-url`).send({ fileName: "run.exe", contentType: "application/x-msdownload" })).status).toBe(400);
    expect((await request(app).post(`${proofUrl}/${id}/files`).send({ key: `leases/${lease.id}/elsewhere.m4a`, name: "x", contentType: "audio/mp4" })).status).toBe(400);
    const added = await request(app).post(`${proofUrl}/${id}/files`).send({ key: up.body.key, name: "voicemail 1.m4a", contentType: "audio/mp4" });
    expect(added.body.items.find((x) => x.id === id).files).toEqual([{ key: up.body.key, name: "voicemail 1.m4a", contentType: "audio/mp4" }]);
    expect((await request(app).post(`${proofUrl}/${id}/files/url`).send({ key: up.body.key })).body.url).toContain(up.body.key);
    expect((await request(app).post(`${proofUrl}/${id}/files/remove`).send({ key: up.body.key })).body.items.find((x) => x.id === id).files).toEqual([]);
    // Removed from the list, kept in the database.
    const left = await request(app).delete(`${proofUrl}/${visit.body.proofId}`);
    expect(left.body.items.map((x) => x.kind)).toEqual(["TEXT", "VOICEMAIL"]);
    expect(await prisma.legalProof.count({ where: { issueId } })).toBe(3);
    // A notice the app sent is picked, dated the day it was sent, and offered only once.
    const sent = await prisma.sentNotice.create({ data: { leaseId: lease.id, userId: user.id, kind: "OWED", title: "What's owed", text: { paragraphs: [] }, sentAt: new Date("2026-12-01T17:00:00Z") } });
    expect((await request(app).get(`/api/legal-issues/${issueId}`)).body.proof.sentNotices.map((x) => x.id)).toEqual([sent.id]);
    const picked = (await request(app).post(proofUrl).send({ kind: "APP_NOTICE", sentNoticeId: sent.id })).body;
    expect(picked.items[0]).toMatchObject({ kind: "APP_NOTICE", happenedOn: "2026-12-01", happenedTime: "10:00", sentNoticeTitle: "What's owed" });
    expect(picked.sentNotices).toEqual([]);
    // Editing its note keeps the notice.
    expect((await request(app).patch(`${proofUrl}/${picked.items[0].id}`).send({ description: "Sent before the notice." })).body.items[0].sentNoticeId).toBe(sent.id);
    // The delivery log is listed as the app's own proof.
    await tryOn(n, "2027-01-04T17:30", "HANDED");
    const after = (await request(app).get(`/api/legal-issues/${issueId}`)).body.proof;
    expect(after.fromApp).toHaveLength(1);
    expect(after.fromApp[0].text).toMatch(/Handed/i);
    // Another landlord can't see or add to it.
    signedIn = "clerk_b";
    expect((await request(app).post(proofUrl).send({ kind: "TEXT" })).status).toBe(404);
    signedIn = "clerk_a";
  });

  it("shows the earliest safe day to file once the tenant's time runs out", async () => {
    await setup();
    const [n] = await make({ plannedOn: day(-30), reasons: [rent] });
    await tryOn(n, `${day(-30)}T12:00`, "HANDED");
    const issue = (await request(app).get(`/api/legal-issues/${n.issueIds[0]}`)).body;
    expect(issue.tone).toBe("act");
    expect(issue.fileFrom > n.moveOutOn).toBe(true);
    // Asked after the notice's time has run: 7 days to answer.
    const coToday = require("../lib/visits").placeToday("CO");
    expect(issue.mediation.draft.answerBy).toBe(new Date(Date.parse(`${coToday}T00:00:00Z`) + 7 * DAY).toISOString().slice(0, 10));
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

  it("asks the tenants about benefits before filing, answered in the portal or from paper, and records the mediation (phase 2)", async () => {
    await setup();
    const [n] = await make({ reasons: [pets] });
    const issueId = n.issueIds[0];
    const url = `/api/legal-issues/${issueId}`;
    // Not asked yet: the draft, and the owner's two questions to answer.
    let m = (await request(app).get(url)).body.mediation;
    expect(m).toMatchObject({ tone: "todo", owner: { status: "UNKNOWN" } });
    expect(m.owner.missing).toEqual(["Does this owner have no more than five rental units in all, counting single-family homes?"]);
    expect(m.draft.text.paragraphs[1]).toBe("Question: Do you receive SSI, SSDI or Colorado Works cash assistance?");
    const coToday = require("../lib/visits").placeToday("CO");
    // They answer by the end of the notice's time: asking adds no wait.
    expect(m.draft.answerBy).toBe(n.moveOutOn);
    expect(m.draft.text.paragraphs[2]).toContain(`by ${require("../lib/formalNotices").longDay(n.moveOutOn)}`);
    // No more than five units in all (which can't hold more than five homes): no mediation.
    const entity = { id: property.entityId };
    await prisma.entity.update({ where: { id: entity.id }, data: { facts: { fiveOrFewerUnitsTotalCO: true } } });
    m = (await request(app).get(url)).body.mediation;
    expect([m.tone, m.complaint]).toEqual(["done", "SMALL_LANDLORD"]);
    // More than five single-family homes means more than five units.
    await prisma.entity.update({ where: { id: entity.id }, data: { facts: { fiveOrFewerSingleFamilyCO: false } } });
    expect((await request(app).get(url)).body.mediation.owner.status).toBe("NOT_EXEMPT");
    // Five or fewer homes but more units in all (3 homes and a 4-plex): not exempt.
    await prisma.entity.update({ where: { id: entity.id }, data: { facts: { fiveOrFewerSingleFamilyCO: true, fiveOrFewerUnitsTotalCO: false } } });
    // Ana is on the portal, Ben has neither e-mail nor portal: his goes on paper.
    await prisma.tenant.update({ where: { id: firstTenant }, data: { email: "ana@example.com" } });
    const anaUser = await prisma.user.create({ data: { clerkId: "clerk_ana", email: "ana@example.com", role: "tenant" } });
    const access = await prisma.portalAccess.create({ data: { userId: anaUser.id, tenantId: firstTenant, how: "LINK" } });
    const asked = await request(app).post(`${url}/benefits-question`);
    expect(asked.status).toBe(201);
    expect(asked.body.tone).toBe("wait");
    expect(asked.body.tenants.map((t) => [t.name, t.inPortal, t.emailed, t.paperNeeded])).toEqual([["Ana Lopez", true, true, false], ["Ben Lopez", false, false, true]]);
    expect((await request(app).post(`${url}/benefits-question`)).status).toBe(409);
    const sent = await prisma.sentNotice.findFirst({ where: { leaseId: lease.id, kind: "BENEFITS_QUESTION" } });
    expect(sent.title).toBe("Question About Benefits (Mediation Before an Eviction)");
    // Ana answers in the portal: it's on her To do until then, and final once given.
    signedIn = "clerk_ana";
    let rental = (await request(app).get(`/api/portal/rentals/${access.id}`)).body;
    expect(rental.needsAttention.todo.some((t) => t.kind === "BENEFITS_QUESTION")).toBe(true);
    const qid = rental.benefitsQuestions[0].id;
    expect((await request(app).post(`/api/portal/rentals/${access.id}/benefits/${qid}`).send({ answer: "MAYBE" })).status).toBe(400);
    rental = (await request(app).post(`/api/portal/rentals/${access.id}/benefits/${qid}`).send({ answer: "NO" })).body;
    expect(rental.benefitsQuestions).toEqual([]);
    expect((await request(app).post(`/api/portal/rentals/${access.id}/benefits/${qid}`).send({ answer: "YES" })).status).toBe(409);
    signedIn = "clerk_a";
    expect(await prisma.notification.count({ where: { userId: user.id, kind: "BENEFITS_ANSWERED" } })).toBe(1);
    // Ben hasn't answered: waiting until the answer-by day, then "didn't say".
    m = (await request(app).get(url)).body.mediation;
    expect(m.tenants.map((t) => [t.answer, t.by])).toEqual([["NO", "TENANT"], [null, null]]);
    await prisma.benefitsQuestion.updateMany({ data: { answerBy: new Date(Date.parse(`${coToday}T00:00:00Z`) - DAY) } });
    m = (await request(app).get(url)).body.mediation;
    expect([m.tone, m.complaint]).toEqual(["done", "DIDNT_SAY"]);
    expect(m.line).toMatch(/Ben Lopez didn't say/);
    // His paper answer comes back Yes: mediation first.
    expect((await request(app).post(`${url}/benefits-question/answers`).send({ tenantId: firstTenant, answer: "YES" })).status).toBe(409);
    const ben = m.tenants[1].id;
    m = (await request(app).post(`${url}/benefits-question/answers`).send({ tenantId: ben, answer: "YES", note: "Returned the page on the door." })).body;
    expect(m.tone).toBe("todo");
    expect(m.line).toMatch(/^Ben Lopez receives one of the benefits: mediation comes before filing\. Request it/);
    m = (await request(app).patch(`${url}/benefits-question/mediation`).send({ requestedOn: day(0), scheduledOn: day(10) })).body;
    expect(m.line).toMatch(/scheduled for/);
    expect((await request(app).patch(`${url}/benefits-question/mediation`).send({ outcome: "SHRUG" })).status).toBe(400);
    m = (await request(app).patch(`${url}/benefits-question/mediation`).send({ heldOn: day(10), outcome: "UNSUCCESSFUL" })).body;
    expect([m.tone, m.complaint]).toEqual(["done", "MEDIATED"]);
    m = (await request(app).patch(`${url}/benefits-question/mediation`).send({ outcome: "NO_SHOW" })).body;
    expect(m.tone).toBe("act");
    expect(m.complaint).toBeUndefined();
  });

  it("prepares the filing: the complaint, its attachments, the summons and an affidavit for each defendant (phase 2)", async () => {
    await setup();
    const [n] = await make({ plannedOn: day(-30), reasons: [rent, pets] });
    await tryOn(n, `${day(-30)}T12:00`, "HANDED");
    const [rentId, petsId] = n.issueIds;
    // An adult occupant is named too; a child isn't.
    await prisma.occupant.create({ data: { tenantId: firstTenant, name: "Kim Lopez", dateOfBirth: new Date("1990-05-01") } });
    await prisma.occupant.create({ data: { tenantId: firstTenant, name: "Lily Lopez", dateOfBirth: new Date(`${new Date().getUTCFullYear() - 6}-05-01`) } });
    // The signed lease, a PDF.
    const signed = await PDFDocument.create();
    signed.addPage();
    signed.addPage();
    objects["leases/signed.pdf"] = Buffer.from(await signed.save());
    await prisma.lease.update({ where: { id: lease.id }, data: { documentKey: "leases/signed.pdf" } });

    const started = await request(app).post(`/api/legal-issues/${rentId}/filing`);
    expect(started.status).toBe(201);
    let f = started.body;
    // Both issues on the notice, every tenant, the adult occupant, "and all other occupants".
    expect(f.issues.map((i) => [i.id, i.included])).toEqual([[rentId, true], [petsId, true]]);
    expect(f.defendantLine).toBe("Ana Lopez, Ben Lopez, Kim Lopez, and all other occupants");
    expect(f.notice).toMatchObject({ form: "JDF_99A", servedOn: day(-30), method: "PERSONAL" });
    expect(f.money.rentPerDay).toBe(32.88);
    expect(f.answers.explanation).toMatch(/^Unpaid rent: the Tenants owe \$/);
    expect(f.answers.explanation).toContain('Lease term violated: Pets. The lease says (Pets): "No pets without the Landlord\'s written consent." What happened: A dog has lived in the home since November 30.');
    expect(f.warnings.join(" ")).toMatch(/Active-duty servicemember/);
    expect(f.warnings.join(" ")).toMatch(/Oak Homes LLC is a company/);
    expect(f.warnings.join(" ")).toMatch(/Mediation isn.t settled yet/);
    expect((await request(app).get(`/api/legal-issues/${petsId}`)).body.filing.id).toBe(f.id);
    expect((await request(app).post(`/api/legal-issues/${petsId}/filing`)).status).toBe(409);

    // The answers.
    await prisma.tenant.updateMany({ where: { leaseTenants: { some: { leaseId: lease.id } } }, data: { isServicemember: false } });
    await prisma.entity.update({ where: { id: property.entityId }, data: { facts: { fiveOrFewerUnitsTotalCO: true } } });
    await setFacts({ caresActCovered: "NO", legalSubdivision: "Oak Park", legalLot: "4", legalBlock: "2" });
    expect((await request(app).patch(`/api/legal-filings/${f.id}`).send({ damages: "lots" })).status).toBe(400);
    f = (await request(app).patch(`/api/legal-filings/${f.id}`).send({ remote: true, interpreter: false, jury: true, damages: 250, signerName: "Lee Owner" })).body;
    expect(f.money.total).toBe(Math.round((f.money.rent + f.money.lateFees + 250) * 100) / 100);
    expect(f.money.fee).toBe(require("../lib/legalFiling").filingFee(f.money.total, "COUNTY", require("../lib/visits").placeToday("CO")) + f.money.jury);
    expect(f.military).toBe(false);
    expect(f.mediationBoxes).toEqual(["SMALL_LANDLORD"]);

    // The complaint.
    const print = async (doc) => {
      const r = await request(app).post(`/api/legal-filings/${f.id}/print`).send({ doc });
      expect(r.status).toBe(200);
      return PDFDocument.load(puts.at(-1).buf);
    };
    let pdf = await print("complaint");
    let form = pdf.getForm();
    expect(pdf.getPageCount()).toBe(6);
    expect(form.getTextField("π").getText()).toBe("Oak Homes LLC");
    expect(form.getTextField("7.0").getText()).toBe("Ana Lopez\nBen Lopez\nKim Lopez\nAnd all other occupants");
    expect([form.getTextField("7.3").getText(), form.getTextField("7.5").getText(), form.getTextField("7.6").getText()]).toEqual(["Adams", "Oak Park", "4"]);
    expect(form.getRadioGroup("Group7.8").getSelected()).toBe("No.");
    expect(form.getRadioGroup("Group8.3").getSelected()).toBe("By personal service under C.R.S. § 13-40-108.");
    expect(form.getTextField("8.1").getText()).toBe(`${day(-30).slice(5, 7)}/${day(-30).slice(8)}/${day(-30).slice(0, 4)}`);
    expect([form.getCheckBox("10A.1").isChecked(), form.getCheckBox("10B.1").isChecked(), form.getCheckBox("10B.2").isChecked()]).toEqual([true, true, false]);
    expect(form.getTextField("11.0").getText()).toContain("The lease says");
    expect(form.getTextField("12.1").getText()).toBe("250.00");
    expect(form.getRadioGroup("Group13.1").getSelected()).toBe("No.");
    expect(form.getCheckBox("14.1").isChecked()).toBe(true);
    expect([form.getRadioGroup("Group15.1").getSelected(), form.getCheckBox("15.5").isChecked()]).toEqual(["No.  Check why below.", true]);
    expect(form.getTextField("Sig1_Name").getText()).toBe("Lee Owner");
    // A long explanation runs onto the additional page.
    await request(app).patch(`/api/legal-filings/${f.id}`).send({ explanation: "The tenants keep a large dog. ".repeat(120) });
    pdf = await print("complaint");
    expect(pdf.getPageCount()).toBe(7);
    expect(pdf.getForm().getTextField("19.0").getText()).toMatch(/^Section 12, continued:/);

    // Attachments, labeled; the summons; an affidavit for one defendant.
    pdf = await print("attachment-1");
    expect(pdf.getPageCount()).toBe(2);
    pdf = await print("attachment-2");
    expect(pdf.getForm().getTextField("7.1").getText()).toBe(`${day(-30).slice(5, 7)}/${day(-30).slice(8)}/${day(-30).slice(0, 4)}`);
    expect((await request(app).post(`/api/legal-filings/${f.id}/print`).send({ doc: "attachment-3" })).status).toBe(404);
    form = (await print("summons")).getForm();
    expect([form.getDropdown("Court").getSelected()[0], form.getTextField("∆").getText()]).toEqual(["County Court", "Ana Lopez, Ben Lopez, Kim Lopez, and all other occupants"]);
    const ben = f.people.find((x) => x.name === "Ben Lopez");
    form = (await print(`affidavit:${ben.id}`)).getForm();
    expect(form.getTextField("7.1").getText()).toBe("Ben Lopez");

    // Leaving a defendant out, and cancelling before it's filed.
    f = (await request(app).patch(`/api/legal-filings/${f.id}`).send({ excluded: [f.people.find((x) => x.name === "Kim Lopez").id], otherOccupants: false })).body;
    expect(f.defendantLine).toBe("Ana Lopez, Ben Lopez");
    expect((await request(app).post(`/api/legal-filings/${f.id}/cancel`)).status).toBe(200);
    expect((await request(app).post(`/api/legal-issues/${petsId}/filing`)).status).toBe(201);
    signedIn = "clerk_b";
    expect((await request(app).get(`/api/legal-filings/${f.id}`)).status).toBe(404);
    signedIn = "clerk_a";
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
