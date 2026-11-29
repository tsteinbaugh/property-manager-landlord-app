const prisma = require("../lib/prisma");
const { createPropertySpecRoutes } = require("../lib/createPropertySpecRoutes");
const { MAINTENANCE_INCLUDE } = require("../lib/propertySpecIncludes");
const { APPLIANCE_ITEM_KINDS, SYSTEM_KINDS, APPLIANCE_TERMS_ON_ITEMS } = require("../lib/specKinds");
const { APPLIANCE_KINDS } = require("../lib/factCatalog");

const KINDS = [...APPLIANCE_ITEM_KINDS, ...SYSTEM_KINDS].map((k) => k.value);
const LEASE_KINDS = APPLIANCE_KINDS.map((k) => k.value);

const WARRANTY_ALERT_WINDOW_DAYS = 90;

module.exports = createPropertySpecRoutes({
  model: prisma.appliance,
  assignableFields: [
    "location",
    "kind",
    "description",
    "leaseTerm",
    "make",
    "model",
    "year",
    "serialNumber",
    "warrantyExpiration",
    "maintenanceIntervalDays",
    "lastServiceDate",
    "filterSize",
    "preferredVendorId",
    "notes",
  ],
  dateFields: ["warrantyExpiration", "lastServiceDate"],
  notFoundLabel: "Appliance",
  include: MAINTENANCE_INCLUDE,
  replaceCarryFields: ["kind"],
  // The type picker and, for a kind on the lease's appliance list, whether
  // the lease covers it (Taylor, 2026-11-28).
  validateExtra: async (body, userId) => {
    if (body.kind != null && body.kind !== "" && !KINDS.includes(body.kind)) return `Unknown appliance or system type ${body.kind}`;
    if (body.leaseTerm != null && body.leaseTerm !== "") {
      if (!APPLIANCE_TERMS_ON_ITEMS.includes(body.leaseTerm)) return `Unknown lease term ${body.leaseTerm}`;
      if (body.kind && !LEASE_KINDS.includes(body.kind)) return "Only an appliance on the lease's list has a lease term";
    }
    if (!body.preferredVendorId) return null;
    const vendor = await prisma.vendor.findUnique({ where: { id: body.preferredVendorId } });
    if (!vendor || vendor.userId !== userId) return `Vendor ${body.preferredVendorId} not found`;
    return null;
  },
  // CLAUDE.md: "alert 60-90 days before" warranty expiration.
  computeExtra: (item) => {
    if (!item.warrantyExpiration) return { warrantyExpiringSoon: false };
    const daysUntilExpiration = (new Date(item.warrantyExpiration) - new Date()) / (1000 * 60 * 60 * 24);
    return { warrantyExpiringSoon: daysUntilExpiration >= 0 && daysUntilExpiration <= WARRANTY_ALERT_WINDOW_DAYS };
  },
});
