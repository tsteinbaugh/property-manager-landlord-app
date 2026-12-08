// Help writing the landlord's own documents (Taylor, 2026-11-30; built
// 2026-12-05, Colorado first): for a "Give the tenant" item the law has the
// landlord write themselves, the app asks the questions the statute's contents
// list needs, fills what the property and lease already store, and makes the
// document to print and sign. Each writer is read from its statute; the text
// follows the statute's words where it prescribes them. A Yes/No starts blank.
//
// A question: { key, type: "yesno" | "text", label, help?, showIf?: { key, is },
// optional? } (an optional one never counts as left to answer). A writer may
// also have `pending(answers)`: a line the lease page shows, and that keeps the
// item open even once it's recorded as given, until the law's step is done
// (Michigan's e-mail confirmation).

const RADON_WARNING = [
  "The Colorado Department of Public Health and Environment strongly recommends that ALL tenants have an indoor radon test performed before leasing residential real property and recommends having the radon levels mitigated if elevated radon concentrations are found. Elevated radon concentrations can be reduced by a radon mitigation professional.",
  "Residential real property may present exposure to dangerous levels of indoor radon gas that may place the occupants at risk of developing radon-induced lung cancer. Radon, a Class A human carcinogen, is the leading cause of lung cancer in nonsmokers and the second leading cause of lung cancer overall. A landlord is required to provide the tenant with any known information on radon test results of the residential real property.",
];

// Programs where a government source subsidizes the home (factCatalog's programHousing).
const SUBSIDY_PROGRAMS = ["VOUCHER", "PROJECT_SUBSIDY", "LIHTC"];

// Wisconsin's check-in deadline: no earlier than 7 days after the tenancy starts.
const longDay = (d) => d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
function wiMinimumDeadline(lease) {
  if (!lease?.startDate) return null;
  const d = new Date(lease.startDate);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 7));
}

