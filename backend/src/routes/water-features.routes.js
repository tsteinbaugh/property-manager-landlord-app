const prisma = require("../lib/prisma");
const { createPropertySpecRoutes } = require("../lib/createPropertySpecRoutes");
const { MAINTENANCE_INCLUDE } = require("../lib/propertySpecIncludes");

// Pools, hot tubs, ponds and fountains (Taylor, 2026-11-22; built 2026-12-05):
// their own Property Specs records with maintenance, beside the exterior features.
const KINDS = ["POOL", "HOT_TUB", "POND", "FOUNTAIN", "OTHER"];

module.exports = createPropertySpecRoutes({
  model: prisma.waterFeature,
  assignableFields: [
    "kind",
    "name",
    "location",
    "sizeGallons",
    "sanitizer",
    "equipment",
    "fenced",
    "cover",
    "lastServicedDate",
    "lastWaterTestDate",
    "openedDate",
    "closedDate",
    "notes",
  ],
  dateFields: ["lastServicedDate", "lastWaterTestDate", "openedDate", "closedDate"],
  notFoundLabel: "Water feature",
  include: MAINTENANCE_INCLUDE,
  replaceCarryFields: ["kind"],
  validateExtra: async (body) => {
    if (body.kind != null && body.kind !== "" && !KINDS.includes(body.kind)) return `kind must be one of: ${KINDS.join(", ")}`;
    if (body.sizeGallons != null && body.sizeGallons !== "" && !(Number.isInteger(Number(body.sizeGallons)) && Number(body.sizeGallons) >= 0)) return "sizeGallons must be a whole number";
    if (body.fenced != null && typeof body.fenced !== "boolean") return "fenced must be true, false or blank";
    return null;
  },
});
