// Draft, out for signing, signed (Taylor, 2026-11-24 and 2026-11-29).
//
// A draft follows the clause library: each provided clause shows the
// library's current wording, and a wording change the landlord hasn't
// reviewed and approved, or a clause the library no longer offers in the
// lease's state, holds the PDF. Locking for signing freezes the lease: each
// clause keeps the text it read, filled in, at that moment (frozenText), and
// nothing on the lease changes until signing is canceled. A signed lease is
// frozen forever.
const { CLAUSE_TEMPLATES } = require("./clauseTemplates");

const STAGES = ["DRAFT", "OUT_FOR_SIGNING", "SIGNED"];
const TEMPLATE_BY_ID = new Map(CLAUSE_TEMPLATES.map((t) => [t.id, t]));

const isFrozen = (lease) => Boolean(lease) && lease.stage !== "DRAFT";

// How a provided clause on a draft compares with the library:
// null (matches), { status: "UPDATED", latest } or { status: "RETIRED" }.
function libraryStatus(leaseClause, state) {
  if (!leaseClause.sourceTemplateId) return null;
  const t = TEMPLATE_BY_ID.get(leaseClause.sourceTemplateId);
  if (!t || !(t.states || []).includes(state)) return { status: "RETIRED" };
  if (t.bodyText !== leaseClause.bodyText || t.title !== leaseClause.title) {
    return { status: "UPDATED", latest: { title: t.title, bodyText: t.bodyText, group: t.group } };
  }
  return null;
}

// The draft's clauses as they read now: an updated clause shows the library's
// current wording, with the approved wording kept beside it for the review;
// each carries its `library` status.
function currentClauses(lease) {
  const state = lease.property?.state ?? null;
  return (lease.leaseClauses || []).map((c) => {
    const library = isFrozen(lease) ? null : libraryStatus(c, state);
    if (library?.status === "UPDATED") {
      return { ...c, ...library.latest, approvedTitle: c.title, approvedBodyText: c.bodyText, library: { status: "UPDATED" } };
    }
    return { ...c, library };
  });
}

// The clauses a draft's PDF waits on until the landlord reviews them.
function clausesNeedingReview(clauses) {
  return clauses.filter((c) => c.library).map((c) => ({ id: c.id, title: c.title, status: c.library.status }));
}

// Why a lease can't be changed right now, or null when it can.
function frozenError(lease) {
  if (lease.stage === "SIGNED") return "This lease is signed, so it can't be changed. A change after signing is an addendum.";
  if (lease.stage === "OUT_FOR_SIGNING") return "This lease is out for signing, so it's locked. Cancel signing to edit it.";
  return null;
}

module.exports = { STAGES, isFrozen, libraryStatus, currentClauses, clausesNeedingReview, frozenError, TEMPLATE_BY_ID };
