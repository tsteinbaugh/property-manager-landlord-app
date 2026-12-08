// How the law has some clauses look in the lease (docs/pdf-formatting.md,
// phase 1, 2026-12-07): a minimum type size, bold, underlining, capitals or a
// box, for the whole clause or one passage in it. Keyed by provided clause id
// and read by the PDF; a "Your version" copy carries its provided clause's rule
// through `standsInFor` or `sourceTemplateId`. Kept out of `lease-clauses.csv`
// so the clause text stays plain and every state's delta format is unchanged.
//
// A rule: { cite, whole?, parts? }
//   whole: { size?, bold?, underline?, caps?, box? } for the clause's text.
//   title: the clause's title as printed in the PDF, where the law names it
//     (the screen keeps the library title).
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
  // The vehicle and towing rules are parking rules too: on their own they print
  // under the title the section requires (capitals, bold); with the Parking
  // Rules clause they print inside its paragraph (CLAUSE_PLACEMENT).
  "parking-vehicle-rules-tx": { cite: "Tex. Prop. Code § 92.0131(c)", title: "PARKING RULES" },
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
  // Civ. Code § 1945.5 (read 2026-12-07 on leginfo): the provision "in at least
  // eight-point boldface type ... in the body of the lease agreement and a
  // recital of the fact that such provision is contained in the body of the
  // agreement" in eight-point bold "immediately prior to the place where the
  // lessee executes the agreement". `recital` prints just above the signatures.
  "automatic-renewal-ca": { cite: "Civ. Code § 1945.5", whole: BOLD, recital: "an automatic renewal provision" },
  "automatic-renewal-hi": { cite: "HRS § 481-9.5 (larger or bold type, or boxed)", whole: BOLD },
  "automatic-renewal-la": { cite: "La. R.S. 9:2716(A) (bold or larger type)", whole: BOLD },
  "automatic-renewal-il": { cite: "815 ILCS 601/10(a)", whole: BOLD },
  // Consumer automatic-renewal laws that may reach a lease ask for the renewal
  // terms "clearly and conspicuously" in the contract (2026-12-07); bold, as in IL.
  "automatic-renewal-ct": { cite: "Conn. Gen. Stat. § 42-158ff(b)", whole: BOLD },
  "automatic-renewal-dc": { cite: "D.C. Code § 28A-203(a)", whole: BOLD },
  "automatic-renewal-fl": { cite: "Fla. Stat. § 501.165(2)(a)", whole: BOLD },
  "automatic-renewal-ga": { cite: "O.C.G.A. § 13-12-3 (cautious course)", whole: BOLD },
  "automatic-renewal-ky": { cite: "KRS 365.400(3), 365.402(1)(a)", whole: BOLD },
  "automatic-renewal-ma": { cite: "940 CMR 38.05(2)", whole: BOLD },
  "automatic-renewal-nc": { cite: "N.C. Gen. Stat. § 75-41(a)(1)", whole: BOLD },
  "automatic-renewal-ar": { cite: "Ark. Code Ann. § 4-86-112(a)(2), (b)(1)", whole: BOLD },
  "automatic-renewal-tn": { cite: "Tenn. Code Ann. § 47-18-133(a)(1)", whole: BOLD },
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
  "parking-vehicle-rules-tx": { cite: "Tex. Prop. Code § 92.0131(c) (the parking rules in the paragraph titled Parking Rules)", after: ["parking-rules-tx"], joined: true },
  "fee-disclosure-ri": { cite: "R.I. Gen. Laws § 34-18-15(a)(1) (the same section as the Monthly Rent)", after: ["rent-payment"] },
  // Add-ons to the Holdover section, which they refer to (IL and IN decision
  // logs: placed after holdover-ca; 2026-12-08).
  "holdover-rate-il": { cite: "IL decision log (an add-on to the Holdover section)", after: ["holdover-ca"] },
  "holdover-rate-in": { cite: "IN decision log (an add-on to the Holdover section)", after: ["holdover-ca"] },
};

function placementFor(clause) {
  const key = ruleKeyFor(clause);
  return (key && CLAUSE_PLACEMENT[key]) || null;
}

// The order "top" and "firstPage" clauses print in.
const PLACEMENT_ORDER = Object.keys(CLAUSE_PLACEMENT);

