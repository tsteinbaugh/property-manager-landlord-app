const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { CLAUSE_TEMPLATES } = require("../lib/clauseTemplates");
const { ruleApplies } = require("../lib/clauseApplicability");

// The provided clauses "Add my default clauses" includes on its own for a state:
// those the law always requires, those an applicability rule says this lease
// needs (by default a property with no year built and a lease with nothing
// entered, so missing facts count as applying), and the legal duties on by
// default (`defaultOn`), less any a state version replaces.
function requiredFor(state, ctx = { property: { yearBuilt: null }, lease: {} }) {
  const here = CLAUSE_TEMPLATES.filter((t) => t.states.includes(state));
  const replaced = new Set(here.map((t) => t.supersedes).filter(Boolean));
  return here
    .filter((t) => (t.alwaysDefault || t.defaultOn || ruleApplies(t.id, ctx)) && !replaced.has(t.id))
    .map((t) => t.id);
}

const mockGetAuth = vi.fn(() => ({ userId: "clerk_test_user_1" }));
const mockGetUser = vi.fn(() =>
  Promise.resolve({
    id: "clerk_test_user_1",
    primaryEmailAddressId: "email_1",
    emailAddresses: [{ id: "email_1", emailAddress: "landlord@example.com" }],
    firstName: "Taylor",
    lastName: null,
  }),
);

const mockR2 = {
  getUploadUrl: vi.fn((key) => Promise.resolve(`https://r2.example.com/upload/${key}`)),
  getDownloadUrl: vi.fn((key) => Promise.resolve(`https://r2.example.com/download/${key}`)),
  deleteObject: vi.fn(() => Promise.resolve()),
  putObject: vi.fn(() => Promise.resolve()),
};

const app = createApp({
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: (req) => mockGetAuth(req),
  clerkClient: { users: { getUser: (...args) => mockGetUser(...args) } },
  r2: mockR2,
});

