import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import PropertySpecSection from "../components/PropertySpecSection";
import SpecItemDetailFields from "../components/SpecItemDetailFields";
import BackLink from "../components/BackLink";
import { formatDay } from "../lib/dates";
import FactQuestionsCard, { factQuestionsLeft, useFactCatalog } from "../components/FactQuestions";
import { CardFrame, SectionedLayout, StatusChip } from "../components/PageSections";

function money(amount) {
  if (amount === null || amount === undefined) return null;
  return `$${Number(amount).toLocaleString()}`;
}

const PAINT_FIELDS = [
  { key: "location", label: "Location" },
  { key: "brand", label: "Brand" },
  { key: "colorName", label: "Color name" },
  { key: "colorCode", label: "Color code" },
  { key: "sheen", label: "Sheen" },
  { key: "base", label: "Base" },
  { key: "formula", label: "Formula" },
  { key: "gallonsUsed", label: "Gallons used", type: "number" },
  { key: "datePainted", label: "Date painted", type: "date" },
  { key: "paintedBy", label: "Painted by" },
  { key: "touchUpStorageLocation", label: "Touch-up paint storage", placeholder: "Labeled quart, garage shelf" },
  { key: "notes", label: "Notes" },
];

// Flooring/Countertop/Backsplash link to the real Expense that paid for
// them instead of a standalone cost field (no separate number to drift from
// the actual books) — the options depend on that property's fetched
// Expenses, so these three are functions called at render time rather than
// module-level constants like the other four categories.
function expenseLinkField(expenseOptions) {
  return {
    key: "expenseId",
    label: "Linked expense",
    type: "searchable-select",
    options: expenseOptions,
  };
}

function flooringFields(expenseOptions) {
  return [
    { key: "location", label: "Location" },
    { key: "brand", label: "Brand" },
    { key: "productName", label: "Product name" },
    { key: "type", label: "Type", placeholder: "LVP, tile, carpet, hardwood" },
    { key: "sqFtCovered", label: "Sq ft covered", type: "number" },
    { key: "boxesInstalled", label: "Boxes installed", type: "number" },
    { key: "boxesLeftover", label: "Boxes leftover", type: "number" },
    { key: "leftoverStorageLocation", label: "Leftover storage location" },
    { key: "installedBy", label: "Installed by" },
    { key: "installDate", label: "Install date", type: "date" },
    expenseLinkField(expenseOptions),
    { key: "warranty", label: "Warranty" },
    { key: "notes", label: "Notes" },
  ];
}

function countertopFields(expenseOptions) {
  return [
    { key: "location", label: "Location" },
    { key: "brand", label: "Brand" },
    { key: "productName", label: "Product name" },
    { key: "material", label: "Material", placeholder: "Quartz, granite, cultured marble, laminate" },
    { key: "sqFt", label: "Sq ft", type: "number" },
    { key: "installedBy", label: "Installed by" },
    { key: "installDate", label: "Install date", type: "date" },
    expenseLinkField(expenseOptions),
    { key: "warranty", label: "Warranty" },
    { key: "notes", label: "Notes" },
  ];
}

const FIXTURE_TYPE_OPTIONS = [
  { value: "SINK", label: "Sink" },
  { value: "FAUCET", label: "Faucet" },
  { value: "SHOWER_TUB", label: "Shower / Tub" },
  { value: "TOILET", label: "Toilet" },
  { value: "HARDWARE", label: "Hardware" },
  { value: "DOOR", label: "Door" },
  { value: "WINDOW", label: "Window" },
  { value: "WINDOW_COVERING", label: "Blinds or window covering" },
  { value: "LIGHT_FIXTURE", label: "Light fixture" },
  { value: "OUTLET_SWITCH", label: "Outlets and switches" },
  { value: "CABINET", label: "Cabinets" },
  { value: "CLOSET", label: "Closet" },
  { value: "SCREEN", label: "Screen" },
  { value: "CEILING_FAN", label: "Ceiling fan" },
  { value: "OTHER", label: "Other" },
];

