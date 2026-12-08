const { CLAUSE_GROUPS } = require("./clauseGroups");
const { placementFor, separateFor, ruleKeyFor, PLACEMENT_ORDER } = require("./clauseFormatting");

// Clauses the law puts on the first page or immediately above the signatures
// print there only, without a section number (Taylor, 2026-12-07: a lease
// shouldn't open with "2.1"); on screen they're listed first and last under
// these headings, with `ownGroup` keeping their section.
const FIRST_PAGE = "First page of the lease";
const ABOVE_SIGNATURES = "Immediately above the signatures";
const FRONT = ["top", "firstPage", "withMoney"];
// A clause the law keeps out of the lease entirely (clauseFormatting.js
// CLAUSE_SEPARATE kind "omit"): listed last on screen, never numbered or printed.
const NOT_IN_LEASE = "Its own document, not printed in the lease";
const omitted = (c) => separateFor(c)?.kind === "omit";

// Sorts a lease's clauses by (group's position in the fixed list, attach
// order) and labels each with its computed section number — e.g. the 2nd
// clause in the 3rd group actually used on this lease becomes "3.2". Groups
// with no clauses on this lease are skipped entirely (compact numbering, no
// gaps), matching how a real lease reads. One shared implementation used by
// both the JSON API response and the PDF generator, so on-screen numbering
// and the generated document can never drift apart.
//
// A clause the law places right after another (clauseFormatting.js `after`,
// 2026-12-07: North Dakota's initials beside the notice requirement, Rhode
// Island's fees in the Monthly Rent's section) moves to just after the first
// of its targets on the lease and is listed under that clause's heading
// (`group`; its own stays in `ownGroup`). Without a target it stays put.
function orderAndLabelClauses(leaseClauses) {
  const placeOf = (c) => placementFor(c)?.place;
  const byPlacement = (a, b) => PLACEMENT_ORDER.indexOf(ruleKeyFor(a)) - PLACEMENT_ORDER.indexOf(ruleKeyFor(b));
  const front = leaseClauses
    .filter((c) => FRONT.includes(placeOf(c)))
    .sort(byPlacement)
    .map((c) => ({ ...c, group: FIRST_PAGE, ownGroup: c.group, sectionLabel: null }));
  const back = leaseClauses
    .filter((c) => placeOf(c) === "aboveSignatures")
    .sort(byPlacement)
    .map((c) => ({ ...c, group: ABOVE_SIGNATURES, ownGroup: c.group, sectionLabel: null }));
  const apart = leaseClauses.filter((c) => !placeOf(c) && omitted(c)).map((c) => ({ ...c, group: NOT_IN_LEASE, ownGroup: c.group, sectionLabel: null }));
  const sorted = leaseClauses.filter((c) => !placeOf(c) && !omitted(c)).sort((a, b) => {
    const groupDiff = CLAUSE_GROUPS.indexOf(a.group) - CLAUSE_GROUPS.indexOf(b.group);
    return groupDiff !== 0 ? groupDiff : a.order - b.order;
  });
  for (const clause of sorted.filter((c) => placementFor(c)?.after)) {
    const keys = placementFor(clause).after;
    const target = sorted.find((c) => c !== clause && keys.includes(ruleKeyFor(c)));
    if (!target) continue;
    sorted.splice(sorted.indexOf(clause), 1);
    // `joined`: printed as the end of that clause, untitled and unnumbered
    // (Taylor, 2026-12-07: North Dakota's initials directly under the notice).
    const joinedTo = placementFor(clause).joined ? target.id : undefined;
    sorted.splice(sorted.indexOf(target) + 1, 0, { ...clause, group: target.group, ownGroup: clause.group, joinedTo });
  }

  const groupPositions = [];
  let currentGroup = null;
  let indexInGroup = 0;

  const numbered = sorted.map((clause) => {
    if (clause.group !== currentGroup) {
      currentGroup = clause.group;
      groupPositions.push(currentGroup);
      indexInGroup = 0;
    }
    if (clause.joinedTo) return { ...clause, sectionLabel: null };
    indexInGroup += 1;
    return { ...clause, sectionLabel: `${groupPositions.length}.${indexInGroup}` };
  });
  return [...front, ...numbered, ...back, ...apart];
}

module.exports = { orderAndLabelClauses, FIRST_PAGE, ABOVE_SIGNATURES, NOT_IN_LEASE };
