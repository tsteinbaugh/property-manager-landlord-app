// How the law has some clauses look in the lease (docs/pdf-formatting.md,
// phase 1, 2026-12-07): a minimum type size, bold, underlining, capitals or a
// box, for the whole clause or one passage in it. Keyed by provided clause id
// and read by the PDF; a "Your version" copy carries its provided clause's rule
// through `standsInFor` or `sourceTemplateId`. Kept out of `lease-clauses.csv`
// so the clause text stays plain and every state's delta format is unchanged.
//
// A rule: { cite, whole?, parts? }
//   whole: { size?, bold?, underline?, caps?, box? } for the clause's text.
//   parts: [{ from, to?, size?, bold?, underline?, caps? }] for a passage that
//     runs from the start of `from` to the end of `to` (or of `from`). Both are
//     literal text from the clause, with no {{variable}} in them, so they are
//     found in the filled-in text; `formatting.test.js` checks each still
//     matches the library exactly once.
//   size is a floor in points: the PDF prints max(body size, size). The
//   lease body is 12 point everywhere (Taylor, 2026-12-07), which meets every
//   floor of 12 or less; those stay listed as the record of each law, so a
//   smaller body can never slip under one. A rule that wants text larger than
//   the rest of the lease uses ABOVE_BODY.
// Where a statute allows "bold or underlined", bold is used; where the reading
// of a Texas section is in doubt, both (a passage meets either wording).
// Placement (first page, above the signatures) and separate documents are
// phases 2 and 3; this file says only how text looks.

// The lease body size (generateLeasePdf.js BODY_SIZE) plus one point.
const ABOVE_BODY = 13;
const BOLD = { bold: true };
const BOLD_UNDERLINE = { bold: true, underline: true };