const FIXTURE_FIELDS = [
  { key: "location", label: "Location" },
  { key: "fixtureType", label: "Type", type: "select", required: true, options: FIXTURE_TYPE_OPTIONS },
  { key: "description", label: "Description", help: "Which one, if the room has more than one: closet door, front window." },
  { key: "brand", label: "Brand" },
  { key: "model", label: "Model" },
  { key: "finish", label: "Finish" },
  { key: "warranty", label: "Warranty" },
  { key: "notes", label: "Notes", placeholder: "GPF, rough-in, part numbers, recaulk schedule, etc." },
];

// Appliances and systems share one record, split into two cards by type
// (Taylor, 2026-11-28). A type on the lease's appliance list asks whether the
// lease covers it; "Other" asks what it is.
const SELECT = { value: "", label: "Select…" };
const LEASE_TERM_OPTIONS = [SELECT, { value: "COVERED", label: "Covered: you maintain it" }, { value: "AS_IS", label: "There as-is: you won't maintain it" }];
function itemTypeFields(kinds, other, leaseKinds) {
  return [
    { key: "kind", label: "Type", type: "select", required: true, options: [SELECT, ...kinds] },
    { key: "description", label: "What it is", required: true, showIf: (f) => other.includes(f.kind) },
    { key: "leaseTerm", label: "On the lease", type: "select", required: true, options: LEASE_TERM_OPTIONS, showIf: (f) => leaseKinds.includes(f.kind) },
  ];
}
const APPLIANCE_DETAIL_FIELDS = [
  { key: "location", label: "Location" },
  { key: "make", label: "Make" },
  { key: "model", label: "Model" },
  { key: "year", label: "Year", type: "number" },
  { key: "serialNumber", label: "Serial number" },
  { key: "warrantyExpiration", label: "Warranty expiration", type: "date" },
  { key: "maintenanceIntervalDays", label: "Maintenance interval (days)", type: "number" },
  { key: "lastServiceDate", label: "Last service date", type: "date" },
  // Only the types that take a replaceable filter (Taylor, 2026-11-28): a
  // refrigerator's water filter, and the air filter a furnace, heat pump or
  // central air system shares.
  { key: "filterSize", label: "Filter size", showIf: (f) => ["refrigerator", "furnace", "heatPump", "centralAir"].includes(f.kind) },
  { key: "notes", label: "Notes" },
];
const FURNITURE_DETAIL_FIELDS = [
  { key: "location", label: "Location" },
  // A dining set's count is its chairs (Taylor, 2026-11-29: "like the chairs,
  // we can have a quantity field to indicate number of chairs").
  { key: "quantity", label: (f) => (f?.kind === "diningSet" ? "How many chairs" : "How many"), type: "number" },
  { key: "notes", label: "Notes" },
];

// "Dining set (table and 4 chairs)", "4 Dining chairs", "Couch or sofa".
function furnitureName(f) {
  if (f.kind === "diningSet") return f.quantity > 0 ? `Dining set (table and ${f.quantity} chair${f.quantity === 1 ? "" : "s"})` : "Dining set (table and chairs)";
  return f.quantity > 1 ? `${f.quantity} ${f.kindName}` : f.kindName;
}

function backsplashFields(expenseOptions) {
  return [
    { key: "location", label: "Location" },
    { key: "brand", label: "Brand" },
    { key: "productName", label: "Product name" },
    { key: "material", label: "Material" },
    { key: "tileSize", label: "Tile size" },
    { key: "groutColor", label: "Grout color" },
    { key: "groutBrand", label: "Grout brand" },
    { key: "spareTilesOnHand", label: "Spare tiles on hand", type: "number" },
    expenseLinkField(expenseOptions),
    { key: "notes", label: "Notes" },
  ];
}

