const prisma = require("../lib/prisma");
const { createPropertySpecRoutes } = require("../lib/createPropertySpecRoutes");
const { FURNITURE_KINDS } = require("../lib/specKinds");

// Furniture the landlord provides (Taylor, 2026-11-28); the lease's furniture
// list is built from these.
const KINDS = FURNITURE_KINDS.map((k) => k.value);

module.exports = createPropertySpecRoutes({
  model: prisma.furnitureItem,
  requiredFields: ["propertyId", "kind"],
  assignableFields: ["kind", "description", "location", "quantity", "notes"],
  notFoundLabel: "Furniture item",
  replaceCarryFields: ["kind"],
  validateExtra: async (body) => {
    if (body.kind !== undefined && !KINDS.includes(body.kind)) return `Unknown furniture type ${body.kind}`;
    if (body.quantity != null && body.quantity !== "" && !(Number.isInteger(Number(body.quantity)) && Number(body.quantity) > 0)) return "Quantity must be a whole number above 0";
    return null;
  },
});
