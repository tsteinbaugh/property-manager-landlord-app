// The lease's place in a tenant's stay, shared by the lease page and the
// tenant portal: the earlier lease a renewing tenant had, when the stay began,
// and the automatic renewal clause a lease carries.
const prisma = require("./prisma");
const { ruleKeyFor } = require("./clauseFormatting");
const { AUTO_RENEWAL } = require("./pickerRules");

// The earlier lease a renewing tenant had at this property, for Colorado's
// once-in-12-months rent limit: a lease on the same property sharing a tenant,
// starting earlier and ending within a month of this one's start (consecutive
// occupancy), or still open-ended.
async function priorLeaseFor(lease) {
  const tenantIds = (lease.leaseTenants || []).map((lt) => lt.tenantId);
  if (tenantIds.length === 0 || !lease.startDate) return null;
  const prior = await prisma.lease.findFirst({
    where: { id: { not: lease.id }, propertyId: lease.propertyId, deleted: false, startDate: { lt: lease.startDate }, leaseTenants: { some: { tenantId: { in: tenantIds } } } },
    orderBy: { startDate: "desc" },
  });
  if (!prior) return null;
  const monthBefore = new Date(new Date(lease.startDate).getTime() - 31 * 24 * 60 * 60 * 1000);
  return !prior.endDate || new Date(prior.endDate) >= monthBefore ? prior : null;
}

// When the tenant's stay began: walk back through renewals and earlier leases
// with the same tenants at the property.
async function tenancyStartFor(lease) {
  let current = lease;
  for (let i = 0; i < 20; i++) {
    const prior = current.renewsLeaseId
      ? await prisma.lease.findUnique({ where: { id: current.renewsLeaseId }, include: { leaseTenants: true } })
      : await priorLeaseFor({ ...current, leaseTenants: current.leaseTenants || (await prisma.leaseTenant.findMany({ where: { leaseId: current.id } })) });
    if (!prior) break;
    current = prior;
  }
  return current.startDate;
}

// The automatic renewal clause on this lease, when it renews itself (the Renewal
// card's answer, or Wyoming's one clause answered Yes), else null.
function autoRenewalClauseOf(lease) {
  const f = lease.facts || {};
  if (f.automaticRenewal === "no") return null;
  for (const c of lease.leaseClauses || []) {
    const key = ruleKeyFor(c);
    if (AUTO_RENEWAL.includes(key)) return key;
    if (key === "lease-renewal-and-holdover-wy" && f.automaticRenewal === "yes") return key;
  }
  return null;
}

module.exports = { priorLeaseFor, tenancyStartFor, autoRenewalClauseOf };