const EXTERIOR_FIELDS = [
  { key: "location", label: "Location", placeholder: "Front yard, backyard..." },
  { key: "name", label: "Name", placeholder: "Oak tree, front lawn..." },
  { key: "approxAge", label: "Approx. age (years)", type: "number" },
  { key: "size", label: "Size" },
  { key: "lastTrimmedDate", label: "Last trimmed", type: "date" },
  { key: "lastTreatedDate", label: "Last treated", type: "date" },
  { key: "lastFertilizedDate", label: "Last fertilized", type: "date" },
  { key: "notes", label: "Notes" },
];

// Pools, hot tubs, ponds and fountains (2026-12-05): their own records with maintenance.
const WATER_KIND_OPTIONS = [
  { value: "POOL", label: "Pool" },
  { value: "HOT_TUB", label: "Hot tub" },
  { value: "POND", label: "Pond" },
  { value: "FOUNTAIN", label: "Fountain" },
  { value: "OTHER", label: "Other" },
];
const WATER_FIELDS = [
  { key: "kind", label: "Type", type: "select", options: WATER_KIND_OPTIONS },
  { key: "name", label: "Name" },
  { key: "location", label: "Location", placeholder: "Backyard, rooftop..." },
  { key: "sizeGallons", label: "Size (gallons)", type: "number" },
  { key: "sanitizer", label: "Sanitizer", placeholder: "Chlorine, salt, bromine..." },
  { key: "equipment", label: "Equipment", placeholder: "Pump, filter, heater (make and model)" },
  { key: "fenced", label: "Fenced or behind a barrier?", type: "yesno" },
  { key: "cover", label: "Cover" },
  { key: "lastServicedDate", label: "Last serviced", type: "date" },
  { key: "lastWaterTestDate", label: "Last water test", type: "date" },
  { key: "openedDate", label: "Opened for the season", type: "date" },
  { key: "closedDate", label: "Closed for the season", type: "date" },
  { key: "notes", label: "Notes" },
];
const waterKindLabel = (kind) => WATER_KIND_OPTIONS.find((o) => o.value === kind)?.label || "Water feature";

// Property.bedrooms/bathrooms seed placeholder room slots in the By Room view — e.g. a
// property with 3 bedrooms and 2.5 bathrooms always shows "Bedroom 1".."Bedroom 3",
// "Bathroom 1"/"Bathroom 2", and "Half Bathroom", even before any spec item is tagged to
// them, so it's visible at a glance which rooms still need specs entered. Taylor's call
// (memory `project_property_attributes_specs_linkage`): these counts should actually
// drive the room list, not just sit as a disconnected number.
function seededRoomLabels(property) {
  const labels = [];
  const bedrooms = Number(property.bedrooms) || 0;
  for (let i = 1; i <= bedrooms; i++) labels.push(`Bedroom ${i}`);
  const bathrooms = Number(property.bathrooms) || 0;
  const fullBaths = Math.floor(bathrooms);
  for (let i = 1; i <= fullBaths; i++) labels.push(`Bathroom ${i}`);
  if (bathrooms - fullBaths >= 0.5 - 1e-9) labels.push("Half Bathroom");
  return labels;
}

function roomSummary(item) {
  switch (item.category) {
    case "Paint":
      return [item.brand, item.colorName].filter(Boolean).join(" · ") || "Paint";
    case "Flooring":
      return [item.brand, item.productName, item.type].filter(Boolean).join(" · ") || "Flooring";
    case "Countertops":
      return [item.brand, item.material].filter(Boolean).join(" · ") || "Countertop";
    case "Fixtures":
      return [FIXTURE_TYPE_OPTIONS.find((o) => o.value === item.fixtureType)?.label, item.description, item.brand, item.model].filter(Boolean).join(" · ") || "Fixture";
    case "Furniture":
      return furnitureName(item) || "Furniture";
    case "Appliances":
    case "Systems":
      return [item.kindName, item.make, item.model].filter(Boolean).join(" · ") || item.category;
    case "Backsplash":
      return [item.brand, item.material].filter(Boolean).join(" · ") || "Backsplash";
    case "Exterior / Grounds":
      return item.name || "Exterior feature";
    case "Water features":
      return [waterKindLabel(item.kind), item.name].filter(Boolean).join(" · ");
    default:
      return item.category;
  }
}

