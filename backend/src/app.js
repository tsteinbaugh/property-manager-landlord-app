const express = require("express");
const cors = require("cors");
const { createRequireAuth, createResolveCurrentUser, requireLandlordOutsidePortal } = require("./middleware/auth");
const { createPortalRoutes, publicPortalRoutes } = require("./routes/portal.routes");
const portalLinksRoutes = require("./routes/portal-links.routes");
const createMeRoutes = require("./routes/me.routes");
const { createNotificationRoutes, createDevOutboxRoutes } = require("./routes/notifications.routes");
const entitiesRoutes = require("./routes/entities.routes");
const propertiesRoutes = require("./routes/properties.routes");
const createTenantsRoutes = require("./routes/tenants.routes");
const createLeasesRoutes = require("./routes/leases.routes");
const createInspectionsRoutes = require("./routes/inspections.routes");
const createBasicsRoutes = require("./routes/basics.routes");
const createChargeQuestionsRoutes = require("./routes/chargeQuestions.routes");
const createTenantNoticesRoutes = require("./routes/tenantNotices.routes");
const createAddendaRoutes = require("./routes/addenda.routes");
const createEmailNoticesRoutes = require("./routes/emailNotices.routes");
const createFormalNoticesRoutes = require("./routes/formalNotices.routes");
const { createLeaseLegalNoticesRoutes, createLegalNoticesRoutes, createLegalIssuesRoutes, createLegalFilingsRoutes } = require("./routes/legalNotices.routes");
const createVisitsRoutes = require("./routes/visits.routes");
const createPropertyDocumentsRoutes = require("./routes/propertyDocuments.routes");
const createIncomeRoutes = require("./routes/income.routes");
const createReceiptsRoutes = require("./routes/receipts.routes");
const createExpensesRoutes = require("./routes/expenses.routes");
const depositsRoutes = require("./routes/deposits.routes");
const occupantsRoutes = require("./routes/occupants.routes");
const petsRoutes = require("./routes/pets.routes");
const vehiclesRoutes = require("./routes/vehicles.routes");
const vendorsRoutes = require("./routes/vendors.routes");
const createMaintenanceRequestsRoutes = require("./routes/maintenance-requests.routes");
const maintenanceSchedulesRoutes = require("./routes/maintenance-schedules.routes");
const searchRoutes = require("./routes/search.routes");
const rentStatusRoutes = require("./routes/rent-status.routes");
const maintenanceStatusRoutes = require("./routes/maintenance-status.routes");
const paintSpecsRoutes = require("./routes/paint-specs.routes");
const flooringSpecsRoutes = require("./routes/flooring-specs.routes");
const countertopSpecsRoutes = require("./routes/countertop-specs.routes");
const fixturesRoutes = require("./routes/fixtures.routes");
const appliancesRoutes = require("./routes/appliances.routes");
const backsplashSpecsRoutes = require("./routes/backsplash-specs.routes");
const exteriorFeaturesRoutes = require("./routes/exterior-features.routes");
const waterFeaturesRoutes = require("./routes/water-features.routes");
const entryCodesRoutes = require("./routes/entry-codes.routes");
const furnitureItemsRoutes = require("./routes/furniture-items.routes");
const clausesRoutes = require("./routes/clauses.routes");
const clauseTemplatesRoutes = require("./routes/clause-templates.routes");
const clauseGroupsRoutes = require("./routes/clause-groups.routes");
const factCatalogRoutes = require("./routes/fact-catalog.routes");

