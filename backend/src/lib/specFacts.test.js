const { appliancesProvided, excludedAppliances, furnitureList, alarmList, suppliedEquipmentList } = require("./specFacts");
const { DERIVE } = require("./clauseVariables");

// Lease answers built from Property Specs items (Taylor, 2026-11-28).
describe("lease answers from Property Specs items", () => {
  const fridge = { kind: "refrigerator", leaseTerm: "COVERED", location: "Kitchen" };
  const oldWasher = { kind: "washer", leaseTerm: "AS_IS", location: "Garage" };

  it("reads each appliance's lease term, and a missing kind as not provided only once the list is complete", () => {
    const open = appliancesProvided({ appliances: [fridge, oldWasher], facts: {} });
    expect(open).toEqual({ refrigerator: "COVERED", washer: "AS_IS" });
    const complete = appliancesProvided({ appliances: [fridge], facts: { appliancesListed: true } });
    expect(complete.refrigerator).toBe("COVERED");
    expect(complete.dishwasher).toBe("NOT_PROVIDED");
    // Cooling is on the Systems card, so its list has its own Yes.
    expect(complete.centralAir).toBeUndefined();
    expect(appliancesProvided({ appliances: [], facts: { systemsListed: true } }).centralAir).toBe("NOT_PROVIDED");
  });

  it("keeps an answer from before the items for any kind still open", () => {
    expect(appliancesProvided({ appliances: [fridge], facts: { appliancesProvided: { refrigerator: "AS_IS", range: "COVERED" } } })).toEqual({ refrigerator: "COVERED", range: "COVERED" });
  });

  it("lists the as-is items, the furniture and the alarms with their rooms", () => {
    expect(excludedAppliances({ appliances: [fridge, oldWasher], facts: {} })).toBe("washer (Garage)");
    expect(excludedAppliances({ appliances: [fridge], facts: {} })).toBeNull();
    expect(excludedAppliances({ appliances: [fridge], facts: { appliancesListed: true, systemsListed: true } })).toBe("none");
    expect(furnitureList({ furnitureItems: [{ kind: "diningChairs", quantity: 4, location: "Dining room" }, { kind: "other", description: "Piano" }] })).toBe("4 dining chairs (Dining room) and Piano");
    expect(furnitureList({ furnitureItems: [{ kind: "diningSet", quantity: 6, location: "Dining room" }] })).toBe("dining set with a table and 6 chairs (Dining room)");
    expect(furnitureList({ furnitureItems: [{ kind: "diningSet" }] })).toBe("dining set with a table and chairs");
    expect(alarmList({ appliances: [{ kind: "smokeAlarm", location: "Bedroom 1" }, { kind: "coAlarm", location: "Hallway" }, fridge] })).toBe("smoke alarm (Bedroom 1) and carbon monoxide alarm (Hallway)");
    expect(furnitureList({ furnitureItems: [] })).toBeNull();
  });

  it("lists supplied equipment by type, leaving out as-is items and alarms; an untyped item reads by its room", () => {
    expect(suppliedEquipmentList([{ ...fridge, make: "Whirlpool" }, oldWasher, { kind: "smokeAlarm", location: "Hallway" }, { kind: "furnace", location: "Basement" }, { location: "Laundry" }])).toBe(
      "refrigerator in the kitchen (Whirlpool); furnace in the basement; Laundry",
    );
  });

  it("fills the lease's lists from the property's items", () => {
    const property = { state: "CO", facts: {}, appliances: [{ kind: "smokeAlarm", location: "Hallway" }], furnitureItems: [{ kind: "couch", location: "Living room" }] };
    expect(DERIVE.alarmList.get({ property })).toBe("smoke alarm (Hallway)");
    expect(DERIVE.landlordFurniture.get({ property })).toBe("couch or sofa (Living room)");
    expect(DERIVE.excludedAppliances.get({ property })).toBeNull();
  });

  it("lists the furniture and its condition from the move-in inspection, once every piece is rated", () => {
    const items = [{ name: "Couch or sofa", room: "Living Room", condition: "GOOD", note: null }, { name: "Dining set", room: "No room picked", condition: "FAIR", note: "Scratch on the top" }];
    expect(DERIVE.furnishingsInventory.get({ lease: { inspections: [{ items }] } })).toBe("Couch or sofa (Living Room): Good; Dining set: Fair, Scratch on the top");
    expect(DERIVE.furnishingsInventory.get({ lease: { inspections: [{ items: [{ ...items[0], condition: null }] }] } })).toBeNull();
    expect(DERIVE.furnishingsInventory.get({ lease: {} })).toBeNull();
  });
});
