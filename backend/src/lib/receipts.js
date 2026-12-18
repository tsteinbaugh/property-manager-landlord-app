// A receipt for a tenant's payment (Notifications part 6, Taylor, 2026-12-15;
// docs/notifications.md, "Receipts"). Offered on every payment and deposit on a
// lease, never automatic. E-mailed to every tenant on the lease by default, or
// printed to sign and hand over. The balance still owed is on by default and can be turned off. What the place asks
// for is in receiptRules.js; everything warns, nothing blocks.
const prisma = require("./prisma");
const { buildRentTracker, RENT_TRACKER_INCLUDE } = require("./rentTracker");
const { loadRentTrackerIncomes } = require("./rentTrackerIncomes");
const { chargesForLeases } = require("./tenantCharges");
const { receiptDuty, RULES } = require("./receiptRules");
const { parties } = require("./leaseParties");
const { fullName, money, ymd, longDay } = require("./formalNotices");
const { pdf } = require("./settlementPdf");
const { sendEmail } = require("./mailer");

const METHOD_LABELS = { CASH: "Cash", PERSONAL_CHECK: "Personal check", CASHIERS_CHECK: "Cashier's check", MONEY_ORDER: "Money order", ELECTRONIC: "Electronic", OTHER: "Other" };
const CATEGORY = { RENT: "Rent", PET_RENT: "Pet rent", LATE_FEE: "Late fee" };
const DEPOSIT = { SECURITY: "Security deposit", PET: "Pet deposit", LAST_MONTH: "Last month's rent, paid in advance" };
// Everyone still responsible for the lease gets it (Taylor, 2026-12-15), with one
// who moved out but wasn't released; never a guarantor.
const receiptTenants = (lease) => parties(lease.leaseTenants).filter((lt) => lt.role !== "GUARANTOR" && lt.tenant && !lt.tenant.deleted).map((lt) => lt.tenant);
const cents = (n) => Math.round(Number(n) * 100) / 100;
const monthOf = (d) => new Date(d).toLocaleDateString("en-US", { month: "long", year: "numeric", timeZone: "UTC" });
const howPaid = (p) => {
  const label = METHOD_LABELS[p.paidBy];
  return label ? (p.method ? `${label} (${p.method})` : label) : p.method || null;
};

const LEASE = { ...RENT_TRACKER_INCLUDE, property: { include: { entity: true } }, leaseTenants: { include: { tenant: true } } };

const depositRef = (depositId, additionId = null) => ({ depositId, depositAdditionId: additionId });
// A deposit as the one payment a receipt is about.
function depositPayment(deposit, addition = null) {
  if (!addition) return { ...deposit, amountHeld: deposit.amountReceived ?? deposit.amountHeld };
  return { ...deposit, amountHeld: addition.amount, dateReceived: addition.receivedOn, paidBy: addition.paidBy, method: addition.method, createdAt: addition.createdAt, addedBy: addition.addendum ? `Addendum ${addition.addendum.number}` : "an addendum" };
}

// The payment a receipt is for, owned by this landlord: {income | deposit, lease} or {error, status}.
// `ref` is how its receipts are found. A deposit's own receipt is for what first
// came in; money added to it later has its own (additionId).
async function loadPayment({ incomeId, depositId, additionId }, userId) {
  if ([incomeId, depositId, additionId].filter(Boolean).length !== 1) return { status: 400, error: "Give one payment: incomeId, depositId or additionId" };
  const addition = additionId ? await prisma.depositAddition.findUnique({ where: { id: additionId }, include: { addendum: { select: { number: true } } } }) : null;
  if (additionId && (!addition || addition.voidedAt)) return { status: 404, error: "Payment not found" };
  if (addition) depositId = addition.depositId;
  const row = incomeId
    ? await prisma.income.findUnique({ where: { id: incomeId }, include: { allocations: { orderBy: { period: "asc" } }, maintenanceRequest: { select: { title: true } } } })
    : await prisma.deposit.findUnique({ where: { id: depositId } });
  if (!row || row.userId !== userId || row.deleted) return { status: 404, error: "Payment not found" };
  if (!row.leaseId) return { status: 409, error: "Choose the lease this payment is for first: a receipt goes to that lease's tenants." };
  if (incomeId && !(Number(row.amount) > 0)) return { status: 409, error: "A correcting entry has no receipt." };
  const lease = await prisma.lease.findUnique({ where: { id: row.leaseId }, include: LEASE });
  if (!lease || lease.deleted) return { status: 404, error: "Lease not found" };
  if (incomeId) return { lease, income: row, ref: { incomeId } };
  return { lease, deposit: depositPayment(row, addition), ref: depositRef(depositId, additionId) };
}

