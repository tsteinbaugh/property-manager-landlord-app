const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");

// Notice to move out (tenant portal part 6, Taylor 2026-12-09): never
// disabled on a current lease; the click tells the landlord, and where the law
// requires writing the tenant is told only the written notice counts.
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
  await prisma.tenantNotice.deleteMany();
  await prisma.portalChange.deleteMany();
  await prisma.leaseAddendum.deleteMany();
  await prisma.leaseMoveOut.deleteMany();
  await prisma.leaseTenant.deleteMany();
  await prisma.leaseClause.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("notice to move out", () => {
  let property;
  let lease;
  let ana;
  let ben;
  const base = (a) => `/api/portal/rentals/${a.accessId}/leases/${lease.id}`;
  const mine = (rest = "") => `/api/leases/${lease.id}/tenant-notices${rest}`;
  const today = new Date().toISOString().slice(0, 10);
  const later = (n) => new Date(Date.now() + n * 86400000).toISOString().slice(0, 10);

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
    property = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Tulsa", state: "OK", zip: "74103" } });
    ana = await connect("clerk_ana", "Ana");
    ben = await connect("clerk_ben", "Ben");
    lease = await prisma.lease.create({
      data: { userId: landlord.id, propertyId: property.id, startDate: new Date("2026-01-01"), monthlyRent: 1500, rentDueDay: 1, stage: "SIGNED", status: "MONTH_TO_MONTH", leaseType: "MONTH_TO_MONTH", documentKey: "leases/x/signed.pdf" },
    });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ben.tenantId, role: "CO_TENANT" } });
  });
  afterAll(resetDatabase);

  it("takes the notice as intent whatever the date; the tenant can revoke it until the landlord answers", async () => {
    const rental = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body;
    const guide = rental.leases[0].noticeGuide;
    expect(guide).toMatchObject({ state: "OK", writingRequired: true, electronic: "NOT_ALLOWED", inTerm: false });
    expect(guide.earliestEnd).toBe(later(30)); // Oklahoma: 30 days from the notice
    expect(guide.followUp).toMatch(/It doesn't end your lease.*only the written notice is the true notice/);
    // Whether one tenant's notice ends it for the others: Oklahoma's statute doesn't say.
    expect(guide.coTenant).toMatch(/^No Oklahoma law says whether your notice alone ends/);

    expect((await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today })).status).toBe(400);
    // A date earlier than the law's is taken, never refused, and marked early.
    const res = await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(5), note: "Moving for work." });
    expect(res.status).toBe(201);
    expect(res.body.notices[0]).toMatchObject({ givenBy: "Ana Lopez", moveOutOn: later(5), earliestEnd: guide.earliestEnd, timing: "SHORT_NOTICE", early: false, writingRequired: true, revokedAt: null, response: null });
    expect((await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(40) })).status).toBe(409);

    // Ben sees it; he can't revoke Ana's.
    const seen = (await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body.leases[0].notices;
    expect(seen).toHaveLength(1);
    expect((await as("clerk_ben").post(`${base(ben)}/notices/${seen[0].id}/revoke`)).status).toBe(404);

    // Ana revokes it; the record stays, marked, and she can give a new one.
    const back = (await as("clerk_ana").post(`${base(ana)}/notices/${seen[0].id}/revoke`)).body.notices[0];
    expect(back.revokedAt).toEqual(expect.any(String));
    expect((await as("clerk_landlord").put(mine(`/${seen[0].id}/response`)).send({ response: "ACCEPTED" })).status).toBe(409);
    expect((await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(40) })).status).toBe(201);
    expect((await as("clerk_ana").get(mine())).status).toBe(403);
  });

  it("is the landlord's to accept or decline; accepted is final, and only the landlord changes the lease", async () => {
    const first = (await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(10) })).body.notices[0];
    expect((await as("clerk_landlord").put(mine(`/${first.id}/response`)).send({ response: "ACKNOWLEDGED" })).status).toBe(400); // short notice: accept or decline only
    const declined = (await as("clerk_landlord").put(mine(`/${first.id}/response`)).send({ response: "DECLINED", message: "Thirty days, please." })).body.notices[0];
    expect(declined).toMatchObject({ response: "DECLINED", landlordMessage: "Thirty days, please.", agreedMoveOutOn: null });
    // After a decline the tenant can give a new one; the landlord accepts it on another day, at their discretion.
    const second = (await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(12) })).body.notices[0];
    const accepted = (await as("clerk_landlord").put(mine(`/${second.id}/response`)).send({ response: "ACCEPTED", agreedMoveOutOn: later(20), message: "Fine if we find a new tenant." })).body.notices[0];
    expect(accepted).toMatchObject({ response: "ACCEPTED", agreedMoveOutOn: later(20) });
    expect((await as("clerk_ana").post(`${base(ana)}/notices/${second.id}/revoke`)).status).toBe(409);
    expect((await as("clerk_landlord").put(mine(`/${second.id}/response`)).send({ response: "DECLINED" })).status).toBe(409);
    // The written notice is recorded separately; nothing else on the lease changed.
    expect((await as("clerk_landlord").patch(mine(`/${second.id}/written`)).send({ writtenOn: "soon" })).status).toBe(400);
    expect((await as("clerk_landlord").patch(mine(`/${second.id}/written`)).send({ writtenOn: today })).body.notices[0].writtenOn).toBe(today);
    expect((await prisma.lease.findUnique({ where: { id: lease.id } })).status).toBe("MONTH_TO_MONTH");
    // Ana sees the answer.
    const hers = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body.leases[0].notices[0];
    expect(hers).toMatchObject({ mine: true, response: "ACCEPTED", landlordMessage: "Fine if we find a new tenant." });
  });

  it("is only acknowledged when it gives the time the law requires", async () => {
    const n = (await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(31) })).body.notices[0];
    expect(n).toMatchObject({ timing: "ON_TIME", early: false });
    expect((await as("clerk_landlord").put(mine(`/${n.id}/response`)).send({ response: "DECLINED" })).status).toBe(400);
    expect((await as("clerk_landlord").put(mine(`/${n.id}/response`)).send({ response: "ACCEPTED" })).status).toBe(400);
    const ack = (await as("clerk_landlord").put(mine(`/${n.id}/response`)).send({ response: "ACKNOWLEDGED", agreedMoveOutOn: later(60), message: "Thanks for letting us know." })).body.notices[0];
    // The day stays the tenant's; acknowledged is final.
    expect(ack).toMatchObject({ response: "ACKNOWLEDGED", agreedMoveOutOn: later(31) });
    expect((await as("clerk_ana").post(`${base(ana)}/notices/${n.id}/revoke`)).status).toBe(409);
    expect((await as("clerk_landlord").put(mine(`/${n.id}/response`)).send({ response: "ACKNOWLEDGED" })).status).toBe(409);
  });

  it("takes notice on a signed lease that hasn't started: before it starts is backing out, its end is on time", async () => {
    await prisma.lease.update({ where: { id: lease.id }, data: { status: "ACTIVE", leaseType: "FIXED", startDate: new Date(`${later(40)}T00:00:00Z`), endDate: new Date("2099-12-31") } });
    const guide = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body.leases[0].noticeGuide;
    expect(guide).toMatchObject({ notStarted: later(40), termEnds: "2099-12-31", earliestEnd: "2099-12-31", suggested: "2099-12-31" });
    const n = (await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(20) })).body.notices[0];
    expect(n).toMatchObject({ timing: "BEFORE_START", early: true, notStarted: later(40) });
    expect((await as("clerk_landlord").put(mine(`/${n.id}/response`)).send({ response: "ACKNOWLEDGED" })).status).toBe(400);
    expect((await as("clerk_landlord").put(mine(`/${n.id}/response`)).send({ response: "ACCEPTED" })).status).toBe(200);
    await prisma.tenantNotice.deleteMany({ where: { leaseId: lease.id } });
    const atEnd = (await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: "2099-12-31" })).body.notices[0];
    expect(atEnd).toMatchObject({ timing: "ON_TIME", early: false });
  });

  it("shows the lease's early termination section when the day is before the term ends", async () => {
    await prisma.lease.update({ where: { id: lease.id }, data: { status: "ACTIVE", leaseType: "FIXED", endDate: new Date("2099-12-31") } });
    await prisma.leaseClause.create({ data: { leaseId: lease.id, sourceTemplateId: "early-termination-ok", title: "Early Termination", bodyText: "Two months' rent.", frozenText: "Tenant may end early by paying two months' rent.", group: "Term", order: 5 } });
    const guide = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body.leases[0].noticeGuide;
    expect(guide.earlyClauses).toEqual([{ title: "Early Termination", text: "Tenant may end early by paying two months' rent." }]);
    const n = (await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(60) })).body.notices[0];
    expect(n).toMatchObject({ early: true, termEnds: "2099-12-31", earlyClauses: guide.earlyClauses });
  });

  it("asks whether everyone is moving out; the others answer, and the landlord's yes fills in the Move-out card", async () => {
    expect((await as("clerk_ana").post(`${base(ana)}/notices`).send({ givenOn: today, moveOutOn: later(40) })).status).toBe(400);
    const n = (await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(40), forwarding: { forwardingStreet: "9 Elm St", forwardingCity: "Denver", forwardingState: "CO", forwardingZip: "80202" } })).body.notices[0];
    expect(n).toMatchObject({ reason: "MONTH_TO_MONTH", everyone: true, private: false, household: [{ name: "Ben Lopez", movingOut: null }] });
    expect((await prisma.tenant.findUnique({ where: { id: ana.tenantId } })).forwardingState).toBe("CO");
    // Ben sees it and answers; Ana can't answer her own.
    expect((await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body.leases[0].notices[0]).toMatchObject({ mine: false, myReply: null });
    expect((await as("clerk_ana").post(`${base(ana)}/notices/${n.id}/reply`).send({ movingOut: true })).status).toBe(404);
    expect((await as("clerk_ben").post(`${base(ben)}/notices/${n.id}/reply`).send({ movingOut: true })).body.notices[0].myReply).toBe(true);
    const landlordSees = (await as("clerk_landlord").get(mine())).body.notices[0];
    expect(landlordSees.household).toEqual([expect.objectContaining({ name: "Ben Lopez", movingOut: true })]);
    const ack = (await as("clerk_landlord").put(mine(`/${n.id}/response`)).send({ response: "ACKNOWLEDGED" })).body.notices[0];
    expect(ack.filled).toBe("MOVE_OUT");
    const mo = await prisma.leaseMoveOut.findUnique({ where: { leaseId: lease.id } });
    expect(mo).toMatchObject({ reason: "MONTH_TO_MONTH_NOTICE", noticeGivenBy: "TENANT" });
    expect(mo.tenancyEndsOn.toISOString().slice(0, 10)).toBe(later(40));
  });

  it("starts a departing tenant addendum when only one tenant is leaving", async () => {
    const n = (await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: false, givenOn: today, moveOutOn: later(40) })).body.notices[0];
    expect(n).toMatchObject({ everyone: false, household: [] });
    // Ben sees it, but isn't asked.
    expect((await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body.leases[0].notices).toHaveLength(1);
    expect((await as("clerk_ben").post(`${base(ben)}/notices/${n.id}/reply`).send({ movingOut: true })).status).toBe(409);
    const ack = (await as("clerk_landlord").put(mine(`/${n.id}/response`)).send({ response: "ACKNOWLEDGED" })).body.notices[0];
    expect(ack).toMatchObject({ filled: "RELEASE_TENANT", addendumId: expect.any(String) });
    const a = await prisma.leaseAddendum.findUnique({ where: { id: ack.addendumId } });
    expect(a).toMatchObject({ kind: "RELEASE_TENANT", stage: "DRAFT", number: 1, terms: { tenantId: ana.tenantId, leaveDate: later(40) } });
    expect(await prisma.leaseMoveOut.findUnique({ where: { leaseId: lease.id } })).toBeNull();
  });

  it("keeps a victim protection notice from the other tenants, and starts the record", async () => {
    expect((await as("clerk_ana").post(`${base(ana)}/notices`).send({ reason: "LEGAL_RIGHT", legalRight: "NOPE", givenOn: today, moveOutOn: later(40) })).status).toBe(400);
    const n = (await as("clerk_ana").post(`${base(ana)}/notices`).send({ reason: "LEGAL_RIGHT", legalRight: "VICTIM", givenOn: today, moveOutOn: later(40) })).body.notices[0];
    expect(n).toMatchObject({ reason: "LEGAL_RIGHT", legalRight: "VICTIM", private: true, everyone: false });
    const bens = (await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body;
    expect(bens.leases[0].notices, JSON.stringify(bens).slice(0, 300)).toHaveLength(0);
    expect((await as("clerk_ben").post(`${base(ben)}/notices/${n.id}/reply`).send({ movingOut: true })).status).toBe(404);
    const ok = (await as("clerk_landlord").put(mine(`/${n.id}/response`)).send({ response: "ACKNOWLEDGED" })).body.notices[0];
    expect(ok).toMatchObject({ filled: "VICTIM_NOTICE" });
    const a = await prisma.leaseAddendum.findUnique({ where: { id: ok.addendumId } });
    expect(a).toMatchObject({ kind: "VICTIM_NOTICE", number: 0, terms: { tenantId: ana.tenantId, noticeDate: today, leaveDate: later(40) } });
  });

  it("accepts an early end under the lease's clause on the Move-out card, or as an agreement to sign", async () => {
    await prisma.lease.update({ where: { id: lease.id }, data: { status: "ACTIVE", leaseType: "FIXED", endDate: new Date("2099-12-31") } });
    const first = (await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(60) })).body.notices[0];
    expect(first).toMatchObject({ reason: "EARLY", timing: "BEFORE_END" });
    await prisma.leaseClause.create({ data: { leaseId: lease.id, sourceTemplateId: "rent-payment", title: "Rent", bodyText: "Rent is due on the 1st.", group: "Rent", order: 1 } });
    expect((await as("clerk_landlord").put(mine(`/${first.id}/response`)).send({ response: "ACCEPTED", acceptedAs: "CLAUSE" })).status).toBe(400); // no clause on this lease
    const agreed = (await as("clerk_landlord").put(mine(`/${first.id}/response`)).send({ response: "ACCEPTED", acceptedAs: "AGREEMENT", agreedMoveOutOn: later(70) })).body.notices[0];
    expect(agreed).toMatchObject({ acceptedAs: "AGREEMENT", filled: "TERMINATION" });
    expect((await prisma.leaseAddendum.findUnique({ where: { id: agreed.addendumId } })).terms).toEqual({ endDate: later(70) });

    await prisma.leaseClause.create({ data: { leaseId: lease.id, sourceTemplateId: "early-termination-ok", title: "Early Termination", bodyText: "Two months' rent.", group: "Term", order: 5 } });
    const second = (await as("clerk_ben").post(`${base(ben)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(50) })).body.notices[0];
    const viaClause = (await as("clerk_landlord").put(mine(`/${second.id}/response`)).send({ response: "ACCEPTED", acceptedAs: "CLAUSE" })).body.notices[0];
    expect(viaClause).toMatchObject({ acceptedAs: "CLAUSE", filled: "MOVE_OUT" });
    expect(await prisma.leaseMoveOut.findUnique({ where: { leaseId: lease.id } })).toMatchObject({ reason: "EARLY_CLAUSE", noticeGivenBy: "TENANT" });
  });

  it("offers the victim protection choice where only a court decides it, and keeps it private", async () => {
    await prisma.property.update({ where: { id: property.id }, data: { state: "WY" } });
    const guide = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body.leases[0].noticeGuide;
    expect(guide.legalRights.map((r) => r.key)).toContain("VICTIM");
    const n = (await as("clerk_ana").post(`${base(ana)}/notices`).send({ reason: "LEGAL_RIGHT", legalRight: "VICTIM", givenOn: today, moveOutOn: later(10) })).body.notices[0];
    expect(n).toMatchObject({ private: true, everyone: false });
    expect((await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body.leases[0].notices).toHaveLength(0);
    const ok = (await as("clerk_landlord").put(mine(`/${n.id}/response`)).send({ response: "ACCEPTED" })).body.notices[0];
    // No victim record here: Ben stays, so it's a departing tenant addendum.
    expect(ok.filled).toBe("RELEASE_TENANT");
  });

  it("lists what needs the tenant at the top of the rental page, and takes a paper copy request", async () => {
    await as("clerk_ana").post(`${base(ana)}/notices`).send({ everyone: true, givenOn: today, moveOutOn: later(40) });
    // (Rent reminders, part 3, are left out: this lease's rent is unpaid.)
    const needs = () => as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`).then((r) => r.body.needsAttention.todo.filter((t) => t.kind !== "RENT_DUE"));
    expect(await needs()).toEqual([expect.objectContaining({ kind: "NOTICE", text: expect.stringMatching(/^Ana Lopez says everyone is moving out .*: are you moving out too\?$/) })]);
    expect((await as("clerk_landlord").get(mine())).body.notices[0].coTenant).toMatch(/^No Oklahoma law says whether one tenant's notice.*get written notice from every tenant/);
    const n = (await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body.leases[0].notices[0];
    await as("clerk_ben").post(`${base(ben)}/notices/${n.id}/reply`).send({ movingOut: true });
    expect(await needs()).toEqual([]);
    // Ana hears back once the landlord answers.
    await as("clerk_landlord").put(mine(`/${n.id}/response`)).send({ response: "ACKNOWLEDGED" });
    // News, not a to-do (2026-12-11): under "New" until seen, then only in the bell.
    const anaNews = () => as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`).then((r) => r.body.needsAttention.news);
    const news = await anaNews();
    expect(news).toEqual([expect.objectContaining({ kind: "NOTICE_ANSWERED", title: "Your landlord acknowledged your notice to move out.", link: `/portal/rentals/${ana.accessId}#moving-out` })]);
    await as("clerk_ana").post("/api/portal/notifications/seen").send({ ids: news.map((x) => x.id) });
    expect(await anaNews()).toEqual([]);
    expect((await as("clerk_ana").get("/api/portal/notifications")).body).toMatchObject({ unread: 1, items: [expect.objectContaining({ title: "Your landlord acknowledged your notice to move out." })] });
    // Ben gave no notice, so he isn't told the answer; he was only asked whether he's moving out too (part 2).
    expect((await as("clerk_ben").get("/api/portal/notifications")).body.items.map((x) => x.kind)).toEqual(["COTENANT_NOTICE_ASK"]);

    expect((await as("clerk_ben").post(`/api/portal/rentals/${ben.accessId}/requests`).send({ kind: "PAPER_COPY", what: "" })).status).toBe(400);
    expect((await as("clerk_ben").post(`/api/portal/rentals/${ben.accessId}/requests`).send({ kind: "PAPER_COPY", what: "The signed lease (January 1, 2026)" })).status).toBeLessThan(300);
    const asked = (await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body.paperCopies;
    expect(asked).toEqual([expect.objectContaining({ what: "The signed lease (January 1, 2026)", status: "PENDING" })]);
    const change = await prisma.portalChange.findFirst({ where: { kind: "PAPER_COPY" } });
    expect((await as("clerk_landlord").post(`/api/tenants/${ben.tenantId}/portal-requests/${change.id}/approve`)).status).toBeLessThan(300);
    expect((await as("clerk_ben").get(`/api/portal/rentals/${ben.accessId}`)).body.paperCopies[0].status).toBe("APPROVED");
  });
});
