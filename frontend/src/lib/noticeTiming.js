// Where a tenant's move-out day falls, the same test as the backend's
// `timing` in backend/src/lib/tenantNotice.js (tested there; change both
// together; tenantNotice.test.js checks they agree). `shown` is the notice guide: notStarted, termEnds, earliestEnd,
// leaseEarliest, late, autoRenews. Taylor, 2026-12-10.
export function noticeTiming(moveOutOn, shown) {
  if (!shown || !moveOutOn) return "UNKNOWN";
  if (shown.notStarted && moveOutOn < shown.notStarted) return "BEFORE_START";
  const end = shown.termEnds;
  if (end) {
    if (moveOutOn < end) return "BEFORE_END";
    if (!shown.late) return moveOutOn === end ? "ON_TIME" : "AFTER_END";
    if (shown.autoRenews || !shown.earliestEnd) return moveOutOn === end ? "SHORT_NOTICE" : "AFTER_END";
    return moveOutOn < shown.earliestEnd ? "SHORT_NOTICE" : "ON_TIME";
  }
  const by = shown.earliestEnd || shown.leaseEarliest;
  if (by) return moveOutOn < by ? "SHORT_NOTICE" : "ON_TIME";
  return "UNKNOWN";
}

export const isEarly = (t) => t === "BEFORE_START" || t === "BEFORE_END";
