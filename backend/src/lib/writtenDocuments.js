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

  // C.R.S. § 40-10.1-805(2), (4)(b) (read 2026-12-05 from the official 2026
  // C.R.S.): a property owner with tenants issues each tenant "a written
  // document containing any applicable parking regulations before the
  // regulations are adopted or amended or before the person agrees to be a
  // tenant"; where vehicles may be immobilized, (4)(a)(II) also needs notice
  // that a vehicle parked in violation "is subject to immobilization at the
  // vehicle owner's expense". The Parking card's answers fill what they can.
  "parking-rules-co": {
    title: "Parking Regulations",
    cite: "C.R.S. § 40-10.1-805",
    questions: [
      { key: "rules", type: "text", label: "The parking rules", help: "Each rule tenants, occupants and guests must follow: where and when vehicles may park, which vehicles are allowed, permits or tags, snow removal and the like. What the Parking card already says about spaces and guest parking is filled in for you." },
      { key: "boot", type: "yesno", label: "Can a vehicle parked against these rules be booted (immobilized)?", help: "If so, the law has the document say the vehicle is subject to immobilization at the owner's expense." },
      { key: "tow", type: "yesno", label: "Can a vehicle parked against these rules be towed?" },
      { key: "change", type: "yesno", label: "Does this change parking rules the tenant already has?", help: "New or changed rules go to every tenant before they take effect." },
      { key: "effectiveOn", type: "text", label: "When the changed rules take effect", showIf: { key: "change", is: true } },
    ],
    warnings(answers, { property }) {
      const w = [];
      if (answers.change === true) w.push("Give this to every tenant at the property before the changed rules take effect.");
      if (property?.facts?.enforcesParkingRules === false && (answers.boot === true || answers.tow === true)) w.push("The property's Parking card says you don't enforce parking or towing rules.");
      return w;
    },
    render(answers, { property, lease }) {
      const f = property?.facts || {};
      const lf = lease?.facts || {};
      const types = { GARAGE: "a garage", DRIVEWAY: "a driveway", ASSIGNED: "assigned spaces", LOT: "a parking lot", STREET: "street parking" };
      const facts = [];
      const kinds = (f.parkingTypes || []).filter((t) => types[t]).map((t) => types[t]);
      if (kinds.length) facts.push(`Parking at the Property: ${kinds.join(", ")}${typeof f.parkingSpaces === "number" ? `, ${f.parkingSpaces} space${f.parkingSpaces === 1 ? "" : "s"} in all` : ""}.`);
      if (typeof lf.parkingAssigned === "number") facts.push(`Spaces assigned to Tenant: ${lf.parkingAssigned}${lf.parkingSpaceNumbers ? ` (${lf.parkingSpaceNumbers})` : ""}. Tenant and occupants park only there.`);
      if (f.guestParking === false) facts.push("There is no parking for guests at the Property.");
      if (f.guestParking === true) facts.push(`Guests may park ${f.guestParkingWhere || "only where marked for guests"}${f.guestParkingLimits && !/^none$/i.test(f.guestParkingLimits.trim()) ? `; limits: ${f.guestParkingLimits}` : ""}.`);
      const consequences = [answers.boot === true && "immobilization (booting)", answers.tow === true && "towing"].filter(Boolean);
      return [
        { text: answers.change === true ? `These parking regulations replace the parking regulations given earlier. They take effect on ${answers.effectiveOn || "________"}.` : "Landlord gives Tenant these parking regulations before Tenant agrees to rent the Property. They apply to Tenant, every occupant and their guests." },
        ...(facts.length ? [{ heading: "Parking at the Property" }, ...facts.map((text) => ({ text }))] : []),
        { heading: "Parking rules" },
        { text: answers.rules || "________" },
        ...(consequences.length
          ? [
              { heading: "Vehicles parked against these rules" },
              ...(answers.boot === true ? [{ text: "A vehicle parked in violation of these regulations is subject to immobilization at the vehicle owner's expense.", bold: true }] : []),
              ...(answers.tow === true ? [{ text: "A vehicle parked in violation of these regulations may be towed at the vehicle owner's expense, as the law allows." }] : []),
            ]
          : []),
        { heading: "Tenant's acknowledgment" },
        { text: "By signing below, Tenant acknowledges receiving these parking regulations." },
      ];
    },
  },
  // 12 V.S.A. § 4932(c)(3) (read 2026-12-05 from legislature.vermont.gov):
  // "Upon receipt of the complaint, the owner of the mortgaged property shall
  // notify each tenant who enters into a residential rental agreement that the
  // premises are the subject of a pending foreclosure action and that, in the
  // event the owner is unable to redeem the premises, the tenant may be
  // required to vacate the premises upon 30 days' notice, or upon such other
  // notice as is required by federal law, whichever is longer."
  "pending-foreclosure-notice-vt": {
    title: "Notice of Pending Foreclosure",
    cite: "12 V.S.A. § 4932(c)(3)",
    questions: [
      { key: "court", type: "text", label: "The court and docket number of the foreclosure action", help: "From the complaint you were served. Optional, but it lets the tenant follow the case." },
      { key: "servedOn", type: "text", label: "When you received the complaint" },
    ],
    warnings() {
      return ["Give this to each tenant who enters into a rental agreement while the foreclosure is pending, and keep a copy."];
    },
    render(answers) {
      return [
        { text: "Landlord notifies Tenant that the Property is the subject of a pending foreclosure action.", bold: true },
        ...(answers.court ? [{ text: `The foreclosure action: ${answers.court}.` }] : []),
        ...(answers.servedOn ? [{ text: `Landlord received the foreclosure complaint on ${answers.servedOn}.` }] : []),
        { text: "If Landlord is unable to redeem the Property, Tenant may be required to vacate the Property upon 30 days' notice, or upon such other notice as is required by federal law, whichever is longer." },
        { heading: "Tenant's acknowledgment" },
        { text: "By signing below, Tenant acknowledges receiving this notice." },
      ];
    },
  },

  // Va. Code § 55.1-1237(A)-(B) (read 2026-12-05 from law.lis.virginia.gov):
  // the landlord of a dwelling unit used as a single-family residence gives
  // the tenant or prospective tenant written notice "that the landlord has
  // received a notice of a mortgage default, mortgage acceleration, or
  // foreclosure sale relative to the loan on the dwelling unit within five
  // business days after written notice from the lender is received"; not
  // needed if the tenant gave the landlord the lender's notice. Without it the
  // tenant may terminate on five business days' written notice.
  "foreclosure-notice-va": {
    title: "Notice of Mortgage Default, Acceleration or Foreclosure Sale",
    cite: "Va. Code § 55.1-1237",
    questions: [
      { key: "kindDefault", type: "yesno", label: "Is it a notice of mortgage default?" },
      { key: "kindAcceleration", type: "yesno", label: "Is it a notice of mortgage acceleration?" },
      { key: "kindSale", type: "yesno", label: "Is it a notice of a foreclosure sale?" },
      { key: "receivedOn", type: "text", label: "When you received the lender's written notice" },
      { key: "saleDetails", type: "text", label: "The sale's date, time and place, if the notice gives them", showIf: { key: "kindSale", is: true } },
    ],
    warnings(answers) {
      const w = ["Give this within five business days after you received the lender's written notice. Without it, the tenant may end the lease on five business days' written notice. It isn't needed if the tenant gave you the lender's notice."];
      if (answers.kindDefault === false && answers.kindAcceleration === false && answers.kindSale === false) w.push("The law asks for this notice only after a lender's notice of default, acceleration or foreclosure sale.");
      return w;
    },
    render(answers) {
      const kinds = [answers.kindDefault === true && "mortgage default", answers.kindAcceleration === true && "mortgage acceleration", answers.kindSale === true && "foreclosure sale"].filter(Boolean);
      const what = kinds.length ? kinds.join(", ").replace(/, ([^,]*)$/, " and $1") : "________";
      return [
        { text: `Landlord notifies Tenant that Landlord has received a written notice of ${what} relative to the loan on the Property${answers.receivedOn ? `, received on ${answers.receivedOn}` : ""}.`, bold: true },
        ...(answers.kindSale === true && answers.saleDetails ? [{ text: `The foreclosure sale: ${answers.saleDetails}.` }] : []),
        { heading: "Tenant's acknowledgment" },
        { text: "By signing below, Tenant acknowledges receiving this notice." },
      ];
    },
  },

  // R.I. Gen. Laws § 34-18-20(d) (read 2026-12-05 from
  // webserver.rilegislature.gov): "A landlord who becomes delinquent on a
  // mortgage securing real estate upon which the dwelling unit is located for
  // a period of one hundred twenty (120) days shall notify the tenant that the
  // property may be subject to foreclosure; and until the foreclosure occurs
  // the tenant must continue to pay rent to the landlord as provided under the
  // rental agreement." The statute says "notify"; writing is the cautious course.
  "foreclosure-notice-ri": {
    title: "Notice That the Property May Be Subject to Foreclosure",
    cite: "R.I. Gen. Laws § 34-18-20(d)",
    questions: [
      { key: "delinquent", type: "yesno", label: "Are you 120 days or more behind on a mortgage on the property?", help: "The law asks for this notice once a mortgage on the property is 120 days delinquent." },
    ],
    warnings(answers) {
      return answers.delinquent === false ? ["The law asks for this notice only once a mortgage on the property is 120 days delinquent."] : [];
    },
    render() {
      return [
        { text: "Landlord notifies Tenant that the Property may be subject to foreclosure.", bold: true },
        { text: "Until a foreclosure occurs, Tenant must continue to pay rent to Landlord as provided under the rental agreement." },
        { heading: "Tenant's acknowledgment" },
        { text: "By signing below, Tenant acknowledges receiving this notice." },
      ];
    },
  },
};

const writerFor =(documentId) => (Object.hasOwn(WRITERS, documentId) ? WRITERS[documentId] : null);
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