// Clauses the law wants as a document of their own, signed apart from the
// lease (phase 3, Taylor, 2026-12-07: "own document"). The lease prints the
// clause's title and one line saying so (`kind` picks it); the text prints as
// its own document from the lease page's "Give the tenant" item, the one whose
// `clauses` list this clause (writtenDocuments.js clauseWriter). Each cites
// the law that keeps it out of the lease.
//   kind: what the lease prints in its place (SEPARATE_LINES): "disclosure"
//         (given to the tenant), "agreement" (signed by both), "addendum",
//         "rider", "authorization" (signed by the tenant), or "omit" (nothing
//         at all: a notice the law keeps out of the lease, or an agreement
//         made after it). `line` overrides the kind's line.
//   also: true keeps the clause in the lease as it is (the law wants it there,
//         or allows it there but due earlier) and also prints it on its own.
//   ownPage: true instead keeps the clause in the lease on a page of its own,
//         where the law allows that in place of a separate document.
// Most chore agreements need a separate writing only for a unit that isn't a
// single-family residence; a separate signed writing is lawful for every unit,
// so they're always printed on their own (2026-12-07).
const CLAUSE_SEPARATE = {
  // Agreements signed by both, apart from the lease.
  "maintenance-allocation-az": { kind: "agreement", cite: "A.R.S. § 33-1324(D) (a separate writing signed by the parties)" },
  "maintenance-allocation-de": { kind: "agreement", cite: "25 Del. C. § 5305(c) (a conspicuous writing, separate from the rental agreement)" },
  "maintenance-allocation-ia": { kind: "agreement", cite: "Iowa Code § 562A.15(3) (a separate writing signed by the parties)" },
  "maintenance-allocation-ks": { kind: "agreement", cite: "K.S.A. 58-2553(c) (a separate written agreement signed by the parties); AS 34.03.100(d) (a separate writing signed by the parties)" },
  "maintenance-allocation-ky": { kind: "agreement", cite: "KRS 383.595(4) (a separate writing signed by the parties)" },
  "maintenance-allocation-mt": { kind: "agreement", cite: "Mont. Code Ann. § 70-24-303(4)(a) (a separate writing signed by the parties)" },
  "maintenance-allocation-nd": { kind: "agreement", cite: "N.D.C.C. § 47-16-13.1(5) (a separate writing signed by the parties)" },
  "maintenance-allocation-nm": { kind: "agreement", cite: "NMSA 1978, § 47-8-20(D)(1) (a separate writing signed by the parties)" },
  "tenant-repair-agreement-al": { kind: "agreement", cite: "Ala. Code § 35-9A-204(d)(1) (a separate writing signed by the parties)" },
  "tenant-repair-agreement-ok": { kind: "agreement", cite: "41 O.S. § 118(B) (a conspicuous writing independent of the rental agreement)" },
  "tenant-repair-agreement-tn": { kind: "agreement", cite: "Tenn. Code Ann. § 66-28-304(c)-(d) (the separate agreement)" },
  "electronic-notice-hi": { kind: "agreement", cite: "HRS § 489E-5(b) (not in a standard form contract that is not an electronic record)", line: "Any agreement to send notices by e-mail is a separate, optional written agreement signed by Landlord and Tenant, apart from this Lease; it is not a part of this Lease." },
  "heat-agreement-me": { kind: "agreement", cite: "Me. Rev. Stat. tit. 14, § 6021(6-A)(A) (a separate written document, apart from the lease, at least 12-point type)" },
  // Made after the lease is signed, so the lease says nothing about it.
  "tenant-repair-agreement-nc": { kind: "omit", cite: "N.C. Gen. Stat. § 42-42(b) (a subsequent written contract)" },
  // Notices the law keeps out of the lease.
  "scheduled-services-notice-al": { kind: "omit", cite: "Ala. Code § 35-9A-303(d) (separate from the lease)" },
  "showing-access-notice-al": { kind: "omit", cite: "Ala. Code § 35-9A-303(b)(4) (separate from the rental agreement, signed by the tenant)" },
  // Disclosures given apart from the lease.
  "flood-disclosure-fl": { kind: "disclosure", cite: "Fla. Stat. § 83.512 (a separate document, at or before execution)" },
  "flood-disclosure-vt": { kind: "disclosure", cite: "9 V.S.A. § 4466(a) (a separate written document, at or before execution)" },
  "meth-contamination-disclosure-ky": { kind: "disclosure", cite: "KRS 224.1-410(10); 902 KAR 47:200 (a signed and dated statement the owner keeps)" },
  "water-sewer-billing-disclosure-in": { kind: "disclosure", cite: "Ind. Code § 8-1-2-1.2(l)-(m) (a separate writing signed by the tenant)" },
  "nrp-deposit-withholding-wi": { kind: "disclosure", cite: "Wis. Stat. § 704.28(2) (a separate written document entitled NONSTANDARD RENTAL PROVISIONS)", line: "This provision is in the separate document entitled NONSTANDARD RENTAL PROVISIONS, apart from this Lease." },
  "nrp-entry-wi": { kind: "disclosure", cite: "Wis. Admin. Code ATCP § 134.09(2)(c) (the NONSTANDARD RENTAL PROVISIONS document)", line: "This provision is in the separate document entitled NONSTANDARD RENTAL PROVISIONS, apart from this Lease." },
  "utility-notice-authorization-wi": { kind: "authorization", cite: "Wis. Stat. § 196.643(3)(b) (the authorization in a separate written document)" },
  // Addenda and riders the law has signed on their own.
  "early-termination-addendum-fl": { kind: "addendum", cite: "Fla. Stat. § 83.595(4) (a separate addendum, signed by the tenant at the time the rental agreement is made)" },
  "electronic-notice-addendum-fl": { kind: "addendum", cite: "Fla. Stat. § 83.505 (a separate addendum)" },
  "showing-notice-waiver-de": { kind: "addendum", cite: "25 Del. C. § 5509(b) (a signed addendum or other separate signed document)" },
  "flood-risk-disclosure-nj": { kind: "rider", cite: "N.J.S.A. 46:8-50 (a separate rider, individually signed, not less than 12-point)" },
  "lead-in-drinking-water-disclosure-nj": { kind: "rider", cite: "N.J.S.A. 58:12A-12.3c(e) (a separate notice or a separate rider, individually signed, not less than 12-point)" },
  // In the lease and also on its own.
  "conversion-statement-nj": { also: true, cite: "N.J.S.A. 2A:18-61.9 (a separate statement at application, and the first clause of the lease)" },
  "cic-notice-ct": { also: true, cite: "Conn. Gen. Stat. § 47a-3e (written notice before entering into the rental agreement)" },
  "flood-disclosure-ga": { also: true, cite: "O.C.G.A. § 44-7-20 (written notice before the lease is entered into)" },
  "nonrefundable-deposit-notice-wy": { also: true, cite: "W.S. 1-21-1207 (the rental agreement states it, and written notice is given when the deposit is taken)" },
  "formaldehyde-health-notice-mn": { also: true, cite: "Minn. Stat. § 325F.18, subd. 2 (a separate writing included with the housing unit)" },
  // A page of its own in the lease.
  "lead-disclosure-ri": { ownPage: true, cite: "216-RICR-50-15-3.5.3(A)(3)(e) (a stand-alone document or its own separate page when included in a written lease)" },
};

