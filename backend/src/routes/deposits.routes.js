const express = require("express");
const prisma = require("../lib/prisma");
const { pickFields } = require("../lib/pickFields");
const { settlementClosed } = require("../lib/settlement");
const { paymentMethodFields } = require("../lib/paymentMethods");
const { closeRequests } = require("../lib/receiptRequests");
const { voidWithPayment, receiptLock, depositRef } = require("../lib/receipts");

// Once the lease's move-out settlement is closed, its deposits are part of
// the frozen record (Taylor, 2026-12-01).
const FROZEN = { error: "This lease's move-out settlement is closed: its deposits can't be changed." };

const REQUIRED_FIELDS = ["leaseId", "type", "amountHeld", "dateReceived"];

const ASSIGNABLE_FIELDS = [
  "amountHeld",
  "dateReceived",
  "storageMethod",
  "status",
  "returnedAmount",
  "returnedDate",
];

const DATE_FIELDS = ["dateReceived", "returnedDate"];

const DEPOSIT_TYPES = ["SECURITY", "PET", "LAST_MONTH"];
const DEPOSIT_STATUSES = ["HELD", "APPLIED", "PARTIALLY_RETURNED", "FULLY_RETURNED", "FORFEITED", "TRANSFERRED"];

function pickAssignableFields(body) {
  return { ...pickFields(body, ASSIGNABLE_FIELDS, DATE_FIELDS), ...paymentMethodFields(body).data };
}

function validateDepositBody(body) {
  const missing = REQUIRED_FIELDS.filter((field) => !body[field]);
  if (missing.length > 0) {
    return `Missing required field(s): ${missing.join(", ")}`;
  }
  if (body.type && !DEPOSIT_TYPES.includes(body.type)) {
    return `Invalid type. Must be one of: ${DEPOSIT_TYPES.join(", ")}`;
  }
  if (body.status && !DEPOSIT_STATUSES.includes(body.status)) {
    return `Invalid status. Must be one of: ${DEPOSIT_STATUSES.join(", ")}`;
  }
  return paymentMethodFields(body, { required: true }).error || null;
}

const includeDeductions = {
  deductions: true,
  additions: { orderBy: { createdAt: "asc" }, include: { addendum: { select: { number: true } } } },
};

// An addendum whose deposit was voided can record the right one.
const unrecord = (addenda) =>
  addenda.map((a) => {
    const { depositRecordedOn, depositPaidBy, depositPaidMethod, ...terms } = a.terms || {};
    return prisma.leaseAddendum.update({ where: { id: a.id }, data: { terms } });
  });

const router = express.Router();

router.post("/", async (req, res) => {
  const validationError = validateDepositBody(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const { leaseId, type } = req.body;

  const lease = await prisma.lease.findUnique({ where: { id: leaseId } });
  if (!lease || lease.userId !== req.currentUser.id) {
    return res.status(400).json({ error: `Lease ${leaseId} not found` });
  }

  const existingDeposit = await prisma.deposit.findUnique({
    where: { leaseId_type: { leaseId, type } },
  });
  if (existingDeposit) {
    return res.status(400).json({ error: `Lease already has a ${type} deposit` });
  }

  const property = await prisma.property.findUnique({ where: { id: lease.propertyId } });

  const deposit = await prisma.deposit.create({
    data: {
      userId: req.currentUser.id,
      entityId: property.entityId,
      propertyId: property.id,
      leaseId,
      type,
      ...pickAssignableFields(req.body),
      amountReceived: req.body.amountHeld,
    },
    include: includeDeductions,
  });

  res.status(201).json(deposit);
});

router.get("/", async (req, res) => {
  const { propertyId, leaseId, type } = req.query;

  const deposits = await prisma.deposit.findMany({
    where: {
      userId: req.currentUser.id,
      ...(propertyId ? { propertyId } : {}),
      ...(leaseId ? { leaseId } : {}),
      ...(type ? { type } : {}),
    },
    include: includeDeductions,
    orderBy: { createdAt: "desc" },
  });

  res.json(deposits);
});

router.get("/voided", async (req, res) => {
  const { leaseId } = req.query;
  if (!leaseId) return res.status(400).json({ error: "leaseId is required" });
  res.json(await prisma.voidedDeposit.findMany({ where: { userId: req.currentUser.id, leaseId: String(leaseId) }, orderBy: { voidedAt: "desc" } }));
});

router.get("/:id", async (req, res) => {
  const deposit = await prisma.deposit.findUnique({
    where: { id: req.params.id },
    include: includeDeductions,
  });

  if (!deposit || deposit.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Deposit not found" });
  }

  res.json(deposit);
});

router.put("/:id", async (req, res) => {
  const paid = paymentMethodFields(req.body);
  if (paid.error) return res.status(400).json({ error: paid.error });
  if (req.body.status && !DEPOSIT_STATUSES.includes(req.body.status)) {
    return res.status(400).json({
      error: `Invalid status. Must be one of: ${DEPOSIT_STATUSES.join(", ")}`,
    });
  }

  const existing = await prisma.deposit.findUnique({
    where: { id: req.params.id },
  });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Deposit not found" });
  }
  if (await settlementClosed(existing.leaseId)) return res.status(409).json(FROZEN);
  if (existing.paidBy && req.body.paidBy !== undefined && !req.body.paidBy) return res.status(400).json({ error: "Choose how it was paid." });

  const data = pickAssignableFields(req.body);
  const locked = await receiptLock(depositRef(existing.id), existing, data, ["amountHeld", "dateReceived", "paidBy", "method"]);
  if (locked) return res.status(409).json({ error: locked });
  // "Keep holding it": it wasn't used for the month the app credited it to.
  if (existing.type === "LAST_MONTH" && req.body.appliesToPeriod === null) data.appliesToPeriod = null;
  // A corrected amount corrects what first came in; what was added since stays.
  if (data.amountHeld !== undefined && existing.amountReceived != null) data.amountReceived = Math.round((Number(existing.amountReceived) + Number(data.amountHeld) - Number(existing.amountHeld)) * 100) / 100;

  const deposit = await prisma.deposit.update({
    where: { id: req.params.id },
    data,
    include: includeDeductions,
  });

  res.json(deposit);
});

