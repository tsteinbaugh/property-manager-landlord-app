const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { emailNoticeSetup, emailDelivery, EMAIL_NOTICE_STATES } = require("../lib/emailNotices");
const { AGREEMENTS } = require("../lib/emailNoticeAgreements");
const RULES = require("../lib/noticeDeliveryRules");
const { CLAUSE_TEMPLATES } = require("../lib/clauseTemplates");

// Formal notices by e-mail (Taylor, 2026-12-11; docs/notifications.md, "E-mail
// notice agreement"): the lease page's question picks the place's clause, a
// separate signed addendum where the law wants one, each tenant's own answer
// where the law needs it, and whether an e-mail delivers each notice.
const clerkUsers = { clerk_landlord: "landlord@example.com", clerk_ana: "ana@example.com" };
let signedIn = "clerk_landlord";
const app = createApp({
  r2: {
    getUploadUrl: (key) => Promise.resolve(`https://r2.example.com/upload/${key}`),
    getDownloadUrl: (key) => Promise.resolve(`https://r2.example.com/download/${key}`),
    deleteObject: () => Promise.resolve(),
    putObject: () => Promise.resolve(),
  },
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
const day = (n) => new Date(Date.now() + n * DAY).toISOString().slice(0, 10);

async function resetDatabase() {
  await prisma.delivery.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.emailNoticeAnswer.deleteMany();
  await prisma.leaseAddendum.deleteMany();
  await prisma.portalChange.deleteMany();
  await prisma.portalConsent.deleteMany();
  await prisma.portalAccess.deleteMany();
  await prisma.portalLink.deleteMany();
  await prisma.leaseClause.deleteMany();
  await prisma.leaseTenant.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("the e-mail notice data", () => {
  it("names a library row that exists in its place for every clause and addendum", () => {
    for (const [st, a] of Object.entries(AGREEMENTS)) {
      for (const id of [a.clause, a.addendum].filter(Boolean)) {
        const t = CLAUSE_TEMPLATES.find((x) => x.id === id);
        expect(t, `${st}: ${id}`).toBeTruthy();
        expect(t.states, `${st}: ${id}`).toContain(st);
      }
    }
    expect(Object.keys(AGREEMENTS).sort()).toEqual(Object.keys(RULES).sort());
  });

  it("asks only where e-mail can deliver a notice and the library has the agreement", () => {
    for (const st of ["CA", "DE", "GU", "NH", "NV", "NY", "SC", "VT", "WI"]) expect(emailNoticeSetup(st)).toBeNull();
    for (const st of ["CO", "FL", "OR", "MD", "GA"]) expect(EMAIL_NOTICE_STATES).toContain(st);
    // The shared clause excludes notices of nonpayment, so a balance statement stays on paper there;
    // in Massachusetts the other two go on paper anyway, so there's nothing to ask.
    expect(emailNoticeSetup("GA").counts).not.toContain("BALANCE");
    expect(emailNoticeSetup("MA")).toBeNull();
  });
});

describe("notices by e-mail on a lease", () => {
  let landlord;
  let entity;
  let ana;
  const property = async (state) => prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Town", state, zip: "80530" } });
  const join = async (p) => {
    const { body } = await as("clerk_landlord").post(`/api/properties/${p.id}/portal-link`);
    const r = (await as("clerk_ana").post(`/api/portal/join/${body.link.token}`).send({ firstName: "Ana", lastName: "Lopez", consented: true })).body;
    await prisma.tenant.update({ where: { id: r.tenantId }, data: { applicationStatus: "APPROVED", email: "ana@example.com" } });
    return r;
  };
  const lease = async (p, data = {}) => {
    const l = await prisma.lease.create({ data: { userId: landlord.id, propertyId: p.id, startDate: new Date(day(-30)), endDate: new Date(day(335)), monthlyRent: 1500, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", documentKey: "leases/x/signed.pdf", ...data } });
    await prisma.leaseTenant.create({ data: { leaseId: l.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    return l;
  };
  const status = async (l) => (await as("clerk_landlord").get(`/api/leases/${l.id}/email-notices`)).body;

  beforeEach(async () => {
    await resetDatabase();
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC", contactEmail: "owner@example.com" } });
  });
  afterAll(resetDatabase);

  it("adds the place's clause to a draft on a Yes and takes it off on a No; e-mail then delivers what the clause covers", async () => {
    const p = await property("CO");
    ana = await join(p);
    const l = await lease(p, { stage: "DRAFT", documentKey: null });
    expect((await status(l)).offered).toBe(true);
    expect((await as("clerk_landlord").put(`/api/leases/${l.id}/email-notices`).send({ on: true })).status).toBe(200);
    const clauses = await prisma.leaseClause.findMany({ where: { leaseId: l.id } });
    expect(clauses.map((c) => c.sourceTemplateId)).toContain("electronic-notice-co");
    const s = await status(l);
    expect(s.answer).toBe(true);
    expect(s.tenants[0].delivers).toBe(true);
    const full = await prisma.lease.findUnique({ where: { id: l.id }, include: { property: true, leaseClauses: true, addenda: true, emailNoticeAnswers: true } });
    const tenant = await prisma.tenant.findUnique({ where: { id: ana.tenantId } });
    expect(emailDelivery(full, tenant, "RENT_INCREASE").delivers).toBe(true);
    // Colorado: a nonrenewal notice goes on paper.
    expect(emailDelivery(full, tenant, "NONRENEWAL").delivers).toBe(false);
    await as("clerk_landlord").put(`/api/leases/${l.id}/email-notices`).send({ on: false });
    expect((await prisma.leaseClause.findMany({ where: { leaseId: l.id } })).map((c) => c.sourceTemplateId)).not.toContain("electronic-notice-co");
    expect((await status(l)).tenants[0].delivers).toBe(false);
  });

  it("on a signed lease, a Yes needs the e-mail notices addendum signed; Oregon's waits until the tenant has moved in", async () => {
    const p = await property("OR");
    ana = await join(p);
    const l = await lease(p, { startDate: new Date(day(10)), endDate: new Date(day(375)) });
    await as("clerk_landlord").put(`/api/leases/${l.id}/email-notices`).send({ on: true });
    let s = await status(l);
    expect(s.addendumNeeded).toBe(true);
    expect(s.tenants[0].delivers).toBe(false);
    const created = await as("clerk_landlord").post(`/api/leases/${l.id}/addenda`).send({ kind: "EMAIL_NOTICES" });
    expect(created.status).toBe(201);
    const a = created.body.addenda.find((x) => x.kind === "EMAIL_NOTICES");
    expect(a.text.paragraphs.join(" ")).toMatch(/THIS IS AN IMPORTANT NOTICE/);
    expect(a.problems.refuse.join(" ")).toMatch(/only after the tenancy begins/);
    expect((await as("clerk_landlord").post(`/api/leases/${l.id}/addenda/${a.id}/lock`)).status).toBe(409);
    // Moved in: it locks, and once signed e-mail delivers.
    await prisma.lease.update({ where: { id: l.id }, data: { startDate: new Date(day(-1)) } });
    expect((await as("clerk_landlord").post(`/api/leases/${l.id}/addenda/${a.id}/lock`)).status).toBe(200);
    await prisma.leaseAddendum.update({ where: { id: a.id }, data: { stage: "SIGNED", signedAt: new Date() } });
    s = await status(l);
    expect(s.tenants[0].delivers).toBe(true);
  });

  it("where the tenant's own consent is needed, asks in the portal, tells the landlord, and lets the tenant withdraw", async () => {
    const p = await property("MD");
    ana = await join(p);
    const l = await lease(p, { stage: "DRAFT", documentKey: null });
    await as("clerk_landlord").put(`/api/leases/${l.id}/email-notices`).send({ on: true });
    // The tenant hasn't answered: e-mail doesn't count yet.
    expect((await status(l)).tenants[0].why).toMatch(/hasn't agreed/);
    await prisma.lease.update({ where: { id: l.id }, data: { stage: "SIGNED", documentKey: "leases/x/signed.pdf" } });
    let rental = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body;
    expect(rental.emailNotices.mode).toBe("CONSENT");
    expect(rental.needsAttention.todo.map((t) => t.kind)).toContain("EMAIL_NOTICES");
    rental = (await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/email-notices`).send({ agreed: true })).body;
    expect(rental.emailNotices.latest.agreed).toBe(true);
    expect(rental.needsAttention.todo.map((t) => t.kind)).not.toContain("EMAIL_NOTICES");
    const n = await prisma.notification.findFirst({ where: { userId: landlord.id, kind: "EMAIL_NOTICE_ANSWER" } });
    expect(n.title).toBe("Ana Lopez agreed to receive notices by e-mail.");
    await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/email-notices`).send({ agreed: false });
    expect((await status(l)).tenants[0].why).toMatch(/withdrew/);
    expect(await prisma.emailNoticeAnswer.count()).toBe(2);
  });

  it("where the tenant must show they can open notices, e-mail counts only after the test notice's code", async () => {
    const p = await property("NE");
    ana = await join(p);
    const l = await lease(p, { stage: "DRAFT", documentKey: null });
    await as("clerk_landlord").put(`/api/leases/${l.id}/email-notices`).send({ on: true });
    await prisma.lease.update({ where: { id: l.id }, data: { stage: "SIGNED", documentKey: "leases/x/signed.pdf" } });
    let rental = (await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/email-notices`).send({ agreed: true })).body;
    expect(rental.emailNotices.confirmReply).toBe(true);
    expect(rental.needsAttention.todo.find((t) => t.kind === "EMAIL_NOTICES").text).toMatch(/test notice/);
    expect((await status(l)).tenants[0].why).toMatch(/test notice/);
    const pdf = await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}/email-notices/test-notice`);
    expect(pdf.status).toBe(200);
    expect(pdf.headers["content-type"]).toMatch(/pdf/);
    expect((await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/email-notices/confirm`).send({ code: "000000x" })).status).toBe(400);
    const { confirmCode } = await prisma.emailNoticeAnswer.findFirst({ where: { tenantId: ana.tenantId } });
    rental = (await as("clerk_ana").post(`/api/portal/rentals/${ana.accessId}/email-notices/confirm`).send({ code: confirmCode })).body;
    expect(rental.needsAttention.todo.map((t) => t.kind)).not.toContain("EMAIL_NOTICES");
    expect((await status(l)).tenants[0].delivers).toBe(true);
  });

  it("records a paper answer, with the signed copy where consent is needed, and refuses one where the lease is the whole agreement", async () => {
    const p = await property("MD");
    ana = await join(p);
    const l = await lease(p);
    await as("clerk_landlord").put(`/api/leases/${l.id}/email-notices`).send({ on: true });
    expect((await as("clerk_landlord").post(`/api/leases/${l.id}/email-notices/answers`).send({ tenantId: ana.tenantId, agreed: true })).status).toBe(400);
    const ok = await as("clerk_landlord").post(`/api/leases/${l.id}/email-notices/answers`).send({ tenantId: ana.tenantId, agreed: true, documentKey: `leases/${l.id}/email-notice-answers/x.pdf`, documentFileName: "x.pdf" });
    expect(ok.status).toBe(201);
    expect(ok.body.tenants[0].latest.source).toBe("PAPER");

    // Iowa: the lease is the whole agreement, with no tenant answer to record.
    const ia = await property("IA");
    const other = await lease(ia);
    expect((await as("clerk_landlord").post(`/api/leases/${other.id}/email-notices/answers`).send({ tenantId: ana.tenantId, agreed: true })).status).toBe(400);
  });
});