// Michigan's inventory checklist (Mich. Comp. Laws § 554.608): the
// commencement and termination checklists are one identical form (2): the
// statute's notice at the top (4), the unit-wide items it names, the
// landlord's items by room, and other notes. At termination (5) each line
// carries the move-out condition, and the form lists "all the damages he
// claims were caused by the tenant".
const MI_NOTICE = "You should complete this checklist, noting the condition of the rental property, and return it to the landlord within 7 days after obtaining possession of the rental unit. You are also entitled to request and receive a copy of the last termination inventory checklist which shows what claims were chargeable to the last prior tenants.";
const MI_UNIT_WIDE = ["Walls", "Paint", "Ceilings", "Doors", "Windows", "Closets", "Shelves", "Carpeting and floors", "Draperies and window coverings", "Plumbing fixtures", "Electrical fixtures", "Appliances", "Furniture"];
const CONDITION_WORDS = { GOOD: "Good", FAIR: "Fair", POOR: "Poor", MISSING: "Missing", DAMAGED: "Damaged" };
function michiganChecklist({ answers = {}, items = [], termination = null }) {
  const line = "______________________________";
  const byRoom = new Map();
  for (const it of items) byRoom.set(it.room, [...(byRoom.get(it.room) || []), it]);
  const extra = String(answers.extra || "").split("\n").map((x) => x.trim()).filter(Boolean);
  const filled = (it) => {
    const found = termination?.conditionOf?.(it);
    if (!found) return line;
    return [CONDITION_WORDS[found.condition], found.note].filter(Boolean).join(": ") || line;
  };
  const rows = (list) => ({ text: list.map((it) => (typeof it === "string" ? `${it}: ${line}` : `${it.name}: ${filled(it)}`)).join("\n") });
  const shorter = answers.shorter === true ? [{ text: `Landlord and Tenant agreed that Tenant will return this checklist within ${answers.days || "____"} days after obtaining possession.` }] : [];
  return [
    { text: MI_NOTICE, bold: true, size: 12, top: true },
    ...(termination ? [] : shorter),
    { text: termination ? `Condition at the end of the occupancy${termination.inspectedOn ? `, from Landlord's move-out inspection on ${termination.inspectedOn}` : ""}.` : "Note the condition of each item and any damage or defect. Return one completed copy to Landlord and keep the other." },
    { heading: "Throughout the unit" },
    rows(MI_UNIT_WIDE),
    ...[...byRoom.entries()].flatMap(([room, list]) => [{ heading: room }, rows(list)]),
    ...(extra.length ? [{ heading: "Other items owned by Landlord" }, rows(extra)] : []),
    ...(termination
      ? [
          { heading: "Damages Landlord claims were caused by Tenant" },
          { text: termination.claims.length ? termination.claims.map((c) => `- ${c}`).join("\n") : "None." },
        ]
      : []),
    { heading: "Other notes" },
    { text: termination?.notes || `${line}\n${line}\n${line}` },
  ];
}

// The termination checklist from the lease's move-out inspection (§ 554.608(5)).
// `moveIn` is the commencement checklist's record (its answers and the item
// list saved when its PDF was made); `inspection` the move-out inspection with
// its items; `claims` the damages the landlord claims (the settlement's charges).
function michiganTerminationChecklist({ moveInAnswers = {}, specItems = [], inspection, claims = [] }) {
  const key = (it) => `${it.specType}:${it.specId}`;
  const out = new Map((inspection?.items || []).map((i) => [key(i), i]));
  const saved = Array.isArray(moveInAnswers._items) && moveInAnswers._items.length ? moveInAnswers._items : specItems;
  const listed = new Set(saved.map(key));
  // Items added since the move-in checklist are listed too, under their room.
  const items = [...saved, ...(inspection?.items || []).filter((i) => !listed.has(key(i)))];
  const inspectedOn = inspection?.inspectedOn ? new Date(inspection.inspectedOn).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }) : null;
  return {
    title: "Termination Inventory Checklist",
    paragraphs: michiganChecklist({ answers: moveInAnswers, items, termination: { conditionOf: (it) => out.get(key(it)), claims, inspectedOn, notes: inspection?.notes || null } }),
    unrated: (inspection?.items || []).filter((i) => !i.condition).length,
  };
}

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
  // Cal. Civ. Code § 1947.1 (read 2026-12-07 on leginfo.legislature.ca.gov):
  // at a qualifying residential property, off-street parking "shall not be
  // included in any residential rental agreement and shall be subject to a
  // rental agreement addendum or provided in a separate rental agreement"
  // (b)(1); unbundled "for the life of the property" (b)(2); a tenant's
  // failure to pay the parking fee "shall not form the basis of any unlawful
  // detainer action" (d)(1), and after the 45th day unpaid the owner "may
  // revoke that tenant's right to lease that parking spot" (d)(2). Which
  // property qualifies (certificate of occupancy from 2025, 16 or more units,
  // ten counties, (e)(2)) is the landlord's call through the lease's Unbundled
  // Parking clause, which this item follows.
  "parking-agreement-ca": {
    title: "Separate Parking Agreement",
    cite: "Cal. Civ. Code § 1947.1",
    needsClauseKeys: true,
    questions: [
      { key: "spaces", type: "text", label: "The parking space or spaces leased", help: "The space numbers or a description. Filled in from the lease's Parking section when it has them.", optional: true },
      { key: "fee", type: "text", label: "The parking fee and when it's due", help: "For example a monthly amount due with the rent. Filled in from the lease's Parking section when it has it.", optional: true },
      { key: "terms", type: "text", label: "Any other parking terms", help: "Vehicle rules and the like. Optional.", optional: true },
    ],
    warnings(answers, { lease, clauseKeys = [] }) {
      const w = [];
      const inLease = ["assigned-parking-space", "parking-ks-oh-ca", "parking-vehicle-rules-ca"].filter((k) => clauseKeys.includes(k));
      if (inLease.length) w.push("The lease also has parking clauses (assigned spaces, parking or vehicle rules). Where this law applies, parking terms can't be in the lease: take them off the lease and put them in this agreement.");
      return w;
    },
    render(answers, { lease }) {
      const lf = lease?.facts || {};
      const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
      const storedSpaces = Number(lf.parkingAssigned) > 0 ? `${lf.parkingAssigned} space${Number(lf.parkingAssigned) === 1 ? "" : "s"}${lf.parkingSpaceNumbers ? ` (${lf.parkingSpaceNumbers})` : ""}` : null;
      const storedFee = lf.parkingCharged === true && Number(lf.parkingFeePerSpace) > 0 && Number(lf.parkingAssigned) > 0 ? `${money(Number(lf.parkingFeePerSpace) * Number(lf.parkingAssigned))} a month, due with the rent` : lf.parkingCharged === false ? "No fee" : null;
      return [
        { text: "This parking agreement is separate from the residential lease for the Property and is not a part of it. Off-street parking at the Property is leased only under this agreement, apart from the rent." },
        { heading: "Parking space" },
        { text: `Landlord leases Tenant the following off-street parking: ${answers.spaces || storedSpaces || "________"}.` },
        { heading: "Parking fee" },
        { text: `Parking fee: ${answers.fee || storedFee || "________"}. The parking fee is not rent.` },
        { heading: "Unpaid fee" },
        { text: "Tenant's failure to pay the parking fee under this agreement will not be the basis of any unlawful detainer (eviction) action against Tenant. If Tenant does not pay a parking fee by the 45th day after the date it is owed, Landlord may revoke Tenant's right to lease the parking space." },
        { heading: "Term" },
        { text: "This agreement lasts while Tenant rents the Property, unless it ends earlier as stated above or Landlord and Tenant agree in writing to end it." },
        ...(answers.terms ? [{ heading: "Other terms" }, { text: answers.terms }] : []),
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
      { key: "court", type: "text", label: "The court and docket number of the foreclosure action", help: "From the complaint you were served. Optional, but it lets the tenant follow the case.", optional: true },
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

  // Mont. Code Ann. § 75-10-1305 (MCA 2025, read 2026-12-05 from
  // mca.legmt.gov): an owner of inhabitable property "known by the owner to
  // have been used as a clandestine methamphetamine or fentanyl drug lab or
  // that has been contaminated from consumption of methamphetamine or
  // fentanyl shall notify in writing any subsequent occupant" if it "has not
  // been remediated to the standards established in 75-10-1303 by a certified
  // contractor" (1); the owner may instead give notice that it has submitted
  // "(a) documentation to the department by a certified contractor that the
  // inhabitable property has been remediated to the standards" or "(b)
  // documentation by a certified contractor that the property meets the
  // decontamination standards without decontamination" (2); notice "must occur
  // before agreement to a lease" (3); with the department's confirmation and
  // that notice, the owner isn't liable to a person given notice in an action
  // "based on the presence of methamphetamine" (4). "Department" is the
  // department of environmental quality (§ 75-10-1302(2)). Once the department
  // removes the property from its public list, no disclosure is required
  // (§ 75-10-1306(3), (5)).
  "meth-fentanyl-notice-mt": {
    title: "Methamphetamine or Fentanyl Contamination Notice",
    cite: "Mont. Code Ann. § 75-10-1305",
    questions: [
      { key: "lab", type: "yesno", label: "Do you know the home was used as a clandestine methamphetamine or fentanyl drug lab?" },
      { key: "use", type: "yesno", label: "Do you know the home was contaminated by someone using methamphetamine or fentanyl?" },
      { key: "details", type: "text", label: "What you know: when, where in the home, and any testing or assessment", help: "Optional. It goes in the notice.", optional: true },
      { key: "submitted", type: "yesno", label: "Has a certified contractor's documentation been submitted to the Montana Department of Environmental Quality?", help: "Either that the home has been remediated to the state's decontamination standards, or that it meets them without decontamination. With it, the notice says so instead of saying the home hasn't been remediated." },
      { key: "remediated", type: "yesno", label: "Was the home remediated (cleaned)?", help: "Answer No if the contractor's documentation says the home meets the standards without decontamination.", showIf: { key: "submitted", is: true } },
      { key: "contractor", type: "text", label: "The certified contractor, and when the documentation was submitted", showIf: { key: "submitted", is: true } },
      { key: "confirmed", type: "yesno", label: "Has the department confirmed that the standards are met?", showIf: { key: "submitted", is: true } },
    ],
    warnings(answers) {
      const w = ["Give this in writing to each new occupant before they agree to the lease, and keep a copy."];
      if (answers.lab === false && answers.use === false) w.push("The law asks for this notice only when you know the home was used as a meth or fentanyl lab or was contaminated by use.");
      if (answers.submitted === true && answers.confirmed === true) w.push("Once the department confirms the standards are met, it takes the home off its public list, and after that the law doesn't require you to disclose the past contamination. Giving this notice before the lease is agreed still matters: with the department's confirmation, it protects you from claims by a person who received it that are based on the presence of methamphetamine.");
      return w;
    },
    render(answers) {
      const what = [answers.lab === true && "was used as a clandestine methamphetamine or fentanyl drug lab", answers.use === true && "was contaminated from consumption of methamphetamine or fentanyl"].filter(Boolean).join(" and ") || "________";
      const status =
        answers.submitted === true
          ? answers.remediated === false
            ? "Landlord has submitted documentation by a certified contractor that the Property meets Montana's decontamination standards without decontamination."
            : "Landlord has submitted documentation to the Montana Department of Environmental Quality by a certified contractor that the Property has been remediated to Montana's decontamination standards."
          : answers.submitted === false
            ? "The Property has not been remediated to Montana's decontamination standards by a certified contractor."
            : "________";
      return [
        { text: `Before Tenant agrees to the lease, Landlord notifies Tenant in writing that Landlord knows the Property ${what}.`, bold: true },
        ...(answers.details ? [{ text: `What Landlord knows: ${answers.details}` }] : []),
        { text: status, bold: answers.submitted === false },
        ...(answers.submitted === true && answers.contractor ? [{ text: `The certified contractor and the date the documentation was submitted: ${answers.contractor}` }] : []),
        ...(answers.submitted === true && answers.confirmed === true ? [{ text: "The Montana Department of Environmental Quality has confirmed that the decontamination standards are met." }] : []),
        { heading: "Acknowledgment" },
        { text: "By signing below, each tenant acknowledges receiving this notice before agreeing to the lease." },
      ];
    },
  },

  // Mich. Comp. Laws § 600.5718 (read 2026-12-05 from legislature.mi.gov): a
  // demand for possession or payment may be served "(d) ... by electronic
  // service, if the person in possession has in writing specifically consented
  // to electronic service of the demand and if the consent or confirmation of
  // the consent has been sent by 1 party and affirmatively replied to, by
  // electronic transmission, by the other party"; the address stays in effect
  // "unless the process under subsection (1)(d) is repeated using a different
  // electronic service address for that party or unless that party notifies the
  // other in writing that that party no longer has an electronic service
  // address" (2). The app doesn't send e-mail: it writes the confirmation for
  // the landlord to send and records the exchange (Taylor, 2026-12-05, option a).
  "electronic-service-confirmation-mi": {
    title: "Record of Consent to Electronic Service",
    cite: "Mich. Comp. Laws § 600.5718(1)(d), (2)",
    questions: [
      { key: "tenantAddress", type: "text", label: "The e-mail address the tenant gave for electronic service" },
      { key: "landlordAddress", type: "text", label: "The e-mail address you use for the exchange" },
      { key: "landlordSends", type: "yesno", label: "Are you sending the confirmation e-mail?", help: "Either of you may send the consent, or a confirmation of it; the other replies. The text to send is in the preview." },
      { key: "sentOn", type: "text", label: "When the confirmation e-mail was sent" },
      { key: "replied", type: "yesno", label: "Has the other side replied by e-mail confirming the consent?" },
      { key: "repliedOn", type: "text", label: "When the reply came", showIf: { key: "replied", is: true } },
      { key: "withdrawn", type: "yesno", label: "Has the tenant since told you in writing that they no longer have an electronic service address?", showIf: { key: "replied", is: true } },
      { key: "withdrawnOn", type: "text", label: "When the tenant told you", showIf: { key: "withdrawn", is: true } },
    ],
    // Shown on the lease page until e-mail service is available.
    pending(answers) {
      if (answers.replied !== true) return "The tenant's consent to e-mail service isn't in effect until one of you e-mails the consent, or a confirmation of it, and the other replies by e-mail confirming it. Until then, serve a demand for possession or payment by hand or by first-class mail.";
      if (answers.withdrawn === true) return "The tenant has withdrawn their electronic service address in writing. Serve a demand for possession or payment by hand or by first-class mail, unless you both repeat the e-mail confirmation with a new address.";
      return null;
    },
    warnings(answers) {
      const w = [];
      const p = this.pending(answers);
      if (p) w.push(p);
      w.push("Keep both e-mails. You may not refuse to rent to a tenant who declines to consent.");
      return w;
    },
    render(answers, ctx = {}) {
      const p = ctx.property || {};
      const address = [p.address1, p.address2, p.city && `${p.city}, ${p.state} ${p.zip || ""}`.trim()].filter(Boolean).join(", ") || "the Property";
      const tenantAddress = answers.tenantAddress || "________";
      const sender = answers.landlordSends === true ? "Landlord" : answers.landlordSends === false ? "Tenant" : "________";
      const replier = answers.landlordSends === true ? "Tenant" : answers.landlordSends === false ? "Landlord" : "________";
      const email =
        answers.landlordSends === false
          ? `Subject: Confirming consent to electronic service\n\nI consented in our lease for ${address} to receive a demand for possession or payment by electronic service at ${tenantAddress}. Please reply to this e-mail to confirm that consent. This address remains my electronic service address until I notify you in writing that I no longer have one, or we repeat this process with a different address.`
          : `Subject: Confirming your consent to electronic service\n\nIn our lease for ${address}, you consented in writing to receive a demand for possession or payment by electronic service at ${tenantAddress}. Please reply to this e-mail to confirm that consent. This address remains your electronic service address until you notify me in writing that you no longer have one, or we repeat this process with a different address.`;
      return [
        { text: `Tenant consented in the lease to electronic service of a demand for possession or payment at ${tenantAddress}.` },
        { heading: answers.landlordSends === false ? "The e-mail for Tenant to send" : "The e-mail to send" },
        { text: email },
        { heading: "The exchange" },
        { text: `Sent by ${sender}${answers.sentOn ? ` on ${answers.sentOn}` : ""}, from ${answers.landlordSends === false ? tenantAddress : answers.landlordAddress || "________"} to ${answers.landlordSends === false ? answers.landlordAddress || "________" : tenantAddress}.` },
        { text: answers.replied === true ? `${replier} replied by e-mail confirming the consent${answers.repliedOn ? ` on ${answers.repliedOn}` : ""}.` : `${replier} has not yet replied by e-mail confirming the consent.`, bold: answers.replied !== true },
        ...(answers.withdrawn === true ? [{ text: `Tenant notified Landlord in writing${answers.withdrawnOn ? ` on ${answers.withdrawnOn}` : ""} that Tenant no longer has an electronic service address.`, bold: true }] : []),
        { text: "The address stays Tenant's electronic service address until Tenant notifies Landlord in writing that Tenant no longer has an electronic service address, or this process is repeated with a different address." },
      ];
    },
  },
  // Mich. Comp. Laws § 554.608 (read 2026-12-05 from legislature.mi.gov):
  // "At the commencement of the lease, the landlord shall furnish the tenant 2
  // blank copies of a commencement inventory checklist, which form shall be
  // identical to the form used for the termination inventory checklist. The
  // checklist shall include all items in the rental unit owned by the landlord
  // including, but not limited to, carpeting, draperies, appliances, windows,
  // furniture, walls, closets, shelves, paint, doors, plumbing fixtures and
  // electrical fixtures" (2); the tenant returns 1 copy within 7 days after
  // receiving possession unless they agree on a shorter period (3); the notice
  // below "in 12 point boldface type at the top of the first page" (4). The
  // items come from Property Specs (the inspection list), plus the statute's
  // own list for the whole unit and anything the landlord adds.
  "move-in-inventory-checklist-mi": {
    title: "Commencement Inventory Checklist",
    cite: "Mich. Comp. Laws § 554.608",
    copies: 2,
    needsSpecs: true,
    questions: [
      { key: "shorter", type: "yesno", label: "Did you and the tenant agree on a shorter time than 7 days to return the checklist?" },
      { key: "days", type: "text", label: "How many days", showIf: { key: "shorter", is: true } },
      { key: "extra", type: "text", label: "Anything else you own in the unit that isn't in Property Specs (one per line)", help: "The checklist must list every item in the unit you own. Items in Property Specs are listed by room already; add the rest here, or add them to Property Specs.", optional: true },
    ],
    warnings(answers, ctx = {}) {
      const w = ["Give the tenant both copies at the start of the lease; the tenant fills one in and returns it to you. At move-out the law has you use an identical form to list the damages you claim: the move-out inspection makes it (\"Termination inventory checklist\"), from the item list saved when you make this PDF."];
      if (!(ctx.specItems || []).length) w.push("Property Specs lists no items for this property, so only the unit-wide list and the items you add are on the checklist.");
      return w;
    },
    render(answers, ctx = {}) {
      return michiganChecklist({ answers, items: ctx.specItems || [] });
    },
  },

  // N.Y. Gen. Oblig. Law § 7-108(1-a)(c) (read 2026-12-05 from nysenate.gov):
  // "After initial lease signing but before the tenant begins occupancy, the
  // landlord shall offer the tenant the opportunity to inspect the premises
  // with the landlord or the landlord's agent to determine the condition of the
  // property. If the tenant requests such inspection, the parties shall execute
  // a written agreement before the tenant begins occupancy of the unit attesting
  // to the condition of the property and specifically noting any existing
  // defects or damages." The landlord may not keep deposit money for anything
  // noted in it. The statute doesn't say the offer is written; a signed offer
  // with the tenant's answer is the proof.
  "move-in-inspection-agreement-ny": {
    title: "Offer of a Move-In Inspection",
    cite: "N.Y. Gen. Oblig. Law § 7-108(1-a)(c)",
    questions: [
      { key: "times", type: "text", label: "Dates and times you can do the inspection", help: "Optional. Before the tenant moves in.", optional: true },
      { key: "contact", type: "text", label: "How the tenant tells you they want it (phone, e-mail)" },
    ],
    warnings() {
      return [
        "Give this after the lease is signed and before the tenant moves in.",
        "If the tenant asks for the inspection, you both sign a written agreement on the unit's condition, noting every existing defect or damage, before the tenant moves in. One way: do the move-in inspection on the lease page together, note every existing defect or damage, and both sign its report before move-in. You may not keep deposit money for anything noted in it.",
      ];
    },
    render(answers) {
      return [
        { text: "Landlord offers Tenant the opportunity to inspect the premises with Landlord or Landlord's agent, before Tenant begins occupancy, to determine the condition of the property.", bold: true },
        { text: "If Tenant requests the inspection, Landlord and Tenant will sign a written agreement before Tenant begins occupancy attesting to the condition of the property and specifically noting any existing defects or damages. When Tenant moves out, Landlord may not keep any part of the deposit for a condition, defect or damage noted in that agreement." },
        ...(answers.times ? [{ text: `Landlord can do the inspection: ${answers.times}` }] : []),
        { text: `To request the inspection, contact Landlord: ${answers.contact || "________"}` },
        { heading: "Tenant's answer" },
        { text: "[  ] I request the inspection.\n[  ] I do not want the inspection." },
      ];
    },
  },

  // Wis. Admin. Code ATCP § 134.06(1) (read 2026-12-05 from
  // docs.legis.wisconsin.gov): "Before a landlord accepts a security deposit,
  // or converts an earnest money deposit to a security deposit ..., the
  // landlord shall notify the tenant in writing that the tenant may do any of
  // the following by a specified deadline date which is not less than 7 days
  // after the start of tenancy: 1. Inspect the dwelling unit and notify the
  // landlord of any preexisting damages or defects. 2. Request a list of
  // physical damages or defects, if any, charged to the previous tenant's
  // security deposit. The landlord may require the tenant to make this request,
  // if any, in writing." (b): the list, repaired or not, within 30 days after
  // the request or 7 days after notifying the previous tenant of the
  // deductions, whichever is later; the previous tenant's identity and the
  // amounts withheld need not be disclosed.
  "check-in-notice-wi": {
    title: "Check-In Notice",
    cite: "Wis. Admin. Code ATCP § 134.06(1)",
    questions: [
      { key: "deadline", type: "text", label: "The deadline date", help: "At least 7 days after the tenancy starts. Leave it blank to use exactly 7 days after the lease's start date.", optional: true },
      { key: "inWriting", type: "yesno", label: "Do you require the request for the previous tenant's damage list to be in writing?", help: "The rule lets you require it." },
    ],
    warnings(answers, ctx = {}) {
      const w = ["Give this before you accept a security deposit, or before you turn an earnest money deposit into one. The lease's check-in clause serves as this notice only if the tenant has the lease before you take the deposit."];
      const min = wiMinimumDeadline(ctx.lease);
      if (!answers.deadline && !min) w.push("The lease has no start date yet, so write the deadline in.");
      const typed = answers.deadline ? Date.parse(answers.deadline) : NaN;
      if (min && !Number.isNaN(typed) && typed < min.getTime()) w.push(`The deadline must be at least 7 days after the tenancy starts: ${longDay(min)} or later.`);
      return w;
    },
    render(answers, ctx = {}) {
      const min = wiMinimumDeadline(ctx.lease);
      const deadline = answers.deadline || (min ? longDay(min) : "________");
      return [
        { text: `Landlord notifies Tenant that, by ${deadline}, Tenant may do either or both of the following:`, bold: true },
        { text: "1. Inspect the dwelling unit and notify Landlord of any preexisting damages or defects." },
        { text: `2. Request a list of physical damages or defects, if any, charged to the previous tenant's security deposit.${answers.inWriting === true ? " This request must be made in writing." : ""}` },
        { text: "If Tenant requests the list, Landlord will provide a list of all physical damages or defects charged to the previous tenant's security deposit, whether or not they have been repaired, within 30 days after Landlord receives the request or within 7 days after Landlord notifies the previous tenant of the security deposit deductions, whichever is later." },
        { heading: "Tenant's acknowledgment" },
        { text: "By signing below, Tenant acknowledges receiving this notice before paying a security deposit." },
      ];
    },
  },

};

// A "Give the tenant" item whose text is a lease clause the law keeps out of
// the lease (clauseFormatting.js CLAUSE_SEPARATE, phase 3, 2026-12-07): the
// document is the clause as filled in on this lease, printed on its own with
// the signatures. Nothing is asked here; the clause's questions are answered
// in the Lease Builder. `ctx.clause` is { title, text, bold } from the route;
// a document made of several clauses (Wisconsin's NONSTANDARD RENTAL
// PROVISIONS) has them in `ctx.clauses`, each under its title.
const { CLAUSE_SEPARATE } = require("./clauseFormatting");
const { TENANT_DOCUMENTS } = require("./tenantDocumentsData");
function clauseWriter(documentId) {
  const doc = TENANT_DOCUMENTS.find((d) => d.id === documentId);
  const clauseIds = (doc?.clauses || []).filter((id) => CLAUSE_SEPARATE[id]?.kind || CLAUSE_SEPARATE[id]?.also);
  if (!clauseIds.length) return null;
  return {
    title: doc.title,
    cite: CLAUSE_SEPARATE[clauseIds[0]].cite,
    fromClauses: clauseIds,
    questions: [],
    warnings(answers, ctx = {}) {
      if (!ctx.clause) return ["This document prints the lease's clause on it, and the lease doesn't have that clause. Add it in the Lease Builder first."];
      return ctx.clause.text.includes("____________") ? ["Some of its blanks aren't filled in yet, so they print as lines. Answer them under the clause in the Lease Builder, or fill them in by hand."] : [];
    },
    render(answers, ctx = {}) {
      const list = ctx.clauses || (ctx.clause ? [ctx.clause] : []);
      const lines = (c) =>
        c.text
          .split(/\n+/)
          .map((t) => t.trim())
          .filter(Boolean)
          .map((t) => ({ text: t, bold: Boolean(c.bold) }));
      if (list.length === 1) return lines(list[0]);
      return list.flatMap((c) => [{ heading: c.title }, ...lines(c)]);
    },
    // The PDF needs the clause.
    blocked: (ctx = {}) => (ctx.clause ? null : "Add the clause to the lease first."),
  };
}

const writerFor = (documentId) => (Object.hasOwn(WRITERS, documentId) ? WRITERS[documentId] : clauseWriter(documentId));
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
  return writer.questions.filter((q) => !q.optional && shown(q, answers) && (answers[q.key] == null || answers[q.key] === "")).map((q) => q.key);
}

function writtenView(writer, answers = {}, ctx = {}) {
  return {
    title: writer.title,
    questions: writer.questions.map((q) => ({ ...q, shown: shown(q, answers) })),
    answers,
    left: answersLeft(writer, answers),
    warnings: writer.warnings ? writer.warnings(answers, ctx) : [],
    pending: writer.pending ? writer.pending(answers) : null,
    copies: writer.copies || 1,
    paragraphs: writer.render(answers, ctx),
    // A document printed from a lease clause (phase 3): where its text is edited.
    fromClause: writer.fromClauses ? ctx.clause?.title || null : null,
    blocked: writer.blocked ? writer.blocked(ctx) : null,
  };
}

module.exports = { WRITERS, writerFor, normalizeAnswers, answersLeft, writtenView, michiganTerminationChecklist };