function createApp(overrides = {}) {
  const clerk = require("@clerk/express");
  const clerkMiddleware = overrides.clerkMiddleware || clerk.clerkMiddleware;
  const getAuth = overrides.getAuth || clerk.getAuth;
  const clerkClient = overrides.clerkClient || clerk.clerkClient;

  const app = express();

  app.use(cors({ origin: process.env.FRONTEND_URL || "http://localhost:5173" }));
  app.use(express.json());
  app.use(clerkMiddleware());

  app.get("/health", (req, res) => {
    res.json({ status: "ok" });
  });

  // Every /api/* route requires a logged-in user, resolved to a local User row.
  // The property page a portal link opens, before anyone signs in (tenant portal, 2026-12-08).
  app.use("/api/public/portal", publicPortalRoutes);

  app.use("/api", createRequireAuth({ getAuth }), createResolveCurrentUser({ getAuth, clerkClient }), requireLandlordOutsidePortal);
  // The tenant's part of their inspections (portal part 5, 2026-12-09).
  app.use("/api/portal/rentals/:accessId/leases/:leaseId/inspections", createInspectionsRoutes({ r2: overrides.r2, portal: true }));
  app.use("/api/portal/rentals/:accessId/leases/:leaseId/basics", createBasicsRoutes({ r2: overrides.r2, portal: true }));
  // Notifications (docs/notifications.md, part 1, 2026-12-11): the tenant's bell and settings.
  app.use("/api/portal/notifications", createNotificationRoutes({ audience: "TENANT" }));
  app.use("/api/portal", createPortalRoutes({ clerkClient, r2: overrides.r2 }));

  app.use("/api/notifications", createNotificationRoutes({ audience: "LANDLORD" }));
  app.use("/api/dev/outbox", createDevOutboxRoutes());

  app.use("/api/me", createMeRoutes({ clerkClient }));
  app.use("/api/entities", entitiesRoutes);
  app.use("/api/properties/:propertyId/documents", createPropertyDocumentsRoutes({ r2: overrides.r2 }));
  app.use("/api/properties/:propertyId/entry-codes", entryCodesRoutes);
  app.use("/api/properties/:propertyId/portal-link", portalLinksRoutes);
  app.use("/api/properties/:propertyId/visits", createVisitsRoutes({ r2: overrides.r2 }));
  app.use("/api/properties", propertiesRoutes);
  app.use("/api/tenants", createTenantsRoutes({ r2: overrides.r2 }));
  app.use("/api/leases/:leaseId/inspections", createInspectionsRoutes({ r2: overrides.r2 }));
  app.use("/api/leases/:leaseId/basics", createBasicsRoutes({ r2: overrides.r2 }));
  app.use("/api/leases/:leaseId/charge-questions", createChargeQuestionsRoutes());
  app.use("/api/leases/:leaseId/tenant-notices", createTenantNoticesRoutes({ r2: overrides.r2 }));
  app.use("/api/leases/:leaseId/addenda", createAddendaRoutes({ r2: overrides.r2 }));
  app.use("/api/leases/:leaseId/email-notices", createEmailNoticesRoutes({ r2: overrides.r2 }));
  app.use("/api/leases/:leaseId/formal-notices", createFormalNoticesRoutes({ r2: overrides.r2 }));
  app.use("/api/leases/:leaseId/legal-notices", createLeaseLegalNoticesRoutes());
  app.use("/api/legal-notices", createLegalNoticesRoutes({ r2: overrides.r2 }));
  app.use("/api/legal-issues", createLegalIssuesRoutes({ r2: overrides.r2 }));
  app.use("/api/legal-filings", createLegalFilingsRoutes({ r2: overrides.r2 }));
  app.use("/api/leases/:leaseId/visits", createVisitsRoutes({ r2: overrides.r2 }));
  app.use("/api/leases", createLeasesRoutes({ r2: overrides.r2 }));
  app.use("/api/income", createIncomeRoutes({ r2: overrides.r2 }));
  app.use("/api/receipts", createReceiptsRoutes({ r2: overrides.r2 }));
  app.use("/api/expenses", createExpensesRoutes({ r2: overrides.r2 }));
  app.use("/api/deposits", depositsRoutes);
  app.use("/api/occupants", occupantsRoutes);
  app.use("/api/pets", petsRoutes);
  app.use("/api/vehicles", vehiclesRoutes);
  app.use("/api/vendors", vendorsRoutes);
  app.use("/api/maintenance-requests", createMaintenanceRequestsRoutes({ r2: overrides.r2 }));
  app.use("/api/maintenance-schedules", maintenanceSchedulesRoutes);
  app.use("/api/search", searchRoutes);
  app.use("/api/rent-status", rentStatusRoutes);
  app.use("/api/maintenance-status", maintenanceStatusRoutes);
  app.use("/api/paint-specs", paintSpecsRoutes);
  app.use("/api/flooring-specs", flooringSpecsRoutes);
  app.use("/api/countertop-specs", countertopSpecsRoutes);
  app.use("/api/fixtures", fixturesRoutes);
  app.use("/api/appliances", appliancesRoutes);
  app.use("/api/backsplash-specs", backsplashSpecsRoutes);
  app.use("/api/exterior-features", exteriorFeaturesRoutes);
  app.use("/api/water-features", waterFeaturesRoutes);
  app.use("/api/furniture-items", furnitureItemsRoutes);
  app.use("/api/clauses", clausesRoutes);
  app.use("/api/clause-templates", clauseTemplatesRoutes);
  app.use("/api/clause-groups", clauseGroupsRoutes);
  app.use("/api/fact-catalog", factCatalogRoutes);

  app.use((err, req, res, next) => {
    console.error(err);
    res.status(500).json({ error: err.message });
  });

  return app;
}

module.exports = createApp;
