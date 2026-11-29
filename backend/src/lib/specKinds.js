// The type pickers on Property Specs (Taylor, 2026-11-28): appliances and
// systems share the Appliance record, split into two cards by kind; furniture
// has its own record. Every kind in factCatalog's APPLIANCE_KINDS (the lease's
// appliance list) is here, so the lease's appliance answers come from the items.

const APPLIANCE_ITEM_KINDS = [
  { value: "refrigerator", label: "Refrigerator" },
  { value: "range", label: "Range or stove" },
  { value: "dishwasher", label: "Dishwasher" },
  { value: "microwave", label: "Microwave" },
  { value: "washer", label: "Washer" },
  { value: "dryer", label: "Dryer" },
  { value: "freezer", label: "Freezer" },
  { value: "garbageDisposal", label: "Garbage disposal" },
  { value: "garageDoorOpener", label: "Garage door opener" },
  { value: "otherAppliance", label: "Other appliance" },
];

const SYSTEM_KINDS = [
  { value: "furnace", label: "Furnace" },
  { value: "boiler", label: "Boiler" },
  { value: "heatPump", label: "Heat pump" },
  { value: "waterHeater", label: "Water heater" },
  { value: "centralAir", label: "Central air conditioning" },
  { value: "windowAc", label: "Window or wall air conditioner" },
  { value: "evaporativeCooler", label: "Evaporative (swamp) cooler" },
  { value: "waterSoftener", label: "Water softener" },
  { value: "sumpPump", label: "Sump pump" },
  { value: "smokeAlarm", label: "Smoke alarm" },
  { value: "coAlarm", label: "Carbon monoxide alarm" },
  { value: "sprinklerSystem", label: "Fire sprinkler system" },
  { value: "fireAlarmSystem", label: "Fire alarm system" },
  { value: "securitySystem", label: "Security system" },
  { value: "otherSystem", label: "Other system" },
];

const OTHER_KINDS = ["otherAppliance", "otherSystem", "other"];

const FURNITURE_KINDS = [
  { value: "bedFrame", label: "Bed frame" },
  { value: "mattress", label: "Mattress" },
  { value: "dresser", label: "Dresser" },
  { value: "nightstand", label: "Nightstand" },
  { value: "couch", label: "Couch or sofa" },
  { value: "loveseat", label: "Loveseat" },
  { value: "armchair", label: "Armchair" },
  { value: "coffeeTable", label: "Coffee table" },
  { value: "endTable", label: "End table" },
  { value: "diningTable", label: "Dining table" },
  { value: "diningChairs", label: "Dining chairs" },
  { value: "diningSet", label: "Dining set (table and chairs)" },
  { value: "desk", label: "Desk" },
  { value: "deskChair", label: "Desk chair" },
  { value: "bookshelf", label: "Bookshelf" },
  { value: "tv", label: "TV" },
  { value: "tvStand", label: "TV stand" },
  { value: "lamp", label: "Lamp" },
  { value: "rug", label: "Rug" },
  { value: "curtains", label: "Curtains or blinds" },
  { value: "barStools", label: "Bar stools" },
  { value: "patioFurniture", label: "Patio furniture" },
  { value: "other", label: "Other" },
];

// Where an item is (the field stays `location`; shown as "Room"). The
// property's own bedrooms and bathrooms come first, from its room counts.
const ROOMS = ["Kitchen", "Living room", "Dining room", "Family room", "Laundry", "Hallway", "Entry", "Office", "Garage", "Basement", "Attic", "Utility room", "Closet", "Outside"];

const APPLIANCE_TERMS_ON_ITEMS = ["COVERED", "AS_IS"];

const labelOf = (kinds, value) => kinds.find((k) => k.value === value)?.label;
const kindLabel = (value) => labelOf(APPLIANCE_ITEM_KINDS, value) || labelOf(SYSTEM_KINDS, value) || labelOf(FURNITURE_KINDS, value) || null;

module.exports = { APPLIANCE_ITEM_KINDS, SYSTEM_KINDS, FURNITURE_KINDS, OTHER_KINDS, ROOMS, APPLIANCE_TERMS_ON_ITEMS, kindLabel };
