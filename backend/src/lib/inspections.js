// Move-in and move-out inspections (Taylor, 2026-12-03; docs/product-spec.md).
// An inspection lists the property's active Property Specs items, grouped by
// room: the same list as Specs. Each item's room and name are copied in, so an
// inspection the tenant signed never changes when Specs do.
const { kindLabel } = require("./specKinds");

const CONDITIONS = ["GOOD", "FAIR", "POOR", "MISSING", "DAMAGED"];

// Phone photos and videos. iPhones send HEIC unless the browser converts it.
const MEDIA_TYPES = ["image/jpeg", "image/png", "image/webp", "image/heic", "image/heif", "video/mp4", "video/quicktime", "video/webm"];
// The renewal walk-through (Taylor, 2026-12-05) is optional: damage it finds
// is charged to the current tenants on a maintenance request.
const KINDS = { "move-in": "MOVE_IN", "move-out": "MOVE_OUT", renewal: "RENEWAL", "tenant-form": "TENANT_FORM" };
const WATER_LABELS = { POOL: "Pool", HOT_TUB: "Hot tub", POND: "Pond", FOUNTAIN: "Fountain", OTHER: "Water feature" };

const FIXTURE_LABELS = {
  SINK: "Sink", FAUCET: "Faucet", SHOWER_TUB: "Shower / Tub", TOILET: "Toilet", HARDWARE: "Hardware",
  DOOR: "Door", WINDOW: "Window", WINDOW_COVERING: "Blinds or window covering", LIGHT_FIXTURE: "Light fixture",
  OUTLET_SWITCH: "Outlets and switches", CABINET: "Cabinets", CLOSET: "Closet", SCREEN: "Screen", CEILING_FAN: "Ceiling fan", OTHER: "Other",
};

const withDetail = (base, detail) => (detail ? `${base} (${detail})` : base);

// Each Specs model, in the order its items show within a room.
const SPEC_SOURCES = [
  // The paint item covers the walls and the ceiling (Taylor, 2026-12-03).
  { type: "paint", model: "paintSpec", name: (r) => withDetail("Walls and ceiling", r.colorName) },
  { type: "flooring", model: "flooringSpec", name: (r) => withDetail("Floor", r.type) },
  { type: "countertop", model: "countertopSpec", name: (r) => withDetail("Countertop", r.material) },
  { type: "backsplash", model: "backsplashSpec", name: (r) => withDetail("Backsplash", r.material) },
  { type: "fixture", model: "fixture", name: (r) => withDetail(FIXTURE_LABELS[r.fixtureType] || "Fixture", r.description) },
  // An older appliance may have no type: its make tells it apart.
  { type: "appliance", model: "appliance", name: (r) => withDetail(kindLabel(r.kind) || "Appliance", r.description || (!kindLabel(r.kind) && [r.make, r.model].filter(Boolean).join(" "))) },
  { type: "furniture", model: "furnitureItem", name: (r) => withDetail(kindLabel(r.kind) || r.kind || "Furniture", r.description) },
  { type: "exterior", model: "exteriorFeature", name: (r) => r.name || "Exterior feature" },
  { type: "water", model: "waterFeature", name: (r) => withDetail(WATER_LABELS[r.kind] || "Water feature", r.name) },
];
const SOURCE_ORDER = Object.fromEntries(SPEC_SOURCES.map((s, i) => [s.type, i]));
const NO_ROOM = "No room picked";

const roomOf = (record) => (record.location && String(record.location).trim()) || NO_ROOM;

// The property's active Specs items as inspection items (without ids).
async function specItemsFor(prisma, propertyId) {
  const lists = await Promise.all(
    SPEC_SOURCES.map((s) => prisma[s.model].findMany({ where: { propertyId, active: true }, orderBy: { createdAt: "asc" } })),
  );
  const items = [];
  SPEC_SOURCES.forEach((s, i) => {
    for (const r of lists[i]) items.push({ specType: s.type, specId: r.id, room: roomOf(r), name: s.name(r) });
  });
  return sortItems(items);
}

function sortItems(items) {
  return [...items]
    .sort((a, b) => a.room.localeCompare(b.room, undefined, { numeric: true }) || SOURCE_ORDER[a.specType] - SOURCE_ORDER[b.specType] || a.name.localeCompare(b.name))
    .map((item, i) => ({ ...item, sortOrder: i }));
}

const keyOf = (item) => `${item.specType}:${item.specId}`;

// What a sync does to a draft inspection: add Specs items it doesn't list yet,
// update the room and name of the ones it does, and drop items whose Specs
// record was retired or deleted, unless the landlord already rated, noted or photographed them.
function planSync(existing, current) {
  const now = new Map(current.map((c) => [keyOf(c), c]));
  const had = new Set(existing.map(keyOf));
  const add = current.filter((c) => !had.has(keyOf(c)));
  const update = [];
  const remove = [];
  for (const e of existing) {
    const c = now.get(keyOf(e));
    if (!c) {
      if (!e.condition && !e.note && !(e.media && e.media.length)) remove.push(e.id);
    } else if (c.room !== e.room || c.name !== e.name || c.sortOrder !== e.sortOrder) {
      update.push({ id: e.id, room: c.room, name: c.name, sortOrder: c.sortOrder });
    }
  }
  return { add, update, remove };
}

// Carry-over (Taylor): a move-in starts from the property's last move-out,
// matched item by item; each stays "carried over" until confirmed or changed.
function carryOver(items, lastMoveOutItems) {
  const prior = new Map((lastMoveOutItems || []).map((p) => [keyOf(p), p]));
  return items.map((item) => {
    const p = prior.get(keyOf(item));
    if (!p || (!p.condition && !p.note)) return item;
    return { ...item, condition: p.condition, note: p.note, carriedOver: true, carriedFromItemId: p.id };
  });
}

// The condition both parties accept: the item's own, unless the party who
// filled in the inspection agreed with a dispute and gave a corrected one.
function effectiveCondition(item, reviews = item.reviews || []) {
  const agreed = reviews.find((r) => r.itemId === item.id && r.verdict === "ACCURATE" && r.agreedCondition);
  return agreed ? agreed.agreedCondition : item.condition;
}

// An item still needs the landlord: no condition yet, or carried over and not confirmed.
const itemLeft = (item) => !item.condition || item.carriedOver;
const inspectionView = (inspection) => ({
  ...inspection,
  // Additions from a response are the other party's, not the inspection's own.
  left: (inspection.items || []).filter((i) => !i.addedBy && itemLeft(i)).length,
  frozen: Boolean(inspection.frozenAt),
});

module.exports = { WATER_LABELS, CONDITIONS, MEDIA_TYPES, KINDS, FIXTURE_LABELS, SPEC_SOURCES, NO_ROOM, specItemsFor, sortItems, planSync, carryOver, effectiveCondition, itemLeft, inspectionView };
