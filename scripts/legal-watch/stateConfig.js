// Per-state configuration for checkCitations.js: statute-numbering formats
// genuinely differ state to state (this isn't cosmetic -- a regex tuned to one
// state's citation format will silently mis-extract or miss citations entirely
// in another), plus each state's own hand-curated list of non-statute
// references (CFR/federal-statute/case-law) that need a different monitoring
// approach than a plain LegiScan section search. See checkCitations.js's own
// header comment for why CFR/federal-statute/case-law each need a different
// mechanism, and why administrative-code/regulation citations (K.A.R., N.D.
// Admin. Code, ARSD) are deliberately excluded from LegiScan monitoring
// entirely -- LegiScan only sees legislative bills, not agency rulemaking.

const STATE_NAMES = {
  CO: "Colorado",
  WY: "Wyoming",
  KS: "Kansas",
  NE: "Nebraska",
  MN: "Minnesota",
  ND: "North Dakota",
  SD: "South Dakota",
  OH: "Ohio",
  CA: "California",
  NV: "Nevada",
  TX: "Texas",
  NJ: "New Jersey",
  FL: "Florida",
  AZ: "Arizona",
  GA: "Georgia",
  NC: "North Carolina",
  SC: "South Carolina",
  TN: "Tennessee",
  VA: "Virginia",
  AL: "Alabama",
  PA: "Pennsylvania",
  UT: "Utah",
  IL: "Illinois",
  ID: "Idaho",
  MO: "Missouri",
  IN: "Indiana",
  OK: "Oklahoma",
  MI: "Michigan",
  IA: "Iowa",
  NM: "New Mexico",
  MT: "Montana",
  NY: "New York",
  WI: "Wisconsin",
  WA: "Washington",
  OR: "Oregon",
  KY: "Kentucky",
  WV: "West Virginia",
  MD: "Maryland",
  MA: "Massachusetts",
  CT: "Connecticut",
  RI: "Rhode Island",
  NH: "New Hampshire",
  ME: "Maine",
  VT: "Vermont",
  DE: "Delaware",
  AK: "Alaska",
  HI: "Hawaii",
  LA: "Louisiana",
  AR: "Arkansas",
  MS: "Mississippi",
  DC: "District of Columbia",
  PR: "Puerto Rico",
  GU: "Guam",
  VI: "U.S. Virgin Islands",
  AS: "American Samoa",
  MP: "Northern Mariana Islands",
};

// New York consolidated-law abbreviations (as cited in the NY rows) and the
// names New York bills use for them, for the NY buildQuery.
const MD_ARTICLE_NAMES = {
  "Real Prop.": "Real Property",
  "Pub. Safety": "Public Safety",
  "Envir.": "Environment",
  "State Gov't": "State Government",
  "Com. Law": "Commercial Law",
  "Transp.": "Transportation",
  "Cts. & Jud. Proc.": "Courts and Judicial Proceedings",
  "Pub. Util.": "Public Utilities",
  "Crim. Law": "Criminal Law",
  "Hum. Servs.": "Human Services",
  "Local Gov't": "Local Government",
  "Corps. & Ass'ns": "Corporations and Associations",
  "Elec. Law": "Election Law",
  "Bus. Occ. & Prof.": "Business Occupations and Professions",
  "Hous. & Cmty. Dev.": "Housing and Community Development",
  "Health-Gen.": "Health General",
  "Tax-Prop.": "Tax Property",
  "Tax-Gen.": "Tax General",
  "Gen. Provis.": "General Provisions",
  "Agric.": "Agriculture",
  "Ins.": "Insurance",
  "Alc. Bev. & Cannabis": "Alcoholic Beverages and Cannabis",
};

const NY_LAW_NAMES = {
  "Real Prop. Law": "real property law",
  "Real Prop. Acts. Law": "real property actions and proceedings law",
  "Gen. Oblig. Law": "general obligations law",
  "Mult. Dwell. Law": "multiple dwelling law",
  "Mult. Resid. Law": "multiple residence law",
  "Exec. Law": "executive law",
  "Gen. Bus. Law": "general business law",
  "Pub. Health Law": "public health law",
  "Civ. Prac. L. & R.": "civil practice law and rules",
  "State Tech. Law": "state technology law",
  "Cannabis Law": "cannabis law",
  "Pub. Serv. Law": "public service law",
  // Added 2026-11-16 (NY gaps sync): every other law the NY citations file
  // cites, so no cited section goes unwatched.
  "Envtl. Conserv. Law": "environmental conservation law",
  "Lab. Law": "labor law",
  "Tax Law": "tax law",
  "Pub. Auth. Law": "public authorities law",
  "Soc. Serv. Law": "social services law",
  "Penal Law": "penal law",
  "Civ. Rights Law": "civil rights law",
  "Gen. City Law": "general city law",
  "Real Prop. Tax Law": "real property tax law",
  "Energy Law": "energy law",
  "Indian Law": "indian law",
  "Pers. Prop. Law": "personal property law",
  "Lien Law": "lien law",
  "Mil. Law": "military law",
  "Banking Law": "banking law",
  "Jud. Law": "judiciary law",
  "Pub. Hous. Law": "public housing law",
  "Ltd. Liab. Co. Law": "limited liability company law",
  "State Fin. Law": "state finance law",
  "Uniform Dist. Ct. Act": "uniform district court act",
  "Ins. Law": "insurance law",
  "Uniform City Ct. Act": "uniform city court act",
  "Em. Dom. Proc. Law": "eminent domain procedure law",
  "Gen. Mun. Law": "general municipal law",
  "Town Law": "town law",
  "Priv. Hous. Fin. Law": "private housing finance law",
  "Educ. Law": "education law",
  "Uniform Just. Ct. Act": "uniform justice court act",
  "County Law": "county law",
  "Nav. Law": "navigation law",
  "Bus. Corp. Law": "business corporation law",
  "Mental Hyg. Law": "mental hygiene law",
  "Veh. & Traf. Law": "vehicle and traffic law",
  "Village Law": "village law",
  "Surr. Ct. Proc. Act": "surrogate's court procedure act",
  "Relig. Corp. Law": "religious corporations law",
  "Aband. Prop. Law": "abandoned property law",
  "Econ. Dev. Law": "economic development law",
  "Pub. Off. Law": "public officers law",
  "Transp. Law": "transportation law",
  "Crim. Proc. Law": "criminal procedure law",
  "Elec. Law": "election law",
  "Workers' Comp. Law": "workers' compensation law",
  "Fam. Ct. Act": "family court act",
  "Dom. Rel. Law": "domestic relations law",
  "Civ. Serv. Law": "civil service law",
  "Fin. Serv. Law": "financial services law",
  "Pub. Lands Law": "public lands law",
  "Elder Law": "elder law",
  "Correct. Law": "correction law",
  "Gen. Constr. Law": "general construction law",
};

const { fetchText, fetchFileStamp, tableRows, htmlToText, htmlToLines, csvRecords, viCodeSections, LANDLORD_TENANT_WORDS } = require("./officialSources");

