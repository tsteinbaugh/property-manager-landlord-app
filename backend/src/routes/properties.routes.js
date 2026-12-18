const express = require("express");
const { stampFactDates } = require("../lib/conditionChecks");
const prisma = require("../lib/prisma");
const { pickFields } = require("../lib/pickFields");
const { validateFacts, mergeFacts } = require("../lib/factCatalog");
const { carpetInSpecs } = require("../lib/ruleConditions");
const { fireSafetyFromItems } = require("../lib/specFacts");

const REQUIRED_FIELDS = ["entityId", "address1", "city", "state", "zip"];

// Real property attributes (v2 backlog item) — yearBuilt already existed on the
// model but was never wired into either route until this landed alongside it.
const ATTRIBUTE_FIELDS = [
  "yearBuilt",
  "bedrooms",
  "bathrooms",
  "sqFt",
  "amenities",
  // Second pass (2026-08-20) — Taylor's curated list off a larger brainstorm.
  "stories",
  "basement",
  "lotSize",
  "mailboxLocation",
  "trashPickupDay",
  "trashCanStorageLocation",
  "hoaContact",
  "insuranceNotes",
  // Reminder dates (2026-12-11).
  "insuranceRenewalDate",
  "propertyTaxDueDate",
  "hoaDuesDueDate",
  "hoaDuesFrequency",
  // Utilities follow-up (2026-08-20) — provider + contact pairs, replacing the earlier
  // single freeform utilityProviders field. No telephone/cable — tenant-chosen, not tracked.
  "electricityProvider",
  "electricityContact",
  "gasProvider",
  "gasContact",
  "waterProvider",
  "waterContact",
  "sewerProvider",
  "sewerContact",
  "trashProvider",
  "trashContact",
  "internetProvider",
  "internetContact",
  "mortgageCompany",
  "mortgageContact",
  // For-cause-eviction exemption (2026-08-21) — the one attribute field that's a fixed set,
  // not free text (see the schema comment): the Lease Builder reads it to auto-select between
  // month-to-month-notice-co-exempt and month-to-month-notice-co-covered.
  "forCauseEvictionExemption",
  // Covered by the federal CARES Act? YES, NO or UNSURE (Legal Tracker, 2026-12-17).
  "caresActCovered",
];

// Kept in sync by hand with the three options presented in
// frontend/src/pages/PropertyDetailPage.jsx's exemption-status field — see
// lease-clause-decision-log-CO.md §8a Part 13 for the underlying statute
// (C.R.S. § 38-12-1302) these three categories come from.
const FOR_CAUSE_EVICTION_EXEMPTION_VALUES = ["OWNER_OCCUPIED_OR_ADJACENT", "SHORT_TERM_RENTAL", "STANDARD_LONG_TERM"];

function validateForCauseEvictionExemption(body) {
  if (
    body.forCauseEvictionExemption !== undefined &&
    !FOR_CAUSE_EVICTION_EXEMPTION_VALUES.includes(body.forCauseEvictionExemption)
  ) {
    return `forCauseEvictionExemption must be one of: ${FOR_CAUSE_EVICTION_EXEMPTION_VALUES.join(", ")}`;
  }
  if (body.caresActCovered !== undefined && body.caresActCovered !== null && !["YES", "NO", "UNSURE"].includes(body.caresActCovered)) {
    return "caresActCovered must be YES, NO or UNSURE";
  }
  return null;
}

// Reminder dates (2026-12-11): a blank clears; anything else must be a day.
const DATE_FIELDS = ["insuranceRenewalDate", "propertyTaxDueDate", "hoaDuesDueDate"];
const HOA_DUES_FREQUENCIES = ["MONTHLY", "QUARTERLY", "TWICE_A_YEAR", "YEARLY"];

function attributeData(body) {
  const copy = { ...body };
  for (const f of DATE_FIELDS) if (copy[f] === "") copy[f] = null;
  if (copy.hoaDuesFrequency === "") copy.hoaDuesFrequency = null;
  return pickFields(copy, ATTRIBUTE_FIELDS, DATE_FIELDS);
}

function validateReminderFields(body) {
  for (const f of DATE_FIELDS) {
    const v = body[f];
    if (v === undefined || v === null || v === "") continue;
    if (!/^\d{4}-\d{2}-\d{2}/.test(String(v)) || Number.isNaN(new Date(v).getTime())) return `${f} must be a date`;
  }
  const fq = body.hoaDuesFrequency;
  if (fq !== undefined && fq !== null && fq !== "" && !HOA_DUES_FREQUENCIES.includes(fq)) return `hoaDuesFrequency must be one of: ${HOA_DUES_FREQUENCIES.join(", ")}`;
  return null;
}

function validatePropertyBody(body) {
  const missing = REQUIRED_FIELDS.filter((field) => !body[field]);
  if (missing.length > 0) {
    return `Missing required field(s): ${missing.join(", ")}`;
  }
  return validateForCauseEvictionExemption(body) || validateReminderFields(body);
}

const router = express.Router();

