// Known conditions (Taylor, 2026-11-28): a property answer that can change
// between leases (`recheck` in the catalog: bed bugs, code violations, mold,
// lead knowledge, drug contamination) is kept on the property, with the time it
// was last given (Property.factDates). A lease uses it only once it's confirmed
// still true for that lease (Lease.confirmedConditions), or was given after the
// lease was created; until then the clauses treat it as unanswered, so an old
// answer never prints on a new lease unseen.
const { CATALOG, isVisible } = require("./factCatalog");

const RECHECK = CATALOG.property.filter((q) => q.recheck);
const RECHECK_IDS = new Set(RECHECK.map((q) => q.id));

const answered = (v) => v !== undefined && v !== null && v !== "" && !(Array.isArray(v) && v.length === 0);
const time = (v) => (v ? new Date(v).getTime() : 0);

// The changeable answers on this lease's property that still need a look.
function conditionsToConfirm(lease) {
  const property = lease.property;
  if (!property) return [];
  const facts = property.facts || {};
  const dates = property.factDates || {};
  const confirmed = lease.confirmedConditions || {};
  return RECHECK.filter((q) => isVisible(q, [property.state], facts) && answered(facts[q.id]))
    .filter((q) => {
      const given = time(dates[q.id]);
      if (given && given > time(lease.createdAt)) return false;
      return !(confirmed[q.id] && time(confirmed[q.id]) >= given);
    })
    .map((q) => ({ id: q.id, value: facts[q.id], answeredAt: dates[q.id] || null }));
}

// The lease with those answers hidden from its property.
function gateConditions(lease) {
  const pending = conditionsToConfirm(lease);
  if (pending.length === 0) return lease;
  const facts = { ...(lease.property.facts || {}) };
  for (const { id } of pending) delete facts[id];
  return { ...lease, property: { ...lease.property, facts } };
}

// Stamps the time on each changeable answer a property save changes.
function stampFactDates(before = {}, after = {}, dates = {}, now = new Date()) {
  const next = { ...dates };
  for (const id of RECHECK_IDS) {
    if (JSON.stringify(before[id] ?? null) !== JSON.stringify(after[id] ?? null)) next[id] = now.toISOString();
  }
  return next;
}

module.exports = { RECHECK_IDS, conditionsToConfirm, gateConditions, stampFactDates };
