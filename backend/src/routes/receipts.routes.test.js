const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { buildReceiptPdf } = require("../lib/receipts");

// Receipts for tenants' payments (Notifications part 6, 2026-12-15).
let signedIn = "clerk_a";
const puts = [];
const app = createApp({
  r2: {
    getUploadUrl: (key) => Promise.resolve(`https://r2.example.com/upload/${key}`),
    getDownloadUrl: (key) => Promise.resolve(`https://r2.example.com/download/${key}`),
    deleteObject: () => Promise.resolve(),
    putObject: (key, buf) => {
      puts.push({ key, size: buf.length });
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

async function resetDatabase() {
  await prisma.portalChange.deleteMany();
  await prisma.portalAccess.deleteMany();
  await prisma.paymentReceipt.deleteMany();
  await prisma.delivery.deleteMany();
  await prisma.income.deleteMany();
  await prisma.deposit.deleteMany();
  await prisma.leaseTenant.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("receipts", () => {
  let lease;
  let ana;
  let base;

  async function setup(state) {
    await request(app).get("/api/me");
    const user = await prisma.user.findUnique({ where: { clerkId: "clerk_a" } });
    const entity = await prisma.entity.create({ data: { userId: user.id, legalName: "Oak Homes LLC", entityType: "LLC" } });
    const property = await prisma.property.create({ data: { userId: user.id, entityId: entity.id, address1: "123 Main St", city: "Town", state, zip: "80530" } });
    ana = await prisma.tenant.create({ data: { userId: user.id, propertyId: property.id, firstName: "Ana", lastName: "Lopez", email: "ana@example.com", applicationStatus: "APPROVED" } });
    lease = await prisma.lease.create({ data: { userId: user.id, propertyId: property.id, startDate: month(-1), endDate: month(11), monthlyRent: 1000, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", lateFeeCharged: false } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ana.id, role: "PRIMARY" } });
    base = { userId: user.id, entityId: entity.id, propertyId: property.id, leaseId: lease.id };
  }
  const pay = (data) => prisma.income.create({ data: { ...base, category: "RENT", amount: 1000, date: month(-1), appliesToPeriod: month(-1), ...data } });
  const preview = (body) => request(app).post("/api/receipts/preview").send(body);

  beforeEach(async () => {
    signedIn = "clerk_a";
    puts.length = 0;
    await resetDatabase();
  });
  afterAll(resetDatabase);

  it("drafts the payment with the balance on, and off when asked", async () => {
    await setup("CO");
    const p = await pay({ paidBy: "ELECTRONIC", method: "Zelle" });
    const on = await preview({ incomeId: p.id });
    expect(on.status).toBe(200);
    expect(Object.fromEntries(on.body.text.facts)).toMatchObject({ "Received from": "Ana Lopez", Amount: "$1,000.00", "Paid by": "Electronic (Zelle)" });
    expect(on.body.text.covered[0][0]).toMatch(/^Rent for /);
    expect(on.body.text.balance.total).toBe("$1,000.00");
    expect(on.body.suggested).toBe("SEND");
    // Colorado asks for none: nothing to warn about.
    expect(on.body.warnings).toEqual([]);
    const off = await preview({ incomeId: p.id, balance: false });
    expect(off.body.text.balance).toBeUndefined();
  });

  it("says when the law requires it, and warns in D.C. when the balance is off", async () => {
    await setup("DC");
    const p = await pay({ paidBy: "CASH" });
    const r = await preview({ incomeId: p.id, balance: false, how: "PRINT" });
    expect(r.body.warnings.join(" ")).toMatch(/The law here requires a receipt for this payment, right away/);
    expect(r.body.warnings.join(" ")).toMatch(/Turn the balance on/);
  });

  it("prints one to sign, numbers them, and keeps the signed copy", async () => {
    await setup("NY");
    const p = await pay({ paidBy: "CASH" });
    const first = await request(app).post("/api/receipts").send({ incomeId: p.id, how: "PRINT" });
    expect(first.status).toBe(201);
    expect(first.body.downloadUrl).toContain("/receipts/");
    expect(puts).toHaveLength(1);
    expect(await prisma.delivery.count()).toBe(0);
    const second = await request(app).post("/api/receipts").send({ incomeId: p.id, how: "PRINT" });
    expect(second.body.receipts.map((r) => r.number)).toEqual([2, 1]);
    const { body: up } = await request(app).post(`/api/receipts/${second.body.id}/signed/upload-url`).send({ fileName: "scan.pdf", contentType: "application/pdf" });
    const done = await request(app).post(`/api/receipts/${second.body.id}/signed/confirm`).send({ key: up.key, fileName: "scan.pdf" });
    expect(done.body[0].signed.fileName).toBe("scan.pdf");
    expect((await request(app).post(`/api/receipts/${second.body.id}/signed/confirm`).send({ key: up.key, fileName: "other.pdf" })).status).toBe(409);
    expect((await request(app).post(`/api/receipts/${first.body.id}/signed/confirm`).send({ key: up.key, fileName: "scan.pdf" })).status).toBe(400);
  });

  it("e-mails every tenant and keeps the receipt as it was when the payment changes", async () => {
    await setup("CO");
    const p = await pay({ paidBy: "ELECTRONIC" });
    const r = await request(app).post("/api/receipts").send({ incomeId: p.id, how: "SEND" });
    expect(r.status).toBe(201);
    expect(r.body.receipts[0].sentTo).toEqual([{ name: "Ana Lopez", email: "ana@example.com", failed: false }]);
    const mail = await prisma.delivery.findFirst({ where: { kind: "RECEIPT" } });
    expect(mail).toMatchObject({ toAddress: "ana@example.com", tenantId: ana.id, leaseId: lease.id });
    expect(mail.text).toContain("Amount: $1,000.00");
    await prisma.income.update({ where: { id: p.id }, data: { amount: 900 } });
    const { body } = await request(app).get(`/api/receipts?incomeId=${p.id}`);
    expect(body[0].payment.amount).toBe(1000);
  });

  it("starts on e-mail even for cash, and goes to everyone still on the lease", async () => {
    await setup("CO");
    const add = async (firstName, data, email = `${firstName.toLowerCase()}@example.com`) => {
      const t = await prisma.tenant.create({ data: { userId: base.userId, propertyId: base.propertyId, firstName, lastName: "Lopez", email, applicationStatus: "APPROVED" } });
      await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: t.id, role: "CO_TENANT", ...data } });
    };
    await add("Ben", {});
    await add("Cal", { leftOn: month(-1), released: false });
    await add("Dee", { leftOn: month(-1), released: true });
    await add("Gus", { role: "GUARANTOR" });
    await add("Eve", {}, null);
    const p = await pay({ paidBy: "CASH" });
    const d = await preview({ incomeId: p.id });
    expect(d.body.suggested).toBe("SEND");
    expect(d.body.warnings.join(" ")).toMatch(/Eve Lopez has no e-mail on file/);
    const r = await request(app).post("/api/receipts").send({ incomeId: p.id, how: "SEND" });
    expect(r.body.receipts[0].sentTo.map((t) => t.name).sort()).toEqual(["Ana Lopez", "Ben Lopez", "Cal Lopez"]);
    await prisma.tenant.updateMany({ data: { email: null } });
    expect((await preview({ incomeId: p.id })).body.suggested).toBe("PRINT");
    expect((await request(app).post("/api/receipts").send({ incomeId: p.id, how: "SEND" })).status).toBe(409);
  });

  it("replaces a receipt, and voids one once with a reason the tenants get", async () => {
    await setup("CO");
    const p = await pay({ paidBy: "PERSONAL_CHECK" });
    const make = () => request(app).post("/api/receipts").send({ incomeId: p.id, how: "SEND" });
    await make();
    const facts = async () => Object.fromEntries((await preview({ incomeId: p.id })).body.text.facts);
    expect((await facts()).Replaces).toBe("Receipt No. 1");
    const { body } = await make();
    expect((await request(app).post(`/api/receipts/${body.id}/void`).send({})).status).toBe(400);
    const v = await request(app).post(`/api/receipts/${body.id}/void`).send({ reason: "The check bounced" });
    expect(v.body[0].voided).toMatchObject({ reason: "The check bounced", sentTo: [{ name: "Ana Lopez" }] });
    const mail = await prisma.delivery.findMany({ where: { kind: "RECEIPT_VOID" } });
    expect(mail).toHaveLength(1);
    expect(mail[0].text).toMatch(/Receipt No\. 2.*\$1,000\.00[\s\S]*The check bounced/);
    expect((await request(app).post(`/api/receipts/${body.id}/void`).send({ reason: "Again" })).status).toBe(409);
    expect(await prisma.delivery.count({ where: { kind: "RECEIPT_VOID" } })).toBe(1);
  });

  it("makes a deposit receipt, with where it's held in New Hampshire", async () => {
    await setup("NH");
    const { incomeId, ...own } = base;
    const d = await prisma.deposit.create({ data: { ...own, type: "SECURITY", amountHeld: 1000, dateReceived: month(-1), paidBy: "CASH" } });
    const without = await preview({ depositId: d.id });
    expect(without.body.warnings.join(" ")).toMatch(/where the deposit will be held/);
    await prisma.deposit.update({ where: { id: d.id }, data: { storageMethod: "First Bank of Town" } });
    const r = await preview({ depositId: d.id });
    expect(Object.fromEntries(r.body.text.facts)["Deposit held at"]).toBe("First Bank of Town");
    expect(r.body.text.covered).toEqual([["Security deposit", "$1,000.00"]]);
    expect(r.body.text.notes[0]).toMatch(/within 5 days/);
  });

  it("locks what the receipt says until it's void", async () => {
    await setup("CO");
    const p = await pay({ paidBy: "CASH" });
    const put = (body) => request(app).put(`/api/income/${p.id}`).send(body);
    const now = { category: "RENT", amount: 1000, date: month(-1).toISOString().slice(0, 10), paidBy: "CASH", method: "" };
    expect((await put({ amount: 1000, notes: "ok" })).status).toBe(200);
    const r = await request(app).post("/api/receipts").send({ incomeId: p.id, how: "PRINT" });
    expect((await put({ ...now, notes: "Left in the mailbox" })).body.notes).toBe("Left in the mailbox");
    for (const change of [{ amount: 900 }, { date: "2026-01-02" }, { paidBy: "ELECTRONIC" }, { category: "OTHER" }]) expect((await put({ ...now, ...change })).status).toBe(409);
    await request(app).post(`/api/receipts/${r.body.id}/void`).send({ reason: "Wrong amount" });
    expect((await put({ ...now, amount: 900 })).status).toBe(200);

    const d = await prisma.deposit.create({ data: { ...base, type: "SECURITY", amountHeld: 1000, dateReceived: month(-1) } });
    await request(app).post("/api/receipts").send({ depositId: d.id, how: "PRINT" });
    expect((await request(app).put(`/api/deposits/${d.id}`).send({ amountHeld: 1000, storageMethod: "Escrow", status: "HELD" })).status).toBe(200);
    expect((await request(app).put(`/api/deposits/${d.id}`).send({ amountHeld: 900 })).status).toBe(409);
  });

  it("shows the tenant their payments and receipts, and answers a request by making one", async () => {
    await setup("CA");
    const p = await pay({ paidBy: "PERSONAL_CHECK", notes: "private note" });
    const other = await pay({ paidBy: "CASH", category: "OTHER", amount: 40, notes: "private note" });
    signedIn = "clerk_t";
    await request(app).get("/api/portal/me");
    const user = await prisma.user.findUnique({ where: { clerkId: "clerk_t" } });
    const link = await prisma.portalLink.create({ data: { propertyId: base.propertyId, token: "tok-receipts" } });
    const access = await prisma.portalAccess.create({ data: { userId: user.id, tenantId: ana.id, how: "LINK", portalLinkId: link.id } });
    const as = (who) => {
      signedIn = who;
      return request(app);
    };
    const url = `/api/portal/rentals/${access.id}`;
    const payments = async () => {
      const r = await as("clerk_t").get(url);
      expect(JSON.stringify(r.body)).not.toContain("private note");
      return r.body.leases[0].payments;
    };
    const mine = async () => (await payments()).find((x) => x.ref?.incomeId === p.id);
    expect(await mine()).toMatchObject({ amount: 1000, paidBy: "Personal check", receipt: null, asked: null });

    const ask = (body) => as("clerk_t").post(`${url}/requests`).send({ kind: "RECEIPT", ...body });
    expect((await ask({ incomeId: "nope" })).status).toBe(400);
    expect((await ask({ incomeId: p.id })).status).toBe(200);
    expect((await ask({ incomeId: p.id })).status).toBe(400);
    expect((await mine()).asked.status).toBe("PENDING");
    const todo = async () => (await as("clerk_a").get("/api/notifications/needs-attention")).body.todo.filter((t) => /receipt/.test(t.text));
    expect(await todo()).toEqual([expect.objectContaining({ link: `/finances/${base.propertyId}?receipt=${p.id}`, text: expect.stringMatching(/Ana Lopez asked for a receipt for the \$1,000\.00 payment.*requires one when the tenant asks/) })]);

    const made = await as("clerk_a").post("/api/receipts").send({ incomeId: p.id, how: "SEND" });
    expect(made.status).toBe(201);
    expect(await todo()).toEqual([]);
    expect(await mine()).toMatchObject({ asked: { status: "APPROVED" }, receipt: { number: 1, void: null } });
    expect((await ask({ incomeId: p.id })).status).toBe(400);
    expect((await as("clerk_t").get(`${url}/files/receipt/${made.body.id}`)).body.url).toContain(made.body.id);

    // Voided with its payment: the receipt stays, marked void.
    await as("clerk_a").post(`/api/income/${p.id}/void`).send({ reason: "The check bounced" });
    expect((await payments()).find((x) => x.receipt)).toMatchObject({ ref: null, amount: 1000, receipt: { void: { reason: "The check bounced" } } });

    // A payment voided while a request is open closes it.
    await ask({ incomeId: other.id });
    await as("clerk_a").post(`/api/income/${other.id}/void`).send({ reason: "Entered twice" });
    expect((await prisma.portalChange.findMany({ where: { status: "PENDING" } }))).toEqual([]);

    // Someone else's receipt isn't theirs to open.
    const stranger = await prisma.lease.create({ data: { userId: base.userId, propertyId: base.propertyId, startDate: month(-20), endDate: month(-10), monthlyRent: 900, rentDueDay: 1, stage: "SIGNED", status: "EXPIRED" } });
    const theirs = await prisma.paymentReceipt.create({ data: { userId: base.userId, leaseId: stranger.id, number: 99, how: "SEND", text: {}, payment: {}, pdfKey: "x", sentTo: [] } });
    expect((await as("clerk_t").get(`${url}/files/receipt/${theirs.id}`)).status).toBe(404);
  });

  it("voids the receipt with its payment or deposit, and tells the tenants once", async () => {
    await setup("CO");
    const p = await pay({ paidBy: "PERSONAL_CHECK" });
    for (let i = 0; i < 2; i++) await request(app).post("/api/receipts").send({ incomeId: p.id, how: "SEND" });
    await request(app).post(`/api/income/${p.id}/void`).send({ reason: "The check bounced" });
    const mail = await prisma.delivery.findMany({ where: { kind: "RECEIPT_VOID" } });
    expect(mail).toHaveLength(1);
    expect(mail[0].text).toMatch(/Receipt No\. 2[\s\S]*no longer counted as received[\s\S]*The check bounced/);
    expect((await request(app).get(`/api/receipts?incomeId=${p.id}`)).body[0].voided.reason).toBe("The check bounced");
    expect((await preview({ incomeId: p.id })).status).toBe(404);

    const d = await prisma.deposit.create({ data: { ...base, type: "SECURITY", amountHeld: 1000, dateReceived: month(-1) } });
    await request(app).post("/api/receipts").send({ depositId: d.id, how: "PRINT" });
    const v = await request(app).post(`/api/deposits/${d.id}/void`).send({ reason: "Never paid" });
    const kept = await request(app).get(`/api/receipts?voidedDepositId=${v.body.id}`);
    expect(kept.body).toEqual([expect.objectContaining({ number: 3, voided: expect.objectContaining({ reason: "Never paid" }) })]);
    expect((await request(app).post("/api/deposits").send({ paidBy: "CASH", leaseId: lease.id, type: "SECURITY", amountHeld: 900, dateReceived: "2026-12-01" })).status).toBe(201);
  });

  it("refuses a payment with no lease, a correcting entry, and another landlord's", async () => {
    await setup("CO");
    const loose = await pay({ leaseId: null, category: "OTHER" });
    const correcting = await pay({ amount: -50, category: "OTHER" });
    const p = await pay({});
    expect((await preview({ incomeId: loose.id })).status).toBe(409);
    expect((await preview({ incomeId: correcting.id })).status).toBe(409);
    expect((await preview({})).status).toBe(400);
    const made = await request(app).post("/api/receipts").send({ incomeId: p.id, how: "PRINT" });
    signedIn = "clerk_b";
    expect((await preview({ incomeId: p.id })).status).toBe(404);
    expect((await request(app).get(`/api/receipts/${made.body.id}/pdf-url`)).status).toBe(404);
    expect((await request(app).get(`/api/receipts?incomeId=${p.id}`)).body).toEqual([]);
  });

  it("builds a PDF", async () => {
    const buf = await buildReceiptPdf({ title: "Receipt for Payment", facts: [["Amount", "$1.00"]], covered: [["Rent", "$1.00"]], notes: [] }, { number: 1, sign: true });
    expect(buf.subarray(0, 4).toString()).toBe("%PDF");
  });
});
