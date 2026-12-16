const express = require("express");
const { parties } = require("../lib/leaseParties");
const crypto = require("crypto");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { pickFields } = require("../lib/pickFields");
const { SPEC_LINK_FIELDS, validateSpecLinks } = require("../lib/validateSpecLinks");
const { chargeView, chargeError } = require("../lib/tenantCharges");
const { paymentMethodFields } = require("../lib/paymentMethods");
const { settlementClosed } = require("../lib/settlement");

const REQUIRED_FIELDS = ["propertyId", "title"];

const SPEC_LINK_FIELD_NAMES = SPEC_LINK_FIELDS.map((f) => f.field);

const ASSIGNABLE_FIELDS = [
  "tenantId",
  "vendorId",
  ...SPEC_LINK_FIELD_NAMES,
  "title",
  "description",
  "reportedBy",
  "reportedDate",
  "status",
  "estimatedCost",
  "actualCost",
  "notes",
];

const DATE_FIELDS = ["reportedDate"];

const MAINTENANCE_STATUSES = ["OPEN", "IN_PROGRESS", "CLOSED"];

function pickAssignableFields(body) {
  return pickFields(body, ASSIGNABLE_FIELDS, DATE_FIELDS);
}

function validateRequestBody(body) {
  const missing = REQUIRED_FIELDS.filter((field) => !body[field]);
  if (missing.length > 0) {
    return `Missing required field(s): ${missing.join(", ")}`;
  }
  if (body.status && !MAINTENANCE_STATUSES.includes(body.status)) {
    return `Invalid status. Must be one of: ${MAINTENANCE_STATUSES.join(", ")}`;
  }
  return null;
}

// With the request's own files and the expenses bought for it (Taylor, 2026-12-04).
const includeStatusChanges = {
  statusChanges: { orderBy: { changedAt: "asc" } },
  documents: { orderBy: { createdAt: "asc" }, select: { id: true, fileName: true, createdAt: true, fromTenant: true } },
  expenses: { where: { deleted: false }, orderBy: { date: "asc" }, select: { id: true, date: true, amount: true, payee: true, category: true, documents: { select: { id: true, fileName: true } } } },
  settlementCharges: { select: { id: true, settlement: { select: { leaseId: true, closedAs: true } } } },
  chargePayments: { where: { deleted: false }, orderBy: { date: "asc" } },
  chargeLease: { select: { id: true, startDate: true, endDate: true, leaseTenants: { where: { role: { not: "GUARANTOR" } }, select: { leftOn: true, released: true, tenant: { select: { firstName: true, lastName: true } } } } } },
};

// The request with its charge to a lease's tenants worked out (2026-12-05).
function withCharge(request) {
  if (!request) return request;
  const { chargePayments, chargeLease, ...rest } = request;
  const charge = chargeView(request);
  return {
    ...rest,
    tenantCharge: charge && {
      ...charge,
      tenants: parties(chargeLease?.leaseTenants || []).map((lt) => `${lt.tenant.firstName} ${lt.tenant.lastName}`.trim()),
      leaseStart: chargeLease?.startDate || null,
      leaseEnd: chargeLease?.endDate || null,
    },
  };
}

const ALLOWED_DOCUMENT_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const sanitizeFileName = (fileName) => fileName.replace(/[^a-zA-Z0-9.\-_]/g, "_");

async function findOwnedRequest(id, userId) {
  const request = await prisma.maintenanceRequest.findUnique({ where: { id } });
  return request && request.userId === userId ? request : null;
}

