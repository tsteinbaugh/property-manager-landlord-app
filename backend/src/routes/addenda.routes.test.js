const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { petFeeProblem, feePetProblem, leaseFeeProblems } = require("../lib/petFees");
const { feeUpfrontProblem } = require("../lib/upfrontFees");
const { normalizeTerms, questionsLeft, firstDueOnOrAfter, petRentProblem, renderAddendum, terminationMoveOut } = require("../lib/addenda");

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
  await prisma.leaseSettlement.deleteMany();
  await prisma.deposit.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.pet.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("addenda logic", () => {
  it("normalizes answers and refuses bad ones", () => {
    expect(normalizeTerms("PET", { petRentCharged: true, petRentAmount: "30", effectiveDate: "2026-10-15T00:00:00Z" }).terms).toMatchObject({ petRentCharged: true, petRentAmount: 30, effectiveDate: "2026-10-15" });
    expect(normalizeTerms("PET", { petRentAmount: "-1" }).error).toMatch(/more than \$0/);
    expect(normalizeTerms("PET", { petRentCharged: "yes" }).error).toMatch(/true, false or blank/);
    expect(normalizeTerms("NOPE", {}).error).toMatch(/kind must be/);
  });

  it("counts what's left: blank Yes/Nos, a Yes without its amount, the payment date for a fee or deposit", () => {
    expect(questionsLeft("PET", { petIds: [] })).toEqual(["petIds", "effectiveDate", "petRentCharged", "petFeeCharged", "petDepositCharged"]);
    expect(questionsLeft("PET", { petIds: ["p"], effectiveDate: "2026-10-15", petRentCharged: false, petFeeCharged: false, petDepositCharged: true })).toEqual(["petDepositAmount", "paymentDueDate"]);
    expect(questionsLeft("TERMINATION", { endDate: "2027-01-31", feeCharged: true, feeAmount: 500 })).toEqual(["feeDueDate"]);
    expect(questionsLeft("CUSTOM", { effectiveDate: "2026-12-01", body: "Text" })).toEqual([]);
  });

  it("starts pet rent with the first rent due on or after the addendum's date", () => {
    expect(firstDueOnOrAfter("2026-10-15", 1).toISOString().slice(0, 10)).toBe("2026-11-01");
    expect(firstDueOnOrAfter("2026-10-01", 1).toISOString().slice(0, 10)).toBe("2026-10-01");
    expect(firstDueOnOrAfter("2026-10-15", 20).toISOString().slice(0, 10)).toBe("2026-10-20");
  });

  it("limits Colorado pet rent to $35 or 1.5% of the rent, whichever is greater (C.R.S. 38-12-106(2))", () => {
    const lease = { monthlyRent: 1800, facts: {} };
    expect(petRentProblem({ state: "CO", lease, totalPetRent: 35 })).toBeNull();
    expect(petRentProblem({ state: "CO", lease, totalPetRent: 36 })).toMatch(/more than \$35\.00/);
    expect(petRentProblem({ state: "CO", lease: { monthlyRent: 3000, facts: {} }, totalPetRent: 45 })).toBeNull();
    expect(petRentProblem({ state: "WY", lease, totalPetRent: 500 })).toBeNull();
  });

  it("checks a nonrefundable pet fee by place: refused where the statute bars it, at the start or any time", () => {
    expect(petFeeProblem({ state: "OR", atStart: false }).refuse).toMatch(/ORS 90\.302/);
    expect(petFeeProblem({ state: "CA", atStart: false }).refuse).toMatch(/1950\.5/);
    expect(petFeeProblem({ state: "NY", atStart: true }).refuse).toMatch(/238-a/);
    expect(petFeeProblem({ state: "NY", atStart: false })).toBeNull();
    expect(petFeeProblem({ state: "CO", atStart: true }).warn).toMatch(/refundable/);
    expect(petFeeProblem({ state: "TX", atStart: true })).toBeNull();
    const fee = { name: "Pet fee", frequency: "ONE_TIME", refundable: false, due: "SIGNING" };
    expect(feePetProblem(fee, "MA").refuse).toMatch(/15B/);
    expect(feePetProblem({ ...fee, refundable: true }, "MA")).toBeNull();
    expect(feePetProblem({ ...fee, name: "Cleaning fee" }, "MA")).toBeNull();
    expect(feePetProblem(fee, "AZ").warn).toMatch(/purpose/);
    expect(feePetProblem({ ...fee, purpose: "Extra cleaning after a pet" }, "AZ")).toBeNull();
    expect(leaseFeeProblems({ facts: { nonrefundablePetFee: 200 } }, "HI", []).refuse[0]).toMatch(/521-44/);
    expect(leaseFeeProblems({ facts: { nonrefundablePetFee: 200 } }, "NC", [])).toEqual({ refuse: [], warn: [] });
  });

  it("refuses any nonrefundable fee due at the start where the statute allows none, with its listed exceptions", () => {
    const fee = { name: "Admin fee", frequency: "ONE_TIME", refundable: false, due: "SIGNING" };
    expect(feeUpfrontProblem(fee, "NY").refuse).toMatch(/238-a/);
    expect(feeUpfrontProblem(fee, "ME").refuse).toMatch(/6022-A/);
    expect(feeUpfrontProblem(fee, "GU").refuse).toMatch(/48201/);
    expect(feeUpfrontProblem({ ...fee, due: "MOVE_IN" }, "HI").refuse).toMatch(/521-44/);
    expect(feeUpfrontProblem({ ...fee, refundable: null }, "CT").warn).toMatch(/refundable/);
    expect(feeUpfrontProblem({ ...fee, refundable: true }, "NY")).toBeNull();
    expect(feeUpfrontProblem({ ...fee, due: "WITH_RENT" }, "NY")).toBeNull();
    expect(feeUpfrontProblem({ ...fee, frequency: "MONTHLY" }, "ME")).toBeNull();
    expect(feeUpfrontProblem(fee, "TX")).toBeNull();
    expect(feeUpfrontProblem({ ...fee, name: "Credit check fee" }, "NY")).toBeNull();
    expect(feeUpfrontProblem({ ...fee, name: "Tenant screening fee" }, "CT")).toBeNull();
    expect(feeUpfrontProblem({ ...fee, name: "Lock and key" }, "MA")).toBeNull();
    expect(feeUpfrontProblem({ ...fee, name: "Lock and key" }, "HI").refuse).toBeTruthy();
    expect(feeUpfrontProblem({ ...fee, name: "Move-out fee", due: "OTHER" }, "CT").refuse).toMatch(/move-in or move-out/);
    expect(leaseFeeProblems({ facts: {} }, "NY", [{ ...fee, name: "Pet fee" }]).refuse).toHaveLength(1);
    // Illinois, 765 ILCS 705/35 (2026-12-05): from 2027, required fees go on page 1; owner-occupied 6 units or fewer are out.
    const il = (lease) => leaseFeeProblems(lease, "IL", [{ name: "Admin fee", required: true, frequency: "ONE_TIME" }]).warn;
    expect(il({ startDate: "2027-03-01", facts: {} })[0]).toMatch(/first page.*705\/35/);
    expect(il({ startDate: "2026-03-01", signedAt: "2026-02-01", facts: {} })).toEqual([]);
    expect(il({ startDate: "2027-03-01", facts: {}, property: { facts: { ownerLivesInBuilding: true, unitsInBuilding: 4 } } })).toEqual([]);
  });

  it("writes the termination agreement onto the Move-out card, unless it has another reason", () => {
    const a = { id: "a1", kind: "TERMINATION", terms: { endDate: "2027-01-31" } };
    expect(terminationMoveOut(a, null, new Date("2026-12-04T15:00:00Z"))).toMatchObject({ reason: "EARLY_AGREEMENT", addendumId: "a1" });
    expect(terminationMoveOut(a, { reason: "EVICTION" }, new Date())).toBeNull();
  });

  it("states every charge, or that there is none, as the Pets clause promises", () => {
    const lease = { startDate: new Date("2026-09-01"), rentDueDay: 1, property: { address1: "123 Main St", city: "Frederick", state: "CO", zip: "80530" }, leaseTenants: [{ role: "PRIMARY", tenant: { firstName: "Jamie", lastName: "Rivera", pets: [{ id: "p1", type: "dog", name: "Max", breed: "Labrador" }] } }] };
    const text = renderAddendum({ addendum: { number: 1, kind: "PET", terms: { petIds: ["p1"], effectiveDate: "2026-10-15", petRentCharged: true, petRentAmount: 30, petFeeCharged: false, petDepositCharged: false } }, lease, entity: { legalName: "Steinbaugh Estates LLC" } });
    expect(text.title).toBe("Addendum 1: Pet Addendum");
    expect(text.paragraphs[0]).toContain("Max, a dog (Labrador), belonging to Jamie Rivera");
    expect(text.paragraphs[1]).toContain("Starting with the rent due on November 1, 2026");
    expect(text.paragraphs[2]).toBe("No pet fee is charged.");
    expect(text.paragraphs[3]).toBe("No additional pet deposit is charged.");
  });
});

