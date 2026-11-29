// Lease answers built from the items on Property Specs (Taylor, 2026-11-28):
// which appliances the rental provides and on what terms, the appliances there
// as-is, the furniture provided, and the smoke and carbon monoxide alarms.
const { APPLIANCE_KINDS } = require("./factCatalog");
const { OTHER_KINDS, kindLabel } = require("./specKinds");

const COOLING = ["centralAir", "windowAc", "evaporativeCooler"];
// Covered by the alarm and sprinkler clauses, not the appliance list.
const FIRE_SAFETY = ["smokeAlarm", "coAlarm", "sprinklerSystem", "fireAlarmSystem"];

const active = (list) => (list || []).filter((i) => i.active !== false);

// "refrigerator", or what an "Other" item is.
function itemName(item) {
  if (OTHER_KINDS.includes(item.kind)) return item.description || null;
  const label = kindLabel(item.kind);
  return label ? label.charAt(0).toLowerCase() + label.slice(1) : null;
}
const withRoom = (name, item) => (item.location ? `${name} (${item.location})` : name);

function joinList(items) {
  return items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}

// { kind: COVERED | AS_IS | NOT_PROVIDED } for the lease's appliance list. A
// kind with an item takes its item's lease term (Covered wins when there are
// two); a kind with none is Not provided only once the landlord says the list
// is complete (appliances on the Appliances card, cooling on Systems). An
// answer from before the items existed fills any kind still open.
function appliancesProvided(property) {
  const items = active(property?.appliances);
  const facts = property?.facts || {};
  const legacy = facts.appliancesProvided || {};
  const out = {};
  for (const { value: kind } of APPLIANCE_KINDS) {
    const mine = items.filter((i) => i.kind === kind);
    const complete = COOLING.includes(kind) ? facts.systemsListed === true : facts.appliancesListed === true;
    if (mine.some((i) => i.leaseTerm === "COVERED")) out[kind] = "COVERED";
    else if (mine.length && mine.every((i) => i.leaseTerm === "AS_IS")) out[kind] = "AS_IS";
    else if (mine.length === 0 && complete) out[kind] = "NOT_PROVIDED";
    else if (legacy[kind]) out[kind] = legacy[kind];
  }
  return out;
}

// The items there as-is, which the landlord won't maintain. "none" once both
// lists are complete and nothing is as-is.
function excludedAppliances(property) {
  const items = active(property?.appliances).filter((i) => i.leaseTerm === "AS_IS");
  const names = items.map((i) => itemName(i) && withRoom(itemName(i), i)).filter(Boolean);
  if (names.length) return joinList(names);
  const f = property?.facts || {};
  return f.appliancesListed === true && f.systemsListed === true ? "none" : null;
}

// The furniture provided: "4 dining chairs (Dining room)"; a dining set's
// count is its chairs: "dining set with a table and 4 chairs (Dining room)".
function furnitureList(property) {
  const names = active(property?.furnitureItems)
    .map((i) => {
      if (i.kind === "diningSet") return withRoom(i.quantity > 0 ? `dining set with a table and ${i.quantity} chair${i.quantity === 1 ? "" : "s"}` : "dining set with a table and chairs", i);
      const name = itemName(i);
      if (!name) return null;
      return withRoom(i.quantity > 1 ? `${i.quantity} ${name}` : name, i);
    })
    .filter(Boolean);
  return names.length ? joinList(names) : null;
}

// "Does the building have a working fire sprinkler system?" and "a fire alarm
// system?" from the Systems items (Taylor, 2026-11-29: "yes, connect them that
// way"): an item means "has"; no item means "does not have" only once "Is
// every system at the rental listed here?" is Yes; otherwise null (asked).
// The items only, never the landlord's own answer, which callers put first.
// New York's in-the-unit question and Maryland's and Connecticut's "complete
// sprinkler system" stay asked: a listed system needn't be either.
function fireSafetyFromItems(property) {
  const items = active(property?.appliances);
  const listed = property?.facts?.systemsListed === true;
  const out = {};
  for (const [id, kind] of [["buildingFireSprinkler", "sprinklerSystem"], ["buildingFireAlarm", "fireAlarmSystem"]]) {
    if (items.some((i) => i.kind === kind)) out[id] = "has";
    else if (listed) out[id] = "does not have";
  }
  return out;
}

// Each smoke and carbon monoxide alarm and where it is.
function alarmList(property) {
  const names = active(property?.appliances)
    .filter((i) => i.kind === "smokeAlarm" || i.kind === "coAlarm")
    .map((i) => withRoom(itemName(i), i));
  return names.length ? joinList(names) : null;
}

// The appliances and equipment the landlord supplies and maintains: every
// item but those there as-is and the fire safety equipment. An item from
// before types existed reads by its room, as it always has.
function suppliedEquipmentList(appliances) {
  const names = active(appliances)
    .filter((a) => a.leaseTerm !== "AS_IS" && !FIRE_SAFETY.includes(a.kind))
    .map((a) => {
      const detail = [a.make, a.model].filter(Boolean).join(" ");
      const name = a.kind ? itemName(a) : a.location;
      if (!name) return detail || null;
      const where = a.location === "Outside" ? "outside" : `in the ${(a.location || "").toLowerCase()}`;
      const label = a.kind && a.location ? `${name} ${where}` : name;
      return detail ? `${label} (${detail})` : label;
    })
    .filter(Boolean);
  return names.length ? names.join("; ") : null;
}

module.exports = { appliancesProvided, excludedAppliances, furnitureList, alarmList, fireSafetyFromItems, suppliedEquipmentList, COOLING };