// The line the lease prints in a separate clause's place.
const SEPARATE_LINES = {
  disclosure: "Landlord gives Tenant this disclosure as a separate document, apart from this Lease, and Tenant signs it to acknowledge receipt.",
  agreement: "Any agreement on this subject is a separate written document signed by Landlord and Tenant, apart from this Lease; it is not a part of this Lease.",
  addendum: "This is a separate addendum, signed by Landlord and Tenant apart from this Lease.",
  rider: "This is a separate rider, signed by Tenant apart from this Lease.",
  authorization: "Any authorization on this subject is a separate written document signed by Tenant, apart from this Lease.",
  omit: null,
};
const separateLine = (rule) => rule?.line || SEPARATE_LINES[rule?.kind] || null;

function separateFor(clause) {
  const key = ruleKeyFor(clause);
  return (key && CLAUSE_SEPARATE[key]) || null;
}

// The provided clause whose rule a lease clause follows: a copy stands in for
// it, a provided one is it.
function ruleKeyFor(clause) {
  return clause?.standsInFor || clause?.sourceTemplateId || null;
}

// The landlord's own formatting (phase 4, 2026-12-07): Clause.format, as it
// was when the lease was locked (`frozenFormat`) or live on a draft
// (`sourceClause.format`; `ownFormat` where the caller already has it).
const OWN_KEYS = ["bold", "underline", "caps", "box"];
const OWN_SIZES = [12, 14, 16];
function ownFormatOf(clause) {
  return clause?.frozenFormat || clause?.sourceClause?.format || clause?.ownFormat || null;
}
// Checks a format the landlord sends; returns the cleaned value or an error.
function cleanOwnFormat(format) {
  if (format == null) return { value: null };
  if (typeof format !== "object" || Array.isArray(format)) return { error: "format must be an object" };
  const out = {};
  for (const k of OWN_KEYS) if (format[k] === true) out[k] = true;
  if (format.size != null) {
    if (!OWN_SIZES.includes(Number(format.size))) return { error: `size must be one of ${OWN_SIZES.join(", ")}` };
    if (Number(format.size) > 12) out.size = Number(format.size);
  }
  if (format.recital === true) out.recital = true;
  else if (typeof format.recital === "string" && format.recital.trim()) out.recital = format.recital.trim().slice(0, 80);
  return { value: Object.keys(out).length ? out : null };
}