async function resetDatabase() {
  await prisma.maintenanceStatusChange.deleteMany();
  await prisma.maintenanceRequest.deleteMany();
  await prisma.maintenanceSchedule.deleteMany();
  await prisma.vendor.deleteMany();
  await prisma.depositDeduction.deleteMany();
  await prisma.deposit.deleteMany();
  await prisma.income.deleteMany();
  await prisma.expense.deleteMany();
  await prisma.leaseTenant.deleteMany();
  await prisma.leaseClause.deleteMany();
  await prisma.leaseAttachment.deleteMany();
  await prisma.lateFeeWaiver.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.clause.deleteMany();
  await prisma.defaultClauseTemplate.deleteMany();
  await prisma.occupant.deleteMany();
  await prisma.appliance.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("leases routes", () => {
  let property;
  let tenant;

  beforeEach(async () => {
    mockGetAuth.mockReturnValue({ userId: "clerk_test_user_1" });
    mockR2.getUploadUrl.mockClear();
    mockR2.getDownloadUrl.mockClear();
    mockR2.deleteObject.mockClear();
    mockR2.putObject.mockClear();
    await resetDatabase();

    const user = await prisma.user.create({
      data: {
        clerkId: "clerk_test_user_1",
        email: "landlord@example.com",
        name: "Taylor",
      },
    });
    const entity = await prisma.entity.create({
      data: {
        userId: user.id,
        legalName: "Steinbaugh Estates LLC",
        entityType: "LLC",
      },
    });
    property = await prisma.property.create({
      data: {
        entityId: entity.id,
        userId: user.id,
        address1: "123 Maple St",
        city: "Frederick",
        state: "CO",
        zip: "80530",
      },
    });
    tenant = await prisma.tenant.create({
      data: {
        userId: user.id,
        propertyId: property.id,
        firstName: "Jamie",
        lastName: "Rivera",
        applicationStatus: "APPROVED",
      },
    });
  });

  afterAll(async () => {
    await resetDatabase();
    await prisma.$disconnect();
  });

  it("rejects unauthenticated requests", async () => {
    mockGetAuth.mockReturnValue({ userId: null });

    const res = await request(app).get("/api/leases");

    expect(res.status).toBe(401);
  });

  it("creates a lease under an owned property", async () => {
    const res = await request(app).post("/api/leases").send({
      propertyId: property.id,
      startDate: "2026-09-01",
      monthlyRent: "1800.00",
    });

    expect(res.status).toBe(201);
    expect(res.body.propertyId).toBe(property.id);
    expect(res.body.status).toBe("ACTIVE");
    expect(res.body.leaseTenants).toEqual([]);
  });

  it("rejects creating a lease against an archived property", async () => {
    await prisma.property.update({ where: { id: property.id }, data: { archived: true } });

    const res = await request(app).post("/api/leases").send({
      propertyId: property.id,
      startDate: "2026-09-01",
      monthlyRent: "1800.00",
    });

    expect(res.status).toBe(400);
  });

  it("excludes leases of archived properties from the cross-property list, but not a property-scoped one", async () => {
    await request(app)
      .post("/api/leases")
      .send({ propertyId: property.id, startDate: "2026-09-01", monthlyRent: "1800.00" });
    await prisma.property.update({ where: { id: property.id }, data: { archived: true } });

    const hubRes = await request(app).get("/api/leases");
    expect(hubRes.body).toEqual([]);

    const scopedRes = await request(app).get("/api/leases").query({ propertyId: property.id });
    expect(scopedRes.body).toHaveLength(1);
  });

  it("rejects a lease missing required fields", async () => {
    const res = await request(app).post("/api/leases").send({
      propertyId: property.id,
    });

    expect(res.status).toBe(400);
  });

  it("rejects a lease under a property owned by another user", async () => {
    const otherUser = await prisma.user.create({
      data: { clerkId: "clerk_other_user", email: "other@example.com" },
    });
    const otherEntity = await prisma.entity.create({
      data: { userId: otherUser.id, legalName: "Someone Else LLC", entityType: "LLC" },
    });
    const otherProperty = await prisma.property.create({
      data: {
        entityId: otherEntity.id,
        userId: otherUser.id,
        address1: "456 Oak St",
        city: "Frederick",
        state: "CO",
        zip: "80530",
      },
    });

    const res = await request(app).post("/api/leases").send({
      propertyId: otherProperty.id,
      startDate: "2026-09-01",
      monthlyRent: "1800.00",
    });

    expect(res.status).toBe(400);
  });

  it("lists leases, optionally filtered by property", async () => {
    await prisma.lease.create({
      data: {
        propertyId: property.id,
        userId: property.userId,
        startDate: new Date("2026-09-01"),
        monthlyRent: "1800.00",
      },
    });

    const res = await request(app).get("/api/leases").query({ propertyId: property.id });

    expect(res.status).toBe(200);
    expect(res.body).toHaveLength(1);
  });

  it("gets a single lease by id", async () => {
    const lease = await prisma.lease.create({
      data: {
        propertyId: property.id,
        userId: property.userId,
        startDate: new Date("2026-09-01"),
        monthlyRent: "1800.00",
      },
    });

    const res = await request(app).get(`/api/leases/${lease.id}`);
    expect(res.status).toBe(200);
    expect(res.body.id).toBe(lease.id);
  });

  it("404s for another user's lease", async () => {
    const otherUser = await prisma.user.create({
      data: { clerkId: "clerk_other_user", email: "other@example.com" },
    });
    const otherEntity = await prisma.entity.create({
      data: { userId: otherUser.id, legalName: "Someone Else LLC", entityType: "LLC" },
    });
    const otherProperty = await prisma.property.create({
      data: {
        entityId: otherEntity.id,
        userId: otherUser.id,
        address1: "456 Oak St",
        city: "Frederick",
        state: "CO",
        zip: "80530",
      },
    });
    const otherLease = await prisma.lease.create({
      data: {
        propertyId: otherProperty.id,
        userId: otherUser.id,
        startDate: new Date("2026-09-01"),
        monthlyRent: "1800.00",
      },
    });

    const res = await request(app).get(`/api/leases/${otherLease.id}`);
    expect(res.status).toBe(404);
  });

  it("updates a lease", async () => {
    const lease = await prisma.lease.create({
      data: {
        propertyId: property.id,
        userId: property.userId,
        startDate: new Date("2026-09-01"),
        monthlyRent: "1800.00",
      },
    });

    const res = await request(app)
      .put(`/api/leases/${lease.id}`)
      .send({ status: "TERMINATED", notes: "Tenant broke lease early" });

    expect(res.status).toBe(200);
    expect(res.body.status).toBe("TERMINATED");
    expect(res.body.notes).toBe("Tenant broke lease early");
  });

  it("updates an integer field (lateFeeGraceDays)", async () => {
    const lease = await prisma.lease.create({
      data: {
        propertyId: property.id,
        userId: property.userId,
        startDate: new Date("2026-09-01"),
        monthlyRent: "1800.00",
      },
    });

    const res = await request(app).put(`/api/leases/${lease.id}`).send({ lateFeeGraceDays: 5 });

    expect(res.status).toBe(200);
    expect(res.body.lateFeeGraceDays).toBe(5);
  });

  it("soft-deletes a lease — the row survives, hidden from the default list", async () => {
    const lease = await prisma.lease.create({
      data: {
        propertyId: property.id,
        userId: property.userId,
        startDate: new Date("2026-09-01"),
        monthlyRent: "1800.00",
      },
    });

    const res = await request(app).delete(`/api/leases/${lease.id}`);
    expect(res.status).toBe(204);

    const check = await prisma.lease.findUnique({ where: { id: lease.id } });
    expect(check).not.toBeNull();
    expect(check.deleted).toBe(true);
    expect(check.deletedAt).toBeTruthy();

    const listRes = await request(app).get("/api/leases").query({ propertyId: property.id });
    expect(listRes.body).toEqual([]);
  });

  it("lists deleted leases with ?deleted=true, and all with ?deleted=all", async () => {
    const kept = await prisma.lease.create({
      data: { propertyId: property.id, userId: property.userId, startDate: new Date("2026-09-01"), monthlyRent: "1800.00" },
    });
    const deleted = await prisma.lease.create({
      data: { propertyId: property.id, userId: property.userId, startDate: new Date("2026-09-01"), monthlyRent: "1800.00" },
    });
    await request(app).delete(`/api/leases/${deleted.id}`);

    const deletedOnly = await request(app).get("/api/leases").query({ propertyId: property.id, deleted: "true" });
    expect(deletedOnly.body.map((l) => l.id)).toEqual([deleted.id]);

    const all = await request(app).get("/api/leases").query({ propertyId: property.id, deleted: "all" });
    expect(all.body.map((l) => l.id).sort()).toEqual([deleted.id, kept.id].sort());
  });

  describe("Fees and the rent due day (Taylor, 2026-11-28)", () => {
    async function newLease() {
      return prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1500.00" } });
    }

    it("saves the day rent is due, 1 to 28 only", async () => {
      const lease = await newLease();
      expect((await request(app).put(`/api/leases/${lease.id}`).send({ rentDueDay: 5 })).body.rentDueDay).toBe(5);
      expect((await request(app).put(`/api/leases/${lease.id}`).send({ rentDueDay: 31 })).status).toBe(400);
    });

    it("adds, changes and removes a fee, and the lease lists it", async () => {
      const lease = await newLease();
      const created = await request(app).post(`/api/leases/${lease.id}/fees`).send({ name: "Application fee", amount: 50, frequency: "ONE_TIME", required: true, refundable: false, due: "SIGNING" });
      expect(created.status).toBe(201);
      const updated = await request(app).put(`/api/leases/${lease.id}/fees/${created.body.id}`).send({ amount: 45 });
      expect(Number(updated.body.amount)).toBe(45);
      const got = await request(app).get(`/api/leases/${lease.id}`);
      expect(got.body.fees.map((f) => f.name)).toEqual(["Application fee"]);
      expect((await request(app).delete(`/api/leases/${lease.id}/fees/${created.body.id}`)).status).toBe(204);
    });

    it("refuses a fee with no amount, no answer on whether it's required, or an unknown due time", async () => {
      const lease = await newLease();
      const post = (body) => request(app).post(`/api/leases/${lease.id}/fees`).send({ name: "Fee", amount: 10, frequency: "ONE_TIME", required: true, due: "SIGNING", ...body });
      expect((await post({ amount: null })).status).toBe(400);
      expect((await post({ required: null })).status).toBe(400);
      expect((await post({ due: "SOMETIME" })).status).toBe(400);
      expect((await post({ due: "OTHER" })).status).toBe(400);
      expect((await post({ due: "IF_EVENT" })).status).toBe(400);
      const ev = await post({ due: "IF_EVENT", dueNote: "a key is lost", frequency: "MONTHLY", required: false });
      expect([ev.status, ev.body.frequency, ev.body.required]).toEqual([201, "ONE_TIME", true]);
    });
  });

  describe("Known conditions: still true? (Taylor, 2026-11-28)", () => {
    async function wiLease() {
      await prisma.property.update({
        where: { id: property.id },
        data: { state: "WI", facts: { codeViolations: true, knownCodeViolations: "Loose stair rail" }, factDates: { codeViolations: "2026-01-01T00:00:00.000Z", knownCodeViolations: "2026-01-01T00:00:00.000Z" } },
      });
      return prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1500.00" } });
    }

    it("asks to confirm answers given before the lease, and stops once confirmed", async () => {
      const lease = await wiLease();
      const before = await request(app).get(`/api/leases/${lease.id}`);
      expect(before.body.conditionsToConfirm.map((c) => c.id).sort()).toEqual(["codeViolations", "knownCodeViolations"]);
      const res = await request(app).post(`/api/leases/${lease.id}/confirm-conditions`).send({ ids: ["codeViolations", "knownCodeViolations"] });
      expect(res.status).toBe(200);
      expect(res.body.conditionsToConfirm).toEqual([]);
    });

    it("counts an answer changed after the lease was created as current", async () => {
      const lease = await wiLease();
      await request(app).put(`/api/properties/${property.id}/facts`).send({ facts: { knownCodeViolations: "None now" } });
      const res = await request(app).get(`/api/leases/${lease.id}`);
      expect(res.body.conditionsToConfirm.map((c) => c.id)).toEqual(["codeViolations"]);
    });

    it("asks an answer waiting on the check only there, not again as a question or a blank", async () => {
      await prisma.property.update({
        where: { id: property.id },
        data: { state: "RI", facts: { codeViolations: true, uncompliedCodeNotice: "no" }, factDates: { codeViolations: "2026-01-01T00:00:00.000Z", uncompliedCodeNotice: "2026-01-01T00:00:00.000Z" } },
      });
      const lease = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1500.00" } });
      expect((await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "housing-code-violations-disclosure-ri" })).status).toBe(201);
      const got = await request(app).get(`/api/leases/${lease.id}`);
      expect(got.body.conditionsToConfirm.map((c) => c.id).sort()).toEqual(["codeViolations", "uncompliedCodeNotice"]);
      expect(got.body.clauseBlanks.map((b) => b.question?.id)).not.toContain("uncompliedCodeNotice");
      const app_ = await request(app).get(`/api/leases/${lease.id}/applicability`);
      expect(app_.body.questions.map((q) => q.id)).not.toContain("codeViolations");
    });

    it("refuses an id that isn't a changeable property answer", async () => {
      const lease = await wiLease();
      const res = await request(app).post(`/api/leases/${lease.id}/confirm-conditions`).send({ ids: ["yearBuilt"] });
      expect(res.status).toBe(400);
    });
  });

  it("?deleted=all finds a lease even when its property is archived", async () => {
    const lease = await prisma.lease.create({
      data: { propertyId: property.id, userId: property.userId, startDate: new Date("2026-09-01"), monthlyRent: "1800.00" },
    });
    await prisma.property.update({ where: { id: property.id }, data: { archived: true } });

    const hubRes = await request(app).get("/api/leases");
    expect(hubRes.body.map((l) => l.id)).not.toContain(lease.id);

    const allRes = await request(app).get("/api/leases").query({ deleted: "all" });
    expect(allRes.body.map((l) => l.id)).toContain(lease.id);
  });

  it("restores a deleted lease", async () => {
    const lease = await prisma.lease.create({
      data: { propertyId: property.id, userId: property.userId, startDate: new Date("2026-09-01"), monthlyRent: "1800.00" },
    });
    await request(app).delete(`/api/leases/${lease.id}`);

    const res = await request(app).post(`/api/leases/${lease.id}/restore`);
    expect(res.status).toBe(200);
    expect(res.body.deleted).toBe(false);

    const listRes = await request(app).get("/api/leases").query({ propertyId: property.id });
    expect(listRes.body.map((l) => l.id)).toContain(lease.id);
  });

  it("rejects restoring a lease that isn't deleted", async () => {
    const lease = await prisma.lease.create({
      data: { propertyId: property.id, userId: property.userId, startDate: new Date("2026-09-01"), monthlyRent: "1800.00" },
    });

    const res = await request(app).post(`/api/leases/${lease.id}/restore`);
    expect(res.status).toBe(400);
  });


  describe("attaching and detaching tenants", () => {
    let lease;

    beforeEach(async () => {
      lease = await prisma.lease.create({
        data: {
          propertyId: property.id,
          userId: property.userId,
          startDate: new Date("2026-09-01"),
          monthlyRent: "1800.00",
        },
      });
    });

    it("attaches a tenant with a role", async () => {
      const res = await request(app)
        .post(`/api/leases/${lease.id}/tenants`)
        .send({ tenantId: tenant.id, role: "PRIMARY" });

      expect(res.status).toBe(201);
      expect(res.body.leaseTenants).toHaveLength(1);
      expect(res.body.leaseTenants[0].role).toBe("PRIMARY");
      expect(res.body.leaseTenants[0].tenant.id).toBe(tenant.id);
    });

    it("rejects attaching a tenant who isn't approved yet", async () => {
      const pendingTenant = await prisma.tenant.create({
        data: { userId: property.userId, propertyId: property.id, firstName: "Pat", lastName: "Applicant" },
      });

      const res = await request(app)
        .post(`/api/leases/${lease.id}/tenants`)
        .send({ tenantId: pendingTenant.id, role: "PRIMARY" });

      expect(res.status).toBe(400);
    });

    it("rejects an invalid role", async () => {
      const res = await request(app)
        .post(`/api/leases/${lease.id}/tenants`)
        .send({ tenantId: tenant.id, role: "ROOMMATE" });

      expect(res.status).toBe(400);
    });

    it("rejects attaching a tenant owned by another user", async () => {
      const otherUser = await prisma.user.create({
        data: { clerkId: "clerk_other_user", email: "other@example.com" },
      });
      const otherEntity = await prisma.entity.create({
        data: { userId: otherUser.id, legalName: "Someone Else LLC", entityType: "LLC" },
      });
      const otherProperty = await prisma.property.create({
        data: {
          entityId: otherEntity.id,
          userId: otherUser.id,
          address1: "456 Oak St",
          city: "Frederick",
          state: "CO",
          zip: "80530",
        },
      });
      const otherTenant = await prisma.tenant.create({
        data: { userId: otherUser.id, propertyId: otherProperty.id, firstName: "Not", lastName: "Mine" },
      });

      const res = await request(app)
        .post(`/api/leases/${lease.id}/tenants`)
        .send({ tenantId: otherTenant.id, role: "PRIMARY" });

      expect(res.status).toBe(400);
    });

    it("rejects attaching the same tenant twice", async () => {
      await request(app)
        .post(`/api/leases/${lease.id}/tenants`)
        .send({ tenantId: tenant.id, role: "PRIMARY" });

      const res = await request(app)
        .post(`/api/leases/${lease.id}/tenants`)
        .send({ tenantId: tenant.id, role: "CO_TENANT" });

      expect(res.status).toBe(400);
    });

    it("detaches a tenant from a lease", async () => {
      await request(app)
        .post(`/api/leases/${lease.id}/tenants`)
        .send({ tenantId: tenant.id, role: "PRIMARY" });

      const res = await request(app).delete(`/api/leases/${lease.id}/tenants/${tenant.id}`);
      expect(res.status).toBe(204);

      const updated = await request(app).get(`/api/leases/${lease.id}`);
      expect(updated.body.leaseTenants).toEqual([]);
    });

    it("404s when detaching a tenant not on the lease", async () => {
      const res = await request(app).delete(`/api/leases/${lease.id}/tenants/${tenant.id}`);
      expect(res.status).toBe(404);
    });
  });

  describe("lease document (R2)", () => {
    let lease;

    beforeEach(async () => {
      lease = await prisma.lease.create({
        data: {
          propertyId: property.id,
          userId: property.userId,
          startDate: new Date("2026-09-01"),
          monthlyRent: "1800.00",
        },
      });
    });

    it("issues a presigned upload URL scoped to the lease", async () => {
      const res = await request(app)
        .post(`/api/leases/${lease.id}/document-upload-url`)
        .send({ fileName: "signed lease.pdf", contentType: "application/pdf" });

      expect(res.status).toBe(200);
      expect(res.body.uploadUrl).toBeTruthy();
      expect(res.body.key).toMatch(new RegExp(`^leases/${lease.id}/.+signed_lease\\.pdf$`));
      expect(mockR2.getUploadUrl).toHaveBeenCalledWith(res.body.key, "application/pdf");
    });

    it("rejects a non-PDF content type", async () => {
      const res = await request(app)
        .post(`/api/leases/${lease.id}/document-upload-url`)
        .send({ fileName: "lease.docx", contentType: "application/msword" });

      expect(res.status).toBe(400);
    });

    it("confirms an upload and attaches the key to the lease", async () => {
      const key = `leases/${lease.id}/abc-lease.pdf`;

      const res = await request(app).post(`/api/leases/${lease.id}/document-confirm`).send({ key });

      expect(res.status).toBe(200);
      expect(res.body.documentKey).toBe(key);
    });

    it("rejects confirming a key that doesn't belong to the lease", async () => {
      const res = await request(app)
        .post(`/api/leases/${lease.id}/document-confirm`)
        .send({ key: "leases/some-other-lease/abc-lease.pdf" });

      expect(res.status).toBe(400);
    });

    it("deletes the old object when replacing an existing document", async () => {
      const firstKey = `leases/${lease.id}/first-lease.pdf`;
      const secondKey = `leases/${lease.id}/second-lease.pdf`;

      await request(app).post(`/api/leases/${lease.id}/document-confirm`).send({ key: firstKey });
      const res = await request(app)
        .post(`/api/leases/${lease.id}/document-confirm`)
        .send({ key: secondKey });

      expect(res.status).toBe(200);
      expect(res.body.documentKey).toBe(secondKey);
      expect(mockR2.deleteObject).toHaveBeenCalledWith(firstKey);
    });

    it("returns a presigned download URL for an uploaded document", async () => {
      const key = `leases/${lease.id}/lease.pdf`;
      await request(app).post(`/api/leases/${lease.id}/document-confirm`).send({ key });

      const res = await request(app).get(`/api/leases/${lease.id}/document-url`);

      expect(res.status).toBe(200);
      expect(res.body.downloadUrl).toBeTruthy();
      expect(mockR2.getDownloadUrl).toHaveBeenCalledWith(key, expect.stringMatching(/^Signed lease, uploaded /));
    });

    it("404s for a download URL when no document is uploaded", async () => {
      const res = await request(app).get(`/api/leases/${lease.id}/document-url`);
      expect(res.status).toBe(404);
    });

    it("deletes the lease document", async () => {
      const key = `leases/${lease.id}/lease.pdf`;
      await request(app).post(`/api/leases/${lease.id}/document-confirm`).send({ key });

      const res = await request(app).delete(`/api/leases/${lease.id}/document`);

      expect(res.status).toBe(204);
      expect(mockR2.deleteObject).toHaveBeenCalledWith(key);

      const updated = await prisma.lease.findUnique({ where: { id: lease.id } });
      expect(updated.documentKey).toBeNull();
    });

    it("404s deleting a document when none is uploaded", async () => {
      const res = await request(app).delete(`/api/leases/${lease.id}/document`);
      expect(res.status).toBe(404);
    });

    it("404s document endpoints for another user's lease", async () => {
      const otherUser = await prisma.user.create({
        data: { clerkId: "clerk_other_user", email: "other@example.com" },
      });
      const otherEntity = await prisma.entity.create({
        data: { userId: otherUser.id, legalName: "Someone Else LLC", entityType: "LLC" },
      });
      const otherProperty = await prisma.property.create({
        data: {
          entityId: otherEntity.id,
          userId: otherUser.id,
          address1: "456 Oak St",
          city: "Frederick",
          state: "CO",
          zip: "80530",
        },
      });
      const otherLease = await prisma.lease.create({
        data: {
          propertyId: otherProperty.id,
          userId: otherUser.id,
          startDate: new Date("2026-09-01"),
          monthlyRent: "1800.00",
        },
      });

      const res = await request(app)
        .post(`/api/leases/${otherLease.id}/document-upload-url`)
        .send({ fileName: "lease.pdf", contentType: "application/pdf" });

      expect(res.status).toBe(404);
    });
  });

  describe("lease attachments (R2)", () => {
    let lease;

    beforeEach(async () => {
      lease = await prisma.lease.create({
        data: {
          propertyId: property.id,
          userId: property.userId,
          startDate: new Date("2026-09-01"),
          monthlyRent: "1800.00",
        },
      });
    });

    it("issues a presigned upload URL scoped to the lease's attachments prefix", async () => {
      const res = await request(app)
        .post(`/api/leases/${lease.id}/attachments/upload-url`)
        .send({ fileName: "hoa rules.pdf", contentType: "application/pdf", category: "HOA Rules" });

      expect(res.status).toBe(200);
      expect(res.body.uploadUrl).toBeTruthy();
      expect(res.body.key).toMatch(new RegExp(`^leases/${lease.id}/attachments/.+hoa_rules\\.pdf$`));
    });

    it("rejects an unsupported content type", async () => {
      const res = await request(app)
        .post(`/api/leases/${lease.id}/attachments/upload-url`)
        .send({ fileName: "rules.docx", contentType: "application/msword", category: "HOA Rules" });

      expect(res.status).toBe(400);
    });

    it("confirms an upload, creating a new attachment row (not overwriting a single document field)", async () => {
      const key = `leases/${lease.id}/attachments/abc-hoa-rules.pdf`;

      const res = await request(app)
        .post(`/api/leases/${lease.id}/attachments/confirm`)
        .send({ key, category: "HOA Rules", fileName: "hoa rules.pdf" });

      expect(res.status).toBe(201);
      expect(res.body.category).toBe("HOA Rules");

      const secondKey = `leases/${lease.id}/attachments/def-rules-addendum.pdf`;
      await request(app)
        .post(`/api/leases/${lease.id}/attachments/confirm`)
        .send({ key: secondKey, category: "Rules Addendum", fileName: "rules addendum.pdf" });

      const list = await request(app).get(`/api/leases/${lease.id}/attachments`);
      expect(list.body).toHaveLength(2);
    });

    it("rejects confirming a key that doesn't belong to this lease's attachment prefix", async () => {
      const res = await request(app)
        .post(`/api/leases/${lease.id}/attachments/confirm`)
        .send({ key: `leases/${lease.id}/generated-lease.pdf`, category: "HOA Rules", fileName: "sneaky.pdf" });

      expect(res.status).toBe(400);
    });

    it("returns a presigned download URL and deletes the R2 object on removal", async () => {
      const key = `leases/${lease.id}/attachments/abc-hoa-rules.pdf`;
      const confirmed = await request(app)
        .post(`/api/leases/${lease.id}/attachments/confirm`)
        .send({ key, category: "HOA Rules", fileName: "hoa rules.pdf" });

      const downloadRes = await request(app).get(`/api/leases/${lease.id}/attachments/${confirmed.body.id}/download-url`);
      expect(downloadRes.status).toBe(200);
      expect(downloadRes.body.downloadUrl).toBeTruthy();

      const deleteRes = await request(app).delete(`/api/leases/${lease.id}/attachments/${confirmed.body.id}`);
      expect(deleteRes.status).toBe(204);
      expect(mockR2.deleteObject).toHaveBeenCalledWith(key);

      const list = await request(app).get(`/api/leases/${lease.id}/attachments`);
      expect(list.body).toHaveLength(0);
    });

    it("404s attachment endpoints for another user's lease", async () => {
      const otherUser = await prisma.user.create({
        data: { clerkId: "clerk_other_user", email: "other@example.com" },
      });
      const otherEntity = await prisma.entity.create({
        data: { userId: otherUser.id, legalName: "Someone Else LLC", entityType: "LLC" },
      });
      const otherProperty = await prisma.property.create({
        data: {
          entityId: otherEntity.id,
          userId: otherUser.id,
          address1: "456 Oak St",
          city: "Frederick",
          state: "CO",
          zip: "80530",
        },
      });
      const otherLease = await prisma.lease.create({
        data: {
          propertyId: otherProperty.id,
          userId: otherUser.id,
          startDate: new Date("2026-09-01"),
          monthlyRent: "1800.00",
        },
      });

      const res = await request(app)
        .post(`/api/leases/${otherLease.id}/attachments/upload-url`)
        .send({ fileName: "rules.pdf", contentType: "application/pdf", category: "HOA Rules" });

      expect(res.status).toBe(404);
    });
  });

  describe("lease builder clauses", () => {
    let lease;
    let clause;

    beforeEach(async () => {
      lease = await prisma.lease.create({
        data: {
          propertyId: property.id,
          userId: property.userId,
          startDate: new Date("2026-09-01"),
          monthlyRent: "1800.00",
        },
      });
      clause = await prisma.clause.create({
        data: {
          userId: property.userId,
          title: "Late Fees",
          bodyText: "A late fee of {{late_fee_amount}} applies after {{late_fee_grace_days}} days.",
          group: "Rent & Payment",
        },
      });
    });

    it("attaches a clause from the library as a snapshot, grouped and numbered", async () => {
      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: clause.id });

      expect(res.status).toBe(201);
      expect(res.body.leaseClauses).toHaveLength(1);
      expect(res.body.leaseClauses[0].title).toBe("Late Fees");
      expect(res.body.leaseClauses[0].group).toBe("Rent & Payment");
      expect(res.body.leaseClauses[0].sectionLabel).toBe("1.1");
      expect(res.body.leaseClauses[0].order).toBe(1);
    });

    it("resolves {{variables}} against the lease's own fields", async () => {
      await prisma.lease.update({ where: { id: lease.id }, data: { lateFeeAmount: "75.00", lateFeeGraceDays: 5 } });
      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: clause.id });

      expect(res.body.leaseClauses[0].resolvedBodyText).toContain("$75.00");
      expect(res.body.leaseClauses[0].resolvedBodyText).toContain("5 days");
      expect(res.body.leaseClauses[0].bodyText).toContain("{{late_fee_amount}}"); // raw text untouched
    });

    it("resolves occupant_names from the primary tenant's linked Occupant records", async () => {
      await prisma.occupant.create({ data: { tenantId: tenant.id, name: "Sam Rivera", dateOfBirth: new Date("2017-03-04") } });
      await prisma.occupant.create({ data: { tenantId: tenant.id, name: "Alex Rivera", dateOfBirth: new Date("2021-06-01") } });
      await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: tenant.id, role: "PRIMARY" } });
      const occupantClause = await prisma.clause.create({
        data: {
          userId: property.userId,
          title: "Occupants",
          bodyText: "Occupied by {{tenant_names}}, together with {{occupant_names}}.",
          group: "Tenant Responsibilities",
        },
      });

      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: occupantClause.id });

      expect(res.body.leaseClauses[0].resolvedBodyText).toContain("Sam Rivera, Alex Rivera");
    });

    it("falls back to a plain-language default when no occupants are linked", async () => {
      await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: tenant.id, role: "PRIMARY" } });
      const occupantClause = await prisma.clause.create({
        data: {
          userId: property.userId,
          title: "Occupants",
          bodyText: "Occupied by {{tenant_names}}, together with {{occupant_names}}.",
          group: "Tenant Responsibilities",
        },
      });

      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: occupantClause.id });

      expect(res.body.leaseClauses[0].resolvedBodyText).toContain("no additional occupants identified");
    });

    it("resolves pet_deposit from the lease's PET-type Deposit, appliance_list from active Appliances, and tenant_insurance_minimum from the lease field", async () => {
      await prisma.deposit.create({
        data: {
          userId: property.userId,
          entityId: property.entityId,
          propertyId: property.id,
          leaseId: lease.id,
          type: "PET",
          amountHeld: "250.00",
          dateReceived: new Date("2026-09-01"),
        },
      });
      await prisma.appliance.create({
        data: {
          userId: property.userId,
          entityId: property.entityId,
          propertyId: property.id,
          location: "Kitchen",
          make: "Whirlpool",
          model: "WRF555",
        },
      });
      await prisma.appliance.create({
        data: {
          userId: property.userId,
          entityId: property.entityId,
          propertyId: property.id,
          location: "Garage",
          active: false, // retired — should not appear
        },
      });
      await prisma.lease.update({ where: { id: lease.id }, data: { tenantInsuranceMinimumCoverage: "100000.00" } });

      const variableClause = await prisma.clause.create({
        data: {
          userId: property.userId,
          title: "Amounts & Equipment",
          bodyText: "Pet deposit {{pet_deposit}}. Appliances: {{appliance_list}}. Insurance minimum {{tenant_insurance_minimum}}.",
          group: "Other / Miscellaneous",
        },
      });

      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: variableClause.id });
      const text = res.body.leaseClauses[0].resolvedBodyText;

      expect(text).toContain("$250.00");
      expect(text).toContain("Kitchen (Whirlpool WRF555)");
      expect(text).not.toContain("Garage");
      expect(text).toContain("$100,000.00");
    });

    it("attaches a clause from the provided template set", async () => {
      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "rent-payment" });

      expect(res.status).toBe(201);
      expect(res.body.leaseClauses[0].sourceTemplateId).toBe("rent-payment");
      expect(res.body.leaseClauses[0].sourceClauseId).toBeNull();
    });

    it("rejects an unknown template id", async () => {
      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "not-a-real-template" });
      expect(res.status).toBe(400);
    });

    it("editing the library clause afterward does not change an already-attached snapshot", async () => {
      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: clause.id });
      await prisma.clause.update({ where: { id: clause.id }, data: { bodyText: "Edited later text." } });

      const res = await request(app).get(`/api/leases/${lease.id}`);
      expect(res.body.leaseClauses[0].bodyText).toContain("{{late_fee_amount}}");
    });

    it("rejects attaching a clause owned by another user", async () => {
      const otherUser = await prisma.user.create({
        data: { clerkId: "clerk_other_user", email: "other@example.com" },
      });
      const otherClause = await prisma.clause.create({
        data: { userId: otherUser.id, title: "Not mine", bodyText: "...", group: "Other / Miscellaneous" },
      });

      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: otherClause.id });
      expect(res.status).toBe(400);
    });

    it("adds a custom one-off clause without touching the library", async () => {
      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({
        title: "Custom Rule",
        bodyText: "No smoking anywhere on the premises.",
        group: "Rules & Regulations",
      });

      expect(res.status).toBe(201);
      expect(res.body.leaseClauses).toHaveLength(1);
      expect(res.body.leaseClauses[0].sourceClauseId).toBeNull();

      const libraryCount = await prisma.clause.count();
      expect(libraryCount).toBe(1); // just the one created in beforeEach
    });

    it("rejects a custom clause missing required fields", async () => {
      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ title: "No body or group" });
      expect(res.status).toBe(400);
    });

    it("rejects a custom clause with an invalid group", async () => {
      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({
        title: "Bad group",
        bodyText: "...",
        group: "Not A Real Group",
      });
      expect(res.status).toBe(400);
    });

    it("groups clauses and numbers them compactly, skipping unused groups", async () => {
      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: clause.id }); // Rent & Payment
      const res = await request(app).post(`/api/leases/${lease.id}/clauses`).send({
        title: "Pet Rule",
        bodyText: "...",
        group: "Pets", // 8th in CLAUSE_GROUPS, but only the 2nd group actually used here
      });

      const labels = res.body.leaseClauses.map((c) => c.sectionLabel);
      expect(labels).toEqual(["1.1", "2.1"]);
    });

    it("edits a lease clause snapshot, including its group", async () => {
      const attach = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: clause.id });
      const leaseClauseId = attach.body.leaseClauses[0].id;

      const res = await request(app)
        .put(`/api/leases/${lease.id}/clauses/${leaseClauseId}`)
        .send({ bodyText: "Overridden text just for this lease.", group: "Other / Miscellaneous" });

      expect(res.status).toBe(200);
      expect(res.body.leaseClauses[0].bodyText).toBe("Overridden text just for this lease.");
      expect(res.body.leaseClauses[0].group).toBe("Other / Miscellaneous");

      const sourceStillIntact = await prisma.clause.findUnique({ where: { id: clause.id } });
      expect(sourceStillIntact.group).toBe("Rent & Payment");
    });

    it("rejects editing a provided clause on a lease", async () => {
      const attach = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "rent-payment" });
      const provided = attach.body.leaseClauses[0];

      const res = await request(app)
        .put(`/api/leases/${lease.id}/clauses/${provided.id}`)
        .send({ bodyText: "Changed." });
      expect(res.status).toBe(400);

      const stored = await prisma.leaseClause.findUnique({ where: { id: provided.id } });
      expect(stored.bodyText).toBe(provided.bodyText);
    });

    it("rejects editing a lease clause to an invalid group", async () => {
      const attach = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: clause.id });
      const leaseClauseId = attach.body.leaseClauses[0].id;

      const res = await request(app)
        .put(`/api/leases/${lease.id}/clauses/${leaseClauseId}`)
        .send({ group: "Not A Real Group" });
      expect(res.status).toBe(400);
    });

    it("removes a clause from a lease without touching the library", async () => {
      const attach = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: clause.id });
      const leaseClauseId = attach.body.leaseClauses[0].id;

      const res = await request(app).delete(`/api/leases/${lease.id}/clauses/${leaseClauseId}`);
      expect(res.status).toBe(204);

      const updated = await request(app).get(`/api/leases/${lease.id}`);
      expect(updated.body.leaseClauses.find((c) => c.id === leaseClauseId)).toBeUndefined();
      expect(updated.body.removedClauseKeys).toContain(`c:${clause.id}`);

      const libraryClause = await prisma.clause.findUnique({ where: { id: clause.id } });
      expect(libraryClause).not.toBeNull();
    });

    it("404s clause actions for another user's lease", async () => {
      const otherUser = await prisma.user.create({
        data: { clerkId: "clerk_other_user", email: "other@example.com" },
      });
      const otherEntity = await prisma.entity.create({
        data: { userId: otherUser.id, legalName: "Someone Else LLC", entityType: "LLC" },
      });
      const otherProperty = await prisma.property.create({
        data: {
          entityId: otherEntity.id,
          userId: otherUser.id,
          address1: "456 Oak St",
          city: "Frederick",
          state: "CO",
          zip: "80530",
        },
      });
      const otherLease = await prisma.lease.create({
        data: {
          propertyId: otherProperty.id,
          userId: otherUser.id,
          startDate: new Date("2026-09-01"),
          monthlyRent: "1800.00",
        },
      });

      const res = await request(app).post(`/api/leases/${otherLease.id}/clauses`).send({ clauseId: clause.id });
      expect(res.status).toBe(404);
    });
  });

  describe("adding default clauses", () => {
    let lease;

    beforeEach(async () => {
      lease = await prisma.lease.create({
        data: {
          propertyId: property.id,
          userId: property.userId,
          startDate: new Date("2026-09-01"),
          monthlyRent: "1800.00",
        },
      });
    });

    it("attaches every default clause and default template in one action", async () => {
      await prisma.clause.create({
        data: {
          userId: property.userId,
          title: "My Standard Late Fee",
          bodyText: "...",
          group: "Rent & Payment",
          isDefault: true,
        },
      });
      await prisma.clause.create({
        data: { userId: property.userId, title: "Not a default", bodyText: "...", group: "Pets", isDefault: false },
      });
      await prisma.defaultClauseTemplate.create({ data: { userId: property.userId, templateId: "rent-payment" } });

      const res = await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);

      expect(res.status).toBe(201);
      expect(res.body.leaseClauses).toHaveLength(2 + requiredFor("CO").length);
      const titles = res.body.leaseClauses.map((c) => c.title);
      expect(titles).toContain("My Standard Late Fee");
      expect(titles).toContain("Rent Payment");
      expect(titles).not.toContain("Not a default");
    });

    it("adds only the clauses the law always requires when the landlord marked no defaults", async () => {
      const res = await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);

      expect(res.status).toBe(201);
      const required = requiredFor("CO");
      expect(required.length).toBeGreaterThan(0);
      expect(res.body.leaseClauses.map((c) => c.sourceTemplateId).sort()).toEqual(required.sort());
    });

    it("adds a legal duty that is on by default unless the landlord unticked it", async () => {
      const duty = CLAUSE_TEMPLATES.find((t) => t.defaultOn && t.states.includes("CO"));
      const ids = async () =>
        (await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`)).body.leaseClauses.map(
          (c) => c.sourceTemplateId,
        );
      await request(app).delete(`/api/clause-templates/${duty.id}/default`);
      expect(await ids()).not.toContain(duty.id);
      await request(app).post(`/api/clause-templates/${duty.id}/default`);
      expect(await ids()).toContain(duty.id);
    });

    it("adds the lead-paint disclosure for a home built before 1978 or with no year, not for a newer one", async () => {
      const ids = async () =>
        (await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`)).body.leaseClauses.map(
          (c) => c.sourceTemplateId,
        );

      await prisma.property.update({ where: { id: property.id }, data: { yearBuilt: 1995 } });
      expect(await ids()).not.toContain("lead-based-paint");

      await prisma.property.update({ where: { id: property.id }, data: { yearBuilt: 1977 } });
      expect(await ids()).toContain("lead-based-paint");
    });

    it("adds a deposit clause only when a deposit is taken, and lets the landlord untick a legal duty one", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "WA" } });
      const ids = async () =>
        (await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`)).body.leaseClauses.map(
          (c) => c.sourceTemplateId,
        );

      await prisma.lease.update({ where: { id: lease.id }, data: { securityDepositAmount: "0.00" } });
      let added = await ids();
      expect(added).not.toContain("security-deposit-use-wa");
      expect(added).not.toContain("deposit-depository-wa");

      await prisma.lease.update({ where: { id: lease.id }, data: { securityDepositAmount: "1000.00" } });
      await request(app).delete(`/api/clause-templates/deposit-depository-wa/default`);
      added = await ids();
      expect(added).toContain("security-deposit-use-wa");
      expect(added).not.toContain("deposit-depository-wa");

      await request(app).post(`/api/clause-templates/deposit-depository-wa/default`);
      expect(await ids()).toContain("deposit-depository-wa");
    });

    it("never adds an always-required clause from another state, or one a state version replaces", async () => {
      const res = await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);

      const ids = res.body.leaseClauses.map((c) => c.sourceTemplateId);
      for (const id of ids) {
        expect(CLAUSE_TEMPLATES.find((t) => t.id === id).states).toContain("CO");
      }
      const replacedForCo = new Set(
        CLAUSE_TEMPLATES.filter((t) => t.states.includes("CO") && t.supersedes).map((t) => t.supersedes),
      );
      expect(ids.some((id) => replacedForCo.has(id))).toBe(false);
    });

    it("is safe to click twice — does not duplicate already-attached defaults", async () => {
      await prisma.clause.create({
        data: { userId: property.userId, title: "Default Clause", bodyText: "...", group: "Pets", isDefault: true },
      });
      await prisma.defaultClauseTemplate.create({ data: { userId: property.userId, templateId: "rent-payment" } });

      await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);
      const res = await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);

      expect(res.body.leaseClauses).toHaveLength(2 + requiredFor("CO").length);
    });

    it("only adds defaults still missing, if some were already attached individually", async () => {
      await prisma.clause.create({
        data: { userId: property.userId, title: "Default Clause", bodyText: "...", group: "Pets", isDefault: true },
      });
      await prisma.defaultClauseTemplate.create({ data: { userId: property.userId, templateId: "rent-payment" } });

      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "rent-payment" });
      const res = await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);

      expect(res.body.leaseClauses).toHaveLength(2 + requiredFor("CO").length);
      expect(res.body.leaseClauses.filter((c) => c.sourceTemplateId === "rent-payment")).toHaveLength(1);
    });

    it("404s for another user's lease", async () => {
      const otherUser = await prisma.user.create({
        data: { clerkId: "clerk_other_user", email: "other@example.com" },
      });
      const otherEntity = await prisma.entity.create({
        data: { userId: otherUser.id, legalName: "Someone Else LLC", entityType: "LLC" },
      });
      const otherProperty = await prisma.property.create({
        data: {
          entityId: otherEntity.id,
          userId: otherUser.id,
          address1: "456 Oak St",
          city: "Frederick",
          state: "CO",
          zip: "80530",
        },
      });
      const otherLease = await prisma.lease.create({
        data: {
          propertyId: otherProperty.id,
          userId: otherUser.id,
          startDate: new Date("2026-09-01"),
          monthlyRent: "1800.00",
        },
      });

      const res = await request(app).post(`/api/leases/${otherLease.id}/clauses/add-defaults`);
      expect(res.status).toBe(404);
    });

    it("only attaches a state-tagged default when it matches the lease's property state; universal defaults always attach", async () => {
      await prisma.clause.create({
        data: {
          userId: property.userId, // property.state is "CO"
          title: "Colorado Default",
          bodyText: "...",
          group: "Rules & Regulations",
          states: ["CO"],
          isDefault: true,
        },
      });
      await prisma.clause.create({
        data: {
          userId: property.userId,
          title: "Texas Default",
          bodyText: "...",
          group: "Rules & Regulations",
          states: ["TX"],
          isDefault: true,
        },
      });
      await prisma.clause.create({
        data: {
          userId: property.userId,
          title: "Universal Default",
          bodyText: "...",
          group: "Rules & Regulations",
          states: [],
          isDefault: true,
        },
      });
      await prisma.defaultClauseTemplate.create({ data: { userId: property.userId, templateId: "security-deposit-return-co" } });

      const res = await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);

      const titles = res.body.leaseClauses.map((c) => c.title);
      expect(titles).toContain("Colorado Default");
      expect(titles).toContain("Universal Default");
      expect(titles).toContain("Security Deposit Return Timeline");
      expect(titles).not.toContain("Texas Default");
    });

    it("attaches a default tagged with multiple states when the property matches any of them", async () => {
      await prisma.clause.create({
        data: {
          userId: property.userId, // property.state is "CO"
          title: "Multi-State Default",
          bodyText: "...",
          group: "Rules & Regulations",
          states: ["TX", "CO", "NY"],
          isDefault: true,
        },
      });

      const res = await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);

      expect(res.body.leaseClauses.map((c) => c.title)).toContain("Multi-State Default");
    });

    it("only auto-attaches the month-to-month notice variant matching the property's for-cause-eviction exemption", async () => {
      // Worked out from facts (2026-11-27): the owner lives in this single-family home.
      await prisma.property.update({ where: { id: property.id }, data: { facts: { propertyType: "SINGLE_FAMILY", coOwnerResides: "here" } } });
      await prisma.defaultClauseTemplate.create({
        data: { userId: property.userId, templateId: "month-to-month-notice-co-exempt" },
      });
      await prisma.defaultClauseTemplate.create({
        data: { userId: property.userId, templateId: "month-to-month-notice-co-covered" },
      });

      const res = await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);

      const titles = res.body.leaseClauses.map((c) => c.title);
      expect(titles).toContain("Termination Notice (Property Exempt from For-Cause Requirements)");
      expect(titles).not.toContain("Termination Notice (Subject to For-Cause Requirements)");
    });

    it("auto-attaches the covered variant for a standard long-term rental (the default)", async () => {
      // A family member living there doesn't make it exempt (C.R.S. § 38-12-1302(1)(b)).
      await prisma.property.update({ where: { id: property.id }, data: { facts: { propertyType: "SINGLE_FAMILY", coOwnerResides: "no" } } });
      await prisma.defaultClauseTemplate.create({
        data: { userId: property.userId, templateId: "month-to-month-notice-co-exempt" },
      });
      await prisma.defaultClauseTemplate.create({
        data: { userId: property.userId, templateId: "month-to-month-notice-co-covered" },
      });

      const res = await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);

      const titles = res.body.leaseClauses.map((c) => c.title);
      expect(titles).toContain("Termination Notice (Subject to For-Cause Requirements)");
      expect(titles).not.toContain("Termination Notice (Property Exempt from For-Cause Requirements)");
    });

    it("attaches at most one member of a choice group, preferring the group's default", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "CA" } });
      await prisma.defaultClauseTemplate.create({ data: { userId: property.userId, templateId: "tpa-exemption-notice-ca" } });
      await prisma.defaultClauseTemplate.create({ data: { userId: property.userId, templateId: "tpa-notice-ca" } });

      const res = await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);

      const sourceIds = res.body.leaseClauses.map((c) => c.sourceTemplateId);
      expect(sourceIds).toContain("tpa-notice-ca");
      expect(sourceIds).not.toContain("tpa-exemption-notice-ca");
    });

    it("skips a choice-group default when an alternative is already attached", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "CA" } });
      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "no-sublet-assign-discretion-ca" });
      await prisma.defaultClauseTemplate.create({ data: { userId: property.userId, templateId: "no-sublet-assign-ca" } });

      const res = await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);

      const sourceIds = res.body.leaseClauses.map((c) => c.sourceTemplateId);
      expect(sourceIds).toContain("no-sublet-assign-discretion-ca");
      expect(sourceIds).not.toContain("no-sublet-assign-ca");
    });
  });

  describe("choice-group clauses", () => {
    it("refuses to manually attach a second member of the same choice group", async () => {
      const lease = await prisma.lease.create({
        data: { propertyId: property.id, userId: property.userId, startDate: new Date("2026-09-01"), monthlyRent: "1800.00" },
      });
      const first = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "tpa-notice-ca" });
      expect(first.status).toBe(201);

      const second = await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "tpa-exemption-notice-ca" });

      expect(second.status).toBe(409);
      const count = await prisma.leaseClause.count({ where: { leaseId: lease.id } });
      expect(count).toBe(1);
    });
  });

  describe("generating a lease document", () => {
    let lease;

    beforeEach(async () => {
      lease = await prisma.lease.create({
        data: {
          propertyId: property.id,
          userId: property.userId,
          startDate: new Date("2026-09-01"),
          monthlyRent: "1800.00",
          lateFeeAmount: "75.00",
          lateFeeGraceDays: 5,
        },
      });
      await request(app).post(`/api/leases/${lease.id}/tenants`).send({ tenantId: tenant.id, role: "PRIMARY" });
      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "rent-payment" });
      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "early-termination" });
      await prisma.property.update({ where: { id: property.id }, data: { yearBuilt: 1950 } });
      const answers = await request(app).get(`/api/leases/${lease.id}/applicability`);
      const facts = Object.fromEntries(
        answers.body.questions.filter((q) => q.target === "property").map((q) => [q.id, q.type === "yesno" ? false : q.options?.[0]?.value]),
      );
      if (Object.keys(facts).length) await request(app).put(`/api/properties/${property.id}/facts`).send({ facts });
      await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);
      // The 1950 house gets the Required federal lead disclosure, whose questions must be answered
      // (what you know about lead is on the property since 2026-11-28).
      await request(app).put(`/api/properties/${property.id}/facts`).send({ facts: { leadPaintKnowledge: "none", leadPaintRecords: "none" } });
      await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { noticePortal: "none", leasingAgentInvolved: "no" } });
      // The Required habitability notice prints the owner's notice address and email.
      await prisma.entity.update({
        where: { id: property.entityId },
        data: { mailingAddress: "PO Box 1, Frederick, CO 80530", contactEmail: "owner@example.com" },
      });
    });

    it("refuses to generate while a clause's choice isn't picked, naming it", async () => {
      await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { noticePortal: null } });
      const res = await request(app).post(`/api/leases/${lease.id}/generate-document`);
      expect(res.status).toBe(409);
      expect(res.body.holdingBlanks.map((c) => c.key)).toEqual(["lease.noticePortal"]);
    });

    it("refuses to generate while a Required clause has a blank (Taylor, 2026-11-27)", async () => {
      await prisma.entity.update({ where: { id: property.entityId }, data: { contactEmail: null } });
      const res = await request(app).post(`/api/leases/${lease.id}/generate-document`);
      expect(res.status).toBe(409);
      expect(res.body.holdingBlanks.map((c) => c.label)).toEqual(["Landlord email"]);
    });

    it("refuses a deposit return longer than Colorado allows", async () => {
      const res = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { depositReturnDays: 75 } });
      expect(res.status).toBe(400);
      expect(res.body.error).toContain("60 days");
    });

    it("refuses to generate while a question that decides a required clause is blank", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { yearBuilt: null } });
      const res = await request(app).post(`/api/leases/${lease.id}/generate-document`);
      expect(res.status).toBe(409);
      expect(res.body.blockingQuestions.map((q) => q.key)).toContain("property.yearBuilt");
    });

    it("puts a clause the law requires on a draft before generating, saying why (2026-11-29)", async () => {
      const bare = await prisma.lease.create({
        data: { propertyId: property.id, userId: property.userId, startDate: new Date("2026-09-01"), monthlyRent: "1800.00" },
      });
      await request(app).post(`/api/leases/${bare.id}/clauses`).send({ templateId: "rent-payment" });
      const res = await request(app).post(`/api/leases/${bare.id}/generate-document`);
      expect((res.body.missingRequired || []).map((c) => c.templateId)).not.toContain("lead-based-paint");
      const lead = await prisma.leaseClause.findFirst({ where: { leaseId: bare.id, sourceTemplateId: "lead-based-paint" } });
      expect(lead.changeNote).toMatch(/^Added because the law requires it/);
    });

    it("generates and attaches a PDF document", async () => {
      const res = await request(app).post(`/api/leases/${lease.id}/generate-document`);

      expect(res.status).toBe(200);
      // A draft's preview has its own slot, never the signed copy's (2026-11-29).
      expect(res.body.generatedDocumentKey).toMatch(new RegExp(`^leases/${lease.id}/draft-lease-\\d+\\.pdf$`));
      expect(res.body.documentKey).toBeNull();
      expect(mockR2.putObject).toHaveBeenCalledTimes(1);
      const [key, buffer, contentType] = mockR2.putObject.mock.calls[0];
      expect(key).toBe(res.body.generatedDocumentKey);
      expect(Buffer.isBuffer(buffer)).toBe(true);
      expect(buffer.length).toBeGreaterThan(0);
      expect(contentType).toBe("application/pdf");
    });

    it("deletes the previous generated document when regenerating", async () => {
      const first = await request(app).post(`/api/leases/${lease.id}/generate-document`);
      const res = await request(app).post(`/api/leases/${lease.id}/generate-document`);

      expect(res.status).toBe(200);
      expect(mockR2.deleteObject).toHaveBeenCalledWith(first.body.generatedDocumentKey);
    });

    describe("your version of a provided clause (Taylor, 2026-11-24)", () => {
      async function makeVersionOfRequired() {
        const answers = await request(app).get(`/api/leases/${lease.id}/applicability`);
        const templateId = answers.body.clauses.required.find((c) => c.attached).templateId;
        const t = CLAUSE_TEMPLATES.find((x) => x.id === templateId);
        const res = await request(app).post("/api/clauses").send({ replacesTemplateId: t.id, title: t.title, bodyText: `${t.bodyText} Edited by the landlord.`, group: t.group, states: t.states });
        expect(res.status).toBe(201);
        return { t, mine: res.body };
      }

      it("takes the provided clause's place on drafts and counts for the requirement check", async () => {
        const { t, mine } = await makeVersionOfRequired();
        const onLease = await prisma.leaseClause.findFirst({ where: { leaseId: lease.id, standsInFor: t.id } });
        expect([onLease.sourceTemplateId, onLease.sourceClauseId, onLease.bodyText]).toEqual([null, mine.id, mine.bodyText]);
        const answers = await request(app).get(`/api/leases/${lease.id}/applicability`);
        expect(answers.body.clauses.required.find((c) => c.templateId === t.id).attached).toBe(true);
        expect((await request(app).delete(`/api/leases/${lease.id}/clauses/${onLease.id}`)).status).toBe(409);
        expect((await request(app).post(`/api/leases/${lease.id}/generate-document`)).status).toBe(200);
        // Only one version per provided clause.
        expect((await request(app).post("/api/clauses").send({ replacesTemplateId: t.id, title: "x", bodyText: "x", group: t.group })).status).toBe(409);
      });

      it("goes back to the provided version and keeps yours, and switches back again", async () => {
        const { t, mine } = await makeVersionOfRequired();
        await request(app).put(`/api/clauses/${mine.id}`).send({ inUse: false });
        let onLease = await prisma.leaseClause.findFirst({ where: { leaseId: lease.id, OR: [{ sourceTemplateId: t.id }, { standsInFor: t.id }] } });
        expect([onLease.sourceTemplateId, onLease.bodyText]).toEqual([t.id, t.bodyText]);
        expect(await prisma.clause.findUnique({ where: { id: mine.id } })).toMatchObject({ inUse: false });
        await request(app).put(`/api/clauses/${mine.id}`).send({ inUse: true });
        onLease = await prisma.leaseClause.findFirst({ where: { leaseId: lease.id, OR: [{ sourceTemplateId: t.id }, { standsInFor: t.id }] } });
        expect(onLease.sourceClauseId).toBe(mine.id);
      });

      it("is what Add my default clauses attaches, and never reaches a locked lease", async () => {
        const answers = await request(app).get(`/api/leases/${lease.id}/applicability`);
        const t = CLAUSE_TEMPLATES.find((x) => x.id === answers.body.clauses.required.find((c) => c.attached).templateId);
        await request(app).post(`/api/leases/${lease.id}/lock`);
        const mine = (await request(app).post("/api/clauses").send({ replacesTemplateId: t.id, title: t.title, bodyText: `${t.bodyText} Edited.`, group: t.group, states: t.states })).body;
        expect(await prisma.leaseClause.count({ where: { leaseId: lease.id, standsInFor: t.id } })).toBe(0);
        const fresh = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2026-09-01"), monthlyRent: "1800.00" } });
        await request(app).post(`/api/leases/${fresh.id}/clauses/add-defaults`);
        const added = await prisma.leaseClause.findMany({ where: { leaseId: fresh.id, OR: [{ sourceTemplateId: t.id }, { standsInFor: t.id }] } });
        expect(added.map((c) => c.sourceClauseId)).toEqual([mine.id]);
      });
    });

    describe("draft, out for signing, signed (Taylor, 2026-11-29)", () => {
      const text = (body, templateId) => body.leaseClauses.find((c) => c.sourceTemplateId === templateId)?.resolvedBodyText;

      it("warns about your own automatic renewal clause in California, and Apply's format clears it (phase 4, 2026-12-07)", async () => {
        const home = (await prisma.property.findUnique({ where: { id: property.id } })).state;
        await prisma.property.update({ where: { id: property.id }, data: { state: "CA" } });
        const ca = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1800.00" } });
        const mine = (await request(app).post("/api/clauses").send({ title: "Renewal", bodyText: "This Lease renews automatically for one year unless either party gives notice.", group: "Default & Termination" })).body;
        // A clause for every state shows each state's rule on the Clause Library.
        expect(mine.formatWarnings.map((w) => w.ruleId)).toEqual(["auto-renewal-ca", "auto-renewal-vt"]);
        expect((await request(app).post(`/api/leases/${ca.id}/clauses`).send({ clauseId: mine.id })).status).toBe(201);
        const onLease = async () => (await request(app).get(`/api/leases/${ca.id}`)).body.leaseClauses.find((c) => c.sourceClauseId === mine.id);
        const warned = await onLease();
        expect(warned.formatWarnings).toEqual([expect.objectContaining({ kind: "SUBJECT", format: { bold: true, recital: "an automatic renewal provision" } })]);
        const applied = await request(app).put(`/api/clauses/${mine.id}`).send({ format: warned.formatWarnings[0].format });
        expect(applied.body).toMatchObject({ format: { bold: true, recital: "an automatic renewal provision" } });
        expect(applied.body.formatWarnings.map((w) => w.ruleId)).toEqual([]);
        expect(await onLease()).toMatchObject({ ownFormat: { bold: true }, formatWarnings: [] });
        expect((await request(app).put(`/api/clauses/${mine.id}`).send({ format: { size: 9 } })).status).toBe(400);
        await prisma.property.update({ where: { id: property.id }, data: { state: home } });
      });

      it("your own clause's formatting follows your edits on a draft and is kept as locked (phase 4, 2026-12-07)", async () => {
        const mine = (await request(app).post("/api/clauses").send({ title: "Quiet Hours", bodyText: "Quiet hours are 10 p.m. to 7 a.m.", group: "Rules & Regulations", format: { caps: true } })).body;
        expect((await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: mine.id })).status).toBe(201);
        await request(app).put(`/api/clauses/${mine.id}`).send({ format: { caps: true, box: true } });
        const onLease = (await request(app).get(`/api/leases/${lease.id}`)).body.leaseClauses.find((c) => c.sourceClauseId === mine.id);
        expect(onLease.ownFormat).toEqual({ caps: true, box: true });
        const locked = await request(app).post(`/api/leases/${lease.id}/lock`);
        expect(locked.body.error).toBeUndefined();
        await request(app).put(`/api/clauses/${mine.id}`).send({ format: null });
        const frozen = async () => (await prisma.leaseClause.findFirst({ where: { leaseId: lease.id, sourceClauseId: mine.id } })).frozenFormat;
        expect(await frozen()).toEqual({ caps: true, box: true });
        await request(app).post(`/api/leases/${lease.id}/cancel-signing`);
        expect(await frozen()).toBeNull();
      });

      it("locks for signing: the clauses keep their filled-in text and the copy for signature is made", async () => {
        const before = await request(app).get(`/api/leases/${lease.id}`);
        const res = await request(app).post(`/api/leases/${lease.id}/lock`);
        expect(res.status).toBe(200);
        expect(res.body.stage).toBe("OUT_FOR_SIGNING");
        expect(res.body.lockedAt).toBeTruthy();
        expect(res.body.generatedDocumentKey).toMatch(new RegExp(`^leases/${lease.id}/lease-for-signature-\\d+\\.pdf$`));
        const habitability = before.body.leaseClauses.find((c) => /PO Box 1/.test(c.resolvedBodyText));
        expect(habitability).toBeTruthy();
        // A later change to the owner doesn't reach the locked lease.
        await prisma.entity.update({ where: { id: property.entityId }, data: { mailingAddress: "PO Box 2, Frederick, CO 80530" } });
        const after = await request(app).get(`/api/leases/${lease.id}`);
        expect(text(after.body, habitability.sourceTemplateId)).toContain("PO Box 1");
        expect(after.body.clauseBlanks).toEqual([]);
      });

      it("records when each file was made or uploaded, and names the download with it (Taylor, 2026-11-29)", async () => {
        const gen = await request(app).post(`/api/leases/${lease.id}/generate-document`).send({ timeZone: "America/Denver" });
        expect(gen.body.generatedDocumentAt).toBeTruthy();
        mockR2.getDownloadUrl.mockClear();
        await request(app).get(`/api/leases/${lease.id}/generated-document-url?timeZone=America/Denver`);
        expect(mockR2.getDownloadUrl.mock.calls[0][1]).toMatch(/^Draft lease, \d{4}-\d{2}-\d{2} \d{1,2}\.\d{2} [AP]M M[SD]T\.pdf$/);
        await request(app).post(`/api/leases/${lease.id}/lock`).send({ timeZone: "America/Denver" });
        const key = `leases/${lease.id}/signed-copy-x.pdf`;
        const up = await request(app).post(`/api/leases/${lease.id}/document-confirm`).send({ key });
        expect(up.body.documentUploadedAt).toBeTruthy();
        mockR2.getDownloadUrl.mockClear();
        await request(app).get(`/api/leases/${lease.id}/document-url`);
        expect(mockR2.getDownloadUrl.mock.calls[0][1]).toMatch(/^Signed lease, uploaded \d{4}-\d{2}-\d{2} /);
      });

      it("refuses changes to a locked lease's terms, answers, clauses, fees and tenants, but not its status", async () => {
        await request(app).post(`/api/leases/${lease.id}/lock`);
        expect((await request(app).put(`/api/leases/${lease.id}`).send({ monthlyRent: 1900 })).status).toBe(409);
        expect((await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { noticePortal: null } })).status).toBe(409);
        expect((await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "early-termination" })).status).toBe(409);
        expect((await request(app).post(`/api/leases/${lease.id}/fees`).send({ name: "Fee", amount: 10, frequency: "ONE_TIME", required: true, due: "SIGNING" })).status).toBe(409);
        expect((await request(app).delete(`/api/leases/${lease.id}/tenants/${tenant.id}`)).status).toBe(409);
        expect((await request(app).post(`/api/leases/${lease.id}/generate-document`)).status).toBe(409);
        expect((await request(app).delete(`/api/leases/${lease.id}`)).status).toBe(409);
        const status = await request(app).put(`/api/leases/${lease.id}`).send({ status: "TERMINATED" });
        expect([status.status, status.body.status]).toEqual([200, "TERMINATED"]);
      });

      it("cancels signing back to a draft, unless a signed copy is uploaded", async () => {
        await request(app).post(`/api/leases/${lease.id}/lock`);
        await prisma.lease.update({ where: { id: lease.id }, data: { documentKey: `leases/${lease.id}/signed-copy-x.pdf` } });
        expect((await request(app).post(`/api/leases/${lease.id}/cancel-signing`)).status).toBe(409);
        await prisma.lease.update({ where: { id: lease.id }, data: { documentKey: null } });
        const res = await request(app).post(`/api/leases/${lease.id}/cancel-signing`);
        expect([res.status, res.body.stage, res.body.lockedAt, res.body.generatedDocumentKey]).toEqual([200, "DRAFT", null, null]);
        expect(await prisma.leaseClause.count({ where: { leaseId: lease.id, frozenText: { not: null } } })).toBe(0);
      });

      it("marks a lease signed only with the signed copy uploaded, and then never changes or deletes it", async () => {
        expect((await request(app).post(`/api/leases/${lease.id}/mark-signed`)).status).toBe(409);
        await request(app).post(`/api/leases/${lease.id}/lock`);
        expect((await request(app).post(`/api/leases/${lease.id}/mark-signed`)).status).toBe(409);
        await prisma.lease.update({ where: { id: lease.id }, data: { documentKey: `leases/${lease.id}/signed-copy-x.pdf` } });
        const res = await request(app).post(`/api/leases/${lease.id}/mark-signed`);
        expect([res.status, res.body.stage]).toEqual([200, "SIGNED"]);
        expect((await request(app).post(`/api/leases/${lease.id}/cancel-signing`)).status).toBe(409);
        expect((await request(app).delete(`/api/leases/${lease.id}`)).status).toBe(409);
        expect((await request(app).delete(`/api/leases/${lease.id}/document`)).status).toBe(409);
        expect((await request(app).post(`/api/leases/${lease.id}/document-upload-url`).send({ fileName: "a.pdf", contentType: "application/pdf" })).status).toBe(409);
      });

      it("flags a clause whose library wording changed, holds the PDF until it's reviewed and approved", async () => {
        const lc = await prisma.leaseClause.findFirst({ where: { leaseId: lease.id, sourceTemplateId: "rent-payment" } });
        await prisma.leaseClause.update({ where: { id: lc.id }, data: { bodyText: "The wording approved before." } });
        const got = await request(app).get(`/api/leases/${lease.id}`);
        const shown = got.body.leaseClauses.find((c) => c.id === lc.id);
        expect(shown.library).toEqual({ status: "UPDATED" });
        expect(shown.approvedBodyText).toBe("The wording approved before.");
        expect(shown.bodyText).not.toBe("The wording approved before.");
        expect(got.body.clausesToReview.map((c) => c.id)).toEqual([lc.id]);
        const held = await request(app).post(`/api/leases/${lease.id}/generate-document`);
        expect([held.status, held.body.clausesToReview?.length]).toEqual([409, 1]);
        const approved = await request(app).post(`/api/leases/${lease.id}/clauses/${lc.id}/approve-update`);
        expect(approved.body.clausesToReview).toEqual([]);
        expect((await request(app).post(`/api/leases/${lease.id}/generate-document`)).status).toBe(200);
      });

      it("flags a clause the library no longer offers, and keeps it as the landlord's own on request", async () => {
        const lc = await prisma.leaseClause.findFirst({ where: { leaseId: lease.id, sourceTemplateId: "early-termination" } });
        await prisma.leaseClause.update({ where: { id: lc.id }, data: { sourceTemplateId: "no-longer-in-the-library" } });
        const got = await request(app).get(`/api/leases/${lease.id}`);
        expect(got.body.leaseClauses.find((c) => c.id === lc.id).library).toEqual({ status: "RETIRED" });
        expect((await request(app).post(`/api/leases/${lease.id}/generate-document`)).status).toBe(409);
        const kept = await request(app).post(`/api/leases/${lease.id}/clauses/${lc.id}/keep-as-own`);
        expect(kept.body.clausesToReview).toEqual([]);
        const row = await prisma.leaseClause.findUnique({ where: { id: lc.id }, include: { sourceClause: true } });
        expect([row.sourceTemplateId, row.sourceClause.bodyText]).toEqual([null, lc.bodyText]);
      });

      it("carries an edit of the landlord's own clause to drafts, not to locked leases", async () => {
        const own = await request(app).post("/api/clauses").send({ title: "Quiet hours", bodyText: "Quiet after 10.", group: "Rules & Regulations" });
        expect(own.status).toBe(201);
        await request(app).post(`/api/leases/${lease.id}/clauses`).send({ clauseId: own.body.id });
        const locked = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2026-09-01"), monthlyRent: "1800.00", stage: "OUT_FOR_SIGNING" } });
        await prisma.leaseClause.create({ data: { leaseId: locked.id, sourceClauseId: own.body.id, title: "Quiet hours", bodyText: "Quiet after 10.", group: "Rules & Regulations", order: 1 } });
        await request(app).put(`/api/clauses/${own.body.id}`).send({ bodyText: "Quiet after 9." });
        const draftCopy = await prisma.leaseClause.findFirst({ where: { leaseId: lease.id, sourceClauseId: own.body.id } });
        const lockedCopy = await prisma.leaseClause.findFirst({ where: { leaseId: locked.id } });
        expect([draftCopy.bodyText, lockedCopy.bodyText]).toEqual(["Quiet after 9.", "Quiet after 10."]);
      });
    });

    it("404s generating a document for another user's lease", async () => {
      const otherUser = await prisma.user.create({
        data: { clerkId: "clerk_other_user", email: "other@example.com" },
      });
      const otherEntity = await prisma.entity.create({
        data: { userId: otherUser.id, legalName: "Someone Else LLC", entityType: "LLC" },
      });
      const otherProperty = await prisma.property.create({
        data: {
          entityId: otherEntity.id,
          userId: otherUser.id,
          address1: "456 Oak St",
          city: "Frederick",
          state: "CO",
          zip: "80530",
        },
      });
      const otherLease = await prisma.lease.create({
        data: {
          propertyId: otherProperty.id,
          userId: otherUser.id,
          startDate: new Date("2026-09-01"),
          monthlyRent: "1800.00",
        },
      });

      const res = await request(app).post(`/api/leases/${otherLease.id}/generate-document`);
      expect(res.status).toBe(404);
    });
  });

  describe("rent tracker", () => {
    let lease;

    // Fixed safely in the past (well before this test suite will ever run)
    // so "today" is always well past every period's grace deadline —
    // deterministic OVERDUE/late-fee behavior regardless of when tests run.
    beforeEach(async () => {
      lease = await prisma.lease.create({
        data: {
          propertyId: property.id,
          userId: property.userId,
          startDate: new Date("2020-01-01"),
          endDate: new Date("2020-03-31"),
          monthlyRent: "3000.00",
          lateFeeAmount: "150.00",
          lateFeeGraceDays: 5,
        },
      });
    });

    it("computes one row per month of the term, with an unpaid past period OVERDUE and its late fee accrued", async () => {
      const res = await request(app).get(`/api/leases/${lease.id}/rent-tracker`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(3);
      const jan = res.body[0];
      expect(jan.status).toBe("OVERDUE");
      expect(jan.expectedLateFee).toBe(150);
      expect(jan.balance).toBe(3150);
    });

    it("404s the rent tracker for another user's lease", async () => {
      const otherUser = await prisma.user.create({ data: { clerkId: "clerk_other_user", email: "other@example.com" } });
      const otherEntity = await prisma.entity.create({
        data: { userId: otherUser.id, legalName: "Someone Else LLC", entityType: "LLC" },
      });
      const otherProperty = await prisma.property.create({
        data: { entityId: otherEntity.id, userId: otherUser.id, address1: "456 Oak St", city: "Frederick", state: "CO", zip: "80530" },
      });
      const otherLease = await prisma.lease.create({
        data: { propertyId: otherProperty.id, userId: otherUser.id, startDate: new Date("2020-01-01"), monthlyRent: "1800.00" },
      });

      const res = await request(app).get(`/api/leases/${otherLease.id}/rent-tracker`);
      expect(res.status).toBe(404);
    });

    it("previews a payment split without writing anything", async () => {
      const res = await request(app).post(`/api/leases/${lease.id}/rent-payments/preview`).send({ amount: 2000 });

      expect(res.status).toBe(200);
      expect(res.body.allocations[0]).toMatchObject({ category: "RENT", amount: 2000 });
      expect(res.body.unapplied).toBe(0);
      expect(await prisma.income.count()).toBe(0);
    });

    it("logs a payment spanning multiple categories/periods as ONE Income row with allocation line items underneath", async () => {
      // All three months of this fixed-past lease are overdue by the time this
      // test runs. Rent comes first, oldest month first ($9,000), and only
      // then late fees ($150 Jan, $50 of Feb's). It's still one real $9,200
      // payment, so it must be one Ledger row, not five.
      const res = await request(app).post(`/api/leases/${lease.id}/rent-payments`).send({ paidBy: "CASH", amount: 9200, date: "2020-01-10" });

      expect(res.status).toBe(201);
      expect(await prisma.income.count()).toBe(1);
      expect(res.body.income.amount).toBe("9200");
      expect(res.body.income.category).toBe("RENT"); // dominant by dollar amount
      expect(res.body.income.appliesToPeriod).toBe(null);
      expect(res.body.income.leaseId).toBe(lease.id);

      const allocations = res.body.income.allocations;
      expect(allocations.map((a) => a.category)).toEqual(["RENT", "RENT", "RENT", "LATE_FEE", "LATE_FEE"]);
      expect(allocations.map((a) => a.amount)).toEqual(["3000", "3000", "3000", "150", "50"]);
    });

    it("rejects a payment that overshoots everything currently owed without explicit allocations", async () => {
      const res = await request(app).post(`/api/leases/${lease.id}/rent-payments`).send({ paidBy: "CASH", amount: 100000, date: "2020-01-10" });

      expect(res.status).toBe(400);
      expect(await prisma.income.count()).toBe(0);
    });

    it("logs a single-bucket payment as a plain Income row with no allocation children", async () => {
      const res = await request(app)
        .post(`/api/leases/${lease.id}/rent-payments`)
        .send({ paidBy: "CASH", date: "2020-01-10", allocations: [{ period: "2020-01-01", category: "RENT", amount: 500 }] });

      expect(res.status).toBe(201);
      expect(res.body.income.category).toBe("RENT");
      expect(res.body.income.amount).toBe("500");
      expect(res.body.income.appliesToPeriod).not.toBe(null);
      expect(res.body.income.allocations).toEqual([]);
    });

    it("appears as one row in the property's income list, even when split across categories", async () => {
      await request(app).post(`/api/leases/${lease.id}/rent-payments`).send({ paidBy: "CASH", amount: 9200, date: "2020-01-10" });

      const res = await request(app).get(`/api/income?propertyId=${property.id}`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(1);
      expect(res.body[0].amount).toBe("9200");
      expect(res.body[0].allocations).toHaveLength(5);
    });

    it("lists waivers for a lease", async () => {
      await request(app).post(`/api/leases/${lease.id}/late-fee-waivers`).send({ period: "2020-01-01" });

      const res = await request(app).get(`/api/leases/${lease.id}/late-fee-waivers`);

      expect(res.status).toBe(200);
      expect(res.body).toHaveLength(1);
      expect(res.body[0].leaseId).toBe(lease.id);
    });

    it("waives a period's late fee, excluding it from what's expected", async () => {
      const waiveRes = await request(app).post(`/api/leases/${lease.id}/late-fee-waivers`).send({ period: "2020-01-01" });
      expect(waiveRes.status).toBe(201);

      const trackerRes = await request(app).get(`/api/leases/${lease.id}/rent-tracker`);
      const jan = trackerRes.body[0];
      expect(jan.isLateFeeWaived).toBe(true);
      expect(jan.expectedLateFee).toBe(0);
      expect(jan.balance).toBe(3000);
    });

    it("rejects a duplicate waiver for the same period", async () => {
      await request(app).post(`/api/leases/${lease.id}/late-fee-waivers`).send({ period: "2020-01-01" });
      const res = await request(app).post(`/api/leases/${lease.id}/late-fee-waivers`).send({ period: "2020-01-01" });

      expect(res.status).toBe(400);
    });

    it("removes a waiver, restoring the late fee", async () => {
      const waiveRes = await request(app).post(`/api/leases/${lease.id}/late-fee-waivers`).send({ period: "2020-01-01" });

      const delRes = await request(app).delete(`/api/leases/${lease.id}/late-fee-waivers/${waiveRes.body.id}`);
      expect(delRes.status).toBe(204);

      const trackerRes = await request(app).get(`/api/leases/${lease.id}/rent-tracker`);
      expect(trackerRes.body[0].isLateFeeWaived).toBe(false);
      expect(trackerRes.body[0].expectedLateFee).toBe(150);
    });
  });

  describe("deposit and lease type answers", () => {
    const base = () => ({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00" });

    it("leaves the deposit unanswered when nothing is entered (never fills in $0)", async () => {
      const res = await request(app).post("/api/leases").send(base());
      expect(res.status).toBe(201);
      expect(res.body.securityDepositTaken).toBeNull();
      expect(res.body.securityDepositAmount).toBeNull();
      expect(res.body.leaseType).toBeNull();
    });

    it("an amount over $0 answers Yes; $0 answers No and stores no amount", async () => {
      let res = await request(app).post("/api/leases").send({ ...base(), securityDepositAmount: "1500.00" });
      expect(res.body.securityDepositTaken).toBe(true);

      res = await request(app).post("/api/leases").send({ ...base(), securityDepositAmount: "0" });
      expect(res.body.securityDepositTaken).toBe(false);
      expect(res.body.securityDepositAmount).toBeNull();
    });

    it("refuses Yes with a $0 deposit", async () => {
      const res = await request(app).post("/api/leases").send({ ...base(), securityDepositTaken: true, securityDepositAmount: 0 });
      expect(res.status).toBe(400);
    });

    it("No clears the amount, and clearing the amount on edit doesn't keep the old one", async () => {
      const created = await request(app).post("/api/leases").send({ ...base(), securityDepositAmount: "1500.00" });
      let res = await request(app).put(`/api/leases/${created.body.id}`).send({ securityDepositAmount: null });
      expect(res.body.securityDepositAmount).toBeNull();
      expect(res.body.securityDepositTaken).toBe(true);

      res = await request(app).put(`/api/leases/${created.body.id}`).send({ securityDepositTaken: false });
      expect(res.body.securityDepositTaken).toBe(false);
      expect(res.body.securityDepositAmount).toBeNull();
    });

    it("validates the lease type", async () => {
      let res = await request(app).post("/api/leases").send({ ...base(), leaseType: "MONTH_TO_MONTH" });
      expect(res.body.leaseType).toBe("MONTH_TO_MONTH");
      res = await request(app).post("/api/leases").send({ ...base(), leaseType: "WEEKLY" });
      expect(res.status).toBe(400);
    });

    it("saves the lease's own answers", async () => {
      const created = await request(app).post("/api/leases").send(base());
      let res = await request(app).put(`/api/leases/${created.body.id}/facts`).send({ facts: { firstMonthRent: "PRORATED", yardCare: "TENANT" } });
      expect(res.status).toBe(200);
      expect(res.body.facts).toEqual({ firstMonthRent: "PRORATED", yardCare: "TENANT" });
      res = await request(app).put(`/api/leases/${created.body.id}/facts`).send({ facts: { firstMonthRent: "HALF" } });
      expect(res.status).toBe(400);
    });
  });

  describe("parking spaces", () => {
    it("won't assign a lease more spaces than the property has, or drop the property below a current lease", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { facts: { parkingSpaces: 2 } } });
      const created = await request(app).post("/api/leases").send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00" });
      const tooMany = await request(app).put(`/api/leases/${created.body.id}/facts`).send({ facts: { parkingAssigned: 3 } });
      expect(tooMany.status).toBe(400);
      expect(tooMany.body.error).toMatch(/2 parking spaces/);
      const ok = await request(app).put(`/api/leases/${created.body.id}/facts`).send({ facts: { parkingAssigned: 2 } });
      expect(ok.status).toBe(200);
      const fewer = await request(app).put(`/api/properties/${property.id}/facts`).send({ facts: { parkingSpaces: 1 } });
      expect(fewer.status).toBe(400);
      const more = await request(app).put(`/api/properties/${property.id}/facts`).send({ facts: { parkingSpaces: 4 } });
      expect(more.status).toBe(200);
    });
  });

  describe("fill-in-the-gaps questions (GET /:id/missing-facts)", () => {
    const keys = (res) => res.body.questions.map((q) => q.key);

    it("asks the blank answers this lease's rules wait on, with the clauses each decides", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "WA" } });
      const created = await request(app).post("/api/leases").send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00" });
      const res = await request(app).get(`/api/leases/${created.body.id}/applicability`);
      expect(res.status).toBe(200);
      expect(keys(res)).toContain("property.yearBuilt");
      expect(keys(res)).toContain("lease.depositTaken");
      const lead = res.body.questions.find((q) => q.key === "property.yearBuilt");
      expect(lead.target).toBe("propertyField");
      expect(lead.clauses.length).toBeGreaterThan(0);
    });

    it("drops a question once it's answered, and shows a follow-up once its answer is in", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "NJ", yearBuilt: 1990 } });
      const created = await request(app)
        .post("/api/leases")
        .send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00", securityDepositTaken: false });
      let res = await request(app).get(`/api/leases/${created.body.id}/applicability`);
      expect(keys(res)).not.toContain("property.yearBuilt");
      expect(keys(res)).not.toContain("lease.depositTaken");
      expect(keys(res)).toContain("property.propertyType");
      expect(keys(res)).not.toContain("property.unitsInBuilding");

      await request(app).put(`/api/properties/${property.id}/facts`).send({ facts: { propertyType: "APARTMENT" } });
      res = await request(app).get(`/api/leases/${created.body.id}/applicability`);
      expect(keys(res)).toContain("property.unitsInBuilding");

      await request(app).put(`/api/properties/${property.id}/facts`).send({ facts: { propertyType: "SINGLE_FAMILY" } });
      res = await request(app).get(`/api/leases/${created.body.id}/applicability`);
      expect(keys(res)).not.toContain("property.unitsInBuilding");
      expect(keys(res)).not.toContain("property.propertyType");
    });

    it("404s for another user's lease", async () => {
      const res = await request(app).get("/api/leases/not-a-lease/missing-facts");
      expect(res.status).toBe(404);
    });
  });

  describe("the late fee clause follows the lease's late fee answer (2026-11-28)", () => {
    const lateFee = (res) => res.body.leaseClauses.filter((c) => c.sourceTemplateId === "late-fee");
    it("adds it on a Yes, takes it off on a No, and warns if it's removed while the lease charges one", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "CO" } });
      const created = await request(app).post("/api/leases").send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00" });
      expect(lateFee(created)).toHaveLength(0);
      let res = await request(app).put(`/api/leases/${created.body.id}`).send({ lateFeeCharged: true, lateFeeAmount: "50.00", lateFeeGraceDays: 5 });
      expect(res.status).toBe(200);
      expect(lateFee(res)).toHaveLength(1);
      expect(lateFee(res)[0].resolvedBodyText).toContain("$50.00");
      // Saving again doesn't add a second one.
      res = await request(app).put(`/api/leases/${created.body.id}`).send({ lateFeeAmount: "60.00" });
      expect(lateFee(res)).toHaveLength(1);

      await request(app).delete(`/api/leases/${created.body.id}/clauses/${lateFee(res)[0].id}`);
      const app2 = await request(app).get(`/api/leases/${created.body.id}/applicability`);
      expect(app2.body.clauses.recommended).toEqual(expect.arrayContaining([expect.objectContaining({ templateId: "late-fee", attached: false, note: "This lease charges a late fee, but has no late fee clause." })]));

      await request(app).post(`/api/leases/${created.body.id}/clauses`).send({ templateId: "late-fee" });
      res = await request(app).put(`/api/leases/${created.body.id}`).send({ lateFeeCharged: false });
      expect(lateFee(res)).toHaveLength(0);
    });

    it("adds it when the lease is created with a late fee", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "CO" } });
      const created = await request(app).post("/api/leases").send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00", lateFeeCharged: true, lateFeeAmount: "50.00" });
      expect(lateFee(created)).toHaveLength(1);
    });
  });

  describe("the property's Smoking card picks the smoking clause (2026-11-28)", () => {
    const templateIds = (res) => res.body.leaseClauses.map((c) => c.sourceTemplateId);
    it("adds the matching version, and warns once it's removed or the answer changes", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "CO" } });
      await request(app).put(`/api/properties/${property.id}/facts`).send({ facts: { smokingAllowed: "SMOKE_FREE" } });
      const lease = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1800.00" } });
      // Answered before this lease, so it counts once confirmed for it ("Still true?").
      let res = await request(app).get(`/api/leases/${lease.id}/applicability`);
      expect(res.body.clauses.recommended).toEqual([]);
      expect((await request(app).post(`/api/leases/${lease.id}/confirm-conditions`).send({ ids: ["smokingAllowed"] })).status).toBe(200);
      await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);
      let full = await request(app).get(`/api/leases/${lease.id}`);
      expect(templateIds(full)).toContain("smoking-policy");
      expect(templateIds(full)).not.toContain("smoking-designated-areas");
      res = await request(app).get(`/api/leases/${lease.id}/applicability`);
      expect(res.body.clauses.recommended).toEqual([expect.objectContaining({ templateId: "smoking-policy", attached: true })]);

      // Recommended, so it can be removed; it then stays off, and the builder warns.
      const clause = full.body.leaseClauses.find((c) => c.sourceTemplateId === "smoking-policy");
      expect((await request(app).delete(`/api/leases/${lease.id}/clauses/${clause.id}`)).status).toBe(204);
      res = await request(app).get(`/api/leases/${lease.id}/applicability`);
      expect(res.body.clauses.recommended).toEqual([expect.objectContaining({ templateId: "smoking-policy", attached: false, note: "This property is smoke-free, but the lease has no smoking clause." })]);
      full = await request(app).get(`/api/leases/${lease.id}`);
      expect(templateIds(full)).not.toContain("smoking-policy");
      expect(full.body.removedClauseKeys).toContain("t:smoking-policy");

      // Added back by hand, it's no longer "removed by you".
      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "smoking-policy" });
      full = await request(app).get(`/api/leases/${lease.id}`);
      expect(full.body.removedClauseKeys).not.toContain("t:smoking-policy");

      // Designated areas: the draft swaps versions on its own, saying why.
      await request(app).put(`/api/properties/${property.id}/facts`).send({ facts: { smokingAllowed: "DESIGNATED", smokingAreas: "the back patio" } });
      full = await request(app).get(`/api/leases/${lease.id}`);
      expect(templateIds(full)).toContain("smoking-designated-areas");
      expect(templateIds(full)).not.toContain("smoking-policy");
      expect(full.body.leaseClauses.find((c) => c.sourceTemplateId === "smoking-designated-areas").changeNote).toBe("Added because the property allows smoking only in designated areas.");
      expect(full.body.clauseChangeNotes).toEqual([expect.objectContaining({ templateId: "smoking-policy", note: "Removed because it doesn't apply when the property isn’t smoke-free." })]);

      // Acknowledge clears both notes.
      const added = full.body.leaseClauses.find((c) => c.sourceTemplateId === "smoking-designated-areas");
      await request(app).post(`/api/leases/${lease.id}/clauses/${added.id}/acknowledge`);
      full = (await request(app).post(`/api/leases/${lease.id}/clause-changes/acknowledge`).send({ templateId: "smoking-policy" }));
      expect(full.body.clauseChangeNotes).toEqual([]);
      expect(full.body.leaseClauses.find((c) => c.id === added.id).changeNote).toBeNull();

      // Allowed: no smoking clause is picked, and the draft's comes off.
      await request(app).put(`/api/properties/${property.id}/facts`).send({ facts: { smokingAllowed: "ALLOWED" } });
      res = await request(app).get(`/api/leases/${lease.id}/applicability`);
      expect(res.body.clauses.recommended).toEqual([]);
      full = await request(app).get(`/api/leases/${lease.id}`);
      expect(templateIds(full)).not.toContain("smoking-designated-areas");
    });
  });

  describe("the property's Pets card picks the pet clause (2026-11-29)", () => {
    const templateIds = (res) => res.body.leaseClauses.map((c) => c.sourceTemplateId);
    const text = (res, id) => res.body.leaseClauses.find((c) => c.sourceTemplateId === id)?.resolvedBodyText;
    async function petLease(state, facts) {
      await prisma.property.update({ where: { id: property.id }, data: { state, facts: {} } });
      await request(app).put(`/api/properties/${property.id}/facts`).send({ facts });
      const lease = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1800.00" } });
      await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: tenant.id, role: "PRIMARY" } });
      await request(app).post(`/api/leases/${lease.id}/confirm-conditions`).send({ ids: ["petsAllowed"] });
      return lease;
    }
    afterEach(async () => {
      await prisma.pet.deleteMany({ where: { tenantId: tenant.id } });
      await prisma.tenant.update({ where: { id: tenant.id }, data: { hasPets: null } });
    });

    it("no pets: adds No Pets and hides the clauses for keeping a pet", async () => {
      const lease = await petLease("CO", { petsAllowed: false });
      const res = await request(app).get(`/api/leases/${lease.id}/applicability`);
      expect(res.body.hidden.map((h) => h.templateId)).toEqual(expect.arrayContaining(["pet-policy", "pet-insurance-requirement"]));
      expect(res.body.hidden.map((h) => h.templateId)).not.toContain("no-pets");
      expect(res.body.clauses.recommended).toEqual([expect.objectContaining({ templateId: "no-pets", attached: true })]);
      const full = await request(app).get(`/api/leases/${lease.id}`);
      expect(templateIds(full)).toContain("no-pets");
      expect(templateIds(full)).not.toContain("pet-policy");
      expect(text(full, "no-pets")).toContain("does not apply to a service animal or other assistance animal");
    });

    it("pets allowed, no pets yet: the Pets clause says no pet is approved at signing", async () => {
      await prisma.tenant.update({ where: { id: tenant.id }, data: { hasPets: false } });
      const lease = await petLease("CO", { petsAllowed: true });
      await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);
      const full = await request(app).get(`/api/leases/${lease.id}`);
      expect(templateIds(full)).toContain("pet-policy");
      expect(templateIds(full)).not.toContain("no-pets");
      const t = text(full, "pet-policy");
      expect(t).toContain("No pet is approved at the start of this Lease.");
      expect(t).not.toContain("pet rent of");
      expect(t).not.toContain("____");
    });

    it("pets allowed, the tenant has a pet: the Pets clause lists it and keeps pet rent", async () => {
      await prisma.tenant.update({ where: { id: tenant.id }, data: { hasPets: true } });
      await prisma.pet.create({ data: { tenantId: tenant.id, type: "dog", name: "Max", breed: "Labrador" } });
      const lease = await petLease("ID", { petsAllowed: true });
      await prisma.lease.update({ where: { id: lease.id }, data: { petRentAmount: "25.00" } });
      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "pet-policy-id" });
      const full = await request(app).get(`/api/leases/${lease.id}`);
      const t = text(full, "pet-policy-id");
      expect(t).toContain("approved by Landlord: a dog, Max, Labrador.");
      expect(t).toContain("pet rent of $25.00 per month");
      expect(t).not.toContain("No pet is approved");
    });

    it("Nevada: the lease must address pets, so the answer picks the required clause", async () => {
      let lease = await petLease("NV", { petsAllowed: false });
      let res = await request(app).get(`/api/leases/${lease.id}/applicability`);
      const required = (r) => r.body.clauses.required.map((c) => c.templateId);
      expect(required(res)).toContain("no-pets-nv");
      expect(required(res)).not.toContain("pet-policy-nv");
      lease = await petLease("NV", { petsAllowed: true });
      res = await request(app).get(`/api/leases/${lease.id}/applicability`);
      expect(required(res)).toContain("pet-policy-nv");
      expect(required(res)).not.toContain("no-pets-nv");
    });

    it("assisted housing for older people can't ban pets, so No Pets hides", async () => {
      const lease = await petLease("CO", { petsAllowed: false, programHousing: ["PROJECT_SUBSIDY", "SENIOR"], elderlyOrDisabledHousing: true });
      const res = await request(app).get(`/api/leases/${lease.id}/applicability`);
      expect(res.body.hidden.map((h) => h.templateId)).toContain("no-pets");
      expect(res.body.clauses.recommended.map((c) => c.templateId)).not.toContain("no-pets");
    });

    it("saves the tenant's Does this tenant have pets? answer", async () => {
      const res = await request(app).put(`/api/tenants/${tenant.id}`).send({ hasPets: false });
      expect(res.status).toBe(200);
      expect(res.body.hasPets).toBe(false);
    });
  });

  describe("a draft's clauses follow its answers (2026-11-29)", () => {
    const templateIds = (res) => res.body.leaseClauses.map((c) => c.sourceTemplateId);
    beforeEach(async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "CO", facts: {}, yearBuilt: 1950 } });
    });

    it("a new lease starts with its clauses on, the landlord's defaults included, with no notes", async () => {
      await request(app).post("/api/clause-templates/early-termination/default");
      const created = await request(app).post("/api/leases").send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00" });
      expect(created.status).toBe(201);
      expect(templateIds(created)).toEqual(expect.arrayContaining(["lead-based-paint", "early-termination"]));
      expect(created.body.leaseClauses.every((c) => c.changeNote === null)).toBe(true);
      await request(app).delete("/api/clause-templates/early-termination/default");
    });

    it("takes a Required clause off once the answers rule it out, saying why", async () => {
      const lease = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1800.00" } });
      let full = await request(app).get(`/api/leases/${lease.id}`);
      expect(templateIds(full)).toContain("lead-based-paint");
      await prisma.property.update({ where: { id: property.id }, data: { yearBuilt: 1990 } });
      full = await request(app).get(`/api/leases/${lease.id}`);
      expect(templateIds(full)).not.toContain("lead-based-paint");
      expect(full.body.clauseChangeNotes).toEqual(expect.arrayContaining([expect.objectContaining({ templateId: "lead-based-paint", note: expect.stringMatching(/^Removed because/) })]));
    });

    it("never changes a lease out for signing", async () => {
      const lease = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1800.00" } });
      await request(app).get(`/api/leases/${lease.id}`);
      await prisma.lease.update({ where: { id: lease.id }, data: { stage: "OUT_FOR_SIGNING" } });
      await prisma.property.update({ where: { id: property.id }, data: { yearBuilt: 1990 } });
      const full = await request(app).get(`/api/leases/${lease.id}`);
      expect(templateIds(full)).toContain("lead-based-paint");
      expect(full.body.clauseChangeNotes).toEqual([]);
    });
  });

  describe("automatic renewal on the Renewal card (2026-12-07)", () => {
    const templateIds = (res) => res.body.leaseClauses.map((c) => c.sourceTemplateId);
    beforeEach(async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "CO", facts: {}, yearBuilt: 2000 } });
    });

    it("a Yes adds the automatic renewal clause and a No takes it off", async () => {
      const lease = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), endDate: new Date("2027-12-31"), monthlyRent: "1400.00" } });
      const yes = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { automaticRenewal: "yes" } });
      expect(yes.status).toBe(200);
      expect(templateIds(yes)).toContain("automatic-renewal-co");
      expect(yes.body.leaseClauses.find((c) => c.sourceTemplateId === "automatic-renewal-co").changeNote).toBe("Added because the lease renews automatically.");
      const no = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { automaticRenewal: "no" } });
      expect(templateIds(no)).not.toContain("automatic-renewal-co");
    });
  });

  describe("variable rent on the Rent card (2026-11-29)", () => {
    const templateIds = (res) => res.body.leaseClauses.map((c) => c.sourceTemplateId);
    beforeEach(async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "CO", facts: {}, yearBuilt: 2000 } });
    });

    it("a Yes swaps in Scheduled Rent Changes for the no-increase notice clause, prints the table and checks it", async () => {
      const lease = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), endDate: new Date("2028-06-30"), monthlyRent: "1400.00" } });
      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "rent-increase-notice-co" });

      // Two increases less than 12 months apart are refused.
      const bad = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: true, rentSchedule: [{ start: "2027-07-01", amount: 1420 }, { start: "2028-01-01", amount: 1450 }] } });
      expect(bad.status).toBe(400);
      expect(bad.body.error).toMatch(/at most one rent increase in any 12 months/);

      const ok = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1450 }] } });
      expect(ok.status).toBe(200);
      expect(templateIds(ok)).toContain("rent-escalation-co");
      expect(templateIds(ok)).not.toContain("rent-increase-notice-co");
      const clause = ok.body.leaseClauses.find((c) => c.sourceTemplateId === "rent-escalation-co");
      expect(clause.changeNote).toBe("Added because the rent changes during the lease.");
      expect(clause.resolvedBodyText).toContain("from January 1, 2027 (the start of the Term), $1,400.00; from January 1, 2028, $1,450.00");
      expect(ok.body.rentScheduleProblems).toEqual([]);

      // Shortening the lease to a year makes the table too steep: shown, and it holds the PDF.
      await prisma.lease.update({ where: { id: lease.id }, data: { endDate: new Date("2027-12-31") } });
      await prisma.lease.update({ where: { id: lease.id }, data: { facts: { rentChanges: true, rentSchedule: [{ start: "2027-07-01", amount: 1450 }] } } });
      const full = await request(app).get(`/api/leases/${lease.id}`);
      expect(full.body.rentScheduleProblems.join(" ")).toMatch(/2%/);
      const pdf = await request(app).post(`/api/leases/${lease.id}/generate-document`).send({});
      expect(pdf.status).toBe(409);
      expect(pdf.body.rentScheduleProblems.join(" ")).toMatch(/2%/);

      // A No takes the clause back off.
      const no = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: false, rentSchedule: null } });
      expect(no.status).toBe(200);
      expect(templateIds(no)).not.toContain("rent-escalation-co");
    });

    it("in Kentucky, a Yes uses the shared Scheduled Rent Changes clause and hides the raise-on-notice clause", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "KY" } });
      const lease = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), endDate: new Date("2028-12-31"), monthlyRent: "1200.00" } });
      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "rent-increase-midterm-ky" });
      const res = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1250 }] } });
      expect(res.status).toBe(200);
      expect(templateIds(res)).toContain("rent-escalation-la");
      expect(templateIds(res)).not.toContain("rent-increase-midterm-ky");
      const clause = res.body.leaseClauses.find((c) => c.sourceTemplateId === "rent-escalation-la");
      expect(clause.resolvedBodyText).toMatch(/^Monthly Rent will change during the Term as follows: from January 1, 2027 \(the start of the Term\), \$1,200\.00; from January 1, 2028, \$1,250\.00\./);
      expect(clause.resolvedBodyText).not.toMatch(/index/);
    });

    const stateLease = async (state, extra = {}) => {
      await prisma.property.update({ where: { id: property.id }, data: { state } });
      return prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), endDate: new Date("2028-12-31"), monthlyRent: "1200.00", ...extra } });
    };

    it("refuses a security deposit above the state's limit, measured on the lowest rent the lease states (2026-11-30)", async () => {
      const lease = await stateLease("GA");
      const ok = await request(app).put(`/api/leases/${lease.id}`).send({ securityDepositTaken: true, securityDepositAmount: "2400.00" });
      expect(ok.status).toBe(200);
      expect(ok.body.depositCap).toEqual({ refuse: null, warn: null });
      const over = await request(app).put(`/api/leases/${lease.id}`).send({ securityDepositAmount: "2400.01" });
      expect(over.status).toBe(400);
      expect(over.body.error).toMatch(/^Georgia allows no more than the equivalent of two months' rent/);
      // A table that lowers the rent lowers the limit.
      const lower = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1100 }] } });
      expect(lower.status).toBe(400);
      expect(lower.body.error).toMatch(/Measured on the lowest rent this lease states, \$1,100\.00\./);
    });

    it("refuses a refundable fee that takes the lease's security over the limit (2026-11-30)", async () => {
      const lease = await stateLease("GA", { securityDepositTaken: true, securityDepositAmount: "2000.00" });
      const fee = { name: "Cleaning deposit", amount: 500, frequency: "ONE_TIME", required: true, refundable: true, due: "SIGNING" };
      const res = await request(app).post(`/api/leases/${lease.id}/fees`).send(fee);
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/refundable Cleaning deposit of \$500\.00 come to \$2,500\.00/);
      expect((await request(app).post(`/api/leases/${lease.id}/fees`).send({ ...fee, refundable: false })).status).toBe(201);
    });

    it("only warns where an exception the app can't check may lift the limit (2026-11-30)", async () => {
      const lease = await stateLease("AR");
      const res = await request(app).put(`/api/leases/${lease.id}`).send({ securityDepositTaken: true, securityDepositAmount: "3000.00" });
      expect(res.status).toBe(200);
      expect(res.body.depositCap.refuse).toBeNull();
      expect(res.body.depositCap.warn).toMatch(/five or fewer units/);
    });

    it("in Massachusetts, the table fills the state's scheduled rent clause", async () => {
      const lease = await stateLease("MA");
      const res = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1250 }] } });
      expect(res.status).toBe(200);
      const clause = res.body.leaseClauses.find((c) => c.sourceTemplateId === "rent-increase-terms-ma");
      expect(clause.resolvedBodyText).toMatch(/^Monthly Rent will change during the Term as follows: from January 1, 2027 \(the start of the Term\), \$1,200\.00; from January 1, 2028, \$1,250\.00\./);
    });

    it("in Maine, a Yes adds the clause with the notice and takes off the raise-on-notice clause", async () => {
      const lease = await stateLease("ME");
      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "midterm-rent-increase-me" });
      const res = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1250 }] } });
      expect(templateIds(res)).toContain("rent-escalation-me");
      expect(templateIds(res)).not.toContain("midterm-rent-increase-me");
      expect(res.body.leaseClauses.find((c) => c.sourceTemplateId === "rent-escalation-me").resolvedBodyText).toMatch(/at least 45 days before it takes effect/);
    });

    it("in Vermont, a change has to fall on the rent due day", async () => {
      const lease = await stateLease("VT", { rentDueDay: 5 });
      const bad = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1250 }] } });
      expect(bad.status).toBe(400);
      expect(bad.body.error).toMatch(/needs to be on the 5th, the day rent is due/);
      const good = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-05", amount: 1250 }] } });
      expect(good.status).toBe(200);
      expect(templateIds(good)).toContain("rent-escalation-vt");
    });

    it("in Texas, a Yes uses the shared clause and takes off the raise-on-notice clause", async () => {
      const lease = await stateLease("TX");
      await request(app).post(`/api/leases/${lease.id}/clauses`).send({ templateId: "rent-increase-midterm-ky" });
      const res = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1250 }] } });
      expect(res.status).toBe(200);
      expect(templateIds(res)).toContain("rent-escalation-la");
      expect(templateIds(res)).not.toContain("rent-increase-midterm-ky");
      expect(res.body.leaseClauses.find((c) => c.sourceTemplateId === "rent-escalation-la").resolvedBodyText).toMatch(/passes on changes in taxes, insurance or utility costs/);
    });

    it("in Rhode Island, the table answers the clause's schedule option", async () => {
      const lease = await stateLease("RI");
      const res = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1250 }] } });
      const clause = res.body.leaseClauses.find((c) => c.sourceTemplateId === "rent-increase-midterm-ri");
      expect(clause.resolvedBodyText).toMatch(/^Monthly Rent will change during the Term as follows: from January 1, 2027/);
      expect(clause.resolvedBodyText).not.toMatch(/may increase Monthly Rent by giving Tenant written notice at least 60 days/);
    });

    it("in Nevada, a Yes adds the scheduled clause and the 60-day notice clause it relies on", async () => {
      const lease = await stateLease("NV");
      const res = await request(app).put(`/api/leases/${lease.id}/facts`).send({ facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1250 }] } });
      expect(templateIds(res)).toContain("rent-escalation-nv");
      expect(templateIds(res)).toContain("rent-increase-notice-nv");
    });

    it("in Virginia, the first-page statement lists every scheduled base rent", () => {
      const { DERIVE } = require("../lib/clauseVariables");
      const lease = { startDate: "2027-01-01", endDate: "2028-12-31", monthlyRent: 1200, facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1250 }], chargesFees: false }, fees: [] };
      expect(DERIVE.rentItemization.get({ lease, property: { state: "VA", facts: {} } })).toBe("base rent only; the base rent changes during the lease: from January 1, 2027 (the start of the Term), $1,200.00; from January 1, 2028, $1,250.00");
    });

    it("in Nevada, the lease states each rent as one figure with the required monthly charges (NRS 118A.200(6))", () => {
      const { DERIVE, buildVariableContext } = require("../lib/clauseVariables");
      const fees = [
        { name: "Trash", amount: 20, required: true, frequency: "MONTHLY" },
        { name: "Gym", amount: 30, required: false, frequency: "MONTHLY" },
        { name: "Cleaning", amount: 150, required: true, frequency: "ONE_TIME" },
      ];
      const lease = { startDate: "2027-01-01", monthlyRent: 1200, petRentAmount: 25, facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1250 }] }, fees };
      const property = { state: "NV", facts: { utilities: { water: { whoPays: "CHARGED_BACK", method: "FLAT", flatAmount: 40 }, electric: { whoPays: "CHARGED_BACK", method: "SUBMETER" } } } };
      const src = { lease, property };
      expect(DERIVE.nevadaMonthlyRent.get(src)).toBe("1285.00");
      expect(DERIVE.scheduledRentAmounts.get(src)).toBe("from January 1, 2027 (the start of the Term), $1,285.00; from January 1, 2028, $1,335.00");
      expect(buildVariableContext({ lease, property, entity: null, tenants: [] }).monthly_rent).toBe("$1,285.00");
      // Elsewhere the base rent, and in Nevada too with no charges.
      expect(buildVariableContext({ lease, property: { ...property, state: "CO" }, entity: null, tenants: [] }).monthly_rent).toBe("$1,200.00");
      expect(DERIVE.scheduledRentAmounts.get({ ...src, property: { ...property, state: "CO" } })).toBe("from January 1, 2027 (the start of the Term), $1,200.00; from January 1, 2028, $1,250.00");
      expect(DERIVE.nevadaMonthlyRent.get({ lease: { ...lease, petRentAmount: null, fees: [] }, property: { state: "NV", facts: {} } })).toBeNull();
    });

    it("in Nevada, a required monthly fee needs a set amount, and a required fee its purpose", async () => {
      const lease = await stateLease("NV");
      const post = (body) => request(app).post(`/api/leases/${lease.id}/fees`).send({ name: "Fee", frequency: "MONTHLY", required: true, due: "WITH_RENT", purpose: "for trash pickup", ...body });
      const res = await post({ amountNote: "varies" });
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/set amount/);
      const noPurpose = await post({ amount: 20, purpose: "" });
      expect(noPurpose.status).toBe(400);
      expect(noPurpose.body.error).toMatch(/what it pays for/);
      expect((await post({ amount: 20 })).status).toBe(201);
      expect((await post({ amountNote: "varies", required: false, purpose: "" })).status).toBe(201);
    });

    it("in Nevada, the required fees list comes from the Fees card, monthly ones marked as in the Monthly Rent", async () => {
      const { DERIVE } = require("../lib/clauseVariables");
      const fees = [
        { name: "trash fee", amount: 20, required: true, frequency: "MONTHLY", due: "WITH_RENT", purpose: "for trash pickup" },
        { name: "gym fee", amount: 30, required: false, frequency: "MONTHLY", due: "WITH_RENT", purpose: "for the gym" },
        { name: "cleaning charge", amount: 150, required: true, frequency: "ONE_TIME", due: "SIGNING", purpose: "to clean the unit after the tenant moves out" },
      ];
      const lease = { monthlyRent: 1200, petRentAmount: 25, facts: {}, fees };
      const property = { state: "NV", facts: { utilities: { water: { whoPays: "CHARGED_BACK", method: "FLAT", flatAmount: 40 } } } };
      expect(DERIVE.requiredFees.get({ lease, property })).toBe(
        "pet rent of $25.00 per month, for keeping the approved pets, included in the Monthly Rent; trash fee of $20.00 per month, for trash pickup, included in the Monthly Rent; water charge of $40.00 per month, for water service, included in the Monthly Rent; cleaning charge of $150.00, due at signing, to clean the unit after the tenant moves out",
      );
      expect(DERIVE.requiredFees.get({ lease: { monthlyRent: 1200, facts: { chargesFees: false }, fees: [] }, property: { state: "NV", facts: {} } })).toBe("None");
      expect(DERIVE.requiredFees.get({ lease: { monthlyRent: 1200, facts: {}, fees: [] }, property: { state: "NV", facts: {} } })).toBeNull();
      expect(DERIVE.requiredFees.get({ lease, property: { ...property, state: "NM" } })).toBeNull();
      // Rhode Island lists every fee the lease stores (2026-12-08, § 34-18-15(a)).
      expect(DERIVE.requiredFees.get({ lease, property: { ...property, state: "RI" } })).toMatch(/^pet rent of \$25\.00 per month, due with each month's Rent; water charge of \$40\.00 per month/);
      // Worked out, never typed, in Nevada and Rhode Island; still typed elsewhere.
      const { clauseTerms } = require("../lib/clauseVariables");
      expect(clauseTerms("{{required_fees_list}}", "NV").find((q) => q.id === "requiredFees").derivedOnly).toBe(true);
      expect(clauseTerms("{{required_fees_list}}", "RI").find((q) => q.id === "requiredFees").derivedOnly).toBe(true);
      expect(clauseTerms("{{required_fees_list}}", "NM").find((q) => q.id === "requiredFees").derivedOnly).toBeFalsy();
    });

    it("in Minnesota, the Total Monthly Payment lists each rent period's total, and nothing extra without a table", () => {
      const { DERIVE } = require("../lib/clauseVariables");
      const fees = [{ name: "Trash", amount: 20, required: true, frequency: "MONTHLY" }];
      const lease = { startDate: "2027-01-01", monthlyRent: 1200, facts: { rentChanges: true, rentSchedule: [{ start: "2028-01-01", amount: 1250 }] }, fees };
      const src = { lease, property: { state: "MN", facts: {} } };
      expect(DERIVE.totalMonthlyPayment.get(src)).toBe("1220.00");
      expect(DERIVE.totalMonthlyPaymentChanges.get(src)).toBe(" at the start of the Term; because the Monthly Rent changes during the Term, the Total Monthly Payment is from January 1, 2027 (the start of the Term), $1,220.00; from January 1, 2028, $1,270.00");
      expect(DERIVE.totalMonthlyPaymentChanges.get({ ...src, lease: { ...lease, facts: { rentChanges: false } } })).toBeNull();
    });

    it("isn't asked in Iowa or Washington, where no increase can take effect before the lease ends", () => {
      const { CATALOG } = require("../lib/factCatalog");
      const q = Object.values(CATALOG).flat().find((x) => x && x.id === "rentChanges");
      expect(q.states).toContain("ME");
      expect(q.states).not.toContain("IA");
      expect(q.states).not.toContain("WA");
    });
  });

  describe("required clauses are locked in", () => {
    it("won't remove a clause the law requires for this lease, but removes it once it no longer applies", async () => {
      const lease = await prisma.lease.create({
        data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1800.00" },
      });
      await request(app).post(`/api/leases/${lease.id}/clauses/add-defaults`);
      const full = await request(app).get(`/api/leases/${lease.id}`);
      const lead = full.body.leaseClauses.find((c) => c.sourceTemplateId === "lead-based-paint");
      expect(lead).toBeTruthy();
      let res = await request(app).delete(`/api/leases/${lease.id}/clauses/${lead.id}`);
      expect(res.status).toBe(409);

      await prisma.property.update({ where: { id: property.id }, data: { yearBuilt: 2005 } });
      res = await request(app).delete(`/api/leases/${lease.id}/clauses/${lead.id}`);
      expect(res.status).toBe(204);
    });

    it("lists the required clauses for the lease, marking which are attached", async () => {
      const lease = await prisma.lease.create({
        data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1800.00" },
      });
      // Opening a draft puts on what the law requires (2026-11-29).
      const res = await request(app).get(`/api/leases/${lease.id}/applicability`);
      const lead = res.body.clauses.required.find((c) => c.templateId === "lead-based-paint");
      expect(lead.attached).toBe(true);
      expect(res.body.clauses.required.every((c) => c.attached)).toBe(true);
    });
  });

  describe("questions about the people on the lease", () => {
    it("asks each tenant a blank nonresident question in Alaska, saved to the tenant", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "AK" } });
      const lease = await prisma.lease.create({
        data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1800.00" },
      });
      await request(app).post(`/api/leases/${lease.id}/tenants`).send({ tenantId: tenant.id, role: "PRIMARY" });
      let res = await request(app).get(`/api/leases/${lease.id}/applicability`);
      const key = `tenant.${tenant.id}.nonresidentAlien`;
      const q = res.body.questions.find((x) => x.key === key);
      expect(q.label).toContain("Jamie Rivera");

      await request(app).put(`/api/tenants/${tenant.id}`).send({ nonresidentAlien: false });
      res = await request(app).get(`/api/leases/${lease.id}/applicability`);
      expect(res.body.questions.map((x) => x.key)).not.toContain(key);
    });
  });

  describe("late fee and notices", () => {
    it("treats a $0 late fee as No and clears the fee when the answer is No", async () => {
      const lease = await prisma.lease.create({
        data: { propertyId: property.id, userId: property.userId, startDate: new Date("2027-01-01"), monthlyRent: "1800.00" },
      });
      let res = await request(app).put(`/api/leases/${lease.id}`).send({ lateFeeAmount: 0 });
      expect(res.body.lateFeeCharged).toBe(false);
      res = await request(app).put(`/api/leases/${lease.id}`).send({ lateFeeAmount: 75, lateFeeGraceDays: 5 });
      expect(res.body.lateFeeCharged).toBe(true);
      res = await request(app).put(`/api/leases/${lease.id}`).send({ lateFeeCharged: false });
      expect(res.body.lateFeeAmount).toBe(null);
      expect(res.body.lateFeeGraceDays).toBe(null);
      res = await request(app).put(`/api/leases/${lease.id}`).send({ lateFeeCharged: true, lateFeeAmount: 0 });
      expect(res.status).toBe(400);
    });
  });
  // "Give the tenant" (2026-11-30).
  describe("documents to give the tenant", () => {
    it("lists the lead pamphlet while the lead disclosure is on, and records it given with its signed copy, even once signed", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { yearBuilt: 1950 } });
      const created = await request(app).post("/api/leases").send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00" });
      const id = created.body.id;
      let lease = (await request(app).get(`/api/leases/${id}`)).body;
      const lead = lease.tenantDocuments.find((d) => d.id === "lead-pamphlet");
      expect(lead).toMatchObject({ when: "BEFORE_SIGNING", done: false, givenOn: null });

      const put = await request(app).put(`/api/leases/${id}/tenant-documents/lead-pamphlet`).send({ givenOn: "2026-12-15" });
      expect(put.status).toBe(200);
      // Only an "Only if" document can be marked as not applying.
      expect((await request(app).put(`/api/leases/${id}/tenant-documents/lead-pamphlet`).send({ notApplicable: true })).status).toBe(400);
      expect((await request(app).put(`/api/leases/${id}/tenant-documents/nope`).send({ givenOn: "2026-12-15" })).status).toBe(404);
      // An "Only if" one takes "Doesn't apply" with its reason; unticking clears the reason.
      const na = await request(app).put(`/api/leases/${id}/tenant-documents/bed-bug-disclosure-co`).send({ notApplicable: true, notApplicableReason: "  Nobody asked.  " });
      expect(na.body).toMatchObject({ notApplicable: true, notApplicableReason: "Nobody asked." });
      expect((await request(app).put(`/api/leases/${id}/tenant-documents/bed-bug-disclosure-co`).send({ notApplicable: false })).body.notApplicableReason).toBeNull();

      const up = await request(app).post(`/api/leases/${id}/tenant-documents/lead-pamphlet/upload-url`).send({ fileName: "lead.pdf", contentType: "application/pdf" });
      expect(up.body.key).toMatch(new RegExp(`^leases/${id}/given/lead-pamphlet/`));
      expect((await request(app).post(`/api/leases/${id}/tenant-documents/lead-pamphlet/confirm`).send({ key: "leases/other/x.pdf", fileName: "lead.pdf" })).status).toBe(400);
      expect((await request(app).post(`/api/leases/${id}/tenant-documents/lead-pamphlet/confirm`).send({ key: up.body.key, fileName: "lead.pdf" })).status).toBe(201);

      // A signed lease still takes the record.
      await prisma.lease.update({ where: { id }, data: { stage: "SIGNED" } });
      expect((await request(app).put(`/api/leases/${id}/tenant-documents/lead-pamphlet`).send({ givenOn: "2026-12-16" })).status).toBe(200);
      lease = (await request(app).get(`/api/leases/${id}`)).body;
      expect(lease.tenantDocuments.find((d) => d.id === "lead-pamphlet")).toMatchObject({ done: true, fileName: "lead.pdf" });
      expect((await request(app).get(`/api/leases/${id}/tenant-documents/lead-pamphlet/download-url`)).body.downloadUrl).toMatch(/download/);
      expect((await request(app).delete(`/api/leases/${id}/tenant-documents/lead-pamphlet/file`)).status).toBe(204);
      expect(mockR2.deleteObject).toHaveBeenCalledWith(up.body.key);
    });

    it("offers a file kept on the property, asking on an older upload whether it's still current", async () => {
      const created = await request(app).post("/api/leases").send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00" });
      const id = created.body.id;
      const docs = `/api/properties/${property.id}/documents`;
      expect((await request(app).post(`${docs}/NOPE/upload-url`).send({ fileName: "r.pdf", contentType: "application/pdf" })).status).toBe(404);
      const up = await request(app).post(`${docs}/RADON/upload-url`).send({ fileName: "radon report.pdf", contentType: "application/pdf" });
      expect(up.body.key).toMatch(new RegExp(`^properties/${property.id}/documents/RADON/`));
      expect((await request(app).post(`${docs}/RADON/confirm`).send({ key: "properties/other/x.pdf", fileName: "r.pdf" })).status).toBe(400);
      const saved = await request(app).post(`${docs}/RADON/confirm`).send({ key: up.body.key, fileName: "radon report.pdf" });
      expect(saved.status).toBe(201);
      expect(saved.body.documentKey).toBeUndefined();
      expect((await request(app).get(docs)).body.documents.map((d) => d.kind)).toEqual(["RADON"]);

      // Uploaded after this lease was made: current.
      const radon = async () => (await request(app).get(`/api/leases/${id}`)).body.tenantDocuments.find((d) => d.id === "radon-disclosure-co");
      expect((await radon()).propertyDocument).toMatchObject({ kind: "RADON", fileName: "radon report.pdf", needsCheck: false });
      // Uploaded before it: "Up to date?" until confirmed on this lease.
      await prisma.lease.update({ where: { id }, data: { createdAt: new Date("2026-01-01") } });
      await prisma.propertyDocument.updateMany({ where: { propertyId: property.id, kind: "RADON" }, data: { uploadedAt: new Date("2025-06-01") } });
      expect((await radon()).propertyDocument.needsCheck).toBe(true);
      expect((await request(app).post(`/api/leases/${id}/tenant-documents/radon-disclosure-co/confirm-property-file`)).status).toBe(200);
      expect((await radon()).propertyDocument.needsCheck).toBe(false);
      expect((await request(app).get(`/api/leases/${id}/tenant-documents/radon-disclosure-co/property-file-url`)).body.downloadUrl).toMatch(/download/);
      // Given: that version is recorded. A newer upload replaces it on the
      // property, but the lease still opens the one handed over (2026-12-05).
      await request(app).put(`/api/leases/${id}/tenant-documents/radon-disclosure-co`).send({ givenOn: "2026-01-05" });
      const first = await prisma.propertyDocument.findFirst({ where: { kind: "RADON" } });
      const upNew = await request(app).post(`${docs}/RADON/upload-url`).send({ fileName: "radon 2027.pdf", contentType: "application/pdf" });
      await request(app).post(`${docs}/RADON/confirm`).send({ key: upNew.body.key, fileName: "radon 2027.pdf" });
      const listed = (await request(app).get(docs)).body.documents;
      expect(listed).toEqual([expect.objectContaining({ fileName: "radon 2027.pdf", earlier: [expect.objectContaining({ id: first.id, fileName: "radon report.pdf" })] })]);
      expect(await radon()).toMatchObject({ propertyDocument: { fileName: "radon 2027.pdf" }, givenPropertyDocument: { fileName: "radon report.pdf", replaced: true } });
      expect((await request(app).get(`/api/leases/${id}/tenant-documents/radon-disclosure-co/property-file-url?given=1`)).body.downloadUrl).toContain(first.documentKey);
      // Deleting the newer upload puts the earlier one back; the one handed over can't be deleted.
      expect((await request(app).delete(`${docs}/RADON`)).status).toBe(204);
      expect((await request(app).get(docs)).body.documents[0].fileName).toBe("radon report.pdf");
      expect((await request(app).delete(`${docs}/RADON`)).status).toBe(409);

      // Not kept on the property: no property file.
      expect((await request(app).get(`/api/leases/${id}/tenant-documents/lead-pamphlet/property-file-url`)).status).toBe(404);

      // Replace keeps the old file; Remove deletes only the new one's.
      mockR2.deleteObject.mockClear();
      const up2 = await request(app).post(`${docs}/RADON/upload-url`).send({ fileName: "new.pdf", contentType: "application/pdf" });
      await request(app).post(`${docs}/RADON/confirm`).send({ key: up2.body.key, fileName: "new.pdf" });
      expect(mockR2.deleteObject).not.toHaveBeenCalled();
      expect((await request(app).delete(`${docs}/RADON`)).status).toBe(204);
      expect(mockR2.deleteObject).toHaveBeenCalledWith(up2.body.key);
      expect((await radon()).propertyDocument.fileName).toBe("radon report.pdf");
    });

    it("helps write Colorado's radon disclosure: asks the statute's questions, then makes the PDF (2026-12-05)", async () => {
      const created = await request(app).post("/api/leases").send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00" });
      const id = created.body.id;
      const item = (await request(app).get(`/api/leases/${id}`)).body.tenantDocuments.find((d) => d.id === "radon-disclosure-co");
      expect(item).toMatchObject({ writer: true, writtenAt: null });
      const url = `/api/leases/${id}/tenant-documents/radon-disclosure-co/written`;
      const first = (await request(app).get(url)).body;
      expect(first.left).toEqual(["tested", "mitigated", "system", "brochureAttached"]);
      expect(first.paragraphs.filter((p) => p.bold)).toHaveLength(2);
      expect((await request(app).put(url).send({ tested: "yes" })).status).toBe(400);
      expect((await request(app).post(`${url}/pdf`).send({})).status).toBe(400);
      const saved = (await request(app).put(url).send({ tested: true, mitigated: false, system: false, brochureAttached: true })).body;
      expect(saved.left).toEqual(["tests", "recordsAttached"]);
      const done = (await request(app).put(url).send({ tests: "March 2026, basement, 2.1 pCi/L", recordsAttached: false })).body;
      expect(done.left).toEqual([]);
      expect(done.warnings).toEqual([expect.stringMatching(/most current records/)]);
      expect(done.paragraphs.map((p) => p.text).join(" ")).toMatch(/March 2026, basement, 2\.1 pCi\/L/);
      const pdf = await request(app).post(`${url}/pdf`).send({});
      expect(pdf.body.downloadUrl).toMatch(/given\/radon-disclosure-co\/written\.pdf/);
      expect(mockR2.putObject).toHaveBeenCalledWith(`leases/${id}/given/radon-disclosure-co/written.pdf`, expect.any(Buffer), "application/pdf");
      expect((await request(app).get(`/api/leases/${id}`)).body.tenantDocuments.find((d) => d.id === "radon-disclosure-co").writtenAt).not.toBeNull();
      expect((await request(app).get(`/api/leases/${id}/tenant-documents/lead-pamphlet/written`)).status).toBe(404);
    });

    it("prints a clause the law keeps out of the lease as its own document from its Give the tenant item (phase 3, 2026-12-07)", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "ME" } });
      const created = await request(app).post("/api/leases").send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00" });
      const id = created.body.id;
      const url = `/api/leases/${id}/tenant-documents/heat-agreement-me/written`;
      // Without the clause on the lease, there's no item.
      expect((await request(app).get(`/api/leases/${id}`)).body.tenantDocuments.map((d) => d.id)).not.toContain("heat-agreement-me");
      expect((await request(app).post(`/api/leases/${id}/clauses`).send({ templateId: "heat-agreement-me" })).status).toBe(201);
      const lease = (await request(app).get(`/api/leases/${id}`)).body;
      expect(lease.leaseClauses.find((c) => c.sourceTemplateId === "heat-agreement-me")).toMatchObject({ printsAs: "SEPARATE", printsFrom: "heat-agreement-me" });
      expect(lease.tenantDocuments.find((d) => d.id === "heat-agreement-me")).toMatchObject({ writer: true });
      const view = (await request(app).get(url)).body;
      expect(view).toMatchObject({ left: [], blocked: null, fromClause: expect.any(String) });
      expect(view.paragraphs[0].text).toMatch(/^AGREEMENT ABOUT HEAT/);
      expect(view.paragraphs.map((p) => p.text).join(" ")).toContain("Maple St");
      const pdf = await request(app).post(`${url}/pdf`).send({});
      expect(pdf.body.error).toBeUndefined();
      expect(pdf.body.downloadUrl).toMatch(/given\/heat-agreement-me\/written\.pdf/);
    });

    it("writes California's separate parking agreement and keeps the parking fee out of the lease (Civ. Code § 1947.1, 2026-12-07)", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "CA" } });
      const created = await request(app).post("/api/leases").send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00" });
      const id = created.body.id;
      await prisma.lease.update({ where: { id }, data: { facts: { parkingAssigned: 1, parkingSpaceNumbers: "P-12", parkingCharged: true, parkingFeePerSpace: 75 } } });
      const ids = async () => (await request(app).get(`/api/leases/${id}`)).body.tenantDocuments.map((d) => d.id);
      expect(await ids()).not.toContain("parking-agreement-ca");
      expect((await request(app).post(`/api/leases/${id}/clauses`).send({ templateId: "unbundled-parking-ca" })).status).toBe(201);
      expect(await ids()).toContain("parking-agreement-ca");
      const url = `/api/leases/${id}/tenant-documents/parking-agreement-ca/written`;
      const view = (await request(app).get(url)).body;
      const text = view.paragraphs.map((p) => p.text).join(" ");
      expect(view.left).toEqual([]);
      expect(text).toContain("1 space (P-12)");
      expect(text).toContain("$75.00 a month");
      expect(text).toMatch(/will not be the basis of any unlawful detainer/);
      expect(view.warnings).toEqual([]);
      expect((await request(app).post(`/api/leases/${id}/clauses`).send({ templateId: "assigned-parking-space" })).status).toBe(201);
      expect((await request(app).get(url)).body.warnings).toEqual([expect.stringMatching(/can't be in the lease/)]);
    });

    it("leaves the lead pamphlet off a lease without the lead disclosure", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { yearBuilt: 1995 } });
      const created = await request(app).post("/api/leases").send({ propertyId: property.id, startDate: "2027-01-01", monthlyRent: "1500.00" });
      const lease = (await request(app).get(`/api/leases/${created.body.id}`)).body;
      expect(lease.tenantDocuments.map((d) => d.id)).not.toContain("lead-pamphlet");
    });
  });

  describe("the Move-out card (Taylor, 2026-12-01)", () => {
    let lease;
    beforeEach(async () => {
      lease = await prisma.lease.create({
        data: { propertyId: property.id, userId: property.userId, startDate: new Date("2020-01-01"), endDate: new Date("2020-06-30"), monthlyRent: "1500.00", stage: "SIGNED" },
      });
      await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: tenant.id, role: "PRIMARY" } });
    });

    it("saves on a signed lease, since it's a record beside the lease, and works out the rent charged through date", async () => {
      const res = await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "TENANT_LEFT", movedOutOn: "2020-03-15", keysReturned: false, belongingsLeft: false });
      expect(res.status).toBe(200);
      expect(res.body.moveOut).toMatchObject({ reason: "TENANT_LEFT", asksRentAfterLeaving: true, rentThrough: "2020-03-15", defaultBasis: "UNDECIDED" });
      expect(res.body.moveOut.left).toEqual(["rentOwedAfterMoveOut", `forwardingAddress:${tenant.id}`]);
      expect(res.body.status).toBe("ACTIVE");
      expect(res.body.moveOutEducation.some((r) => r.topicKey === "abandoned-property")).toBe(true);
      expect(res.body.moveOutEducation.some((r) => r.topicKey === "abandonment-and-mitigation")).toBe(true);
    });

    it("changes the lease's status only when asked (after the landlord confirms)", async () => {
      const res = await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "TERM_ENDED", movedOutOn: "2020-06-30", setStatus: true });
      expect(res.body.status).toBe("EXPIRED");
      const bad = await request(app).put(`/api/leases/${(await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2020-01-01"), monthlyRent: "1" } })).id}/move-out`).send({ setStatus: true });
      expect(bad.status).toBe(400);
    });

    it("refuses a bad reason, a bad date and rent after the lease's end for a tenant who left early", async () => {
      expect((await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "GONE" })).status).toBe(400);
      expect((await request(app).put(`/api/leases/${lease.id}/move-out`).send({ movedOutOn: "soon" })).status).toBe(400);
      const res = await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "TENANT_LEFT", rentChargedThrough: "2020-08-01" });
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/stayed past it/);
      const ec = await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "EARLY_CLAUSE" });
      expect(ec.status).toBe(200); // no clauses on record: offered, with a note
    });

    it("Rent Tracker bills through the date: new tenants found partway", async () => {
      await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "TENANT_LEFT", movedOutOn: "2020-03-15", rentOwedAfterMoveOut: true, rentChargedThrough: "2020-04-14" });
      const rows = (await request(app).get(`/api/leases/${lease.id}/rent-tracker`)).body;
      expect(rows.map((r) => r.period.slice(0, 7))).toEqual(["2020-01", "2020-02", "2020-03", "2020-04"]);
      expect(rows[3].expectedRent).toBe(700);
    });

    it("keeps each tenant's forwarding address on the tenant, and removes a move-out started by mistake", async () => {
      const t = await request(app).put(`/api/tenants/${tenant.id}`).send({ forwardingAddress: "12 Palm Ave, Tampa FL 33601", currentState: "fl", depositReturnMethod: "CHECK_MAIL" });
      expect(t.status).toBe(200);
      expect(t.body).toMatchObject({ currentState: "FL", depositReturnMethod: "CHECK_MAIL" });
      expect((await request(app).put(`/api/tenants/${tenant.id}`).send({ currentState: "ZZ" })).status).toBe(400);
      expect((await request(app).put(`/api/tenants/${tenant.id}`).send({ depositReturnMethod: "PIGEON" })).status).toBe(400);
      await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "TERM_ENDED" });
      const res = await request(app).delete(`/api/leases/${lease.id}/move-out`);
      expect(res.body.moveOut).toBeNull();
    });
    it("keeps the paper behind the reason (the agreement or the notice) as a private file", async () => {
      expect((await request(app).post(`/api/leases/${lease.id}/move-out/upload-url`).send({ fileName: "a.pdf", contentType: "application/pdf" })).status).toBe(404);
      await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "EARLY_AGREEMENT" });
      const up = await request(app).post(`/api/leases/${lease.id}/move-out/upload-url`).send({ fileName: "agreement.pdf", contentType: "application/pdf" });
      expect(up.body.key).toMatch(new RegExp(`^leases/${lease.id}/move-out/`));
      expect((await request(app).post(`/api/leases/${lease.id}/move-out/confirm`).send({ key: "leases/other/x.pdf", fileName: "x.pdf" })).status).toBe(400);
      const done = await request(app).post(`/api/leases/${lease.id}/move-out/confirm`).send({ key: up.body.key, fileName: "agreement.pdf" });
      expect(done.body.moveOut).toMatchObject({ fileName: "agreement.pdf" });
      expect((await request(app).get(`/api/leases/${lease.id}/move-out/download-url`)).body.downloadUrl).toContain(up.body.key);
      await request(app).delete(`/api/leases/${lease.id}/move-out`);
      expect(mockR2.deleteObject).toHaveBeenCalledWith(up.body.key);
    });
  });

  describe("the deposit return (Taylor, 2026-12-04)", () => {
    let lease;
    beforeEach(async () => {
      lease = await prisma.lease.create({
        data: { propertyId: property.id, userId: property.userId, startDate: new Date("2020-01-01"), endDate: new Date("2020-06-30"), monthlyRent: "1500.00", stage: "SIGNED" },
      });
      await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: tenant.id, role: "PRIMARY" } });
      await prisma.deposit.create({ data: { userId: property.userId, entityId: property.entityId, propertyId: property.id, leaseId: lease.id, type: "SECURITY", amountHeld: 1000, dateReceived: new Date("2020-01-01") } });
      for (const m of ["01", "02", "03", "04", "05", "06"])
        await prisma.income.create({ data: { userId: property.userId, entityId: property.entityId, propertyId: property.id, leaseId: lease.id, category: "RENT", amount: 1500, date: new Date(`2020-${m}-01`), appliesToPeriod: new Date(`2020-${m}-01`) } });
      await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "TERM_ENDED", movedOutOn: "2020-06-30" });
    });

    it("shows the place's deadline and rules, and records each delivery with its files, after closing too", async () => {
      let res = await request(app).get(`/api/leases/${lease.id}/settlement`);
      expect(res.body.depositReturn.deadline.dueOn).toBe("2020-07-30");
      expect(res.body.depositReturn.status.tone).toBe("late");
      expect(res.body.depositReturn.guide.statement[0]).toMatch(/exact reasons/);
      expect(res.body.depositReturn.tenants[0].name).toBe("Jamie Rivera");

      res = await request(app).post(`/api/leases/${lease.id}/settlement/deliveries`).send({ tenantId: tenant.id, recipientName: "Jamie Rivera", method: "MAIL", mailService: "CERTIFIED_RETURN_RECEIPT", address: "9 Elm St, Tampa, FL", sentOn: "2020-07-20", trackingNumber: "9400" });
      expect(res.status).toBe(201);
      const d = res.body.depositReturn.deliveries[0];
      expect(d).toMatchObject({ what: "STATEMENT", sentOn: "2020-07-20", trackingNumber: "9400", warnings: [] });
      expect(res.body.depositReturn.status).toMatchObject({ tone: "ok", text: "Statement sent 2020-07-20" });

      const up = await request(app).post(`/api/leases/${lease.id}/settlement/deliveries/${d.id}/files/upload-url`).send({ fileName: "green card.jpg", contentType: "image/jpeg" });
      expect(up.status).toBe(200);
      expect((await request(app).post(`/api/leases/${lease.id}/settlement/deliveries/${d.id}/files/confirm`).send({ key: "leases/other/x.jpg", fileName: "g.jpg", kind: "RETURN_RECEIPT" })).status).toBe(400);
      res = await request(app).post(`/api/leases/${lease.id}/settlement/deliveries/${d.id}/files/confirm`).send({ key: up.body.key, fileName: "green card.jpg", kind: "RETURN_RECEIPT" });
      expect(res.body.depositReturn.deliveries[0].files[0]).toMatchObject({ kind: "RETURN_RECEIPT", fileName: "green card.jpg" });

      await request(app).put(`/api/leases/${lease.id}/settlement`).send({ refundPaidOn: "2020-07-20", refundMethod: "CHECK_MAIL" });
      expect((await request(app).post(`/api/leases/${lease.id}/settlement/close`).send({ closedAs: "SETTLED" })).status).toBe(200);
      res = await request(app).put(`/api/leases/${lease.id}/settlement/deliveries/${d.id}`).send({ cameBackOn: "2020-08-02", notes: "Returned unclaimed" });
      expect(res.status).toBe(200);
      expect(res.body.depositReturn.deliveries[0]).toMatchObject({ cameBackOn: "2020-08-02" });
    });

    it("warns, never refuses, when a delivery doesn't meet the place's method", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "FL" } });
      const res = await request(app).post(`/api/leases/${lease.id}/settlement/deliveries`).send({ recipientName: "Jamie Rivera", method: "MAIL", mailService: "FIRST_CLASS", what: "NOTICE" });
      expect(res.status).toBe(201);
      expect(res.body.depositReturn.deliveries[0].warnings[0]).toMatch(/certified mail/);
      expect((await request(app).post(`/api/leases/${lease.id}/settlement/deliveries`).send({ recipientName: "J", method: "PIGEON" })).status).toBe(400);
    });

    it("links a charge to its repair (the maintenance request's files and its expenses' receipts), and makes the statement and the hand-delivery receipt", async () => {
      await prisma.property.update({ where: { id: property.id }, data: { state: "CA" } });
      const repair = await prisma.maintenanceRequest.create({ data: { userId: property.userId, entityId: property.entityId, propertyId: property.id, title: "Carpet repair, bedroom", reportedDate: new Date("2020-07-02"), status: "CLOSED", actualCost: 250 } });
      const expense = await prisma.expense.create({ data: { userId: property.userId, entityId: property.entityId, propertyId: property.id, category: "REPAIRS", amount: 250, date: new Date("2020-07-05"), payee: "Ace Carpet", maintenanceRequestId: repair.id } });
      await prisma.expenseDocument.create({ data: { expenseId: expense.id, fileName: "invoice.pdf", documentKey: "expenses/x/invoice.pdf" } });
      const options = await request(app).get(`/api/leases/${lease.id}/settlement/link-options`);
      expect(options.body.maintenanceRequests.find((m) => m.id === repair.id)).toMatchObject({ cost: 250, costIsEstimate: false, files: 1 });

      let res = await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send({ description: "Carpet repair", amount: 250, maintenanceRequestId: repair.id });
      expect(res.body.figures.charges[0].repair).toMatchObject({ title: "Carpet repair, bedroom", receipts: [{ fileName: "invoice.pdf", payee: "Ace Carpet" }] });
      res = await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send({ description: "Cleaning", amount: 100 });
      expect(res.body.depositReturn.missingReceipts).toEqual(["Cleaning"]);
      expect((await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send({ description: "X", amount: 1, maintenanceRequestId: "nope" })).status).toBeGreaterThanOrEqual(400);

      mockR2.putObject.mockClear();
      res = await request(app).post(`/api/leases/${lease.id}/settlement/statement-pdf`).send({});
      expect(res.status).toBe(200);
      const [, bytes, type] = mockR2.putObject.mock.calls[0];
      expect(type).toBe("application/pdf");
      expect(bytes.subarray(0, 4).toString()).toBe("%PDF");
      expect((await request(app).get(`/api/leases/${lease.id}/settlement`)).body.depositReturn.statementPdfAt).toBeTruthy();
      expect((await request(app).post(`/api/leases/${lease.id}/settlement/statement-pdf`).send({ kind: "FL_NOTICE" })).status).toBe(400);

      res = await request(app).post(`/api/leases/${lease.id}/settlement/deliveries`).send({ recipientName: "Jamie Rivera", method: "HAND", handedTo: "Jamie Rivera", sentOn: "2020-07-10" });
      const handed = res.body.depositReturn.deliveries[0];
      res = await request(app).post(`/api/leases/${lease.id}/settlement/deliveries/${handed.id}/receipt-pdf`).send({});
      expect(res.status).toBe(200);
      expect(res.body.downloadUrl).toMatch(/receipt-/);
    });

    it("charges a repair from its maintenance request (Taylor, 2026-12-04)", async () => {
      const repair = await prisma.maintenanceRequest.create({ data: { userId: property.userId, entityId: property.entityId, propertyId: property.id, title: "Broken blinds", reportedDate: new Date("2020-07-03"), estimatedCost: 80 } });
      const open = await request(app).get(`/api/maintenance-requests/${repair.id}/open-settlements`);
      expect(open.body.map((o) => o.leaseId)).toContain(lease.id);
      let res = await request(app).post(`/api/maintenance-requests/${repair.id}/settlement-charge`).send({ leaseId: lease.id });
      expect(res.status).toBe(201);
      expect(res.body.settlementCharges).toHaveLength(1);
      expect((await request(app).post(`/api/maintenance-requests/${repair.id}/settlement-charge`).send({ leaseId: lease.id })).status).toBe(409);
      const charge = await prisma.settlementCharge.findFirst({ where: { maintenanceRequestId: repair.id } });
      expect(Number(charge.amount)).toBe(80);
      // An expense can belong to the request, but only on its property.
      res = await request(app).post("/api/expenses").send({ propertyId: property.id, category: "REPAIRS", amount: 40, date: "2020-07-04", maintenanceRequestId: repair.id });
      expect(res.status).toBe(201);
      expect((await request(app).post("/api/expenses").send({ propertyId: property.id, category: "REPAIRS", amount: 40, date: "2020-07-04", maintenanceRequestId: "nope" })).status).toBe(400);
      expect((await request(app).get(`/api/maintenance-requests/${repair.id}`)).body.expenses).toHaveLength(1);
      // The request's own files.
      res = await request(app).post(`/api/maintenance-requests/${repair.id}/documents/upload-url`).send({ fileName: "quote.pdf", contentType: "application/pdf" });
      expect(res.body.key).toMatch(new RegExp(`^maintenance-requests/${repair.id}/`));
      expect((await request(app).post(`/api/maintenance-requests/${repair.id}/documents/confirm`).send({ key: res.body.key, fileName: "quote.pdf" })).status).toBe(201);
      expect((await request(app).post(`/api/maintenance-requests/${repair.id}/documents/confirm`).send({ key: "other/x.pdf", fileName: "x.pdf" })).status).toBe(400);
      expect((await request(app).get(`/api/maintenance-requests/${repair.id}`)).body.documents).toHaveLength(1);
    });

    it("lists the open settlement's status for the Dashboard", async () => {
      const res = await request(app).get("/api/rent-status/settlements-open");
      const row = res.body.find((x) => x.leaseId === lease.id);
      expect(row.depositReturn).toMatchObject({ tone: "late", dueOn: "2020-07-30" });
      expect(row.tenants).toEqual(["Jamie Rivera"]);
    });
  });

  describe("the move-out settlement (Taylor, 2026-12-01)", () => {
    let lease;
    const paid = (period, amount = 1500) =>
      prisma.income.create({ data: { userId: property.userId, entityId: property.entityId, propertyId: property.id, leaseId: lease.id, category: "RENT", amount, date: new Date(period), appliesToPeriod: new Date(period) } });
    beforeEach(async () => {
      lease = await prisma.lease.create({
        data: { propertyId: property.id, userId: property.userId, startDate: new Date("2020-01-01"), endDate: new Date("2020-06-30"), monthlyRent: "1500.00", stage: "SIGNED" },
      });
      await prisma.deposit.create({ data: { userId: property.userId, entityId: property.entityId, propertyId: property.id, leaseId: lease.id, type: "SECURITY", amountHeld: 1000, dateReceived: new Date("2020-01-01") } });
    });

    it("needs the move-out first", async () => {
      expect((await request(app).get(`/api/leases/${lease.id}/settlement`)).status).toBe(400);
    });

    it("offers the law's interest where a formula sets it, and takes the figures it needs (2026-12-05)", async () => {
      const state = property.state;
      try {
        await prisma.property.update({ where: { id: property.id }, data: { state: "MN" } });
        await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "TERM_ENDED", movedOutOn: "2020-06-30" });
        let res = await request(app).put(`/api/leases/${lease.id}/settlement`).send({ refundPaidOn: "2020-07-20" });
        // Minn. Stat. § 504B.178 subd. 2: 1% simple from 2020-02-01 through 2020-07-31.
        expect(res.body.interestEstimate).toMatchObject({ state: "MN", amount: 4.96 });
        res = await request(app).put(`/api/leases/${lease.id}/settlement`).send({ interestInputs: { alreadyPaid: 2 } });
        expect(res.body.interestEstimate.amount).toBe(2.96);
        expect((await request(app).put(`/api/leases/${lease.id}/settlement`).send({ interestInputs: { lateMonths: ["2020-13"] } })).status).toBe(400);
        await prisma.property.update({ where: { id: property.id }, data: { state: "IL" } });
        res = await request(app).get(`/api/leases/${lease.id}/settlement`);
        expect(res.body.interestEstimate.needs).toEqual(["rate"]);
      } finally {
        await prisma.property.update({ where: { id: property.id }, data: { state } });
      }
    });

    it("charges less the deposit give a refund; closing freezes it for good and records the deposit, and only additions follow", async () => {
      for (const m of ["01", "02", "03", "04", "05", "06"]) await paid(`2020-${m}-01`);
      await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "TERM_ENDED", movedOutOn: "2020-06-30" });
      let res = await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send({ description: "Carpet cleaning", amount: 300 });
      expect(res.status).toBe(201);
      expect(res.body.figures).toMatchObject({ rentOwed: 0, lateFeesOwed: 0, chargesTotal: 300, depositsHeld: 1000, refundDue: 700, balanceOwed: 0 });
      res = await request(app).put(`/api/leases/${lease.id}/settlement`).send({ depositInterest: 12.5 });
      expect(res.body.figures.refundDue).toBe(712.5);

      res = await request(app).post(`/api/leases/${lease.id}/settlement/close`).send({ closedAs: "SETTLED" });
      expect(res.status).toBe(400);
      expect(res.body.error).toMatch(/Record when it was paid/);
      expect((await request(app).post(`/api/leases/${lease.id}/settlement/close`).send({ closedAs: "WRITTEN_OFF" })).body.error).toMatch(/Nothing is owed/);

      await request(app).put(`/api/leases/${lease.id}/settlement`).send({ refundPaidOn: "2020-07-20", refundMethod: "CHECK_MAIL", statementSentOn: "2020-07-20", statementMethod: "MAIL" });
      res = await request(app).post(`/api/leases/${lease.id}/settlement/close`).send({ closedAs: "SETTLED" });
      expect(res.status).toBe(200);
      expect(res.body).toMatchObject({ closedAs: "SETTLED", closedAsLabel: "Settled" });
      const deposit = await prisma.deposit.findFirst({ where: { leaseId: lease.id } });
      expect(deposit).toMatchObject({ status: "PARTIALLY_RETURNED" });
      expect(Number(deposit.returnedAmount)).toBe(700);

      // Frozen: no edits anywhere it reaches, no reopening.
      expect((await request(app).put(`/api/leases/${lease.id}/settlement`).send({ notes: "x" })).status).toBe(409);
      expect((await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send({ description: "More", amount: 5 })).status).toBe(409);
      expect((await request(app).post(`/api/leases/${lease.id}/settlement/close`).send({ closedAs: "SETTLED" })).status).toBe(400);
      expect((await request(app).put(`/api/leases/${lease.id}/move-out`).send({ notes: "x" })).status).toBe(409);
      expect((await request(app).delete(`/api/leases/${lease.id}/move-out`)).status).toBe(409);
      expect((await request(app).put(`/api/deposits/${deposit.id}`).send({ storageMethod: "x" })).status).toBe(409);
      const rent = await prisma.income.findFirst({ where: { leaseId: lease.id } });
      expect((await request(app).put(`/api/income/${rent.id}`).send({ amount: 1 })).status).toBe(409);
      expect((await request(app).post(`/api/income/${rent.id}/void`).send({ reason: "x" })).status).toBe(409);
      expect((await request(app).post(`/api/leases/${lease.id}/late-fee-waivers`).send({ period: "2020-02-01" })).status).toBe(409);

      // Additions still go in, beside the saved figures.
      res = await request(app).post(`/api/leases/${lease.id}/settlement/payments`).send({ date: "2020-08-01", amount: -50, notes: "Bank fee on the refund check" });
      expect(res.status).toBe(201);
      expect(res.body.figures.refundDue).toBe(712.5);
      expect(res.body.sinceClosing.total).toBe(-50);
    });

    it("a balance owed can't close as settled; written off keeps the whole deposit; the Dashboard lists it while open", async () => {
      for (const m of ["01", "02", "03", "04", "05"]) await paid(`2020-${m}-01`);
      await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "TERM_ENDED", movedOutOn: "2020-06-30" });
      let res = await request(app).get(`/api/leases/${lease.id}/settlement`);
      expect(res.body.figures).toMatchObject({ rentOwed: 1500, balanceOwed: 500, refundDue: 0 });
      expect((await request(app).get("/api/rent-status/settlements-open")).body.map((x) => x.leaseId)).toContain(lease.id);
      expect((await request(app).post(`/api/leases/${lease.id}/settlement/payments`).send({ date: "2020-08-01", amount: -5 })).status).toBe(400);
      expect((await request(app).post(`/api/leases/${lease.id}/settlement/close`).send({ closedAs: "SETTLED" })).body.error).toMatch(/still owes \$500.00/);
      res = await request(app).post(`/api/leases/${lease.id}/settlement/close`).send({ closedAs: "WRITTEN_OFF" });
      expect(res.status).toBe(200);
      expect(await prisma.deposit.findFirst({ where: { leaseId: lease.id } })).toMatchObject({ status: "FORFEITED" });
      expect((await request(app).get("/api/rent-status/settlements-open")).body.map((x) => x.leaseId)).not.toContain(lease.id);
    });

    it("takes rent paid toward the settlement through Rent Tracker's split; a new lease on the property asks about the earlier rent", async () => {
      await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "TENANT_LEFT", movedOutOn: "2020-03-15", rentOwedAfterMoveOut: true });
      await request(app).post(`/api/leases/${lease.id}/rent-payments`).send({ paidBy: "CASH", date: "2020-08-01", amount: 1500 });
      expect((await request(app).get(`/api/leases/${lease.id}/settlement`)).body.figures.rentOwed).toBe(7500);
      const next = await prisma.lease.create({ data: { propertyId: property.id, userId: property.userId, startDate: new Date("2020-04-15"), monthlyRent: "1600.00" } });
      const page = await request(app).get(`/api/leases/${next.id}`);
      expect(page.body.rentOverlaps).toEqual([expect.objectContaining({ leaseId: lease.id, stopOn: "2020-04-14", hasMoveOut: true })]);
      await request(app).put(`/api/leases/${lease.id}/move-out`).send({ rentChargedThrough: "2020-04-14", rentChargedThroughNote: "New lease starts" });
      expect((await request(app).get(`/api/leases/${next.id}`)).body.rentOverlaps).toEqual([]);
    });

    it("a voided payment no longer counts as paid in Rent Tracker", async () => {
      const inc = await paid("2020-01-01");
      await request(app).post(`/api/income/${inc.id}/void`).send({ reason: "The check bounced" });
      const rows = (await request(app).get(`/api/leases/${lease.id}/rent-tracker`)).body;
      expect(rows[0].collectedRent).toBe(0);
    });
  });
});