// The federal checks every jurisdiction carries (the same list as DC's),
// shared by the territories' entries below (added 2026-11-21).
const FEDERAL_CFR_CHECKS = [
  { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
  { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] },
  { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] },
  { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] },
  { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
  { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] },
  { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
  { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
  { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
  { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
  { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
  { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
  { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
  { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
  { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
  { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
  { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
];
const FEDERAL_STATUTE_CHECKS = [{ section: "4852d", clauseIds: ["lead-based-paint"] }];

// The file name of a Wix document field (a "wix:document://..." string, or
// an object carrying one).
function wixFileName(doc) {
  const s = typeof doc === "string" ? doc : doc?.url || doc?.src || doc?.fileName || JSON.stringify(doc || "");
  try { return decodeURIComponent(s.split("/").pop() || ""); } catch { return s.split("/").pop() || ""; }
}

// A Wix page's embedded table data: the first dataset's record count and the
// records embedded in the HTML (Wix embeds only the first rows).
function wixWarmup(html) {
  const m = html.match(/<script type="application\/json" id="wix-warmup-data">([\s\S]*?)<\/script>/);
  if (!m) return { total: null, records: [] };
  const data = JSON.parse(m[1]);
  let total = null;
  const records = [];
  (function walk(o) {
    if (!o || typeof o !== "object") return;
    if (o.datasetSize && total === null) total = o.datasetSize.total;
    // Rows carry a "wix:document://" string; field definitions (same names,
    // object values) are skipped.
    const named = [o.title, o.publicLawNo, o.title_fld].some((v) => typeof v === "string");
    if (typeof o.document === "string" && o.document.startsWith("wix:document") && named) records.push(o);
    for (const v of Object.values(o)) walk(v);
  })(data.appsWarmupData || data);
  return { total, records: [...new Map(records.map((r) => [r._id || JSON.stringify(r), r])).values()] };
}

// Guam Code chapters the citations cite ("title:chapter"), built once from
// lease-clause-citations-GU.csv on 2026-11-21 (see the GU entry).
const GU_CITED_CHAPTERS = new Set(
  (
      "1:4 1:7 3:3 3:8 5:1 5:10 5:17 5:32 5:33 5:34 5:40 5:56 5:63 6:5 6:6 7:4 7:11 7:12 7:20 " +
      "7:22 7:23 7:32 7:33 7:35 7:40 7:50 7:9A 7:39A 7:40A 7:40B 7:42A 7:42B 7:42C 8:11 8:160 " +
      "9:7 9:19 9:28 9:30 9:34 9:37 9:46 9:48 9:61 9:69 9:70 9:89 10:2 10:7 10:12 10:20 10:26 " +
      "10:29 10:33 10:34 10:36 10:37 10:39 10:44 10:48 10:53 10:60 10:67 10:73 10:90 10:26A " +
      "10:51A 11:8 11:24 11:26 11:30 11:70 11:71 11:72 11:76 11:100 11:104 11:106 11:127 12:3 " +
      "12:4 12:5 12:6 12:8 12:12 12:58 13:1 13:2 14:2 14:3 14:5 15:22 15:23 15:31 16:3 16:7 " +
      "16:12 16:28 17:3 17:7 18:7 18:15 18:25 18:31 18:32 18:36 18:41 18:47 18:50 18:51 18:80 " +
      "18:82 18:85 18:86 18:87 18:88 18:89 18:90 18:91 19:1 19:2 19:5 19:6 19:13 20:2 20:6 " +
      "20:10 21:1 21:4 21:5 21:9 21:11 21:15 21:17 21:20 21:21 21:23 21:29 21:37 21:43 21:45 " +
      "21:47 21:48 21:60 21:61 21:65 21:66 21:67 21:68 21:69 21:75 21:104 21:75A 22:3 22:5 22:7 " +
      "22:9 22:32 22:57"
  ).split(" ").filter(Boolean),
);

// Where the VI bill tracker check starts (2026-11-21): the page after the
// highest bill page in the 36th Legislature's list that day, and the 18
// pending 36th-Legislature bills whose subjects matter (from the tracker's
// list that day, relevance as in viRelevance).
const VI_SEED = {
  next: 38655,
  following: [36608, 36628, 36682, 36734, 36735, 36748, 36759, 36809, 36871, 36893, 36897, 37032, 37063, 37426, 37924, 38159, 38229, 38373],
};

// One Virgin Islands bill detail page (billtracking.legvi.org/bill_detail/<n>/),
// or null for an empty page.
function viBill(html) {
  if (!html) return null;
  const t = htmlToLines(html);
  const head = t.match(/Governor's No\.\n([\s\S]*?)\nSubject:\n([\s\S]*?)\nIntroduced\n/);
  if (!head) return null;
  const vals = head[1].split("\n");
  const leg = vals[0];
  const subject = head[2].trim();
  if (!subject || subject === "None") return null;
  const enacted = (t.match(/\nEnacted\n(\d{2}-\d{2}-\d{4})\nVetoed/) || [])[1] || "";
  return {
    legislature: leg,
    bill: vals.find((v) => new RegExp(`^${leg}-\\d+$`).test(v)) || "",
    act: vals.find((v) => /^\d{4,5}$/.test(v) && Number(v) >= 8000) || "",
    subject,
    enacted,
  };
}

// Whether a Virgin Islands bill subject matters to the library: it names a
// cited section ("title 28 ... section 752") or a landlord-tenant subject.
function viRelevance(subject, sectionMap) {
  const clauseIds = idsFor(sectionMap, viCodeSections(subject));
  const words = new RegExp(`${LANDLORD_TENANT_WORDS.source}|rent control|rent freeze|international (building|residential|property|fire|plumbing|mechanical) code|\\b1005\\b`, "i");
  const skip = /zoning map|\brezon|approving the (lease|sublease|amended lease|lease agreement)|lease agreement between the government|^\s*(to commend|subpoena|a resolution)/i.test(subject);
  const relevant = clauseIds.size > 0 || (!skip && words.test(subject));
  return { relevant, clauseIds, why: clauseIds.size ? "Its subject names a cited section." : "Its subject names a landlord-tenant subject." };
}

// Clause ids for a set of cited section keys ("4 CMC § 5142"), from the
// citations file's section map.
function idsFor(sectionMap, keys) {
  const ids = new Set();
  for (const k of keys) for (const id of sectionMap.get(k) || []) ids.add(id);
  return ids;
}

const STATE_CONFIG = {
  CO: {
    // Subject watch (added 2026-11-20): new landlord-tenant laws in sections not yet cited.
    // Rolled out a few states at a time for the LegiScan budget (backlog item 13).
    subjectWatch: { queries: ["landlord AND tenant"], maxPages: 10, minRelevance: 50 },
    stripPatterns: [],
    sectionPattern: /\b(\d{1,2}-\d{1,3}-\d{2,4}(?:\.\d+)?)\b/g,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "30.65", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-esa-federal-state-divergence-co"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [
      { section: "4852d", clauseIds: ["lead-based-paint"] },
      // Federal rows tagged in every state are searched once, here (added 2026-11-12):
      // the FCRA adverse-action notice and the PTFA (a note under 12 U.S.C. 5220).
      { section: "1681m", clauseIds: ["edu-fcra-adverse-action-notice"] },
      { section: "1681w", clauseIds: ["edu-fcra-disposal-rule"] }, // FCRA disposal rule, every state (added 2026-11-20)
      { section: "5220 note", clauseIds: ["edu-ptfa-foreclosure-tenants"] }, // bills cite the PTFA as "12 U.S.C. 5220 note"; a bare "5220" also hits bill numbers
      // Federal pass rows, every jurisdiction (added 2026-11-20). Short section numbers
      // (362, 1982, 3604) also hit bill numbers and years, so these search by the law's name.
      { section: '"Servicemembers Civil Relief Act" AND (3951 OR 3931 OR 3958 OR eviction)', clauseIds: ["edu-scra-eviction-protections"] },
      { section: 'bankruptcy AND 362 AND (eviction OR lessor)', clauseIds: ["edu-bankruptcy-eviction-federal"] },
      { section: '"Fair Housing Act" AND (3602 OR 3603 OR 3604 OR 3607 OR exemption)', clauseIds: ["edu-fair-housing-coverage-federal", "edu-accessible-design-federal"] },
      { section: '"Fair Housing Act" AND (3617 OR harassment OR retaliation)', clauseIds: ["edu-fair-housing-harassment-federal"] },
      { section: '"42 U.S.C. 1982"', clauseIds: ["edu-fair-housing-coverage-federal"] },
      { section: "1692a", clauseIds: ["edu-debt-collectors-federal"] },
      { section: "1681s-2", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
    ],
    manualRecheckItems: [
      {
        id: "case-anderson-shorter-arms",
        label: "Anderson v. Shorter Arms Investors, LLC, 2023 COA 71, 537 P.3d 831",
        clauseIds: ["habitability-notice-co", "edu-written-notice-strictly-required-co"],
      },
      {
        id: "case-behr-burge",
        label: "Behr v. Burge, 940 P.2d 1084 (Colo. App. 1996)",
        clauseIds: ["edu-holdover-co"],
      },
      {
        id: "hud-esa-guidance",
        label: "HUD FHEO-2020-01 guidance withdrawal (2025-09-17) / HUD enforcement-narrowing memo (2026-05-22)",
        clauseIds: ["edu-esa-federal-state-divergence-co"],
      },
      {
        id: "co-ai-act-2027-changeover",
        label: "Colorado AI Act: SB 26-189 replaces C.R.S. § 6-1-1701 et seq. for decisions on or after 2027-01-01; rewrite the row then",
        clauseIds: ["edu-ai-consequential-decisions-co"],
      },
    ],
  },

  WY: {
    // Subject watch (added 2026-11-20): new landlord-tenant laws in sections not yet cited.
    // Rolled out a few states at a time for the LegiScan budget (backlog item 13).
    subjectWatch: { queries: ["landlord AND tenant"], maxPages: 10, minRelevance: 50 },
    stripPatterns: [],
    // Wyo. Stat. citations are 3-part (title-chapter-section), same shape as
    // Colorado's -- confirmed against all 33 monitorable WY rows before shipping.
    sectionPattern: /\b(\d{1,2}-\d{1,3}-\d{2,4}(?:\.\d+)?)\b/g,
    cfrChecks: [
      // Federal reasonable-accommodation rule behind the assistance-animal rows
      // (added 2026-11-12): a final HUD rule amending it alerts here.
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "case-wy-fee-reciprocity-cluster",
        label:
          "Cowardin v. Finnerty (Wyo. 1999); Emken, 2006 WY 112, ¶8; Thorkildsen v. Belden, 2012 WY 8, ¶10; Circle Resources v. Hassler, 2023 WY 22, ¶8",
        clauseIds: ["edu-no-fee-reciprocity-wy", "default-by-tenant"],
      },
    ],
  },

  KS: {
    // Subject watch (added 2026-11-20): new landlord-tenant laws in sections not yet cited.
    // Rolled out a few states at a time for the LegiScan budget (backlog item 13).
    subjectWatch: { queries: ["landlord AND tenant"], maxPages: 10, minRelevance: 50 },
    // K.A.R. = Kansas Administrative Regulations -- agency rules, not
    // legislative bills. LegiScan can't see these regardless (same reasoning
    // as ND's admin code and SD's ARSD below), so strip before extracting to
    // avoid a spurious partial match (e.g. "K.A.R. 21-60-16" would otherwise
    // still look like a plausible 3-part statute citation).
    stripPatterns: [/K\.A\.R\.[^;]*/g],
    // K.S.A. citations are 2-part (chapter-section), with an occasional
    // comma-continuation form for a subchapter ("58-25,137"). Confirmed
    // against all 64 monitorable KS rows before shipping.
    // Letter suffix allowed ("12-808c", added 2026-09-28 for the backfill).
    sectionPattern: /\b(\d{1,3}-\d{1,4}(?:,\d{1,4})?[a-z]?)\b/g,
    extraSectionAliases: {
      // "K.S.A. 39-1102/1107/1108" -- a slash-separated list sharing the
      // "39-" prefix. One occurrence in the whole file; hand-curated rather
      // than building a generic slash-list parser for a single row.
      "assistance-animal-accommodation": ["39-1107", "39-1108"],
    },
    cfrChecks: [
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "case-schutt-foster",
        label: "Schutt v. Foster (Kan. Sup. Ct., 2025)",
        clauseIds: ["edu-unconscionability-ks", "late-fee-ks"],
      },
      {
        id: "case-asbury-mauk",
        label: "Asbury v. Mauk, 9 Kan. App. 2d 699 (1984): a deposit claim is not a compulsory counterclaim under K.S.A. 58-2561",
        clauseIds: ["edu-rent-into-court-counterclaim-ks"],
      },
    ],
  },

  NE: {
    stripPatterns: [],
    // Neb. Rev. Stat. citations are 2-part, with both a comma-continuation
    // form ("81-5,142") and a decimal form ("20-131.01"). Order matters in the
    // alternation: try the more specific forms first so the plain alternative
    // doesn't win a partial match. Confirmed against all 66 monitorable NE
    // rows before shipping.
    sectionPattern: /\b(\d{1,3}-\d{1,4},\d{2,4}|\d{1,3}-\d{1,4}\.\d{1,3}|\d{1,3}-\d{1,4})\b/g,
    cfrChecks: [
      // Federal reasonable-accommodation rule behind the assistance-animal rows
      // (added 2026-11-12): a final HUD rule amending it alerts here.
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    // NOT monitored, deliberately: edu-esa-federal-only-ne cites 28 C.F.R.
    // §36.104 "as it existed 2008-01-01" -- Nebraska's statute freezes to that
    // specific past version. Watching the CURRENT/evolving CFR text for
    // amendments is the wrong question for a frozen incorporation; a future
    // amendment to today's §36.104 has no bearing on NE's 2008-frozen
    // definition. The real risk is Nebraska's OWN statute (§49-801) being
    // amended to change or remove the freeze, which the plain "49-801" section
    // search already covers.
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "case-lomack-kohl-watts",
        label: "Lomack v. Kohl-Watts, 13 Neb. App. 14 (2004)",
        clauseIds: ["edu-security-deposit-noncompliance-penalty-ne", "edu-statutory-attorney-fee-actions-ne"],
      },
      {
        id: "case-black-brooks",
        label: "Black v. Brooks, 285 Neb. 440 (2013)",
        clauseIds: ["edu-statutory-attorney-fee-actions-ne"],
      },
    ],
  },

  MN: {
    stripPatterns: [],
    // Minn. Stat. citations have no hyphens at all: chapter (optionally with a
    // trailing letter) + "." + section, e.g. "504B.113", "325G.31". A bare
    // chapter mention ("Ch. 504B") has no decimal and is correctly excluded by
    // requiring one. Confirmed against all 75 monitorable MN rows before
    // shipping.
    sectionPattern: /\b(\d{2,4}[A-Z]?\.\d{1,4}[a-z]?)\b/g,
    cfrChecks: [
      // Federal reasonable-accommodation rule behind the assistance-animal rows
      // (added 2026-11-12): a final HUD rule amending it alerts here.
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "case-hook-ladder-nalewaja",
        label: "Hook & Ladder Apartments, L.P. v. Nalewaja, A23-1048 (Minn. Sept. 24, 2025)",
        clauseIds: ["edu-late-rent-reservation-fix-mn"],
      },
      {
        id: "case-justice-marvel-dewitt",
        label: "Justice v. Marvel, LLC, 979 N.W.2d 384 (Minn. 2022); Dewitt v. London Rd. Rental Ctr., Inc., 910 N.W.2d 412 (Minn. 2018)",
        clauseIds: ["parking-mn", "storage-space-mn", "tenants-property-insurance-mn", "pet-policy-mn"],
      },
      {
        id: "mn-court-rules",
        label:
          "Minnesota General Rules of Practice LegiScan can't see: Rule 604 (the complaint must plead compliance with Minn. Stat. § 504B.181; notice and lease attached or provided) and Rule 608 (rent deposit), which conflicts with § 504B.285 subd. 4(b)-(c)'s bar on deposits in a shared-metered utility-charge eviction; the later, more specific statute controls there (MN log, retro checks)",
        clauseIds: ["edu-landlord-disclosure-consequences-mn"],
      },
    ],
  },

  ND: {
    // N.D. Admin. Code citations use a 4-part hyphenated format with a
    // decimal in the FIRST group ("24.1-06-01-40"). Left unstripped, the
    // 3-part statute pattern below would still match a spurious trailing
    // fragment ("06-01-40") since matching isn't anchored to the string
    // start. Administrative rules aren't legislative bills anyway --
    // LegiScan can't see them -- so strip first, same reasoning as KS's
    // K.A.R. and SD's ARSD.
    //
    // NOT monitored, deliberately, as a result: edu-alarm-requirements-by-
    // building-type-nd, edu-carbon-monoxide-alarm-requirement-nd, and
    // edu-fire-code-standard-nd all cite N.D. Admin. Code sections only.
    // These are real, important compliance findings -- just not something
    // this tripwire can watch for free the way a state-legislature bill can
    // be watched.
    stripPatterns: [/N\.D\. Admin\. Code[^;]*/g],
    // N.D.C.C. citations are 3-part, and uniquely among these states can
    // carry a decimal in ANY of the three positions ("14-02.5-06"). Confirmed
    // against all 64 monitorable ND rows before shipping.
    sectionPattern: /\b(\d{1,2}(?:\.\d+)?-\d{1,3}(?:\.\d+)?-\d{1,3}(?:\.\d+)?)\b/g,
    cfrChecks: [
      // Federal reasonable-accommodation rule behind the assistance-animal rows
      // (added 2026-11-12): a final HUD rule amending it alerts here.
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [],
  },

  SD: {
    // ARSD (Administrative Rules of South Dakota) citations use colon
    // separators ("61:15:01:14"), which never collides with SDCL's hyphenated
    // format, so no stripping is needed the way ND's admin code requires --
    // confirmed these simply fail to match the hyphen-based pattern below.
    // NOT monitored, deliberately, as a result: edu-detector-duty-scope-sd
    // cites ARSD sections only -- same "LegiScan can't see agency rules"
    // limitation as ND's admin code.
    stripPatterns: [],
    // SDCL citations are 3-part, the first part occasionally carrying a
    // letter suffix ("57A-3-421"), and the last part can be a single digit
    // ("53-9-3") -- Colorado's own \d{2,4} floor on the last group would
    // silently miss these. Confirmed against all 44 monitorable SD rows
    // before shipping.
    // Letter allowed in the chapter too ("34-20G-19", added 2026-09-28).
    sectionPattern: /\b(\d{1,2}[A-Z]?-\d{1,2}[A-Z]?-\d{1,3}(?:\.\d+)?)\b/g,
    cfrChecks: [
      // Federal reasonable-accommodation rule behind the assistance-animal rows
      // (added 2026-11-12): a final HUD rule amending it alerts here.
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "case-holzer-domson",
        label: "Holzer v. Dakota Speedway, 2000 S.D. 65, 610 N.W.2d 787; Domson v. Kadrmas Lee & Jackson, 2018 S.D. 67, 918 N.W.2d 396",
        clauseIds: ["edu-exculpatory-clause-limit-sd"],
      },
      {
        id: "case-rozeboom-nw-bell",
        label: "Rozeboom v. Nw. Bell Tel. Co., 358 N.W.2d 241 (S.D. 1984)",
        clauseIds: ["edu-unconscionability-doctrine-sd"],
      },
    ],
  },

  OH: {
    // OAC (Ohio Administrative Code) citations use a hyphenated format
    // ("4112-5-07", "4112-3-05") -- agency rulemaking, not legislative bills,
    // so LegiScan can't see them regardless (same reasoning as KS's K.A.R.,
    // ND's N.D. Admin. Code, and SD's ARSD). Unlike ND's admin code, OH's OAC
    // format has no decimal in it at all, so it doesn't structurally collide
    // with the dot-based R.C. pattern below (confirmed: stripping this made
    // no difference to what the R.C. pattern would have matched anyway) --
    // stripped here purely for documentation clarity and defense-in-depth if
    // the section pattern ever changes, not because a real collision exists
    // today. NOT monitored, deliberately, as a result: the OAC 4112-5-07 and
    // 4112-3-05 references in assistance-animal-accommodation-oh and
    // edu-fair-housing-election-oh are administrative, not legislative.
    stripPatterns: [/OAC[^;]*/g],
    // R.C. (Ohio Revised Code) citations have no hyphens at all: chapter +
    // "." + section, e.g. "5321.16", "1923.04", "4112.055" -- same shape as
    // Minnesota's format. Confirmed against all 27 monitorable OH rows before
    // shipping: 31 distinct sections auto-extracted, the only two
    // zero-extraction rows independently confirmed to be genuine case-law-
    // only citations (edu-waiver-by-acceptance-oh, edu-deposit-on-sale-oh).
    sectionPattern: /\b(\d{2,4}[A-Z]?\.\d{1,4}[a-z]?)\b/g,
    extraSectionAliases: {
      // "R.C. 1923.12-.14" -- a range notation the base pattern can't parse
      // (it correctly extracts 1923.12, but ".14" alone has no leading digit
      // to match). Both sections describe the same manufactured-home-park-
      // only abandoned-property procedure the clause's citation depends on,
      // so both need to be monitored, not just the first.
      "surrender-end-of-term": ["1923.13", "1923.14"],
    },
    cfrChecks: [
      // Federal reasonable-accommodation rule behind the assistance-animal rows
      // (added 2026-11-12): a final HUD rule amending it alerts here.
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "case-oh-waiver-by-acceptance-cluster",
        label:
          "King v. Dolton, 9th Dist. No. 02CA0041, 2003-Ohio-2423; Bristol Court v. Jones (4th Dist. 1994); N. Face Properties v. Lin, 2013-Ohio-2281 (12th Dist.); OZ Property Mgt. v. Williams, 2025-Ohio-318 (12th Dist.); Premiere Mgt. v. Nutt, 2010-Ohio-1255 (3d Dist.)",
        clauseIds: ["edu-waiver-by-acceptance-oh", "holdover-oh"],
      },
      {
        id: "case-oh-deposit-pledge-cluster",
        label:
          "Castlebrook, Ltd. v. Dayton Properties Ltd. Partnership, 78 Ohio App.3d 340 (2d Dist. 1992); Tuteur v. P. & F. Enterprises, Inc., 21 Ohio App.2d 122 (8th Dist. 1970); Grisham v. Meadow Ridge Cincinnati Assocs. (12th Dist.)",
        clauseIds: ["edu-deposit-on-sale-oh"],
      },
      {
        id: "case-oh-lemstone-mitigation",
        label: "Frenchtown Square Partnership v. Lemstone, 99 Ohio St.3d 254, 2003-Ohio-3648",
        clauseIds: ["edu-casualty-and-mitigation-waivable-oh"],
      },
      {
        id: "oh-superintendence-rules",
        label:
          "Ohio Rules of Superintendence restructured effective 2026-07-01: former Sup.R. 44-47 (public access to court records, including eviction records) were renumbered and the new numbers weren't resolved at the 2026-10-02 retro. Find them and confirm Ohio still has no eviction-record sealing rule, which the OH log records as absent (OH log, retro checks)",
        clauseIds: ["edu-three-day-notice-language-oh"],
      },
    ],
  },

  CA: {
    // California can't use a bare-number pattern like every other state: a
    // section number is only a citation together with its code body -- §1953
    // exists in both the Civil Code and the Code of Civil Procedure, §12178
    // in two others (lease-clause-decision-log-CA.md, "Cross-body citation
    // ambiguity"). And a bare 4-digit number like "1953" or "1717" would
    // match every bill mentioning that year. So CA section keys carry their
    // code ("Civ. Code 1946.2") and the LegiScan query pairs the section with
    // the code name the way CA bills actually write it ("Section 1946.2 of
    // the Civil Code").
    //
    // Regulations are stripped -- 2 CCR (Civil Rights Council) and 17 CCR
    // (CDPH) are agency rulemaking LegiScan can't see (same reasoning as
    // KS's K.A.R., ND's admin code, SD's ARSD, OH's OAC). The Civil Rights
    // Council rules back the REQUIRED assistance-animal family, so they get a
    // manual-recheck reminder below instead (CA log §9 item 4). Case-law
    // names are stripped for the same reason and also get reminders.
    stripPatterns: [/\d+ CCR[^;]*/g, /CASE LAW:.*$/g, /\d+ C\.F\.R\.[^;]*/g, /\d+ U\.S\.C\.[^;]*/g],
    extractSections(text) {
      const CODES = [
        [/^Civ\. Code/, "Civ. Code"],
        [/^CCP/, "CCP"],
        [/^Gov\. Code/, "Gov. Code"],
        [/^H&S/, "H&S"],
        [/^Pen\. Code/, "Pen. Code"],
        [/^Mil\. & Vet\.( Code)?/, "Mil. & Vet. Code"],
        [/^Rev\. & Tax\.( Code)?/, "Rev. & Tax. Code"],
        [/^Veh\. Code/, "Veh. Code"],
        [/^Evid\. Code/, "Evid. Code"],
        // Spellings the later research used (2026-12-16: 228 sections went unwatched).
        [/^Cal\. Civ\. Code/, "Civ. Code"],
        [/^(Cal\. )?Code Civ\. Proc\./, "CCP"],
        [/^Health & Saf\. Code/, "H&S"],
        [/^Pub\. Util\. Code/, "Pub. Util. Code"],
        [/^Bus\. & Prof\. Code/, "Bus. & Prof. Code"],
        [/^Fam\. Code/, "Fam. Code"],
        [/^Ins\. Code/, "Ins. Code"],
        [/^Lab\. Code/, "Lab. Code"],
        [/^(Cal\. )?Com\. Code/, "Com. Code"],
        [/^Prob\. Code/, "Prob. Code"],
      ];
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const code = CODES.find(([re]) => re.test(part));
        if (!code) continue;
        // Drop subdivisions -- "1946.2(b)(2)(A)" is watched as 1946.2.
        const body = part.replace(code[0], "").replace(/\([^)]*\)/g, "");
        // Up to 6 digits: H&S sections run that long (§105430).
        for (const m of body.matchAll(/(\d{2,6}(?:\.\d+)?[a-z]?)(?:\s*-\s*(\d{2,6}))?/g)) {
          const [, start, end] = m;
          // Expand a short integer range ("§§1980-1991") into every section.
          if (end && /^\d+$/.test(start) && Number(end) > Number(start) && Number(end) - Number(start) <= 20) {
            for (let n = Number(start); n <= Number(end); n++) out.push(`${code[1]} ${n}`);
          } else {
            out.push(`${code[1]} ${start}`);
          }
        }
      }
      return out;
    },
    buildQuery(sectionKey) {
      const NAMES = {
        "Civ. Code": "Civil Code",
        CCP: "Code of Civil Procedure",
        "Gov. Code": "Government Code",
        "H&S": "Health and Safety Code",
        "Pen. Code": "Penal Code",
        "Mil. & Vet. Code": "Military and Veterans Code",
        "Rev. & Tax. Code": "Revenue and Taxation Code",
        "Veh. Code": "Vehicle Code",
        "Evid. Code": "Evidence Code",
        "Pub. Util. Code": "Public Utilities Code",
        "Bus. & Prof. Code": "Business and Professions Code",
        "Fam. Code": "Family Code",
        "Ins. Code": "Insurance Code",
        "Lab. Code": "Labor Code",
        "Com. Code": "Commercial Code",
        "Prob. Code": "Probate Code",
      };
      const i = sectionKey.lastIndexOf(" ");
      return `"Section ${sectionKey.slice(i + 1)}" AND "${NAMES[sectionKey.slice(0, i)]}"`;
    },
    cfrChecks: [
      // Same regulation KS already watches; pet-insurance-requirement's
      // assistance-animal carve-out rests on it (federal, all states).
      { title: "24", section: "100.204", clauseIds: ["pet-insurance-requirement", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [
      // Servicemembers Civil Relief Act sections the CA military rows compare
      // against (CA log §5.29).
      { section: "3955", clauseIds: ["edu-military-tenant-protections-ca"] },
      { section: "3931", clauseIds: ["edu-military-default-judgment-ca"] },
    ],
    manualRecheckItems: [
      {
        id: "reg-ca-civil-rights-council",
        label:
          "Civil Rights Council housing regulations, 2 CCR §§12176, 12178, 12180, 12181, 12185, 12264 (agency rulemaking -- not visible to LegiScan)",
        clauseIds: [
          "assistance-animal-accommodation-ca",
          "edu-assistance-animal-documentation-ca",
          "edu-accommodation-process-ca",
          "edu-criminal-history-screening-ca",
        ],
      },
      {
        id: "reg-ca-cdph-lead",
        label: "CDPH lead regulations, 17 CCR §35033 et seq. (agency rulemaking)",
        clauseIds: ["edu-lead-hazards-ca"],
      },
      {
        id: "reg-ca-oehha-prop65",
        label:
          "OEHHA Proposition 65 regulations, 27 CCR §§25600-25607.35 (rental warnings §§25607.34-.35; symbol §25603) and the Prop 65 chemical list (agency rulemaking -- not visible to LegiScan)",
        clauseIds: ["edu-prop65-rental-warning-ca", "edu-no-radon-disclosure-ca"],
      },
      {
        id: "ca-tpa-sunset-and-cpi",
        label:
          "Tenant Protection Act sunset 2030-01-01 (Civ. Code §§1946.2(n), 1947.12(o)) and §1946.3 sunset 2029-01-20 -- also re-check the CPI-indexed figures that can't be hardcoded: the §1950.6 screening-fee cap and the §1947.12 rent cap",
        clauseIds: ["tpa-notice-ca", "tpa-exemption-notice-ca", "rent-increase-cap-ca", "edu-tpa-sunset-ca", "edu-screening-fee-ca", "edu-social-security-defense-ca"],
      },
      {
        id: "ca-3485-revival",
        label: "Civ. Code §3485 (nuisance-eviction assignment) -- repealed 2024-01-01 but revived four times before; watch for a re-add",
        clauseIds: ["edu-nuisance-eviction-assignment-ca", "unbundled-parking-ca"],
      },
      {
        id: "case-ca-exculpation",
        label: "Henrioulle v. Marin Ventures, Inc. (1978) 20 Cal.3d 512; Tunkl v. Regents (1963) 60 Cal.2d 92; Lewis Operating Corp. v. Superior Court; Whitehead v. City of Oakland",
        clauseIds: ["edu-exculpation-case-law-ca"],
      },
      {
        id: "case-ca-jury-waiver",
        label: "Grafton Partners L.P. v. Superior Court (2005) 36 Cal.4th 944; EpicentRx, Inc. v. Superior Court (2025) 18 Cal.5th 58 (fn. 7 preserves statutes voiding waivers)",
        clauseIds: ["edu-no-jury-waiver-ca"],
      },
      {
        id: "case-ca-waiver-by-acceptance",
        label: "Baca v. Kuang (2025) 107 Cal.App.5th 1292; Kaufman v. Goldman (2011) 195 Cal.App.4th 734; Woodman Partners v. Sofa U Love (2001) 94 Cal.App.4th 766; Kern Sunset Oil Co. v. Good Roads Oil Co. (1931); Karbelnig v. Brothwell (1966) 244 Cal.App.2d 333",
        clauseIds: ["edu-waiver-by-acceptance-ca"],
      },
      {
        id: "case-ca-auburn-woods",
        label: "Auburn Woods I Homeowners Assn. v. Fair Employment & Housing Com. (2004) 121 Cal.App.4th 1578",
        clauseIds: ["assistance-animal-accommodation-ca"],
      },
    ],
  },
  TX: {
    // Texas, like California, spreads landlord-tenant law across several
    // codes (Property, Business & Commerce, Water, Occupations, Local
    // Government, Human Resources, Civil Practice & Remedies), and the same
    // section number can exist in more than one of them. So TX section keys
    // carry their code ("Prop. 92.0131"), and the query pairs the section
    // with the code name the way Texas bills write it ("Section 92.0131,
    // Property Code, is amended"). A bare "3.506" or "1.004" would also match
    // dollar amounts and decimals.
    //
    // 16 TAC (Public Utility Commission rules) is agency rulemaking LegiScan
    // can't see -- stripped here and given a manual-recheck reminder instead
    // (same reasoning as KS's K.A.R., OH's OAC, CA's CCR).
    stripPatterns: [/16 TAC[^;]*/g],
    extractSections(text) {
      const CODES = [
        [/^Tex\. Prop\. Code/, "Prop."],
        [/^Tex\. Bus\. & Com\. Code/, "Bus. & Com."],
        [/^Tex\. Water Code/, "Water"],
        [/^Tex\. Occ\. Code/, "Occ."],
        [/^Tex\. Loc\. Gov't Code/, "Loc. Gov't"],
        [/^Tex\. Hum\. Res\. Code/, "Hum. Res."],
        [/^Tex\. Civ\. Prac\. & Rem\. Code/, "Civ. Prac. & Rem."],
        // Added 2026-09-28: the pool-yard enclosure rules (ch. 757) found by the gap-discovery backfill.
        [/^Tex\. Health & Safety Code/, "Health & Safety"],
      ];
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const code = CODES.find(([re]) => re.test(part));
        if (!code) continue;
        const body = part.replace(code[0], "").replace(/\([^)]*\)/g, "");
        for (const m of body.matchAll(/\b(\d{1,4}[A-Z]?\.\d{3,5})\b/g)) out.push(`${code[1]} ${m[1]}`);
      }
      return out;
    },
    buildQuery(sectionKey) {
      const NAMES = {
        "Prop.": "Property Code",
        "Bus. & Com.": "Business & Commerce Code",
        Water: "Water Code",
        "Occ.": "Occupations Code",
        "Loc. Gov't": "Local Government Code",
        "Hum. Res.": "Human Resources Code",
        "Civ. Prac. & Rem.": "Civil Practice and Remedies Code",
        "Health & Safety": "Health and Safety Code",
      };
      const i = sectionKey.lastIndexOf(" ");
      return `"Section ${sectionKey.slice(i + 1)}" AND "${NAMES[sectionKey.slice(0, i)]}"`;
    },
    cfrChecks: [
      // The assistance-animal family rests on Texas's generic accommodation
      // duty, which must mirror federal regulations (Prop. Code §301.062) --
      // same regulation KS, CA and NV watch.
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation", "pet-insurance-requirement", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "reg-tx-puc-submetering",
        label:
          "PUC submetering/allocation rules, 16 TAC §§24.279, 24.281 (water) and §25.142 (electric) -- agency rulemaking, not visible to LegiScan; currency last asserted as of the PUC postings (eff. 10/17/18 and 6/10/13)",
        clauseIds: ["utility-submetering-disclosure-tx", "edu-water-submetering-tx", "electric-submeter-disclosure-tx", "edu-non-waivable-terms-tx"],
      },
      {
        id: "tx-sb38-lookback",
        label:
          "S.B. 38 eviction-notice look-back ('not late or delinquent ... before the month in which the notice is given', Prop. Code §24.005(a)) -- undefined; watch TRCP 510.6(a)(13) and any appellate decision",
        clauseIds: ["edu-eviction-notice-tx", "notice-to-vacate-period-tx"],
      },
      {
        id: "tx-local-preemption-litigation",
        label:
          "Prop. Code §1.004 (H.B. 2127) litigation: State v. City of Houston (3d COA 2025; en banc denied 2026-05-14) and the reported Dallas case in the Fifteenth Court of Appeals",
        clauseIds: ["edu-local-preemption-tx"],
      },
      {
        id: "tx-sb17-designations",
        label:
          "S.B. 17 (Prop. Code Subch. H): the designated-country list, Wang v. Paxton (5th Cir. 2025) / Huang v. Paxton (W.D. Tex.)",
        clauseIds: ["edu-foreign-acquisition-leases-tx"],
      },
    ],
  },
  NV: {
    // NRS (Nevada Revised Statutes) sections are chapter + "." + section with
    // no hyphens ("118A.200", "40.2514", "202.2483", "477.140") -- the same
    // shape as Ohio's and Minnesota's, so the same pattern works. The
    // LegiScan query is the phrase "NRS <section>" rather than the bare
    // number, because Nevada bills cite sections that way ("NRS 118A.200 is
    // hereby amended") and a bare short number like "40.250" or "41.620"
    // would also match dollar amounts. No regulation citations appear in the
    // NV citations file; NAC is not cited, so nothing needs stripping.
    sectionPattern: /\b(\d{2,4}[A-Z]?\.\d{1,4})\b/g,
    buildQuery: (section) => `"NRS ${section}"`,
    extraSectionAliases: {
      // Range citations ("118A.240-.250", "40.0025-.0045", "118.045-.093",
      // "118.171-.205") -- the base pattern only catches the first section.
      "edu-no-deposit-interest-nv": ["118A.250"],
      "edu-shutdown-worker-protection-nv": ["40.0035", "40.004", "40.0045"],
      "edu-fair-housing-nv": ["118.093"],
      "edu-abandonment-notice-nv": ["118.205"],
    },
    cfrChecks: [
      // The no-fee assistance-animal promise now rests on the federal
      // reasonable-accommodation rule alone (HUD guidance withdrawn
      // 2025-09-17) -- same regulation KS and CA watch.
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation", "edu-assistance-animal-nv", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "nv-hud-assistance-animal-guidance",
        label:
          "HUD assistance-animal guidance: FHEO-2020-01 and FHEO Notice 2013-01 withdrawn 2025-09-17 (FR Doc. 2026-06624) -- check whether replacement guidance has issued",
        clauseIds: ["assistance-animal-accommodation", "edu-assistance-animal-nv", "edu-assistance-animals-federal-enforcement"],
      },
      {
        id: "nv-open-interpretive-questions",
        label:
          "Open NV questions with no authority yet: NRS 118A.190(2)/40.280 notice-server scope; 40.253(5)(b)/118A.480 lockout interplay; 118A.303(1)(a) issuer-fee reading; 597.960 reach to rent -- check for a Nevada appellate decision or AG opinion",
        clauseIds: ["notices", "edu-notice-service-nv", "edu-self-help-eviction-ban-nv", "payment-methods-nv", "returned-payments-nv"],
      },
    ],
  },
  NJ: {
    // N.J.S.A. sections are title:chapter-section ("46:8-21.1", "2A:18-61.1",
    // "52:27D-437.16", "2A:18-61.1f") -- the colon and hyphen make a bare
    // number unambiguous, but a search engine may split it into tokens, so the
    // query is the quoted phrase. NJ bills cite sections as "C.46:8-21.1" or
    // "R.S.46:8-10", which contain the phrase.
    //
    // N.J.A.C. (DCA rules, 5:10; LAD rules, 13:13) is agency rulemaking
    // LegiScan can't see -- stripped here and given a manual-recheck reminder
    // (same reasoning as KS's K.A.R., OH's OAC, TX's TAC).
    stripPatterns: [/N\.J\.A\.C\.[^;]*/g, /\bR\. \d:[^;]*/g],
    sectionPattern: /\b(\d{1,2}[A-Z]?:\d{1,3}[A-Z]?-\d{1,3}(?:\.\d{1,3})?[a-z]?)\b/g,
    buildQuery: (section) => `"${section}"`,
    cfrChecks: [
      // NJ's assistance-animal row rests partly on the reasonable-accommodation
      // duty, which tracks the federal regulation KS, CA, NV and TX watch.
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation-nj", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "nj-court-rules-retro",
        label:
          "New Jersey court rules LegiScan can't see: R. 6:6-3 (default-judgment affidavit on non-base charges), R. 6:7-1 (warrant timing), R. 6:10 (entity landlords need an attorney) and R. 1:38-3 (public access to eviction records) (NJ retro, 2026-09-30)",
        clauseIds: ["edu-eviction-court-rules-nj", "edu-eviction-record-sealing-nj", "edu-fees-as-rent-nj"],
      },
      {
        id: "nj-fair-act-chapter-law",
        label:
          "S451 (2R), the FAIR Act on algorithmic rent-setting, effective 2027-07-01: confirm the enacted text as P.L.2026, c.43 and its codification, then move edu-algorithmic-rent-setting-nj from NEEDS_REVIEW (NJ retro)",
        clauseIds: ["edu-algorithmic-rent-setting-nj"],
      },
      {
        id: "reg-nj-dca-5-10",
        label:
          "N.J.A.C. 5:10 (Regulations for Maintenance of Hotels and Multiple Dwellings) -- DCA rulemaking, not visible to LegiScan; currency last asserted as of the OAL compilation stamped 55 N.J.R. (2023-08-07), last amendment seen R.2023 d.103 (eff. 2023-09-05)",
        clauseIds: [
          "utilities-responsibility", "utility-service-continuity", "tenant-maintenance", "services-utilities-provided",
          "landlord-maintenance", "landlords-access", "inspection-rights", "storage-space-ks-oh-ca",
          "window-guard-notice-nj", "tenant-supplied-heat-nj", "edu-heat-and-pest-duties-nj",
        ],
      },
      {
        id: "reg-nj-lad-13-13",
        label:
          "N.J.A.C. 13:13-3.4 (LAD reasonable accommodation, the basis for emotional support animals) -- Division on Civil Rights rulemaking; not read section-open",
        clauseIds: ["assistance-animal-accommodation-nj"],
      },
      {
        id: "case-nj-fees-as-rent",
        label:
          "Community Realty Mgmt. v. Harris, 155 N.J. 212 (1998); Hodges v. Sasil Corp., 189 N.J. 210 (2007) -- late/legal fees are not rent unless the lease says so, never for Section 8/public housing",
        clauseIds: ["late-fee-nj", "application-of-payments", "default-by-tenant-nj"],
      },
      {
        id: "case-nj-landlord-tenant-doctrines",
        label:
          "Sommer v. Kridel, 74 N.J. 446 (1977) (mitigation); Marini v. Ireland, 56 N.J. 130 (1970) and Berzito v. Gambino, 63 N.J. 460 (1973) (habitability); Lorril Co. v. La Corte, 352 N.J. Super. 433 (2002) (holdover double rent); Reilly v. Weiss, 406 N.J. Super. 71 (App. Div. 2009) (pet deposit counts toward the cap); Fromet Properties v. Buel, 294 N.J. Super. 601 (App. Div. 1996) (unconscionable increases)",
        clauseIds: [
          "early-termination-ks", "tenant-caused-damage-nj", "default-by-tenant-nj", "landlord-maintenance", "edu-rent-receivership-withholding-nj",
          "holdover-nj", "security-deposit-return-nj", "pet-policy-nj", "edu-municipal-rent-control-nj",
        ],
      },
    ],
  },
  FL: {
    // Florida Statutes sections are chapter + "." + section ("83.49",
    // "715.10", "125.0103", "250.5202"), so a bare number looks like a
    // decimal or dollar amount. Florida bills cite them as "Section 83.49,
    // Florida Statutes, is amended", so the query pairs the number with
    // "Florida Statutes". Citations are split on ";" and only the
    // "Fla. Stat." parts are read, because FL rows also cite federal law
    // (40 C.F.R. §745.113, 50 U.S.C. §3955) whose numbers share the same
    // dotted shape. Subsection parentheses become spaces, not nothing:
    // "83.56(5)(a)1" must stay 83.56, not collapse into "83.561" (and
    // "83.51(2)(a)2" into the real, different section 83.512).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Fla\. Stat\./.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,4}\.\d{2,5})\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery: (section) => `"${section}" AND "Florida Statutes"`,
    extraSectionAliases: {
      // "715.10-715.111" range citations: the extractor catches only the
      // two ends. The act's sections in between are the ones rows rely on.
      "surrender-end-of-term": ["715.101", "715.104", "715.105", "715.106", "715.107", "715.108", "715.109", "715.11"],
      "abandoned-property-release-fl": ["715.104"],
      "edu-abandoned-property-fl": ["715.101", "715.103", "715.104", "715.105", "715.106", "715.107", "715.108", "715.109", "715.11"],
      "edu-deceased-tenant-fl": ["715.104"],
    },
    cfrChecks: [
      // Federal reasonable-accommodation rule behind the assistance-animal rows
      // (added 2026-11-12): a final HUD rule amending it alerts here.
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "fl-local-fair-housing-preemption",
        label:
          "Fla. Stat. §83.425 (2023) vs local fair-housing ordinances adding classes (e.g. Miami-Dade source of income): no court or AG opinion yet -- check for one",
        clauseIds: ["edu-local-preemption-fl", "edu-fair-housing-fl"],
      },
    ],
  },

  AZ: {
    // A.R.S. sections are title-section, hyphenated like KS/NE ("33-1321",
    // "9-1303", "41-1491.19", "33-1314.01"). Only citation text that starts
    // with "A.R.S." is read, so the federal lead-paint row (42 U.S.C. /
    // CFR) contributes no state sections. Subsection parentheses become
    // spaces so "44-301(17)(b)(ii)" stays 44-301. Every AZ row cites
    // statutes only: no A.A.C. rule and no case law is relied on (AZ log §8).
    extractSections(text) {
      if (!/^A\.R\.S\./.test(text.trim())) return [];
      const body = text.replace(/\([^)]*\)/g, " ");
      return [...body.matchAll(/\b(\d{1,2}-\d{3,4}(?:\.\d{1,2})?)\b/g)].map((m) => m[1]);
    },
    cfrChecks: [
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "az-rpea-emergency-amendments",
        label:
          "Arizona Rules of Procedure for Eviction Actions: emergency amendments effective 2026-09-12 (Rules 4, 5, 13, 14, 20 and Appendix A) await permanent adoption. RPEA 4(d) sets 30 days to file a satisfaction of judgment, while A.R.S. §§ 12-1567(A) and 22-247(A) set 40; the row tells landlords to meet the shorter (AZ retro, 2026-09-30)",
        clauseIds: ["edu-eviction-court-rules-az", "edu-eviction-record-sealing-az"],
      },
      {
        id: "az-rental-tax-sunset",
        label:
          "A.R.S. §33-1332 (Laws 2023, ch. 204) is repealed after 2026-12-31 and is missing from the azleg compilation: revise edu-rental-tax-az on or after 2027-01-01",
        clauseIds: ["edu-rental-tax-az"],
      },
      {
        id: "az-foreign-adversary-reach",
        label:
          "A.R.S. §33-443 (as amended by Laws 2026, ch. 240): check for AG guidance or a ruling on whether it reaches an individual residential tenant",
        clauseIds: ["edu-foreign-adversary-land-ban-az"],
      },
    ],
  },

  GA: {
    // O.C.G.A. sections are title-chapter-section, hyphenated like CO
    // ("44-7-30", "44-7-30.1", "44-12-239.2"), so a bare quoted number is
    // specific enough and needs no buildQuery. Citations are split on ";"
    // and only the "O.C.G.A." parts are read, since the lead-paint row also
    // cites 42 U.S.C. / CFR. Subsection parentheses become spaces so
    // "44-7-24(d)(1)(A)" stays 44-7-24. No Ga. Comp. R. & Regs. rule and no
    // case law is relied on (GA log §8).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^O\.C\.G\.A\./.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}-\d{1,2}-\d{1,3}(?:\.\d{1,2})?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    extraSectionAliases: {
      // Small "X to Y" ranges: the extractor catches only the two ends.
      // Larger ranges (44-7-70 to 44-7-81 distress warrants, read by summary;
      // 44-12-190 to 44-12-239.2 unclaimed property) stay endpoint-only.
      "guest-policy": ["44-11-31", "44-11-32"],
      "edu-unauthorized-occupant-removal-ga": ["44-11-31"],
      "lead-based-paint": ["31-41-13", "31-41-14", "31-41-15", "31-41-16", "31-41-17"],
      "edu-lead-poisoning-abatement-ga": ["31-41-13", "31-41-14", "31-41-16"],
      "edu-dv-lease-termination-ga": ["16-5-91", "16-5-92", "16-5-93"],
    },
    cfrChecks: [
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation-ga", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "ga-eviction-sealing-effective",
        label:
          "O.C.G.A. §44-7-50(e) (eviction record sealing) takes effect 2027-01-01: on or after that date, confirm the codified text matches edu-eviction-record-sealing-ga",
        clauseIds: ["edu-eviction-record-sealing-ga"],
      },
      {
        id: "ga-agency-rules",
        label:
          "Georgia agency rules LegiScan can't see: Department of Public Safety towing rules, Department of Public Health lead rules, PSC utility rules (GA log §7)",
        clauseIds: ["edu-towing-ga", "edu-lead-poisoning-abatement-ga", "utility-service-continuity"],
      },
      {
        id: "ga-court-rules",
        label:
          "Georgia court rules LegiScan can't see: Uniform Magistrate Court Rules 6(D), 34.2 and 46 (record access; the CARES Act 30-day notice as a filing condition for a 'covered property', whose federal definition the library hasn't read) and Uniform Superior Court Rule 21 (GA log, retro checks)",
        clauseIds: ["edu-eviction-process-ga", "edu-eviction-record-sealing-ga"],
      },
      {
        id: "ga-lien-priority",
        label:
          "Landlord's lien for rent: O.C.G.A. §§ 44-14-341 and 44-14-342 date the general lien from the levy, but § 44-7-80 attaches the lien for rent from the § 44-7-71 affidavit; case law unread, and edu-landlord-remedies-ga tells landlords to assume the later date. Recheck if either is amended or a court resolves it (GA log, retro checks)",
        clauseIds: ["edu-landlord-remedies-ga"],
      },
    ],
  },

  NC: {
    // N.C. Gen. Stat. sections are chapter-section ("42-46", "42-25.6"),
    // with lettered chapters ("160D-1207", "127B-25", "168A-3") and a few
    // three-part ones ("28A-25-7", "25-3-506"). A bare two-part number is
    // too loose for a full-text search, and NC bills cite sections as
    // "G.S. 42-46", so the query uses that phrase. Citations are split on
    // ";" and only the "N.C. Gen. Stat." parts are read (the lead-paint and
    // foreclosure rows also cite U.S.C./CFR). Subsection parentheses become
    // spaces. No N.C. Admin. Code rule and no case law is relied on (NC log §8).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^N\.C\. Gen\. Stat\./.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,3}[A-Z]?-\d{1,4}(?:\.\d{1,2})?(?:-\d{1,3})?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery: (section) => `"G.S. ${section}"`,
    extraSectionAliases: {
      // Small "X to Y" ranges: the extractor catches only the two ends.
      // Larger ranges (42-59 to 42-76 expedited eviction, 127B-25 to 127B-36
      // servicemembers, 66-311 to 66-330 UETA) stay endpoint-only.
      "security-deposit-use-nc": ["42-25.7", "42-25.8"],
      "edu-unauthorized-occupant-removal-nc": ["14-159.51", "14-159.52", "14-159.53", "14-159.54", "14-159.55"],
      "lead-based-paint": ["130A-131.8"],
    },
    cfrChecks: [
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation-nc", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "nc-42-46-compilation-misprint",
        label:
          "N.C. Gen. Stat. §42-46(i)(4)-(5): the official compilation misprints these after S.L. 2025-52 and 2025-54 (checklist instruction 46); check whether ncleg.gov has corrected it",
        clauseIds: ["eviction-fees-nc", "edu-late-and-eviction-fees-nc"],
      },
      {
        id: "nc-agency-rules",
        label:
          "North Carolina agency rules LegiScan can't see: NCUC utility-billing rules (incl. Rule 18-6), Real Estate Commission trust-account rules (21 NCAC 58A), DHHS service-animal and meth-decontamination rules (NC log §7)",
        clauseIds: ["utility-billing-nc", "security-deposit-holding-nc", "edu-meth-decontamination-nc"],
      },
    ],
  },

  SC: {
    // S.C. Code Ann. sections are title-chapter-section, hyphenated like CO
    // ("27-40-410", "58-37-50"), so a bare quoted number is specific enough
    // and needs no buildQuery. Citations are split on ";" and only the
    // "S.C. Code Ann." parts are read, since the lead-paint row also cites
    // U.S.C./CFR. Subsection parentheses become spaces. No S.C. Code Ann.
    // Regs. rule and no case law is relied on (SC log §8).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^S\.C\. Code Ann\./.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}-\d{1,3}-\d{1,4}(?:\.\d{1,2})?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    cfrChecks: [
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation-sc", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [],
    manualRecheckItems: [
      {
        id: "sc-2026-acts-codification",
        label:
          "South Carolina's online Code was a session behind at the SC pass: 2026 Acts No. 184 (S.C. Code Ann. §27-40-350 DV termination), 214 and 252 (squatter removal, appeal stay) were read from the acts. Check the codified text once scstatehouse.gov updates",
        clauseIds: ["edu-dv-lease-termination-sc", "edu-unauthorized-occupant-removal-sc", "edu-eviction-process-sc"],
      },
      {
        id: "sc-eviction-record-removal-effective",
        label:
          "S.C. Code Ann. §30-2-60 eviction-record removal starts in 2027: confirm the codified text matches edu-eviction-record-removal-sc once it takes effect",
        clauseIds: ["edu-eviction-record-removal-sc"],
      },
      {
        id: "sc-agency-rules",
        label:
          "South Carolina agency rules LegiScan can't see: State Fire Marshal detector regulations, lead rules, PSC utility disconnection rules, Real Estate Commission trust-account rules (SC log §7)",
        clauseIds: ["edu-lead-hazards-sc"],
      },
    ],
  },

  TN: {
    // Tenn. Code Ann. sections are title-chapter-section, hyphenated like CO
    // ("66-28-301", "29-18-115"), so a bare quoted number is specific enough
    // and needs no buildQuery. Citations are split on ";" and only the
    // "Tenn. Code Ann." parts are read (the lead-paint and lien rows also
    // cite U.S.C./CFR). Subsection parentheses become spaces. No Tenn. Comp.
    // R. & Regs. rule and no case law is relied on (TN log §7).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Tenn\. Code Ann\./.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}-\d{1,3}-\d{1,4}(?:\.\d{1,2})?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    cfrChecks: [
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation-tn", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "3955", clauseIds: ["edu-servicemember-rights-tn"] }],
    manualRecheckItems: [
      {
        id: "tn-firearm-rule-effective",
        label:
          "2026 Pub. Ch. 606 (no lease or rule may ban a tenant's lawful firearms) applies to leases signed, amended or renewed from 2027-01-01: confirm the codified text once it takes effect",
        clauseIds: ["edu-tenant-firearms-tn", "firearm-carry-rules-tn"],
      },
      {
        id: "tn-agency-rules",
        label:
          "Tennessee agency rules LegiScan can't see: TPUC utility disconnection rules and any Tenn. Comp. R. & Regs. touching deposits or lead (TN log §7)",
        clauseIds: ["edu-urlta-county-scope-tn"],
      },
    ],
  },

  VA: {
    // Code of Virginia sections are title-section, and titles can carry a
    // decimal ("55.1-1226", "8.01-126", "36-96.3", "34-22"). Short ones like
    // "34-22" are too loose on their own, and Virginia bills cite sections as
    // "§ 55.1-1226 of the Code of Virginia", so the query pairs the number
    // with "Code of Virginia". Citations are split on ";" and only the
    // "Va. Code Ann." parts are read (several rows also cite U.S.C./CFR).
    // Subsection parentheses become spaces. No Virginia Administrative Code
    // rule and no case law is relied on (VA log §7).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Va\. Code Ann\./.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}(?:\.\d{1,2})?-\d{1,4}(?:\.\d{1,2})?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery: (section) => `"${section}" AND "Code of Virginia"`,
    cfrChecks: [
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation-va", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "3955", clauseIds: ["edu-servicemember-rights-va"] }],
    manualRecheckItems: [
      {
        id: "va-2027-effective-dates",
        label:
          "Virginia provisions with 2027 effective dates (plug-in solar 2027-01-01; 90-day renewal notice and the payment-plan-before-eviction version of Va. Code Ann. §55.1-1245, 2027-07-01): confirm the codified text matches the rows once each takes effect",
        clauseIds: ["edu-portable-solar-va", "edu-renewal-and-rent-increase-va", "portable-solar-va-small", "renewal-notice-va-small", "edu-termination-notices-va"],
      },
      {
        id: "va-dhcd-forms",
        label:
          "DHCD's Statement of Tenant Rights and Responsibilities and related forms are agency documents LegiScan can't see: check for a revised edition (VA log §7)",
        clauseIds: ["tenant-rights-statement-va"],
      },
    ],
  },

  AL: {
    // Code of Alabama sections are title-chapter-section, and both the
    // title and the chapter can carry a letter ("35-9A-201", "13A-11-204",
    // "6-10-120", "11-80-8.1"). A three-part number is specific enough for
    // a bare quoted query. Citations are split on ";" and only the
    // "Ala. Code" parts are read (the lead-paint and servicemember rows also
    // cite U.S.C./CFR). Subsection parentheses become spaces. No Alabama
    // Administrative Code rule and no case law is relied on (AL log §8).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Ala\. Code/.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}[A-Z]?-\d{1,3}[A-Z]?-\d{1,4}(?:\.\d{1,2})?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    cfrChecks: [
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation-al", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "3955", clauseIds: ["edu-servicemember-rights-al"] }],
    manualRecheckItems: [
      {
        id: "al-agency-rules",
        label:
          "Alabama agency rules LegiScan can't see: State Fire Marshal and building-code alarm rules, Real Estate Commission trust-account rules, PSC disconnection rules, State Board of Health lead rules (AL log §7)",
        clauseIds: ["lead-based-paint"],
      },
    ],
  },
  PA: {
    // Pennsylvania cites three kinds of statute, and its bills name each one
    // differently, so the key carries the kind and buildQuery builds a query
    // in the bill's own wording (PA log §9.1):
    // - The Landlord and Tenant Act of 1951 is cited by Purdon's number
    //   ("68 P.S. § 250.511a"), but bills amend it by the Act's own section
    //   ("Section 511.1 of the act of April 6, 1951 (P.L.69, No.20)"). Purdon's
    //   letter suffix maps to the Act's decimal (a -> .1, b -> .2, c -> .3);
    //   "-A"/"-B" article sections keep their letter ("505-A").
    // - Consolidated Statutes ("66 Pa.C.S. § 1529") are amended as
    //   "Section 1529 of Title 66".
    // - Other unconsolidated acts are amended by name, so their P.S. or
    //   "Act N of YYYY" cites map to the act's short title.
    // Citations are split on ";". Court rules (Pa.R.Civ.P.M.D.J., Pa.R.C.P.)
    // and Pa. Code rules are manual-recheck items; LegiScan can't see them.
    extractSections(text) {
      const out = [];
      const ACT_BY_PS = [
        [/^73 P\.S\. §§? 22(0\d|1[0-2])\b/, "Plain Language Consumer Contract Act"],
        [/^73 P\.S\. §§? 2260\./, "Electronic Transactions Act"],
        [/^43 P\.S\. §§? 95\d/, "Pennsylvania Human Relations Act"],
      ];
      const ACT_BY_NUMBER = {
        "Act 118 of 2018": "Assistance and Service Animal Integrity Act",
        "Act 121 of 2013": "Carbon Monoxide Alarm Standards Act",
      };
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        let m;
        if (/^68 P\.S\. §§? 250\./.test(part)) {
          const body = part.replace(/\([^)]*\)/g, " ");
          for (const n of body.matchAll(/250\.(\d{3})([a-c])?(-[A-B])?\b/g)) {
            const dec = n[2] ? "." + ("abc".indexOf(n[2]) + 1) : "";
            out.push(`1951 Act ${n[1]}${dec}${n[3] || ""}`);
          }
        } else if ((m = part.match(/^(\d{1,2}) Pa\.C\.S\. §§? /))) {
          const body = part.slice(m[0].length).replace(/\([^)]*\)/g, " ");
          for (const n of body.matchAll(/\b(\d{1,4}[A-Z]?\d{0,2}(?:\.\d{1,2})?)\b/g)) out.push(`Title ${m[1]} ${n[1]}`);
        } else if ((m = part.match(/^72 P\.S\. §§? (1301\.\d+[a-z]?)/))) {
          out.push(`Fiscal Code ${m[1]}`);
        } else {
          for (const [re, name] of ACT_BY_PS) if (re.test(part)) out.push(`act: ${name}`);
          if (ACT_BY_NUMBER[part]) out.push(`act: ${ACT_BY_NUMBER[part]}`);
        }
      }
      return out;
    },
    buildQuery(key) {
      let m;
      if ((m = key.match(/^1951 Act (.+)$/))) return `"Landlord and Tenant Act of 1951" AND "${m[1]}"`;
      if ((m = key.match(/^Title (\d+) (.+)$/))) return `"Title ${m[1]}" AND "Section ${m[2]}"`;
      if ((m = key.match(/^Fiscal Code (.+)$/))) return `"Fiscal Code" AND "${m[1]}"`;
      if ((m = key.match(/^act: (.+)$/))) return `"${m[1]}"`;
      return `"${key}"`;
    },
    cfrChecks: [
      { title: "24", section: "100.204", clauseIds: ["assistance-animal-accommodation-pa", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [
      { section: "4852d", clauseIds: ["lead-based-paint"] },
      { section: "3955", clauseIds: ["edu-servicemember-rights-pa"] },
    ],
    manualRecheckItems: [
      {
        id: "pa-court-rules",
        label:
          "Pennsylvania court rules LegiScan can't see: Pa.R.Civ.P.M.D.J. Chapters 500 and 1000 (eviction timing) and Pa.R.C.P. 2950/2970 (confessed judgment), published in the Pennsylvania Bulletin (PA log §9.1)",
        clauseIds: ["edu-eviction-process-pa", "edu-confession-of-judgment-pa", "holdover-rate-pa"],
      },
      {
        id: "pa-unconsolidated-acts",
        label:
          "Pennsylvania acts the watch can't search by section: City Rent Withholding Act (35 P.S. § 1700-1) and the Expedited Eviction of Drug Traffickers Act; also 37 Pa. Code Chapter 307 (Attorney General plain-language policy) (PA log §7)",
        clauseIds: ["edu-rent-withholding-pa", "edu-drug-activity-eviction-pa", "edu-plain-language-lease-pa"],
      },
      {
        id: "pa-case-law",
        label:
          "Pennsylvania case law the rows flag but don't rely on: implied warranty of habitability (Pugh v. Holmes), penalty doctrine for late/holdover/early-termination charges, waiver of a notice to quit by accepting rent (PA log §7)",
        clauseIds: ["edu-habitability-pa", "late-fee", "holdover-rate-pa"],
      },
    ],
  },

  UT: {
    // Utah Code sections are title-chapter-section, and the title or chapter
    // can carry a letter ("78B-6a-405", "26B-6-803", "57-8a-209", "57-22-5.1").
    // Utah bills amend by the bare number ("Section 57-22-4"), so a quoted
    // three-part number is the query, as for Alabama. Citations are split on
    // ";" and only the "Utah Code Ann." parts are read (absence text and the
    // U.S.C./CFR and court-rule parts are skipped). Subsection parentheses
    // become spaces. Utah Admin. Code rules are not relied on (UT log §1.1).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Utah Code Ann\./.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}[A-Z]?-\d{1,2}[a-z]?-\d{1,4}(?:\.\d{1,2})?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [
      { section: "4852d", clauseIds: ["lead-based-paint"] },
      { section: "3955", clauseIds: ["edu-servicemember-rights-ut"] },
    ],
    manualRecheckItems: [
      {
        id: "ut-2027-effective-dates",
        label:
          "Utah Code Ann. § 57-22-5.1 changes on 2027-01-01 (Laws of Utah 2026, ch. 445 removes the crime-victim exclusions used for new locks): confirm the row matches the new text once it takes effect (UT log §1.2)",
        clauseIds: ["edu-crime-victim-locks-ut", "edu-dv-termination-ut"],
      },
      {
        id: "ut-court-rules-forms",
        label:
          "Utah court rules and forms LegiScan can't see: Utah R. Civ. P. 26.3 (eviction disclosures and timing) and the Judicial Council eviction forms under Utah Code Ann. § 78B-6-812(6) (UT log §7)",
        clauseIds: ["edu-eviction-process-ut"],
      },
      {
        id: "ut-case-law",
        label:
          "Utah case law the rows flag but don't rely on: penalty doctrine for fees (notice-service, returned-payment, early termination), waiver by accepting rent, exculpatory clauses, utility shutoff as 'willful exclusion', enforceability of a § 57-22-3(4) duty allocation (UT log §7)",
        clauseIds: ["notice-service-fee-ut", "late-fee", "tenant-repair-agreement-ut", "edu-self-help-eviction-ut"],
      },
    ],
  },
  IL: {
    // Illinois Compiled Statutes are cited chapter, act and section
    // ("765 ILCS 705/35", "735 ILCS 5/9-209", "765 ILCS 710/1"), and Illinois
    // bills print that same form in each amended section's header, so the
    // quoted citation itself is the query. Citations are split on ";" and only
    // the ILCS parts are read; subsection parentheses are dropped. The absence
    // text, CFR/U.S.C. parts and court rules are skipped (IL log §1.1).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^(\d{1,3}) ILCS (\d+)\/([0-9A-Za-z.-]+)/);
        if (m) out.push(`${m[1]} ILCS ${m[2]}/${m[3]}`);
      }
      return out;
    },
    buildQuery(key) {
      return `"${key}"`;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "il-pa-104-479-effective-date",
        label:
          "P.A. 104-479 (765 ILCS 705/35, rental fee transparency): the Act's Section 99 says July 1, 2026, but the Public Act page and ILCS source note say January 1, 2027. Rows apply it now on Taylor's decision; confirm which date governs (IL log §6.1)",
        clauseIds: ["fee-disclosure-first-page-il", "edu-rental-fee-law-il", "edu-application-fees-il", "edu-late-fee-il"],
      },
      {
        id: "il-future-dates",
        label:
          "Illinois changes with future dates: Illinois Human Rights Act definitions (P.A. 104-793 eff. 2027-01-01; P.A. 104-744 eff. 2027-06-01) and 765 ILCS 160/1-35 (P.A. 104-734): confirm the rows once each takes effect (IL log §1.2)",
        clauseIds: ["edu-fair-housing-il", "edu-no-lease-copy-rule-il"],
      },
      {
        id: "il-court-rules-agency-forms",
        label:
          "Illinois material LegiScan can't see: Ill. S. Ct. R. 139 and R. 99.2 (eviction), and the IDHR Summary of Rights for Safer Homes (a new version must be attached as issued; V.2025-12.3 seen) (IL log §7)",
        clauseIds: ["edu-eviction-process-il", "summary-of-rights-il"],
      },
      {
        id: "il-case-law",
        label:
          "Illinois case law the rows flag but don't rely on: implied warranty of habitability and its waiver, penalty doctrine for late and returned-payment fees, waiver by accepting rent, constructive eviction and casualty (IL log §7)",
        clauseIds: ["edu-habitability-il", "late-fee", "returned-payments-il", "casualty-termination-il"],
      },
    ],
  },
  ID: {
    // Idaho Code sections are title-chapter-section, sometimes with a letter
    // ("6-321", "55-304", "67-5909", "6-310A", "18-5812A"). Idaho bills amend
    // "Section 6-321, Idaho Code" and cross-reference "section 6-321, Idaho
    // Code", so '"6-321, Idaho Code"' is the query. Citations are split on
    // ";" and only the "Idaho Code" parts are read; absence text and
    // U.S.C./CFR parts are skipped. The site's chapter PDFs lag its section
    // pages (ID log §1.2), which doesn't affect LegiScan. IDAPA rules are not
    // relied on (ID log §1.1).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Idaho Code/.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}[A-Z]?-\d{1,4}[A-Z]?(?:\.\d{1,2})?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery(key) {
      return `"${key}, Idaho Code"`;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [
      { section: "4852d", clauseIds: ["lead-based-paint"] },
      { section: "3955", clauseIds: ["edu-no-servicemember-statute-id"] },
    ],
    manualRecheckItems: [
      {
        id: "id-court-rules",
        label:
          "Idaho court rules LegiScan can't see: I.C.A.R. 32(j) (eviction record shielding) and the Idaho R. Civ. P., plus the court's self-help eviction forms (ID log §1.1, §7)",
        clauseIds: ["edu-eviction-record-shielding-id", "edu-eviction-process-id"],
      },
      {
        id: "id-case-law",
        label:
          "Idaho case law the rows flag but don't rely on: what fee is 'reasonable' under Idaho Code § 55-305(1), whether 'actual cost' is an agreed amount, the penalty doctrine for notice-service and collection fees, waiver by accepting rent, and what counts as waste (ID log §7)",
        clauseIds: ["edu-late-fee-reasonable-id", "notice-service-fee-id", "collection-fee-id", "edu-tenant-waste-id", "late-fee"],
      },
    ],
  },
  MO: {
    // Revised Statutes of Missouri sections are chapter.section ("535.300",
    // "441.043", "441.060"). Missouri bills amend "Section 441.043, RSMo", so
    // '"441.043, RSMo"' is the query. Citations are split on ";" and only the
    // "Mo. Rev. Stat." parts are read; absence text, constitutional and
    // U.S.C./CFR parts are skipped (the Constitution is a manual recheck item:
    // it changes by ballot measure, not by bill alone).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Mo\. Rev\. Stat\./.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,3}\.\d{3,4})\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery(key) {
      return `"${key}, RSMo"`;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "mo-constitution-art-xiv",
        label:
          "Mo. Const. art. XIV (marijuana): its protection of non-smoking use in leases made after 2022-12-08 shapes smoking-policy-mo and cannabis-cultivation-mo; amended by ballot measure or legislative referral, which the bill watch may not catch (MO log §6.2)",
        clauseIds: ["smoking-policy-mo", "cannabis-cultivation-mo", "edu-cannabis-mo"],
      },
      {
        id: "mo-case-law",
        label:
          "Missouri case law the rows flag but don't rely on: waiver by accepting rent, exact-amount demand, jury trial in rent-and-possession cases (Brainchild Holdings v. Cameron), exculpatory clauses, the penalty doctrine, what 'accidentally' covers in Mo. Rev. Stat. § 441.010, and whether vaping is 'smoking' under art. XIV (MO log §7)",
        clauseIds: ["late-fee", "tenant-caused-damage-mo", "smoking-policy-mo", "default-by-tenant"],
      },
    ],
  },
  IN: {
    // Indiana Code sections are title-article-chapter-section, with decimals
    // in any part ("32-31-3-12", "32-31-8.5-5", "22-11-18-3.5",
    // "26-1-3.1-502.5"). Indiana bills print "IC 32-31-3-12 IS AMENDED TO
    // READ", so '"IC 32-31-3-12"' is the query. Citations are split on ";"
    // and only the "Ind. Code" parts are read; absence text, court rules and
    // U.S.C./CFR parts are skipped.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Ind\. Code/.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}-\d{1,2}(?:\.\d+)?-\d{1,2}(?:\.\d+)?-\d{1,4}(?:\.\d+)?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery(key) {
      return `"IC ${key}"`;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "in-court-rules",
        label:
          "Indiana court rules LegiScan can't see: the Small Claims Rules (eviction filings and service) and Trial Rules cited in the eviction rows (IN log §1.1, §7)",
        clauseIds: ["edu-eviction-process-in"],
      },
      {
        id: "in-case-law",
        label:
          "Indiana case law the rows flag but don't rely on: penalty doctrine (late fees, holdover rate), waiver by accepting rent, exculpatory clauses, 'reasonable' entry notice, whether Ind. Code § 32-31-5-4 permits unilateral changes, and enforceability of unilateral rent and no-cure terms (IN log §7)",
        clauseIds: ["late-fee", "holdover-rate-in", "midterm-rent-increase-in", "criminal-activity-in"],
      },
      {
        id: "in-agency-rules",
        label:
          "Indiana Administrative Code rules LegiScan can't see, read at the IN gaps pass (2026-11-12) from iar.iga.in.gov: IURC water and sewer sub-billing (170 IAC 15) and electric submetering (170 IAC 4-5), and the Fire Prevention and Building Safety Commission codes (675 IAC 12, 13, 14, 16, 20, 22, 30) (IN gaps log §1)",
        clauseIds: ["water-sewer-billing-disclosure-in", "edu-water-sewer-sub-billing-in"],
      },
    ],
  },
  OK: {
    // Oklahoma Statutes sections are cited by title and section, and some
    // sections carry an article prefix or a letter ("tit. 41, § 115",
    // "tit. 11, § 14-101.1", "tit. 10A, § 1-9-125", "tit. 12, § 1148.10A").
    // Bills amend "41 O.S. 2021, Section 115" with the compilation year in
    // between, so the query pairs the title's "O.S." with the section
    // ('"41 O.S." AND "Section 115"'), as PA does. Citations are split on ";"
    // and only "Okla. Stat." parts are read; a range ("§ 1148.1-1148.16") is
    // skipped, since its end sections are cited on their own. The
    // Constitution and court rules are manual recheck items.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^Okla\. Stat\. tit\. (\d+[A-Z]?), §§? ([\d.\-]+[A-Za-z]?)/);
        if (!m) continue;
        const sec = m[2];
        const range = sec.match(/^(\d+)\.[\dA-Za-z]+-(\d+)\./);
        if (range && range[1] === range[2]) continue;
        out.push(`${m[1]}:${sec}`);
      }
      return out;
    },
    buildQuery(key) {
      const [title, sec] = key.split(":");
      return `"${title} O.S." AND "Section ${sec}"`;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "ok-future-dated-acts",
        label:
          "Oklahoma texts with a future effective date, compiled ahead of it (statutes updated through November 12, 2026): SB 893 (2026), Okla. Stat. tit. 60, § 128.3, eff. 2027-07-01; the roofing exemption in Okla. Stat. tit. 59, § 1151.9, eff. 2027-01-01; SB 546 (2026) consumer data privacy, eff. 2027-01-01; re-read the rows on those dates (OK log §1.2, §7; OK gaps log §1, §5)",
        clauseIds: ["edu-foreign-ownership-ok", "edu-military-air-zone-disclosure-ok", "edu-tenant-data-breach-ok"],
      },
      {
        id: "ok-court-rules-constitution",
        label:
          "Oklahoma sources LegiScan can't see: the Rules for District Courts and Rules for the Administration of Courts (eviction rows; OSCN served a Turnstile check on 2026-11-13, so `edu-entity-landlord-court-representation-ok` stays NEEDS_REVIEW until they are read), and the Constitution (art. II, §§ 19, 26; art. XIV, §§ 2-3; art. XXII, § 1), which changes by ballot measure (OK log §1.1, §7; OK gaps log §4)",
        clauseIds: ["edu-firearms-ok", "edu-foreign-ownership-ok", "edu-entity-landlord-court-representation-ok", "edu-jury-waiver-ok", "edu-legal-interest-ok"],
      },
      {
        id: "ok-case-law",
        label:
          "Oklahoma case law the rows flag but don't rely on: penalty doctrine (late, returned-payment and early-termination fees), waiver by accepting rent, the reach of Okla. Stat. tit. 41, § 113(A)(3)-(4), how 'immediate termination' under § 132(D) works, whether a residential lease is a lease of 'land' under tit. 60, § 121, and whether the Consumer Protection Act reaches leases (OK log §1.4, §7)",
        clauseIds: ["late-fee", "early-termination-ok", "default-by-tenant-ok", "edu-consumer-protection-ok"],
      },
      {
        id: "ok-agency-rules",
        label:
          "Oklahoma Administrative Code rules LegiScan can't see, read at the OK gaps pass (2026-11-13) on rules.ok.gov: Corporation Commission utility rules (165:14, 165:35, 165:45, 165:65), Fire Marshal (265:10, 265:25), Uniform Building Code Commission adopted codes (748:20), Health (310:285, 310:320), DEQ (252:110, 252:624, 252:631), Agriculture pesticide (35:30), Real Estate Commission (605:10), Labor alarm and locksmith (380:75), Attorney General ACP (75:20) and Tax Commission (710:50, 710:90) (OK gaps log §1)",
        clauseIds: ["edu-utility-apportionment-ok", "utility-allowance-cap-ok", "edu-pool-safety-ok", "edu-private-well-testing-ok", "licensee-status-disclosure-ok", "edu-smart-access-ok"],
      },
      {
        id: "ok-indian-land-leasing",
        label:
          "Federal Indian land leasing: 25 C.F.R. part 162 (eCFR) and the special acts of Congress on restricted land of Five Civilized Tribes members (Act of May 27, 1908, 35 Stat. 312; Act of Aug. 4, 1947, 61 Stat. 731, as amended 2018), which no text route read on 2026-11-13; `edu-communal-land-lease-approval-ok` stays NEEDS_REVIEW for that land until they are read (OK gaps log §4)",
        clauseIds: ["edu-communal-land-lease-approval-ok"],
      },
    ],
  },
  MI: {
    // Michigan Compiled Laws sections are chapter.section, with 1-3 digit
    // chapters and a letter on some sections ("554.633", "554.601b",
    // "37.2502", "8.3v"). Michigan bills amend "section 33 of 1978 PA 454
    // (MCL 554.633)", so '"MCL 554.633"' is the query. Citations are split on
    // ";" and only the "Mich. Comp. Laws" parts are read; a range
    // ("§§ 554.631-554.641") is skipped, since the sections the rows rely on
    // are cited on their own. Court rules, the Constitution and
    // administrative rules are manual recheck items.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Mich\. Comp\. Laws/.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        if (/\d-\d/.test(body)) continue;
        for (const m of body.matchAll(/\b(\d{1,3}\.\d+[a-z]*)\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery(key) {
      return `"MCL ${key}"`;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-mi", "edu-fair-housing-mi", "edu-assistance-animals-federal-enforcement"] },
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "5.2005", clauseIds: ["criminal-activity-mi"] },
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      // Federal rules the 2026-11-13 topic-gaps rows rely on (eCFR, no LegiScan cost)
      { title: "24", section: "982.404", clauseIds: ["edu-no-subsidized-inspection-refusal-rule-mi", "edu-subsidy-habitability-proration-mi", "edu-maintenance-duty-shift-mi", "edu-no-alt-housing-duty-mi", "appliances-excluded-mi", "edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.405", clauseIds: ["edu-no-subsidized-inspection-refusal-rule-mi"] },
      { title: "24", section: "982.451", clauseIds: ["edu-subsidy-late-fee-mi", "edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.551", clauseIds: ["edu-no-subsidized-inspection-refusal-rule-mi"] },
      { title: "24", section: "100.203", clauseIds: ["edu-disability-accommodation-mi", "disability-modification-restoration-mn"] },
      { title: "24", section: "5.2007", clauseIds: ["edu-dv-qualifying-documents-mi", "edu-tenant-confidential-information-mi"] },
      { title: "28", section: "36.104", clauseIds: ["edu-service-animal-denial-penalty-mi"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-hazards-mi", "edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "745.107", clauseIds: ["edu-lead-safe-housing-registry-mi", "edu-no-lead-state-notices-mi", "edu-no-chemical-warning-rule-mi"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-telecom-access-mi", "telecom-access-mn", "edu-antenna-rights-federal"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [
      { section: "4852d", clauseIds: ["lead-based-paint", "edu-lead-hazard-mi"] },
      { section: "3604", clauseIds: ["edu-assistance-animals-mi", "edu-fair-housing-mi"] },
    ],
    manualRecheckItems: [
      {
        id: "mi-court-rules",
        label:
          "Michigan court rules LegiScan can't see: MCR 4.201 (summary proceedings: demand, answer, escrow orders, adjournment, judgment and writ timing), MCR 3.106 and MCR 8.119, and the SCAO forms DC 100a, 100c, 102a and 102c (MI log §1.1, §7); since the 2026-11-13 topic-gaps sync also MCR 4.201(D) service and the other court rules the gaps rows cite (MI gaps log §1)",
        clauseIds: ["default-by-tenant-mi", "edu-eviction-process-mi", "edu-nonpayment-notice-mi", "edu-attorney-fees-mi", "edu-post-eviction-property-mi", "edu-statutory-forms-mi", "edu-actual-notice-method-mi", "edu-binding-arbitration-mi", "edu-confession-of-judgment-mi", "edu-confirmed-absences-outside-title-mi", "edu-entity-landlord-court-representation-mi", "edu-eviction-charges-mi", "edu-eviction-hardship-stay-mi", "edu-eviction-service-party-mi", "edu-forfeiture-redemption-mi", "edu-jury-waiver-mi", "edu-landlord-remedies-termination-mi", "edu-limitation-of-actions-mi", "edu-minor-tenant-filing-mi", "edu-no-benefit-delay-defense-mi", "edu-no-habitability-presumption-mi", "edu-no-notice-service-fee-mi", "edu-no-repair-escrow-exemption-notice-mi", "edu-no-shutdown-rent-protection-mi", "edu-nonresident-owner-agent-mi", "edu-possession-bond-mi", "edu-redemption-mi", "edu-rent-into-court-counterclaim-mi", "edu-tenancy-at-will-mi", "edu-tenant-bankruptcy-mi", "edu-tenant-records-mi", "edu-written-notices-mi"],
      },
      {
        id: "mi-constitution-admin-rules",
        label:
          "Michigan sources LegiScan can't see: the 1963 Constitution (art. I, § 6; art. X, §§ 3, 6), which changes by ballot measure, and the administrative rules the rows cite (Public Service Commission shutoff rules, R 460.101-460.169; smoke and carbon monoxide alarm rules, R 408.30546 and R 408.30520) (MI log §1.1, §7); since the 2026-11-13 topic-gaps sync also every Mich. Admin. Code rule the gaps rows cite (Public Service Commission R 460.101-460.169, construction code R 408.30500-408.30547g) (MI gaps log §1)",
        clauseIds: ["edu-firearms-mi", "edu-landlord-lien-mi", "edu-foreign-ownership-mi", "edu-utility-landlord-account-mi", "appliances-excluded-mi", "detector-care-mi", "edu-certificate-of-occupancy-mi", "edu-children-occupancy-mi", "edu-code-editions-mi", "edu-collection-fee-mi", "edu-common-area-lighting-mi", "edu-deposit-cost-schedule-mi", "edu-deposit-surrender-notice-mi", "edu-electric-submetering-mi", "edu-energy-data-release-mi", "edu-ev-charging-requirements-mi", "edu-fire-code-standard-mi", "edu-fire-sprinkler-duty-mi", "edu-government-fee-reimbursement-mi", "edu-governmental-fines-mi", "edu-heating-mi", "edu-lockout-for-rent-delinquency-mi", "edu-meter-conservation-charge-mi", "edu-no-adu-statute-mi", "edu-no-alarm-tampering-fee-mi", "edu-no-balcony-inspection-rule-mi", "edu-no-carpet-cleaning-rule-mi", "edu-no-deposit-installments-mi", "edu-no-drywall-disclosure-mi", "edu-no-expedited-deposit-disposition-mi", "edu-no-fee-in-lieu-of-deposit-mi", "edu-no-fee-unprovided-service-mi", "edu-no-holding-deposit-rule-mi", "edu-no-late-fee-limit-mi", "edu-no-nonrefundable-separate-notice-mi", "edu-no-notice-service-fee-mi", "edu-no-ordnance-demolition-meter-disclosure-mi", "edu-no-portable-cooling-rule-mi", "edu-no-rent-receipt-anti-waiver-mi", "edu-no-rent-reporting-rule-mi", "edu-no-rights-guide-mi", "edu-no-security-deposit-standards-mi", "edu-no-utility-apportionment-rule-mi", "edu-no-utility-disclosure-attachment-mi", "edu-no-water-heater-temperature-rule-mi", "edu-no-window-guard-rule-mi", "edu-nonrefundable-deposit-notice-mi", "edu-other-landlord-facilities-mi", "edu-pool-safety-mi", "edu-portfolio-thresholds-mi", "edu-private-well-testing-mi", "edu-rent-concession-mi", "edu-rent-tax-mi", "edu-required-fees-mi", "edu-smoke-drift-mi", "edu-statutory-caps-mi", "edu-subsidy-late-fee-mi", "edu-tax-escalation-mi", "edu-tenant-records-mi", "edu-utility-deposit-return-mi", "edu-utility-interruption-mi", "edu-utility-shutoff-notice-designee-mi", "edu-utility-shutoff-statute-mi", "edu-utility-transfer-mi", "energy-data-release-wy", "rent-concession-mi", "utility-shutoff-notice-authorization-co", "utility-transfer-nj"],
      },
      {
        id: "mi-case-law",
        label:
          "Michigan case law the rows rely on or flag: penalty doctrine (Curran v Williams; UAW-GM v KSL), common-area snow and ice under Mich. Comp. Laws § 554.139 (Allison, Benton, Hadden, Bowerman (2026)), Attorney General v Eli Lilly & Co (2026) on the consumer protection act, and Laurel Woods on guest damage; the 2026 Supreme Court cases need their Michigan Reports page once it issues (MI log §1.4, §10); since the 2026-11-13 topic-gaps sync also the cases the gaps rows cite, among them the penalty test behind `early-termination-mi` (MI gaps log §4)",
        clauseIds: ["late-fee", "snow-removal", "edu-habitability-mi", "edu-consumer-protection-mi", "tenant-caused-damage-mi", "casualty-termination-mi", "early-termination-mi", "edu-collection-fee-mi", "edu-confirmed-absences-misc-mi", "edu-eviction-charges-mi", "edu-forfeiture-redemption-mi", "edu-habitability-waiver-mi", "edu-liquidated-damages-mi", "edu-no-alarm-tampering-fee-mi", "edu-no-late-fee-limit-mi", "edu-no-notice-service-fee-mi", "edu-tenant-insurance-claims-mi"],
      },
      {
        id: "mi-hud-assistance-animals",
        label:
          "HUD's assistance-animal position: the 2013 and 2020 notices were withdrawn (2025) and FHEO's 2026-05-22 memorandum limits Fair Housing Act charges to trained animals; Michigan's disability law is unchanged. Recheck before relying on either (MI log §1.4, §10)",
        clauseIds: ["assistance-animal-accommodation", "edu-assistance-animals-mi", "edu-assistance-animals-federal-enforcement"],
      },
    ],
  },
  IA: {
    // Iowa Code sections are chapter.section, with letters on some chapters
    // and sections ("562A.12", "562A.27A", "216.8A", "10A.518", "554D.110").
    // Iowa bills amend "Section 562A.12, subsection 3, Code 2026", so the
    // bare quoted section number is specific enough and needs no buildQuery.
    // Citations are split on ";" and only the "Iowa Code" parts are read;
    // court rules, the Constitution and federal parts are skipped (court
    // rules and the Constitution are manual recheck items).
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Iowa Code/.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,3}[A-Z]{0,2}\.\d+[A-Z]?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "ia-statute-pairs",
        label:
          "Iowa statute pairs that disagree (rule 31): Iowa Code § 562.6 (a written term ends without notice) vs § 562A.34(3) (30 days' notice to end a term longer than month-to-month); § 562.2 (double rental value) vs § 562A.34(4) (actual damages and fees for a willful holdover); § 562A.12(4) (an unclaimed deposit reverts to the landlord after one year) vs ch. 556 (unclaimed property lists security deposits). Recheck if any is amended or a court resolves it (IA log §10)",
        clauseIds: ["edu-end-of-term-ia", "holdover-ia", "edu-holdover-rate-ia", "security-deposit-return-ia"],
      },
      {
        id: "ia-2026-acts-code-2027",
        label:
          "Iowa acts effective after the Code 2026 compilation: 2026 Iowa Acts ch. 1002 and ch. 1200, § 40 (local civil rights ordinances), ch. 1182 (abandoned vehicles, July 1, 2026), ch. 1115, § 126 (§ 216.12(1)(e)). Check the rows against the Iowa Code 2027 compilation when it's published (IA log §1.2, §10)",
        clauseIds: ["edu-fair-housing-ia", "edu-towing-ia"],
      },
      {
        id: "ia-court-rules-admin-rules",
        label:
          "Iowa sources LegiScan can't see: the Iowa Court Rules (ch. 3 small claims forms, ch. 16 public access to eviction records), the State Fire Marshal's smoke and carbon monoxide alarm rules (read 2026-11-14: Iowa Admin. Code r. 481-280.15, 481-280.17), the Utilities Commission rules (Iowa Admin. Code ch. 199-19, 199-20) and every other administrative rule the 2026-11-13 topic-gaps rows cite, and the Constitution, which changes by ballot measure (IA log §1.1, §7; IA gaps log §1)",
        clauseIds: ["edu-eviction-process-ia", "edu-no-eviction-sealing-ia", "edu-alarm-duties-ia", "smoke-alarm-battery-ia", "animal-care-access-vi", "edu-appliances-excluded-ia", "edu-common-area-lighting-ia", "edu-confirmed-absences-habitability-ia", "edu-confirmed-absences-outside-title-ia", "edu-disability-accommodation-ia", "edu-disaster-duties-ia", "edu-dv-confidentiality-ia", "edu-dv-protection-order-citations-ia", "edu-dv-qualifying-documents-ia", "edu-electric-submetering-ia", "edu-energy-data-release-ia", "edu-entity-landlord-representation-ia", "edu-ev-charging-requirements-ia", "edu-eviction-service-party-ia", "edu-family-child-care-ia", "edu-farmland-hunting-rights-ia", "edu-fire-code-standard-ia", "edu-fire-sprinkler-duty-ia", "edu-forfeiture-redemption-ia", "edu-frozen-standard-incorporation-ia", "edu-heating-ia", "edu-hoa-ia", "edu-home-business-ia", "edu-lead-safe-certification-ia", "edu-limitation-of-actions-ia", "edu-minor-tenants-ia", "edu-no-alt-housing-duty-ia", "edu-no-asbestos-disclosure-ia", "edu-no-association-disclosure-ia", "edu-no-balcony-inspection-rule-ia", "edu-no-benefit-delay-defense-ia", "edu-no-chemical-warning-rule-ia", "edu-no-cold-weather-vacate-notice-ia", "edu-no-designated-repairer-ia", "edu-no-disaster-guest-rule-ia", "edu-no-drug-free-addendum-ia", "edu-no-drywall-disclosure-ia", "edu-no-dv-deposit-timing-ia", "edu-no-dv-lockchange-ia", "edu-no-employee-screening-rule-ia", "edu-no-ev-charging-end-of-tenancy-ia", "edu-no-ev-charging-shared-area-ia", "edu-no-eviction-hardship-stay-ia", "edu-no-guest-rights-statute-ia", "edu-no-key-control-policy-ia", "edu-no-lead-state-notices-ia", "edu-no-meter-conservation-charge-ia", "edu-no-military-zone-disclosure-ia", "edu-no-ordnance-demolition-meter-disclosure-ia", "edu-no-parking-rules-notice-ia", "edu-no-portable-cooling-rule-ia", "edu-no-portable-solar-right-ia", "edu-no-protected-class-inquiry-ban-ia", "edu-no-radiator-cover-rule-ia", "edu-no-recycling-notice-ia", "edu-no-senior-housing-work-card-ia", "edu-no-sfr-occupancy-disclosure-ia", "edu-no-shoreline-disclosure-ia", "edu-no-smart-access-rule-ia", "edu-no-sprinkler-disclosure-ia", "edu-no-stove-refrigerator-duty-ia", "edu-no-tenant-information-statute-ia", "edu-no-utility-disclosure-attachment-ia", "edu-no-veterans-incentive-ia", "edu-no-water-heater-temperature-rule-ia", "edu-no-window-guard-rule-ia", "edu-nonresident-owner-agent-ia", "edu-other-landlord-facilities-ia", "edu-periodic-services-entry-ia", "edu-pest-control-notice-ia", "edu-pool-safety-ia", "edu-portfolio-thresholds-ia", "edu-possession-bond-ia", "edu-private-well-testing-ia", "edu-property-tax-rent-disclosure-ia", "edu-rent-into-court-ia", "edu-rent-tax-ia", "edu-repair-notice-ia", "edu-required-disclosures-ia", "edu-sex-offender-disclosure-ia", "edu-student-housing-ia", "edu-tenant-employee-housing-ia", "edu-tenant-records-ia", "edu-tenant-right-to-organize-ia", "edu-usufructuary-lessor-ia", "edu-utility-allowance-cap-ia", "edu-utility-apportionment-ia", "edu-utility-deposit-return-ia", "edu-utility-disconnection-notice-authorization-ia", "edu-utility-interruption-submeter-ia", "edu-utility-landlord-account-ia", "edu-utility-shutoff-statute-ia", "edu-utility-transfer-ia", "energy-data-release-wy", "ev-charger-installation-ia", "furnishings-included-la", "heat-freeze-protection-ia", "pest-cooperation-pr", "portable-cooling-device-ia", "portable-solar-mo", "telecom-access-mn", "utility-allowance-ia", "utility-shutoff-notice-authorization-co", "utility-transfer-nj", "waterbed-mn"],
      },
      {
        id: "ia-cerclis-name",
        label:
          "Iowa Code § 562A.13(6) names EPA's 'comprehensive environmental response compensation and liability information system'; whether EPA still keeps a list under that name, and where a landlord checks it, wasn't verified (IA log §7)",
        clauseIds: ["superfund-disclosure-ia"],
      },
    ],
  },
  NM: {
    // NMSA 1978 sections are chapter-article-section, with letters on some
    // articles and decimals on some sections ("47-8-18", "47-8-34.1",
    // "47-8A-1", "57-12-27"). New Mexico bills amend "Section 47-8-18 NMSA
    // 1978", so the bare quoted number is specific enough and needs no
    // buildQuery. Citations are split on ";" and only the "NMSA 1978" parts
    // are read; a range ("§§ 47-8-1 to 47-8-52") is skipped, and court rules,
    // the Constitution and federal parts are left to the items below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^NMSA 1978/.test(part) || / to /.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}[A-Z]?-\d{1,2}[A-Z]?-\d{1,3}(?:\.\d{1,2})?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "nm-court-rules-forms",
        label:
          "New Mexico court rules and forms LegiScan can't see: the magistrate and metropolitan court rules for restitution (eviction) actions (Rules 2- and 3- NMRA) and the Supreme Court's civil forms (Form 4-901 NMRA and others), including any eviction-diversion or rental-assistance step (NM log §1.1). The 2026-11-14 gaps rows quote Rules 1-, 2- and 3- NMRA as read 2026-10-02 (nmonesource.com showed Claude Code a CAPTCHA on 2026-11-14); reread them in Taylor's browser and check Rule 2-107 and Rule 3-107 NMRA, Paragraph B(2), which cite the Mobile Home Park Act as Sections 48-10-1 to -23 (compiled at NMSA 1978, ch. 47, art. 10) (NM gaps log §4)",
        clauseIds: [
          "edu-eviction-process-nm", "edu-statutory-forms-nm", "edu-post-eviction-property-nm",
          "edu-jury-waiver-nm", "edu-rent-into-court-counterclaim-nm", "edu-notice-service-fee-nm",
          "edu-no-rights-guide-nm", "edu-no-tenant-rights-statement-nm",
          "edu-no-translation-duty-nm", "edu-landlord-remedies-termination-nm",
          "edu-no-eviction-hardship-stay-nm", "edu-eviction-service-party-nm",
          "edu-no-possession-bond-nm", "edu-redemption-nm", "edu-forfeiture-redemption-nm",
          "edu-no-benefit-delay-defense-nm", "edu-no-notice-to-vacate-terms-rule-nm",
          "edu-minor-tenant-filing-nm", "edu-no-good-cause-notice-nm",
          "edu-entity-landlord-court-representation-nm", "edu-confirmed-absences-outside-title-nm",
          "edu-tenant-bankruptcy-nm", "edu-no-lease-type-size-nm", "edu-animal-care-access-nm",
          "edu-no-pet-eviction-fact-sheet-nm", "edu-confirmed-absences-misc-nm",
        ],
      },
      {
        id: "nm-deposit-interest-rate",
        label:
          "NMSA 1978, § 47-8-18(A)(1) sets deposit interest by reference to the passbook rate the Federal Home Loan Bank Board allowed savings and loan associations; the Board was abolished in 1989 and no successor rate is named. Recheck if the section is amended or a court sets the rate (NM log §7)",
        clauseIds: ["edu-deposit-interest-nm"],
      },
      {
        id: "nm-stale-cross-references",
        label:
          "Stale cross-references in relied-on New Mexico sections (rule 77): § 47-8-36(A)(4) cites repealed § 47-8-32; § 47-8-36(C)(2) points to § 47-8-48(B), now the screening-fee penalty; § 47-8-35, § 47-8-34(A), § 47-8-27.2(C) and the § 47-8-18(B) and § 57-12-27(A)(3)(a) compiler brackets. Check whether a later act or compilation fixes them (NM log §10). Added 2026-11-14 (NM gaps log §4): § 47-8-27.2(C) refers to an abatement limitation of one month's rent that the section does not contain; § 47-8-33(J) refers to a 'temporary domestic violence restraining order', while the Family Violence Protection Act issues orders of protection",
        clauseIds: [
          "edu-screening-fee-nm", "edu-rent-increase-notice-nm", "edu-rent-into-court-counterclaim-nm",
          "edu-no-dv-lockchange-rule-nm", "edu-dv-qualifying-documents-nm", "edu-dv-law-citations-nm",
        ],
      },
      {
        id: "nm-admin-rules",
        label:
          "New Mexico rules and codes not held (NM gaps log §1, §5): the model codes the state adopts by reference (fire, residential, building, existing-building and energy codes, which set alarm and sprinkler requirements), 14.5.3 NMAC (certificates of occupancy), 16.61 NMAC (Real Estate Commission), 17.10.650 NMAC (gas disconnection), 17.13.960 NMAC (sewer), the water utility rule attachment to 17.12.760.10 NMAC, 17.9.568 NMAC, the elevator and Clean Indoor Air Act rules, the Financial Institutions Division collection-agency rules, the water recreation facility rules and the gross receipts real-property deduction part. Read them when reachable and recheck the rows; read 2026-11-14 and current: the PRC residential, electric and water rules, the fire marshal's damper and fire code rules, the towing rule (18.3.12 NMAC) and the pesticide rules (21.17.50 and 21.17.51 NMAC)",
        clauseIds: [
          "edu-no-alarm-statute-nm", "edu-utility-billing-nm", "edu-towing-nm", "edu-pest-control-notice-nm",
          "edu-rent-into-court-counterclaim-nm", "edu-smoke-drift-waiver-nm",
          "edu-no-fee-in-lieu-of-deposit-rule-nm", "edu-alarm-tampering-fee-nm",
          "edu-collection-fee-nm", "edu-subsidy-late-fee-nm", "edu-optional-lease-terms-nm",
          "edu-code-editions-nm", "edu-no-seasonal-tenancy-rule-nm",
          "edu-no-dv-confidentiality-rule-nm", "edu-disability-accommodation-nm",
          "edu-tenant-records-nm", "edu-no-employee-screening-rule-nm",
          "edu-no-senior-housing-work-card-nm", "edu-no-landlord-registration-rule-nm",
          "edu-no-rights-guide-nm", "edu-no-tenant-rights-statement-nm", "edu-no-adu-statute-nm",
          "edu-no-health-district-rental-rules-nm", "edu-no-lead-safe-certification-nm",
          "edu-no-lead-state-notices-nm", "edu-substandard-property-receivership-nm",
          "edu-condemnation-disclosure-nm", "edu-no-condemned-rent-bar-nm",
          "edu-no-code-variance-notice-nm", "edu-no-recycling-notice-nm",
          "edu-no-subsidized-inspection-refusal-rule-nm", "edu-certificate-of-occupancy-nm",
          "edu-no-drywall-disclosure-nm", "edu-no-ordnance-demolition-meter-disclosure-nm",
          "edu-no-chemical-warning-rule-nm", "edu-no-shoreline-disclosure-nm",
          "edu-no-military-zone-disclosure-nm", "edu-no-property-tax-rent-statement-nm",
          "edu-no-foreclosure-disclosure-nm", "edu-no-sfr-occupancy-disclosure-nm",
          "edu-no-association-disclosure-nm", "edu-required-disclosures-nm",
          "edu-no-contamination-disclosure-nm", "edu-no-asbestos-rule-nm",
          "edu-no-well-testing-rule-nm", "edu-no-adverse-proceeding-notice-nm", "edu-hoa-nm",
          "edu-family-child-care-nm", "edu-home-business-nm", "edu-student-housing-nm",
          "edu-tenant-employee-housing-nm", "edu-farmland-hunting-rights-nm",
          "edu-no-special-district-statement-nm", "edu-usufructuary-lessor-nm",
          "edu-electric-submetering-nm", "edu-utility-apportionment-nm", "edu-utility-shutoff-nm",
          "edu-utility-disconnection-notice-authorization-nm", "edu-utility-landlord-account-nm",
          "edu-no-meter-conservation-charge-nm", "edu-no-energy-data-release-nm",
          "edu-fire-code-standard-nm", "edu-fire-sprinkler-duty-nm",
          "edu-no-sprinkler-disclosure-nm", "edu-heating-nm", "edu-water-heater-temperature-nm",
          "edu-no-window-guard-rule-nm", "edu-common-area-lighting-nm",
          "edu-no-steam-radiator-cover-rule-nm", "edu-no-balcony-inspection-rule-nm",
          "edu-pool-safety-nm", "edu-eviction-service-party-nm",
          "edu-no-cold-weather-vacate-notice-nm", "edu-tenant-bankruptcy-nm",
          "edu-disaster-duties-nm", "edu-no-disaster-guest-rule-nm",
          "edu-no-landlord-insurance-mandate-nm", "edu-other-landlord-facilities-nm",
          "edu-no-renters-insurance-rules-nm", "edu-no-tenant-insurance-claims-rule-nm",
          "edu-no-portable-solar-right-nm", "edu-no-portable-cooling-rule-nm",
          "edu-ev-charging-requirements-nm", "edu-no-ev-charging-shared-area-nm",
          "edu-no-ev-charging-end-of-tenancy-nm", "edu-no-waterbed-rule-nm",
          "edu-confirmed-absences-misc-nm",
        ],
      },
    ],
  },
  MT: {
    // Montana Code Annotated sections are title-chapter-section ("70-24-303",
    // "70-25-202", "16-12-108"). Montana bills amend "Section 70-24-303, MCA",
    // so the bare quoted number is specific enough and needs no buildQuery.
    // Citations are split on ";" and only the "Mont. Code Ann." parts are
    // read; court rules, the Constitution and federal parts are left to the
    // items below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Mont\. Code Ann\./.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}[A-Z]?-\d{1,3}[A-Z]?-\d{3,4})\b/g)) out.push(m[1]);
      }
      return out;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "mt-70-24-303-changeover",
        label:
          "Mont. Code Ann. § 70-24-303's temporary version ends January 1, 2031; the version effective January 2, 2031 drops the 'Subject to 27-1-1603' lead-in. Re-read the landlord-duty and chore rows then (MT log §7, §10)",
        clauseIds: ["maintenance-allocation-mt"],
      },
      {
        id: "mt-court-rules-portal",
        label:
          "Montana sources LegiScan can't see: the Justice and City Court Rules of Civil Procedure (possession actions, Rule 2(a) entity appearance, Rule 15 jury), the Montana Rules of Civil Procedure (Rule 4 service) and the Rules for Access to the Trial Court Public Record Portal (Section 4.30, two undated versions), behind the eviction, record and court rows (MT log §7; MT gaps log §4.1 item 12). The ch. 656 deposit item closed 2026-11-15: 'for actual damages' is struck, and security-deposit-return-mt now follows the code",
        clauseIds: [
          "edu-eviction-process-mt", "edu-eviction-record-sealing-mt",
          "edu-confession-of-judgment-mt", "edu-entity-landlord-court-representation-mt",
          "edu-no-eviction-hardship-stay-mt", "edu-eviction-service-party-mt",
          "edu-no-forfeiture-relief-mt", "edu-jury-waiver-mt", "edu-minor-tenants-mt",
          "edu-nonresident-owner-agent-mt", "edu-no-possession-bond-mt",
          "edu-no-benefit-delay-defense-mt", "edu-no-tenant-bankruptcy-rule-mt",
        ],
      },
      {
        id: "mt-admin-rules",
        label:
          "Administrative Rules of Montana that rows quote (LegiScan doesn't track rules): the smoke and carbon monoxide rules (Admin. R. Mont. 23.12.406, 24.320.301), the building code subchapter (24.301.1), the Board of Realty Regulation rules (24.210.3, .4, .6), the Public Service Commission service, disconnection and metering rules (38.5.11, 38.5.14, 38.5.16, 38.5.25) and the DEQ, fire marshal and other subchapters the MT gaps log §1 lists. Recheck them on rules.mt.gov (Montana Administrative Register) and re-read the model codes they adopt by reference (IBC, IRC, IFC, IEBC, NFPA), which no row has read",
        clauseIds: [
          "edu-smoke-co-detectors-mt", "edu-no-utility-billing-rule-mt", "edu-no-deposit-holding-rule-mt",
          "appliances-excluded-mt", "common-area-lighting-mt", "edu-accessory-dwelling-unit-mt",
          "edu-confirmed-absences-habitability-mt", "edu-confirmed-absences-outside-title-mt",
          "edu-electric-submetering-disclosure-mt", "edu-energy-data-release-mt",
          "edu-ev-charging-requirements-mt", "edu-family-child-care-mt", "edu-fire-code-standard-mt",
          "edu-fire-sprinkler-duty-mt", "edu-frozen-standard-incorporation-mt",
          "edu-habitability-materiality-mt", "edu-habitability-modifiable-mt",
          "edu-hazardous-contamination-disclosure-mt", "edu-landlord-breach-remedy-mt",
          "edu-law-enforcement-cooperation-mt", "edu-lease-type-size-mt", "edu-liquidated-damages-mt",
          "edu-no-alarm-tampering-fee-mt", "edu-no-balcony-inspection-rule-mt",
          "edu-no-benefit-delay-defense-mt", "edu-no-certificate-of-occupancy-disclosure-mt",
          "edu-no-cold-weather-eviction-rule-mt", "edu-no-common-area-lighting-rule-mt",
          "edu-no-condemnation-disclosure-mt", "edu-no-drywall-disclosure-mt",
          "edu-no-emergency-contact-rule-mt", "edu-no-eviction-penalty-rule-mt",
          "edu-no-fee-in-lieu-of-deposit-mt", "edu-no-good-cause-notice-mt",
          "edu-no-health-district-rental-rules-mt", "edu-no-lead-safe-certification-mt",
          "edu-no-lead-state-notices-mt", "edu-no-meter-conservation-charge-mt",
          "edu-no-ordnance-demolition-meter-disclosure-mt", "edu-no-rent-reporting-rule-mt",
          "edu-no-repair-escrow-exemption-mt", "edu-no-seasonal-tenancy-rule-mt",
          "edu-no-security-deposit-standards-mt", "edu-no-senior-housing-work-card-mt",
          "edu-no-sfr-occupancy-disclosure-mt", "edu-no-single-family-zone-lease-limit-mt",
          "edu-no-smoke-drift-waiver-mt", "edu-no-subsidy-late-fee-rule-mt",
          "edu-no-utility-allowance-cap-mt", "edu-no-utility-transfer-rule-mt",
          "edu-no-water-heater-temperature-rule-mt", "edu-no-window-guard-rule-mt",
          "edu-other-landlord-facilities-mt", "edu-parking-rules-notice-mt", "edu-pool-safety-mt",
          "edu-portfolio-thresholds-mt", "edu-repair-notice-mt", "edu-required-disclosures-mt",
          "edu-sex-offender-disclosure-mt", "edu-statutory-caps-mt", "edu-student-housing-mt",
          "edu-subsidy-habitability-proration-mt", "edu-tenant-records-mt",
          "edu-utility-apportionment-mt", "edu-utility-deposit-return-mt",
          "edu-utility-disconnection-notice-authorization-mt", "edu-utility-interruption-submeter-mt",
          "edu-utility-landlord-account-mt", "edu-utility-shutoff-statute-mt",
          "utility-allowance-cap-mt", "utility-apportionment-mt", "utility-shutoff-notice-authorization-co",
          "utility-transfer-mt",
        ],
      },
    ],
  },
  NY: {
    // New York numbers sections separately in each consolidated law, so a
    // bare "711" or "238-a" is ambiguous. Keys carry the law ("Real Prop.
    // Law|238-a"), and the query pairs the section with the law's name the
    // way New York bills write it ("Section 238-a of the real property
    // law"): '"238-a" AND "real property law"'. Citations are split on ";"
    // and only "N.Y. <law> § <section>" parts are read; court rules
    // (NYCRR), the Constitution and federal parts are left to the items
    // below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^N\.Y\. (.+?) § (\d+(?:-[0-9a-z]+)*(?:\.\d+)?)/);
        if (!m || !NY_LAW_NAMES[m[1]]) continue;
        out.push(`${m[1]}|${m[2]}`);
      }
      return out;
    },
    buildQuery(key) {
      const [law, sec] = key.split("|");
      return `"${sec}" AND "${NY_LAW_NAMES[law]}"`;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "ny-good-cause-sunset",
        label:
          "New York's Good Cause Eviction Law (N.Y. Real Prop. Law art. 6-A) and the N.Y. Real Prop. Law § 231-c notice are repealed June 15, 2034; § 226-c(1)(a) reverts to its pre-2024 version and the Good Cause sentence in N.Y. Real Prop. Acts. Law § 711(2) lapses. Also check DHCR's list of opt-in localities (NY log §10.2, §7)",
        clauseIds: ["good-cause-notice-ny"],
      },
      {
        id: "ny-new-untested",
        label:
          "New and untested New York laws: N.Y. Exec. Law § 296(5-a) (disparate impact, from December 19, 2025), the FAIR Business Practices Act (N.Y. Gen. Bus. Law § 349, from February 17, 2026), and N.Y. Gen. Bus. Law § 340-b (coordinating rent-pricing software). Recheck for amendments and first cases (NY log §10.2, §10.3)",
        clauseIds: ["edu-fair-housing-ny"],
      },
      {
        id: "ny-rules-local",
        label:
          "New York sources LegiScan can't see: the Uniform Rules (22 NYCRR) for summary proceedings, DHCR and other administrative rules (9, 16, 19 NYCRR), the Constitution, and New York City's Administrative Code and Health Code (flagged under rule 3) (NY log §7)",
        clauseIds: ["edu-scope-ny"],
      },
      {
        id: "ny-nycrr-gaps-rows",
        label:
          "NYCRR text first relied on in the 2026-11-16 gaps sync, read from Cornell LII's republication: 9 NYCRR Part 466 (the accommodation notice in 466.15(d)-(e), whose model text `accommodation-notice-ny` prints verbatim), 16 NYCRR Part 96 (electric submetering; LII had not yet published the 2025 amendment of 96.5, so read it in the State Register) and 19 NYCRR Parts 1219-1228 (Uniform Code; the incorporated 2020 model codes were not read). Check the State Register for any change and re-read the notice text against the Division of Human Rights' current model (NY gaps log §6)",
        clauseIds: ["accommodation-notice-ny", "edu-accommodation-notice-ny", "edu-electric-submetering-ny", "edu-smoke-co-detectors-ny", "edu-fire-code-standard-ny"],
      },
      {
        id: "ny-lead-registry-sunset",
        label:
          "N.Y. Pub. Health Law § 1377 (lead rental registry and lead-safe certification outside New York City) is repealed November 3, 2028 unless extended. Check for an extender bill and the Health Department's list of communities of concern (NY gaps log §6, E.2)",
        clauseIds: ["edu-lead-safe-certification-ny", "edu-lead-ny", "edu-local-registration-ny"],
      },
    ],
  },
  WI: {
    // Wisconsin Statutes sections are chapter + "." + section ("704.28",
    // "799.40", "106.50"), so a bare number looks like a decimal. Wisconsin
    // bills cite them as "704.28 (4) (a) of the statutes is amended", so the
    // query pairs the number with "statutes". Citations are split on ";" and
    // only the "Wis. Stat." parts are read: the Administrative Code
    // (ATCP ch. 134 and others), the Constitution, supreme court rules and
    // federal parts change outside the legislature, so they are manual items
    // below. Subsection parentheses become spaces, so "704.07(3)(a)" stays
    // 704.07.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^Wis\. Stat\./.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,3}\.\d{2,4})\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery: (section) => `"${section}" AND "statutes"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "wi-atcp-134-register",
        label:
          "Wis. Admin. Code ch. ATCP 134 (residential rental practices) changes by DATCP rule, not by bill, so LegiScan can't see it. Check the Wisconsin Administrative Register for any ATCP 134 (or ATCP 125, PSC 113, REEB 18 or REEB 25) rule since Register September 2026, No. 849 (WI log §1.2)",
        clauseIds: ["landlord-disclosure-wi", "nrp-deposit-withholding-wi", "nrp-entry-wi", "edu-landlord-entry-wi", "promised-repairs-wi"],
      },
      {
        id: "wi-koble-704-44-10",
        label:
          "Koble Investments v. Marquardt, 2026 WI 19, left open whether a lease barring unlawful use without the Wis. Stat. § 704.14 notice is void under § 704.44(10) (¶ 25). Check for a later appellate decision, and whether the statute annotations now reflect 2026 WI 19 (WI log §1.4, §10)",
        clauseIds: ["dv-protections-notice-wi", "edu-consumer-protection-wi", "edu-prohibited-terms-wi"],
      },
      {
        id: "wi-2027-effective-dates",
        label:
          "Delayed effective dates: 2025 Wis. Act 105 raises small-claims amounts (Wis. Stat. § 799.01(1)) from January 1, 2027; § 342.40(3)(c) changes January 4, 2027 (Act 196); § 814.61(1)(a) November 1, 2026 (Act 179). Re-read the eviction rows once each takes effect (WI log §1.2, §10)",
        clauseIds: ["edu-eviction-process-wi"],
      },
      {
        id: "wi-scr-72-eviction-records",
        label:
          "Eviction-record retention on the court access site rests on SCR ch. 72 and the 2024 WI 24 orders (Rule Petition 22-03), which LegiScan can't see. Check wicourts.gov for later rule orders (WI log §1.1, §7)",
        clauseIds: ["edu-eviction-records-wi"],
      },
      {
        id: "wi-admin-code-gaps-rows",
        label:
          "Administrative Code rules first relied on in the 2026-11-16 gaps sync change by agency rule, not by bill: NR § 727.05, NR § 544.06, DHS § 163.42, ATCP ch. 29 and ch. 125, PSC ch. 113 (heat-advisory disconnection rules). Check the Wisconsin Administrative Register for changes since Register October 2026. The corpus held no Department of Financial Institutions chapters, so the collection-agency rules behind `edu-collection-fee-wi` were not read; read them on docs.legis.wisconsin.gov (WI gaps log §1)",
        clauseIds: ["edu-required-disclosures-wi", "edu-utility-shutoff-statute-wi", "edu-collection-fee-wi"],
      },
    ],
  },
  WA: {
    // Revised Code of Washington sections are title.chapter.section
    // ("59.18.280", "59.12.030", "49.60.222"). Washington bills amend "RCW
    // 59.18.280 and 2023 c 123 s 4 are each amended", so the query pairs the
    // number with "RCW". Citations are split on ";" and only the "RCW" parts
    // are read; the Administrative Code, court rules and federal parts change
    // outside the legislature, so they are manual items below. Subsection
    // parentheses become spaces, so "59.18.280(1)(a)" stays 59.18.280.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^RCW /.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}A?\.\d{2,3}A?\.\d{3,4})\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery: (section) => `"${section}" AND "RCW"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      // added 2026-11-19 (WA gaps sync): the FCRA disposal rule and the voucher family and HQS rules the new rows quote
      { title: "16", section: "682.3", clauseIds: ["edu-tenant-confidential-information-wa", "edu-fcra-disposal-rule"] }, // federal disposal row added 2026-11-20
      { title: "24", section: "982.404", clauseIds: ["edu-no-subsidized-inspection-refusal-rule-wa", "edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.551", clauseIds: ["edu-no-subsidized-inspection-refusal-rule-wa"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "wa-2027-01-01",
        label:
          "January 1, 2027: the smart access sections (RCW 59.18.750-59.18.760) and the dated RCW 59.18.030 version take effect, and the flood disclosure reaches leases entered into after December 31, 2026. Re-read the smart access, definitions and flood rows (WA log §1.2, §10)",
        clauseIds: ["edu-smart-access-wa", "landlords-access-wa"],
      },
      {
        id: "wa-2028-01-01",
        label:
          "January 1, 2028: the dated versions of RCW 59.18.200 and 59.18.650 take effect, and chapters 64.34 and 64.38 RCW give way to chapter 64.90 RCW for older communities (including the association display rules). Re-read the just-cause and termination rows (WA log §1.2, §10)",
        clauseIds: ["edu-for-cause-eviction-wa", "lease-end-continuation-wa", "fixed-term-end-without-cause-wa"],
      },
      {
        id: "wa-rent-limit-expiry",
        label:
          "July 1, 2040: RCW 59.18.700-59.18.720 (the statewide rent-increase limit) expire under RCW 59.18.700(8); each year the Department of Commerce publishes the next year's maximum percentage. Check the published figure each June and the expiry date (WA log §10)",
        clauseIds: ["edu-rent-increase-limit-wa", "edu-rent-increase-notice-wa"],
      },
      {
        id: "wa-wac-and-court-rules",
        label:
          "Sources LegiScan can't see: the Department of Health's mold information and chapter 246-260 WAC (pool rules), the building code council's carbon monoxide rules (WAC 51), SPR 98.24W and the county superior court local rules behind the eviction rows (WA log §1.1, §7, §10)",
        clauseIds: ["mold-disclosure-wa", "edu-eviction-process-wa"],
      },
      {
        id: "wa-wac-gaps-rows",
        label:
          "WAC chapters first relied on in the 2026-11-19 gaps sync change by agency rule, not by bill: the energy codes (WAC 51-11C, 51-11R), building, mechanical and plumbing codes (51-50, 51-52, 51-56), the Commerce rules (365-196, 365-230 and others), drinking water (246-290, 246-291), the fire marshal (212-17, 212-80) and the utilities commission (480-70, 480-93, 480-108 to 480-120). Check the Washington State Register for changes since issue 26-23. Not yet read at all (next corpus): chapter 194-50 WAC (Clean Buildings), the model codes WAC Title 51 adopts by reference, chapter 16-228 WAC (pesticides), the Title 16 EV-fuel electricity rules and chapter 110-300 WAC (family child care) (WA gaps log §1, §4.4)",
        clauseIds: ["edu-energy-data-release-wa", "edu-fire-code-standard-wa", "edu-pest-control-notice-wa", "edu-ev-charging-requirements-wa", "edu-family-child-care-wa", "edu-common-area-lighting-wa"],
      },
      {
        id: "wa-2028-income-tax",
        label:
          "January 1, 2028: Laws of 2026, ch. 238 (9.9 percent tax on Washington taxable income above a $1,000,000 standard deduction; a nonresident's Washington-source income includes rents from Washington real property) takes effect. Check for amendments, a referendum or a court challenge before then, and re-read the nonresident-owner row (WA gaps log §2)",
        clauseIds: ["edu-nonresident-owner-agent-wa"],
      },
    ],
  },
  OR: {
    // Oregon Revised Statutes sections are chapter.section ("90.300",
    // "105.105", "659A.421"), so a bare number looks like a decimal. Oregon
    // bills say "ORS 90.300 is amended to read", so the query pairs the number
    // with "ORS". Citations are split on ";" and only the "ORS" parts are
    // read; the administrative rules (OAR), uncompiled session-law sections
    // and federal parts are manual items below. Subsection parentheses become
    // spaces, so "90.300(7)(a)" stays 90.300.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^ORS \d/.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,3}[A-Z]?\.\d{3,4})\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery: (section) => `"${section}" AND "ORS"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      // added 2026-11-20 (OR gaps sync): the HQS abatement rule and the disability-modification restoration rule the rows now quote
      { title: "24", section: "982.404", clauseIds: ["edu-no-subsidy-habitability-proration-or", "edu-voucher-repairs-and-rent"] },
      { title: "24", section: "100.203", clauseIds: ["no-alterations-or"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "or-gaps-uncompiled-2026",
        label:
          "2026 acts the gaps rows cite by session-law section, which bill search can't find by ORS number until the 2027 ORS edition compiles them: Or. Laws 2026, ch. 61, § 2 (tenant confidential information), ch. 108, §§ 20-21 (natural disaster; effective June 5, 2026) and ch. 64 (HB 4128, institutional investors' purchases of single-family homes; effective January 1, 2027). Update the citations when they get ORS numbers, and check ch. 64 on January 1, 2027. Also: Or. Laws 2025, ch. 476, § 8 conflicts with the compiled ORS 93.277(2)(a); check how the 2027 edition resolves it (OR gaps log §4.2, §5.2)",
        clauseIds: ["edu-tenant-confidential-information-or", "edu-emergency-contact-or", "edu-natural-disaster-or", "early-termination-or", "edu-portfolio-thresholds-or", "edu-no-single-family-zone-lease-limit-or"],
      },
      {
        id: "or-gaps-rules-and-federal",
        label:
          "Sources LegiScan can't see that the 2026-11-20 gaps sync first relied on: the Public Utility Commission's shutoff-notice designation rules (OAR 860-021-0017, 860-036-1120, 860-037-0020), the Real Estate Agency's cash-receipt rule (OAR 863-025-0060), the lead-investigation entry rule (OAR 333-095-0020), the EV-capacity rules (OAR 918-460-0200, 660-012-0410) and the eviction court rules (UTCR 18.020 to 18.040, UTCR 7.050; amended by Chief Justice Order). Check the Oregon Bulletin and the UTCR page. Federal reads still queued (no row rests on them): 49 C.F.R. § 191.3, 40 C.F.R. §§ 745.82-745.84, 29 C.F.R. § 1926.1101(k), 25 U.S.C. § 415, 15 U.S.C. § 1681b (OR gaps log §5.4)",
        clauseIds: ["edu-utility-disconnection-notice-authorization-or", "edu-rent-receipts-or", "edu-no-health-district-rental-rules-or", "edu-ev-charging-requirements-or", "edu-eviction-process-or", "edu-tenant-bankruptcy-or", "edu-no-lead-safe-certification-or", "edu-electric-submetering-disclosure-or", "edu-asbestos-hazards-or"],
      },
      {
        id: "or-2026-12-18-oar-333-062",
        label:
          "December 18, 2026: the temporary amendment to OAR 333-062-1000 ends. Check what replaces it and re-read the rows that cite it (OR log §10)",
        clauseIds: ["edu-pool-rules-or"],
      },
      {
        id: "or-2027-01-01",
        label:
          "January 1, 2027: ORS 90.321 (drinking-water testing in a ground water quality management area) becomes operative, and Or. Laws 2026, ch. 60 (smoking definition and the ORS 90.262(2) exception) and ch. 118, § 6 (ORS 475C.792) take effect. Re-read the well-testing, smoking and cannabis rows (OR log §10)",
        clauseIds: ["edu-private-well-testing-or", "smoking-policy-or", "cannabis-cultivation-or"],
      },
      {
        id: "or-2027-09-28-ch-598",
        label:
          "September 28, 2027: Or. Laws 2025, ch. 598 (rescheduling an eviction trial for a Medicaid new parent) is repealed, which also changes the ORS 105.136 form. Re-read the eviction-process row (OR log §10)",
        clauseIds: ["edu-eviction-process-or"],
      },
      {
        id: "or-2028-dated-versions",
        label:
          "January 1-2, 2028: the dated versions of ORS 90.303 (applicant screening) and ORS 105.163 take effect, and Or. Laws 2026, ch. 79, §§ 2-3 (inclusionary zoning) is restated. Re-read the screening and eviction rows (OR log §10)",
        clauseIds: ["edu-tenant-screening-or", "edu-eviction-process-or"],
      },
      {
        id: "or-uncompiled-2026-ch-23",
        label:
          "Or. Laws 2026, ch. 23, § 3 (payments by check or other commercially reasonable methods; tenant portals) isn't yet compiled into ORS, so bill search can't find it by section. Once the 2027 ORS edition gives it a number, update the citations and add it to the watch (OR log §10)",
        clauseIds: ["late-fee-limit-or", "nsf-fee-limit-or", "edu-tenant-portal-or"],
      },
    ],
  },
  KY: {
    // Kentucky Revised Statutes sections are chapter.section ("383.580",
    // "411.195") or, in a few chapters, chapter.article-section
    // ("224.1-410"). Kentucky bills say "KRS 383.580 is amended to read", so
    // the query pairs the number with "KRS". Citations are split on ";" and
    // only the "KRS" parts are read; administrative regulations (KAR), local
    // URLTA adoptions and federal parts are manual items below. Subsection
    // parentheses become spaces, so "383.580(2)" stays 383.580.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^KRS \d/.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,3}[A-Z]?\.\d{1,3}-\d{3}|\d{1,3}[A-Z]?\.\d{3,4})\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery: (section) => `"${section}" AND "KRS"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [
      { section: "4852d", clauseIds: ["lead-based-paint"] },
      { section: "3955", clauseIds: ["early-termination-ky", "edu-servicemember-rights-ky"] }, // the SCRA no-fee rule early-termination-ky relies on (added 2026-11-20, KY gaps sync)
    ],
    manualRecheckItems: [
      {
        id: "ky-urlta-adoptions",
        label:
          "Which cities and counties have adopted the Uniform Residential Landlord and Tenant Act under KRS 383.500 changes by local ordinance, which LegiScan can't see, and no primary statewide list exists. Check for new adoptions or repeals (KY log §1.1, §7)",
        clauseIds: ["edu-urlta-scope-ky", "edu-local-preemption-ky"],
      },
      {
        id: "ky-kar-and-escheat",
        label:
          "One open question LegiScan can't settle: whether KRS 383.580(7)'s 60-day rule or the unclaimed property law (KRS 393.080, chapter 393A) governs an unclaimed deposit refund (KY log §6.3, §10). The regulations this item once listed as unread were read at the 2026-11-20 gaps sync; they are watched under ky-gaps-kar",
        clauseIds: ["edu-deposit-escheat-ky"],
      },
      {
        id: "ky-gaps-kar",
        label:
          "Administrative regulations LegiScan can't see that the rows rely on since the 2026-11-20 gaps sync, read in the version current on 2026-11-19: the Real Estate Commission's conduct rule (201 KAR 11:121), the Human Rights Commission's notice and record rules (104 KAR 1:010, 1:060), the water submetering rule (401 KAR 8:020), the Public Service Commission's service and metering rules (807 KAR 5:006, 5:046), the Standards of Safety and building code (815 KAR 10:060, 815 KAR 7:120, 7:125), the methamphetamine, lead and boarding-home rules (902 KAR 47:200, 902 KAR 4:090, 902 KAR 20:350) and the other KAR the KY gaps log cites. Check the Administrative Register (apps.legislature.ky.gov/law/kar) for amendments, and re-read the rows that cite an amended one (KY gaps log §1, §6)",
        clauseIds: ["edu-rent-receipts-ky", "edu-fair-housing-ky", "edu-tenant-records-ky", "edu-utility-submetering-ky", "edu-utility-shutoff-ky", "edu-alarm-duties-ky", "meth-contamination-disclosure-ky", "edu-lead-hazard-release-ky", "edu-security-deposit-standards-ky"],
      },
    ],
  },
  WV: {
    // West Virginia Code sections are chapter-article-section ("37-6A-2",
    // "16B-18-5", "61-3-39e"). Bills amend "§37-6A-2 of the Code of West
    // Virginia, 1931, as amended", so the query pairs the number with "Code
    // of West Virginia". Citations are split on ";" and only the "W. Va.
    // Code" parts are read ("W. Va. Code R." agency-rule parts are skipped:
    // their numbers look like Code sections); legislative rules, court rules
    // and federal parts are manual items and eCFR checks below. Subsection
    // parentheses become spaces, so "37-6A-2(b)(1)" stays 37-6A-2.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        if (!/^W\. Va\. Code/.test(part) || /^W\. Va\. Code R\./.test(part)) continue;
        const body = part.replace(/\([^)]*\)/g, " ");
        for (const m of body.matchAll(/\b(\d{1,2}[A-Z]?-\d{1,2}[A-Z]?-\d{1,3}[a-z]?)\b/g)) out.push(m[1]);
      }
      return out;
    },
    buildQuery: (section) => `"${section}" AND "Code of West Virginia"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint", "edu-lead-abatement-wv", "edu-no-lead-state-notices-wv"] },
      { title: "40", section: "745.107", clauseIds: ["edu-lead-abatement-wv", "edu-no-lead-safe-certificate-wv", "edu-no-lead-state-notices-wv"] }, // added 2026-11-20 (WV gaps sync)
      { title: "40", section: "141.201", clauseIds: ["edu-no-well-testing-rule-wv"] },
      { title: "49", section: "191.3", clauseIds: ["edu-electric-resale-wv"] },
      { title: "24", section: "5.2005", clauseIds: ["edu-no-dv-deposit-timing-wv"] },
      { title: "24", section: "966.4", clauseIds: ["edu-no-dv-deposit-timing-wv", "edu-no-subsidy-late-fee-rule-wv"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-inspections-wv", "edu-no-subsidy-proration-rule-wv", "edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.405", clauseIds: ["edu-voucher-inspections-wv", "subsidy-inspection-access-wv", "edu-no-subsidy-proration-rule-wv"] },
      { title: "24", section: "982.451", clauseIds: ["edu-no-subsidy-proration-rule-wv", "edu-no-subsidy-late-fee-rule-wv", "edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-no-subsidy-proration-rule-wv", "edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.551", clauseIds: ["edu-voucher-inspections-wv", "subsidy-inspection-access-wv"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum", "subsidy-inspection-access-wv", "edu-no-good-cause-notice-wv", "owner-occupancy-termination-wv", "edu-no-benefit-delay-defense-wv"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [
      { section: "4852d", clauseIds: ["lead-based-paint"] },
      { section: "3955", clauseIds: ["early-termination-wv", "edu-servicemember-rights-wv"] }, // SCRA (added 2026-11-20, WV gaps sync)
      { section: "9058", clauseIds: ["default-by-tenant-wv", "edu-eviction-grounds-wv", "edu-termination-notice-wv"] }, // CARES Act notice to vacate
    ],
    manualRecheckItems: [
      {
        id: "wv-legislative-rules",
        label:
          "Legislative rules LegiScan can't see that the rows rely on since the 2026-11-20 gaps sync, read in the filing in force on 2026-11-19: the drug-laboratory remediation and disclosure rule (W. Va. Code R. § 64-92), the State Fire Code and Building Code (§§ 87-1, 87-4), the lead abatement, recreational water, health-department and sanitation rules (§§ 64-45, 64-16, 64-73, 64-18), the Public Service Commission's electric, gas, water, sewer and towing rules (§§ 150-3, 150-4, 150-5, 150-7, 150-9) and the Human Rights Commission's rules (§§ 71-1, 71-9). Check the Secretary of State's Code of State Rules (apps.sos.wv.gov/adlaw/csr) for new filings, and re-read the rows that cite an amended rule (WV gaps log §1, §6). Still not read: Real Estate Commission trust-account rules and the NFPA and ICC model codes",
        clauseIds: ["edu-meth-lab-wv", "meth-lab-disclosure-wv", "smoke-detectors-wv", "edu-applicable-codes-wv", "edu-lead-abatement-wv", "edu-pool-safety-wv", "edu-utility-shutoff-wv", "utility-billing-wv", "edu-towing-wv"],
      },
      {
        id: "wv-2027-08-01",
        label:
          "August 1, 2027: the drug-laboratory rule (W. Va. Code R. § 64-92-1.5) and the State Building Code (§ 87-4-1.5) terminate unless renewed. If § 64-92 lapses, `meth-lab-disclosure-wv` loses its basis (W. Va. Code § 60A-11-5 still keeps the property unoccupied); re-read both rules' successors and the rows that cite them. Later dates: the Human Rights Commission rules end August 1, 2030; the Fire Code and lead abatement rules August 1, 2031 (WV gaps log §6)",
        clauseIds: ["meth-lab-disclosure-wv", "edu-meth-lab-wv", "environmental-event-termination-wv", "edu-applicable-codes-wv"],
      },
      {
        id: "wv-court-rules-conflicts",
        label:
          "Court rules LegiScan can't see, where they conflict with the statute: the jury election (Magistrate Court Civil Rule 6A's 5 days vs W. Va. Code § 50-5-8's 20), the appeal bond (Rule 18(b) vs § 50-5-12(a)) and possession during appeal (Rule 18A vs § 55-3A-3(g)). Check for rule amendments (WV log §10)",
        clauseIds: ["edu-eviction-process-wv", "edu-eviction-hardship-stay-wv"],
      },
    ],
  },
  MD: {
    // Maryland numbers sections separately in each article, so a bare
    // "8-203" is ambiguous. Keys carry the article ("Real Prop.|8-203"), and
    // the query pairs the section with the article's name the way Maryland
    // bills write it ("Article - Real Property Section 8-203"): '"8-203" AND
    // "Real Property"'. Bills print the section with an en dash ("8–203");
    // LegiScan's search splits on punctuation, so the hyphenated phrase
    // should match, and the first run's totals are checked (backlog).
    // Citations are split on ";" and only "Md. Code Ann., <article> §
    // <section>" parts are read; COMAR, court rules, chapter laws and federal
    // parts are left to the items below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^Md\. Code Ann\., (.+?) § (\d{1,2}[A-Z]?-\d{1,4}[A-Z]?(?:-\d{1,4})?(?:\.\d+)?)/);
        if (!m || !MD_ARTICLE_NAMES[m[1]]) continue;
        out.push(`${m[1]}|${m[2]}`);
      }
      return out;
    },
    buildQuery(key) {
      const [article, sec] = key.split("|");
      return `"${sec}" AND "${MD_ARTICLE_NAMES[article]}"`;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "md-regulations-pending",
        label:
          "COMAR regulations not yet adopted when the MD pass read COMAR (2026-10-08): positive rent reporting (Md. Code Ann., Real Prop. § 8-208.4), criminal-history screening (Real Prop. Title 8, Subtitle 2A, § 8-2A-12) and the Tenants' Bill of Rights text (Hous. & Cmty. Dev. § 5-104). Check whether they have been adopted and whether they add lease text (MD log §7)",
        clauseIds: ["rent-reporting-offer-md", "edu-criminal-history-screening-md", "tenants-bill-of-rights-md"],
      },
      {
        id: "md-court-rules-forms",
        label:
          "Maryland sources LegiScan can't see and the MD pass didn't read: the Maryland Rules (Title 3, District Court) and the Judiciary's forms, including the Real Prop. § 8-401(c) pre-filing notice form and the complaint forms; also the Minimum Livability Code text (Pub. Safety § 12-203) and local law flagged in MD log §7 (Baltimore City, Montgomery, Prince George's and Howard Counties)",
        clauseIds: ["edu-eviction-notices-md", "edu-eviction-service-md"],
      },
    ],
  },
  MA: {
    // Massachusetts numbers sections within each chapter of the General Laws,
    // so a bare "§ 15B" is ambiguous. Keys carry the chapter ("186|15B"), and
    // the query uses the phrase Massachusetts bills amend by: "Section 15B of
    // chapter 186 of the General Laws, as appearing in ..., is hereby amended".
    // Only "Mass. Gen. Laws ch. <ch>, § <sec>" parts of a citation are read;
    // regulations (CMR), session-law citations, court rules and federal parts
    // are left to the items below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^Mass\. Gen\. Laws ch\. (\d{1,3}[A-Z]{0,2}), § (\d{1,3}[A-Z]{0,4}(?:-\d{1,3}[A-Z]{0,2})?(?:½)?)/);
        if (!m) continue;
        // A cited range ("§§ 23-29", "§§ 127C-127I") is watched section by
        // section. Chapter 106 (the UCC) numbers sections with a hyphen
        // ("2-302", "2A-108"), so its numbers are single sections.
        const r = m[1] === "106" ? null : m[2].match(/^(\d+)([A-Z]?)-(\d+)([A-Z]?)$/);
        if (r && !r[2] && !r[4] && +r[1] < +r[3] && +r[3] - +r[1] <= 30) {
          for (let n = +r[1]; n <= +r[3]; n++) out.push(`${m[1]}|${n}`);
        } else if (r && r[1] === r[3] && r[2] && r[4] && r[2] < r[4]) {
          for (let c = r[2].charCodeAt(0); c <= r[4].charCodeAt(0); c++) out.push(`${m[1]}|${r[1]}${String.fromCharCode(c)}`);
        } else {
          out.push(`${m[1]}|${m[2]}`);
        }
      }
      return [...new Set(out)];
    },
    buildQuery(key) {
      const [chapter, sec] = key.split("|");
      return `"section ${sec} of chapter ${chapter}"`;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "ma-regulations",
        label:
          "Massachusetts regulations LegiScan can't see: 940 CMR 3.17 (Attorney General landlord-tenant rules), 105 CMR 410 (State Sanitary Code), 105 CMR 460 (lead), 940 CMR 38 (fee transparency) and any EOHLC regulation authorizing a fee in lieu of a security deposit under ch. 186, § 15B(1)(b)(iii) (none existed 2026-10-08). Check mass.gov for amendments since the MA pass (2026-10-08). Also ch. 186, § 23 still cites 105 CMR 410.020, which the 2023 Sanitary Code removed (MA log §10)",
        clauseIds: ["owner-contact-disclosure-ma", "utilities-responsibility-ma", "sanitary-code-variance-ma", "lead-law-certification-ma", "edu-fee-in-lieu-of-deposit-ma", "edu-automatic-renewal-rules-ma"],
      },
      {
        id: "ma-unread-sources",
        label:
          "Massachusetts sources the MA pass didn't read: the Uniform Summary Process Rules' proposed amendments (Rules 1, 4, 6, 8, 10-12; the comment notice returned 404), the Rules of Civil Procedure, 527 CMR (fire code), 780 CMR (building code), 935 CMR (cannabis) and 220 CMR (utilities), and local ordinances (MA log §7). Also confirm ch. 239, § 17 (federal-shutdown protections) is still in force; malegislature.gov files it under chapter 221's index",
        clauseIds: ["edu-nonpayment-notice-to-quit-ma", "edu-shutdown-late-fee-ma", "edu-cannabis-lease-limits-ma", "edu-storage-space-ma"],
      },
    ],
  },
  CT: {
    // Connecticut section numbers carry their title ("47a-21"), so they are
    // unique across the General Statutes. Bills amend by "Section 47a-21 of
    // the general statutes is repealed ..." or "subsection (b) of section
    // 47a-4d of the general statutes", so the query is that phrase. Only
    // "Conn. Gen. Stat. § <sec>" parts are read; regulations (Conn. Agencies
    // Regs.), the Practice Book, public acts and federal parts are left to the
    // items below. Cited ranges are already expanded in the citations file.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^Conn\. Gen\. Stat\. § (\d{1,2}[a-z]{0,2}-\d{1,4}[a-z]{0,3}(?:-\d{1,4}[a-z]?)?)/);
        if (m) out.push(m[1]);
      }
      return [...new Set(out)];
    },
    buildQuery: (section) => `"section ${section} of the general statutes"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "ct-uncompiled-2026-acts",
        label:
          "Connecticut 2026 public acts the CT pass read before they were compiled (CT log §1.2): No. 26-113, § 1 (new § 47a-4(a)(11), utilities not separately metered), No. 26-68, § 59 (§ 47a-4d(b)), No. 26-79, § 3 (§ 47a-21(j)), No. 26-11, § 15 (§ 47a-23c cross-reference), No. 26-77 (fair housing misdemeanor moved), No. 26-58 (fire codes), No. 26-100, § 60, No. 26-127, § 9. When the 2027 revision or 2026 Supplement on cga.ct.gov prints them, confirm the compiled section numbers and wording match the rows that say \"compiled text pending\"",
        clauseIds: ["utilities-responsibility", "due-at-signing-ct", "edu-for-cause-eviction-ct", "edu-fair-housing-ct", "edu-applicable-codes-ct", "edu-tenant-paid-utilities-ct"],
      },
      {
        id: "ct-agency-figures-forms",
        label:
          "Connecticut figures and forms agencies publish, which LegiScan can't see: the Commissioner of Housing's CPI-adjusted screening-fee cap under § 47a-4d(c) (not located 2026-10-09), the Banking Commissioner's deposit index for each year (0.49% for 2026; § 47a-21(i), § 36a-26), the DOH Standardized Rental Terms Summary Form (§ 47a-7d(d)) and Form AM-011 protected-tenant notice (§ 47a-23c(e)), and the Judicial Branch right-to-counsel notice (§ 47a-75(f)). Check portal.ct.gov/doh and the Department of Banking deposit index page each January",
        clauseIds: ["security-deposit-interest-ct", "edu-application-screening-fees-ct", "edu-rental-terms-summary-form-ct", "edu-protected-tenant-notice-ct", "edu-nonpayment-notice-to-quit-ct"],
      },
      {
        id: "ct-regulations-court-rules",
        label:
          "Connecticut regulations and court rules LegiScan can't see: Conn. Agencies Regs. §§ 19a-111-1 to 19a-111-11 (lead), 16-3-100 (utility termination), the Fire Safety and Fire Prevention Code amendments (29-292, 29-291a), and the Practice Book (amendments adopted June 11, 2026 take effect January 1, 2027). Check eregulations.ct.gov and jud.ct.gov for changes since the CT pass (2026-10-09); the rest of the RCSA, including the Public Health Code (19-13), was not loaded (CT log §7)",
        clauseIds: ["edu-lead-abatement-ct", "edu-utility-shutoff-rules-ct", "edu-applicable-codes-ct", "edu-eviction-process-ct"],
      },
    ],
  },
  RI: {
    // Rhode Island sections are title-chapter-section ("34-18-19", with
    // decimal chapters and sections: "45-24.3-17", "34-18-16.1"), unique across
    // the General Laws, so keys are bare. Bills amend by "Section 34-18-19 of
    // the General Laws in Chapter 34-18 ..." (or list several sections), so the
    // query is the quoted number, as for NJ. Only "R.I. Gen. Laws §" parts are
    // read; RICR regulations, public laws, court rules and federal parts are
    // left to the items below. Cited ranges are expanded in the citations file.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^R\.I\. Gen\. Laws § (\d{1,2}[A-Z]?-\d{1,3}(?:\.\d{1,2})?-\d{1,4}(?:\.\d{1,2})?)/);
        if (m) out.push(m[1]);
      }
      return [...new Set(out)];
    },
    buildQuery: (section) => `"${section}"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-disclosure-ri"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-disclosure-ri"] }],
    manualRecheckItems: [
      {
        id: "ri-uncompiled-2026-acts",
        label:
          "Rhode Island 2026 public laws the RI pass read before they were compiled (RI log §1.2): chs. 147, 148 (survivor protections, new §§ 34-18-63 to 34-18-67 and renumbered § 34-18-11 definitions, July 1, 2026), chs. 165, 166 (shoreline access disclosure, § 34-18-20(e), January 1, 2027), ch. 282 (jury-waiver timing, January 1, 2027), chs. 327, 328 (SAFE Units) and chs. 44, 45 (asbestos). When the General Laws on webserver.rilegislature.gov print them, confirm the compiled numbers and wording. Also: § 34-18-67's heading says \"through 34-18-64\" and its text \"through 34-18-65\" (RI log §10); watch for a correction",
        clauseIds: ["keys-ri", "shoreline-access-disclosure-ri", "edu-dv-lease-termination-ri", "edu-knowing-use-penalty-ri", "edu-jury-waiver-ri", "edu-pest-treatment-ri"],
      },
      {
        id: "ri-regulations",
        label:
          "Rhode Island regulations LegiScan can't see: 216-RICR-50-15-3 (lead poisoning prevention: the lease-time disclosure on its own page, certificates of conformance), and the parts the pass didn't load (Fire Safety Code and NFPA adoptions, State Building Code, DOH private-well rules, PUC utility termination rules). Check rules.sos.ri.gov for changes since the RI pass (2026-10-09); 216-RICR-50-15-3.2.1(A)(3)(a) carries a stale statutory cross-reference (RI log §10)",
        clauseIds: ["lead-disclosure-ri", "edu-lead-certificate-ri", "edu-alarm-duties-ri", "edu-private-well-testing-ri"],
      },
      {
        id: "ri-registry",
        label:
          "The Department of Health statewide rental registry (§ 34-18-58): registration is a condition of a nonpayment eviction, with annual re-registration by October 1. Check the DOH registry page each year for any change to the process or the online database",
        clauseIds: ["edu-rental-registry-ri"],
      },
    ],
  },
  NH: {
    // New Hampshire sections are chapter:section ("540-A:6", "540:13-e",
    // UCC "382-A:2-302"), unique across the RSA, so keys are bare; the
    // paragraph (", I(a)") is dropped. Bills amend by "Amend RSA 540-A:6, I(a)
    // to read as follows" and cite "RSA 540:2", so the query is that phrase.
    // Only "N.H. Rev. Stat. Ann. §" parts are read; administrative rules,
    // session laws, court rules and federal parts are left to the items below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^N\.H\. Rev\. Stat\. Ann\. § (\d{1,3}(?:-[A-Z]{1,2})?:\d{1,3}(?:-[a-z]{1,2})?(?:-\d{1,4}[A-Za-z]?)?)/);
        if (m) out.push(m[1]);
      }
      return [...new Set(out)];
    },
    buildQuery: (section) => `"RSA ${section}"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "nh-dated-versions",
        label:
          "New Hampshire RSA sections the NH pass found printed with future-dated versions (NH log §1.2): RSA 540:28-a (snow and ice, effective July 1, 2027, for tenancies entered into or renewed on or after that date), and N.H. Laws 2026, ch. 308 (eviction procedure, stays and prohibited practices, effective October 8, 2026). After each date, confirm the site prints one version and the rows still match. Also open: whether N.H. Laws 2024, ch. 9 or 2025, ch. 263 limits RSA 540:2, II(i) (end of a 12-month-plus lease as a ground) to leases entered after a date (NH log §7 item 1)",
        clauseIds: ["edu-snow-ice-removal-nh", "edu-eviction-process-nh", "edu-for-cause-eviction-nh", "holdover-rate-nh"],
      },
      {
        id: "nh-rules-court",
        label:
          "New Hampshire rules LegiScan can't see: N.H. Code Admin. R. He-P 1600 (lead), Env-Or 600 (activity and use restrictions), En 303.01 (master-metered electricity), and the Circuit Court District Division rules (Rule 5.5(B) still requires setoffs and counterclaims by the return day, behind RSA 540:13, II(a) as amended in 2026; NH log §10). Check for amendments since the NH pass (2026-10-10). Stale cross-references in the RSA to watch for a fix: RSA 540-A:4, VI cites \"RSA 540:3, IX\" (RSA 540-A:3, IX meant) and RSA 540:2, II(i)(2) cites \"RSA 354:10\" (RSA 354-A:10 meant)",
        clauseIds: ["lead-hazard-order-disclosure-nh", "activity-use-restriction-nh", "edu-electric-submetering-nh", "edu-unauthorized-occupant-removal-nh", "edu-fair-housing-nh"],
      },
    ],
  },
  ME: {
    // Maine sections repeat across titles (tit. 14, § 6001 and tit. 5,
    // § 6001 are different laws), so the key carries the title in the form
    // Maine bills use: "Sec. 1. 14 MRSA §6033, sub-§2 is amended". The key is
    // that phrase ("14 MRSA §6033") and the query is the quoted key. The
    // subsection is dropped. Only "Me. Rev. Stat. tit." parts are read; session
    // laws, C.M.R. rules, court rules and federal parts are left to the items
    // below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^Me\. Rev\. Stat\. tit\. (\d{1,2}(?:-[A-Z])?), § (\d{1,5}(?:-[A-Z]{1,3})?(?:-\d{1,4})?)/);
        if (m) out.push(`${m[1]} MRSA §${m[2]}`);
      }
      return [...new Set(out)];
    },
    buildQuery: (section) => `"${section}"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "me-dated-and-future",
        label:
          "Maine items the ME pass found dated or future-operative (ME log §1.2, §10): tit. 14, § 6030-C(3) (energy efficiency disclosure change, operative January 1, 2030, 2025 Me. Laws ch. 411) and tit. 30-A, § 4364-A(1), which the Revisor prints in two conflicting 2025 versions (watch for a Revisor's correction). After each date or correction, confirm the rows still match",
        clauseIds: ["required-disclosures-me", "edu-no-single-family-zone-limit-me"],
      },
      {
        id: "me-model-lease",
        label:
          "The Attorney General's model residential lease (tit. 14, § 6030-K): posted by December 1, 2025 and updated in odd-numbered years. In each odd year after it is updated, compare the new version's disclosures and attachments with `required-disclosures-me` and the ME log §15 comparison",
        clauseIds: ["required-disclosures-me"],
      },
      {
        id: "me-rules",
        label:
          "Maine rules LegiScan can't see, read at the ME sync (2026-10-15): State Fire Marshal 16-219 C.M.R. chs. 2, 3, 4, 17, 20 (NFPA 101 and NFPA 1, 2018; NFPA 72, 2019, with the 2025 edition directed by 2025 Me. Laws ch. 657 not yet adopted; NFPA 13/13R/13D, 2016), the building code 08-003 C.M.R. chs. 4-8 (2021 I-codes), Board of Pesticides Control 01-026 C.M.R. chs. 26 and 28, PUC 65-407 C.M.R. chs. 320, 620, 660 and 815, and Real Estate Commission 02-039 C.M.R. chs. 390, 400 and 410. Check for amendments since 2026-10-15, especially the NFPA 72 update and any building-code edition change",
        clauseIds: ["edu-fire-code-me", "edu-sprinkler-requirements-me", "edu-pesticide-notice-me", "edu-environmental-covenants-me", "edu-utility-submetering-disclosure-me", "edu-rent-sales-tax-me", "edu-property-manager-licensing-me", "edu-frozen-standard-incorporation-me"],
      },
    ],
  },
  VT: {
    // Vermont section numbers repeat across titles (9 V.S.A. § 4773 and
    // 12 V.S.A. § 4773 are different laws), so the key carries the title in
    // the form Vermont bills use: "Sec. 1. 9 V.S.A. § 4467 is amended to
    // read:". The key is that phrase ("9 V.S.A. § 4467") and the query is the
    // quoted key; the subsection is dropped. Uniform-act titles keep their
    // article numbers ("27A V.S.A. § 3-125"). Session laws, the rental housing
    // code, the Burlington charter and federal parts are left to the items
    // below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^(\d{1,2}A?) V\.S\.A\. § (\d{1,5}[a-z]{0,2}(?:-\d{1,4}[a-z]?)?)/);
        if (m) out.push(`${m[1]} V.S.A. § ${m[2]}`);
      }
      return [...new Set(out)];
    },
    buildQuery: (section) => `"${section}"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "vt-uncompiled-2026",
        label:
          "Vermont 2026 law the compiled statutes didn't yet show at the VT sync (VT log §1.2, §10): new 9 V.S.A. § 4468b (cannabis, 2026 Act 176, § 30), new 30 V.S.A. § 256 (plug-in solar, 2026 Act 149, § 2), new 27A V.S.A. § 3-125 (EV charging in common interest communities, 2026 Act 168, § 32), and 9 V.S.A. § 4452(b) (recovery residences), which the site still printed as repealed although 2026 Act 103, § 4 struck the repeal. When the site compiles the 2026 session, confirm the compiled text and numbers match the rows",
        clauseIds: ["smoking-policy-vt", "edu-cannabis-vt", "plug-in-solar-vt", "common-area-use-vt", "edu-ev-charging-vt", "edu-recovery-residences-vt"],
      },
      {
        id: "vt-dated",
        label:
          "Vermont items with later effective dates (VT log §10): 2026 Act 145 (consumer data privacy, including housing decisions, from January 1, 2028). After that date, confirm the screening and tenant-data rows still match",
        clauseIds: ["edu-tenant-data-vt", "edu-no-smart-access-law-vt"],
      },
      {
        id: "vt-rules-and-forms",
        label:
          "Vermont rules and forms LegiScan can't see, read at the VT sync (2026-10-16): the Division of Fire Safety's Residential Rental Housing Health & Safety Code (effective December 31, 2023) and Fire & Building Safety Code (2025 edition, effective November 4, 2025, adopting the 2021 NFPA 101, NFPA 1, IBC and IEBC), the Department of Health's asbestos regulations, the Agency of Agriculture's pesticide rule (CVR 20-031-012, § 7.03 tenant notice), PUC Rule 3.300 (effective October 4, 2024, owner notice of disconnection), ANR's contaminated-properties rule (effective February 23, 2024), the court rules (LexisNexis only), and the Department of Housing and Community Development's flood-zone rental disclosure form (Rev. 9/2024, 9 V.S.A. § 4466). Check for amendments, a new code edition or a new form revision since 2026-10-16",
        clauseIds: ["flood-disclosure-vt", "pest-cooperation-vt", "edu-smoke-co-alarms-vt", "edu-sprinkler-requirements-vt", "edu-code-editions-vt", "edu-asbestos-work-vt", "edu-pest-control-notice-vt", "edu-utility-notice-authorization-vt", "edu-utility-submetering-vt", "edu-environmental-restrictions-vt", "edu-entity-landlord-representation-vt"],
      },
    ],
  },
  DE: {
    // Delaware numbers sections within each title of the Code (25 Del. C. §
    // 5514 and 6 Del. C. § 5514 are different laws), and its bills amend
    // them in the form "Amend § 5514, Title 25 of the Delaware Code", so the
    // key carries the title ("25|5514") and the query pairs the quoted section
    // number with the quoted "Title 25". Dashed sections keep their dash
    // ("25|81-320", "6|12A-105"); the subsection is dropped. Session laws, JP
    // Court rules, the Constitution and federal parts are left to the items
    // below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^(\d{1,2}) Del\. C\. § (\d{1,5}[A-Z]{0,2}(?:-\d{1,4}[A-Z]?)?)/);
        if (m) out.push(`${m[1]}|${m[2]}`);
      }
      return [...new Set(out)];
    },
    buildQuery(key) {
      const [title, sec] = key.split("|");
      return `"${sec}" AND "Title ${title}"`;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "de-dated",
        label:
          "Delaware law with later dates (DE log §1.2, §10): 85 Del. Laws c. 494 (new versions of 25 Del. C. §§ 5102, 5141 and 5512 and new § 5512A from March 8, 2027, the bill page says March 9; § 5141's definitions (19)-(42) renumber, and § 5512A applies to agreements entered on or after that date); 85 Del. Laws c. 277 (§ 5124 rights guide from June 10, 2027, or earlier on a Division of Professional Regulation notice, and § 5124(e)-(f) 180 days later); 85 Del. Laws c. 98 (chapter 54 lead certification, 12 months after a Delaware State Housing Authority notice in the Register or March 1, 2028, whichever is earlier; no notice through October 2026); 84 Del. Laws c. 358 (expires December 31, 2028, when the voucher-nonparticipation versions of 25 Del. C. § 5116 and 6 Del. C. § 4607 return unless the General Assembly acts); 4 Del. C. ch. 13 versions from October 21, 2026 (the smoking definition moves from § 1302(30) to (37)); 6 Del. C. § 12D-103 thresholds from January 1, 2027. After each date, confirm the rows still match the text in force",
        clauseIds: ["rights-guide-receipt-de", "lead-certification-de", "edu-lead-poisoning-abatement-de", "edu-source-of-income-de", "edu-voucher-processing-denial-de", "edu-fair-housing-de", "seasonal-nonrenewable-lease-de", "edu-seasonal-tenancy-de", "edu-code-scope-de", "cannabis-restrictions-de", "edu-cannabis-de", "edu-no-tenant-information-disclosure-rule-de"],
      },
      {
        id: "de-uncompiled-session-laws",
        label:
          "Laws of Delaware volume 85, chapters 297-518, were compiled into the Code (current through September 10, 2026) but not posted as session laws at the DE sync, and HB 437 (signed September 30, 2026) came after the compilation date. When the chapters are posted, read the effective-date and application sections of any that amend 25 Del. C. Part III (chapters 436 and 494 were read from bill pages)",
        clauseIds: ["default-by-tenant-de", "late-fee-limit-de", "edu-nonpayment-notice-de", "edu-waiver-by-acceptance-de"],
      },
      {
        id: "de-rules-and-forms",
        label:
          "Delaware rules and documents LegiScan can't see, as of the DE sync (2026-10-16): the Attorney General's 'Summary of the Delaware Residential Landlord-Tenant Code' (revised October 2024, still describing the 5-day notice and reservation of rights that 85 Del. Laws c. 436 replaced on September 1, 2026); the Right to Representation Coordinator's landlord and tenant notices (November 22, 2023); the Justice of the Peace Court Civil Rules and amendment orders (Rule 13's limit is $25,000 under the May 18, 2021 order though the compiled rules still print $15,000); and the Administrative Code, not read at the pass: State Fire Prevention Regulations (detectors, code editions), DHSS 16 DE Admin. Code 4459 (lead), and Weights and Measures metering rules. Check for a revised summary or notice, rule amendments and code editions since 2026-10-16",
        clauseIds: ["ag-summary-receipt-de", "rtr-materials-receipt-de", "edu-rent-into-court-counterclaim-de", "edu-eviction-process-de", "edu-fire-code-standard-de", "edu-smoke-co-detectors-de", "edu-utility-submetering-rules-de", "edu-lead-state-notices-de"],
      },
    ],
  },
  AK: {
    // Alaska section numbers carry their title and chapter (34.03.070) and are
    // unique across the code, and Alaska bills amend them in the form "Sec. 1.
    // AS 34.03.070(a) is amended to read:", so the key is the bare number and
    // the query is the quoted "AS 34.03.070"; the subsection is dropped. The
    // Administrative Code, session laws, court rules and forms, the
    // Constitution and federal parts are left to the items below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^AS (\d{2}\.\d{2}\.\d{3})/);
        if (m) out.push(m[1]);
      }
      return [...new Set(out)];
    },
    buildQuery: (section) => `"AS ${section}"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "ak-uncompiled-2026",
        label:
          "Alaska's 2026 session laws were not compiled into \"Alaska Statutes 2025\" at the AK sync (AK log §1.2, §10): AS 12.62.160(f) (marijuana conviction records) from January 1, 2027, with its request requirement repealed January 1, 2028 (ch. 9, SLA 2026, §§ 57, 87, 92, 93); new AS 44.21.022 (address confidentiality) from July 1, 2026 (ch. 9, SLA 2026, §§ 75, 94); AS 45.50.471(b) new paragraph from October 1, 2026 (ch. 50, SLA 2026, § 6); AS 29.45.050(aa)-(ee) from September 20, 2026 (ch. 25, SLA 2026); AS 34.45 unclaimed property (ch. 48, SLA 2026). When akleg.gov publishes the next compilation, confirm the compiled text matches the rows",
        clauseIds: ["rental-application-accuracy-ak", "edu-fair-housing-ak", "edu-consumer-protection-act-ak", "edu-rent-tax-ak", "edu-deposit-escheat-ak"],
      },
      {
        id: "ak-rules-and-forms",
        label:
          "Alaska sources LegiScan can't see, as read at the AK sync (2026-10-17): the Administrative Code as printed on akleg.gov (6 AAC 30 Human Rights Commission, including 6 AAC 30.610 service animals and its \"3 AAC 30.990(b)\" misprint; 13 AAC 50 fire code adoption of the 2021 IBC and IFC; 3 AAC 52 utility disconnection; 18 AAC 30 pools; 18 AAC 90 pesticides) and the Alaska Administrative Register supplements not read; the court rules (Alaska R. Civ. P. 82 and 85, Admin. R. 9, 37.6 and 40) and eviction forms CIV-720 to CIV-760 (CIV-720 dated August 2023; CIV-731 federal 30-day notice affidavit, 2/26); and the Department of Law handbook \"The Alaska Landlord & Tenant Act: what it means to you\" (2024). Check for amendments, revised forms or a new handbook since 2026-10-17",
        clauseIds: ["assistance-animal-accommodation-ak", "utility-shutoff-notice-copy-ak", "edu-fire-sprinklers-ak", "edu-attorney-fees-ak", "edu-no-holding-deposit-rule-ak", "default-by-tenant-ak"],
      },
    ],
  },
  HI: {
    // Hawaii section numbers carry their chapter (521-44, 514B-145, 521-74.5)
    // and are unique across the HRS, and Hawaii bills amend them in the form
    // "Section 521-44, Hawaii Revised Statutes, is amended", so the key is the
    // bare number and the query pairs it with "Hawaii Revised Statutes"; the
    // subsection is dropped. Session laws, court rules, the Constitution and
    // federal parts are left to the items below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^HRS § (\d+[A-Z]?-\d+(?:\.\d+)?[A-Z]?)/);
        if (m) out.push(m[1]);
      }
      return [...new Set(out)];
    },
    buildQuery: (section) => `"${section}" AND "Hawaii Revised Statutes"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "hi-dated",
        label:
          "Hawaii items with dates (HI log §7, §10): the 32nd Proclamation Relating to Wildfires (Maui rent freeze) ends October 23, 2026 unless extended; the HRS § 521-68 mediation regime ends February 4, 2028 (2025 Haw. Sess. Laws Act 278, § 7); HRS §§ 46-19.8 and 514D-5 end June 30, 2027; the 2026 amendment to HRS § 604-10.5 ends June 30, 2028; HRS § 521-84 (wildfire mediation) is likely expired though still printed. After each date, confirm the rows still match the law in force",
        clauseIds: ["default-by-tenant-hi", "edu-no-algorithmic-rent-rule-hi", "edu-no-tenant-rights-statement-hi", "edu-fire-sprinklers-hi"],
      },
      {
        id: "hi-rules-and-forms",
        label:
          "Hawaii sources LegiScan can't see, as of the HI sync (2026-10-18): the District Court Rules of Civil Procedure and 2026 form adoptions, the Rules of the District Courts (Rule 4, entity representation), the Judiciary's summary possession forms, the DCCA Landlord-Tenant Handbook (2024), and the administrative rules not read at the pass (Department of Health, State Fire Code, PUC, Real Estate Commission). Check for amendments, revised forms or a new handbook since 2026-10-18",
        clauseIds: ["default-by-tenant-hi", "edu-required-disclosures-hi"],
      },
    ],
  },
  LA: {
    // Louisiana cites several bodies of law (La. Civ. Code art. 2713, La. R.S.
    // 9:3251, La. Code Civ. Proc. art. 4701, ...), and Louisiana bills amend
    // them in the forms "Civil Code Article 2713", "R.S. 9:3251" and "Code of
    // Civil Procedure Article 4701", so the key is the site label (CC 2713,
    // RS 9:3251, CCP 4701) and the query uses the bill form; the subsection is
    // dropped. The Constitution, session acts and federal parts are left to the
    // items below.
    extractSections(text) {
      const forms = [
        [/^La\. Civ\. Code art\. (\d+(?:\.\d+)?)/, "CC"],
        [/^La\. Code Civ\. Proc\. art\. (\d+(?:\.\d+)?)/, "CCP"],
        [/^La\. C\.Cr\.P\. art\. (\d+(?:\.\d+)?)/, "CCRP"],
        [/^La\. Ch\.C\. art\. (\d+(?:\.\d+)?)/, "CHC"],
        [/^La\. C\.E\. art\. (\d+(?:\.\d+)?)/, "CE"],
        [/^La\. R\.S\. (\d+:\d+(?:\.\d+)*)/, "RS"],
      ];
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        for (const [re, label] of forms) {
          const m = part.match(re);
          if (m) out.push(`${label} ${m[1]}`);
        }
      }
      return [...new Set(out)];
    },
    buildQuery(section) {
      const [label, num] = section.split(" ");
      const form = {
        CC: `"Civil Code Article ${num}"`,
        CCP: `"Code of Civil Procedure Article ${num}"`,
        CCRP: `"Code of Criminal Procedure Article ${num}"`,
        CHC: `"Children's Code Article ${num}"`,
        CE: `"Code of Evidence Article ${num}"`,
        RS: `"R.S. ${num}"`,
      }[label];
      return `${form} AND "Louisiana"`;
    },
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "la-dated",
        label:
          "Louisiana items with dates (LA log §7 item 6): on January 1, 2027, 2026 La. Acts Nos. 830 (Click-to-Cancel), 891 (unclaimed-property renumbering) and 708 (sale disclosures for vacant lots) take effect; confirm the compiled numbers for La. R.S. 51:3081-3082 (Act 751) and 51:3301-3305 (Act 830), the renumbering of La. R.S. 46:1842 (Act 724), the Uniform Construction Code's move to La. R.S. 37:3727-3750 (Act 881), and the result of the election on the amendment to La. Const. art. I, § 4(B)(4) (Act 277). After each, confirm the rows still match the law in force",
        clauseIds: ["edu-money-limits-la", "edu-no-mold-disclosure-la", "detector-care-la", "early-termination-la"],
      },
      {
        id: "la-rules-and-forms",
        label:
          "Louisiana sources LegiScan can't see, as of the LA sync (2026-10-19): the Rules for Louisiana District Courts, city-court and justice-of-the-peace eviction practices and forms, the Attorney General's landlord-tenant guide, and the Louisiana Administrative Code rules not read at the pass (Real Estate Commission, fire marshal and Uniform Construction Code Commission, State Police towing signage, Public Service Commission submetering, Department of Health). Check for amendments or revised forms since 2026-10-19",
        clauseIds: ["default-by-tenant-la", "notice-to-vacate-waiver-la"],
      },
    ],
  },
  AR: {
    // Arkansas section numbers carry their title and chapter (18-17-502) and
    // are unique across the Code, and Arkansas bills amend them in the form
    // "Arkansas Code § 18-17-502 is amended", so the key is the bare number
    // and the query pairs it with "Arkansas Code"; the subsection is dropped.
    // Acts, court rules, the Constitution and federal parts are left to the
    // items below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^Ark\. Code Ann\. § (\d+-\d+-\d+(?:\.\d+)?)/);
        if (m) out.push(m[1]);
      }
      return [...new Set(out)];
    },
    buildQuery: (section) => `"${section}" AND "Arkansas Code"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "ar-statute-slips",
        label:
          "Arkansas statutes the pass found internally inconsistent (AR log §10): § 18-17-301(5) and (11) and § 18-17-601(8) point to disclosure and rules sections the 2007 Act never enacted; § 18-60-309(f) points to § 18-60-307(c) for money now in (e); § 18-17-902(b)'s calendar days against Ark. R. Civ. P. 6(a) through § 18-17-303(d); § 18-16-305(b)(2)'s 180 days against the Unclaimed Property Act; § 16-123-302(8)'s pointer to nonexistent §§ 16-23-310 to -316 and -344. Check each session whether a bill corrects any of them, and update the rows that rely on the current reading",
        clauseIds: ["owner-manager-disclosure-ar", "rules-ar", "edu-eviction-process-ar", "edu-fair-housing-ar", "security-deposit-return-ar"],
      },
      {
        id: "ar-rules-and-forms",
        label:
          "Arkansas sources LegiScan can't see, as of the AR sync (2026-10-20): the District Court Rules, the Rules of Civil Procedure (Rule 6(a) computation of time), the Supreme Court's Administrative Orders (Order 18 on district court jurisdiction), and the administrative rules not read at the pass (Public Service Commission, Department of Health pool rules, State Fire Marshal's Fire Prevention Code edition, Real Estate Commission). Check for amendments since 2026-10-20",
        clauseIds: ["edu-eviction-process-ar", "edu-default-by-tenant-ar"],
      },
    ],
  },
  MS: {
    // Mississippi section numbers carry their title and chapter (89-8-21) and
    // are unique across the Code, and Mississippi bills amend them in the form
    // "Section 89-8-21, Mississippi Code of 1972, is amended", so the key is
    // the bare number and the query pairs it with "Mississippi Code of 1972";
    // the subsection is dropped. Session laws, court rules, the Constitution
    // and federal parts are left to the items below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^Miss\. Code Ann\. § (\d+-\d+-\d+(?:\.\d+)?)/);
        if (m) out.push(m[1]);
      }
      return [...new Set(out)];
    },
    buildQuery: (section) => `"${section}" AND "Mississippi Code of 1972"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "ms-statute-slips",
        label:
          "Mississippi statutes the pass found inconsistent or dated (MS log §10): e-mail notices under § 89-8-13(3), (5)(a) and § 89-8-17(2) against UETA § 75-12-5(b)(4); § 89-8-13's \"agreed in writing\" against § 89-8-17(2)'s \"has agreed\"; § 89-8-17(2)'s second sentence; § 89-8-19(4) (no notice) against § 89-8-33(b) (notice attached to the complaint); § 89-10-3(2) \"an agent designated by the owner\" against § 89-10-5 as amended in 2026; § 77-3-3(d) and § 77-3-97 (electric and gas submetering; small condominiums); stale pointers in § 11-15-101 (to § 77-9-387) and § 85-3-1 (to § 27-7-100). Check each session whether a bill changes any of them, and update the rows that rely on the current reading",
        clauseIds: ["electronic-notice-ma", "holdover-ms", "utility-allowance-cap-co", "edu-holdover-ms", "edu-termination-notice-ms"],
      },
      {
        id: "ms-septic-repeal-2028",
        label:
          "Miss. Code Ann. § 41-67-21 (septic orders) is repealed effective July 1, 2028 (MS log §10). After that date, recheck the rows that cite it",
        clauseIds: ["edu-tenant-maintenance-ms", "edu-no-designated-repairer-ms", "edu-no-health-department-rental-rules-ms"],
      },
      {
        id: "ms-rules-and-forms",
        label:
          "Mississippi sources LegiScan can't see, as of the MS sync (2026-10-20): the Rules of Justice Court (RJC 12(b)(1) still points residential evictions to § 89-7-29), the Rules of Civil Procedure (the proposal to strike Rule 81, comments due 2026-10-23), the Administrative Office of Courts' sample eviction summons and warrant of removal (both predate 2025 Miss. Laws ch. 460), and Public Service Commission rules on utility deposits and disconnection (not read at the pass). Check for amendments since 2026-10-20",
        clauseIds: ["edu-eviction-process-ms", "edu-post-eviction-property-ms"],
      },
    ],
  },
  DC: {
    // D.C. Code section numbers carry their title (42-3505.01, 2-1402.21,
    // 16-1502a) and are unique across the Code, and Council bills amend them
    // in the form "(D.C. Official Code § 42-3505.01(a)), is amended", so the
    // key is the bare number and the query pairs it with "D.C. Official
    // Code"; the subsection is dropped. 14 DCMR (agency rules), D.C. Laws and
    // Acts, the Superior Court rules and federal parts are left to the items
    // below.
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^D\.C\. Code § (\d+-\d+(?:\.\d+)?[a-z]?\d*)/);
        if (m) out.push(m[1]);
      }
      return [...new Set(out)];
    },
    buildQuery: (section) => `"${section}" AND "D.C. Official Code"`,
    cfrChecks: [
      { title: "40", section: "745.113", clauseIds: ["lead-based-paint"] },
      { title: "24", section: "100.204", clauseIds: ["edu-assistance-animals-federal-enforcement"] }, // federal accommodation rule (added 2026-11-12)
      { title: "16", section: "682.3", clauseIds: ["edu-fcra-disposal-rule"] }, // federal disposal rule (added 2026-11-20)
      { title: "24", section: "982.308", clauseIds: ["edu-voucher-tenancy-addendum"] }, // federal voucher lease rules (added 2026-11-12)
      { title: "24", section: "982.310", clauseIds: ["edu-voucher-tenancy-addendum"] },
      { title: "24", section: "100.600", clauseIds: ["edu-fair-housing-harassment-federal"] }, // federal pass rows (added 2026-11-20)
      { title: "12", section: "1022.42", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "12", section: "1022.43", clauseIds: ["edu-credit-reporting-furnisher-duties"] },
      { title: "24", section: "100.7", clauseIds: ["edu-fair-housing-harassment-federal"] },
      { title: "40", section: "61.141", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "40", section: "61.145", clauseIds: ["edu-asbestos-demolition-renovation-federal"] },
      { title: "47", section: "1.4000", clauseIds: ["edu-antenna-rights-federal"] },
      { title: "24", section: "982.404", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.451", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.453", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.507", clauseIds: ["edu-voucher-repairs-and-rent"] },
      { title: "24", section: "982.510", clauseIds: ["edu-voucher-repairs-and-rent"] },
    ],
    federalStatuteChecks: [{ section: "4852d", clauseIds: ["lead-based-paint"] }],
    manualRecheckItems: [
      {
        id: "dc-statute-regulation-splits",
        label:
          "District rules the pass found in conflict (DC log §10): the 10-day nonpayment notice (D.C. Code § 42-3505.01(a-1)(1)) against its own prescribed text's \"30 days\" and 14 DCMR § 4300.6-.7; the 10-day illegal-act notice (§ 42-3505.01(c)(2)(A)(i)) against 14 DCMR § 4302.2(a)'s 30-day filing wait; § 16-1502a (protective order at the ledger amount) against Super. Ct. L&T R. 12-I; the § 42-3509.07 sunset (2030-12-31) read literally. Rows give the cautious course (wait 30 days). Check whether a bill, a rulemaking or a court rule amendment resolves any of them, and update the rows that rely on the current reading",
        clauseIds: ["default-by-tenant-dc", "criminal-activity-dc", "edu-for-cause-eviction-dc", "edu-nonpayment-notice-dc", "edu-criminal-activity-dc", "edu-eviction-process-dc"],
      },
      {
        id: "dc-not-funded-laws",
        label:
          "District laws enacted but \"Not Funded\", so not stated as law (DC log §1.2, §10): D.C. Law 25-308 (pets in housing: pet deposit capped at 15% of rent, pet rent at 1%, no breed, size or weight limits; § 42-3502.17(d)), D.C. Law 25-262 (tenant EV charging, § 6-1451.03d) and D.C. Law 26-172 (§§ 28-3814, 28-3904). Check whether a budget act funds any of them; if so, the rows that describe them as unfunded need updating",
        clauseIds: ["edu-pet-fees-dc", "edu-pet-policy-dc", "edu-security-deposit-cap-dc", "edu-ev-charging-dc", "edu-collection-fee-dc", "edu-consumer-protection-act-dc"],
      },
      {
        id: "dc-rules-and-forms",
        label:
          "District sources LegiScan can't see, as of the DC sync (2026-10-20): 14 DCMR (housing regulations, chs. 3, 4-9 and 41-43, and the Rent Administrator's rules), the Superior Court Landlord and Tenant, Civil and Small Claims Rules and the court's L&T forms, the Office of the Tenant Advocate's Tenant Bill of Rights (revised FORM OTA 2026.09.25), and the DCMR titles not read at the pass (12, 15, 18, 20, 21). Check for amendments since 2026-10-20",
        clauseIds: ["edu-rights-guide-tbr-dc", "edu-statutory-forms-dc", "edu-eviction-process-dc", "late-fee-dc", "security-deposit-return-dc"],
      },
    ],
  },
  PR: {
    // Puerto Rico (added 2026-11-21). LegiScan has no Puerto Rico bills and
    // the OGP library (bvirtualogp.pr.gov) refuses connections, so the watch
    // reads SUTRA (sutra.oslpr.org), the Legislature's system: its list of
    // laws signed in the current four-year term. A law is flagged when its
    // title names a law the citations cite ("Ley 129-2020"), a cited Civil
    // Code article, or a landlord-tenant subject. It also watches the
    // Department of State's copy of each cited regulation (app.estado.pr.gov)
    // for a replaced file. New regulations are scanned PDFs listed only
    // through a POST search form, so they are a manual item. Keys: "Ley
    // 129-2020" for a law, "Ley 55-2020 art. 1343" for a Civil Code article.
    legiscanSections: false,
    extractSections(text) {
      // "Ley 129-2020, art. 17" -> "Ley 129-2020 art. 17"; a law cited with
      // no article -> "Ley 129-2020"; "P.R. Civ. Code art. 1343" -> "Ley
      // 55-2020 art. 1343" (the Civil Code is Ley 55-2020).
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        let m = part.match(/^Ley (\d+)-(\d{4})(?:, (?:arts?\.|§§?) ?([\d., -]+))?/);
        if (m) {
          const law = `Ley ${Number(m[1])}-${m[2]}`;
          const arts = (m[3] || "").match(/\d+(?:\.\d+)?/g);
          if (arts) for (const n of arts) out.push(`${law} art. ${n}`);
          else out.push(law);
        }
        m = part.match(/^P\.R\. Civ\. Code arts?\. ([\d,\s-]+)/);
        if (m) for (const n of m[1].match(/\d+/g) || []) out.push(`Ley 55-2020 art. ${n}`);
      }
      return [...new Set(out)];
    },
    sourceChecks: [
      {
        id: "pr-laws-signed",
        label: "Puerto Rico laws signed (SUTRA)",
        async run({ sectionMap }) {
          const now = new Date();
          const year = now.getUTCFullYear();
          const term = 2025 + 4 * Math.floor((year - 2025) / 4);
          const terms = now.getUTCMonth() < 3 && year === term ? [term - 4, term] : [term];
          const since = new Date(now.getTime() - 180 * 86400000).toISOString().slice(0, 10);
          const today = now.toISOString().slice(0, 10);
          const block = /\nLey (\d+)-(\d{4})\n[\s\S]*?\nFecha de Firma:\n([\d/]+)\nFecha de Efectividad:\n([\d/]*)\n?(Para [\s\S]*?)\nTema:/g;
          const cites = /Ley(?:\s+N[úu]m\.?)?\s+(\d+)\s*(?:-\s*(\d{4})|\s+de\s+\d+\s+de\s+\w+\s+de\s+(\d{4}))/gi;
          const items = [];
          for (const cuatrienio of terms) {
            for (let page = 1; page <= 20; page++) {
              const url = `https://sutra.oslpr.org/prontuarios/leyes-aprobadas?cuatrienio=${cuatrienio}&firma_desde=${since}&firma_hasta=${today}&per_page=50&page=${page}`;
              const text = `\n${htmlToLines(await fetchText(url))}`;
              const found = [...text.matchAll(block)];
              for (const [, num, yr, signed, effective, title] of found) {
                // Every law the title names, alone and with every article
                // number it names; a key counts only if the citations use it.
                const laws = new Set([...title.matchAll(cites)].map((c) => `Ley ${Number(c[1])}-${c[2] || c[3]}`));
                if (/C[óo]digo Civil/i.test(title)) laws.add("Ley 55-2020");
                const arts = [...title.matchAll(/Art[íi]culos?\s+((?:\d+(?:\.\d+)?[A-Z]?(?:-[A-Z])?(?:\s*\([^)]*\))*(?:\s*(?:,|;|y|e|al|a)\s*)?)+)/gi)]
                  .flatMap((x) => x[1].match(/\d+(?:\.\d+)?/g) || []);
                const keys = new Set();
                for (const law of laws) {
                  keys.add(law);
                  for (const n of arts) keys.add(`${law} art. ${n}`);
                }
                const clauseIds = idsFor(sectionMap, keys);
                const t = title.replace(/\s+/g, " ");
                items.push({
                  key: `Ley ${num}-${yr}`,
                  text: `Ley ${num}-${yr} (signed ${signed}${effective ? `, effective ${effective}` : ""}): ${t.length > 300 ? `${t.slice(0, 300)}...` : t}`,
                  url: `https://sutra.oslpr.org/prontuarios/leyes-aprobadas?cuatrienio=${cuatrienio}&num_ley=${num}`,
                  clauseIds,
                  relevant: clauseIds.size > 0 || LANDLORD_TENANT_WORDS.test(t),
                  why: clauseIds.size ? "It amends a law or article the citations cite." : "Its title names a landlord-tenant subject.",
                });
              }
              if (found.length < 50) break;
            }
          }
          return items;
        },
      },
      {
        id: "pr-cited-regulations",
        label: "Cited Puerto Rico regulations (Department of State registry files)",
        async run() {
          const items = [];
          for (const n of ["5876", "6451", "6628", "6811", "6827", "8618", "8701", "9121", "9158", "9182", "9593", "9622"]) {
            const url = `https://app.estado.pr.gov/ReglamentosOnLine/Reglamentos/${n}.pdf`;
            const r = await fetchFileStamp(url);
            if (r.status !== 200 && r.status !== 206) throw new Error(`${url}: HTTP ${r.status}`);
            const stamp = `${r.lastModified || "no date"}, ${r.size || "?"} bytes`;
            items.push({ key: `${n} ${stamp}`, text: `Reg. No. ${n}: the registry's file now dated ${stamp}`, url, why: "The registry replaced this regulation's file; check whether it was amended or corrected." });
          }
          return items;
        },
      },
    ],
    cfrChecks: FEDERAL_CFR_CHECKS,
    federalStatuteChecks: FEDERAL_STATUTE_CHECKS,
    manualRecheckItems: [
      {
        id: "pr-new-regulations",
        label:
          "New Puerto Rico regulations (Department of State registry, app.estado.pr.gov; searchable only by form, and filed as scanned PDFs numbered in sequence, about 15-20 a month; 9818 was the newest on 2026-11-21): skim new filings by DACO, the Energy Bureau, Vivienda and the condominium office for rules that replace or amend Reg. Nos. 6451, 9158, 8618 and the other regulations the citations cite. Also retry the OGP library (bvirtualogp.pr.gov, unreachable 2026-11-21) for the consolidated texts",
        clauseIds: ["end-of-term-pr", "collection-fee-pr", "edu-collection-fee-pr", "early-termination-pr"],
      },
    ],
  },
  GU: {
    // Guam (added 2026-11-21). LegiScan has no Guam bills, so the watch reads
    // the Compiler of Laws (col.guamcourts.gov) and the Legislature
    // (guamlegislature.gov). The Compiler's index links every Guam Code
    // Annotated chapter's PDF; a recompiled chapter gets a new file name, so a
    // new link for a chapter the citations cite is flagged. Its "updated
    // through P.L." line and the Table of Code Sections Affected (TOCSA, which
    // runs ahead of recompiled chapters) are watched as values, and each new
    // public law is flagged when its title names a cited chapter or a
    // landlord-tenant subject. GU_CITED_CHAPTERS ("title:chapter") was built
    // once from lease-clause-citations-GU.csv on 2026-11-21, each chapter
    // confirmed to contain the cited sections; rebuild it when a sync cites a
    // new chapter.
    legiscanSections: false,
    sourceChecks: [
      {
        id: "gu-code-chapters",
        label: "Guam Code Annotated chapter files (Compiler of Laws index)",
        async run() {
          const url = "https://col.guamcourts.gov/guam-code-annotated/guam-code-annotated";
          const html = (await fetchText(url)).replace(/&nbsp;/g, " ");
          const items = [];
          const parts = html.split(/<a href="#faq\d+">Title (\d+):/);
          for (let i = 1; i < parts.length; i += 2) {
            const title = parts[i];
            for (const m of parts[i + 1].matchAll(/<a href="(\/sites\/default\/files\/[^"]+\.pdf)"[^>]*>(?:<[^>]+>)*([^<]*)/g)) {
              const c = m[2].match(/^\s*(Chapter|Division)\s+([0-9]+[A-Za-z]?(?:\.\d+)?)\s*[:.\-]/i);
              if (!c) continue;
              const ch = c[2];
              const cited = GU_CITED_CHAPTERS.has(`${title}:${ch}`);
              items.push({
                key: `${title} GCA ${c[1]} ${ch} -> ${m[1]}`,
                text: `${title} GCA ${c[1]} ${ch} has a new file (${m[1].split("/").pop()})`,
                url: `https://col.guamcourts.gov${m[1]}`,
                relevant: cited,
                why: "A cited chapter was recompiled; compare it with the cited sections.",
              });
            }
          }
          return items;
        },
      },
      {
        id: "gu-compiled-through",
        label: "Guam Code Annotated \"updated through\" public law (Compiler of Laws)",
        kind: "value",
        async run() {
          const url = "https://col.guamcourts.gov/guam-code-annotated/guam-code-annotated";
          const m = htmlToText(await fetchText(url)).match(/Updated through P\.L\. (\d+-\d+)(?: \(([^)]+)\))?/i);
          return m ? [{ key: `P.L. ${m[1]}`, text: `P.L. ${m[1]}${m[2] ? ` (${m[2]})` : ""}`, url, why: "The Compiler has codified more laws; the chapter and TOCSA checks show which." }] : [];
        },
      },
      {
        id: "gu-tocsa",
        label: "Guam Table of Code Sections Affected (latest edition)",
        kind: "value",
        async run() {
          const url = "https://col.guamcourts.gov/guam-code-annotated/table-code-sections-affected";
          const all = [...(await fetchText(url)).matchAll(/href="(\/sites\/default\/files\/TOCSA%20(\d+)-(\d+)\.pdf)"/g)];
          if (!all.length) return [];
          const last = all.reduce((a, b) => (Number(b[2]) * 10000 + Number(b[3]) > Number(a[2]) * 10000 + Number(a[3]) ? b : a));
          return [{ key: `TOCSA ${last[2]}-${last[3]}`, text: `TOCSA through P.L. ${last[2]}-${last[3]}`, url: `https://col.guamcourts.gov${last[1]}`, why: "New entries: look for cited sections (it runs ahead of recompiled chapters)." }];
        },
      },
      {
        id: "gu-public-laws",
        label: "Guam public laws (Legislature)",
        async run() {
          const url = "https://guamlegislature.gov/public-laws/";
          const html = await fetchText(url);
          const links = [...html.matchAll(/<a href="([^"]*\/Public[ %20]+Law[ %20]+\d+-\d+\.pdf)"[^>]*>\s*<strong>\s*Public Law (\d+)-(\d+)\s*<\/strong>\s*<\/a>/gi)];
          const items = [];
          links.forEach((m, i) => {
            const end = i + 1 < links.length ? links[i + 1].index : m.index + 6000;
            const text = htmlToText(html.slice(m.index + m[0].length, end));
            const title = text.split(/\b\d+-\d+ \((?:COR|LS|EC)\)/)[0].trim();
            const status = [...text.matchAll(/(SIGNED|LAPSED|OVERRIDDEN)[^:]*:\s*(\d{1,2}\/\d{1,2}\/\d{2})/gi)].pop();
            const chapters = new Set();
            for (const c of title.matchAll(/CHAPTERS? ([\dA-Z.,\s&AND]+?)(?:,|\s)(?:[^.;]*?)TITLE (\d+[A-Z]?),? GUAM CODE ANNOTATED/gi))
              for (const n of c[1].match(/\d+[A-Z]?(?:\.\d+)?/g) || []) chapters.add(`${c[2]}:${n}`);
            const hit = [...chapters].filter((k) => GU_CITED_CHAPTERS.has(k));
            const t = title.length > 300 ? `${title.slice(0, 300)}...` : title;
            items.push({
              key: `P.L. ${m[2]}-${m[3]}`,
              text: `P.L. ${m[2]}-${m[3]}${status ? ` (${status[1].toLowerCase()} ${status[2]})` : ""}: ${t}`,
              url: new URL(m[1], url).href,
              relevant: hit.length > 0 || LANDLORD_TENANT_WORDS.test(title),
              why: hit.length ? `It names cited chapter(s) ${hit.map((k) => k.replace(":", " GCA Ch. ")).join(", ")}.` : "Its title names a landlord-tenant subject.",
            });
          });
          return items;
        },
      },
    ],
    cfrChecks: FEDERAL_CFR_CHECKS,
    federalStatuteChecks: FEDERAL_STATUTE_CHECKS,
    manualRecheckItems: [
      {
        id: "gu-rules-and-register",
        label:
          "Guam Administrative Rules and Regulations the citations cite (col.guamcourts.gov, 254 rule PDFs with irregular names, not mapped to the cited rule sections): check for re-issued files, and for new rules approved by public law that the public-law check did not flag",
        clauseIds: [],
      },
    ],
  },
  VI: {
    // U.S. Virgin Islands (added 2026-11-21). LegiScan has no VI bills and the
    // V.I. Code is only on Lexis, so the watch reads the Legislature's bill
    // tracker (billtracking.legvi.org): its CSV export lists every bill of the
    // current Legislature with its act number once passed. A new act is
    // flagged when its title names a cited section (titles often say "title
    // 28 Virgin Islands Code, ... section 752") or a landlord-tenant subject.
    // Act numbers run on across Legislatures (the 36th began at 8982), so a
    // new Legislature's acts are new keys too. Act text is scanned PDF, so
    // nothing reads the act itself. Keys are "28 V.I.C. § 752".
    legiscanSections: false,
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^(\d+[A-Z]?) V\.I\.C\. § (\d+[a-z]?)/);
        if (m) out.push(`${m[1]} V.I.C. § ${m[2]}`);
      }
      return [...new Set(out)];
    },
    sourceChecks: [
      {
        id: "vi-acts",
        label: "Virgin Islands bills and acts (Legislature bill tracker)",
        // Bill detail pages are numbered in one increasing sequence
        // (bill_detail/<n>/; other documents share it, so there are gaps).
        // Each run reads the pages above the highest one seen, until 25 empty
        // ones in a row; a bill whose subject names a cited section or a
        // landlord-tenant subject is followed until it is enacted, and its
        // enactment is the finding. (The site's CSV export can't be used: it
        // returns whatever search was last run on the server.)
        async run({ sectionMap, memory }) {
          memory.next ||= VI_SEED.next;
          memory.following ||= [...VI_SEED.following];
          const items = [];
          const record = (doc, bill) => {
            const rel = viRelevance(bill.subject, sectionMap);
            const enacted = Boolean(bill.enacted);
            if (rel.relevant && !enacted && !memory.following.includes(doc)) memory.following.push(doc);
            if (enacted) memory.following = memory.following.filter((d) => d !== doc);
            items.push({
              key: enacted ? `Act ${bill.act || `of bill ${bill.bill}`}` : `bill ${bill.bill || doc} pending`,
              text: `${enacted ? `Act ${bill.act || "(no number yet)"}, enacted ${bill.enacted}` : "Pending"} (Bill ${bill.bill || "?"}): ${bill.subject.length > 300 ? `${bill.subject.slice(0, 300)}...` : bill.subject}`,
              url: `https://billtracking.legvi.org/bill_detail/${doc}/`,
              clauseIds: rel.clauseIds,
              relevant: enacted && rel.relevant,
              why: rel.why,
            });
          };
          // Bills already followed, until enacted.
          for (const doc of [...memory.following]) {
            const bill = viBill(await fetchText(`https://billtracking.legvi.org/bill_detail/${doc}/`, { allow404: true }));
            if (bill) record(doc, bill);
          }
          // New pages.
          let empty = 0;
          let n = memory.next;
          while (empty < 25 && n < memory.next + 400) {
            const bill = viBill(await fetchText(`https://billtracking.legvi.org/bill_detail/${n}/`, { allow404: true }));
            if (bill && bill.subject) {
              empty = 0;
              record(n, bill);
              memory.highest = n;
            } else empty++;
            n++;
          }
          memory.next = (memory.highest || memory.next - 1) + 1;
          // A run that read nothing at all is still a successful run.
          if (!items.length) items.push({ key: `checked to ${memory.next - 1}`, text: `no new bills (checked to page ${memory.next - 1})`, relevant: false });
          return items;
        },
      },
      {
        id: "vi-bill-36-0022",
        label: "Bill 36-0022 (28 V.I.C. § 752 notice periods), latest action",
        kind: "value",
        async run() {
          const url = "https://billtracking.legvi.org/bill_detail/36748/";
          const html = await fetchText(url);
          const rows = [...html.matchAll(/<td[^>]*status-cell">([\s\S]*?)<\/td>\s*<td[^>]*date-cell">([\s\S]*?)<\/td>\s*<td[^>]*committee-cell">([\s\S]*?)<\/td>\s*<td[^>]*description-cell">([\s\S]*?)<\/td>/g)]
            .map((m) => m.slice(1).map(htmlToText).filter(Boolean).join(", "));
          // The history table isn't in date order; report the latest-dated row.
          const dated = (r) => { const d = r.match(/(\d{2})-(\d{2})-(\d{4})/); return d ? `${d[3]}${d[1]}${d[2]}` : ""; };
          const last = rows.reduce((a, b) => (dated(b) >= dated(a) ? b : a), rows[0] || "");
          return rows.length ? [{ key: `${rows.length} actions; latest: ${last}`, text: `${rows.length} actions; latest: ${last}`, url, why: "If it moved out of committee or passed, re-read the rows citing 28 V.I.C. § 752 (`default-by-tenant`, `edu-rent-increase-notice-vi`)." }] : [];
        },
      },
      {
        id: "vi-legislature",
        label: "Virgin Islands Legislature in session (bill tracker home page)",
        kind: "value",
        async run() {
          const url = "https://billtracking.legvi.org/";
          const m = htmlToText(await fetchText(url)).match(/(\d+)(?:st|nd|rd|th) Legislature of (?:the )?United States Virgin Islands/i);
          return m ? [{ key: `${m[1]}th Legislature`, text: `${m[1]}th Legislature`, url, why: "A new Legislature: check that the CSV export now lists its bills, and that the previous Legislature's last acts were all seen." }] : [];
        },
      },
    ],
    cfrChecks: FEDERAL_CFR_CHECKS,
    federalStatuteChecks: FEDERAL_STATUTE_CHECKS,
    manualRecheckItems: [
      {
        id: "vi-code-and-rules",
        label:
          "Virgin Islands sources the bill tracker can't show (VI log §10): the V.I. Code text on Lexis (acts are scanned PDFs), the 1947 rent-control emergency (28 V.I.C. §§ 831-846), emergency rent freezes (23 V.I.C. § 1005(g)(10)), new International Code editions (29 V.I.C. §§ 292(d), 292a), the V.I. Rules and Regulations and the Superior Court rules. Check for changes since the last look",
        clauseIds: ["default-by-tenant", "edu-rent-control-vi", "rent-increase-midterm-ky", "fire-safety-grilling", "edu-rent-increase-notice-vi"],
      },
    ],
  },
  AS: {
    // American Samoa (added 2026-11-21). LegiScan has no American Samoa bills
    // and the Government publishes no Code (the Bar Association's compilation
    // is current to August 2021), so the watch reads the Secretary of American
    // Samoa (osas.as, a Wix site) and the Governor's pages
    // (americansamoa.gov), plain page reads only. A Wix page embeds its
    // table's record count and first 12 rows in the HTML (wix-warmup-data), so
    // the public-law check reports a higher count (open the page for the new
    // laws) and any new embedded row. The A.S.A.C. 2024 page embeds only
    // Titles 2-20, so its row count is watched and the cited titles (25, 26,
    // 27, 37, 43) are a manual item. A new
    // Legislature shows up as a new page in the site map; add its page to
    // AS_LAW_PAGES below.
    legiscanSections: false,
    sectionPattern: /A\.S\.C\.A\. § \d+\.\d+/g,
    sourceChecks: [
      {
        id: "as-public-laws",
        label: "American Samoa public laws (osas.as)",
        async run() {
          const AS_LAW_PAGES = { "39th": "https://www.osas.as/39th" };
          const titles = /\b(43\.14|Title 43|37\.\d|Title 37|27\.04|27\.09|Title 2[567]|2[567]\.\d)/i;
          const items = [];
          for (const [leg, url] of Object.entries(AS_LAW_PAGES)) {
            const { total, records } = wixWarmup(await fetchText(url));
            if (total === null) throw new Error(`${url}: no record count in the page (has the page changed?)`);
            items.push({ key: `${leg} count ${total}`, text: `${leg} Legislature: ${total} public law(s) posted`, url, why: "More laws are posted than last month; open the page and check the new ones." });
            for (const d of records) {
              const no = d.publicLawNo || d.title_fld;
              if (!no) continue;
              const about = `${d.aSCA || ""} ${d.summary || ""}`.trim();
              const file = wixFileName(d.document);
              items.push({
                key: no,
                text: `${no} (approved ${d.dateApproved || "?"}, ${d.senateHouseBillNo || "no bill no."}): ${about || `no summary posted; file ${file}`}`,
                url,
                relevant: !about || titles.test(about) || LANDLORD_TENANT_WORDS.test(about),
                why: about ? "It names a title or subject the library relies on." : "No summary is posted; open the PDF to see what it changes.",
              });
            }
          }
          return items;
        },
      },
      {
        id: "as-site-pages",
        label: "New pages on osas.as (a new Legislature's laws, a new code edition)",
        async run() {
          const xml = await fetchText("https://www.osas.as/pages-sitemap.xml");
          return [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => ({ key: m[1], text: m[1], url: m[1], why: "A new page; if it lists a new Legislature's public laws, add it to the AS public-law check." }));
        },
      },
      {
        id: "as-asac-2024",
        label: "American Samoa Administrative Code, 2024 edition (osas.as/asac-2024)",
        async run() {
          const url = "https://www.osas.as/asac-2024";
          const { total, records } = wixWarmup(await fetchText(url));
          const items = records.filter((d) => d.title).map((d) => {
            const file = wixFileName(d.document);
            return {
              key: `${d.title}|${d.url}|${wixFileName(d.document)}`,
              text: `${d.title.replace(/\s+/g, " ")}: online research "${d.url}", file ${file}`,
              url,
              // The page embeds only the first 12 rows by title (Titles 2-20),
              // none of them cited; recorded quietly, the count is the signal
              // and the cited titles are a manual item.
              relevant: false,
            };
          });
          if (total !== null) items.push({ key: `count ${total}`, text: `${total} rows in the A.S.A.C. table`, url, why: "Rows were added or removed." });
          return items;
        },
      },
      {
        id: "as-executive-orders",
        label: "Governor's executive orders naming a disaster or emergency (americansamoa.gov)",
        async run() {
          const url = "https://www.americansamoa.gov/executiveorders";
          return htmlToLines(await fetchText(url)).replace(/\u200b/g, "").split("\n")
            .filter((l) => /disaster|emergenc/i.test(l) && l.length < 400)
            .map((l) => ({ key: l, text: l, url, why: "A disaster declaration under A.S.C.A. § 26.0105 starts the § 27.0903 rent cap." }));
        },
      },
      {
        id: "as-declarations",
        label: "Governor's declarations (americansamoa.gov)",
        async run() {
          const url = "https://www.americansamoa.gov/declarations";
          return [...htmlToLines(await fetchText(url)).replace(/\u200b/g, "").matchAll(/^\s*((?:[A-Z][a-z]+ Amendment to )?Declaration[^\n]*?)\s*-\s*(\d{2}\/\d{2}\/\d{4})\s*$/gm)]
            .map((m) => ({ key: `${m[1]} - ${m[2]}`, text: `${m[1]} (${m[2]})`, url, why: "Check whether it is a disaster declaration that starts the § 27.0903 rent cap." }));
        },
      },
      {
        id: "as-rule-notices",
        label: "Rulemaking notices (osas.as feed)",
        async run() {
          const xml = await fetchText("https://www.osas.as/blog-feed.xml");
          return [...xml.matchAll(/<item>([\s\S]*?)<\/item>/g)].map((m) => {
            const title = htmlToText(((m[1].match(/<title>([\s\S]*?)<\/title>/) || [])[1] || "").replace(/<!\[CDATA\[|\]\]>/g, ""));
            const link = ((m[1].match(/<link>([\s\S]*?)<\/link>/) || [])[1] || "").trim();
            const date = ((m[1].match(/<pubDate>([\s\S]*?)<\/pubDate>/) || [])[1] || "").trim();
            return { key: link || title, text: `${title}${date ? ` (${date})` : ""}`, url: link, relevant: /Title\s+(25|26|27|37|43)\b/i.test(title) || LANDLORD_TENANT_WORDS.test(title), why: "A rule change in a title the library cites." };
          });
        },
      },
      {
        id: "as-asbar-code",
        label: "Bar Association A.S.C.A. compilation date (asbar.org)",
        kind: "value",
        async run() {
          const url = "https://asbar.org/wp-content/uploads/2022/01/TitleASBAHTML-1.html";
          const m = htmlToText(await fetchText(url)).match(/A\.S\.C\.A\. Titles \(Updated: ([A-Za-z]+ \d{4})\)/);
          return m ? [{ key: m[1], text: m[1], url, why: "A new compilation of the Code: re-read the cited sections." }] : [];
        },
      },
    ],
    cfrChecks: FEDERAL_CFR_CHECKS,
    federalStatuteChecks: FEDERAL_STATUTE_CHECKS,
    manualRecheckItems: [
      {
        id: "as-asac-cited-titles",
        label:
          "A.S.A.C. 2024 edition titles the library cites (osas.as/asac-2024: Titles 25, 26, 27, 37 and 43, PDFs dated Oct. 2024 and, for Title 25, amended 7-28-2025): the page's plain HTML shows only Titles 2-20, so open it and check whether any cited title has a newer file, and whether \"Online Research\" has gone live",
        clauseIds: [],
      },
    ],
  },
  MP: {
    // Northern Mariana Islands (added 2026-11-21). LegiScan has no CNMI bills,
    // so the watch reads the Law Revision Commission (cnmilaw.gov) directly:
    // its Code Update Table lists every public-law section and the CMC
    // section it was codified at, which is matched against the cited
    // sections; its public-law lists are scanned for landlord-tenant titles
    // (laws not codified, or on sections not yet cited). Keys are "4 CMC §
    // 5142" (title, section; subsection dropped). NMIAC rules, the Governor's
    // emergency orders (governor.cnmi.gov refuses automated requests) and the
    // Commonwealth Register are left to the manual items below.
    legiscanSections: false,
    extractSections(text) {
      const out = [];
      for (const part of text.split(";").map((p) => p.trim()).filter(Boolean)) {
        const m = part.match(/^(\d+) CMC § (\d+)/);
        if (m) out.push(`${m[1]} CMC § ${m[2]}`);
      }
      return [...new Set(out)];
    },
    sourceChecks: [
      {
        id: "mp-update-table",
        label: "CNMI Code Update Table (cnmilaw.gov)",
        async run({ sectionMap }) {
          const url = "https://cnmilaw.gov/update-table";
          const html = await fetchText(url);
          const items = [];
          // Ranges the library relies on as a whole, cited or not: the
          // Commercial Lease and Holdover Tenancy chapters (2 CMC Div. 4) and
          // the Residential Landlord and Tenant Act (4 CMC §§ 5101-5173).
          const watched = [[2, 40101, 40299], [4, 5101, 5199]];
          for (const row of tableRows(html)) {
            if (row.length < 4 || !/^PL \d+-\d+/.test(row[0].text)) continue;
            const [pl, sec, at, date, note] = row.map((c) => c.text);
            const m = at.match(/^(\d+) CMC §+ ?(\d+)(?:\s*-\s*(\d+))?/);
            const keys = [];
            let inWatched = false;
            if (m) {
              const t = Number(m[1]);
              const a = Number(m[2]);
              const b = m[3] ? Number(m[3]) : a;
              for (let n = a; n <= Math.min(b, a + 500); n++) keys.push(`${t} CMC § ${n}`);
              inWatched = watched.some(([wt, lo, hi]) => wt === t && b >= lo && a <= hi);
            }
            const clauseIds = idsFor(sectionMap, keys);
            items.push({
              key: `${pl} ${sec} -> ${at}`,
              text: `${pl} ${sec} codified at ${at} (${note || "no note"}, ${date})`,
              url,
              clauseIds,
              relevant: clauseIds.size > 0 || inWatched,
              why: clauseIds.size ? "A cited section was amended, added or repealed." : inWatched ? "In a chapter the library relies on." : "",
            });
          }
          return items;
        },
      },
      {
        id: "mp-public-laws",
        label: "CNMI public laws (cnmilaw.gov)",
        async run() {
          // The Nth Legislature sits from January of odd year 2025 + 2(N-24);
          // read the one before and after too, so a new Legislature's first
          // laws are never missed.
          const year = new Date().getUTCFullYear();
          const n = 24 + Math.floor((year - 2025) / 2);
          const items = [];
          for (const leg of [n - 1, n, n + 1]) {
            const url = `https://cnmilaw.gov/documents?type=public_law&leg=${leg}`;
            const html = await fetchText(url, { allow404: true });
            for (const row of tableRows(html)) {
              const num = row[0]?.text.match(/^PL (\d+-\d+)$/);
              if (!num || row.length < 2) continue;
              const title = row[1].text;
              const date = row.find((c) => /^\d{4}-\d{2}-\d{2}$/.test(c.text))?.text || "";
              items.push({
                key: `PL ${num[1]}`,
                text: `PL ${num[1]}${date ? ` (${date})` : ""}: ${title.length > 300 ? `${title.slice(0, 300)}...` : title}`,
                url: row[0].hrefs[0] || url,
                relevant: LANDLORD_TENANT_WORDS.test(title),
                why: "Its title names a landlord-tenant subject.",
              });
            }
          }
          return items;
        },
      },
      {
        id: "mp-update-table-archive",
        label: "CNMI historical Code Update Table (archived PDF) last-updated date",
        kind: "value",
        async run() {
          const url = "https://cnmilaw.gov/update-table";
          const m = htmlToText(await fetchText(url)).match(/Last updated ([A-Z][a-z]+ \d{1,2}, \d{4})/);
          return m ? [{ key: m[1], text: m[1], url, why: "The archived table was revised; skim it for cited sections." }] : [];
        },
      },
    ],
    cfrChecks: FEDERAL_CFR_CHECKS,
    federalStatuteChecks: FEDERAL_STATUTE_CHECKS,
    manualRecheckItems: [
      {
        id: "mp-emergency-orders",
        label:
          "The Governor's price-freeze and emergency orders (governor.cnmi.gov refuses automated requests; 4 CMC § 5142; a significant-emergency declaration lapses after 30 days unless renewed, 1 CMC § 20144(g)(2)). Check whether a declaration or price freeze is in force or has lapsed, and update the rent rows that state the freeze",
        clauseIds: ["rent-increase-midterm-mp", "rent-escalation-mp", "edu-rent-control-mp", "edu-rent-increase-notice-mp"],
      },
      {
        id: "mp-register-rules",
        label:
          "Commonwealth Register issues since the last check (cnmilaw.gov, Register by Year): proposed and adopted amendments to the NMIAC rules the citations cite (housing voucher rules, NMIAC ch. 100-80 and 100-90; business license fees, ch. 155-10.1)",
        clauseIds: ["edu-voucher-lease-move-out-mp", "government-fee-reimbursement-mp", "edu-subsidy-habitability-proration-mp"],
      },
    ],
  },
};

