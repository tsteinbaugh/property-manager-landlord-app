// Who is on a lease now (Taylor, 2026-12-06). A signed lease's tenant list
// changes only by a signed addendum: "Add a tenant" adds a LeaseTenant row from
// its date; "A tenant leaves" marks the row with the day they leave and whether
// they're released after it. Rows are never deleted.
//
//   party   still bound by the lease: everyone except a tenant released on or
//           before today. Signs later addenda, is on the Settlement card and
//           the move-out report.
//   living  still living there: no leaving day, or one after today. A renewal
//           is for these tenants.

const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10));
const todayYmd = (today) => ymd(today || new Date());

function isParty(lt, today) {
  return !(lt.released === true && lt.leftOn && ymd(lt.leftOn) <= todayYmd(today));
}

function isLiving(lt, today) {
  return !lt.leftOn || ymd(lt.leftOn) > todayYmd(today);
}

const parties = (leaseTenants, today) => (leaseTenants || []).filter((lt) => isParty(lt, today));
const living = (leaseTenants, today) => (leaseTenants || []).filter((lt) => isLiving(lt, today));

// A tenant's change line for the lease page, or null.
function changeLine(lt, addenda = []) {
  const num = (id) => addenda.find((a) => a.id === id)?.number;
  const parts = [];
  if (lt.addedOn) parts.push({ kind: "added", on: ymd(lt.addedOn), addendum: num(lt.addedByAddendumId) || null });
  // A tenant's own notice (a victim protection notice) is a record, not an addendum.
  const notice = addenda.find((a) => a.id === lt.leftByAddendumId)?.kind === "VICTIM_NOTICE";
  if (lt.leftOn) parts.push({ kind: lt.released ? "released" : "left", on: ymd(lt.leftOn), addendum: notice ? null : num(lt.leftByAddendumId) || null, notice });
  return parts.length ? parts : null;
}

module.exports = { isParty, isLiving, parties, living, changeLine };