function createMaintenanceRequestsRoutes({ r2 = defaultR2 } = {}) {
const router = express.Router();

router.post("/", async (req, res) => {
  const validationError = validateRequestBody(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const { propertyId, tenantId, vendorId } = req.body;

  const property = await prisma.property.findUnique({ where: { id: propertyId } });
  if (!property || property.userId !== req.currentUser.id) {
    return res.status(400).json({ error: `Property ${propertyId} not found` });
  }
  if (property.archived) {
    return res.status(400).json({ error: "Property is archived — unarchive it before adding new records" });
  }

  if (tenantId) {
    const tenant = await prisma.tenant.findUnique({ where: { id: tenantId } });
    if (!tenant || tenant.userId !== req.currentUser.id || tenant.propertyId !== propertyId) {
      return res.status(400).json({ error: `Tenant ${tenantId} not found` });
    }
  }

  if (vendorId) {
    const vendor = await prisma.vendor.findUnique({ where: { id: vendorId } });
    if (!vendor || vendor.userId !== req.currentUser.id) {
      return res.status(400).json({ error: `Vendor ${vendorId} not found` });
    }
  }

  const specLinkError = await validateSpecLinks(req.body, req.currentUser.id, propertyId);
  if (specLinkError) {
    return res.status(400).json({ error: specLinkError });
  }

  const data = pickAssignableFields(req.body);

  const request = await prisma.maintenanceRequest.create({
    data: {
      userId: req.currentUser.id,
      entityId: property.entityId,
      propertyId,
      ...data,
      statusChanges: {
        create: { toStatus: data.status || "OPEN" },
      },
    },
    include: includeStatusChanges,
  });

  res.status(201).json(withCharge(request));
});

router.get("/", async (req, res) => {
  const { propertyId, tenantId, vendorId, status, deleted } = req.query;

  // Same archived-property hiding as tenants/leases lists — cross-property hub view only.
  // `deleted` — same 3-mode convention (absent = active, "true" = only deleted, "all" = both —
  // "all" also bypasses the archived-property hide, same reasoning as tenants.routes.js).
  const requests = await prisma.maintenanceRequest.findMany({
    where: {
      userId: req.currentUser.id,
      ...(propertyId ? { propertyId } : deleted === "all" ? {} : { property: { archived: false } }),
      ...(tenantId ? { tenantId } : {}),
      ...(vendorId ? { vendorId } : {}),
      ...(status ? { status } : {}),
      ...(deleted === "all" ? {} : { deleted: deleted === "true" }),
    },
    include: includeStatusChanges,
    orderBy: { createdAt: "desc" },
  });

  res.json(requests.map(withCharge));
});

router.get("/:id", async (req, res) => {
  const request = await prisma.maintenanceRequest.findUnique({
    where: { id: req.params.id },
    include: includeStatusChanges,
  });

  if (!request || request.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Maintenance request not found" });
  }

  res.json(withCharge(request));
});

router.put("/:id", async (req, res) => {
  if (req.body.status && !MAINTENANCE_STATUSES.includes(req.body.status)) {
    return res.status(400).json({
      error: `Invalid status. Must be one of: ${MAINTENANCE_STATUSES.join(", ")}`,
    });
  }

  const existing = await prisma.maintenanceRequest.findUnique({
    where: { id: req.params.id },
  });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Maintenance request not found" });
  }

  const specLinkError = await validateSpecLinks(req.body, req.currentUser.id, existing.propertyId);
  if (specLinkError) {
    return res.status(400).json({ error: specLinkError });
  }

  const data = pickAssignableFields(req.body);
  const statusChanged = data.status && data.status !== existing.status;

  const request = await prisma.maintenanceRequest.update({
    where: { id: req.params.id },
    data: {
      ...data,
      ...(statusChanged
        ? { statusChanges: { create: { fromStatus: existing.status, toStatus: data.status } } }
        : {}),
    },
    include: includeStatusChanges,
  });

  // A request from the portal: its tenant hears the new status (part 2, 2026-12-11),
  // in the portal's words. Each status change once.
  if (statusChanged && existing.portalAccessId && !existing.deleted) {
    const { notifyTenantAccess } = require("../lib/notifications");
    const WORD = { OPEN: "received", IN_PROGRESS: "being worked on", CLOSED: "done" };
    await notifyTenantAccess(existing.portalAccessId, {
      kind: "REPAIR_UPDATED",
      title: `Your repair request "${existing.title}" is ${WORD[data.status] || data.status.toLowerCase()}.`,
      link: (a) => `/portal/rentals/${a.id}/repairs`,
      dedupeKey: `repair:${existing.id}:${request.statusChanges?.[request.statusChanges.length - 1]?.id || data.status}`,
    });
  }

  res.json(withCharge(request));
});

router.delete("/:id", async (req, res) => {
  const existing = await prisma.maintenanceRequest.findUnique({
    where: { id: req.params.id },
  });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Maintenance request not found" });
  }

  // Soft delete — see tenants.routes.js's DELETE handler for the full reasoning. Also
  // preserves the request's MaintenanceStatusChange audit trail, which a real delete would
  // have cascade-destroyed.
  await prisma.maintenanceRequest.update({
    where: { id: req.params.id },
    data: { deleted: true, deletedAt: new Date() },
  });

  res.status(204).send();
});