describe("addenda routes", () => {
  let user, property, tenant, pet, lease;
  const base = () => `/api/leases/${lease.id}/addenda`;

  afterAll(resetDatabase);

  beforeEach(async () => {
    mockGetAuth.mockReturnValue({ userId: "clerk_test_user_1" });
    await resetDatabase();
    user = await prisma.user.create({ data: { clerkId: "clerk_test_user_1", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: user.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { entityId: entity.id, userId: user.id, address1: "123 Main St", city: "Frederick", state: "CO", zip: "80530" } });
    tenant = await prisma.tenant.create({ data: { userId: user.id, propertyId: property.id, firstName: "Jamie", lastName: "Rivera", applicationStatus: "APPROVED" } });
    pet = await prisma.pet.create({ data: { tenantId: tenant.id, type: "dog", name: "Max" } });
    lease = await prisma.lease.create({ data: { propertyId: property.id, userId: user.id, startDate: new Date("2026-09-01"), endDate: new Date("2027-08-31"), leaseType: "FIXED", monthlyRent: "1800.00", stage: "SIGNED", signedAt: new Date("2026-08-20") } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: tenant.id, role: "PRIMARY" } });
  });

  async function signed(kind, terms) {
    const created = await request(app).post(base()).send({ kind });
    const id = created.body.addenda.at(-1).id;
    expect((await request(app).put(`${base()}/${id}`).send(terms)).status).toBe(200);
    expect((await request(app).post(`${base()}/${id}/lock`).send({})).status).toBe(200);
    expect((await request(app).post(`${base()}/${id}/signed/confirm`).send({ key: `leases/${lease.id}/addenda/${id}/signed/x.pdf`, fileName: "signed.pdf" })).status).toBe(201);
    const res = await request(app).post(`${base()}/${id}/mark-signed`).send({});
    expect(res.status).toBe(200);
    return { id, res };
  }
  const petTerms = (o = {}) => ({ petIds: [pet.id], effectiveDate: "2026-10-15", petRentCharged: true, petRentAmount: 30, petFeeCharged: false, petDepositCharged: false, ...o });

  it("only adds an addendum to a signed lease", async () => {
    await prisma.lease.update({ where: { id: lease.id }, data: { stage: "DRAFT" } });
    const res = await request(app).post(base()).send({ kind: "PET" });
    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/change the lease itself/);
  });

  it("numbers addenda, counts what's left and lists the lease's pets", async () => {
    await request(app).post(base()).send({ kind: "PET" });
    const res = await request(app).post(base()).send({ kind: "CUSTOM" });
    expect(res.status).toBe(201);
    expect(res.body.addenda.map((a) => a.number)).toEqual([1, 2]);
    expect(res.body.addenda[0].left).toContain("petIds");
    expect(res.body.pets).toEqual([expect.objectContaining({ id: pet.id, tenantName: "Jamie Rivera" })]);
  });

  it("refuses pet rent over Colorado's limit and a pet deposit over $300", async () => {
    const { body } = await request(app).post(base()).send({ kind: "PET" });
    const id = body.addenda[0].id;
    const rent = await request(app).put(`${base()}/${id}`).send(petTerms({ petRentAmount: 50 }));
    expect(rent.status).toBe(400);
    expect(rent.body.error).toMatch(/Colorado limits pet rent/);
    const deposit = await request(app).put(`${base()}/${id}`).send(petTerms({ petDepositCharged: true, petDepositAmount: 400, paymentDueDate: "2026-10-15" }));
    expect(deposit.status).toBe(400);
    expect(deposit.body.error).toMatch(/\$300/);
  });

  it("refuses an Oregon pet addendum's nonrefundable pet fee, and the Fees card refuses New York's at signing", async () => {
    await prisma.property.update({ where: { id: property.id }, data: { state: "OR" } });
    const { body } = await request(app).post(base()).send({ kind: "PET" });
    const res = await request(app).put(`${base()}/${body.addenda[0].id}`).send(petTerms({ petRentCharged: false, petFeeCharged: true, petFeeAmount: 200, paymentDueDate: "2026-10-15" }));
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/ORS 90\.302/);

    await prisma.property.update({ where: { id: property.id }, data: { state: "NY" } });
    await prisma.lease.update({ where: { id: lease.id }, data: { stage: "DRAFT", signedAt: null } });
    const fee = { name: "Pet fee", amount: 200, frequency: "ONE_TIME", required: true, refundable: false, due: "SIGNING" };
    const refused = await request(app).post(`/api/leases/${lease.id}/fees`).send(fee);
    expect(refused.status).toBe(400);
    expect(refused.body.error).toMatch(/238-a/);
    const admin = await request(app).post(`/api/leases/${lease.id}/fees`).send({ ...fee, name: "Admin fee" });
    expect(admin.status).toBe(400);
    expect(admin.body.error).toMatch(/background and credit checks/);
    await prisma.property.update({ where: { id: property.id }, data: { state: "TX" } });
    expect((await request(app).post(`/api/leases/${lease.id}/fees`).send(fee)).status).toBe(201);
  });

  it("refuses a pet that isn't a tenant's on this lease", async () => {
    const { body } = await request(app).post(base()).send({ kind: "PET" });
    const res = await request(app).put(`${base()}/${body.addenda[0].id}`).send({ petIds: ["someone-elses-pet"] });
    expect(res.status).toBe(400);
  });

  it("holds the PDF until every question is answered", async () => {
    const { body } = await request(app).post(base()).send({ kind: "PET" });
    const res = await request(app).post(`${base()}/${body.addenda[0].id}/generate-document`).send({});
    expect(res.status).toBe(409);
    expect(res.body.error).toMatch(/left/);
  });

  it("locks, signs and freezes a pet addendum, and Rent Tracker adds its pet rent from the first due date", async () => {
    const { id, res } = await signed("PET", petTerms());
    const a = res.body.addenda.find((x) => x.id === id);
    expect(a.stage).toBe("SIGNED");
    expect(a.text.paragraphs[0]).toContain("Max, a dog");
    expect(a.effects).toEqual([{ term: "petRent", amount: 30, from: "2026-11-01" }]);
    expect((await request(app).put(`${base()}/${id}`).send({ petRentAmount: 20 })).status).toBe(409);
    expect((await request(app).delete(`${base()}/${id}`)).status).toBe(409);
    // A pet renamed later doesn't change the signed text.
    await prisma.pet.update({ where: { id: pet.id }, data: { name: "Rex" } });
    const after = await request(app).get(base());
    expect(after.body.addenda[0].text.paragraphs[0]).toContain("Max");
    const tracker = await request(app).get(`/api/leases/${lease.id}/rent-tracker`);
    const byPeriod = Object.fromEntries(tracker.body.map((r) => [r.period.slice(0, 7), r.expectedPetRent]));
    expect(byPeriod["2026-10"]).toBe(0);
    expect(byPeriod["2026-11"]).toBe(30);
  });

  it("records a signed pet addendum's deposit under Deposits held, once (2026-12-05)", async () => {
    const { id } = await signed("PET", petTerms({ petDepositCharged: true, petDepositAmount: 200, paymentDueDate: "2026-10-15" }));
    expect((await request(app).post(`${base()}/${id}/record-deposit`).send({ paidBy: "CASH", receivedOn: "nope" })).status).toBe(400);
    const res = await request(app).post(`${base()}/${id}/record-deposit`).send({ paidBy: "CASH", receivedOn: "2026-10-14" });
    expect(res.status).toBe(200);
    expect(res.body.addenda.find((x) => x.id === id).terms.depositRecordedOn).toBe("2026-10-14");
    const held = await prisma.deposit.findMany({ where: { leaseId: lease.id } });
    expect(held.map((d) => [d.type, Number(d.amountHeld)])).toEqual([["PET", 200]]);
    expect((await request(app).post(`${base()}/${id}/record-deposit`).send({ paidBy: "CASH", receivedOn: "2026-10-14" })).status).toBe(409);
    // A second pet addendum adds to the same pet deposit.
    const second = await signed("PET", petTerms({ effectiveDate: "2026-11-15", petRentCharged: false, petDepositCharged: true, petDepositAmount: 50, paymentDueDate: "2026-11-15" }));
    await request(app).post(`${base()}/${second.id}/record-deposit`).send({ paidBy: "CASH", receivedOn: "2026-11-15" });
    const dep = await prisma.deposit.findFirst({ where: { leaseId: lease.id }, include: { additions: true } });
    expect([Number(dep.amountHeld), Number(dep.amountReceived), dep.additions.map((x) => Number(x.amount))]).toEqual([250, 200, [50]]);
    // The added money has its own receipt, for its own amount and date.
    const facts = async (body) => Object.fromEntries((await request(app).post("/api/receipts/preview").send(body)).body.text.facts);
    expect(await facts({ depositId: dep.id })).toMatchObject({ Amount: "$200.00", "Date paid": "October 14, 2026" });
    expect(await facts({ additionId: dep.additions[0].id })).toMatchObject({ Amount: "$50.00", "Date paid": "November 15, 2026" });
    await prisma.paymentReceipt.create({ data: { userId: dep.userId, leaseId: lease.id, depositId: dep.id, depositAdditionId: dep.additions[0].id, number: 1, how: "SEND", text: { facts: [] }, payment: {}, sentTo: [] } });
    expect((await request(app).get(`/api/receipts?depositId=${dep.id}`)).body).toEqual([]);
    expect((await request(app).get(`/api/receipts?additionId=${dep.additions[0].id}`)).body).toHaveLength(1);
    // Correcting the deposit corrects what first came in.
    await request(app).put(`/api/deposits/${dep.id}`).send({ amountHeld: 240 });
    expect(await facts({ depositId: dep.id })).toMatchObject({ Amount: "$190.00" });
    // Voiding the added money takes it, and only it, back out; the addendum can record it again.
    const voidIt = () => request(app).post(`/api/deposits/${dep.id}/additions/${dep.additions[0].id}/void`).send({ reason: "The check bounced" });
    expect((await voidIt()).body).toMatchObject({ amountHeld: "190", additions: [{ voidReason: "The check bounced" }] });
    expect((await voidIt()).status).toBe(409);
    expect((await prisma.paymentReceipt.findFirst({ where: { number: 1 } })).voidedAt).not.toBeNull();
    expect((await request(app).post(`${base()}/${second.id}/record-deposit`).send({ paidBy: "CASH", receivedOn: "2026-11-20" })).status).toBe(200);
    expect(Number((await prisma.deposit.findFirst({ where: { leaseId: lease.id } })).amountHeld)).toBe(240);
    // Nothing to record without a deposit.
    const none = await signed("PET", petTerms({ effectiveDate: "2026-12-15", petRentCharged: false }));
    expect((await request(app).post(`${base()}/${none.id}/record-deposit`).send({ paidBy: "CASH", receivedOn: "2026-12-15" })).status).toBe(409);
  });

  it("counts a signed pet addendum's pet rent against the lease's own pet rent limit", async () => {
    await signed("PET", petTerms());
    // Signed leases refuse term changes anyway; this checks the limit on a draft with the same addendum.
    await prisma.lease.update({ where: { id: lease.id }, data: { stage: "DRAFT" } });
    const res = await request(app).put(`/api/leases/${lease.id}`).send({ petRentAmount: 10 });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/\$40\.00/);
  });

  it("cancels signing back to a draft only after the signed copy is removed", async () => {
    const { body } = await request(app).post(base()).send({ kind: "CUSTOM" });
    const id = body.addenda[0].id;
    await request(app).put(`${base()}/${id}`).send({ title: "Parking space", effectiveDate: "2026-12-15", body: "Tenant may use space 4." });
    await request(app).post(`${base()}/${id}/lock`).send({});
    await request(app).post(`${base()}/${id}/signed/confirm`).send({ key: `leases/${lease.id}/addenda/${id}/signed/x.pdf`, fileName: "signed.pdf" });
    expect((await request(app).post(`${base()}/${id}/cancel-signing`).send({})).status).toBe(409);
    expect((await request(app).delete(`${base()}/${id}/signed`)).status).toBe(200);
    const res = await request(app).post(`${base()}/${id}/cancel-signing`).send({});
    expect(res.status).toBe(200);
    expect(res.body.addenda[0]).toMatchObject({ stage: "DRAFT", text: expect.objectContaining({ title: "Addendum 1: Parking space" }) });
  });

  it("refuses a termination date on or after the lease's own end", async () => {
    const { body } = await request(app).post(base()).send({ kind: "TERMINATION" });
    const res = await request(app).put(`${base()}/${body.addenda[0].id}`).send({ endDate: "2027-08-31" });
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/already ends/);
  });

  it("a signed termination agreement fills the Move-out card, and its fee goes on the settlement once", async () => {
    const { id, res } = await signed("TERMINATION", { endDate: "2027-01-31", feeCharged: true, feeAmount: 900, feeDueDate: "2027-01-15" });
    expect(res.body.terminationFees).toEqual([{ addendumId: id, description: "Early termination fee (Addendum 1)", amount: 900, dueDate: "2027-01-15", from: "from the signed termination agreement" }]);
    const mo = await prisma.leaseMoveOut.findUnique({ where: { leaseId: lease.id } });
    expect(mo).toMatchObject({ reason: "EARLY_AGREEMENT", addendumId: id });
    expect(mo.tenancyEndsOn.toISOString().slice(0, 10)).toBe("2027-01-31");
    const charge = { description: "Early termination fee (Addendum 1)", amount: 900, addendumId: id };
    expect((await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send(charge)).status).toBe(201);
    expect((await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send(charge)).status).toBe(409);
  });

  it("lets the tenants move in early: refuses a date on or after the start, and Rent Tracker bills the early rent on its own row (2026-12-05)", async () => {
    const { body } = await request(app).post(base()).send({ kind: "EARLY_POSSESSION" });
    const draftId = body.addenda[0].id;
    expect(body.addenda[0].left).toEqual(["possessionDate", "rentCharged"]);
    expect((await request(app).put(`${base()}/${draftId}`).send({ possessionDate: "2026-09-01" })).status).toBe(400);
    await request(app).delete(`${base()}/${draftId}`);
    const { id } = await signed("EARLY_POSSESSION", { possessionDate: "2026-08-25", rentCharged: true, rentAmount: 420, rentDueDate: "2026-08-25" });
    const shown = (await request(app).get(base())).body.addenda.find((a) => a.id === id);
    expect(shown.text.paragraphs[0]).toMatch(/possession of the Property on August 25, 2026.*start date of September 1, 2026/);
    expect(shown.text.paragraphs[2]).toMatch(/\$420\.00, due by August 25, 2026/);
    const rows = (await request(app).get(`/api/leases/${lease.id}/rent-tracker`)).body;
    expect(rows[0]).toMatchObject({ dueDate: "2026-08-25T00:00:00.000Z", expectedRent: 420, earlyPossession: { from: "2026-08-25", amount: 420, addendumNumber: 1 } });
    expect(rows[1]).toMatchObject({ dueDate: "2026-09-01T00:00:00.000Z", expectedRent: 1800, earlyPossession: null });
  });

  it("splits the deposit refund by every tenant's signed agreement (2026-12-04)", async () => {
    const sam = await prisma.tenant.create({ data: { userId: user.id, propertyId: property.id, firstName: "Sam", lastName: "Lee", applicationStatus: "APPROVED" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: sam.id, role: "CO_TENANT" } });
    await prisma.property.update({ where: { id: property.id }, data: { state: "CA" } });
    const created = await request(app).post(base()).send({ kind: "REFUND_SPLIT" });
    const draft = created.body.addenda[0];
    expect(draft.terms.shares.map((s) => s.percent)).toEqual([null, null]);
    expect(draft.left).toEqual(["shares"]);
    expect((await request(app).put(`${base()}/${draft.id}`).send({ shares: [{ tenantId: tenant.id, percent: 60 }, { tenantId: sam.id, percent: 50 }] })).status).toBe(400);
    expect((await request(app).put(`${base()}/${draft.id}`).send({ shares: [{ tenantId: "nobody", percent: 100 }] })).status).toBe(400);
    await request(app).delete(`${base()}/${draft.id}`);

    const { id, res } = await signed("REFUND_SPLIT", { shares: [{ tenantId: tenant.id, percent: 60 }, { tenantId: sam.id, percent: 40 }] });
    expect(res.body.addenda.find((x) => x.id === id).text.paragraphs[0]).toContain("Jamie Rivera: 60% and Sam Lee: 40%");

    await prisma.leaseMoveOut.create({ data: { leaseId: lease.id, reason: "TERM_ENDED", movedOutOn: new Date("2027-08-31") } });
    await prisma.deposit.create({ data: { userId: user.id, entityId: property.entityId, propertyId: property.id, leaseId: lease.id, type: "SECURITY", amountHeld: 1000.01, dateReceived: new Date("2026-08-20") } });
    const s = await request(app).get(`/api/leases/${lease.id}/settlement`);
    expect(s.status).toBe(200);
    const split = s.body.depositReturn.refundSplit;
    expect(split.number).toBe(1);
    const refund = s.body.figures.refundDue;
    expect(split.shares.map((x) => x.name)).toEqual(["Jamie Rivera", "Sam Lee"]);
    expect(Math.round((split.shares[0].amount + split.shares[1].amount) * 100) / 100).toBe(refund);
    // California's one-check rule is met by the agreement.
    expect(s.body.depositReturn.payeeAll).toBeNull();
    expect((await request(app).post(`/api/leases/${lease.id}/settlement/statement-pdf`).send({})).status).toBe(200);
  });

  it("deletes a draft", async () => {
    const { body } = await request(app).post(base()).send({ kind: "CUSTOM" });
    const res = await request(app).delete(`${base()}/${body.addenda[0].id}`);
    expect(res.status).toBe(200);
    expect(res.body.addenda).toEqual([]);
  });

  // Adding a tenant and a tenant leaving (Taylor, 2026-12-06).
  it("adds an approved tenant from the date, holding the PDF until they're approved, and checks the added deposit against the limit", async () => {
    await prisma.lease.update({ where: { id: lease.id }, data: { securityDepositTaken: true, securityDepositAmount: "3000.00" } });
    const sam = await prisma.tenant.create({ data: { userId: user.id, propertyId: property.id, firstName: "Sam", lastName: "Lee" } });
    const created = await request(app).post(base()).send({ kind: "ADD_TENANT" });
    expect(created.body.candidates).toEqual([{ id: sam.id, name: "Sam Lee", approved: false, status: "PENDING" }]);
    expect(created.body.education.ADD_TENANT.length).toBeGreaterThan(0);
    const id = created.body.addenda[0].id;
    const terms = { tenantId: sam.id, effectiveDate: "2026-11-01", takesOnOwed: false, depositCharged: true, depositAmount: 2000, feeCharged: false, paymentDueDate: "2026-11-01" };
    // Two months' rent is $3,600 in Colorado: $3,000 plus $2,000 is refused.
    const over = await request(app).put(`${base()}/${id}`).send(terms);
    expect(over.status).toBe(400);
    expect(over.body.error).toMatch(/two months/);
    const ok = await request(app).put(`${base()}/${id}`).send({ ...terms, depositAmount: 500 });
    expect(ok.status).toBe(200);
    const a = ok.body.addenda[0];
    expect(a.left).toEqual([]);
    expect(a.problems.refuse[0]).toMatch(/approve Sam Lee/);
    expect(a.text.paragraphs[0]).toMatch(/From November 1, 2026 .*Sam Lee becomes a Tenant/);
    expect(a.text.paragraphs[1]).toMatch(/not responsible for rent, charges or damage owed under the Lease from before/);
    expect(a.text.signers.map((x) => x.name)).toEqual(["Jamie Rivera", "Sam Lee"]);
    expect((await request(app).post(`${base()}/${id}/lock`).send({})).status).toBe(409);

    await prisma.tenant.update({ where: { id: sam.id }, data: { applicationStatus: "APPROVED" } });
    expect((await request(app).post(`${base()}/${id}/lock`).send({})).status).toBe(200);
    await request(app).post(`${base()}/${id}/signed/confirm`).send({ key: `leases/${lease.id}/addenda/${id}/signed/x.pdf`, fileName: "signed.pdf" });
    const signedRes = await request(app).post(`${base()}/${id}/mark-signed`).send({});
    expect(signedRes.status).toBe(200);
    const rows = await prisma.leaseTenant.findMany({ where: { leaseId: lease.id }, orderBy: { role: "asc" } });
    expect(rows.find((r) => r.tenantId === sam.id)).toMatchObject({ role: "CO_TENANT", addedByAddendumId: id });
    expect(rows.find((r) => r.tenantId === sam.id).addedOn.toISOString().slice(0, 10)).toBe("2026-11-01");
    expect(signedRes.body.tenants.map((t) => t.name)).toEqual(["Jamie Rivera", "Sam Lee"]);
    expect(signedRes.body.candidates).toEqual([]);
    const page = await request(app).get(`/api/leases/${lease.id}`);
    expect(page.body.tenantChanges[sam.id]).toEqual([{ kind: "added", on: "2026-11-01", addendum: 1 }]);

    // The added deposit, once paid, joins the security deposit held.
    expect((await request(app).post(`${base()}/${id}/record-deposit`).send({ paidBy: "CASH", receivedOn: "2026-11-01" })).status).toBe(200);
    expect(Number((await prisma.deposit.findFirst({ where: { leaseId: lease.id, type: "SECURITY" } })).amountHeld)).toBe(500);
  });

  it("refuses a tenant from another property, one already on the lease, and a date outside the lease", async () => {
    const other = await prisma.property.create({ data: { entityId: property.entityId, userId: user.id, address1: "9 Elm St", city: "Frederick", state: "CO", zip: "80530" } });
    const elsewhere = await prisma.tenant.create({ data: { userId: user.id, propertyId: other.id, firstName: "Kim", lastName: "Ng", applicationStatus: "APPROVED" } });
    const { body } = await request(app).post(base()).send({ kind: "ADD_TENANT" });
    const id = body.addenda[0].id;
    expect((await request(app).put(`${base()}/${id}`).send({ tenantId: elsewhere.id })).body.error).toMatch(/applied for this property/);
    expect((await request(app).put(`${base()}/${id}`).send({ tenantId: tenant.id })).body.error).toMatch(/already on this lease/);
    expect((await request(app).put(`${base()}/${id}`).send({ effectiveDate: "2027-09-15" })).body.error).toMatch(/ends on August 31, 2027/);
  });

  it("lets a tenant leave, released or not: not the only tenant, and a released tenant drops off the settlement and the renewal", async () => {
    const { body } = await request(app).post(base()).send({ kind: "RELEASE_TENANT" });
    const id = body.addenda[0].id;
    expect((await request(app).put(`${base()}/${id}`).send({ tenantId: tenant.id })).body.error).toMatch(/only tenant/);
    await request(app).delete(`${base()}/${id}`);

    const sam = await prisma.tenant.create({ data: { userId: user.id, propertyId: property.id, firstName: "Sam", lastName: "Lee", applicationStatus: "APPROVED" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: sam.id, role: "CO_TENANT" } });
    await prisma.deposit.create({ data: { userId: user.id, entityId: property.entityId, propertyId: property.id, leaseId: lease.id, type: "SECURITY", amountHeld: "1800.00", dateReceived: new Date("2026-08-20") } });
    const terms = { tenantId: sam.id, leaveDate: "2026-11-30", released: true, depositShare: "REFUNDED", refundAmount: 2000, refundDueDate: "2026-12-05" };
    const created = await request(app).post(base()).send({ kind: "RELEASE_TENANT" });
    const rid = created.body.addenda[0].id;
    expect((await request(app).put(`${base()}/${rid}`).send(terms)).body.error).toMatch(/more than the \$1,800\.00 security deposit held/);
    expect((await request(app).put(`${base()}/${rid}`).send({ ...terms, refundAmount: 900 })).status).toBe(200);
    const draft = (await request(app).get(base())).body.addenda.find((a) => a.id === rid);
    expect(draft.text.paragraphs[0]).toMatch(/Sam Lee will move out of the Property by November 30, 2026.*Jamie Rivera will stay/);
    expect(draft.text.paragraphs[1]).toMatch(/releases Sam Lee from the Lease/);
    expect(draft.text.paragraphs[2]).toMatch(/refund \$900\.00 of the security deposit to Sam Lee by December 5, 2026/);
    expect((await request(app).post(`${base()}/${rid}/lock`).send({})).status).toBe(200);
    await request(app).post(`${base()}/${rid}/signed/confirm`).send({ key: `leases/${lease.id}/addenda/${rid}/signed/x.pdf`, fileName: "signed.pdf" });
    const after = await request(app).post(`${base()}/${rid}/mark-signed`).send({});
    expect(after.status).toBe(200);
    const row = await prisma.leaseTenant.findFirst({ where: { leaseId: lease.id, tenantId: sam.id } });
    expect(row).toMatchObject({ released: true, leftByAddendumId: rid });
    // Released on November 30, 2026 (past): no longer a party.
    expect(after.body.tenants.map((t) => t.name)).toEqual(["Jamie Rivera"]);
    expect((await request(app).post(`${base()}/${rid}/record-refund`).send({ paidOn: "2026-12-04" })).status).toBe(200);
    expect(Number((await prisma.deposit.findFirst({ where: { leaseId: lease.id, type: "SECURITY" } })).amountHeld)).toBe(900);
    expect((await request(app).post(`${base()}/${rid}/record-refund`).send({ paidOn: "2026-12-04" })).status).toBe(409);
    const renewal = await request(app).post(`/api/leases/${lease.id}/renew`).send({});
    expect(renewal.status).toBe(201);
    const renewalTenants = await prisma.leaseTenant.findMany({ where: { leaseId: renewal.body.id ?? renewal.body.lease?.id } });
    expect(renewalTenants.map((r) => r.tenantId)).toEqual([tenant.id]);
  });

  // A tenant leaving under Colorado's victim protection law (C.R.S. 38-12-402; 2026-12-06).
  const victim = async (terms) => {
    const created = await request(app).post(base()).send({ kind: "VICTIM_NOTICE" });
    expect(created.status).toBe(201);
    const id = created.body.addenda.at(-1).id;
    if (terms) expect((await request(app).put(`${base()}/${id}`).send(terms)).status).toBe(200);
    return id;
  };

  it("records the only tenant's victim protection notice: the tenancy ends, at most one month's rent with a statement in 30 days, the document kept", async () => {
    const id = await victim();
    let a = (await request(app).get(base())).body;
    // The only tenant: started from the Move-out card, not offered on the Addenda card (Taylor, 2026-12-06).
    expect(a.kinds.map((k) => k.key)).not.toContain("VICTIM_NOTICE");
    expect((await request(app).get(`/api/leases/${lease.id}`)).body.moveOutLegalRights.map((r) => r.key)).toEqual(["VICTIM", "MILITARY", "CARE_FACILITY", "OTHER"]);
    expect((await request(app).post(base()).send({ kind: "VICTIM_NOTICE" })).status).toBe(409);
    // Filled in with the only tenant, and no addendum number (it's a record).
    expect(a.addenda[0]).toMatchObject({ recordOnly: true, number: 0, terms: { tenantId: tenant.id }, left: ["noticeDate", "leaveDate", "proofKind"] });
    expect((await request(app).post(`${base()}/${id}/record`).send({})).body.error).toMatch(/3 left/);
    // The Move-out card can't say "victim" by itself: only the record fills that in.
    expect((await request(app).put(`/api/leases/${lease.id}/move-out`).send({ reason: "TENANT_LEGAL_RIGHT", legalRight: "VICTIM" })).body.error).toMatch(/Record the tenant's notice/);
    await request(app).put(`${base()}/${id}`).send({ tenantId: tenant.id, noticeDate: "2026-11-20", leaveDate: "2026-11-30", proofKind: "AFFIDAVIT" });
    expect((await request(app).post(`${base()}/${id}/proof/confirm`).send({ key: `leases/${lease.id}/addenda/${id}/confidential/x.pdf`, fileName: "affidavit.pdf" })).status).toBe(201);
    // Never printed or signed.
    expect((await request(app).post(`${base()}/${id}/lock`).send({})).status).toBe(409);
    expect((await request(app).post(`${base()}/${id}/generate-document`).send({})).status).toBe(409);
    const rec = await request(app).post(`${base()}/${id}/record`).send({});
    expect(rec.status).toBe(200);
    a = rec.body.addenda[0];
    expect(a).toMatchObject({ stage: "SIGNED", outcome: { soleTenant: true, chargeLimit: 1800, statementBy: "2026-12-30", dueBy: "2027-02-28" } });
    expect(a.text.paragraphs.join(" ")).toMatch(/at most one month.s rent.*Here: at most \$1,800\.00, with the statement given by December 30, 2026, due by February 28, 2027/);
    expect(a.effects.map((e) => e.term)).toEqual(["tenantLeft", "victimChargeLimit"]);
    const mo = await prisma.leaseMoveOut.findUnique({ where: { leaseId: lease.id } });
    expect(mo).toMatchObject({ reason: "TENANT_LEGAL_RIGHT", legalRight: "VICTIM", noticeGivenBy: "TENANT", addendumId: id });
    expect((await request(app).put(`/api/leases/${lease.id}/move-out`).send({ legalRight: "OTHER" })).body.error).toMatch(/comes from the tenant's recorded notice/);
    expect((await request(app).put(`/api/leases/${lease.id}/move-out`).send({ movedOutOn: "2026-11-30" })).status).toBe(200);
    expect(mo.tenancyEndsOn.toISOString().slice(0, 10)).toBe("2026-11-30");
    // The only tenant stays on the record; the Move-out card ends the tenancy and the settlement is theirs.
    expect(await prisma.leaseTenant.findFirst({ where: { leaseId: lease.id, tenantId: tenant.id } })).toMatchObject({ leftOn: null, released: null });
    // The document is kept for good once recorded.
    expect((await request(app).delete(`${base()}/${id}/proof`)).status).toBe(409);
    expect((await request(app).post(`${base()}/${id}/proof/upload-url`).send({ fileName: "b.pdf", contentType: "application/pdf" })).status).toBe(409);
    expect((await request(app).delete(`${base()}/${id}`)).status).toBe(409);
    // The losses: at most one month's rent, only with the statement within 30 days of moving out.
    const later = (b) => request(app).post(`${base()}/${id}/update-record`).send(b);
    expect((await later({ damagesAmount: 2000, damagesStatementSentOn: "2026-12-20" })).body.error).toMatch(/at most one month's rent \(\$1,800\.00\)/);
    expect((await later({ damagesAmount: 1200 })).body.error).toMatch(/written statement/);
    expect((await later({ damagesAmount: 1200, damagesStatementSentOn: "2027-01-05" })).body.error).toMatch(/by December 30, 2026/);
    const ok = await later({ damagesAmount: 1200, damagesStatementSentOn: "2026-12-20", tenantId: "someone-else" });
    expect(ok.status).toBe(200);
    expect(ok.body.addenda[0].terms.tenantId).toBe(tenant.id);
    expect(ok.body.terminationFees).toEqual([{ addendumId: id, description: "Losses from ending the lease early", amount: 1200, dueDate: "2027-02-28", from: "from the tenant's victim protection notice" }]);
    const charge = (amount) => request(app).post(`/api/leases/${lease.id}/settlement/charges`).send({ description: "Losses from ending the lease early", amount, addendumId: id });
    expect((await charge(1500)).status).toBe(400);
    expect((await charge(1200)).status).toBe(201);
    const settlement = await request(app).get(`/api/leases/${lease.id}/settlement`);
    expect(settlement.body.depositReturn.tenants).toMatchObject([{ name: "Jamie Rivera", addressConfidential: true }]);
    // Colorado: 90 days' written notice before the charge goes to collections (a warning when it's picked).
    expect(settlement.body.collectionsWarning).toMatch(/without 90 days' written notice/);
    expect((await later({ collectionsNoticeSentOn: "2026-12-01" })).status).toBe(200);
    const today = new Date().toISOString().slice(0, 10);
    const warning = (await request(app).get(`/api/leases/${lease.id}/settlement`)).body.collectionsWarning;
    if (today < "2027-03-01") expect(warning).toMatch(/from March 1, 2027/);
    else expect(warning).toBeNull();
    // Where they went is confidential everywhere it shows.
    expect((await request(app).get(`/api/leases/${lease.id}`)).body.addressConfidential).toEqual([tenant.id]);
    expect((await request(app).get(`/api/tenants/${tenant.id}`)).body.addressConfidential).toBe(true);
  });

  it("with another tenant staying: the victim-survivor is released, nothing is charged, and the full deposit goes back to them when the person responsible is on the lease", async () => {
    const sam = await prisma.tenant.create({ data: { userId: user.id, propertyId: property.id, firstName: "Sam", lastName: "Lee", applicationStatus: "APPROVED" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: sam.id, role: "CO_TENANT" } });
    await prisma.deposit.create({ data: { userId: user.id, entityId: property.entityId, propertyId: property.id, leaseId: lease.id, type: "SECURITY", amountHeld: "1800.00", dateReceived: new Date("2026-08-20") } });
    // More than one tenant: on the Addenda card, and not offered on the Move-out card.
    expect((await request(app).get(base())).body.kinds.map((k) => k.key)).toContain("VICTIM_NOTICE");
    expect((await request(app).get(`/api/leases/${lease.id}`)).body.moveOutLegalRights.map((r) => r.key)).toEqual(["MILITARY", "CARE_FACILITY", "OTHER"]);
    const id = await victim({ tenantId: tenant.id, noticeDate: "2026-11-20", leaveDate: "2026-11-30", proofKind: "NOT_YET" });
    let a = (await request(app).get(base())).body.addenda[0];
    expect(a.left).toEqual(["proofRequestedOn", "responsibleOnLease"]);
    expect(a.problems.warn.join(" ")).toMatch(/ask for it in writing; they then have 7 days/);
    await request(app).put(`${base()}/${id}`).send({ proofRequestedOn: "2026-11-21", responsibleOnLease: true });
    expect((await request(app).get(base())).body.addenda[0].left).toEqual(["refundAmount", "refundDueDate"]);
    expect((await request(app).put(`${base()}/${id}`).send({ refundAmount: 2000, refundDueDate: "2026-12-30" })).body.error).toMatch(/more than the \$1,800\.00/);
    await request(app).put(`${base()}/${id}`).send({ refundAmount: 1800, refundDueDate: "2026-12-30" });
    const rec = await request(app).post(`${base()}/${id}/record`).send({});
    expect(rec.status).toBe(200);
    a = rec.body.addenda[0];
    expect(a.outcome).toMatchObject({ soleTenant: false, chargeLimit: 0, depositToVictim: true, proofDueBy: "2026-11-28" });
    expect(a.effects.map((e) => e.term)).toEqual(["tenantLeft", "victimNoCharge", "victimProofDue", "depositRefund"]);
    expect(a.text.paragraphs.join(" ")).toMatch(/Other tenants stay.*may not collect anything from Jamie Rivera/);
    expect(await prisma.leaseMoveOut.findUnique({ where: { leaseId: lease.id } })).toBeNull();
    expect(rec.body.tenants.map((t) => t.name)).toEqual(["Sam Lee"]);
    expect(await prisma.leaseTenant.findFirst({ where: { leaseId: lease.id, tenantId: tenant.id } })).toMatchObject({ released: true, leftByAddendumId: id });
    expect((await request(app).post(`${base()}/${id}/update-record`).send({ damagesAmount: 500, damagesStatementSentOn: "2026-12-10" })).body.error).toMatch(/Another tenant stays/);
    expect((await request(app).post(`${base()}/${id}/update-record`).send({ proofKind: "PROTECTION_ORDER" })).status).toBe(200);
    expect((await request(app).post(`${base()}/${id}/record-refund`).send({ paidOn: "2026-12-10" })).status).toBe(200);
    expect(Number((await prisma.deposit.findFirst({ where: { leaseId: lease.id, type: "SECURITY" } })).amountHeld)).toBe(0);
  });

  it("where the law ends the lease for every tenant (Arizona), it's the Move-out card even with others living there", async () => {
    await prisma.property.update({ where: { id: property.id }, data: { state: "AZ" } });
    const sam = await prisma.tenant.create({ data: { userId: user.id, propertyId: property.id, firstName: "Sam", lastName: "Lee", applicationStatus: "APPROVED" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: sam.id, role: "CO_TENANT" } });
    expect((await request(app).get(base())).body.kinds.map((k) => k.key)).not.toContain("VICTIM_NOTICE");
    expect((await request(app).get(`/api/leases/${lease.id}`)).body.moveOutLegalRights.map((r) => r.key)).toContain("VICTIM");
    const created = await request(app).post(base()).send({ kind: "VICTIM_NOTICE" });
    expect(created.status).toBe(201);
    const a0 = created.body.addenda.at(-1);
    expect(a0.terms.tenantId).toBeUndefined(); // two tenants: the landlord picks who gave it
    await request(app).put(`${base()}/${a0.id}`).send({ tenantId: tenant.id, noticeDate: "2026-11-20", leaveDate: "2026-12-30", proofKind: Object.keys(created.body.victim.proofs)[0] });
    const a1 = (await request(app).get(base())).body.addenda.at(-1);
    expect(a1.outcome).toMatchObject({ soleTenant: true, allLeave: true });
    expect(a1.problems.warn.join(" ")).toMatch(/The latest is December 20, 2026/);
    expect((await request(app).post(`${base()}/${a0.id}/record`).send({})).status).toBe(200);
    expect(await prisma.leaseMoveOut.findUnique({ where: { leaseId: lease.id } })).toMatchObject({ reason: "TENANT_LEGAL_RIGHT", legalRight: "VICTIM" });
    // Nobody is released: the lease ends for both.
    expect(await prisma.leaseTenant.findFirst({ where: { leaseId: lease.id, tenantId: tenant.id } })).toMatchObject({ released: null });
  });

  it("takes each place's own documents, and refuses one the law doesn't list (Texas)", async () => {
    await prisma.property.update({ where: { id: property.id }, data: { state: "TX" } });
    const id = await victim({ noticeDate: "2026-11-01", leaveDate: "2026-12-15", proofKind: "PROVIDER_DOCUMENT" });
    const a = (await request(app).get(base())).body.addenda.find((x) => x.id === id);
    expect(a.terms.proofKind).toBe("PROVIDER_DOCUMENT");
    expect(JSON.stringify(a.text)).toMatch(/health or mental health provider/);
    const bad = await request(app).put(`${base()}/${id}`).send({ proofKind: "AFFIDAVIT" });
    expect((bad.body.addenda || []).find((x) => x.id === id)?.problems.refuse.join(" ") || bad.body.error).toMatch(/documents the law lists/);
    // The household route: no 30-day notice, so no warning about it.
    await request(app).put(`${base()}/${id}`).send({ proofKind: "PROVIDER_DOCUMENT", variant: "HOUSEHOLD", leaveDate: "2026-11-10" });
    const b = (await request(app).get(base())).body.addenda.find((x) => x.id === id);
    expect(b.problems.warn.join(" ")).not.toMatch(/earliest/);
    expect(JSON.stringify(b.text)).toMatch(/route for: family violence by a co-tenant/);
    expect((await request(app).get(base())).body.victim.variants.HOUSEHOLD.label).toMatch(/co-tenant/);
  });

  it("California: rent at most 14 days after the notice, set on the Move-out card", async () => {
    await prisma.property.update({ where: { id: property.id }, data: { state: "CA" } });
    const id = await victim({ noticeDate: "2026-11-01", leaveDate: "2026-11-30", proofKind: "POLICE_REPORT" });
    expect((await request(app).post(`${base()}/${id}/record`).send({})).status).toBe(200);
    const mo = await prisma.leaseMoveOut.findUnique({ where: { leaseId: lease.id } });
    expect(mo.rentChargedThrough.toISOString().slice(0, 10)).toBe("2026-11-15");
    expect(mo.rentChargedThroughNote).toMatch(/Civ\. Code § 1946\.7/);
    expect((await request(app).post(`${base()}/${id}/update-record`).send({ damagesAmount: 100, damagesStatementSentOn: "2026-12-01" })).body.error).toMatch(/doesn't let you charge/);
  });

  it("offers the victim protection notice only where the place's rule is built", async () => {
    await prisma.property.update({ where: { id: property.id }, data: { state: "WY" } });
    expect((await request(app).get(base())).body.kinds.map((k) => k.key)).not.toContain("VICTIM_NOTICE");
    expect((await request(app).post(base()).send({ kind: "VICTIM_NOTICE" })).body.error).toMatch(/Move-out card/);
  });
});