const CLAUSE_FORMATTING = {
  // Colorado: C.R.S. § 38-12-505(3)(c)-(d) (SB24-094, read in the signed act 2026-12-07).
  "habitability-notice-co": { cite: "C.R.S. § 38-12-505(3)(d)", whole: { size: 12, bold: true } },
  "habitability-rights-statement-co": { cite: "C.R.S. § 38-12-505(3)(c)", whole: { size: 12, bold: true } },

  // Texas.
  "habitability-timeline-tx": { cite: "Tex. Prop. Code § 92.056(g)", whole: BOLD },
  "keys-tx": {
    cite: "Tex. Prop. Code §§ 92.156(e), 92.162(b)",
    parts: [
      { from: "If Tenant vacates the property in breach of this Lease", to: "as required by law.", ...BOLD_UNDERLINE },
      { from: "Tenant will pay for the repair or replacement of a security device", to: "and not by normal wear and tear.", ...BOLD_UNDERLINE },
    ],
  },
  "deposit-surrender-notice-tx": { cite: "Tex. Prop. Code § 92.103(b)", whole: BOLD_UNDERLINE },
  "tenant-repair-agreement-tx": { cite: "Tex. Prop. Code § 92.006(e)-(f)", whole: BOLD },
  // The whole Section in bold (§ 92.164(b)-(c)); bold also meets
  // the pool-yard reading (at least 10-point bold, Health & Safety Code § 757.009(b));
  // the 12-point body is well above it.
  "security-devices-tx": {
    cite: "Tex. Prop. Code §§ 92.159, 92.164(b); Tex. Health & Safety Code § 757.009(b)",
    whole: BOLD,
    parts: [{ from: "Tenant's requests and notices about security devices must be in writing.", ...BOLD_UNDERLINE }],
  },
  "smoke-alarm-tx": {
    cite: "Tex. Prop. Code § 92.2611(d)(1)",
    parts: [{ from: "Tenant must not disconnect or intentionally damage a smoke alarm", to: "for not complying with this notice.", ...BOLD_UNDERLINE }],
  },
  "parking-rules-tx": { cite: "Tex. Prop. Code § 92.0131(c)", parts: [{ from: "PARKING RULES.", ...BOLD_UNDERLINE }] },
  "landlord-lien-tx": { cite: "Tex. Prop. Code § 54.043(a)", whole: BOLD },

  // New Jersey.
  "window-guard-notice-nj": { cite: "N.J.A.C. 5:10-27.1", whole: BOLD },
  "conversion-statement-nj": { cite: "N.J.S.A. 2A:18-61.9", whole: { caps: true } },
  "default-by-tenant-nj": {
    cite: "N.J.S.A. 2A:18-61.67 (bold, one point larger than the rest of the clause and at least 11 point)",
    parts: [{ from: "IF THE TENANT IS SUCCESSFUL IN ANY ACTION OR SUMMARY PROCEEDING", to: "AS PROVIDED IN THIS LEASE.", size: ABOVE_BODY, bold: true }],
  },
  "social-services-hotline-lease-notice-nj": { cite: "N.J.S.A. 55:13A-7.19(b)", whole: BOLD },

  // Maryland.
  "electronic-signatures-md": { cite: "Md. Code Ann., Com. Law § 21-104(b)(3)", parts: [{ from: "ELECTRONIC SIGNATURES (SEPARATE CONSENT).", ...BOLD }] },
  "high-rise-sprinkler-notice-md": { cite: "Md. Code Ann., Pub. Safety § 9-403(d)(1)", whole: { bold: true, caps: true, box: true } },
  "automatic-renewal-md": { cite: "Md. Code Ann., Real Prop. § 8-208(e)(1)", whole: { box: true } },

  // Automatic renewal: bold, or set apart.
  "auto-renewal-vt": { cite: "9 V.S.A. § 2454a(a)(1)", whole: BOLD },
  "automatic-renewal-hi": { cite: "HRS § 481-9.5 (larger or bold type, or boxed)", whole: BOLD },
  "automatic-renewal-la": { cite: "La. R.S. 9:2716(A) (bold or larger type)", whole: BOLD },
  "automatic-renewal-il": { cite: "815 ILCS 601/10(a)", whole: BOLD },
  "automatic-renewal-id": { cite: "Idaho Code § 48-603G(2) (clear and conspicuous; the cautious course is bold)", whole: BOLD },

  "special-district-representation-pr": { cite: "Ley 351-2000, art. 6.06; Ley 214-2004, art. 20", whole: BOLD },

  // Conspicuous type.
  "jury-waiver-possession-wy": { cite: "Drafting judgment: a jury waiver set out conspicuously (Wyo. Stat. § 1-21-1008)", whole: BOLD },
  "jury-waiver-fl": { cite: "Drafting judgment: a jury waiver set out conspicuously (Fla. Const. art. I, § 22)", whole: BOLD },
  "carpet-cleaning-mn": { cite: "Minn. Stat. § 504B.178, subd. 3(b)(1)", whole: BOLD },
  "tenant-repair-agreement-mn": { cite: "Minn. Stat. § 504B.161, subd. 2", whole: BOLD },
  "periodic-services-entry-sc": { cite: "S.C. Code Ann. § 27-40-530(b)(2)", whole: BOLD },
  "nonpayment-notice-sc": { cite: "S.C. Code Ann. § 27-37-10(B)", whole: BOLD },
  "rent-increase-terms-ma": { cite: "940 Mass. Code Regs. 3.17(3)(a)2", whole: BOLD },
  "water-submetering-ma": { cite: "Mass. Gen. Laws ch. 186, § 22(f)", whole: BOLD },
  "owner-contact-disclosure-ma": { cite: "940 Mass. Code Regs. 3.17(3)(b)", parts: [{ from: "OWNER AND MANAGEMENT CONTACTS.", ...BOLD }] },

  "stop-payment-notice-nv": { cite: "NRS 205.380(5)", whole: BOLD },
  "licensee-status-disclosure-sc": { cite: "S.C. Code Ann. § 40-57-135(F)(1)", whole: { bold: true, underline: true, caps: true } },
  "nonpayment-notice-waiver-tn": { cite: "Tenn. Code Ann. § 66-28-505(b) (twelve-point bold or larger)", whole: { size: 12, bold: true } },

  // New York.
  "environmental-easement-ny": {
    cite: "N.Y. Envtl. Conserv. Law § 71-3605(3)",
    parts: [{ from: "This property is subject to an environmental easement", to: "article 71 of the environmental conservation law.", size: 15, bold: true }],
  },
  "indoor-air-test-notice-ny": { cite: "N.Y. Envtl. Conserv. Law § 27-2405(3)", whole: { size: 12, bold: true } },
  "accommodation-notice-ny": { cite: "9 NYCRR 466.15(d)(1)(iii)", whole: { size: 12 } },
  "sprinkler-disclosure-ny": { cite: "N.Y. Real Prop. Law § 231-a(1) (read 2026-12-07)", whole: BOLD },
  "certificate-of-occupancy-notice-ny": { cite: "N.Y. Real Prop. Law § 235-bb(1)", whole: BOLD },

  "special-district-disclosure-ms": { cite: "Miss. Code Ann. § 19-31-45 (bold, larger than the rest of the lease)", whole: { size: ABOVE_BODY, bold: true } },
  "warranty-waiver-la": { cite: "La. Civ. Code art. 2699", parts: [{ from: "LIMITED WAIVER OF WARRANTY.", ...BOLD }] },

  // Connecticut (both read 2026-12-07): one font, at least 12-point bold.
  "sprinkler-notice-ct": { cite: "Conn. Gen. Stat. § 47a-3f(b)-(c)", whole: { size: 12, bold: true } },
  "early-termination-ct": {
    cite: "Conn. Gen. Stat. § 42-150u(a)",
    parts: [{ from: "I ACKNOWLEDGE THAT THIS CONTRACT CONTAINS A LIQUIDATED DAMAGES PROVISION.", size: 12, bold: true }],
  },

  // Prominent headings.
  "owner-disclosure-de": { cite: "25 Del. C. § 5105(a)", parts: [{ from: "OWNER AND AGENT DISCLOSURE.", ...BOLD }] },
  "flood-disclosure-in": { cite: "Ind. Code § 32-31-1-21", parts: [{ from: "FLOOD PLAIN DISCLOSURE:", ...BOLD }] },
  "landlord-disclosure-ok": { cite: "Okla. Stat. tit. 41, § 116(A)", parts: [{ from: "PERSON AUTHORIZED TO ACCEPT SERVICE AND NOTICES:", ...BOLD }] },
  "flood-disclosure-ok": { cite: "Okla. Stat. tit. 41, § 113a(A)", parts: [{ from: "FLOODING DISCLOSURE:", ...BOLD }] },

  // California and Michigan type floors (California's are below the body size,
  // recorded so a smaller body type can never go under them).
  "flood-disclosure-ca": { cite: "Gov. Code § 8589.45", whole: { size: 8 } },
  "sex-offender-registry-notice-ca": { cite: "Civ. Code § 2079.10a(a)(3)", whole: { size: 8 } },
  "water-submeter-disclosure-ca": { cite: "Civ. Code § 1954.204", whole: { size: 10 } },
  "bed-bug-disclosure-ca": { cite: "Civ. Code § 1954.603", whole: { size: 10 } },
  "tpa-notice-ca": { cite: "Civ. Code § 1946.2(f)(3)", whole: { size: 12 } },
  "truth-in-renting-notice-mi": { cite: "Mich. Comp. Laws § 554.634(2)", whole: { size: 12, bold: true } },
};

