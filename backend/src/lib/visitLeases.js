// Which lease a visit falls under (Taylor, 2026-12-12): the signed lease
// covering the visit's day, worked out by the app, never picked by the
// landlord. No lease covers it: the property is vacant then, so the visit
// needs no notice and has no tenants.
//
// A scheduled visit follows the leases: moving it, or signing a lease that
// covers its day, switches it (syncVisitLeases). A visit whose notice went out,
// an emergency entry and a recorded visit stay with the lease they had, and so
// does one with no repair request (a vacant visit shows only on its request).
const prisma = require("./prisma");

const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : new Date(d).toISOString()).slice(0, 10));

// The signed leases of a property that could cover a visit.
function signedLeases(propertyId) {
  return prisma.lease.findMany({
    where: { propertyId, stage: "SIGNED", deleted: false },
    select: { id: true, startDate: true, endDate: true, status: true },
    orderBy: { startDate: "desc" },
  });
}

// The lease covering a day ("YYYY-MM-DD"), or null. A month-to-month lease, or
// one with no end date, runs on; a renewal starting the day after wins its own days.
function leaseOn(leases, day) {
  const d = ymd(day);
  if (!d) return null;
  return (
    leases.find((l) => {
      if (!l.startDate || ymd(l.startDate) > d) return false;
      if (l.status === "MONTH_TO_MONTH" || !l.endDate) return l.status !== "TERMINATED" || ymd(l.endDate || d) >= d;
      return ymd(l.endDate) >= d;
    }) || null
  );
}

// Bring a property's scheduled visits in line with its leases.
async function syncVisitLeases(propertyId) {
  const visits = await prisma.visit.findMany({ where: { propertyId, status: "SCHEDULED", emergency: false } });
  if (!visits.length) return;
  const leases = await signedLeases(propertyId);
  const noticed = new Set(
    (await prisma.sentNotice.findMany({ where: { kind: "VISIT_NOTICE", leaseId: { in: visits.map((v) => v.leaseId).filter(Boolean) } }, select: { fields: true } })).map((n) => n.fields?.visitId),
  );
  for (const v of visits) {
    if (noticed.has(v.id)) continue;
    const id = leaseOn(leases, v.date)?.id || null;
    // Vacant only with a repair request to show it on; otherwise it stays put.
    if (!id && !v.maintenanceRequestId) continue;
    if (id !== v.leaseId) await prisma.visit.update({ where: { id: v.id }, data: { leaseId: id } });
  }
}

module.exports = { signedLeases, leaseOn, syncVisitLeases, ymd };