// The provided clause's rule, strengthened by the landlord's own formatting:
// stronger is allowed, weaker never (a copy can't drop the law's bold).
function formatFor(clause) {
  const key = ruleKeyFor(clause);
  const rule = (key && CLAUSE_FORMATTING[key]) || null;
  const own = ownFormatOf(clause);
  if (!own) return rule;
  const whole = { ...(rule?.whole || {}) };
  for (const k of OWN_KEYS) if (own[k]) whole[k] = true;
  if (own.size) whole.size = Math.max(whole.size || 0, own.size);
  return { ...(rule || {}), whole, recital: rule?.recital || own.recital || undefined };
}

// The line the law has printed just above the tenant's signature, saying the
// lease contains this clause (California's automatic renewal).
// The title printed in the PDF: the law's own, where it names one.
const printedTitle = (clause) => formatFor(clause)?.title || clause.title;

function recitalFor(clause) {
  const r = formatFor(clause)?.recital;
  if (!r) return null;
  const what = r === true ? `the provision "${clause.title}"` : r;
  const where = clause.sectionLabel ? `, in Section ${clause.sectionLabel} (${clause.title})` : "";
  return `This Lease contains ${what} in the body of this Lease${where}.`;
}

// Formatting rules by subject, for the landlord's own clause (no provided
// clause to carry a rule): the builder warns when such a clause doesn't meet
// one, and Apply sets it. `match` reads the clause's title and text.
const AUTO_RENEWAL = /\bautomatic(ally)?\s+(renew|extend|extension)|\b(renew|renews|renewed|extend|extends|extended)\s+(itself\s+)?automatically\b/i;
const SUBJECT_RULES = [
  { id: "auto-renewal-ca", states: ["CA"], subject: "automatic renewal", match: AUTO_RENEWAL, format: { bold: true, recital: "an automatic renewal provision" }, cite: "Civ. Code § 1945.5", says: "California: an automatic renewal or extension provision must be in bold, with a bold line just above the tenant's signature saying the lease contains it; otherwise the tenant can void it." },
  { id: "auto-renewal-vt", states: ["VT"], subject: "automatic renewal", match: AUTO_RENEWAL, format: { bold: true }, cite: "9 V.S.A. § 2454a(a)(1)", says: "Vermont: the terms of an automatic renewal provision must be stated clearly and conspicuously in bold-face type (for a term of a year or longer renewing for more than a month)." },
];
const meets = (clause, want) => {
  const f = formatFor(clause) || {};
  return (!want.bold || f.whole?.bold) && (!want.recital || f.recital);
};
// The subject rules a landlord's own clause doesn't meet yet, for a state.
function subjectRulesFor(clause, state) {
  if (ruleKeyFor(clause)) return []; // a copy carries its provided clause's rule
  const text = `${clause.title || ""}\n${clause.bodyText || ""}`;
  return SUBJECT_RULES.filter((r) => (!state || r.states.includes(state)) && r.match.test(text) && !meets(clause, r.format));
}

// Passages a copy's edit dropped that the law wants formatted (the PDF prints
// them plain): the builder warns. Read against the clause's own text, since a
// passage holds no {{variable}}.
function formatMissing(clause) {
  if (!formatFor(clause)?.parts) return [];
  return runsFor(clause, clause.bodyText || "").missing.map((p) => (p.to ? `${p.from} ... ${p.to}` : p.from));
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

module.exports = { printedTitle, SUBJECT_RULES, subjectRulesFor, formatMissing, recitalFor, cleanOwnFormat, ownFormatOf, CLAUSE_FORMATTING, CLAUSE_PLACEMENT, CLAUSE_SEPARATE, SEPARATE_LINES, separateLine, PLACEMENT_ORDER, formatFor, placementFor, separateFor, runsFor, ruleKeyFor };