// Where the law puts a clause (phase 2, 2026-12-07). The clause keeps its
// section number on screen and in the PDF; its usual spot in the PDF lists it
// with where it is printed.
//   place: "top"             the very top of the lease's first page (in this order)
//          "firstPage"       on the first page, after the money terms (in this order)
//          "aboveSignatures" immediately above the signature lines, on their page
//          "withMoney"       right after the rent and fees block, on its page
//   after: [ids]             right after the first of these clauses on the
//                            lease, under its heading (orderAndLabelClauses)
//   covers: what a first-page clause already states, so the PDF's own rent
//          block leaves it out rather than repeat it (Taylor, 2026-12-07):
//          "money" (rent, fees, deposits, late fee) or "dates" (start and end).
//   doubleSize: the clause prints at twice the lease's body size and nothing
//          else in the lease is printed larger than the body (Nevada).
const CLAUSE_PLACEMENT = {
  "sfr-occupancy-disclosure-nv": { cite: "NRS 118A.200(4)", place: "top", doubleSize: true },
  "fee-disclosure-first-page-il": { cite: "765 ILCS 705/35(b) (after the Summary of Rights pages, 765 ILCS 752/20)", place: "top", covers: ["money"] },
  "conversion-statement-nj": { cite: "N.J.S.A. 2A:18-61.9 (the first clause of the lease)", place: "firstPage" },
  "lease-term-limitation-mn": { cite: "Minn. Stat. § 504B.146", place: "firstPage", covers: ["dates"] },
  "required-fees-mn": { cite: "Minn. Stat. § 504B.120, subd. 1", place: "firstPage", covers: ["money"] },
  "prorated-rent-mn": { cite: "Minn. Stat. § 504B.146", place: "firstPage" },
  "fee-disclosure-statement-va": { cite: "Va. Code Ann. § 55.1-1204.1 (beginning on the first page)", place: "firstPage", covers: ["money"] },
  "rent-single-figure-nv": { cite: "NRS 118A.200(8) (the utility statement on the same page as the Monthly Rent figure)", place: "withMoney" },
  "indoor-air-test-notice-ny": { cite: "N.Y. Envtl. Conserv. Law § 27-2405(3)", place: "firstPage" },
  "licensee-status-disclosure-sc": { cite: "S.C. Code Ann. § 40-57-135(F)(1)", place: "firstPage" },
  "automatic-renewal-il": { cite: "815 ILCS 601/10(a)", place: "aboveSignatures" },
  "special-district-disclosure-ms": { cite: "Miss. Code Ann. § 19-31-45", place: "aboveSignatures" },
  "water-power-availability-gu": { cite: "21 GCA § 60314(a) (drafting judgment: the statement the transferee signs, set just before the signatures)", place: "aboveSignatures" },
  "lease-notice-initial-requirement-nd": { cite: "N.D.C.C. § 47-16-15(4) (initials next to the notice requirement)", after: ["termination-notice-nd"], joined: true },
  "fee-disclosure-ri": { cite: "R.I. Gen. Laws § 34-18-15(a)(1) (the same section as the Monthly Rent)", after: ["rent-payment"] },
};

