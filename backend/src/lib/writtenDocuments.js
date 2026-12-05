// Help writing the landlord's own documents (Taylor, 2026-11-30; built
// 2026-12-05, Colorado first): for a "Give the tenant" item the law has the
// landlord write themselves, the app asks the questions the statute's contents
// list needs, fills what the property and lease already store, and makes the
// document to print and sign. Each writer is read from its statute; the text
// follows the statute's words where it prescribes them. A Yes/No starts blank.
//
// A question: { key, type: "yesno" | "text", label, help?, showIf?: { key, is } }.

const RADON_WARNING = [
  "The Colorado Department of Public Health and Environment strongly recommends that ALL tenants have an indoor radon test performed before leasing residential real property and recommends having the radon levels mitigated if elevated radon concentrations are found. Elevated radon concentrations can be reduced by a radon mitigation professional.",
  "Residential real property may present exposure to dangerous levels of indoor radon gas that may place the occupants at risk of developing radon-induced lung cancer. Radon, a Class A human carcinogen, is the leading cause of lung cancer in nonsmokers and the second leading cause of lung cancer overall. A landlord is required to provide the tenant with any known information on radon test results of the residential real property.",
];

// Programs where a government source subsidizes the home (factCatalog's programHousing).
const SUBSIDY_PROGRAMS = ["VOUCHER", "PROJECT_SUBSIDY", "LIHTC"];

const WRITERS = {
  // C.R.S. § 38-12-803(2): before signing, in a document the tenant signs to
  // acknowledge receipt: the warning statement in bold, the landlord's
  // knowledge of radon (tests, current records, concentrations and
  // mitigation, any system), and CDPHE's most recent radon brochure.
  "radon-disclosure-co": {
    title: "Radon Disclosure",
    cite: "C.R.S. § 38-12-803",
    questions: [
      { key: "tested", type: "yesno", label: "Has the property been tested for radon, as far as you know?" },
      { key: "tests", type: "text", label: "The tests: when, where in the home, who did them, and the results (in picocuries per liter)", showIf: { key: "tested", is: true } },
      { key: "mitigated", type: "yesno", label: "Has radon mitigation or remediation been done?" },
      { key: "mitigation", type: "text", label: "What was done, by whom and when, and any test results after it", showIf: { key: "mitigated", is: true } },
      { key: "system", type: "yesno", label: "Is a radon mitigation system installed?" },
      { key: "systemDescription", type: "text", label: "The system: what it is, where it is, who installed it and when, and its documentation", showIf: { key: "system", is: true } },
      { key: "recordsAttached", type: "yesno", label: "Are you attaching the most current radon records and reports?", help: "The law has you give the most current records and reports you have. The radon file kept on the property is offered under this item.", showIf: { key: "tested", is: true } },
      { key: "brochureAttached", type: "yesno", label: "Are you attaching a copy of the Colorado Department of Public Health and Environment's most recent radon brochure for real estate transactions?", help: "The law requires it with the disclosure." },
    ],
    warnings(answers) {
      const w = [];
      if (answers.tested === true && answers.recordsAttached === false) w.push("The law has you give the most current records and reports of radon concentrations you have.");
      if (answers.brochureAttached === false) w.push("The law has you give a copy of CDPHE's most recent radon brochure with the disclosure.");
      return w;
    },
    render(answers) {
      const yn = (v, yes, no) => (v === true ? yes : v === false ? no : "________");
      const attached = [answers.recordsAttached === true && "The most current radon records and reports for the property", answers.brochureAttached === true && "The Colorado Department of Public Health and Environment's most recent radon brochure for real estate transactions"].filter(Boolean);
      return [
        { text: "Before signing the lease, Landlord discloses the following about radon at the Property." },
        { heading: "Radon warning statement" },
        ...RADON_WARNING.map((text) => ({ text, bold: true })),
        { heading: "What Landlord knows about radon at the Property" },
        { text: `Radon testing: ${yn(answers.tested, "The property has been tested for radon.", "Landlord knows of no radon test of the property.")}` },
        ...(answers.tested === true ? [{ text: `The tests and their results: ${answers.tests || "________"}` }] : []),
        { text: `Mitigation or remediation: ${yn(answers.mitigated, `Done. ${answers.mitigation || "________"}`, "Landlord knows of no radon mitigation or remediation at the property.")}` },
        { text: `Radon mitigation system: ${yn(answers.system, `Installed. ${answers.systemDescription || "________"}`, "Landlord knows of no radon mitigation system at the property.")}` },
        { heading: "Given with this disclosure" },
        { text: attached.length ? attached.map((a) => `- ${a}`).join("\n") : "Nothing." },
        { heading: "Tenant's acknowledgment" },
        { text: "By signing below, Tenant acknowledges receiving this disclosure and the documents listed above before signing the lease." },
      ];
    },
  },

  // C.R.S. § 38-12-506: for a single-family home with no government subsidy,
  // a written agreement, separate from the lease, signed, made in good faith
  // and supported by adequate consideration, for specific repairs and
  // maintenance the tenant has the skills to do; never work that would
  // endanger the tenant's health or safety.
  "tenant-repair-agreement-co": {
    title: "Tenant Repair and Maintenance Agreement",
    cite: "C.R.S. § 38-12-506",
    questions: [
      { key: "tasks", type: "text", label: "The specific repairs, maintenance tasks, alterations or remodeling the tenant will do", help: "List each one. Nothing that would endanger the tenant's health or safety." },
      { key: "consideration", type: "text", label: "What the tenant gets in return", help: "The law requires adequate consideration, such as a set rent reduction, payment for materials and labor, or another real benefit. Write the amount or terms." },
      { key: "skills", type: "text", label: "The tenant's skills or experience for this work", help: "The law requires that the tenant have the skills the work needs." },
      { key: "safe", type: "yesno", label: "Can the tenant do all of this work without endangering their health or safety?", help: "The law bars an agreement for work that would endanger the tenant's health or safety." },
    ],
    warnings(answers, { property }) {
      const w = [];
      const facts = property?.facts || {};
      if (facts.propertyType && facts.propertyType !== "SINGLE_FAMILY") w.push("Colorado allows this agreement only for a single-family residence; the property's type says otherwise.");
      if ((facts.programHousing || []).some((p) => SUBSIDY_PROGRAMS.includes(p))) w.push("Colorado allows this agreement only where the landlord receives no subsidy from any government source; the property's program answer says it's subsidized.");
      if (answers.safe === false) w.push("The law bars an agreement for work that would endanger the tenant's health or safety. Take that work out.");
      return w;
    },
    render(answers) {
      return [
        { text: "This agreement is separate from the lease. Landlord and Tenant enter into it in good faith." },
        { heading: "The work" },
        { text: `Tenant agrees to perform the following specific repairs, maintenance tasks, alterations or remodeling at the Property: ${answers.tasks || "________"}` },
        { heading: "What Tenant receives" },
        { text: `In return, Landlord will provide: ${answers.consideration || "________"}` },
        { heading: "Tenant's skills" },
        { text: `Tenant has the skills to perform this work: ${answers.skills || "________"}` },
        { heading: "Safety" },
        { text: "This agreement does not cover any work that would endanger Tenant's health or safety. Tenant does not have to do, and Landlord will not ask Tenant to do, any such work." },
        { heading: "Effect" },
        { text: "To the extent the work above relates to a condition the law requires for a home to be habitable, Tenant takes on the obligation for it, as C.R.S. § 38-12-506(2) provides. Everything else about the Property's habitability remains Landlord's responsibility." },
      ];
    },
  },
};