router.post("/:id/restore", async (req, res) => {
  const existing = await prisma.maintenanceRequest.findUnique({ where: { id: req.params.id } });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Maintenance request not found" });
  }
  if (!existing.deleted) {
    return res.status(400).json({ error: "Maintenance request is not deleted" });
  }

  const request = await prisma.maintenanceRequest.update({
    where: { id: req.params.id },
    data: { deleted: false, deletedAt: null },
    include: includeStatusChanges,
  });

  res.json(withCharge(request));
});

// The request's own files (an invoice, an estimate, photos), same presigned
// R2 pattern as expense receipts.
router.get("/:id/documents", async (req, res) => {
  const request = await findOwnedRequest(req.params.id, req.currentUser.id);
  if (!request) return res.status(404).json({ error: "Maintenance request not found" });
  res.json(await prisma.maintenanceRequestDocument.findMany({ where: { maintenanceRequestId: request.id }, orderBy: { createdAt: "desc" } }));
});

router.post("/:id/documents/upload-url", async (req, res) => {
  const { fileName, contentType } = req.body;
  if (!fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): fileName, contentType" });
  if (!ALLOWED_DOCUMENT_TYPES.includes(contentType)) return res.status(400).json({ error: `contentType must be one of: ${ALLOWED_DOCUMENT_TYPES.join(", ")}` });
  const request = await findOwnedRequest(req.params.id, req.currentUser.id);
  if (!request) return res.status(404).json({ error: "Maintenance request not found" });
  const key = `maintenance-requests/${request.id}/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
  res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
});

router.post("/:id/documents/confirm", async (req, res) => {
  const { key, fileName } = req.body;
  if (!key || !fileName) return res.status(400).json({ error: "Missing required field(s): key, fileName" });
  const request = await findOwnedRequest(req.params.id, req.currentUser.id);
  if (!request) return res.status(404).json({ error: "Maintenance request not found" });
  if (!key.startsWith(`maintenance-requests/${request.id}/`)) return res.status(400).json({ error: "Key does not belong to this maintenance request" });
  res.status(201).json(await prisma.maintenanceRequestDocument.create({ data: { maintenanceRequestId: request.id, fileName, documentKey: key } }));
});

router.get("/:id/documents/:documentId/download-url", async (req, res) => {
  const request = await findOwnedRequest(req.params.id, req.currentUser.id);
  if (!request) return res.status(404).json({ error: "Maintenance request not found" });
  const doc = await prisma.maintenanceRequestDocument.findUnique({ where: { id: req.params.documentId } });
  if (!doc || doc.maintenanceRequestId !== request.id) return res.status(404).json({ error: "Document not found" });
  res.json({ downloadUrl: await r2.getDownloadUrl(doc.documentKey, doc.fileName) });
});

router.delete("/:id/documents/:documentId", async (req, res) => {
  const request = await findOwnedRequest(req.params.id, req.currentUser.id);
  if (!request) return res.status(404).json({ error: "Maintenance request not found" });
  const doc = await prisma.maintenanceRequestDocument.findUnique({ where: { id: req.params.documentId } });
  if (!doc || doc.maintenanceRequestId !== request.id) return res.status(404).json({ error: "Document not found" });
  await r2.deleteObject(doc.documentKey);
  await prisma.maintenanceRequestDocument.delete({ where: { id: doc.id } });
  res.status(204).send();
});

// Charging the repair to a current lease's tenants (Taylor, 2026-12-05): the
// charge lives on this request; payments toward it are Income rows. Whatever
// is unpaid at move-out goes on that tenancy's Settlement card.
const sendRequest = async (res, id, status = 200) => res.status(status).json(withCharge(await prisma.maintenanceRequest.findUnique({ where: { id }, include: includeStatusChanges })));

// The leases a repair can be charged to: the property's signed leases that
// haven't settled, newest first.
router.get("/:id/chargeable-leases", async (req, res) => {
  const request = await findOwnedRequest(req.params.id, req.currentUser.id);
  if (!request) return res.status(404).json({ error: "Maintenance request not found" });
  const leases = await prisma.lease.findMany({
    where: { propertyId: request.propertyId, userId: req.currentUser.id, deleted: false, stage: { not: "DRAFT" }, OR: [{ settlement: null }, { settlement: { closedAs: null } }] },
    include: { leaseTenants: { where: { role: { not: "GUARANTOR" } }, include: { tenant: { select: { firstName: true, lastName: true } } } } },
    orderBy: { startDate: "desc" },
  });
  res.json(leases.map((l) => ({ leaseId: l.id, startDate: l.startDate, endDate: l.endDate, tenants: parties(l.leaseTenants).map((lt) => `${lt.tenant.firstName} ${lt.tenant.lastName}`.trim()) })));
});

router.put("/:id/tenant-charge", async (req, res) => {
  const request = await findOwnedRequest(req.params.id, req.currentUser.id);
  if (!request || request.deleted) return res.status(404).json({ error: "Maintenance request not found" });
  const { leaseId, chargedOn } = req.body || {};
  const amount = Number(req.body?.amount ?? request.actualCost ?? request.estimatedCost);
  const lease = await prisma.lease.findUnique({ where: { id: leaseId || request.chargeLeaseId || "" } });
  const error = chargeError({ request, lease, amount, chargedOn });
  if (error) return res.status(error === "Lease not found" ? 404 : 400).json({ error });
  if (await settlementClosed(lease.id)) return res.status(409).json({ error: "That lease's move-out settlement is closed." });
  if (request.chargeLeaseId && request.chargeLeaseId !== lease.id && (await prisma.income.count({ where: { maintenanceRequestId: request.id, deleted: false } }))) {
    return res.status(409).json({ error: "Payments are recorded toward this charge, so it can't move to another lease." });
  }
  await prisma.maintenanceRequest.update({
    where: { id: request.id },
    data: { chargeLeaseId: lease.id, chargeAmount: Math.round(amount * 100) / 100, chargedOn: chargedOn ? new Date(String(chargedOn).slice(0, 10)) : request.chargedOn || new Date(new Date().toISOString().slice(0, 10)) },
  });
  await sendRequest(res, request.id);
});

router.delete("/:id/tenant-charge", async (req, res) => {
  const request = await findOwnedRequest(req.params.id, req.currentUser.id);
  if (!request || request.deleted) return res.status(404).json({ error: "Maintenance request not found" });
  if (!request.chargeLeaseId) return res.status(404).json({ error: "This repair isn't charged to anyone." });
  if (await prisma.income.count({ where: { maintenanceRequestId: request.id, deleted: false } })) return res.status(409).json({ error: "Payments are recorded toward this charge. Void them first (under Finances) to remove it." });
  if (await settlementClosed(request.chargeLeaseId)) return res.status(409).json({ error: "That lease's move-out settlement is closed." });
  await prisma.maintenanceRequest.update({ where: { id: request.id }, data: { chargeLeaseId: null, chargeAmount: null, chargedOn: null } });
  await sendRequest(res, request.id);
});

// A payment toward the charge: an Income row (category OTHER) on the lease.
router.post("/:id/tenant-charge/payments", async (req, res) => {
  const request = await findOwnedRequest(req.params.id, req.currentUser.id);
  if (!request || request.deleted) return res.status(404).json({ error: "Maintenance request not found" });
  if (!request.chargeLeaseId) return res.status(409).json({ error: "Charge the repair to a lease first." });
  const amount = Number(req.body?.amount);
  const date = String(req.body?.date || "").slice(0, 10);
  const paid = paymentMethodFields(req.body || {}, { required: true });
  if (paid.error) return res.status(400).json({ error: paid.error });
  if (!(amount > 0)) return res.status(400).json({ error: "A payment needs an amount over $0." });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(date) || Number.isNaN(new Date(date).getTime())) return res.status(400).json({ error: "date must be a date" });
  if (await settlementClosed(request.chargeLeaseId)) return res.status(409).json({ error: "That lease's move-out settlement is closed: record the payment on the Settlement card." });
  await prisma.income.create({
    data: {
      userId: request.userId,
      entityId: request.entityId,
      propertyId: request.propertyId,
      leaseId: request.chargeLeaseId,
      category: "OTHER",
      amount: Math.round(amount * 100) / 100,
      date: new Date(date),
      ...paid.data,
      notes: req.body?.notes ? String(req.body.notes).trim() : `Toward the charge for: ${request.title}`,
      maintenanceRequestId: request.id,
    },
  });
  await sendRequest(res, request.id, 201);
});

// The open move-out settlements on the request's property, so the repair can
// be charged to the former tenant (Taylor, 2026-12-04).
async function openSettlementLeases(propertyId, userId) {
  return prisma.lease.findMany({
    where: { propertyId, userId, deleted: false, moveOut: { isNot: null }, OR: [{ settlement: null }, { settlement: { closedAs: null } }] },
    include: { moveOut: { select: { movedOutOn: true } }, leaseTenants: { where: { role: { not: "GUARANTOR" } }, include: { tenant: { select: { firstName: true, lastName: true } } } } },
    orderBy: { startDate: "desc" },
  });
}
const leaseOption = (l) => ({ leaseId: l.id, movedOutOn: l.moveOut?.movedOutOn || null, tenants: parties(l.leaseTenants).map((lt) => `${lt.tenant.firstName} ${lt.tenant.lastName}`.trim()) });

router.get("/:id/open-settlements", async (req, res) => {
  const request = await findOwnedRequest(req.params.id, req.currentUser.id);
  if (!request) return res.status(404).json({ error: "Maintenance request not found" });
  res.json((await openSettlementLeases(request.propertyId, req.currentUser.id)).map(leaseOption));
});

// Charge the repair to a former tenant: a charge on the lease's open
// settlement, linked to this request. The amount defaults to the actual cost,
// else the estimate; the landlord can lower it (only part may be the tenant's).
router.post("/:id/settlement-charge", async (req, res) => {
  const request = await findOwnedRequest(req.params.id, req.currentUser.id);
  if (!request || request.deleted) return res.status(404).json({ error: "Maintenance request not found" });
  const leases = await openSettlementLeases(request.propertyId, req.currentUser.id);
  const { leaseId, description } = req.body || {};
  const lease = leaseId ? leases.find((l) => l.id === leaseId) : leases.length === 1 ? leases[0] : null;
  if (!leases.length) return res.status(409).json({ error: "No lease on this property has an open move-out settlement." });
  if (!lease) return res.status(400).json({ error: "Pick which former tenants' settlement to charge." });
  const amount = Number(req.body?.amount ?? request.actualCost ?? request.estimatedCost);
  if (!(amount > 0)) return res.status(400).json({ error: "Enter the amount to charge." });
  const s = await prisma.leaseSettlement.upsert({ where: { leaseId: lease.id }, create: { leaseId: lease.id }, update: {} });
  if (await prisma.settlementCharge.findFirst({ where: { settlementId: s.id, maintenanceRequestId: request.id } })) return res.status(409).json({ error: "This repair is already charged on that settlement." });
  await prisma.settlementCharge.create({ data: { settlementId: s.id, description: (description || request.title).trim(), amount, maintenanceRequestId: request.id } });
  res.status(201).json(withCharge(await prisma.maintenanceRequest.findUnique({ where: { id: request.id }, include: includeStatusChanges })));
});

return router;
}

module.exports = createMaintenanceRequestsRoutes;
