const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");

// Formal notices (Notifications part 4, 2026-12-12): drafted from the lease,
// sent only on Send, e-mailed as the notice where e-mail delivers it and as a
// courtesy copy elsewhere, paper delivery recorded, the tenant's portal copy
// opened, and everything kept.
const clerkUsers = { clerk_landlord: "landlord@example.com", clerk_ana: "ana@example.com" };
let signedIn = "clerk_landlord";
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
  await prisma.noticeDelivery.deleteMany();
  await prisma.sentNotice.deleteMany();
  await prisma.delivery.deleteMany();
  await prisma.notification.deleteMany();
  await prisma.reminderDone.deleteMany();
  await prisma.emailNoticeAnswer.deleteMany();
  await prisma.tenantNotice.deleteMany();
  await prisma.leaseAddendum.deleteMany();
  await prisma.settlementDelivery.deleteMany();
  await prisma.leaseSettlement.deleteMany();
  await prisma.leaseMoveOut.deleteMany();
  await prisma.income.deleteMany();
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

describe("formal notices", () => {
  let landlord;
  let entity;
  let ana;
  const setup = async (state, leaseData = {}) => {
    const p = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Town", state, zip: "80530" } });
    const { body } = await as("clerk_landlord").post(`/api/properties/${p.id}/portal-link`);
    ana = (await as("clerk_ana").post(`/api/portal/join/${body.link.token}`).send({ firstName: "Ana", lastName: "Lopez", consented: true })).body;
    await prisma.tenant.update({ where: { id: ana.tenantId }, data: { applicationStatus: "APPROVED", email: "ana@example.com" } });
    const l = await prisma.lease.create({ data: { userId: landlord.id, propertyId: p.id, startDate: new Date(day(-40)), endDate: new Date(day(80)), monthlyRent: 1500, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", documentKey: "leases/x/signed.pdf", ...leaseData } });
    await prisma.leaseTenant.create({ data: { leaseId: l.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    return l;
  };
  const base = (l) => `/api/leases/${l.id}/formal-notices`;

  beforeEach(async () => {
    await resetDatabase();
    puts.length = 0;
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC", contactEmail: "owner@example.com" } });
  });
  afterAll(resetDatabase);

  it("offers the place's notices on a signed lease only", async () => {
    const l = await setup("CO");
    expect((await as("clerk_landlord").get(base(l))).body.kinds.map((k) => k.key)).toEqual(["BALANCE", "RENT_INCREASE", "NONRENEWAL"]);
    await prisma.lease.update({ where: { id: l.id }, data: { stage: "DRAFT", documentKey: null } });
    expect((await as("clerk_landlord").get(base(l))).body.kinds).toEqual([]);
    expect((await as("clerk_landlord").post(`${base(l)}/preview`).send({ kind: "BALANCE" })).status).toBe(409);
  });

  it("drafts a statement of what's owed, itemized from Rent Tracker, never a demand", async () => {
    const l = await setup("CO");
    const r = await as("clerk_landlord").post(`${base(l)}/preview`).send({ kind: "BALANCE" });
    expect(r.status).toBe(200);
    expect(r.body.title).toBe("Statement of Amounts Owed");
    expect(r.body.dateLine).toMatch(/^Date notice was sent: /);
    expect(r.body.signoff.join(" ")).not.toMatch(/Date:/);
    expect(r.body.lines.some((x) => /^Rent for /.test(x))).toBe(true);
    expect(r.body.lines.at(-1)).toMatch(/^Total due: \$|^If /);
    expect(r.body.paragraphs.join(" ")).toMatch(/not a notice to move out/);
  });

  it("warns on a rent increase inside a fixed term the schedule doesn't call for, and on a short notice period", async () => {
    const l = await setup("OR");
    const r = await as("clerk_landlord").post(`${base(l)}/preview`).send({ kind: "RENT_INCREASE", newRent: 1600, effectiveOn: day(30) });
    expect(r.body.paragraphs[0]).toBe(`Your monthly rent will change from $1,500.00 to $1,600.00, starting with the rent due on or after ${new Date(`${day(30)}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}.`);
    const w = r.body.warnings.join(" ");
    expect(w).toMatch(/before this fixed-term lease ends/);
    // 30 or 31: the notice counts from today where the property is, the test's day() from UTC.
    // Too late for the date picked: a flag with the earliest start, not a warning.
    expect(r.body.tooLate).toMatchObject({ field: "effectiveOn" });
    expect(r.body.tooLate.text).toMatch(/^Sent today, this is too late for .*90 days' written notice, and this gives 3[01] days\. The earliest start is /);
    expect(w).not.toMatch(/this gives/);
    expect((await as("clerk_landlord").post(`${base(l)}/preview`).send({ kind: "RENT_INCREASE", newRent: 0, effectiveOn: day(30) })).status).toBe(400);
  });

  it("sends: freezes the text and PDF, e-mails each tenant, shows it in the portal until opened, and records the paper delivery once", async () => {
    const l = await setup("CO");
    const sent = await as("clerk_landlord").post(base(l)).send({ kind: "NONRENEWAL", note: "Thank you for renting with us." });
    expect(sent.status).toBe(201);
    expect(puts).toHaveLength(1);
    expect(puts[0].key).toBe(`leases/${l.id}/notices/${sent.body.id}.pdf`);
    const n = sent.body.sent[0];
    expect(n.text.paragraphs.at(-1)).toBe("Thank you for renting with us.");
    // Colorado: a nonrenewal by e-mail is a courtesy copy; the paper delivery is the notice.
    expect(n.deliveries[0].emailCounts).toBe(false);
    const mail = await prisma.delivery.findFirst({ where: { kind: "FORMAL_NOTICE" } });
    expect(mail.toAddress).toBe("ana@example.com");
    expect(mail.text).toMatch(/This e-mail is a copy\. It is also being delivered to you on paper\./);

    let rental = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body;
    expect(rental.notices.map((x) => x.title)).toEqual(["Notice of Nonrenewal"]);
    expect(rental.needsAttention.todo.map((t) => t.kind)).toContain("NOTICE_RECEIVED");
    // The bell and the To do lead to this notice itself (Taylor, 2026-12-14).
    const deliveryId = rental.notices[0].id;
    expect(rental.needsAttention.todo.find((t) => t.kind === "NOTICE_RECEIVED").noticeId).toBe(deliveryId);
    expect((await prisma.notification.findFirst({ where: { kind: "NOTICE_RECEIVED" } })).link).toMatch(new RegExp(`#notice-${deliveryId}$`));
    const pdf = await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}/notices/${rental.notices[0].id}/pdf-url`);
    expect(pdf.body.url).toMatch(/notices/);
    rental = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body;
    expect(rental.needsAttention.todo.map((t) => t.kind)).not.toContain("NOTICE_RECEIVED");
    expect(rental.notices[0].openedAt).toBeTruthy();

    const paper = `${base(l)}/${sent.body.id}/paper`;
    expect((await as("clerk_landlord").post(paper).send({ tenantId: ana.tenantId, method: "CARRIER_PIGEON", on: day(0) })).status).toBe(400);
    expect((await as("clerk_landlord").post(paper).send({ tenantId: ana.tenantId, method: "HAND", on: day(1) })).status).toBe(400);
    const ok = await as("clerk_landlord").post(paper).send({ tenantId: ana.tenantId, method: "HAND", on: day(0) });
    expect(ok.body.sent[0].deliveries[0].paper.method).toBe("HAND");
    expect(ok.body.sent[0].deliveries[0].openedAt).toBeTruthy();
    expect((await as("clerk_landlord").post(paper).send({ tenantId: ana.tenantId, method: "FIRST_CLASS", on: day(0) })).status).toBe(409);
  });

  it("a nonrenewal names the lease's own end, never asked: the current term's end after an automatic renewal", async () => {
    const l = await setup("CO");
    const end = day(60);
    const later = day(425);
    await prisma.lease.update({ where: { id: l.id }, data: { endDate: new Date(end), renewalPeriods: [{ startDate: day(61), endDate: later }] } });
    const g = (await as("clerk_landlord").get(base(l))).body;
    expect(g.nonrenewalEndsOn).toBe(later);
    const r = await as("clerk_landlord").post(`${base(l)}/preview`).send({ kind: "NONRENEWAL", endsOn: day(5) });
    expect(r.body.paragraphs[0]).toMatch(new RegExp(`The lease ends on ${new Date(`${later}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}`));
  });

  it("marks a replaced notice, and the tenant can ask about a notice", async () => {
    const l = await setup("CO");
    const first = await as("clerk_landlord").post(base(l)).send({ kind: "BALANCE" });
    const second = await as("clerk_landlord").post(base(l)).send({ kind: "BALANCE" });
    const log = second.body.sent;
    expect(log.find((n) => n.id === first.body.id).replacedBy).toBeTruthy();
    expect(log.find((n) => n.id === second.body.id).replacedBy).toBe(null);
    const rental = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body;
    expect(rental.notices.find((n) => n.noticeId === first.body.id).replacedBy).toBeTruthy();
    const q = `/api/portal/rentals/${ana.accessId}/leases/${l.id}/questions`;
    expect((await as("clerk_ana").post(q).send({ kind: "NOTICE", ref: "nope", question: "?" })).status).toBe(404);
    const asked = await as("clerk_ana").post(q).send({ kind: "NOTICE", ref: second.body.id, question: "Is the late fee right?" });
    expect(asked.status).toBe(201);
    expect(asked.body.questions[0]).toMatchObject({ kind: "NOTICE", label: expect.stringMatching(/^Statement of Amounts Owed, sent /) });
  });

  it("sends the deposit statement the same way: e-mailed, a delivery on the card, the sent day set, the portal's copy frozen", async () => {
    const l = await setup("CO", { startDate: new Date(day(-400)), endDate: new Date(day(-10)), status: "EXPIRED" });
    await prisma.leaseMoveOut.create({ data: { leaseId: l.id, reason: "TERM_ENDED", movedOutOn: new Date(day(-10)) } });
    const r = await as("clerk_landlord").post(`/api/leases/${l.id}/settlement/send-statement`).send({ timeZone: "America/Denver" });
    expect(r.status).toBe(201);
    expect(r.body.depositReturn.deliveries).toHaveLength(1);
    expect(r.body.depositReturn.deliveries[0]).toMatchObject({ method: "EMAIL", email: "ana@example.com" });
    const log = (await as("clerk_landlord").get(base(l))).body.sent;
    expect(log[0]).toMatchObject({ kind: "DEPOSIT_STATEMENT", kindLabel: "Deposit statement" });
    // Colorado: e-mail counts as delivery of the statement.
    expect(log[0].deliveries[0]).toMatchObject({ emailCounts: true, paperNeeded: true });
    const s = await prisma.leaseSettlement.findUnique({ where: { leaseId: l.id } });
    expect(s.statementSentOn.toISOString().slice(0, 10)).toBe(day(0));
    const rental = (await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}`)).body;
    expect(rental.notices[0].title).toBe("Security Deposit Statement");
  });

  it("a notice e-mail that bounced needs paper, even where e-mail was the delivery, and the landlord is told", async () => {
    const l = await setup("CO", { startDate: new Date(day(-400)), endDate: new Date(day(-10)), status: "EXPIRED" });
    await prisma.leaseMoveOut.create({ data: { leaseId: l.id, reason: "TERM_ENDED", movedOutOn: new Date(day(-10)) } });
    await as("clerk_landlord").post(`/api/leases/${l.id}/settlement/send-statement`).send({ timeZone: "America/Denver" });
    // As if Resend took it; then it reports a bounce.
    await prisma.delivery.updateMany({ where: { kind: "FORMAL_NOTICE" }, data: { status: "SENT", providerId: "p-notice" } });
    const { checkDeliveries } = require("../lib/deliveryStatus");
    expect(await checkDeliveries(new Date(), { lookup: async () => "bounced", pause: 0 })).toMatchObject({ bounced: 1 });
    const d = (await as("clerk_landlord").get(base(l))).body.sent[0].deliveries[0];
    expect(d).toMatchObject({ emailCounts: true, paperNeeded: true, emailFailed: true, emailStatus: "bounced", paper: null });
    const row = await prisma.settlementDelivery.findFirst({ where: { method: "EMAIL" } });
    expect(row.cameBackOn).not.toBeNull();
    expect(row.notes).toMatch(/The e-mail couldn't be delivered\./);
    const n = await prisma.notification.findFirst({ where: { kind: "EMAIL_BOUNCED" } });
    expect(n.title).toBe("The Security Deposit Statement e-mailed to Ana Lopez couldn't be delivered: give it to them on paper, record it on the lease page, and check their e-mail address.");
    expect(n.link).toBe(`/leases/${l.id}#settlement`);
    expect((await prisma.sentNotice.findFirst()).text.dateLine).toMatch(/^Date notice was sent: /);
    // The paper delivery records as usual.
    const paper = await as("clerk_landlord").post(`${base(l)}/${(await prisma.sentNotice.findFirst()).id}/paper`).send({ tenantId: ana.tenantId, method: "HAND", on: day(0) });
    expect(paper.status).toBe(200);
  });

  it("sends the written answer to a tenant's notice once, with nothing on paper to record", async () => {
    const l = await setup("CO", { leaseType: "MONTH_TO_MONTH", endDate: null });
    const portal = `/api/portal/rentals/${ana.accessId}/leases/${l.id}`;
    expect((await as("clerk_ana").post(`${portal}/notices`).send({ everyone: true, givenOn: day(0), moveOutOn: day(90) })).status).toBe(201);
    const n = await prisma.tenantNotice.findFirst();
    const url = `/api/leases/${l.id}/tenant-notices/${n.id}`;
    expect((await as("clerk_landlord").post(`${url}/send-answer`)).status).toBe(409);
    const answered = await as("clerk_landlord").put(`${url}/response`).send({ response: "ACKNOWLEDGED", message: "Thanks for the notice." });
    if (answered.status >= 300) await as("clerk_landlord").put(`${url}/response`).send({ response: "ACCEPTED", message: "Thanks for the notice." });
    const sent = await as("clerk_landlord").post(`${url}/send-answer`);
    expect(sent.status).toBe(201);
    expect(sent.body.notices[0].answerSentAt).toBeTruthy();
    expect((await as("clerk_landlord").post(`${url}/send-answer`)).status).toBe(409);
    const log = (await as("clerk_landlord").get(base(l))).body.sent;
    expect(log[0].text.paragraphs.join(" ")).toMatch(/Thanks for the notice\./);
    expect(log[0].deliveries[0]).toMatchObject({ emailCounts: false, paperNeeded: false });
    expect((await as("clerk_landlord").post(`${base(l)}/${log[0].id}/paper`).send({ tenantId: ana.tenantId, method: "HAND", on: day(0) })).status).toBe(400);
  });

  it("ends a month-to-month tenancy: offered only then, the earliest lawful end, the place's wording, on paper", async () => {
    const fixed = await setup("CA");
    expect((await as("clerk_landlord").get(base(fixed))).body.kinds.map((k) => k.key)).not.toContain("MTM_END");
    await prisma.lease.update({ where: { id: fixed.id }, data: { leaseType: "MONTH_TO_MONTH", endDate: null } });
    const g = (await as("clerk_landlord").get(base(fixed))).body;
    expect(g.kinds.map((k) => k.key)).toContain("MTM_END");
    expect(g.kinds.map((k) => k.key)).not.toContain("NONRENEWAL");
    // Moved in 40 days ago: 30 days' notice in California.
    // Counted from today where the property is; the test's day() counts from UTC.
    expect([day(29), day(30)]).toContain(g.mtm.earliest);
    const r = await as("clerk_landlord").post(`${base(fixed)}/preview`).send({ kind: "MTM_END", endsOn: day(10) });
    expect(r.body.paragraphs.join(" ")).toMatch(/reclaim abandoned personal property/);
    expect(r.body.tooLate).toMatchObject({ field: "endsOn", date: g.mtm.earliest });
    expect(r.body.tooLate.text).toMatch(/too late for .* The earliest lawful end is /);
    expect(r.body.deliveries[0].emailCounts).toBe(false);
    expect(r.body.paper.methods.length).toBeGreaterThan(0);
    const ok = await as("clerk_landlord").post(`${base(fixed)}/preview`).send({ kind: "MTM_END", endsOn: g.mtm.earliest });
    expect(ok.body.tooLate).toBe(null);
  });

  it("prints the wording a statute gives: Connecticut's and Rhode Island's forms, Nevada's and Maine's statements", async () => {
    const mtm = { leaseType: "MONTH_TO_MONTH", endDate: null };
    const preview = async (state) => {
      const l = await setup(state, mtm);
      return (await as("clerk_landlord").post(`${base(l)}/preview`).send({ kind: "MTM_END", endsOn: day(60) })).body;
    };
    const ct = await preview("CT");
    expect(ct.title).toBe("Notice to Quit Possession or Occupancy");
    expect(ct.paragraphs[0]).toMatch(/^I \(or we\) hereby give you notice that you are to quit possession or occupancy of the dwelling unit now occupied by you at 123 Main St, Town, CT 80530, on or before .+ for the following reason: lapse of time\.$/);
    expect(ct.signoff).toContain("Signature: ______________________________");
    expect(ct.signoff.join(" ")).toMatch(/Signed on .+ at _+ \(town\)/);
    expect(ct.warnings.join(" ")).toMatch(/right-to-counsel notice/);
    expect(ct.warnings.join(" ")).not.toMatch(/The statutory form/);

    const ri = await preview("RI");
    expect(ri.title).toBe("Notice of Termination of Tenancy (R.I.G.L. 34-18-37)");
    expect(ri.paragraphs[0]).toMatch(/^You are hereby directed to vacate .+ on the first day after the end of your current rental period, namely .+\.$/);
    expect(ri.paragraphs[1]).toMatch(/^This notice is given for the purpose of terminating your tenancy\./);
    expect(ri.signoff.join(" ")).toMatch(/I certify that I placed in regular U\.S\. mail/);
    expect(ri.warnings.join(" ")).toMatch(/owner's mailing address/);

    expect((await preview("NV")).paragraphs.join(" ")).toMatch(/60 years of age or older .+ 30 more days .+ government shutdown/);
    const me = await preview("ME");
    expect(me.paragraphs).toContain("You have the right to contest this termination in court.");
    expect(me.warnings.join(" ")).not.toMatch(/The notice must include/);
  });

  it("sends the automatic renewal reminder the lease's clause promises, once per term, filled in from the lease", async () => {
    const facts = { renewalTerm: "twelve months", renewalNoticeDays: 30, renewalCancelAddress: "rentals@example.com" };
    // Colorado: 25 to 40 days before the renewal date; e-mail delivers it.
    const l = await setup("CO", { endDate: new Date(day(30)), facts });
    await prisma.leaseClause.create({ data: { leaseId: l.id, title: "Automatic Renewal", bodyText: "x", frozenText: "This Lease renews itself.", group: "TERM", order: 1, sourceTemplateId: "automatic-renewal-co" } });
    expect((await as("clerk_landlord").get(base(l))).body.kinds.map((k) => k.key)).toContain("RENEWAL_REMINDER");
    const { allReminders } = require("../lib/reminders");
    const ending = (await allReminders(landlord.id)).find((i) => i.kind === "LEASE_ENDING" && i.leaseId === l.id);
    expect(ending.send).toEqual({ label: "Send the renewal reminder", link: `/leases/${l.id}?notice=RENEWAL_REMINDER#notices-sent` });

    const p = (await as("clerk_landlord").post(`${base(l)}/preview`).send({ kind: "RENEWAL_REMINDER" })).body;
    expect(p.title).toBe("Reminder: Your Lease Renews Automatically");
    expect(p.paragraphs[0]).toMatch(/^This is a reminder that your lease renews automatically\. Unless notice is given by .+, it renews on .+ for a further term of twelve months\./);
    expect(p.paragraphs[1]).toMatch(/^The rent for the renewal will be \$1,500\.00 a month, due on day 1 of each month/);
    expect(p.paragraphs.join(" ")).toMatch(/written notice to rentals@example\.com/);
    expect(p.paragraphs).toContain("This Lease renews itself.");
    expect(p.deliveries[0]).toMatchObject({ emailCounts: true });
    expect(p.warnings.join(" ")).not.toMatch(/Too early/);
    expect(p.tooLate).toBe(null);

    const sent = await as("clerk_landlord").post(base(l)).send({ kind: "RENEWAL_REMINDER" });
    expect(sent.status).toBe(201);
    expect(sent.body.sent[0].fields).toMatchObject({ termEnds: day(30), reminderKey: "leaseReminder0" });
    // Sent: the lease-ending reminder no longer asks for it.
    const after = (await allReminders(landlord.id)).find((i) => i.kind === "LEASE_ENDING" && i.leaseId === l.id);
    expect(after.send.label).toBe("Send a notice of nonrenewal");
    // The Renewal card shows it sent.
    const card = (await as("clerk_landlord").get(`/api/leases/${l.id}`)).body.renewal.guide.deadlines.find((d) => d.key === "leaseReminder0");
    expect(card).toMatchObject({ sentOn: day(0), passed: false });
    expect((await as("clerk_landlord").post(`${base(l)}/preview`).send({ kind: "RENEWAL_REMINDER" })).body.warnings.join(" ")).toMatch(/already sent/);
  });

  it("a renewal reminder the clause has served in person or by certified mail goes on paper (New York)", async () => {
    const l = await setup("NY", { endDate: new Date(day(60)), facts: { renewalTerm: "one year", renewalNoticeDays: 30 } });
    await prisma.leaseClause.create({ data: { leaseId: l.id, title: "Renewal", bodyText: "x", frozenText: "Renews.", group: "TERM", order: 1, sourceTemplateId: "auto-renewal-ny" } });
    const p = (await as("clerk_landlord").post(`${base(l)}/preview`).send({ kind: "RENEWAL_REMINDER" })).body;
    expect(p.deliveries[0]).toMatchObject({ emailCounts: false });
    expect(p.deliveries[0].why).toMatch(/registered or certified mail/);
    expect(p.paper.methods).toHaveLength(2);
  });

  it("where the e-mail agreement is in place, the e-mail is the notice", async () => {
    const l = await setup("CO", { stage: "DRAFT", documentKey: null });
    await as("clerk_landlord").put(`/api/leases/${l.id}/email-notices`).send({ on: true });
    await prisma.lease.update({ where: { id: l.id }, data: { stage: "SIGNED", documentKey: "leases/x/signed.pdf" } });
    const sent = await as("clerk_landlord").post(base(l)).send({ kind: "RENT_INCREASE", newRent: 1600, effectiveOn: day(120) });
    expect(sent.body.sent[0].deliveries[0].emailCounts).toBe(true);
    const mail = await prisma.delivery.findFirst({ where: { kind: "FORMAL_NOTICE" } });
    expect(mail.text).not.toMatch(/This e-mail is a copy/);
  });
});