const writerFor = (documentId) => (Object.hasOwn(WRITERS, documentId) ? WRITERS[documentId] : null);
const shown = (q, answers) => !q.showIf || answers[q.showIf.key] === q.showIf.is;

// Clean a save; returns { answers } or { error }.
function normalizeAnswers(writer, body = {}, current = {}) {
  const answers = { ...current };
  for (const q of writer.questions) {
    if (body[q.key] === undefined) continue;
    const v = body[q.key] === "" ? null : body[q.key];
    if (v !== null && q.type === "yesno" && typeof v !== "boolean") return { error: `${q.key} must be true, false or blank` };
    answers[q.key] = v === null ? null : q.type === "text" ? String(v).trim().slice(0, 4000) || null : v;
  }
  return { answers };
}

function answersLeft(writer, answers = {}) {
  return writer.questions.filter((q) => shown(q, answers) && (answers[q.key] == null || answers[q.key] === "")).map((q) => q.key);
}

function writtenView(writer, answers = {}, ctx = {}) {
  return {
    title: writer.title,
    questions: writer.questions.map((q) => ({ ...q, shown: shown(q, answers) })),
    answers,
    left: answersLeft(writer, answers),
    warnings: writer.warnings ? writer.warnings(answers, ctx) : [],
    paragraphs: writer.render(answers, ctx),
  };
}

module.exports = { WRITERS, writerFor, normalizeAnswers, answersLeft, writtenView };
