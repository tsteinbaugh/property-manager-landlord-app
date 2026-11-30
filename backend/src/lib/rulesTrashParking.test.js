const { PROPERTY_FIELDS, LEASE_FIELDS } = require("./clauseFields");
const { CATALOG, isVisible, validateFacts } = require("./factCatalog");
const { DERIVE } = require("./clauseVariables");

// The Rules and Trash and recycling cards and the Parking additions (Taylor, 2026-11-28).
describe("rules, trash and recycling, and parking on the property page", () => {
  const q = (id) => CATALOG.property.find((x) => x.id === id);
  const get = (id, facts, extra = {}) => DERIVE[id].get({ property: { facts, ...extra } });

  it("asks them once on the property, in every state", () => {
    for (const [id, place] of [["hasWrittenRules", "property.rules"], ["propertyRulesList", "property.rules"], ["trashHauling", "property.trash"], ["recyclingInstructions", "property.trash"], ["garbageCollectionPoint", "property.trash"], ["towCompanyInfo", "property.parking"], ["guestParkingPermit", "property.parking"], ["smartAccessMethod", "specs.fixtures"]]) {
      expect(q(id)?.place, id).toBe(place);
    }
    expect(isVisible(q("trashHauling"), ["CO"], {})).toBe(true);
    expect(isVisible(q("enforcesParkingRules"), ["WY"], {})).toBe(true);
    expect(isVisible(q("towCompanyInfo"), ["CO"], {})).toBe(false);
    expect(isVisible(q("towCompanyInfo"), ["CO"], { enforcesParkingRules: true })).toBe(true);
    expect(isVisible(q("recyclingLocation"), ["OR"], {})).toBe(false);
    expect(isVisible(q("recyclingLocation"), ["OR"], { recyclingElsewhere: true })).toBe(true);
    expect(isVisible(q("guestPermitFee"), ["CO"], { guestParking: true, guestParkingPermit: "yes" })).toBe(true);
    // Rules change, so each new lease asks.
    expect(q("propertyRulesList").recheck).toBe(true);
    // Utah's window air conditioner rule stays on the lease with its notice question.
    expect(LEASE_FIELDS.find((x) => x.id === "windowAcRule").place).toBe("lease.clause");
  });

  it("keeps the rules one per item", () => {
    expect(validateFacts("property", { propertyRulesList: ["Quiet hours start at 10 p.m.", "The pool is closed October 1 to March 1"] }, "CO").error).toBeUndefined();
    expect(validateFacts("property", { propertyRulesList: ["ok", ""] }, "CO").error).toBeDefined();
    expect(validateFacts("property", { propertyRulesList: "Quiet hours" }, "CO").error).toBeDefined();
  });

  it("prints the rules numbered, or none", () => {
    const facts = { hasWrittenRules: true, propertyRulesList: ["Quiet hours start at 10 p.m.", "The pool is closed October 1 to March 1."] };
    expect(get("propertyRules", facts)).toBe("(1) Quiet hours start at 10 p.m.; (2) The pool is closed October 1 to March 1");
    expect(get("writtenRules", facts)).toBe("listed");
    expect(get("propertyRules", { hasWrittenRules: false })).toBe("none");
    expect(get("writtenRules", { hasWrittenRules: false })).toBe("none");
    expect(get("propertyRules", {})).toBeNull();
    expect(LEASE_FIELDS.find((x) => x.id === "writtenRules").options.find((o) => o.value === "listed").print).toBe("{{property_rules}}");
  });

  it("keeps recycling with the trash unless it's kept somewhere else", () => {
    expect(get("recyclingLocation", {}, { trashCanStorageLocation: "the side of the garage" })).toBe("the side of the garage");
    expect(get("recyclingLocation", { recyclingElsewhere: true }, { trashCanStorageLocation: "the side of the garage" })).toBeNull();
  });

  it("fills guest parking and Texas's apartment complex question from what the property page already has", () => {
    expect(get("guestParkingLocation", { guestParking: true, guestParkingTypes: ["STREET"] })).toBe("street");
    expect(get("guestParkingLocation", { guestParking: true, guestParkingTypes: ["LOT", "ASSIGNED"] })).toBe("designated");
    expect(get("guestParkingLocation", { guestParking: true, guestParkingTypes: ["STREET", "LOT"] })).toBeNull();
    expect(get("guestParkingRules", { guestParking: false })).toBe("Guest parking is not allowed.");
    expect(get("guestParkingRules", { guestParking: true, guestParkingWhere: "the spaces marked Visitor", guestParkingLimits: "no parking from 2 to 6 a.m." })).toBe("Guests may park only in the spaces marked Visitor. Limits: no parking from 2 to 6 a.m.");
    expect(get("guestParkingRules", { guestParking: true, guestParkingWhere: "the spaces marked Visitor", guestParkingLimits: "none" })).toBe("Guests may park only in the spaces marked Visitor.");
    expect(get("apartmentComplex", { propertyType: "APARTMENT" })).toBe("yes");
    expect(get("apartmentComplex", { propertyType: "SINGLE_FAMILY" })).toBe("no");
    expect(get("apartmentComplex", { propertyType: "TOWNHOUSE" })).toBeNull();
  });
});

// Questions moved to a page or answered from one (Taylor, 2026-11-29).
describe("the manager and month-to-month notice questions", () => {
  const lq = (id) => CATALOG.lease.find((x) => x.id === id);

  it("answers who manages the property from the Property manager card, and asks only when it is empty", () => {
    expect(DERIVE.propertyManagedBy.get({ property: { facts: { managerCompany: "Acme Management" } } })).toBe("manager");
    expect(DERIVE.propertyManagedBy.get({ property: { facts: { managerName: "Pat Lee" } } })).toBe("manager");
    expect(DERIVE.propertyManagedBy.get({ property: { facts: {} } })).toBe(null);
  });

  it("asks the month-to-month and week-to-week notice days on the lease page's Notice periods card", () => {
    for (const id of ["monthToMonthNotice", "periodicNoticeDays", "tenantMonthlyNoticeDays", "weeklyTenancyNoticeDays", "tenantWeeklyNoticeDays"]) {
      expect(LEASE_FIELDS.find((x) => x.id === id).place, id).toBe("lease.noticePeriods");
    }
    // Virginia asks for the days only when the lease sets its own period.
    expect(isVisible(lq("periodicNoticeDays"), ["VA"], {})).toBe(false);
    expect(isVisible(lq("periodicNoticeDays"), ["VA"], { monthToMonthNotice: "custom" })).toBe(true);
    expect(isVisible(lq("periodicNoticeDays"), ["OH"], {})).toBe(true);
  });
});