export default function PropertySpecsPage() {
  const { id } = useParams();
  const api = useApi();

  const catalog = useFactCatalog();
  const [property, setProperty] = useState(null);
  const [paintSpecs, setPaintSpecs] = useState([]);
  const [flooringSpecs, setFlooringSpecs] = useState([]);
  const [countertopSpecs, setCountertopSpecs] = useState([]);
  const [fixtures, setFixtures] = useState([]);
  const [appliances, setAppliances] = useState([]);
  const [backsplashSpecs, setBacksplashSpecs] = useState([]);
  const [exteriorFeatures, setExteriorFeatures] = useState([]);
  const [waterFeatures, setWaterFeatures] = useState([]);
  const [furniture, setFurniture] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [view, setView] = useState("category");
  const [expandedItem, setExpandedItem] = useState(null);
  const [showRetired, setShowRetired] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const q = `propertyId=${id}${showRetired ? "&includeRetired=true" : ""}`;
      const [propertyData, paint, flooring, countertops, fixtureData, applianceData, backsplash, exterior, expenseData, furnitureData, water] =
        await Promise.all([
          api.get(`/api/properties/${id}`),
          api.get(`/api/paint-specs?${q}`),
          api.get(`/api/flooring-specs?${q}`),
          api.get(`/api/countertop-specs?${q}`),
          api.get(`/api/fixtures?${q}`),
          api.get(`/api/appliances?${q}`),
          api.get(`/api/backsplash-specs?${q}`),
          api.get(`/api/exterior-features?${q}`),
          api.get(`/api/expenses?propertyId=${id}`),
          api.get(`/api/furniture-items?${q}`),
          api.get(`/api/water-features?${q}`),
        ]);
      setProperty(propertyData);
      setPaintSpecs(paint);
      setFlooringSpecs(flooring);
      setCountertopSpecs(countertops);
      setFixtures(fixtureData);
      setAppliances(applianceData);
      setBacksplashSpecs(backsplash);
      setExteriorFeatures(exterior);
      setWaterFeatures(water);
      setExpenses(expenseData);
      setFurniture(furnitureData);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id, showRetired]);

  if (loading && !property) return <p className="text-sm text-stone-500">Loading...</p>;
  if (!property) return <p className="text-sm text-red-700">{error || "Property not found."}</p>;
  if (!catalog) return <p className="text-sm text-stone-500">Loading...</p>;

  const kinds = catalog.specKinds;
  const leaseKinds = catalog.applianceKinds.map((k) => k.value);
  const systemValues = kinds.systems.map((k) => k.value);
  const kindName = (item) => (kinds.other.includes(item.kind) ? item.description : [...kinds.appliances, ...kinds.systems, ...kinds.furniture].find((k) => k.value === item.kind)?.label) || null;
  const named = (item) => ({ ...item, kindName: kindName(item) });
  const systemItems = appliances.filter((a) => systemValues.includes(a.kind)).map(named);
  const applianceItems = appliances.filter((a) => !systemValues.includes(a.kind)).map(named);
  const furnitureItems = furniture.map(named);
  // "Room" instead of "Location", picked from the property's rooms (Taylor,
  // 2026-11-28); Exterior / Grounds keeps "Location".
  const roomOptions = [...seededRoomLabels(property), ...kinds.rooms];
  const withRooms = (fields) => fields.map((f) => (f.key === "location" ? { ...f, label: "Room", type: "room", options: roomOptions, placeholder: undefined } : f));

  const allItems = [
    ...paintSpecs.map((i) => ({ ...i, category: "Paint" })),
    ...flooringSpecs.map((i) => ({ ...i, category: "Flooring" })),
    ...countertopSpecs.map((i) => ({ ...i, category: "Countertops" })),
    ...fixtures.map((i) => ({ ...i, category: "Fixtures" })),
    ...applianceItems.map((i) => ({ ...i, category: "Appliances" })),
    ...systemItems.map((i) => ({ ...i, category: "Systems" })),
    ...furnitureItems.map((i) => ({ ...i, category: "Furniture" })),
    ...backsplashSpecs.map((i) => ({ ...i, category: "Backsplash" })),
    ...exteriorFeatures.map((i) => ({ ...i, category: "Exterior / Grounds" })),
    ...waterFeatures.map((i) => ({ ...i, category: "Water features" })),
  ];

  const expenseOptions = expenses.map((e) => ({
    value: e.id,
    label: `${money(e.amount)} · ${formatDay(e.date)}${e.payee ? ` · ${e.payee}` : ""}`,
  }));
  const resolvedFlooringFields = withRooms(flooringFields(expenseOptions));
  const resolvedCountertopFields = withRooms(countertopFields(expenseOptions));
  const resolvedBacksplashFields = withRooms(backsplashFields(expenseOptions));
  const paintFields = withRooms(PAINT_FIELDS);
  const fixtureFields = withRooms(FIXTURE_FIELDS);
  const applianceFields = [...itemTypeFields(kinds.appliances, kinds.other, leaseKinds), ...withRooms(APPLIANCE_DETAIL_FIELDS)];
  const systemFields = [...itemTypeFields(kinds.systems, kinds.other, leaseKinds), ...withRooms(APPLIANCE_DETAIL_FIELDS)];
  const furnitureFields = [...itemTypeFields(kinds.furniture, kinds.other, []), ...withRooms(FURNITURE_DETAIL_FIELDS)];
  const fieldsByCategory = {
    Paint: paintFields,
    Flooring: resolvedFlooringFields,
    Countertops: resolvedCountertopFields,
    Fixtures: fixtureFields,
    Appliances: applianceFields,
    Systems: systemFields,
    Furniture: furnitureFields,
    Backsplash: resolvedBacksplashFields,
    "Exterior / Grounds": EXTERIOR_FIELDS,
    "Water features": WATER_FIELDS,
  };

  const roomMap = new Map();
  // Seed placeholder rooms first so their canonical capitalization ("Bedroom 2") wins
  // for display if a spec item's free-text location happens to match case-insensitively.
  for (const label of seededRoomLabels(property)) {
    roomMap.set(label.toLowerCase(), { label, items: [] });
  }
  for (const item of allItems) {
    const label = item.location?.trim() || "Unassigned";
    const key = label.toLowerCase();
    if (!roomMap.has(key)) roomMap.set(key, { label, items: [] });
    roomMap.get(key).items.push(item);
  }
  const rooms = Array.from(roomMap.values()).sort((a, b) => {
    if (a.label === "Unassigned") return 1;
    if (b.label === "Unassigned") return -1;
    return a.label.localeCompare(b.label, undefined, { numeric: true });
  });

  // The lease questions sit at the top of the card they're about (Taylor,
  // 2026-11-28): furnished in Furniture, carpet in Flooring, the smart lock in
  // Fixtures, the appliance list in Appliances, and heat, the fireplace and
  // fire and alarm safety in Systems.
  const SPEC_PLACES = ["specs.furniture", "specs.flooring", "specs.fixtures", "specs.appliances", "specs.systems"];
  const leftAt = (...places) => factQuestionsLeft(catalog, "property", [property.state], { ...(property.factsFromSpecs || {}), ...(property.facts || {}) }, places);
  const left = leftAt(...SPEC_PLACES);
  const askHere = (place) => (
    <FactQuestionsCard
      id={`ask-${place}`}
      inline
      target="property"
      places={[place]}
      states={[property.state]}
      answers={property.facts}
      fromSpecs={property.factsFromSpecs}
      disabled={property.archived}
      onSave={async (answers) => {
        const updated = await api.put(`/api/properties/${id}/facts`, { facts: answers });
        setProperty(updated);
      }}
    />
  );
  const specCard = (key, place) => ({ questions: askHere(place), left: leftAt(place) });
  const group = (keys) => keys.map((k) => SPEC_CARDS[k]);
  const SPEC_CARDS = {
    paint: (
          <PropertySpecSection
            key="paint"
            anchor="paint"
            title="Paint"
            addLabel="Add paint"
            emptyLabel="No paint specs yet."
            items={paintSpecs}
            fields={paintFields}
            apiPath="/api/paint-specs"
            propertyId={id}
            onChange={load}
            renderSummary={(p) =>
              [p.location, p.brand, p.colorName, p.touchUpStorageLocation ? `touch-up: ${p.touchUpStorageLocation}` : null]
                .filter(Boolean)
                .join(" · ")
            }
          />
    ),
    flooring: (
          <PropertySpecSection
            key="flooring"
            anchor="flooring"
            {...specCard("flooring", "specs.flooring")}
            title="Flooring"
            addLabel="Add flooring"
            emptyLabel="No flooring specs yet."
            items={flooringSpecs}
            fields={resolvedFlooringFields}
            apiPath="/api/flooring-specs"
            propertyId={id}
            onChange={load}
            renderSummary={(f) => (
              <>
                {[f.location, f.brand, f.productName, f.type].filter(Boolean).join(" · ")}
                {f.boxesLeftover !== null && f.boxesLeftover !== undefined && ` · ${f.boxesLeftover} boxes left`}
                {f.expense && ` · ${money(f.expense.amount)}`}
                {f.lowStock && <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">Low stock</span>}
              </>
            )}
          />
    ),
    countertops: (
          <PropertySpecSection
            key="countertops"
            anchor="countertops"
            title="Countertops"
            addLabel="Add countertop"
            emptyLabel="No countertop specs yet."
            items={countertopSpecs}
            fields={resolvedCountertopFields}
            apiPath="/api/countertop-specs"
            propertyId={id}
            onChange={load}
            renderSummary={(c) =>
              [c.location, c.brand, c.material, c.expense ? money(c.expense.amount) : null].filter(Boolean).join(" · ")
            }
          />
    ),
    fixtures: (
          <PropertySpecSection
            key="fixtures"
            anchor="fixtures"
            {...specCard("fixtures", "specs.fixtures")}
            title="Fixtures"
            addLabel="Add fixture"
            emptyLabel="No fixtures yet."
            items={fixtures}
            fields={fixtureFields}
            apiPath="/api/fixtures"
            propertyId={id}
            onChange={load}
            renderSummary={(f) =>
              [f.location, FIXTURE_TYPE_OPTIONS.find((o) => o.value === f.fixtureType)?.label, f.description, f.brand, f.model, f.finish]
                .filter(Boolean)
                .join(" · ")
            }
          />
    ),
    appliances: (
          <PropertySpecSection
            key="appliances"
            anchor="appliances"
            {...specCard("appliances", "specs.appliances")}
            title="Appliances"
            addLabel="Add appliance"
            emptyLabel="No appliances yet."
            items={applianceItems}
            fields={applianceFields}
            apiPath="/api/appliances"
            propertyId={id}
            onChange={load}
            renderSummary={(a) => (
              <>
                {[a.kindName, a.location, a.make, a.model].filter(Boolean).join(" · ")}
                {a.leaseTerm === "AS_IS" && <span className="ml-2 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700">As-is</span>}
                {a.warrantyExpiringSoon && (
                  <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                    Warranty expiring soon
                  </span>
                )}
              </>
            )}
          />
    ),
    systems: (
          <PropertySpecSection
            key="systems"
            anchor="systems"
            {...specCard("systems", "specs.systems")}
            title="Systems"
            addLabel="Add system"
            emptyLabel="No systems yet."
            items={systemItems}
            fields={systemFields}
            apiPath="/api/appliances"
            propertyId={id}
            onChange={load}
            renderSummary={(a) => (
              <>
                {[a.kindName, a.location, a.make, a.model, a.filterSize ? `filter: ${a.filterSize}` : null].filter(Boolean).join(" · ")}
                {a.leaseTerm === "AS_IS" && <span className="ml-2 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700">As-is</span>}
                {a.warrantyExpiringSoon && (
                  <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                    Warranty expiring soon
                  </span>
                )}
              </>
            )}
          />
    ),
    furniture: (
          <PropertySpecSection
            key="furniture"
            anchor="furniture"
            {...specCard("furniture", "specs.furniture")}
            canAdd={property.facts?.furnished === true || furnitureItems.length > 0}
            title="Furniture"
            addLabel="Add furniture"
            emptyLabel={property.facts?.furnished === true ? "No furniture added yet." : "Answer Yes above to add the furniture you provide."}
            items={furnitureItems}
            fields={furnitureFields}
            apiPath="/api/furniture-items"
            propertyId={id}
            onChange={load}
            renderSummary={(f) => [furnitureName(f), f.location].filter(Boolean).join(" · ")}
          />
    ),
    backsplash: (
          <PropertySpecSection
            key="backsplash"
            anchor="backsplash"
            title="Backsplash"
            addLabel="Add backsplash"
            emptyLabel="No backsplash specs yet."
            items={backsplashSpecs}
            fields={resolvedBacksplashFields}
            apiPath="/api/backsplash-specs"
            propertyId={id}
            onChange={load}
            renderSummary={(b) =>
              [b.location, b.brand, b.material, b.expense ? money(b.expense.amount) : null].filter(Boolean).join(" · ")
            }
          />
    ),
    exterior: (
          <PropertySpecSection
            key="exterior"
            anchor="exterior"
            title="Exterior / Grounds"
            addLabel="Add exterior feature"
            emptyLabel="No exterior features yet."
            items={exteriorFeatures}
            fields={EXTERIOR_FIELDS}
            apiPath="/api/exterior-features"
            propertyId={id}
            onChange={load}
            renderSummary={(e) => [e.location, e.name, e.size].filter(Boolean).join(" · ")}
          />
    ),
    water: (
          <PropertySpecSection
            key="water"
            anchor="water"
            title="Water features"
            addLabel="Add pool, hot tub or pond"
            emptyLabel="No pool, hot tub, pond or fountain recorded."
            items={waterFeatures}
            fields={WATER_FIELDS}
            apiPath="/api/water-features"
            propertyId={id}
            onChange={load}
            renderSummary={(w) => [waterKindLabel(w.kind), w.name, w.location, w.sizeGallons ? `${Number(w.sizeGallons).toLocaleString()} gal` : null].filter(Boolean).join(" · ")}
          />
    ),
  };
  const roomCard = (room) => (
    <CardFrame key={room.label} id={`room-${room.label}`} title={room.label}>
      {room.items.length === 0 && <p className="text-stone-500">No specs recorded yet.</p>}
      {room.items.map((item) => {
        const itemKey = `${item.category}-${item.id}`;
        const expanded = expandedItem === itemKey;
        return (
          <div key={itemKey} onClick={() => setExpandedItem(expanded ? null : itemKey)} className="cursor-pointer rounded-lg border border-stone-200 px-3 py-2 hover:border-emerald-300">
            <div className="flex items-center justify-between">
              <p className="text-stone-700">{roomSummary(item)}</p>
              <div className="flex items-center gap-2 text-xs">
                {!item.active && <span className="rounded-full bg-stone-200 px-2 py-0.5 font-medium text-stone-500">Retired</span>}
                {item.lowStock && <span className="rounded-full bg-red-100 px-2 py-0.5 font-medium text-red-800">Low stock</span>}
                {item.warrantyExpiringSoon && <span className="rounded-full bg-amber-100 px-2 py-0.5 font-medium text-amber-800">Warranty expiring</span>}
                <span className="rounded-full bg-stone-100 px-2 py-0.5 font-medium text-stone-600">{item.category}</span>
              </div>
            </div>
            {expanded && (
              <div className="mt-3 border-t border-stone-200 pt-3">
                <SpecItemDetailFields item={item} fields={fieldsByCategory[item.category]} />
              </div>
            )}
          </div>
        );
      })}
    </CardFrame>
  );
  const sections = [
    ...(view === "room"
      ? [
          {
            key: "rooms",
            title: "By room",
            links: rooms.map((r) => [`room-${r.label}`, r.label]),
            body: rooms.length ? rooms.map(roomCard) : <p className="text-sm text-stone-500">No specs recorded for this property yet. Switch to By category to add some.</p>,
          },
        ]
      : [
          { key: "finishes", title: "Finishes", left: leftAt("specs.flooring"), links: [["paint", "Paint"], ["flooring", "Flooring"], ["countertops", "Countertops"], ["backsplash", "Backsplash"]], body: group(["paint", "flooring", "countertops", "backsplash"]) },
          // Each its own section (Taylor, 2026-11-28).
          { key: "fixtures-section", title: "Fixtures", left: leftAt("specs.fixtures"), body: group(["fixtures"]) },
          { key: "appliances-section", title: "Appliances", left: leftAt("specs.appliances"), body: group(["appliances"]) },
          { key: "systems-section", title: "Systems", left: leftAt("specs.systems"), body: group(["systems"]) },
          { key: "furnishings", title: "Furniture", left: leftAt("specs.furniture"), body: group(["furniture"]) },
          { key: "outside", title: "Exterior and grounds", body: group(["exterior", "water"]) },
        ]),
  ];
  const toggle = (value, label) => (
    <button onClick={() => setView(value)} className={`rounded-md px-3 py-1.5 font-medium ${view === value ? "bg-emerald-700 text-white" : "text-stone-600 hover:bg-stone-100"}`}>
      {label}
    </button>
  );

  return (
    <div className="space-y-6">
      <BackLink fallback={`/properties/${id}`} />

      {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="space-y-1">
          <h1 className="text-2xl text-stone-900">Property Specs</h1>
          <p className="text-sm text-stone-600">
            <Link to={`/properties/${id}`} className="text-emerald-700 hover:underline">
              {property.name || property.address1}
            </Link>{" "}
            · {allItems.length} item{allItems.length === 1 ? "" : "s"} recorded
          </p>
          <p className="text-sm text-stone-600">{view === "room" ? "By room is for browsing: click an item for its details. Switch to By category to add or edit." : "Add, edit and retire items by category."}</p>
        </div>
        <div className="flex flex-col items-end gap-2">
          {catalog && <StatusChip left={left} leftText={`${left} question${left === 1 ? "" : "s"} left`} doneText="All questions answered" />}
          <div className="flex items-center gap-3">
            <label className="flex items-center gap-2 text-sm text-stone-600">
              <input type="checkbox" checked={showRetired} onChange={(e) => setShowRetired(e.target.checked)} className="h-4 w-4 rounded border-stone-300" />
              Show retired
            </label>
            <div className="flex rounded-lg border border-stone-300 bg-white p-1 text-sm">
              {toggle("room", "By room")}
              {toggle("category", "By category")}
            </div>
          </div>
        </div>
      </div>

      <SectionedLayout sections={sections} />
    </div>
  );
}