function placementFor(clause) {
  const key = ruleKeyFor(clause);
  return (key && CLAUSE_PLACEMENT[key]) || null;
}

// The order "top" and "firstPage" clauses print in.
const PLACEMENT_ORDER = Object.keys(CLAUSE_PLACEMENT);

// The provided clause whose rule a lease clause follows: a copy stands in for
// it, a provided one is it.
function ruleKeyFor(clause) {
  return clause?.standsInFor || clause?.sourceTemplateId || null;
}

function formatFor(clause) {
  const key = ruleKeyFor(clause);
  return (key && CLAUSE_FORMATTING[key]) || null;
}

// Splits filled-in clause text into runs: [{ text, size, bold, underline, caps }].
// `base` is the body type ({ size }). A passage the text no longer contains (a
// landlord's edit) is reported in `missing` and prints plain.
function runsFor(clause, text, base = { size: 12 }) {
  const rule = formatFor(clause);
  const whole = rule?.whole || {};
  const style = (extra = {}) => ({
    size: Math.max(base.size, whole.size || 0, extra.size || 0),
    bold: Boolean(whole.bold || extra.bold),
    underline: Boolean(whole.underline || extra.underline),
    caps: Boolean(whole.caps || extra.caps),
  });
  const marks = [];
  const missing = [];
  for (const part of rule?.parts || []) {
    const start = text.indexOf(part.from);
    let end = -1;
    if (start >= 0) {
      if (part.to) {
        const toAt = text.indexOf(part.to, start);
        end = toAt >= 0 ? toAt + part.to.length : -1;
      } else end = start + part.from.length;
    }
    if (start < 0 || end < 0) missing.push(part);
    else marks.push({ start, end, part });
  }
  marks.sort((a, b) => a.start - b.start);
  const runs = [];
  let at = 0;
  for (const m of marks) {
    if (m.start < at) continue; // overlapping passages: the first wins
    if (m.start > at) runs.push({ text: text.slice(at, m.start), ...style() });
    runs.push({ text: text.slice(m.start, m.end), ...style(m.part) });
    at = m.end;
  }
  if (at < text.length || runs.length === 0) runs.push({ text: text.slice(at), ...style() });
  for (const r of runs) if (r.caps) r.text = r.text.toUpperCase();
  return { runs, box: Boolean(whole.box), titleSize: Math.max(base.size, whole.size || 0), missing };
}

module.exports = { CLAUSE_FORMATTING, CLAUSE_PLACEMENT, PLACEMENT_ORDER, formatFor, placementFor, runsFor, ruleKeyFor };