router.post("/", async (req, res) => {
  const validationError = validatePropertyBody(req.body);
  if (validationError) {
    return res.status(400).json({ error: validationError });
  }

  const { entityId, name, address1, address2, city, state, zip } = req.body;

  const entity = await prisma.entity.findUnique({ where: { id: entityId } });
  if (!entity || entity.userId !== req.currentUser.id) {
    return res.status(400).json({ error: `Entity ${entityId} not found` });
  }

  const property = await prisma.property.create({
    data: {
      entityId,
      userId: entity.userId,
      name,
      address1,
      address2,
      city,
      state,
      zip,
      ...attributeData(req.body),
    },
  });

  res.status(201).json(property);
});

router.get("/", async (req, res) => {
  const { entityId, archived } = req.query;

  // Archived properties are hidden by default everywhere a landlord normally browses —
  // ?archived=true is the one explicit way to "dig and view" them (see PropertiesPage's
  // "View archived" link). Not offering a combined "all" mode — nothing in the app needs it.
  const properties = await prisma.property.findMany({
    where: {
      userId: req.currentUser.id,
      archived: archived === "true",
      ...(entityId ? { entityId } : {}),
    },
    orderBy: { createdAt: "desc" },
  });

  res.json(properties);
});

// Lease-question answers Property Specs supply when the landlord hasn't answered
// them (carpet flooring means "Does the rental have carpet?" is Yes).
// The fire sprinkler and fire alarm system items answer the building's two
// questions (specFacts.fireSafetyFromItems).
async function factsFromSpecs(propertyId) {
  const flooring = await prisma.flooringSpec.findMany({ where: { propertyId, active: true }, select: { type: true } });
  const [appliances, property] = await Promise.all([
    prisma.appliance.findMany({ where: { propertyId, active: true }, select: { kind: true, active: true } }),
    prisma.property.findUnique({ where: { id: propertyId }, select: { facts: true } }),
  ]);
  return {
    ...(carpetInSpecs(flooring) ? { hasCarpet: true } : {}),
    ...fireSafetyFromItems({ appliances, facts: property?.facts || {} }),
  };
}

router.get("/:id", async (req, res) => {
  const property = await prisma.property.findUnique({
    where: { id: req.params.id },
  });

  if (!property || property.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Property not found" });
  }

  // Computed on read (same "don't store what you can derive" pattern as MaintenanceSchedule's
  // `overdue`) — Taylor's call: Delete should only ever be offered as a live option on a
  // genuinely empty property (a real mistake, nothing attached yet). The moment anything real
  // is attached, Archive becomes the only removal-adjacent action; this just tells the
  // frontend which state it's in so it can show/hide the Delete button accordingly. The
  // DELETE endpoint's own dependent check below is unchanged and still the actual guard.
  const dependentCount = await countPropertyDependents(req.params.id);

  res.json({ ...property, canDelete: dependentCount === 0, factsFromSpecs: await factsFromSpecs(property.id) });
});

router.put("/:id", async (req, res) => {
  const exemptionError = validateForCauseEvictionExemption(req.body) || validateReminderFields(req.body);
  if (exemptionError) {
    return res.status(400).json({ error: exemptionError });
  }

  const { entityId, name, address1, address2, city, state, zip } = req.body;

  const existing = await prisma.property.findUnique({
    where: { id: req.params.id },
  });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Property not found" });
  }

  // Locked while archived — unarchive first to make changes. Archiving/unarchiving
  // themselves go through the dedicated actions below, not this general-purpose edit route.
  if (existing.archived) {
    return res.status(400).json({ error: "Property is archived — unarchive it before making changes" });
  }

  const data = { name, address1, address2, city, state, zip, ...attributeData(req.body) };

  // Reassigning a property to a different entity (e.g. after forming an LLC)
  // — the target entity must belong to the same user, same check as on create.
  if (entityId !== undefined) {
    const entity = await prisma.entity.findUnique({ where: { id: entityId } });
    if (!entity || entity.userId !== req.currentUser.id) {
      return res.status(400).json({ error: `Entity ${entityId} not found` });
    }
    data.entityId = entityId;
  }

  const property = await prisma.property.update({
    where: { id: req.params.id },
    data,
  });

  // Same computed canDelete as GET /:id — keeps the frontend's Delete-button visibility
  // consistent after an edit, without a full page refetch.
  const dependentCount = await countPropertyDependents(req.params.id);
  res.json({ ...property, canDelete: dependentCount === 0, factsFromSpecs: await factsFromSpecs(property.id) });
});