// Monthly schedule (2026-09-29; LegiScan's free tier drops to 10,000 queries
// a month on 2026-10-01). States run in the order they were added: the Nth
// state runs on day ((N-1) % 28) + 1 of the month, so no day past the 28th is
// used and every month has every day. When states share a day (the 29th state
// onward), each later cycle runs an hour later: hour 13 + floor((N-1) / 28)
// UTC. Add a new state to the END of this list and give its workflow the cron
// that cronFor() returns; checkConfigIds.js fails if a workflow doesn't match.
const SCHEDULE_ORDER = [
  "CO", "WY", "KS", "NE", "MN", "ND", "SD", "OH", "CA", "NV", "TX", "NJ", "FL", "AZ",
  "GA", "NC", "SC", "TN", "VA", "AL", "PA", "UT", "IL", "ID", "MO", "IN", "OK", "MI",
  "IA", "NM", "MT", "NY", "WI", "WA", "OR", "KY", "WV", "MD",
  "MA", "CT", "RI", "NH", "ME", "VT", "DE", "AK", "HI", "LA", "AR", "MS", "DC",
  "PR", "GU", "VI", "AS", "MP", // territories (2026-11-21): official-source checks, no LegiScan sections
];
function cronFor(code) {
  const n = SCHEDULE_ORDER.indexOf(code);
  if (n < 0) throw new Error(`${code} is not in SCHEDULE_ORDER`);
  // Every other month (Taylor, 2026-12-16: the free LegiScan limit): the odd
  // numbered states in January, March..., the even ones in February, April...
  // The territories use no LegiScan sections and stay monthly.
  const months = STATE_CONFIG[code]?.legiscanSections === false ? "*" : n % 2 ? "2-12/2" : "1-11/2";
  return `0 ${13 + Math.floor(n / 28)} ${(n % 28) + 1} ${months} *`;
}

module.exports = { STATE_NAMES, STATE_CONFIG, SCHEDULE_ORDER, cronFor };
