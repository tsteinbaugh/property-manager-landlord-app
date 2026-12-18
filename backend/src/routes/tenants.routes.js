const express = require("express");
const { STATE_CODES } = require("../lib/factCatalog");
const { METHODS } = require("../lib/moveOut");
const crypto = require("crypto");
const prisma = require("../lib/prisma");
const { decideRequest } = require("../lib/portalDetails");
const { applyForwardingParts } = require("../lib/address");
const { pickFields } = require("../lib/pickFields");
const defaultR2 = require("../lib/r2");

// A tenant's request from the portal, in their words, for the answer's notification.
const REQUEST_WHAT_TENANT = {
  NAME: "your request to change your name",
  BIRTH_DATE: "your request to change your date of birth",
  OCCUPANT_ADD: "your request to add someone to the household",
  OCCUPANT_REMOVE: "your request to remove someone from the household",
  PET_ADD: "your request to add a pet",
  PET_REMOVE: "your request to remove a pet",
  RECEIPT: "your request for a receipt",
  RENT_REMINDERS_STOP: "your request to stop rent reminders",
};

const REQUIRED_FIELDS = ["firstName", "lastName", "propertyId"];

// What the tenant page loads, and gets back after a save.
const TENANT_DETAIL_INCLUDE = {
  previousTenant: { select: { id: true, firstName: true, lastName: true, propertyId: true, property: { select: { name: true, address1: true } } } },
  nextTenants: { select: { id: true, firstName: true, lastName: true, propertyId: true, property: { select: { name: true, address1: true } } } },
  property: { select: { state: true, name: true, address1: true } },
  // Tenant portal (2026-12-08): connected or not, how, and the latest e-consent answer.
  portalAccess: { select: { id: true, how: true, connectedAt: true, disabledAt: true, intake: true, user: { select: { email: true } }, consents: { orderBy: { at: "desc" } } } },
  // What the tenant changed or asked for in the portal (part 3, 2026-12-09), newest first.
  portalChanges: { where: { status: { not: "WITHDRAWN" } }, orderBy: { createdAt: "desc" }, take: 50 },
};

const ASSIGNABLE_FIELDS = [
  "firstName",
  "lastName",
  "phone",
  "phoneTexts",
  "email",
  "primaryLanguage",
  "primaryLanguageOther",
  "dateOfBirth",
  "applicationStatus",
  "idVerified",
  "creditCheckStatus",
  "creditCheckDate",
  "backgroundCheckStatus",
  "backgroundCheckDate",
  "employer",
  "employmentStatus",
  "monthlyIncome",
  "isStudent",
  "isServicemember",
  "nonresidentAlien",
  "emergencyContactName",
  "emergencyContactPhone",
  "emergencyContactPhoneTexts",
  "emergencyContactRelation",
  "emergencyContactAddress",
  "emergencyContactIsDeathContact",
  "deathContact",
  "mailingAddress",
  "mailingStreet",
  "mailingUnit",
  "mailingCity",
  "mailingState",
  "mailingZip",
  "emergencyContactStreet",
  "emergencyContactUnit",
  "emergencyContactCity",
  "emergencyContactState",
  "emergencyContactZip",
  "petCaretaker",
  "hasPets",
  "forwardingAddress",
  "forwardingStreet",
  "forwardingUnit",
  "forwardingCity",
  "forwardingState",
  "forwardingZip",
  "currentState",
  "depositReturnMethod",
  "depositReturnDetails",
  "rentersInsuranceInsurer",
  "rentersInsurancePolicyNumber",
  "rentersInsuranceCoverageAmount",
  "rentersInsuranceExpirationDate",
  "rentersInsuranceLandlordAdditionalInsured",
  "rentersInsuranceCertificateOnFile",
];

const DATE_FIELDS = ["dateOfBirth", "creditCheckDate", "backgroundCheckDate", "rentersInsuranceExpirationDate"];

const APPLICATION_STATUSES = ["PENDING", "APPROVED", "REJECTED"];
const DOCUMENT_CATEGORIES = ["CREDIT_REPORT", "BACKGROUND_CHECK", "INCOME_VERIFICATION", "ID"];
const ALLOWED_DOCUMENT_TYPES = ["application/pdf", "image/jpeg", "image/png"];

