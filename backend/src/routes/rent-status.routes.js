const express = require("express");
const prisma = require("../lib/prisma");
const { buildRentTracker, summarizeRentStatus, RENT_TRACKER_INCLUDE } = require("../lib/rentTracker");
const { loadRentTrackerIncomes } = require("../lib/rentTrackerIncomes");
const { loadSettlementLease, liveSettlementFigures, settlementDeadline, settlementTenants, depositReturnStatus } = require("../lib/settlementLoad");

// Portfolio-wide rollup: one row per property with an active/month-to-month
// lease, status only (not the full per-period table — that's what
// GET /api/leases/:id/rent-tracker is for). Exists so the property list and
// Dashboard can show a status pill without each fetching every property's
// full Rent Tracker (N+1) or duplicating "which lease is active, what does
// its history roll up to" logic in more than one frontend page.
const router = express.Router();

// Leases with a move-out recorded and the settlement not yet closed, for
// the Dashboard's "Move-out: settlement open" (Taylor, 2026-12-01).
router.get("/settlements-open", async (req, res) => {
  const leases = await prisma.lease.findMany({
    where: { userId: req.currentUser.id, deleted: false, moveOut: { isNot: null }, OR: [{ settlement: null }, { settlement: { closedAs: null } }], property: { archived: false } },
    select: { id: true, propertyId: true },
  });
  // With each one's deposit return status (2026-12-04): statements coming due and overdue.
  const out = [];
  for (const l of leases) {
    const lease = await loadSettlementLease(l.id);
    const figures = await liveSettlementFigures(lease);
    const deadline = settlementDeadline(lease, figures);
    const status = depositReturnStatus({ deadline, settlement: lease.settlement });
    const p = lease.property;
    out.push({ leaseId: l.id, propertyId: l.propertyId, property: p.name || p.address1, tenants: settlementTenants(lease).map((t) => `${t.firstName} ${t.lastName}`.trim()), depositReturn: status });
  }
  res.json(out);
});

router.get("/", async (req, res) => {
  // Archived properties drop out of the Dashboard entirely, same as everywhere else.
  const leases = await prisma.lease.findMany({
    where: {
      userId: req.currentUser.id,
      status: { in: ["ACTIVE", "MONTH_TO_MONTH"] },
      property: { archived: false },
    },
    // Billed as on the lease page: through a move-out, with signed addenda's pet rent.
    include: RENT_TRACKER_INCLUDE,
  });

  const results = await Promise.all(
    leases.map(async (lease) => {
      const [incomes, waivers] = await Promise.all([
        loadRentTrackerIncomes(lease.id),
        prisma.lateFeeWaiver.findMany({ where: { leaseId: lease.id } }),
      ]);
      // Months not yet due aren't owed (2026-12-08: a lease's later months were
      // counted, so "Rent overdue" showed the whole term).
      const allRows = buildRentTracker({ lease, incomes, waivers, today: new Date() });
      const rows = allRows.filter((r) => r.status !== "UPCOMING");
      const totalOwed = Math.round(rows.reduce((sum, r) => sum + Math.max(0, r.balance), 0) * 100) / 100;
      const rentOwed = Math.round(rows.reduce((sum, r) => sum + r.rentBalance, 0) * 100) / 100;
      const feesOwed = Math.round(rows.reduce((sum, r) => sum + r.feeBalance, 0) * 100) / 100;
      const maxDaysLate = rows.reduce((max, r) => Math.max(max, r.daysLate || 0), 0);

      return {
        propertyId: lease.propertyId,
        leaseId: lease.id,
        status: summarizeRentStatus(allRows),
        totalOwed,
        rentOwed,
        feesOwed,
        maxDaysLate,
      };
    }),
  );

  res.json(results);
});

module.exports = router;
