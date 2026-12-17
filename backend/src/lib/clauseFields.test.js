const { CLAUSE_TEMPLATES } = require("./clauseTemplates");
const { PROPERTY_FIELDS, LEASE_FIELDS } = require("./clauseFields");
const { CATALOG, isVisible, validateFacts } = require("./factCatalog");
const { buildVariableContext, substituteVariables, clauseBlanks, clauseTerms, blanksHoldingPdf, SOURCE, FIELD_BY_VARIABLE, derivedFacts } = require("./clauseVariables");

const used = new Set(CLAUSE_TEMPLATES.flatMap((t) => [...t.bodyText.matchAll(/\{\{\s*#?([a-z_]+)(?::[^}]*)?\s*\}\}/g)].map((m) => m[1])));
const inOptions = [...PROPERTY_FIELDS, ...LEASE_FIELDS].flatMap((q) => (q.options || []).flatMap((o) => [...(o.print || "").matchAll(/\{\{([a-z_]+)\}\}/g)].map((m) => m[1])));
const context = (propertyFacts = {}, leaseFacts = {}) =>
  buildVariableContext({ lease: { facts: leaseFacts }, property: { facts: propertyFacts }, entity: null, tenants: [] });

const STATEWIDE = ["petEvictionFactSheetLink", "sexOffenderRegistryPhone", "sexOffenderRegistryWebsite", "socialServicesHotlineInstructions", "socialServicesHotlineInstructionsEs"];

describe("clauseFields", () => {
  it("gives every variable in the provided clauses a field or a known source", () => {
    const always = ["occupant_names", "myhazards_url"];
    const unknown = [...used].filter((v) => !FIELD_BY_VARIABLE[v] && !SOURCE[v] && !always.includes(v));
    expect(unknown).toEqual([]);
  });

  it("only has fields some clause uses, each filling a variable once", () => {
    const vars = [...PROPERTY_FIELDS, ...LEASE_FIELDS].flatMap((q) => q.vars);
    expect(new Set(vars).size).toBe(vars.length);
    expect(vars.filter((v) => !used.has(v) && !inOptions.includes(v))).toEqual([]);
    for (const q of [...PROPERTY_FIELDS, ...LEASE_FIELDS]) expect(q.states.length, q.id).toBeGreaterThan(0);
  });

  it("asks each follow-up's question in every state the field shows in", () => {
    for (const [target, fields] of [["property", PROPERTY_FIELDS], ["lease", LEASE_FIELDS]]) {
      for (const q of fields.filter((x) => x.showIf)) {
        const parent = CATALOG[target].find((x) => x.id === q.showIf.id);
        const where = q.showIf.states || q.states;
        if (where && parent?.states) expect(where.filter((s) => !parent.states.includes(s)), q.id).toEqual([]);
      }
    }
  });

  it("never types a dollar sign before a variable that prints its own", () => {
    expect(CLAUSE_TEMPLATES.filter((t) => t.bodyText.includes("${{")).map((t) => t.id)).toEqual([]);
  });

  it("fills variables with formatted answers", () => {
    const ctx = context({ taxBlock: "12" }, { returnedPaymentFee: 25, guarantyEnd: "2027-03-01", renewalNoticeDays: 0 });
    expect(ctx.nsf_fee).toBe("$25.00");
    expect(ctx.returned_payment_fee).toBe("$25.00");
    expect(ctx.guaranty_end_date).toBe("3/1/2027");
    expect(ctx.renewal_notice_days).toBe("0");
    expect(ctx.block).toBe("12");
  });

  it("prints a line for a blank, named on screen", () => {
    expect(substituteVariables("Pay {{nsf_fee}}.", context())).toBe("Pay ____________.");
    expect(substituteVariables("Pay {{nsf_fee}}.", context(), { named: true })).toBe("Pay ____________ [Returned payment fee].");
  });

  it("lists each blank once with its clauses, and each clause's own terms", () => {
    const clauses = [
      { title: "A", bodyText: "{{nsf_fee}} {{lien_release_days}}" },
      { title: "B", bodyText: "{{returned_payment_fee}} {{county}} {{typo_here}}" },
    ];
    const blanks = clauseBlanks(clauses, context());
    expect(blanks.map((b) => b.label)).toEqual(["Returned payment fee", "Days to release a lien", "County", "typo here"]);
    expect(blanks[0].clauses).toEqual(["A", "B"]);
    // County is asked right in the blanks box and saved to the property (Taylor, 2026-11-27).
    expect(blanks[2]).toMatchObject({ target: "property", question: { id: "county" } });
    expect(blanks[3].question).toBeUndefined();
    expect(clauseBlanks(clauses, context({ county: "Weld" }, { returnedPaymentFee: 20 })).map((b) => b.label)).toEqual(["Days to release a lien", "typo here"]);
    // The clause's own question and the lease page's one it uses, one answer in both places (2026-12-07).
    expect(clauseTerms(clauses[0].bodyText).map((q) => q.id)).toEqual(["returnedPaymentFee", "lienReleaseDays"]);
  });

  it("answers late fee blanks into the lease's own fields", () => {
    const blanks = clauseBlanks([{ title: "Late Fee", bodyText: "{{late_fee_amount}} {{late_fee_grace_days}}" }], context());
    expect(blanks.map((b) => [b.target, b.question.id])).toEqual([["leaseField", "lateFeeAmount"], ["leaseField", "lateFeeGraceDays"]]);
  });

  it("validates money and dates, and shows charged-back fields only when a utility is charged back", () => {
    expect(validateFacts("lease", { returnedPaymentFee: 12.5, guarantyEnd: "2027-03-01" }).error).toBeUndefined();
    expect(validateFacts("lease", { returnedPaymentFee: -1 }).error).toBeTruthy();
    expect(validateFacts("lease", { guarantyEnd: "soon" }).error).toBeTruthy();
    const q = CATALOG.property.find((x) => x.id === "utilityAvgBill");
    expect(isVisible(q, ["TX"], { utilities: { water: { whoPays: "INCLUDED" } } })).toBe(false);
    expect(isVisible(q, ["TX"], { utilities: { water: { whoPays: "CHARGED_BACK" } } })).toBe(true);
  });

  it("holds the PDF for a blank in a Required clause, but only warns for a customized copy (Taylor, 2026-11-27)", () => {
    const t = CLAUSE_TEMPLATES.find((x) => x.id === "environmental-covenant-incorporation-co");
    expect(t.tag).toBe("REQUIRED");
    // Its questions show once the property has a recorded restriction.
    const held = blanksHoldingPdf([{ ...t, sourceTemplateId: t.id }], context({ environmentalRestriction: true }));
    expect(held.map((b) => b.label)).toContain("Where the environmental restriction is recorded");
    expect(blanksHoldingPdf([{ ...t, sourceTemplateId: null }], context({ environmentalRestriction: true }))).toEqual([]);
    // A hidden question is neither listed nor held.
    expect(blanksHoldingPdf([{ ...t, sourceTemplateId: t.id }], context({ environmentalRestriction: false }))).toEqual([]);
  });

  it("neither holds nor prints a line for a question its answers hide (New York's Good Cause notice, 2026-11-27)", () => {
    const t = CLAUSE_TEMPLATES.find((x) => x.id === "good-cause-notice-ny");
    const at = (facts) => buildVariableContext({ lease: { facts }, property: { state: "NY", address1: "1 A St", city: "Albany", zip: "12207", facts: {} }, entity: null, tenants: [] });
    const covered = at({ goodCauseExemptNotAdopted: "not_adopted" });
    expect(blanksHoldingPdf([{ ...t, sourceTemplateId: t.id }], covered).map((b) => b.question.id)).not.toContain("goodCauseExemptNotAdopted");
    expect(substituteVariables(t.bodyText, covered)).toContain("section 213 of the Real Property Law X;");
    // In New York City the exemptions are asked, and a hidden one no longer is.
    const nyc = at({ goodCauseExemptNotAdopted: "nyc" });
    expect(blanksHoldingPdf([{ ...t, sourceTemplateId: t.id }], nyc).map((b) => b.question.id)).toContain("goodCauseExemptSmallLandlord");
    expect(blanksHoldingPdf([{ ...t, sourceTemplateId: t.id }], nyc).map((b) => b.question.id)).not.toContain("goodCauseRentIncrease");
  });

  it("works out New York's Good Cause coverage from pointed questions and stored data (Taylor, 2026-11-27)", () => {
    const t = CLAUSE_TEMPLATES.find((x) => x.id === "good-cause-notice-ny");
    const no = Object.fromEntries(["goodCauseExemptSmallLandlord", "goodCauseExemptRegulated", "goodCauseExemptAffordable", "goodCauseExemptCareFacility", "goodCauseExemptHotel", "goodCauseExemptDormitory", "goodCauseExemptReligious", "goodCauseExemptHighRent", "goodCauseExemptCondoCoop", "goodCauseExemptNewBuilding"].map((id) => [id, "no"]));
    const ctx = (lf, pf, yearBuilt = 1950) => buildVariableContext({ lease: { facts: { seasonal: false, ...lf } }, property: { state: "NY", yearBuilt, facts: { county: "Kings", propertyType: "APARTMENT", unitsInBuilding: 20, ownerLivesInBuilding: false, ...pf } }, entity: null, tenants: [] });
    // Brooklyn is in New York City; the owner doesn't live there; not seasonal; not a manufactured home.
    expect(derivedFacts(ctx(no, {}))).toMatchObject({ goodCauseExemptNotAdopted: { value: "nyc" }, goodCauseExemptOwnerOccupied: { value: "no" }, goodCauseExemptSeasonal: { value: "no" }, goodCauseExemptManufacturedHome: { value: "no" }, goodCauseCovered: { value: "yes" } });
    expect(substituteVariables(t.bodyText, ctx(no, {}))).toMatch(/YES X\s*NO\n/);
    // A co-op is exempt (F); a building from 2015 is too (G).
    expect(derivedFacts(ctx({ ...no, goodCauseExemptCondoCoop: undefined }, { propertyType: "COOP" })).goodCauseCovered.value).toBe("no");
    expect(derivedFacts(ctx({ ...no, goodCauseExemptNewBuilding: undefined }, {}, 2015)).goodCauseCovered.value).toBe("no");
    // Until every exemption is answered, coverage isn't decided.
    expect(derivedFacts(ctx({}, {})).goodCauseCovered).toBeUndefined();
  });

  it("answers questions from data the app already stores, and asks only when it's missing (Taylor, 2026-11-27)", () => {
    const ctx = buildVariableContext({
      lease: { facts: { parkingAssigned: 1, parkingCharged: false, foreclosureUnderway: false, seasonal: true }, deposits: [{ type: "SECURITY", dateReceived: new Date("2026-03-02T00:00:00Z") }] },
      property: { state: "MD", yearBuilt: 1965, facts: { unitsInBuilding: 8, utilities: { gas: { whoPays: "NOT_PROVIDED" }, electric: { whoPays: "TENANT_DIRECT" }, water: { whoPays: "INCLUDED" }, sewer: { whoPays: "INCLUDED" } } } },
      entity: { contactPhone: "970-555-0100" },
      tenants: [{ role: "PRIMARY", firstName: "A", lastName: "B", pets: [{ type: "dog", name: "Max", breed: "Labrador" }] }],
    });
    expect(ctx.landlord_phone).toBe("970-555-0100");
    expect(ctx.approved_pets).toBe("a dog, Max, Labrador");
    expect(derivedFacts(ctx)).toMatchObject({
      depositReceivedDate: { value: "2026-03-02" },
      builtPreSeventyEight: { value: "yes" },
      buildingSixPlusUnits: { value: "yes" },
      multiUnitDwelling: { value: "yes" },
      gasPayer: { value: "none" },
      electricityPayer: { value: "tenant" },
      waterSewerPayer: { value: "landlord" },
      parkingProvided: { value: "yes" },
      parkingFeeCharged: { value: "no" },
      foreclosurePending: { value: "no" },
      seasonalNonPrimary: { value: "yes" },
    });
    expect(derivedFacts(ctx).landlordMobileNumber).toBeUndefined(); // not known to take texts
    const texts = buildVariableContext({
      lease: { facts: {} },
      property: { state: "MD", facts: { heatingFuel: "gas", utilities: { gas: { whoPays: "TENANT_DIRECT" } } } },
      entity: { contactPhone: "970-555-0100", contactPhoneTexts: true },
      tenants: [{ role: "PRIMARY", firstName: "A", lastName: "B", phone: "970-555-0101", phoneTexts: true }],
    });
    expect(derivedFacts(texts)).toMatchObject({ landlordMobileNumber: { value: "970-555-0100" }, tenantMobileNumber: { value: "970-555-0101" }, heatPayer: { value: "tenant" } });
    // Nothing stored: nothing derived but the statewide values, so each is asked as before.
    expect(Object.keys(derivedFacts(context())).sort()).toEqual(STATEWIDE.slice().sort());
  });

  it("fills statewide text from the agencies' own sites, never asking it (MD, WI, NJ; 2026-11-28)", () => {
    const at = (state) => buildVariableContext({ lease: { facts: {} }, property: { state, address1: "1 A St", city: "X", zip: "00000", facts: {} }, entity: null, tenants: [] });
    for (const id of STATEWIDE) expect(LEASE_FIELDS.find((q) => q.id === id).derivedOnly, id).toBe(true);
    const text = (id, state) => substituteVariables(CLAUSE_TEMPLATES.find((t) => t.id === id).bodyText, at(state));
    expect(text("pet-eviction-fact-sheet-md", "MD")).toContain("https://mda.maryland.gov/media/1241");
    expect(text("sex-offender-registry-notice-wi", "WI")).toContain("at (608) 240-5830 or https://wistaysafe.gov.");
    expect(text("social-services-hotline-lease-notice-nj", "NJ")).toContain("To use the hotline: dial 2-1-1, or text your ZIP code to 898-211, or visit www.nj211.org.");
    const blanks = clauseBlanks(["pet-eviction-fact-sheet-md", "sex-offender-registry-notice-wi"].map((id) => CLAUSE_TEMPLATES.find((t) => t.id === id)), at("WI"));
    expect(blanks.filter((b) => STATEWIDE.includes(b.question?.id))).toEqual([]);
  });

  it("asks the flood questions once on the property, and old flood history waits for Still true (2026-11-28)", () => {
    const { gateConditions, RECHECK_IDS } = require("./conditionChecks");
    for (const id of ["floodZoneAwareness", "propertyFloodCount", "floodSfhaMap", "floodEventHistory", "priorFloodDamage", "femaMapNumber", "floodFiveYearAwareness", "floodAreaKnowledge", "floodKnowledge", "floodDisclosureDetails", "floodDamageKnown", "floodClaimFiled", "floodAssistanceReceived"]) {
      expect(PROPERTY_FIELDS.find((q) => q.id === id)?.place, id).toBe("property.flood");
    }
    // The only flood question left on the lease is Vermont's form date.
    expect(LEASE_FIELDS.filter((q) => /flood|fema/i.test(q.id)).map((q) => q.id)).toEqual(["floodFormDate"]);
    expect(RECHECK_IDS.has("propertyFloodCount")).toBe(true);
    // Oklahoma's description waits for "flooded in the last 5 years?" to be Yes.
    const okDetails = PROPERTY_FIELDS.find((q) => q.id === "floodDisclosureDetails");
    expect(isVisible(okDetails, ["OK"], {})).toBe(false);
    expect(isVisible(okDetails, ["OK"], { floodedRecently: true })).toBe(true);
    expect(RECHECK_IDS.has("floodZoneAwareness")).toBe(false);
    const t = CLAUSE_TEMPLATES.find((x) => x.id === "flood-disclosure-il");
    const lease = {
      createdAt: "2026-11-20T00:00:00Z", facts: {}, confirmedConditions: {},
      property: { state: "IL", address1: "1 A St", city: "Peoria", zip: "61602", facts: { floodZoneAwareness: "is not", propertyFloodCount: 2 }, factDates: { propertyFloodCount: "2026-01-01T00:00:00Z" } },
    };
    const text = (l) => substituteVariables(t.bodyText, buildVariableContext({ lease: gateConditions(l), property: gateConditions(l).property, entity: null, tenants: [] }));
    // The map answer lasts; the count, given before this lease, waits.
    expect(text(lease)).toContain(") is not aware that the rental property is located");
    expect(text(lease)).not.toContain("flooding 2 times");
    expect(text({ ...lease, confirmedConditions: { propertyFloodCount: "2026-11-21T00:00:00Z" } })).toContain("experienced flooding 2 times in the last 10 years");
  });

  it("asks the condo particulars once on the property, only for a condo unit, and the clause is added for a condo (2026-11-28)", () => {
    const { ruleApplies } = require("./clauseApplicability");
    const q = PROPERTY_FIELDS.find((x) => x.id === "condoPropertyName");
    expect(q.place).toBe("property.condo");
    expect(isVisible(q, ["NY"], { propertyType: "SINGLE_FAMILY" })).toBe(false);
    expect(isVisible(q, ["NY"], { propertyType: "CONDO" })).toBe(true);
    expect(isVisible(q, ["WV"], { propertyType: "TOWNHOUSE", associationType: "CONDO" })).toBe(true);
    expect(isVisible(PROPERTY_FIELDS.find((x) => x.id === "condoLandDescription"), ["MT"], { propertyType: "CONDO" })).toBe(false); // waits for the Unit Ownership Act answer
    expect(LEASE_FIELDS.filter((f) => /^condo/.test(f.id)).map((f) => f.id)).toEqual(["condoOrCoop"]);
    const at = (facts) => ({ property: { facts } });
    for (const id of ["condo-unit-particulars-ny", "condominium-unit-identification-wv", "condominium-apartment-particulars-gu", "condo-repair-contact-ma"]) {
      expect(ruleApplies(id, at({ propertyType: "CONDO" })), id).toBe(true);
      expect(ruleApplies(id, at({ propertyType: "SINGLE_FAMILY" })), id).toBe(false);
      expect(ruleApplies(id, at({})), id).toBe(false);
    }
    // Montana's also waits for a Yes to the Unit Ownership Act question.
    const mt = "condominium-unit-lease-contents-mt";
    expect(ruleApplies(mt, at({ propertyType: "CONDO" }))).toBe(false);
    expect(ruleApplies(mt, at({ propertyType: "CONDO", uoaCondoUnit: "no" }))).toBe(false);
    expect(ruleApplies(mt, at({ propertyType: "CONDO", uoaCondoUnit: "yes" }))).toBe(true);
    expect(ruleApplies(mt, at({ propertyType: "SINGLE_FAMILY", uoaCondoUnit: "yes" }))).toBe(false);
    // Every condo gets the name, unit and recording, in any state (New York has its own recording questions).
    expect(isVisible(q, ["CO"], { propertyType: "CONDO" })).toBe(true);
    expect(isVisible(q, ["CO"], { propertyType: "APARTMENT" })).toBe(false);
    expect(isVisible(PROPERTY_FIELDS.find((x) => x.id === "condoRecordingNumbers"), ["NY"], { propertyType: "CONDO" })).toBe(false);
    // The unit designation comes from the address unless the declaration's differs.
    const unit = (address2, facts = {}) => buildVariableContext({ lease: { facts: {} }, property: { state: "WV", address1: "1 A St", address2, city: "X", zip: "1", facts: { propertyType: "CONDO", ...facts } }, entity: null, tenants: [] }).condo_unit_designation;
    expect(unit("Unit 4B")).toBe("4B");
    expect(unit("#12")).toBe("12");
    expect(unit("Unit 4B", { condoUnitDesignation: "402, Building C" })).toBe("402, Building C");
    // Colorado's conversion notice keeps its own date, asked under the clause.
    expect(LEASE_FIELDS.find((f) => f.id === "conversionDeclarationDate").place).toBe("lease.clause");
  });

  it("asks recorded restrictions once on the property, in Disclosures, once the parent says one exists (2026-11-28)", () => {
    const { CATALOG } = require("./factCatalog");
    expect(CATALOG.property.find((q) => q.id === "environmentalRestriction").place).toBe("property.disclosures");
    const f = (id) => PROPERTY_FIELDS.find((q) => q.id === id);
    for (const id of ["useLimitationVolume", "recordedNoticeBook", "registryOfDeedsName", "environmentalDocumentNumber", "displayCovenants"]) expect(f(id)?.place, id).toBe("property.disclosures");
    expect(isVisible(f("useLimitationVolume"), ["CT"], {})).toBe(false);
    expect(isVisible(f("useLimitationVolume"), ["CT"], { environmentalRestriction: true })).toBe(true);
    expect(isVisible(f("landUseRestrictions"), ["MI"], { knownContamination: true })).toBe(true);
    expect(isVisible(f("noiseWaiverRecording"), ["IL"], { noiseWaiver: false })).toBe(false);
    // Where it's recorded and what it limits are asked in every state but those with their own versions.
    expect(isVisible(f("environmentalRecording"), ["CO"], { environmentalRestriction: true })).toBe(true);
    expect(isVisible(f("environmentalRecording"), ["CT"], { environmentalRestriction: true })).toBe(false);
    expect(isVisible(f("environmentalLimits"), ["WY"], { environmentalRestriction: true })).toBe(true);
    // The two flood basics, on the Flood card for every state without its own.
    for (const id of ["floodZone", "floodedRecently"]) {
      const q = CATALOG.property.find((x) => x.id === id);
      expect(q.place).toBe("property.flood");
      expect(isVisible(q, ["CO"], {})).toBe(true);
      expect(isVisible(q, ["NY"], {})).toBe(false);
    }
    // Arizona's attach-a-copy choice stays on each lease.
    expect(LEASE_FIELDS.find((q) => q.id === "environmentalCopyAttached").place).toBe("lease.clause");
  });

  it("asks fire and alarm safety once, on Property Specs: the basics everywhere, New York about the unit (2026-11-28)", () => {
    const f = (id) => PROPERTY_FIELDS.find((q) => q.id === id);
    for (const id of ["sprinklerSystem", "buildingFireSprinkler", "sprinklerLastInspected", "buildingFireAlarm", "smokeDevicePower", "alarmList", "coAlarmsRequired", "alarmTestingInstructions", "fireNoticeDetail", "emergencyEvacuationPlan", "certificateOfOccupancyStatus"]) {
      expect(f(id)?.place, id).toBe("specs.systems");
      expect(LEASE_FIELDS.find((q) => q.id === id), id).toBeUndefined();
    }
    for (const id of ["buildingFireSprinkler", "buildingFireAlarm", "smokeDevicePower", "coAlarmsRequired", "alarmTestingInstructions"]) expect(isVisible(f(id), ["CO"], {}), id).toBe(true);
    // New York's notice is about the unit, so it asks its own question instead of the building one.
    expect(isVisible(f("buildingFireSprinkler"), ["NY"], {})).toBe(false);
    expect(isVisible(f("sprinklerSystem"), ["NY"], {})).toBe(true);
    expect(isVisible(f("sprinklerSystem"), ["CO"], {})).toBe(false);
    // The inspection date waits for a Yes, either way.
    expect(isVisible(f("sprinklerLastInspected"), ["CT"], {})).toBe(false);
    expect(isVisible(f("sprinklerLastInspected"), ["CT"], { buildingFireSprinkler: "has" })).toBe(true);
    expect(isVisible(f("sprinklerLastInspected"), ["NY"], { sprinklerSystem: "yes" })).toBe(true);
    // Washington's building details stay in Washington; the changeable answers are rechecked.
    expect(isVisible(f("fireNoticeDetail"), ["CO"], {})).toBe(false);
    expect(isVisible(f("emergencyEvacuationPlan"), ["WA"], { fireNoticeDetail: "details" })).toBe(true);
    for (const id of ["sprinklerLastInspected", "certificateOfOccupancyStatus"]) expect(f(id).recheck, id).toBe(true);
    // Who pays for smoke detector repairs is a lease term.
    expect(LEASE_FIELDS.find((q) => q.id === "smokeDeviceCostParty").place).toBe("lease.clause");
  });

  it("asks Wisconsin's reused follow-ups only when their answer calls for them (2026-11-28)", () => {
    const wi = (facts) => buildVariableContext({ lease: { facts }, property: { state: "WI", address1: "1 A St", city: "X", zip: "00000", facts: {} }, entity: null, tenants: [] });
    const ids = (id, facts) => clauseBlanks([CLAUSE_TEMPLATES.find((t) => t.id === id)], wi(facts)).map((b) => b.question?.id);
    expect(ids("electronic-delivery-wi", { electronicDeliveryChannel: "email" })).not.toContain("tenantPortalUrl");
    expect(ids("electronic-delivery-wi", { electronicDeliveryChannel: "portal" })).toContain("tenantPortalUrl");
    expect(ids("electric-account-charge-notice-wi", { projectChargeEndKnown: "no" })).not.toContain("projectChargeEnd");
    expect(ids("electric-account-charge-notice-wi", { projectChargeEndKnown: "yes" })).toContain("projectChargeEnd");
    // Elsewhere the end date has no such question and is always asked.
    const ny = buildVariableContext({ lease: { facts: {} }, property: { state: "NY", address1: "1 A St", city: "X", zip: "00000", facts: {} }, entity: null, tenants: [] });
    expect(clauseBlanks([CLAUSE_TEMPLATES.find((t) => t.id === "gjgny-charge-notice-ny")], ny).map((b) => b.question?.id)).toContain("projectChargeEnd");
  });

  it("prints only the picked option, asking its follow-up once picked", () => {
    const t = CLAUSE_TEMPLATES.find((x) => x.id === "utility-submetering-disclosure-co");
    const text = (f) => substituteVariables(t.bodyText, context({}, f));
    expect(text({})).toContain("billing method is ____________.");
    expect(text({ allocationFee: "none" })).toContain("billing method is none.");
    expect(text({ allocationFee: "flat", allocationFeeFlat: 8 })).toContain("is a flat amount of $8.00 per month.");
    expect(blanksHoldingPdf([t], context()).map((b) => b.question.id)).toEqual(["allocationFee"]);
    expect(blanksHoldingPdf([t], context({}, { allocationFee: "flat" }))).toEqual([]);
    expect(clauseBlanks([t], context({}, { allocationFee: "flat" })).map((b) => b.label)).toContain("Fee per month");
    expect(clauseTerms(t.bodyText).map((q) => q.id)).toEqual(["utilityAllocationMethod", "allocationFee", "allocationFeeFlat"]);
  });

  it("prints a passage only for its answer, and asks only what still prints", () => {
    const t = CLAUSE_TEMPLATES.find((x) => x.id === "portable-cooling-restriction-co");
    const text = (f) => substituteVariables(t.bodyText, context({}, f));
    const labels = (f) => clauseBlanks([t], context({}, f)).map((b) => b.question.id);
    expect(labels({})).toEqual(["coolingRestricted"]);
    expect(text({ coolingRestricted: "no" })).toContain("unit - at the property. Landlord places no restriction on portable cooling devices. Nothing in this section");
    expect(labels({ coolingRestricted: "no" })).toEqual([]);
    expect(labels({ coolingRestricted: "yes" })).toEqual(["coolingRestriction", "coolingGround", "coolingCommonSpace"]);
    const yes = { coolingRestricted: "yes", coolingRestriction: "R", coolingGround: "code", coolingCommonSpace: "does not", communityCooling: "Library" };
    expect(text(yes)).toContain("Landlord does not intend to operate one or more common spaces at the property that will be cooled and available to Tenant during an extreme heat event. Information about");
    expect(text({ ...yes, coolingCommonSpace: "does", coolingSpaces: "Lobby" })).toContain("extreme heat event: Lobby. Where Landlord");
    for (const f of [{}, yes, { coolingRestricted: "no" }]) expect(text(f)).not.toMatch(/\{\{/);
  });

  it("prints the portal answer in both languages", () => {
    const t = CLAUSE_TEMPLATES.find((x) => x.id === "habitability-notice-co");
    const text = substituteVariables(t.bodyText, context({}, { noticePortal: "none" }));
    expect(text).toContain("portal at: not applicable.");
    expect(text).toContain("en: no aplica.");
  });

  it("refuses an answer over the state's legal limit, and says why", () => {
    expect(validateFacts("lease", { depositReturnDays: 75 }, "CO").error).toBe("Colorado allows no more than 60 days to return a security deposit.");
    expect(validateFacts("lease", { depositReturnDays: 60 }, "CO").error).toBeUndefined();
    expect(validateFacts("lease", { allocationFeeFlat: 15 }, "CO").error).toContain("$10.00");
  });

  it("leaves no bracketed prompt in a Colorado-only clause", () => {
    expect(CLAUSE_TEMPLATES.filter((t) => t.states?.join() === "CO" && t.bodyText.includes("[")).map((t) => t.id)).toEqual([]);
  });
});

describe("conclusions worked out from facts (2026-11-27)", () => {
  const { derivedFacts, buildVariableContext } = require("./clauseVariables");
  const d = (state, facts) => derivedFacts(buildVariableContext({ lease: { facts: {} }, property: { state, facts }, entity: null, tenants: [] }));
  it("prints Hawaii's accommodation promise unless the facts show HRS § 515-4(a)'s exemption", () => {
    expect(d("HI", { propertyType: "SINGLE_FAMILY" }).fairHousingExempt?.value).toBe("no");
    expect(d("HI", { propertyType: "ROOM_IN_OWNER_HOME" }).fairHousingExempt).toBeUndefined();
  });
  it("works out Iowa's carbon monoxide Yes from a fuel-burning heat source only", () => {
    expect(d("IA", { heatingFuel: "gas" }).coAlarmsRequired?.value).toBe("yes");
    expect(d("IA", { heatingFuel: "electric" }).coAlarmsRequired).toBeUndefined();
  });
  it("fills Colorado's exemption (b) for an owner-occupied single-family home", () => {
    expect(d("CO", { propertyType: "SINGLE_FAMILY", coOwnerResides: "here" }).forCauseExemption?.value).toBe("b");
  });
});

describe("clause questions answered from the property's pages (Taylor, 2026-11-28)", () => {
  const { derivedFacts, buildVariableContext, substituteVariables } = require("./clauseVariables");
  const { APPLIANCE_KINDS } = require("./factCatalog");
  const ctx = (propertyFacts, leaseFacts = {}) => buildVariableContext({ lease: { facts: leaseFacts }, property: { state: "WY", facts: propertyFacts }, entity: null, tenants: [] });
  const d = (pf, lf) => derivedFacts(ctx(pf, lf));
  const all = (term) => Object.fromEntries(APPLIANCE_KINDS.map((k) => [k.value, term]));

  it("lists the appliances you maintain only once every one is answered", () => {
    expect(d({ appliancesProvided: { refrigerator: "COVERED" } }).maintainedAppliances).toBeUndefined();
    const a = { ...all("NOT_PROVIDED"), refrigerator: "COVERED", dishwasher: "COVERED", centralAir: "COVERED", washer: "AS_IS" };
    expect(d({ appliancesProvided: a }).maintainedAppliances.value).toBe("refrigerator, dishwasher and central air conditioning");
    expect(d({ appliancesProvided: all("NOT_PROVIDED") }).maintainedAppliances.value).toBe("none");
    const t = CLAUSE_TEMPLATES.find((x) => x.id === "promised-repairs-wy");
    expect(substituteVariables(t.bodyText, ctx({ appliancesProvided: a }))).toContain("refrigerator, dishwasher and central air conditioning");
  });

  it("fills the cooling equipment, and asks when a cooling unit is left as-is", () => {
    expect(d({ appliancesProvided: { ...all("NOT_PROVIDED"), windowAc: "COVERED" } }).suppliedCoolingEquipment.value).toBe("window or wall air conditioner");
    expect(d({ appliancesProvided: all("NOT_PROVIDED") }).suppliedCoolingEquipment.value).toBe("none");
    expect(d({ appliancesProvided: { ...all("NOT_PROVIDED"), centralAir: "AS_IS" } }).suppliedCoolingEquipment).toBeUndefined();
  });

  it("knows there is a manager when one is named, and still asks otherwise", () => {
    expect(d({ managerCompany: "Acme Rentals" }).hasManagingAgent.value).toBe("yes");
    expect(d({}).hasManagingAgent).toBeUndefined();
    const q = CATALOG.property.find((x) => x.id === "agentReceivesNotice");
    expect(q.place).toBe("property.manager");
    expect(isVisible(q, ["WY"], {})).toBe(false);
    expect(isVisible(q, ["WY"], { managerName: "Pat" })).toBe(true);
  });

  it("reads Wyoming's water and utility-deposit questions from the Utilities and the deposit amount", () => {
    const water = (whoPays, method) => d({ utilities: { water: { whoPays, method } } });
    expect(water("CHARGED_BACK", "SHARED_SPLIT")).toMatchObject({ waterAllocated: { value: "yes" }, waterSubmetered: { value: "no" } });
    expect(water("CHARGED_BACK", "SUBMETER")).toMatchObject({ waterAllocated: { value: "no" }, waterSubmetered: { value: "yes" } });
    expect(water("TENANT_DIRECT")).toMatchObject({ waterAllocated: { value: "no" }, waterSubmetered: { value: "no" } });
    expect(water("CHARGED_BACK").waterAllocated).toBeUndefined();
    expect(d({}, { utilityDepositAmount: 150 }).utilityDepositTaken.value).toBe("yes");
    expect(d({}, { utilityDepositAmount: 0 }).utilityDepositTaken.value).toBe("no");
    expect(d({}, {}).utilityDepositTaken).toBeUndefined();
  });

  it("works out where guests park from the property's Parking", () => {
    expect(d({ guestParking: true, guestParkingTypes: ["STREET"] }).guestParkingLocation.value).toBe("street");
    expect(d({ guestParking: true, guestParkingTypes: ["LOT", "DRIVEWAY"] }).guestParkingLocation.value).toBe("designated");
    expect(d({ guestParking: true, guestParkingTypes: ["LOT", "STREET"] }).guestParkingLocation).toBeUndefined();
    expect(d({ guestParking: false }).guestParkingLocation).toBeUndefined();
    const q = CATALOG.property.find((x) => x.id === "guestParkingLimits");
    expect(isVisible(q, ["CO"], { guestParking: true })).toBe(true);
    expect(isVisible(q, ["CO"], { guestParking: false })).toBe(false);
  });
});

describe("the security deposit terms on the lease page (Taylor, 2026-11-28)", () => {
  const { derivedFacts, buildVariableContext, substituteVariables } = require("./clauseVariables");
  const ctx = (state, leaseFacts, securityDepositAmount = "1000") => buildVariableContext({ lease: { facts: leaseFacts, securityDepositAmount }, property: { state, facts: {} }, entity: null, tenants: [] });
  const q = (id) => LEASE_FIELDS.find((x) => x.id === id);

  it("asks the nonrefundable part once and works out the rest from it", () => {
    expect(derivedFacts(ctx("WY", { nonrefundableDeposit: 200 }))).toMatchObject({ depositNonrefundable: { value: "part" }, refundableDepositAmount: { value: "800.00" } });
    expect(derivedFacts(ctx("WY", { nonrefundableDeposit: 0 })).depositNonrefundable.value).toBe("none");
    expect(derivedFacts(ctx("WY", {})).depositNonrefundable).toBeUndefined();
    expect(derivedFacts(ctx("WY", { nonrefundableDeposit: 2000 })).refundableDepositAmount).toBeUndefined();
    const t = CLAUSE_TEMPLATES.find((x) => x.id === "nonrefundable-deposit-disclosure-wy");
    expect(substituteVariables(t.bodyText, ctx("WY", { nonrefundableDeposit: 200 }))).toContain("the sum of $200.00 is NONREFUNDABLE");
    for (const id of ["depositNonrefundable", "nonrefundableCleaningCharge", "refundableDepositAmount"]) expect(q(id).derivedOnly, id).toBe(true);
  });

  it("asks Nevada for the cleaning charge its clause prints", () => {
    expect(q("nonrefundableDeposit").states).toEqual(expect.arrayContaining(["NV", "WY"]));
    const t = CLAUSE_TEMPLATES.find((x) => x.id === "security-deposit-return-nv");
    expect(substituteVariables(t.bodyText, ctx("NV", { nonrefundableDeposit: 75 }))).toContain("cleaning charge of $75.00");
  });

  it("asks for the bank wherever a holding answer prints its name", () => {
    expect(q("depositBankName").states).toEqual(expect.arrayContaining(["GA", "MI", "NC", "NH", "PA"]));
  });

  it("puts the holding questions on the lease page, and Wyoming's guest and smoking questions under their clauses, with suggestions", () => {
    for (const id of ["nonrefundableDeposit", "depositBankCity", "brokerHoldsDeposit", "miDepositHeldBy", "gaDepositHeldBy", "depositInterestHandling"]) expect(q(id).place, id).toBe("lease.deposit");
    expect(q("entryNoticeHours")).toMatchObject({ place: "lease.noticePeriods", suggested: 24 });
    // The House rules card left the lease page with the Smoking card (2026-11-28).
    expect(q("guestConsecutiveNights")).toMatchObject({ place: "lease.clause", suggested: 14 });
    expect(q("smokingPolicy")).toMatchObject({ place: "lease.clause", suggested: "smokefree" });
  });
});

describe("the lease page's other deposits, rent terms and parking charges (Taylor, 2026-11-28)", () => {
  const q = (id) => LEASE_FIELDS.find((x) => x.id === id);
  it("puts each on its lease page section", () => {
    for (const id of ["keyDepositTaken", "keyDeposit", "keyEquipmentDepositTaken", "keyEquipmentDeposit", "keyEquipmentDescription", "furnitureDepositTaken", "furnitureDeposit"]) expect(q(id).place, id).toBe("lease.otherDeposits");
    for (const id of ["rentPaidWeekly", "promptPayDiscountDay", "promptPayDiscountAmount"]) expect(q(id).place, id).toBe("lease.rentTerms");
    for (const id of ["parkingDeviceFee", "parkingDeviceReplacementFee"]) expect(q(id).place, id).toBe("lease.details");
  });
  it("never names a section twice in one list (a repeated key silently drops the first)", () => {
    const src = require("fs").readFileSync(require("path").join(__dirname, "clauseFields.js"), "utf8");
    for (const list of ["PROPERTY", "LEASE"]) {
      const body = src.split(`const ${list} = {`)[1].split("\n};")[0];
      const keys = [...body.matchAll(/^ {2}"([a-zA-Z.]+)": \[/gm)].map((m) => m[1]);
      expect(keys.length, list).toBeGreaterThan(0);
      expect(keys.filter((k, i) => keys.indexOf(k) !== i), list).toEqual([]);
    }
  });
});

describe("clause questions answered from the tenant's page, Your account and the owner (Taylor, 2026-11-28)", () => {
  const { derivedFacts, buildVariableContext } = require("./clauseVariables");
  const d = ({ tenant = {}, lease = {}, account = {}, entity = null, property = {} }) =>
    derivedFacts(buildVariableContext({ lease: { facts: lease }, property: { state: "OK", facts: property }, entity, account, tenants: [{ firstName: "A", lastName: "B", role: "PRIMARY", ...tenant }] }));
  const ec = { emergencyContactName: "Bo Lee", emergencyContactPhone: "555-0100", emergencyContactAddress: "1 Elm St", emergencyContactRelation: "brother" };

  it("fills the emergency contact's address and relationship, and the mailing address", () => {
    expect(d({ tenant: { ...ec, mailingAddress: "PO Box 9" } })).toMatchObject({
      tenantEmergencyContactAddress: { value: "1 Elm St" }, tenantEmergencyContactRelationship: { value: "brother" }, tenantMailingAddress: { value: "PO Box 9" },
    });
  });

  it("uses the emergency contact for death or incapacity only when the tenant says so", () => {
    expect(d({ tenant: ec }).deathContactInfo).toBeUndefined();
    expect(d({ tenant: { ...ec, emergencyContactIsDeathContact: true } })).toMatchObject({ deathContactInfo: { value: "Bo Lee, 1 Elm St, 555-0100" }, tenantRepresentative: { value: "Bo Lee, 1 Elm St, 555-0100" } });
    expect(d({ tenant: { ...ec, emergencyContactAddress: null, emergencyContactIsDeathContact: true } }).tenantRepresentative).toBeUndefined();
    expect(d({ tenant: { ...ec, emergencyContactIsDeathContact: false, deathContact: "Sam Park, 2 Oak St, 555-0102" } }).deathContactInfo.value).toBe("Sam Park, 2 Oak St, 555-0102");
  });

  it("fills the pet caretaker", () => {
    expect(d({ tenant: { petCaretaker: "Jo Kim, 555-0103" } }).animalCaretaker.value).toBe("Jo Kim, 555-0103");
  });

  it("fills license details from Your account only where the licensee is you", () => {
    const account = { landlordLicensed: true, landlordLicenseNumber: "OK-123", landlordLicenseType: "broker" };
    expect(d({ account, lease: { licenseeRole: "owner" } }).licenseeLicenseNumber.value).toBe("OK-123");
    expect(d({ account, lease: { licenseeRole: "poa" } }).licenseeLicenseNumber).toBeUndefined();
    expect(d({ account, lease: { licenseeParty: "landlord" } }).scLicenseType.value).toBe("broker");
    expect(d({ account, lease: { licenseeParty: "owner" } }).scLicenseType).toBeUndefined();
    expect(d({ account }).licenseeLicenseType.value).toBe("broker");
    expect(d({ account, property: { managerLicensed: true } }).licenseeLicenseType).toBeUndefined();
  });

  it("fills Hawaii's excise tax number from the owner", () => {
    expect(d({ entity: { facts: { generalExciseTaxNumber: "GE-111" } } }).generalExciseTaxNumber.value).toBe("GE-111");
  });
});

describe("quick wins: clause answers already stored elsewhere (Taylor, 2026-11-28)", () => {
  const { derivedFacts, buildVariableContext } = require("./clauseVariables");
  const d = ({ property = {}, lease = {}, tenants = [{ firstName: "A", lastName: "B", role: "PRIMARY" }], entity = null }) =>
    derivedFacts(buildVariableContext({ lease: { facts: lease }, property: { state: "IL", facts: property }, entity, tenants }));

  it("reads condo or co-op from the Association answer", () => {
    expect(d({ property: { associationType: "COOP" } }).condoOrCoop.value).toBe("cooperative");
    expect(d({ property: { associationType: "HOA" } }).condoOrCoop).toBeUndefined();
  });

  it("answers the meth and Illinois lead-notice choices only from a No", () => {
    expect(d({ property: { drugContamination: false, leadHazardOrder: false } })).toMatchObject({ methKnowledge: { value: "none" }, leadMitigationStatus: { value: "none" } });
    const yes = d({ property: { drugContamination: true, leadHazardOrder: true } });
    expect(yes.methKnowledge).toBeUndefined();
    expect(yes.leadMitigationStatus).toBeUndefined();
  });

  it("names the nonresident-alien tenants, with addresses only when each has one", () => {
    const tenants = [
      { firstName: "A", lastName: "B", role: "PRIMARY", nonresidentAlien: true, mailingAddress: "1 Elm St" },
      { firstName: "C", lastName: "D", role: "CO_TENANT", nonresidentAlien: false },
      { firstName: "E", lastName: "F", role: "CO_TENANT", nonresidentAlien: true },
    ];
    const r = d({ tenants });
    expect(r.nonresidentAlienTenants.value).toBe("A B and E F");
    expect(r.nonresidentAlienAddress).toBeUndefined();
    expect(d({ tenants: [tenants[0]] }).nonresidentAlienAddress.value).toBe("1 Elm St");
    expect(d({}).nonresidentAlienTenants).toBeUndefined();
  });

  it("fills storage, the service agent, the building manager and Illinois's renewal address", () => {
    const r = d({
      lease: { storageUnitAssigned: "Locker 4", noticeAddress: "PO Box 1" },
      property: { serviceAgentName: "Agent Co", serviceAgentAddress: "2 Oak", managerCompany: "PM Inc", managerName: "Pat", managerAddress: "3 Main", managerPhone: "555" },
      entity: { contactEmail: "owner@example.com" },
    });
    expect(r).toMatchObject({
      storageSpaceDescription: { value: "Locker 4" },
      serviceRecipient: { value: "agent" },
      buildingManagerContact: { value: "PM Inc, Pat, 3 Main, 555" },
      renewalCancelAddress: { value: "PO Box 1, or by email to owner@example.com" },
    });
    expect(d({ lease: { noticeAddress: "PO Box 1" } }).renewalCancelAddress).toBeUndefined();
  });
});

describe("utility clause answers from the property's Utilities (Taylor, 2026-11-28)", () => {
  const { derivedFacts, buildVariableContext } = require("./clauseVariables");
  const d = (state, facts) => derivedFacts(buildVariableContext({ lease: { facts: {} }, property: { state, facts }, entity: null, tenants: [] }));
  const u = (o) => ({ utilities: { electric: { whoPays: "TENANT_DIRECT" }, gas: { whoPays: "INCLUDED" }, water: { whoPays: "TENANT_DIRECT" }, sewer: { whoPays: "TENANT_DIRECT" }, trash: { whoPays: "NOT_PROVIDED" }, ...o } });

  it("lists the master-metered and shared services, only once every utility is answered", () => {
    const f = u({ water: { whoPays: "CHARGED_BACK", method: "SHARED_SPLIT" }, gas: { whoPays: "CHARGED_BACK", method: "SHARED_SPLIT" }, sewer: { whoPays: "CHARGED_BACK", method: "SUBMETER" } });
    expect(d("IL", f).masterMeteredServices.value).toBe("gas and water");
    expect(d("FL", f).masterMeteredServices.value).toBe("gas, water and sewer");
    expect(d("UT", f).sharedUtilityServices.value).toBe("water");
    expect(d("IL", { utilities: { water: { whoPays: "CHARGED_BACK", method: "SHARED_SPLIT" } } }).masterMeteredServices).toBeUndefined();
    expect(d("IL", u({})).masterMeteredServices).toBeUndefined();
  });

  it("names Illinois's tenant-meter service only when exactly one meter serves outside", () => {
    expect(d("IL", { gasMeterOutsideUnit: true, electricMeterOutsideUnit: false }).tenantMeterUtility.value).toBe("gas");
    expect(d("IL", { gasMeterOutsideUnit: true, electricMeterOutsideUnit: true }).tenantMeterUtility).toBeUndefined();
  });

  it("reads Minnesota's electricity supply, never a split bill", () => {
    expect(d("MN", u({})).electricitySupply.value).toBe("tenant");
    expect(d("MN", u({ electric: { whoPays: "CHARGED_BACK", method: "SUBMETER" } })).electricitySupply.value).toBe("submeter");
    expect(d("MN", u({ electric: { whoPays: "CHARGED_BACK", method: "SHARED_SPLIT" } })).electricitySupply).toBeUndefined();
  });

  it("answers Nevada's exception \"none\" only when nothing is charged back", () => {
    expect(d("NV", u({})).utilityRentException.value).toBe("none");
    expect(d("NV", u({ water: { whoPays: "CHARGED_BACK", method: "SUBMETER" } })).utilityRentException).toBeUndefined();
  });
});

describe("the licensee's name from Your account (Taylor, 2026-11-28)", () => {
  const { derivedFacts, buildVariableContext } = require("./clauseVariables");
  const d = (state, { lease = {}, property = {}, licensed = true } = {}) =>
    derivedFacts(buildVariableContext({ lease: { facts: lease }, property: { state, facts: property }, entity: null, tenants: [], account: { landlordLicensed: licensed }, accountName: "Taylor Example" })).licenseeName;

  it("fills it where the licensee is you", () => {
    expect(d("IN").value).toBe("Taylor Example");
    expect(d("IL").value).toBe("Taylor Example");
    expect(d("OK", { lease: { licenseeRole: "owner" } }).value).toBe("Taylor Example");
  });

  it("leaves it asked otherwise", () => {
    expect(d("IN", { licensed: false })).toBeUndefined();
    expect(d("IL", { property: { managerLicensed: true } })).toBeUndefined();
    expect(d("OK", { lease: { licenseeRole: "poa" } })).toBeUndefined();
  });
});

describe("D.C.'s lead document follows from who will live in or visit the rental (Taylor, 2026-11-28)", () => {
  const { FIELD_BY_VARIABLE, derivedFacts, buildVariableContext } = require("./clauseVariables");
  it("asks about a child under 6 or a pregnant woman, and each Yes names the document", () => {
    const q = FIELD_BY_VARIABLE.lead_clearance_document.q;
    expect(q.label).toBe("Will a child under 6 or a pregnant woman live in or regularly visit the rental?");
    expect(q.options.map((o) => o.value)).toEqual(["none", "clearance", "lead_free", "three_reports"]);
  });
  it("uses the lead-free certification when the unit is certified", () => {
    const d = derivedFacts(buildVariableContext({ lease: { facts: {} }, property: { state: "DC", facts: { certifiedLeadFree: true } }, entity: null, tenants: [] }));
    expect(d.leadClearanceDocument.value).toBe("lead_free");
  });
});

describe("disclosures decided by the facts: Maine, New Jersey, Montana, Washington (Taylor, 2026-11-28)", () => {
  const { derivedFacts, buildVariableContext } = require("./clauseVariables");
  const d = (state, { property = {}, lease = {}, leaseCols = {} } = {}) =>
    derivedFacts(buildVariableContext({ lease: { facts: lease, ...leaseCols }, property: { state, facts: property }, entity: null, tenants: [] }));

  it("Maine: radon and smoking always, energy off when the tenant pays no energy, total price with a recurring fee, wells by water source", () => {
    const r = d("ME", {
      property: { utilities: { electric: { whoPays: "INCLUDED" }, gas: { whoPays: "NOT_PROVIDED" } }, heatingFuel: "electric", waterSource: "PUBLIC", bedBugs: false },
      leaseCols: { petRentAmount: "25.00" },
    });
    expect(r.radonDisclosureGiven).toMatchObject({ value: "yes", note: expect.stringContaining("Maine requires it") });
    expect(r.smokingPolicyGiven.value).toBe("yes");
    expect(r.energyDisclosureGiven.value).toBe("no");
    expect(r.totalPriceDisclosureGiven.value).toBe("yes");
    expect(r.wellResultsGiven.value).toBe("no");
    expect(r.bedBugDisclosureGiven).toBeUndefined();
    const tenantPays = d("ME", { property: { utilities: { electric: { whoPays: "TENANT_DIRECT" } }, waterSource: "WELL", bedBugs: true } });
    expect(tenantPays.energyDisclosureGiven).toBeUndefined();
    expect(tenantPays.totalPriceDisclosureGiven).toBeUndefined();
    expect(tenantPays.wellResultsGiven.value).toBe("yes");
    expect(tenantPays.bedBugDisclosureGiven.value).toBe("yes");
  });

  it("New Jersey: the attachments follow the water-system notice and citation answers", () => {
    expect(d("NJ", { property: { leadExceedanceNoticeNJ: false, leadPenaltyCitationNJ: false } }).leadWaterAttachments.value).toBe("none");
    expect(d("NJ", { property: { leadExceedanceNoticeNJ: true, leadExceedanceCorrectedNJ: false, leadPenaltyCitationNJ: true } }).leadWaterAttachments.value).toBe("both");
    expect(d("NJ", { property: { leadExceedanceNoticeNJ: true, leadExceedanceCorrectedNJ: true, leadPenaltyCitationNJ: false } }).leadWaterAttachments.value).toBe("none");
    expect(d("NJ", { property: { leadExceedanceNoticeNJ: true, leadPenaltyCitationNJ: false } }).leadWaterAttachments).toBeUndefined();
  });

  it("Montana's association paragraph is off with no association; Washington's single-family notice comes from the type", () => {
    expect(d("MT", { property: { associationType: "NONE" } }).associationDocumentsGiven.value).toBe("no");
    expect(d("MT", { property: { associationType: "HOA" } }).associationDocumentsGiven).toBeUndefined();
    expect(d("WA", { property: { propertyType: "SINGLE_FAMILY" } }).fireNoticeDetail.value).toBe("single");
    expect(d("WA", { property: { propertyType: "APARTMENT" } }).fireNoticeDetail).toBeUndefined();
  });
});

describe("fee lists from the lease's Fees section (Taylor, 2026-11-28)", () => {
  const { derivedFacts, buildVariableContext, substituteVariables } = require("./clauseVariables");
  const base = {
    startDate: new Date("2027-06-10T00:00:00Z"),
    endDate: new Date("2028-06-20T00:00:00Z"),
    monthlyRent: "1500.00",
    securityDepositAmount: "1500.00",
    petPolicy: true,
    petRentAmount: "25.00",
    deposits: [{ type: "PET", amountHeld: "300.00" }],
  };
  const ctx = (lease, state = "IL", property = {}) =>
    buildVariableContext({ lease: { ...base, ...lease }, property: { state, facts: property }, entity: null, tenants: [], petDepositAmount: "300.00" });
  const d = (...a) => derivedFacts(ctx(...a));
  const fees = [
    { name: "Application fee", amount: "50.00", frequency: "ONE_TIME", required: true, refundable: false, due: "SIGNING" },
    { name: "Amenity fee", amount: "40.00", frequency: "MONTHLY", required: true, due: "WITH_RENT" },
    { name: "Gym membership", amount: "20.00", frequency: "MONTHLY", required: false, due: "WITH_RENT" },
  ];

  it("waits until you say whether you charge other fees", () => {
    expect(d({ facts: {} }).nonrefundableFeesList).toBeUndefined();
    expect(d({ facts: { chargesFees: false } }).nonrefundableFeesList.value).toBe("None");
  });

  it("lists the move-in amounts with when each is due", () => {
    const r = d({ facts: { firstRentDue: "SIGNING", depositsDue: "MOVE_IN", firstMonthRent: "PRORATED", firstMonthAmount: 1050 }, fees });
    expect(r.amountsDueAtSigning.value).toBe(
      "prorated Rent for June 10, 2027 through June 30, 2027 of $1,050.00, due at signing; the security deposit of $1,500.00, due on or before the start date; the pet deposit of $300.00, due on or before the start date; Application fee of $50.00, due at signing",
    );
  });

  it("lists required fees (with pet rent), nonrefundable fees, and Minnesota's total", () => {
    const r = d({ facts: {}, fees }, "MN");
    expect(r.nonoptionalFeesList.value).toBe("pet rent of $25.00 per month, due with each month's Rent; Application fee of $50.00, due at signing; Amenity fee of $40.00 per month, due with each month's Rent");
    expect(r.nonrefundableFeesList.value).toBe("Application fee of $50.00");
    expect(r.totalMonthlyPayment.value).toBe("1565.00");
  });

  it("builds Virginia's rent and deposit breakdowns and one-time charges", () => {
    const r = d({ facts: { firstMonthRent: "FULL" }, fees }, "VA");
    expect(r.rentItemization.value).toBe("base rent $1,500.00; pet rent $25.00; Amenity fee $40.00; total $1,565.00");
    expect(r.depositItemization.value).toBe("security deposit $1,500.00; pet deposit $300.00; total $1,800.00");
    expect(r.oneTimeChargesList.value).toBe("Application fee of $50.00, due at signing");
  });

  it("itemizes a charged-back utility in Virginia by how it's figured", () => {
    const r = d({ facts: { chargesFees: false }, fees: [] }, "VA", { utilities: { water: { whoPays: "CHARGED_BACK", method: "SUBMETER" } } });
    expect(r.rentItemization.value).toBe("base rent $1,500.00; pet rent $25.00; water, billed each month from this unit's own meter; total $1,525.00 plus the utility charges listed");
    expect(d({ facts: { chargesFees: false }, fees: [] }, "VA", { utilities: { water: { whoPays: "CHARGED_BACK", method: "FLAT" } } }).rentItemization).toBeUndefined();
  });

  it("lists Arizona's nonrefundable fees and North Dakota's fees with what each pays for", () => {
    const rows = [
      { name: "Cleaning fee", amount: "150.00", frequency: "ONE_TIME", required: true, refundable: false, due: "MOVE_IN", purpose: "to clean the property after move-out" },
      { name: "Amenity fee", amount: "40.00", frequency: "MONTHLY", required: true, due: "WITH_RENT", purpose: "for the pool and gym" },
    ];
    expect(d({ facts: {}, fees: rows }, "AZ").nonrefundableFees.value).toBe("Cleaning fee of $150.00, to clean the property after move-out");
    expect(d({ facts: {}, fees: rows }, "ND").nonrefundableFees.value).toBe(
      "pet rent of $25.00 per month, for keeping the approved pets; Cleaning fee of $150.00, to clean the property after move-out; Amenity fee of $40.00 per month, for the pool and gym",
    );
    expect(d({ facts: {}, fees: [{ ...rows[0], purpose: null }] }, "AZ").nonrefundableFees).toBeUndefined();
  });

  it("lists charges owed only if something happens, and keeps them out of the scheduled lists", () => {
    const rows = [...fees, { name: "Lockout fee", amount: "50.00", frequency: "ONE_TIME", required: true, refundable: null, due: "IF_EVENT", dueNote: "Landlord lets Tenant in after a lockout" }];
    const il = d({ facts: {}, fees: rows }, "IL");
    expect(il.conditionalChargesList.value).toBe("Lockout fee of $50.00, owed only if Landlord lets Tenant in after a lockout");
    expect(il.nonoptionalFeesList.value).not.toContain("Lockout");
    expect(d({ facts: {}, fees }, "IL").conditionalChargesList.value).toBe("no other charges");
    expect(d({ facts: {}, fees }, "MN").conditionalChargesList.value).toBe("None");
  });

  it("puts Illinois' holdover charge in the first-page box when its clause is on the lease (765 ILCS 705/35(b))", () => {
    const on = [{ sourceTemplateId: "holdover-rate-il" }];
    expect(d({ facts: { holdoverDailyRate: 80 }, fees, leaseClauses: on }, "IL").conditionalChargesList.value).toBe("Holdover charge, $80.00 for each day Tenant stays after this Lease ends without Landlord's written agreement (see the Holdover section)");
    expect(d({ facts: {}, fees, leaseClauses: on }, "IL").conditionalChargesList.value).toMatch(/^Holdover charge, the amount stated in this Lease/);
    expect(d({ facts: { holdoverDailyRate: 80 }, fees, leaseClauses: [{ ...on[0], deleted: true }] }, "IL").conditionalChargesList.value).toBe("no other charges");
  });

  it("adds a flat utility charge to Virginia's rent breakdown", () => {
    const r = d({ facts: { chargesFees: false }, fees: [] }, "VA", { utilities: { trash: { whoPays: "CHARGED_BACK", method: "FLAT", flatAmount: 30 } } });
    expect(r.rentItemization.value).toBe("base rent $1,500.00; pet rent $25.00; trash $30.00; total $1,555.00");
  });

  it("works out Minnesota's prorated months", () => {
    const r = d({ facts: { firstMonthRent: "PRORATED", firstMonthAmount: 1050 } }, "MN");
    expect(r.proratedRentList.value).toBe("June 10, 2027 through June 30, 2027: $1,050.00; June 1, 2028 through June 20, 2028: $1,000.00");
    // Rent due the 5th (2026-12-07): the partial periods run from and to the
    // due day; the last at the daily rate over June's 30 calendar days
    // (Minn. Stat. § 504B.116(b)): June 5 to 20, 2028 is 16 days, $800.00.
    expect(d({ rentDueDay: 5, facts: { firstMonthRent: "PRORATED", firstMonthAmount: 1050 } }, "MN").proratedRentList.value).toBe(
      "June 10, 2027 through July 4, 2027: $1,050.00; June 5, 2028 through June 20, 2028: $800.00",
    );
    // A full first payment isn't prorated, so only the last period is listed.
    expect(d({ facts: { firstMonthRent: "FULL" } }, "MN").proratedRentList.value).toBe("June 1, 2028 through June 20, 2028: $1,000.00");
  });

  it("waits for the First month answer on a lease starting off its due day (2026-11-30)", () => {
    const due = { firstRentDue: "SIGNING", depositsDue: "MOVE_IN" };
    const r = d({ facts: due, fees }, "VA");
    expect(r.amountsDueAtSigning).toBeUndefined();
    expect(r.oneTimeChargesList).toBeUndefined();
    expect(d({ facts: { ...due, firstMonthRent: "PRORATED" }, fees }, "VA").oneTimeChargesList.value).toBe(
      "prorated rent from 6/10/2027 through 6/30/2027, $1,050.00; Application fee of $50.00, due at signing",
    );
  });

  it("a lease starting on its due day pays a full month, whatever First month says", () => {
    const r = d({ startDate: "2027-06-01T00:00:00.000Z", facts: { firstRentDue: "SIGNING", depositsDue: "MOVE_IN", firstMonthRent: "PRORATED", firstMonthAmount: 900 }, fees }, "VA");
    expect(r.amountsDueAtSigning.value).toContain("the first month's Rent of $1,500.00, due at signing");
    expect(r.oneTimeChargesList.value).toBe("Application fee of $50.00, due at signing");
    expect(d({ startDate: "2027-06-01T00:00:00.000Z", facts: { firstRentDue: "SIGNING", depositsDue: "MOVE_IN" }, fees }, "VA").amountsDueAtSigning.value).toContain("$1,500.00");
  });

  it("uses the worked-out prorated amount when the first month's box is left blank", () => {
    const r = d({ facts: { firstRentDue: "SIGNING", depositsDue: "MOVE_IN", firstMonthRent: "PRORATED" }, fees }, "MN");
    expect(r.proratedRentList.value).toBe("June 10, 2027 through June 30, 2027: $1,050.00; June 1, 2028 through June 20, 2028: $1,000.00");
    expect(r.amountsDueAtSigning.value).toContain("prorated Rent for June 10, 2027 through June 30, 2027 of $1,050.00, due at signing");
  });
});

// Fla. Stat. § 83.595(4): an early termination fee only with no more than 60
// days' notice; capped on every Florida lease (Taylor, 2026-11-29).
describe("Florida's early termination notice", () => {
  const { validateFacts } = require("./factCatalog");
  it("is at most 60 days in Florida only", () => {
    expect(validateFacts("lease", { earlyTerminationDays: 61 }, "FL").error).toMatch(/60 days/);
    expect(validateFacts("lease", { earlyTerminationDays: 60 }, "FL").error).toBeUndefined();
    expect(validateFacts("lease", { earlyTerminationDays: 90 }, "CO").error).toBeUndefined();
  });
});

// Wyo. Stat. § 37-1-101(a)(vi)(H)(VI): metered or other direct sales of a
// utility to tenants aren't exempt; water alone has a carve-back (2026-11-29).
describe("Wyoming's charged-back utility warning", () => {
  const { CATALOG } = require("./factCatalog");
  it("names electricity and gas when charged back, in Wyoming only", () => {
    const w = CATALOG.property.find((q) => q.id === "utilities").warnWhen;
    expect(Object.keys(w)).toEqual(["WY"]);
    expect(w.WY.utilities).toEqual(["electric", "gas"]);
    expect(w.WY.values).toEqual(["CHARGED_BACK"]);
  });
});

// The Systems items answer the building's sprinkler and fire alarm questions
// (Taylor, 2026-11-29: "yes, connect them that way").
describe("fire sprinkler and fire alarm answers from Property Specs", () => {
  const { fireSafetyFromItems } = require("./specFacts");
  const { buildVariableContext } = require("./clauseVariables");
  const sprinkler = { kind: "sprinklerSystem", active: true };
  it("an item means has; no item means does not have only once every system is listed", () => {
    expect(fireSafetyFromItems({ appliances: [sprinkler], facts: {} })).toEqual({ buildingFireSprinkler: "has" });
    expect(fireSafetyFromItems({ appliances: [], facts: {} })).toEqual({});
    expect(fireSafetyFromItems({ appliances: [{ ...sprinkler, active: false }], facts: { systemsListed: true } })).toEqual({ buildingFireSprinkler: "does not have", buildingFireAlarm: "does not have" });
  });
  it("prints in the clause, and the landlord's own answer wins", () => {
    const ctx = (facts) => buildVariableContext({ lease: { facts: {} }, property: { state: "CT", facts, appliances: [sprinkler] }, entity: null, tenants: [] });
    expect(ctx({}).building_fire_sprinkler).toBe("has");
    expect(ctx({ buildingFireSprinkler: "does not have" }).building_fire_sprinkler).toBe("does not have");
  });
});

describe("the Virgin Islands interest cap (2026-11-30)", () => {
  it("refuses more than 18.5 percent a year, read from 11 V.I.C. § 951(b)(1)", () => {
    const { limitError } = require("./factCatalog");
    const q = LEASE_FIELDS.find((f) => f.id === "unpaidInterestPercent");
    expect(limitError(q, 18.5, "VI")).toBeNull();
    expect(limitError(q, 19, "VI")).toMatch(/18\.5 percent/);
  });
});