async function trackerRows(lease, today) {
  const [incomes, waivers] = await Promise.all([loadRentTrackerIncomes(lease.id), prisma.lateFeeWaiver.findMany({ where: { leaseId: lease.id } })]);
  return buildRentTracker({ lease, incomes, waivers, today: new Date(`${today}T12:00:00Z`) });
}

// What the tenants still owe today: rent and late fees due, and unpaid repair charges.
async function stillOwed(lease, rows, today) {
  const lines = [];
  for (const r of rows.filter((x) => ymd(x.dueDate) <= today)) {
    if (r.rentBalance > 0) lines.push([`Rent for ${monthOf(r.period)}`, cents(r.rentBalance)]);
    if (r.feeBalance > 0) lines.push([`Late fee for ${monthOf(r.period)}`, cents(r.feeBalance)]);
  }
  for (const c of await chargesForLeases([lease.id])) if (c.unpaid > 0) lines.push([c.title, c.unpaid]);
  return { lines, total: cents(lines.reduce((n, [, a]) => n + a, 0)) };
}

// What the payment covered, as [label, amount] lines.
function covered({ income, deposit }, rows) {
  if (deposit) return [[DEPOSIT[deposit.type] + (deposit.addedBy ? `, added by ${deposit.addedBy}` : ""), cents(deposit.amountHeld)]];
  const parts = income.allocations.length ? income.allocations.map((a) => ({ ...a })) : [{ category: income.category, period: income.appliesToPeriod, amount: income.amount }];
  return parts.map((a) => {
    const amount = cents(a.amount);
    if (!CATEGORY[a.category]) return [income.maintenanceRequest?.title || (income.category === "DEPOSIT" ? "Deposit" : income.notes) || "Payment", amount];
    if (!a.period) return [CATEGORY[a.category], amount];
    const due = rows.find((r) => r.period === new Date(a.period).toISOString())?.dueDate;
    return [`${CATEGORY[a.category]} for ${monthOf(a.period)}${due ? ` (due ${longDay(due)})` : ""}`, amount];
  });
}

// Has each tenant agreed to electronic records in the portal? (Their latest answer.)
async function agreedToElectronic(tenantIds) {
  const accesses = await prisma.portalAccess.findMany({ where: { tenantId: { in: tenantIds } }, include: { consents: { orderBy: { at: "desc" }, take: 1 } } });
  return new Set(accesses.filter((a) => a.consents[0]?.consented).map((a) => a.tenantId));
}

const within = (w) => {
  if (!w) return null;
  if (w.inPerson) return `right away if it was paid in person, otherwise ${within(w.otherwise)}`;
  return w.now ? "right away" : `within ${w.days} ${w.business ? "business " : ""}days`;
};

// What a payment is, to the receipt rules.
const kindOf = ({ income, deposit }) => (deposit?.type === "LAST_MONTH" ? "LAST_MONTH" : deposit || income.category === "DEPOSIT" ? "DEPOSIT" : ["RENT", "PET_RENT"].includes(income.category) ? "RENT" : "OTHER");

