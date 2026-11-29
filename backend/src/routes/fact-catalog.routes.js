const express = require("express");
const catalog = require("../lib/factCatalog");
const specKinds = require("../lib/specKinds");

// The applicability questions (factCatalog.js), for the forms that ask them.
const router = express.Router();

router.get("/", (req, res) => {
  res.json({
    questions: catalog.CATALOG,
    utilityKinds: catalog.UTILITY_KINDS,
    utilityWhoPays: catalog.UTILITY_WHO_PAYS,
    utilityMethods: catalog.UTILITY_METHODS,
    applianceKinds: catalog.APPLIANCE_KINDS,
    applianceTerms: catalog.APPLIANCE_TERMS,
    // Property Specs' type pickers and rooms (Taylor, 2026-11-28).
    specKinds: { appliances: specKinds.APPLIANCE_ITEM_KINDS, systems: specKinds.SYSTEM_KINDS, furniture: specKinds.FURNITURE_KINDS, other: specKinds.OTHER_KINDS, rooms: specKinds.ROOMS },
  });
});

module.exports = router;
