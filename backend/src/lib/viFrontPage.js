// The Virgin Islands plain-language front page (12A V.I.C. § 259(c);
// residential leases are covered, § 258(b)): under the caption "PLEASE READ
// THIS" in 12-point bold capitals, a statement in 10-point bold, not all
// capitals, highlighting every provision that restricts or reduces the
// tenant's rights or is designed for the landlord's protection (§ 259(c)(1)-(2),
// quoted in `edu-plain-language-consumer-statement-vi`). Taylor decided
// 2026-10-22 that the builder assembles it (backlog M.15, built 2026-12-08).
//
// Which provided clauses go on the list is the research's call, flagged in
// each Virgin Islands clause's notes ("Plain-language front page (12A V.I.C.
// § 259(c)(1)): list" or "not listed"). The landlord's own clauses, a clause
// without a flag and the lease's Notes / Special Terms are listed too: the
// app can't tell what they say, and listing one too many costs nothing. The
// $25,000 threshold (§ 258(a)) is unsettled, so every Virgin Islands lease
// gets the statement (the row's cautious course).

const { CLAUSE_RESEARCH_METADATA } = require("./clauseResearchMetadata");
const { ruleKeyFor, printedTitle } = require("./clauseFormatting");

const FLAG = /Plain-language front page \(12A V\.I\.C\. § 259\(c\)\(1\)\): (list|not listed)/;

// "list", "not listed" or null (no flag) for a provided clause id.
function frontPageFlag(templateId) {
  const m = FLAG.exec(CLAUSE_RESEARCH_METADATA[templateId]?.notes || "");
  return m ? m[1] : null;
}

const listed = (clause) => {
  const key = ruleKeyFor(clause);
  return !key || frontPageFlag(key) !== "not listed";
};

// The statement's parts for a Virgin Islands lease, or null elsewhere:
// { caption, intro, items: ["3.2 Late Fee", ...] }. `clauses` are the
// lease's clauses as the PDF prints them (numbered by orderAndLabelClauses).
function viFrontPage({ property, lease, clauses = [] }) {
  if (property?.state !== "VI") return null;
  const items = clauses.filter(listed).map((c) => (c.sectionLabel ? `${c.sectionLabel} ${printedTitle(c)}` : printedTitle(c)));
  if (lease?.notes) items.unshift("Notes / Special Terms");
  return {
    caption: "PLEASE READ THIS",
    intro: items.length
      ? "These parts of this Lease restrict or reduce Tenant's rights, or are written to protect Landlord. Read each of them carefully before signing:"
      : "No part of this Lease restricts or reduces Tenant's rights or is written to protect Landlord.",
    items,
  };
}

module.exports = { frontPageFlag, viFrontPage };
