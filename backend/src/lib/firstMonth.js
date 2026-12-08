// The lease's first partial rent period (Taylor, 2026-11-30). Rent is due on
// the lease's rent due day (Lease.rentDueDay, 1 to 28; blank = the 1st), so a
// lease that starts on another day has a partial first period: from the start
// date to the day before the next due day. Its prorated rent is the monthly
// rent times the partial days over the days in the rent period the start date
// falls in (due day to due day; for rent due on the 1st, that's the calendar
// month). frontend/src/components/LeaseTermsSections.jsx (firstMonthFacts)
// does the same math for the lease page.

const DAY = 24 * 60 * 60 * 1000;

function utcDay(date) {
  const d = new Date(date);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
}

function firstPartialPeriod(lease) {
  if (!lease?.startDate) return null;
  const start = utcDay(lease.startDate);
  const dueDay = lease.rentDueDay || 1;
  const y = start.getUTCFullYear();
  const m = start.getUTCMonth();
  if (start.getUTCDate() === dueDay) return { partial: false, start, nextDue: start, dueDay };
  const nextDue = start.getUTCDate() < dueDay ? new Date(Date.UTC(y, m, dueDay)) : new Date(Date.UTC(y, m + 1, dueDay));
  const prevDue = new Date(Date.UTC(nextDue.getUTCFullYear(), nextDue.getUTCMonth() - 1, dueDay));
  const days = Math.round((nextDue - start) / DAY);
  const periodDays = Math.round((nextDue - prevDue) / DAY);
  const lastDay = new Date(nextDue.getTime() - DAY);
  const rent = lease.monthlyRent == null ? null : Number(lease.monthlyRent);
  const prorated = rent == null ? null : Math.round(((rent * days) / periodDays) * 100) / 100;
  return { partial: true, start, nextDue, lastDay, days, periodDays, prorated, dueDay };
}

// What the tenant owes for the partial first period, from the lease page's
// First month answer: the landlord's own figure or the worked-out one for
// Prorated, nothing for Waived, the full rent for Full. Unanswered is null.
function firstPartialRent(lease, fullRent) {
  const info = firstPartialPeriod(lease);
  if (!info?.partial) return null;
  const f = lease.facts || {};
  if (f.firstMonthRent === "PRORATED") return f.firstMonthAmount != null ? Number(f.firstMonthAmount) : info.prorated;
  if (f.firstMonthRent === "WAIVED") return 0;
  if (f.firstMonthRent === "FULL") return fullRent ?? (lease.monthlyRent == null ? null : Number(lease.monthlyRent));
  return null;
}

// The last partial period of a fixed-term lease (Taylor, 2026-11-30): from the
// last rent due day on or before the end date through the end date, prorated
// over the days in that rent period. A lease ending the day before a due day
// ends on a full period. Month-to-month leases have none. In Minnesota the
// daily rate is over the calendar days of the calendar month the lease
// expires in (Minn. Stat. § 504B.116(b), 2026-12-07; the same for rent due on
// the 1st), read from `lease.property.state` (RENT_TRACKER_INCLUDE loads it).
function lastPartialPeriod(lease) {
  if (!lease?.startDate || !lease.endDate || lease.leaseType === "MONTH_TO_MONTH" || lease.status === "MONTH_TO_MONTH") return null;
  const end = utcDay(lease.endDate);
  const start = utcDay(lease.startDate);
  const dueDay = lease.rentDueDay || 1;
  const y = end.getUTCFullYear();
  const m = end.getUTCMonth();
  const lastDue = end.getUTCDate() >= dueDay ? new Date(Date.UTC(y, m, dueDay)) : new Date(Date.UTC(y, m - 1, dueDay));
  const nextDue = new Date(Date.UTC(lastDue.getUTCFullYear(), lastDue.getUTCMonth() + 1, dueDay));
  if (lastDue < start) return null; // shorter than one period: the first period covers it
  if (end.getTime() + DAY === nextDue.getTime()) return { partial: false, lastDue, end, dueDay };
  const days = Math.round((end - lastDue) / DAY) + 1;
  const periodDays = lease.property?.state === "MN" ? new Date(Date.UTC(y, m + 1, 0)).getUTCDate() : Math.round((nextDue - lastDue) / DAY);
  return { partial: true, lastDue, end, days, periodDays, dueDay };
}

module.exports = { firstPartialPeriod, firstPartialRent, lastPartialPeriod };