// Every direct Property relation, for the "does this property have anything attached"
// check below. Keep in sync with schema.prisma's Property model relation list.
async function countPropertyDependents(propertyId) {
  const [
    leases,
    tenants,
    incomes,
    expenses,
    deposits,
    maintenanceRequests,
    maintenanceSchedules,
    paintSpecs,
    flooringSpecs,
    countertopSpecs,
    fixtures,
    appliances,
    backsplashSpecs,
    exteriorFeatures,
    furnitureItems,
    waterFeatures,
  ] = await Promise.all([
    prisma.lease.count({ where: { propertyId } }),
    prisma.tenant.count({ where: { propertyId } }),
    prisma.income.count({ where: { propertyId } }),
    prisma.expense.count({ where: { propertyId } }),
    prisma.deposit.count({ where: { propertyId } }),
    prisma.maintenanceRequest.count({ where: { propertyId } }),
    prisma.maintenanceSchedule.count({ where: { propertyId } }),
    prisma.paintSpec.count({ where: { propertyId } }),
    prisma.flooringSpec.count({ where: { propertyId } }),
    prisma.countertopSpec.count({ where: { propertyId } }),
    prisma.fixture.count({ where: { propertyId } }),
    prisma.appliance.count({ where: { propertyId } }),
    prisma.backsplashSpec.count({ where: { propertyId } }),
    prisma.exteriorFeature.count({ where: { propertyId } }),
    prisma.furnitureItem.count({ where: { propertyId } }),
    prisma.waterFeature.count({ where: { propertyId } }),
  ]);

  return (
    leases +
    tenants +
    incomes +
    expenses +
    deposits +
    maintenanceRequests +
    maintenanceSchedules +
    paintSpecs +
    flooringSpecs +
    countertopSpecs +
    fixtures +
    appliances +
    backsplashSpecs +
    exteriorFeatures +
    furnitureItems +
    waterFeatures
  );
}

router.post("/:id/archive", async (req, res) => {
  const existing = await prisma.property.findUnique({
    where: { id: req.params.id },
  });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Property not found" });
  }
  if (existing.archived) {
    return res.status(400).json({ error: "Property is already archived" });
  }

  const property = await prisma.property.update({
    where: { id: req.params.id },
    data: { archived: true, archivedAt: new Date(), archivedReason: req.body.reason || null },
  });

  const dependentCount = await countPropertyDependents(req.params.id);
  res.json({ ...property, canDelete: dependentCount === 0, factsFromSpecs: await factsFromSpecs(property.id) });
});

router.post("/:id/unarchive", async (req, res) => {
  const existing = await prisma.property.findUnique({
    where: { id: req.params.id },
  });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Property not found" });
  }
  if (!existing.archived) {
    return res.status(400).json({ error: "Property is not archived" });
  }

  const property = await prisma.property.update({
    where: { id: req.params.id },
    data: { archived: false, archivedAt: null, archivedReason: null },
  });

  const dependentCount = await countPropertyDependents(req.params.id);
  res.json({ ...property, canDelete: dependentCount === 0, factsFromSpecs: await factsFromSpecs(property.id) });
});

router.delete("/:id", async (req, res) => {
  const existing = await prisma.property.findUnique({
    where: { id: req.params.id },
  });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Property not found" });
  }

  // Properties are never hard-deleted once anything real is attached — archive instead
  // (memory project_property_archiving_not_delete). Checked proactively rather than
  // letting the FK constraint reject it, so the landlord gets a clear message instead of
  // a raw Prisma error. Delete stays available for cleaning up a genuinely empty property
  // (e.g. created by mistake).
  const dependentCount = await countPropertyDependents(req.params.id);
  if (dependentCount > 0) {
    return res.status(400).json({
      error: "This property has records attached and can't be deleted. Archive it instead to hide it and lock it from further changes.",
    });
  }

  await prisma.property.delete({ where: { id: req.params.id } });

  res.status(204).send();
});

// Saves answers to the property's applicability questions (factCatalog.js);
// a null answer clears it. Locked while archived, like every other edit.
router.put("/:id/facts", async (req, res) => {
  const existing = await prisma.property.findUnique({ where: { id: req.params.id } });
  if (!existing || existing.userId !== req.currentUser.id) {
    return res.status(404).json({ error: "Property not found" });
  }
  if (existing.archived) {
    return res.status(400).json({ error: "Property is archived — unarchive it before making changes" });
  }
  const { facts, error } = validateFacts("property", req.body?.facts);
  if (error) return res.status(400).json({ error });
  const merged = mergeFacts(existing.facts, facts);
  // The parking spaces can't drop below what a current lease assigns (Taylor, 2026-11-23).
  if (merged.parkingSpaces != null) {
    const leases = await prisma.lease.findMany({
      where: { propertyId: existing.id, deleted: false, status: { in: ["ACTIVE", "MONTH_TO_MONTH"] } },
      select: { facts: true },
    });
    const most = Math.max(0, ...leases.map((l) => Number(l.facts?.parkingAssigned) || 0));
    if (most > Number(merged.parkingSpaces)) {
      return res.status(400).json({ error: `A current lease assigns ${most} parking spaces, so the property can't have fewer.` });
    }
  }
  const property = await prisma.property.update({
    where: { id: existing.id },
    data: { facts: merged, factDates: stampFactDates(existing.facts || {}, merged, existing.factDates || {}) },
  });
  // canDelete too, like every other property response, so a card save
  // doesn't hide the Delete button (page layout screen check, 2026-11-29).
  const dependentCount = await countPropertyDependents(property.id);
  res.json({ ...property, canDelete: dependentCount === 0, factsFromSpecs: await factsFromSpecs(property.id) });
});

module.exports = router;
