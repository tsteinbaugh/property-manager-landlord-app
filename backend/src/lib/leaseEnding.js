// Leases nearing their end (the Dashboard's "Leases ending", 2026-12-04, and
// the landlord's lease-ending reminder, notifications part 3, 2026-12-11):
// each lease's renewal guide (renewal.js) with its notice deadlines, for leases
// whose tenancy hasn't been settled. A lease with a signed renewal, a recorded
// move-out or a sale, or one already month to month, isn't listed.
const prisma = require("./prisma");
const { living } = require("./leaseParties");
const { tenancyStartFor, autoRenewalClauseOf } = require("./leaseChain");
const { rentOn } = require("./rentSchedule");
const { renewalGuide, withRenewals } = require("./renewal");

// [{ lease, guide, tenants }] for a landlord (or one lease), ending within `within` days.
async function endingLeases(userId, { today = new Date(), within = 200, leaseId } = {}) {
  const soon = new Date(today.getTime() + within * 86400000);
  const leases = await prisma.lease.findMany({
    where: {
      userId,
      ...(leaseId ? { id: leaseId } : {}),
      deleted: false,
      property: { archived: false },
      endDate: { not: null, lte: soon },
      status: { in: ["ACTIVE", "EXPIRED"] },
      moveOut: { is: null },
      sale: { is: null },
      AND: [
        // A blank lease type isn't month to month (2026-12-11: "not" alone skipped
        // blanks, so leases without a type never showed as ending).
        { OR: [{ leaseType: null }, { leaseType: { not: "MONTH_TO_MONTH" } }] },
        { OR: [{ stage: { not: "DRAFT" } }, { renewsLeaseId: null, startDate: { lte: today } }] },
      ],
    },
    include: {
      property: { select: { id: true, name: true, address1: true, state: true } },
      leaseTenants: { include: { tenant: { select: { firstName: true, lastName: true } } } },
      renewals: { where: { deleted: false }, select: { id: true, stage: true } },
      moveOut: { select: { id: true } },
      leaseClauses: { select: { sourceTemplateId: true, standsInFor: true } },
    },
  });
  const out = [];
  for (const leaseIn of leases) {
    if (leaseIn.renewals.some((r) => r.stage === "SIGNED")) continue;
    // A lease that renewed itself is reminded about its current term.
    const lease = withRenewals(leaseIn);
    const guide = renewalGuide({ state: lease.property.state, lease: { ...lease, monthlyRent: rentOn(lease, lease.endDate) ?? lease.monthlyRent }, tenancyStart: await tenancyStartFor(lease), today, autoRenewalClause: lease.stage === "DRAFT" ? null : autoRenewalClauseOf(lease) });
    if (!guide) continue;
    const tenants = living(lease.leaseTenants).filter((lt) => lt.role !== "GUARANTOR").map((lt) => `${lt.tenant.firstName} ${lt.tenant.lastName}`);
    out.push({ lease, guide, tenants });
  }
  return out;
}

module.exports = { endingLeases };