function pickAssignableFields(body) {
  return pickFields(body, ASSIGNABLE_FIELDS, DATE_FIELDS);
}

// Where the tenant went after move-out (2026-12-01).
function moveOutFieldError(body) {
  if (body.currentState) {
    body.currentState = String(body.currentState).trim().toUpperCase();
    if (!STATE_CODES.includes(body.currentState)) return "currentState must be a two-letter state or territory code";
  }
  if (body.depositReturnMethod && !METHODS.includes(body.depositReturnMethod)) return `depositReturnMethod must be one of: ${METHODS.join(", ")}`;
  return null;
}

// A primary language is one from lib/languages.js, or blank.
const languageError = (body) => (body.primaryLanguage != null && body.primaryLanguage !== "" && !require("../lib/languages").isLanguage(body.primaryLanguage) ? "primaryLanguage must be one from the language list" : null);

function validateTenantBody(body) {
  const moveOutError = moveOutFieldError(body);
  if (moveOutError) return moveOutError;
  if (languageError(body)) return languageError(body);
  const missing = REQUIRED_FIELDS.filter((field) => !body[field]);
  if (missing.length > 0) {
    return `Missing required field(s): ${missing.join(", ")}`;
  }
  if (body.applicationStatus && !APPLICATION_STATUSES.includes(body.applicationStatus)) {
    return `Invalid applicationStatus. Must be one of: ${APPLICATION_STATUSES.join(", ")}`;
  }
  return null;
}

function sanitizeFileName(fileName) {
  return fileName.replace(/[^a-zA-Z0-9.\-_]/g, "_");
}

async function findOwnedTenant(id, userId) {
  const tenant = await prisma.tenant.findUnique({ where: { id } });
  if (!tenant || tenant.userId !== userId) return null;
  return tenant;
}

function createTenantsRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router();

  router.post("/", async (req, res) => {
    const validationError = validateTenantBody(req.body) || applyForwardingParts(req.body);
    if (validationError) {
      return res.status(400).json({ error: validationError });
    }

    const { propertyId } = req.body;

    const property = await prisma.property.findUnique({ where: { id: propertyId } });
    if (!property || property.userId !== req.currentUser.id) {
      return res.status(400).json({ error: `Property ${propertyId} not found` });
    }
    if (property.archived) {
      return res.status(400).json({ error: "Property is archived — unarchive it before adding new records" });
    }

    // Optional "copy details from an existing tenant" link (e.g. Tim moves from one property
    // you own to another) — a pointer for traceability only, not a live reference to copy
    // fields from server-side; the frontend pre-fills the form itself before submitting.
    // Deliberately not filtered by `deleted` — the whole point is being able to link back to
    // a tenant even if their old record was itself soft-deleted.
    let previousTenantId;
    if (req.body.previousTenantId) {
      const previousTenant = await prisma.tenant.findUnique({ where: { id: req.body.previousTenantId } });
      if (!previousTenant || previousTenant.userId !== req.currentUser.id) {
        return res.status(400).json({ error: `Tenant ${req.body.previousTenantId} not found` });
      }
      previousTenantId = previousTenant.id;
    }

    const tenant = await prisma.tenant.create({
      data: {
        userId: req.currentUser.id,
        propertyId,
        ...(previousTenantId ? { previousTenantId } : {}),
        ...pickAssignableFields(req.body),
      },
    });

    res.status(201).json(tenant);
  });

  router.get("/", async (req, res) => {
    const { propertyId, deleted } = req.query;

    // Cross-property hub view (no propertyId) hides tenants whose property is archived,
    // same as the property itself is hidden from PropertiesPage — a live filter via the
    // relation, not a stored flag, so unarchiving instantly restores visibility here too.
    // A property-scoped request (propertyId given, e.g. from that property's own detail
    // page) always shows its tenants regardless of archived status.
    //
    // `deleted` is a separate, independent flag from the property's own archived status —
    // absent = active only (default), "true" = only soft-deleted ones (the "View deleted"
    // digging view), "all" = both (used by the "copy from an existing tenant" picker, which
    // needs to find someone regardless of status). "all" also bypasses the archived-property
    // hide above — the whole point of that mode is finding a tenant no matter why they'd
    // otherwise be hidden, which includes their property having been archived (e.g. Tim, at
    // 123 Oak, after it's archived).
    const tenants = await prisma.tenant.findMany({
      where: {
        userId: req.currentUser.id,
        ...(propertyId ? { propertyId } : deleted === "all" ? {} : { property: { archived: false } }),
        ...(deleted === "all" ? {} : { deleted: deleted === "true" }),
      },
      orderBy: { createdAt: "desc" },
      include: { portalAccess: { select: { disabledAt: true } } },
    });

    res.json(tenants);
  });

  router.get("/:id", async (req, res) => {
    const tenant = await prisma.tenant.findUnique({
      where: { id: req.params.id },
      include: TENANT_DETAIL_INCLUDE,
    });
    if (!tenant || tenant.userId !== req.currentUser.id) {
      return res.status(404).json({ error: "Tenant not found" });
    }
    // A recorded victim protection notice makes where they went confidential.
    const notice = await prisma.leaseAddendum.findFirst({ where: { kind: "VICTIM_NOTICE", stage: "SIGNED", terms: { path: ["tenantId"], equals: tenant.id } }, select: { id: true } });
    res.json({ ...tenant, addressConfidential: Boolean(notice) });
  });

  router.put("/:id", async (req, res) => {
    if (req.body.applicationStatus && !APPLICATION_STATUSES.includes(req.body.applicationStatus)) {
      return res.status(400).json({
        error: `Invalid applicationStatus. Must be one of: ${APPLICATION_STATUSES.join(", ")}`,
      });
    }
    const moveOutError = moveOutFieldError(req.body);
    if (moveOutError) return res.status(400).json({ error: moveOutError });
    if (languageError(req.body)) return res.status(400).json({ error: languageError(req.body) });
    if (req.body.primaryLanguage === "") req.body.primaryLanguage = null;
    if (("firstName" in req.body && !req.body.firstName) || ("lastName" in req.body && !req.body.lastName)) {
      return res.status(400).json({ error: "firstName and lastName can't be blank" });
    }

    const existing = await findOwnedTenant(req.params.id, req.currentUser.id);
    if (!existing) {
      return res.status(404).json({ error: "Tenant not found" });
    }
    const addressError = applyForwardingParts(req.body, existing);
    if (addressError) return res.status(400).json({ error: addressError });

    const tenant = await prisma.tenant.update({
      where: { id: req.params.id },
      data: pickAssignableFields(req.body),
      // The same shape as GET /:id: the page reads the property's state (Alaska's
      // nonresident-alien question) and the moved-from/to links from it.
      include: TENANT_DETAIL_INCLUDE,
    });

    res.json(tenant);
  });

  router.delete("/:id", async (req, res) => {
    const existing = await findOwnedTenant(req.params.id, req.currentUser.id);
    if (!existing) {
      return res.status(404).json({ error: "Tenant not found" });
    }

    // Soft delete — hides the tenant from normal views but never destroys the row (memory
    // project_property_archiving_not_delete: rental history shouldn't be destroyable by
    // accident). Idempotent, matching standard DELETE semantics: calling it again on an
    // already-deleted tenant just re-confirms 204.
    await prisma.tenant.update({ where: { id: req.params.id }, data: { deleted: true, deletedAt: new Date() } });

    res.status(204).send();
  });

  router.post("/:id/restore", async (req, res) => {
    const existing = await findOwnedTenant(req.params.id, req.currentUser.id);
    if (!existing) {
      return res.status(404).json({ error: "Tenant not found" });
    }
    if (!existing.deleted) {
      return res.status(400).json({ error: "Tenant is not deleted" });
    }

    const tenant = await prisma.tenant.update({
      where: { id: req.params.id },
      data: { deleted: false, deletedAt: null },
    });

    res.json(tenant);
  });

  // Documents: credit report, background check, income verification, ID —
  // same presigned-URL pattern as Lease.documentKey (client PUTs straight to
  // R2, bytes never touch this backend). A tenant can hold more than one per
  // category (e.g. two pay stubs), so this is a list, not a single slot.
  // Tenant portal (docs/tenant-portal.md, 2026-12-08): turn a tenant's access off or back on.
  for (const [path, disabledAt] of [["off", () => new Date()], ["on", () => null]]) {
    router.post(`/:id/portal-access/${path}`, async (req, res) => {
      const tenant = await prisma.tenant.findUnique({ where: { id: req.params.id }, include: { portalAccess: true } });
      if (!tenant || tenant.userId !== req.currentUser.id) return res.status(404).json({ error: "Tenant not found" });
      if (!tenant.portalAccess) return res.status(400).json({ error: "This tenant isn't connected to the portal." });
      await prisma.portalAccess.update({ where: { id: tenant.portalAccess.id }, data: { disabledAt: disabledAt() } });
      res.json(await prisma.tenant.findUnique({ where: { id: tenant.id }, include: TENANT_DETAIL_INCLUDE }));
    });
  }

  // The portal invite e-mail (part 2, 2026-12-11): the property's portal link,
  // e-mailed to a tenant on file who isn't connected yet. Kept in the outbox;
  // while in development only a copy goes to the development address.
  const invitesFor = async (tenantId) =>
    (await prisma.delivery.findMany({ where: { tenantId, kind: "PORTAL_INVITE" }, orderBy: { createdAt: "desc" }, take: 10 })).map((d) => ({ id: d.id, to: d.toAddress, at: d.createdAt, status: d.status, lastEvent: d.lastEvent }));
  router.get("/:id/portal-invites", async (req, res) => {
    const tenant = await findOwnedTenant(req.params.id, req.currentUser.id);
    if (!tenant) return res.status(404).json({ error: "Tenant not found" });
    res.json(await invitesFor(tenant.id));
  });
  router.post("/:id/portal-invite", async (req, res) => {
    const tenant = await prisma.tenant.findUnique({ where: { id: req.params.id }, include: { portalAccess: true, property: { include: { entity: true } } } });
    if (!tenant || tenant.userId !== req.currentUser.id || tenant.deleted) return res.status(404).json({ error: "Tenant not found" });
    if (tenant.portalAccess) return res.status(409).json({ error: "This tenant is already connected to the portal." });
    const email = String(tenant.email || "").trim();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return res.status(400).json({ error: "Add this tenant's e-mail address first." });
    const { currentLink } = require("../lib/portal");
    const link = await currentLink(tenant.propertyId);
    if (!link || !link.active) return res.status(409).json({ error: "Turn on the property's portal link first (the Tenant portal card on the property page)." });
    if (tenant.property.archived) return res.status(409).json({ error: "This property is archived." });
    const p = tenant.property;
    const place = `${p.address1}${p.address2 ? `, ${p.address2}` : ""}, ${p.city}`;
    const from = p.entity?.legalName || req.currentUser.name || "Your landlord";
    const url = `${process.env.FRONTEND_URL || "http://localhost:5173"}/join/${link.token}`;
    const text = [
      `Hello ${tenant.firstName},`,
      `${from} invites you to the tenant portal for ${place}. There you can see your lease and what's owed, ask for repairs and send your landlord messages.`,
      `Make your account with this e-mail address (${email}) so it connects to you:`,
      url,
      `If you weren't expecting this, you can ignore it.`,
    ].join("\n\n");
    const { sendEmail } = require("../lib/mailer");
    await sendEmail({ userId: null, to: email, subject: `Your tenant portal for ${place}`, text, fromName: from, replyTo: req.currentUser.email || undefined, kind: "PORTAL_INVITE", tenantId: tenant.id });
    res.status(201).json(await invitesFor(tenant.id));
  });

  // The landlord's answer to a tenant's request from the portal (a name, birth
  // date, occupant or pet); approving applies it to the Tenant record.
  for (const [path, approve] of [["approve", true], ["decline", false]]) {
    router.post(`/:id/portal-requests/:changeId/${path}`, async (req, res) => {
      const tenant = await findOwnedTenant(req.params.id, req.currentUser.id);
      if (!tenant) return res.status(404).json({ error: "Tenant not found" });
      const r = await decideRequest(tenant, req.params.changeId, approve);
      if (r.error) return res.status(r.status || 400).json({ error: r.error });
      // The tenant hears the answer (part 2, 2026-12-11).
      const c = await prisma.portalChange.findUnique({ where: { id: req.params.changeId } });
      if (c?.accessId) {
        const { notifyTenantAccess } = require("../lib/notifications");
        const what = REQUEST_WHAT_TENANT[c.kind] || "your request";
        await notifyTenantAccess(c.accessId, {
          kind: "REQUEST_ANSWERED",
          title: c.kind === "RECEIPT" && approve ? `Your landlord gave you the receipt you asked for (${c.changes.what}).` : c.kind === "PAPER_COPY" ? `Your landlord sent the paper copy you asked for${c.changes?.what ? ` (${c.changes.what})` : ""}.` : `Your landlord ${approve ? "approved" : "declined"} ${what}.`,
          link: (a) => (c.kind === "PAPER_COPY" ? `/portal/rentals/${a.id}#documents` : c.kind === "RECEIPT" ? `/portal/rentals/${a.id}#payments` : `/portal/rentals/${a.id}/details`),
          dedupeKey: `request:${c.id}`,
        });
      }
      res.json(await prisma.tenant.findUnique({ where: { id: tenant.id }, include: TENANT_DETAIL_INCLUDE }));
    });
  }

  // "This is the same person as...": a record that came in through the portal
  // is someone already on file. Its portal account moves to that record, blank
  // contact details are filled from it, and the portal record is deleted (soft).
  router.post("/:id/merge-into", async (req, res) => {
    const [source, target] = await Promise.all([
      prisma.tenant.findUnique({ where: { id: req.params.id }, include: { portalAccess: true, leaseTenants: true } }),
      prisma.tenant.findUnique({ where: { id: String(req.body?.targetTenantId || "") }, include: { portalAccess: true } }),
    ]);
    if (!source || source.userId !== req.currentUser.id || source.deleted) return res.status(404).json({ error: "Tenant not found" });
    if (!target || target.userId !== req.currentUser.id || target.deleted || target.id === source.id) return res.status(404).json({ error: "Tenant to merge into not found" });
    if (!source.fromPortal || !source.portalAccess) return res.status(400).json({ error: "Only a tenant who came in through the portal can be merged." });
    if (source.leaseTenants.length) return res.status(400).json({ error: "This tenant is on a lease; remove them from it first." });
    if (target.propertyId !== source.propertyId) return res.status(400).json({ error: "Both must be at the same property." });
    if (target.portalAccess) return res.status(400).json({ error: "That tenant is already connected to the portal." });
    await prisma.$transaction([
      prisma.portalAccess.update({ where: { id: source.portalAccess.id }, data: { tenantId: target.id, how: "MERGED" } }),
      // Its portal changes go with it; a pending removal named the old record's people or pets, so it lapses.
      prisma.portalChange.updateMany({ where: { tenantId: source.id, status: "PENDING", kind: { in: ["OCCUPANT_REMOVE", "PET_REMOVE"] } }, data: { status: "WITHDRAWN", decidedAt: new Date() } }),
      prisma.portalChange.updateMany({ where: { tenantId: source.id }, data: { tenantId: target.id } }),
      prisma.tenant.update({ where: { id: target.id }, data: { email: target.email || source.email, phone: target.phone || source.phone } }),
      prisma.tenant.update({ where: { id: source.id }, data: { deleted: true, deletedAt: new Date() } }),
    ]);
    res.json(await prisma.tenant.findUnique({ where: { id: target.id }, include: TENANT_DETAIL_INCLUDE }));
  });

  router.get("/:id/documents", async (req, res) => {
    const tenant = await findOwnedTenant(req.params.id, req.currentUser.id);
    if (!tenant) {
      return res.status(404).json({ error: "Tenant not found" });
    }

    const documents = await prisma.tenantDocument.findMany({
      where: { tenantId: tenant.id },
      orderBy: { createdAt: "desc" },
    });

    res.json(documents);
  });

  router.post("/:id/documents/upload-url", async (req, res) => {
    const { fileName, contentType, category } = req.body;

    if (!fileName || !contentType || !category) {
      return res.status(400).json({ error: "Missing required field(s): fileName, contentType, category" });
    }
    if (!DOCUMENT_CATEGORIES.includes(category)) {
      return res.status(400).json({ error: `category must be one of: ${DOCUMENT_CATEGORIES.join(", ")}` });
    }
    if (!ALLOWED_DOCUMENT_TYPES.includes(contentType)) {
      return res.status(400).json({ error: `contentType must be one of: ${ALLOWED_DOCUMENT_TYPES.join(", ")}` });
    }

    const tenant = await findOwnedTenant(req.params.id, req.currentUser.id);
    if (!tenant) {
      return res.status(404).json({ error: "Tenant not found" });
    }

    const key = `tenants/${tenant.id}/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    const uploadUrl = await r2.getUploadUrl(key, contentType);

    res.json({ uploadUrl, key });
  });

  router.post("/:id/documents/confirm", async (req, res) => {
    const { key, category, fileName } = req.body;

    if (!key || !category || !fileName) {
      return res.status(400).json({ error: "Missing required field(s): key, category, fileName" });
    }
    if (!DOCUMENT_CATEGORIES.includes(category)) {
      return res.status(400).json({ error: `category must be one of: ${DOCUMENT_CATEGORIES.join(", ")}` });
    }

    const tenant = await findOwnedTenant(req.params.id, req.currentUser.id);
    if (!tenant) {
      return res.status(404).json({ error: "Tenant not found" });
    }
    if (!key.startsWith(`tenants/${tenant.id}/`)) {
      return res.status(400).json({ error: "Key does not belong to this tenant" });
    }

    const expiresOn = req.body.expiresOn ? new Date(req.body.expiresOn) : null;
    if (expiresOn && Number.isNaN(expiresOn.getTime())) return res.status(400).json({ error: "expiresOn must be a date" });
    const document = await prisma.tenantDocument.create({
      data: { tenantId: tenant.id, category, fileName, documentKey: key, expiresOn },
    });

    res.status(201).json(document);
  });

  // Rent reminders to this tenant on or off (part 3, 2026-12-11): { on }.
  router.put("/:id/rent-reminders", async (req, res) => {
    const tenant = await findOwnedTenant(req.params.id, req.currentUser.id);
    if (!tenant) return res.status(404).json({ error: "Tenant not found" });
    if (typeof req.body?.on !== "boolean") return res.status(400).json({ error: "on must be true or false" });
    await prisma.tenant.update({ where: { id: tenant.id }, data: { rentRemindersOff: !req.body.on } });
    // Turning them off answers a waiting request to stop.
    if (!req.body.on) await prisma.portalChange.updateMany({ where: { tenantId: tenant.id, kind: "RENT_REMINDERS_STOP", status: "PENDING" }, data: { status: "APPROVED", decidedAt: new Date() } });
    res.json({ rentRemindersOff: !req.body.on });
  });

  // A document's expiration date (an ID's), for the reminder (2026-12-11): { expiresOn } or null.
  router.patch("/:id/documents/:documentId", async (req, res) => {
    const tenant = await findOwnedTenant(req.params.id, req.currentUser.id);
    if (!tenant) return res.status(404).json({ error: "Tenant not found" });
    const document = await prisma.tenantDocument.findUnique({ where: { id: req.params.documentId } });
    if (!document || document.tenantId !== tenant.id) return res.status(404).json({ error: "Document not found" });
    const v = req.body?.expiresOn;
    const expiresOn = v ? new Date(v) : null;
    if (v && (!/^\d{4}-\d{2}-\d{2}/.test(String(v)) || Number.isNaN(expiresOn.getTime()))) return res.status(400).json({ error: "expiresOn must be a date" });
    res.json(await prisma.tenantDocument.update({ where: { id: document.id }, data: { expiresOn } }));
  });

  router.get("/:id/documents/:documentId/download-url", async (req, res) => {
    const tenant = await findOwnedTenant(req.params.id, req.currentUser.id);
    if (!tenant) {
      return res.status(404).json({ error: "Tenant not found" });
    }

    const document = await prisma.tenantDocument.findUnique({ where: { id: req.params.documentId } });
    if (!document || document.tenantId !== tenant.id) {
      return res.status(404).json({ error: "Document not found" });
    }

    const downloadUrl = await r2.getDownloadUrl(document.documentKey);

    res.json({ downloadUrl });
  });

  router.delete("/:id/documents/:documentId", async (req, res) => {
    const tenant = await findOwnedTenant(req.params.id, req.currentUser.id);
    if (!tenant) {
      return res.status(404).json({ error: "Tenant not found" });
    }

    const document = await prisma.tenantDocument.findUnique({ where: { id: req.params.documentId } });
    if (!document || document.tenantId !== tenant.id) {
      return res.status(404).json({ error: "Document not found" });
    }

    await r2.deleteObject(document.documentKey);
    await prisma.tenantDocument.delete({ where: { id: document.id } });

    res.status(204).send();
  });

  return router;
}

module.exports = createTenantsRoutes;