// A deposit is voided, never deleted (Taylor, 2026-12-15): the record as it was
// is kept on the lease with why, its receipt voided with it and the tenants told,
// and a right one can be added.
router.post("/:id/void", async (req, res) => {
  const existing = await prisma.deposit.findUnique({
    where: { id: req.params.id },
    include: { ...includeDeductions, paymentReceipts: true },
  });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Deposit not found" });
  }
  if (await settlementClosed(existing.leaseId)) return res.status(409).json(FROZEN);
  const reason = String(req.body?.reason || "").trim().slice(0, 500);
  if (!reason) return res.status(400).json({ error: "Say why the deposit is void." });

  const { paymentReceipts, ...record } = existing;
  const addenda = existing.type === "LAST_MONTH" ? [] : (await prisma.leaseAddendum.findMany({ where: { leaseId: existing.leaseId, kind: existing.type === "PET" ? "PET" : "ADD_TENANT" } })).filter((a) => a.terms?.depositRecordedOn);
  const [voided] = await prisma.$transaction([
    prisma.voidedDeposit.create({
      data: { userId: existing.userId, leaseId: existing.leaseId, type: existing.type, record: JSON.parse(JSON.stringify(record)), receiptIds: paymentReceipts.map((r) => r.id), reason },
    }),
    prisma.deposit.delete({ where: { id: existing.id } }),
    ...unrecord(addenda),
  ]);
  // The deposit's own receipt, and one for each amount added to it.
  for (const id of new Set(paymentReceipts.map((r) => r.depositAdditionId))) await voidWithPayment(paymentReceipts.filter((r) => r.depositAdditionId === id), reason);
  await closeRequests(existing.userId, (c) => c.depositId === existing.id, { reason });

  res.json(voided);
});

// Void one amount added to a deposit: it comes off what's held, and its
// addendum can record the right one.
router.post("/:id/additions/:additionId/void", async (req, res) => {
  const addition = await prisma.depositAddition.findUnique({ where: { id: req.params.additionId }, include: { deposit: true, addendum: true, paymentReceipts: true } });
  if (!addition || addition.depositId !== req.params.id || addition.deposit.userId !== req.currentUser.id) return res.status(404).json({ error: "Payment not found" });
  if (await settlementClosed(addition.deposit.leaseId)) return res.status(409).json(FROZEN);
  const reason = String(req.body?.reason || "").trim().slice(0, 500);
  if (!reason) return res.status(400).json({ error: "Say why the payment is void." });
  if (Number(addition.deposit.amountHeld) + 0.004 < Number(addition.amount)) return res.status(409).json({ error: "The deposit held is less than this payment." });

  const done = await prisma.$transaction(async (tx) => {
    const marked = await tx.depositAddition.updateMany({ where: { id: addition.id, voidedAt: null }, data: { voidedAt: new Date(), voidReason: reason } });
    if (marked.count) await tx.deposit.update({ where: { id: addition.depositId }, data: { amountHeld: { decrement: addition.amount } } });
    return marked.count;
  });
  if (!done) return res.status(409).json({ error: "This payment is already void." });
  if (addition.addendum) await prisma.$transaction(unrecord([addition.addendum]));
  await voidWithPayment(addition.paymentReceipts, reason);
  await closeRequests(addition.deposit.userId, (c) => c.depositAdditionId === addition.id, { reason });
  res.json(await prisma.deposit.findUnique({ where: { id: addition.depositId }, include: includeDeductions }));
});

router.post("/:id/deductions", async (req, res) => {
  const { description, amount } = req.body;

  if (!description || amount === undefined) {
    return res.status(400).json({ error: "Missing required field(s): description, amount" });
  }

  const deposit = await prisma.deposit.findUnique({ where: { id: req.params.id } });
  if (!deposit || deposit.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Deposit not found" });
  }
  if (await settlementClosed(deposit.leaseId)) return res.status(409).json(FROZEN);

  await prisma.depositDeduction.create({
    data: { depositId: deposit.id, description, amount },
  });

  const updatedDeposit = await prisma.deposit.findUnique({
    where: { id: deposit.id },
    include: includeDeductions,
  });

  res.status(201).json(updatedDeposit);
});

router.delete("/:id/deductions/:deductionId", async (req, res) => {
  const deposit = await prisma.deposit.findUnique({ where: { id: req.params.id } });
  if (!deposit || deposit.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Deposit not found" });
  }
  if (await settlementClosed(deposit.leaseId)) return res.status(409).json(FROZEN);

  const deduction = await prisma.depositDeduction.findUnique({
    where: { id: req.params.deductionId },
  });
  if (!deduction || deduction.depositId !== deposit.id) {
    return res.status(404).json({ error: "Deduction not found" });
  }

  await prisma.depositDeduction.delete({ where: { id: deduction.id } });

  res.status(204).send();
});

module.exports = router;