// Anything but rent still owed on the lease (late fees, repair charges): D.C.
// wants a receipt even for a personal check then.
async function owesOtherCharges(leaseId, today) {
  const lease = await prisma.lease.findUnique({ where: { id: leaseId }, include: LEASE });
  return (await stillOwed(lease, await trackerRows(lease, today), today)).lines.some(([l]) => !l.startsWith("Rent for "));
}

// The receipt's text, who it can go to, and what to know first.
async function draftReceipt(loaded, { balance = true, receivedBy, receiverTitle, today, how = null, replaces = null }) {
  const { lease, income, deposit } = loaded;
  const property = lease.property;
  const entity = property.entity || {};
  const payment = income || deposit;
  const kind = kindOf(loaded);
  const amount = cents(income ? income.amount : deposit.amountHeld);
  const paidOn = ymd(income ? income.date : deposit.dateReceived);
  const duty = receiptDuty(property.state, { method: payment.paidBy, kind, amount, county: property.facts?.county });
  const place = RULES[property.state] || {};
  const rows = await trackerRows(lease, today);
  const owed = await stillOwed(lease, rows, today);
  const tenants = receiptTenants(lease);
  const address = [[property.address1, property.address2].filter(Boolean).join(", "), property.city, [property.state, property.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ");
  const landlordAddress = [entity.mailingStreet, entity.mailingUnit, entity.mailingCity, [entity.mailingState, entity.mailingZip].filter(Boolean).join(" ")].filter(Boolean).join(", ") || entity.mailingAddress || null;
  const paid = howPaid(payment);

  const facts = [
    ["Replaces", replaces ? `Receipt No. ${replaces}` : null],
    ["Received from", tenants.map(fullName).join(", ")],
    ["Property", address],
    ["Date paid", longDay(paidOn)],
    ["Amount", money(amount)],
    ["Paid by", paid],
    ["Landlord", [entity.legalName, landlordAddress].filter(Boolean).join(", ")],
    ["Received by", [receivedBy, receiverTitle].filter(Boolean).join(", ")],
  ].filter(([, v]) => v);
  const notes = [];
  // Massachusetts sets what the receipt for last month's rent says (G.L. c. 186, § 15B(2)(a), read 2026-12-17).
  if (kind === "LAST_MONTH" && place.lastMonthStatements) {
    notes.push("This payment will be applied as rent for the last month of the tenancy.");
    notes.push("The tenant is entitled to interest on this rent payment at the rate of five per cent per year, or the lesser amount of interest received from the bank where it is held.");
    notes.push("At the end of the tenancy, the tenant should give the landlord a forwarding address where that interest may be given or sent.");
  }
  if (kind === "DEPOSIT" && deposit && place.depositHeldAt) {
    if (deposit.storageMethod) facts.push(["Deposit held at", deposit.storageMethod]);
    notes.push("Note any conditions in the home that need repair or correction on this receipt, or give them to the landlord in writing within 5 days of moving in.");
  }
  // While a delivered Notice to Terminate Tenancy is open, every receipt
  // reserves the landlord's rights (Legal Tracker, Taylor, 2026-12-17).
  const reservation = await require("./legalNotices").reservationNote(lease.id, { amount, paidOn, appliedTo: covered(loaded, rows).map(([l]) => l).join(", ") || null });
  if (reservation) notes.push(reservation);
  const text = {
    title: "Receipt for Payment",
    facts,
    covered: covered(loaded, rows).map(([l, a]) => [l, money(a)]),
    ...(balance ? { balance: { asOf: longDay(today), lines: owed.lines.map(([l, a]) => [l, money(a)]), total: money(owed.total) } } : {}),
    notes,
  };

  const agreed = await agreedToElectronic(tenants.map((t) => t.id));
  const recipients = tenants.map((t) => ({ tenantId: t.id, name: fullName(t), email: t.email || null, agreed: agreed.has(t.id) }));
  const warnings = [];
  if (!paid) warnings.push("How it was paid isn't recorded. Add it to the payment so the receipt shows it.");
  if (duty.askMethod && !payment.paidBy) warnings.push("Whether a receipt is required depends on how it was paid.");
  if (duty.required) warnings.push(`${duty.cautious ? "Give" : "The law here requires"} a receipt for this payment${duty.within ? `, ${within(duty.within)}` : ""}. ${duty.text}`);
  else if (duty.onRequest) warnings.push(duty.text);
  if (!balance && owed.total > 0) {
    if (duty.balance === "REQUIRED") warnings.push("The receipt must show late fees, court costs and other charges still owed. Turn the balance on.");
    else if (duty.balance === "ADVISED") warnings.push("A receipt that leaves out an unpaid balance can be taken to show earlier rent was paid. Turn the balance on.");
  }
  if (kind === "DEPOSIT" && deposit && place.depositHeldAt && !deposit.storageMethod) warnings.push("The receipt must say where the deposit will be held. Add it to the deposit first.");
  if (how !== "PRINT" && (duty.required || duty.onRequest)) {
    if (duty.signed) warnings.push("The law here calls for a signed receipt. Print it, sign it and hand it over, even if you also e-mail it.");
    else {
      const no = recipients.filter((r) => r.email && !r.agreed).map((r) => r.name);
      if (no.length) warnings.push(`${no.join(" and ")} ${no.length === 1 ? "hasn't" : "haven't"} agreed to electronic records. Give a paper receipt too.`);
    }
  }
  const noEmail = recipients.filter((r) => !r.email).map((r) => r.name);
  if (how !== "PRINT" && noEmail.length) warnings.push(`${noEmail.join(" and ")} ${noEmail.length === 1 ? "has" : "have"} no e-mail on file. Give ${noEmail.length === 1 ? "them" : "each of them"} a paper receipt.`);
  return { text, warnings, recipients, duty, suggested: recipients.some((r) => r.email) ? "SEND" : "PRINT", payment: { amount, paidOn, paidBy: payment.paidBy || null, method: payment.method || null } };
}

// The text as plain lines, for the e-mail.
function receiptLines(text) {
  return [
    ...text.facts.map(([l, v]) => `${l}: ${v}`),
    "",
    "For:",
    ...text.covered.map(([l, a]) => `${l}: ${a}`),
    ...(text.balance ? ["", `Still owed as of ${text.balance.asOf}:`, ...text.balance.lines.map(([l, a]) => `${l}: ${a}`), `Total still owed: ${text.balance.total}`] : []),
    ...(text.notes.length ? ["", ...text.notes] : []),
  ];
}

function buildReceiptPdf(text, { number, sign = false, generatedAt = new Date(), timeZone = null } = {}) {
  return pdf((doc) => {
    const left = doc.page.margins.left;
    const width = doc.page.width - left - doc.page.margins.right;
    const amountRow = ([label, amount], bold = false) => {
      if (doc.y > doc.page.height - 100) doc.addPage();
      const y = doc.y;
      doc.font(bold ? "Helvetica-Bold" : "Helvetica").text(label, left, y, { width: width - 110 });
      const after = doc.y;
      doc.text(amount, left + width - 100, y, { width: 100, align: "right" });
      doc.x = left;
      doc.y = Math.max(after, doc.y) + 3;
    };
    const heading = (t) => {
      doc.moveDown(0.8);
      doc.font("Helvetica-Bold").text(t, left, doc.y, { width });
      doc.moveDown(0.3);
    };
    doc.font("Helvetica-Bold").fontSize(16).text(text.title, { align: "center" });
    if (number) doc.font("Helvetica").fontSize(11).text(`No. ${number}`, { align: "center" });
    doc.moveDown(1);
    doc.fontSize(12);
    for (const [l, v] of text.facts) {
      doc.font("Helvetica-Bold").text(`${l}: `, { continued: true }).font("Helvetica").text(v);
      doc.moveDown(0.2);
    }
    heading("What this payment was for");
    text.covered.forEach((r) => amountRow(r));
    if (text.balance) {
      heading(`Still owed as of ${text.balance.asOf}`);
      text.balance.lines.forEach((r) => amountRow(r));
      amountRow(["Total still owed", text.balance.total], true);
    }
    doc.font("Helvetica");
    for (const n of text.notes) {
      doc.moveDown(0.6);
      doc.text(n, left, doc.y, { width });
    }
    if (sign) {
      if (doc.y > doc.page.height - 190) doc.addPage();
      doc.moveDown(2.5);
      doc.text("Signature of the person who received the payment: ______________________________", left, doc.y, { width });
      doc.moveDown(1);
      doc.text("Date signed: ____________________", left, doc.y, { width });
    }
  }, { generatedAt, timeZone });
}

// Void one receipt and tell every tenant with an e-mail. False if it's already
// void (a second click can't tell them twice). `payment`: the payment or deposit
// behind it is being voided too.
async function voidReceipt(receipt, reason, { payment = false } = {}) {
  const marked = await prisma.paymentReceipt.updateMany({ where: { id: receipt.id, voidedAt: null }, data: { voidedAt: new Date(), voidReason: reason } });
  if (!marked.count) return false;
  const lease = await prisma.lease.findUnique({ where: { id: receipt.leaseId }, include: LEASE });
  const entity = lease.property.entity || {};
  const fact = (label) => receipt.text.facts.find(([l]) => l === label)?.[1];
  const voidSentTo = [];
  for (const t of receiptTenants(lease).filter((x) => x.email)) {
    const del = await sendEmail({
      to: t.email,
      subject: `Receipt No. ${receipt.number} is void`,
      text: [
        `${entity.legalName || "Your landlord"} voided Receipt No. ${receipt.number}, given ${longDay(receipt.createdAt)} for your ${fact("Amount")} payment dated ${fact("Date paid")}. Please don't rely on it.`,
        ...(payment ? ["The payment is no longer counted as received."] : []),
        "",
        `Reason: ${reason}`,
      ].join("\n"),
      fromName: entity.legalName || null,
      replyTo: entity.contactEmail || undefined,
      kind: "RECEIPT_VOID",
      tenantId: t.id,
      leaseId: lease.id,
    });
    voidSentTo.push({ tenantId: t.id, name: fullName(t), email: t.email, deliveryId: del.id });
  }
  await prisma.paymentReceipt.update({ where: { id: receipt.id }, data: { voidSentTo } });
  return true;
}

// The receipt that counts for a voided payment or deposit goes with it. Older
// ones were already replaced, so the tenants hear once.
async function voidWithPayment(receipts, reason) {
  const live = receipts.filter((r) => !r.voidedAt).sort((a, b) => b.number - a.number);
  if (live[0]) await voidReceipt(live[0], reason, { payment: true });
}

// What a receipt says can't change under it (Taylor, 2026-12-15): once one is out,
// the payment's amount, date, what it was for and how it was paid are locked; a
// wrong one is voided and recorded again. The refusal's text, or null.
async function receiptLock(where, existing, data, fields) {
  const same = (a, b) => {
    if (a == null || b == null) return (a ?? null) === (b ?? null);
    return a instanceof Date || b instanceof Date ? ymd(a) === ymd(b) : typeof a === "object" || typeof b === "number" ? Number(a) === Number(b) : String(a) === String(b);
  };
  if (fields.every((f) => data[f] === undefined || same(existing[f], data[f]))) return null;
  const live = await prisma.paymentReceipt.findFirst({ where: { ...where, voidedAt: null }, orderBy: { number: "desc" } });
  return live ? `Receipt No. ${live.number} was given for this payment, so its amount, date and how it was paid can't change. Void the payment and record it again.` : null;
}

module.exports = { covered, howPaid, depositRef, depositPayment, kindOf, owesOtherCharges, CATEGORY, DEPOSIT, receiptLock, LEASE, receiptTenants, loadPayment, draftReceipt, receiptLines, buildReceiptPdf, voidReceipt, voidWithPayment };
