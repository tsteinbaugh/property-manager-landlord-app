import { useEffect, useState } from "react";
import { LandlordNeedsAttention } from "../components/NeedsAttention";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import PropertyDocuments from "../components/PropertyDocuments";
import EntryCodesCard from "../components/EntryCodesCard";
import TenantPortalCard from "../components/TenantPortalCard";
import TenantSection from "../components/TenantSection";
import LeaseSection from "../components/LeaseSection";
import FinancesSnapshotCard from "../components/FinancesSnapshotCard";
import MaintenanceSnapshotCard from "../components/MaintenanceSnapshotCard";
import BackLink from "../components/BackLink";
import { formatDay } from "../lib/dates";
import { coForCauseExemption } from "../lib/forCauseEvictionVariant";
import { useFactCatalog } from "../components/FactQuestions";
import { FactFieldsEdit, factViewRows, factPatch, questionsAt, unansweredCount } from "../components/FactFields";
import { CardFrame, SectionedLayout, editButton, primaryButton, secondaryButton, StatusChip, scrollToId } from "../components/PageSections";
import { IN_UTILITY_ROWS, UtilityRowsEdit, utilityViewRows } from "../components/UtilityFields";

// The property's Lease questions, built into this page's sections (Taylor,
// 2026-11-22); the furnishings and flooring ones live on Property Specs.
const PROPERTY_PLACES = [
  "property.address",
  "property.structural",
  "property.parking",
  "property.utilities",
  "property.association",
  "property.legal",
  "property.manager",
  "property.repairs",
  "property.trash",
  "property.rules",
  "property.smoking",
  "property.pets",
  "property.facilities",
  "property.disclosures",
  "property.conditions",
  "property.flood",
  "property.condo",
];

// amenities is edited as a comma-separated text field, same convention as
// ClauseLibraryPage's `states` field and PropertiesPage's create form.
function parseAmenitiesInput(value) {
  return value
    .split(",")
    .map((a) => a.trim())
    .filter(Boolean);
}

// Local field helper — the second attributes batch (2026-08-20) added enough plain
// text/number inputs that spelling each one out inline would dwarf the rest of this file.
const TRASH_DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday", "No curbside pickup"];

function TextField({ label, value, onChange, type = "text", placeholder, span, children }) {
  return (
    <label className={`block text-sm ${span ? "sm:col-span-2" : ""}`}>
      <span className="mb-1 block font-medium text-stone-700">{label}</span>
      <input
        type={type}
        value={value ?? ""}
        onChange={(e) => onChange(e.target.value)}
        placeholder={placeholder}
        className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
      />
      {children}
    </label>
  );
}

// Provider + contact pair, side by side under one label — used for each of the 6
// utilities plus mortgage, since a bare provider name without who-to-call is only
// half useful.
function ContactPairField({ label, providerPlaceholder, form, setForm, providerKey, contactKey }) {
  return (
    <div className="sm:col-span-2">
      <span className="mb-1 block text-sm font-medium text-stone-700">{label}</span>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
        <input
          value={form[providerKey] ?? ""}
          onChange={(e) => setForm({ ...form, [providerKey]: e.target.value })}
          placeholder={providerPlaceholder || "Provider"}
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
        />
        <input
          value={form[contactKey] ?? ""}
          onChange={(e) => setForm({ ...form, [contactKey]: e.target.value })}
          placeholder="Phone / account #"
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
        />
      </div>
    </div>
  );
}

const DETAIL_FACT_FIELDS = [
  ["stories", "Stories"],
  ["basement", "Basement"],
  ["lotSize", "Lot size"],
  ["mailboxLocation", "Mailbox"],
  ["trashPickupDay", "Trash pickup"],
  ["trashCanStorageLocation", "Trash and recycling containers"],
  ["hoaContact", "Association contact"],
  ["insuranceNotes", "Insurance"],
];

// Association dues, how often (2026-12-11): the reminder counts forward from the date entered.
const DUES_FREQUENCIES = [
  ["MONTHLY", "Monthly"],
  ["QUARTERLY", "Every 3 months"],
  ["TWICE_A_YEAR", "Twice a year"],
  ["YEARLY", "Yearly"],
];

// Each utility is a provider + contact pair, collapsed into one display line —
// "Electricity: Xcel Energy — 1-800-895-4999, acct #555" — rather than two
// separate facts, since they're only ever meaningful together.
function utilityLine(property, providerKey, contactKey) {
  const provider = property[providerKey];
  const contact = property[contactKey];
  if (!provider && !contact) return null;
  if (provider && contact) return `${provider} — ${contact}`;
  return provider || contact;
}

// A free-text field as a row, or nothing when it's blank (so Group can tell).
function Line({ label, value }) {
  return (
    <p className={`text-stone-600 ${String(value).length > 60 ? "sm:col-span-2" : ""}`}>
      <span className="font-medium text-stone-700">{label}:</span> {value}
    </p>
  );
}
const line = (label, value) => (value ? <Line key={label} label={label} value={value} /> : null);

// The property's details as cards (layout redo, Taylor, 2026-11-28), grouped
// into sections. Free-text fields show only when set, and so do Lease
// questions; each card counts the questions this state asks that are blank.
function propertyCards(property, catalog, entities) {
  const states = [property.state];
  const view = (place) =>
    factViewRows({ catalog, target: "property", place, states, answers: property.facts, fromSpecs: property.factsFromSpecs });
  const text = (key) => DETAIL_FACT_FIELDS.find(([k]) => k === key);
  const lines = (keys) => keys.map((k) => line(text(k)[1], property[k]));
  // Worked out from the facts above (C.R.S. § 38-12-1302(1)(b); 2026-11-27).
  const showExemptionFact = property.state === "CO" && coForCauseExemption(property) === "OWNER_OCCUPIED_OR_ADJACENT";
  const has = (place) => questionsAt(catalog, "property", place, states, property.facts).length > 0;
  const owner = entities.find((e) => e.id === property.entityId)?.legalName;
  const address = [property.address1, property.address2].filter(Boolean).join(", ") + `, ${property.city}, ${property.state} ${property.zip}`;
  const building = [
    property.bedrooms ? `${property.bedrooms} bed` : null,
    property.bathrooms ? `${property.bathrooms} bath` : null,
    property.sqFt ? `${Number(property.sqFt).toLocaleString()} sq ft` : null,
  ].filter(Boolean).join(" · ");
  return [
    { key: "address", group: "basics", title: "Address and owner", places: ["property.address"], items: [line("Owner", owner), line("Nickname", property.name), line("Address", address), view("property.address")] },
    {
      key: "building",
      group: "basics",
      title: "The building",
      places: ["property.structural"],
      items: [
        line("Size", building),
        line("Year built", property.yearBuilt),
        line("Amenities", (property.amenities || []).join(", ")),
        lines(["stories", "basement", "lotSize"]),
        view("property.structural"),
      ],
    },
    // Its own card (Taylor, 2026-11-30: an association isn't legal or
    // financial); its documents upload here once it's in one.
    {
      key: "association",
      group: "basics",
      title: "Association",
      places: ["property.association"],
      items: [
        view("property.association"),
        lines(["hoaContact"]),
        property.hoaDuesDueDate &&
          line("Dues due", [formatDay(property.hoaDuesDueDate), (DUES_FREQUENCIES.find(([v]) => v === property.hoaDuesFrequency) || [])[1]?.toLowerCase()].filter(Boolean).join(", then ")),
      ],
      docCard: ["HOA", "CONDO", "COOP", "METRO_DISTRICT"].includes(property.facts?.associationType) ? "association" : null,
    },
    {
      key: "utilities",
      group: "services",
      title: "Utilities",
      places: ["property.utilities"],
      note: "Who pays, plus the provider and who to call at turnover or for troubleshooting. Phone and cable are the tenant's own choice and aren't tracked here.",
      items: [
        utilityViewRows({ catalog, states, property }),
        factViewRows({ catalog, target: "property", place: "property.utilities", states, answers: property.facts, exclude: IN_UTILITY_ROWS }),
      ],
    },
    has("property.repairs") && { key: "repairs", group: "services", title: "Repairs and services", places: ["property.repairs"], items: [view("property.repairs")] },
    // Mail, Trash and recycling, and Rules (Taylor, 2026-11-28; the electronic
    // entry questions moved to Property Specs' Fixtures, with the smart lock).
    { key: "access", group: "services", title: "Mail", places: [], items: [lines(["mailboxLocation"])] },
    // Door and keypad codes, stored encrypted (2026-12-05).
    { key: "entryCodes", group: "services", title: "Door and keypad codes", places: [], custom: true },
    { key: "trash", group: "services", title: "Trash and recycling", places: ["property.trash"], items: [lines(["trashPickupDay", "trashCanStorageLocation"]), view("property.trash")] },
    {
      key: "rules",
      group: "services",
      title: "Rules",
      places: ["property.rules"],
      note: "Everyday rules for the property. Every lease for it ties them in, numbered. Each new lease asks you to confirm they're still the same.",
      items: [view("property.rules")],
    },
    {
      key: "smoking",
      group: "services",
      title: "Smoking",
      places: ["property.smoking"],
      note: "Each lease gets the smoking clause that matches. Each new lease asks you to confirm it's still the same.",
      items: [view("property.smoking")],
    },
    {
      key: "pets",
      group: "services",
      title: "Pets",
      places: ["property.pets"],
      note: "Each lease gets the pet clause that matches: No Pets, or the Pets clause for the pets you approve. Each new lease asks you to confirm it's still the same.",
      items: [view("property.pets")],
    },
    { key: "parking", group: "services", title: "Parking and storage", places: ["property.parking"], items: [view("property.parking")] },
    has("property.facilities") && { key: "facilities", group: "services", title: "Shared facilities", places: ["property.facilities"], items: [view("property.facilities")] },
    {
      key: "legal",
      group: "legal",
      title: "Legal and financial",
      places: ["property.legal"],
      items: [
        view("property.legal"),
        line("Mortgage", utilityLine(property, "mortgageCompany", "mortgageContact")),
        lines(["insuranceNotes"]),
        line("Insurance renews", formatDay(property.insuranceRenewalDate)),
        line("Property tax due", formatDay(property.propertyTaxDueDate)),
        showExemptionFact && line("For-cause eviction", "Exempt: the owner lives here or next door, and it has three or fewer units"),
      ],
    },
    { key: "manager", group: "legal", title: "Property manager", places: ["property.manager"], items: [view("property.manager")] },
    has("property.disclosures") && {
      key: "disclosures",
      group: "legal",
      title: "Disclosures",
      places: ["property.disclosures"],
      docCard: "disclosures",
      note: `What you know about the property that the law in ${property.state} makes you tell a tenant.`,
      items: [view("property.disclosures")],
      // Only a Yes shows here (2026-11-23), so say when the answers are all No (Taylor, 2026-11-29).
      emptyText: noOnlyText(questionsAt(catalog, "property", "property.disclosures", states, property.facts), property.facts),
    },
    has("property.conditions") && {
      key: "conditions",
      group: "legal",
      title: "Known conditions",
      places: ["property.conditions"],
      note: "What you know about the property that can change between tenants. Each new lease asks you to confirm these are still true before using them.",
      items: [view("property.conditions")],
    },
    has("property.condo") && {
      key: "condo",
      group: "legal",
      title: "Condominium",
      places: ["property.condo"],
      note: "The condominium's details from its recorded declaration. Some states' leases must state them. Shown because this property is a condo unit.",
      items: [view("property.condo")],
    },
    has("property.flood") && {
      key: "flood",
      group: "legal",
      title: "Flood",
      places: ["property.flood"],
      note: "What you know about flood risk and past flooding. Some states require a flood notice with the lease. Each new lease asks you to confirm the flood history is still true.",
      items: [view("property.flood")],
    },
  ]
    .filter(Boolean)
    .map((c) => ({ ...c, left: unansweredCount(catalog, "property", c.places, states, { ...(property.factsFromSpecs || {}), ...(property.facts || {}) }) }));
}

const GROUPS = [
  { key: "basics", title: "Basics" },
  { key: "services", title: "Utilities and services" },
  { key: "legal", title: "Legal and disclosures" },
];

// For a card that shows only Yes answers: "All answered No." once every
// question is answered No, "Answered No so far." when some are; else nothing.
function noOnlyText(questions, answers = {}) {
  const answered = questions.filter((q) => answers[q.id] !== undefined && answers[q.id] !== null);
  if (answered.length === 0) return null;
  return answered.length === questions.length ? "All answered No." : "Answered No so far.";
}

function PropertyCard({ card, editing, canEdit, submitting, onEdit, onCancel, onSave, footer, children }) {
  const rows = [card.items].flat(Infinity).filter(Boolean);
  return (
    <CardFrame
      id={card.key}
      title={card.title}
      left={card.left}
      note={card.note}
      action={
        !editing &&
        canEdit && (
          <button type="button" onClick={onEdit} className={editButton}>
            {rows.length || card.emptyText ? "Edit" : "Answer"}
          </button>
        )
      }
    >
      {editing ? (
        <form onSubmit={onSave} className="space-y-4">
          {children}
          <div className="flex gap-2">
            <button type="submit" disabled={submitting} className={primaryButton}>
              {submitting ? "Saving..." : "Save"}
            </button>
            <button type="button" onClick={onCancel} className={secondaryButton}>
              Cancel
            </button>
          </div>
        </form>
      ) : rows.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">{rows}</div>
      ) : (
        <p className="text-stone-500">{card.emptyText || "Nothing entered yet."}</p>
      )}
      {!editing && footer}
    </CardFrame>
  );
}

export default function PropertyDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const api = useApi();

  const [property, setProperty] = useState(null);
  const [entities, setEntities] = useState([]);
  const [tenants, setTenants] = useState([]);
  const [leases, setLeases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);
  const catalog = useFactCatalog();
  const [submitting, setSubmitting] = useState(false);

  const [archiving, setArchiving] = useState(false);
  const [archiveReason, setArchiveReason] = useState("");
  const [archiveSubmitting, setArchiveSubmitting] = useState(false);

  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [requests, setRequests] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [propertyDocs, setPropertyDocs] = useState(null);
  const loadPropertyDocs = () => api.get(`/api/properties/${id}/documents`).then(setPropertyDocs);

  async function load() {
    setLoading(true);
    try {
      const [propertyData, entityData, tenantData, leaseData, incomeData, expenseData, requestData, scheduleData] =
        await Promise.all([
          api.get(`/api/properties/${id}`),
          api.get("/api/entities"),
          api.get(`/api/tenants?propertyId=${id}`),
          api.get(`/api/leases?propertyId=${id}`),
          api.get(`/api/income?propertyId=${id}`),
          api.get(`/api/expenses?propertyId=${id}`),
          api.get(`/api/maintenance-requests?propertyId=${id}`),
          api.get(`/api/maintenance-schedules?propertyId=${id}`),
        ]);
      setProperty(propertyData);
      setEntities(entityData);
      setTenants(tenantData);
      setLeases(leaseData);
      setIncomes(incomeData);
      setExpenses(expenseData);
      setRequests(requestData);
      setSchedules(scheduleData);
      loadPropertyDocs().catch(() => setPropertyDocs(null));
      setForm(propertyData);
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
  }, [id]);

  // Props for a group of Lease questions in the edit form, kept in form.facts.
  function factProps(place) {
    return {
      catalog,
      target: "property",
      place,
      states: [form.state],
      answers: form.facts || {},
      onChange: (facts) => setForm({ ...form, facts }),
    };
  }

  async function handleSave(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        ...form,
        yearBuilt: form.yearBuilt === "" || form.yearBuilt === null ? undefined : Number(form.yearBuilt),
        bedrooms: form.bedrooms === "" || form.bedrooms === null ? undefined : Number(form.bedrooms),
        bathrooms: form.bathrooms === "" || form.bathrooms === null ? undefined : Number(form.bathrooms),
        sqFt: form.sqFt === "" || form.sqFt === null ? undefined : Number(form.sqFt),
        stories: form.stories === "" || form.stories === null ? undefined : Number(form.stories),
      };
      delete payload.facts;
      let updated = await api.put(`/api/properties/${id}`, payload);
      const patch = factPatch(catalog, "property", property.facts, form.facts, PROPERTY_PLACES);
      if (Object.keys(patch).length) updated = await api.put(`/api/properties/${id}/facts`, { facts: patch });
      setProperty(updated);
      setForm(updated);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!confirm(`Delete "${property.name || property.address1}"? This can't be undone.`)) return;
    try {
      await api.del(`/api/properties/${id}`);
      navigate("/properties");
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleArchive(e) {
    e.preventDefault();
    setArchiveSubmitting(true);
    setError(null);
    try {
      const updated = await api.post(`/api/properties/${id}/archive`, { reason: archiveReason.trim() || null });
      setProperty(updated);
      setForm(updated);
      setArchiving(false);
      setArchiveReason("");
    } catch (err) {
      setError(err.message);
    } finally {
      setArchiveSubmitting(false);
    }
  }

  async function handleUnarchive() {
    setError(null);
    try {
      const updated = await api.post(`/api/properties/${id}/unarchive`);
      setProperty(updated);
      setForm(updated);
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading && !property) return <p className="text-sm text-stone-500">Loading...</p>;
  if (!property) return <p className="text-sm text-red-700">{error || "Property not found."}</p>;

  const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
  const num = (key, label, extra = {}) => (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-stone-700">{label}</span>
      <input type="number" {...extra} value={form[key] ?? ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className={input} />
    </label>
  );
  const txt = (key, label, required = false, span = false) => (
    <label className={`block text-sm ${span ? "sm:col-span-2" : ""}`}>
      <span className="mb-1 block font-medium text-stone-700">
        {label}
        {required ? " *" : ""}
      </span>
      <input required={required} value={form[key] || ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className={input} />
    </label>
  );

  // A reminder date (2026-12-11): blank clears it.
  const dateField = (key, label, help) => (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-stone-700">{label}</span>
      <input type="date" value={form[key] ? String(form[key]).slice(0, 10) : ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className={input} />
      {help && <span className="mt-1 block text-xs text-stone-500">{help}</span>}
    </label>
  );

  // Each card's edit form. One card edits at a time (or all, from "Edit
  // everything"); Save saves the whole form, which differs only there.
  const cardEdits = {
    address: (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-stone-700">Owner *</span>
          <select required value={form.entityId} onChange={(e) => setForm({ ...form, entityId: e.target.value })} className={input}>
            {entities.map((entity) => (
              <option key={entity.id} value={entity.id}>
                {entity.legalName}
              </option>
            ))}
          </select>
        </label>
        {txt("name", "Nickname")}
        {txt("address1", "Address line 1", true, true)}
        {txt("address2", "Address line 2", false, true)}
        {txt("city", "City", true)}
        <div className="grid grid-cols-2 gap-4">
          {txt("state", "State", true)}
          {txt("zip", "Zip", true)}
        </div>
        <FactFieldsEdit {...factProps("property.address")} flow />
      </div>
    ),
    building: (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {num("yearBuilt", "Year built")}
        {num("sqFt", "Sq ft")}
        {num("bedrooms", "Bedrooms", { min: "0" })}
        {num("bathrooms", "Bathrooms", { min: "0", step: "0.5" })}
        {num("stories", "Stories")}
        <TextField label="Basement" value={form.basement} onChange={(v) => setForm({ ...form, basement: v })} />
        <TextField label="Lot size" value={form.lotSize} onChange={(v) => setForm({ ...form, lotSize: v })} />
        <label className="block text-sm sm:col-span-2">
          <span className="mb-1 block font-medium text-stone-700">Amenities</span>
          <input value={(form.amenities || []).join(", ")} onChange={(e) => setForm({ ...form, amenities: parseAmenitiesInput(e.target.value) })} className={input} />
          <span className="mt-1 block text-xs text-stone-500">Separate them with commas.</span>
        </label>
        <FactFieldsEdit {...factProps("property.structural")} flow />
      </div>
    ),
    parking: <FactFieldsEdit {...factProps("property.parking")} />,
    utilities: (
      <>
        <UtilityRowsEdit catalog={catalog} states={[form.state]} form={form} setForm={setForm} />
        <div className="mt-4">
          <FactFieldsEdit {...factProps("property.utilities")} exclude={IN_UTILITY_ROWS} />
        </div>
      </>
    ),
    access: (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <TextField label="Mailbox location" value={form.mailboxLocation} onChange={(v) => setForm({ ...form, mailboxLocation: v })} />
      </div>
    ),
    trash: (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-stone-700">Trash pickup day</span>
          <select value={form.trashPickupDay ?? ""} onChange={(e) => setForm({ ...form, trashPickupDay: e.target.value })} className={input}>
            <option value="">Select…</option>
            {/* An older free-text answer stays selectable until it's changed. */}
            {[...(form.trashPickupDay && !TRASH_DAYS.includes(form.trashPickupDay) ? [form.trashPickupDay] : []), ...TRASH_DAYS].map((d) => (
              <option key={d} value={d}>
                {d}
              </option>
            ))}
          </select>
        </label>
        <TextField span label="Where the trash and recycling containers are kept" value={form.trashCanStorageLocation} onChange={(v) => setForm({ ...form, trashCanStorageLocation: v })} />
        <FactFieldsEdit {...factProps("property.trash")} flow />
      </div>
    ),
    rules: <FactFieldsEdit {...factProps("property.rules")} />,
    smoking: <FactFieldsEdit {...factProps("property.smoking")} />,
    pets: <FactFieldsEdit {...factProps("property.pets")} />,
    association: (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FactFieldsEdit {...factProps("property.association")} flow />
        <TextField label="Association contact" value={form.hoaContact} onChange={(v) => setForm({ ...form, hoaContact: v })} />
        {dateField("hoaDuesDueDate", "Dues due", "The next due date. You're reminded a week before each one.")}
        <label className="block text-sm">
          <span className="mb-1 block font-medium text-stone-700">How often dues are due</span>
          <select value={form.hoaDuesFrequency ?? ""} onChange={(e) => setForm({ ...form, hoaDuesFrequency: e.target.value })} className={input}>
            <option value="">Just that date</option>
            {DUES_FREQUENCIES.map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
      </div>
    ),
    legal: (
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <FactFieldsEdit {...factProps("property.legal")} flow />
        <TextField label="Insurance notes" value={form.insuranceNotes} onChange={(v) => setForm({ ...form, insuranceNotes: v })} />
        {dateField("insuranceRenewalDate", "Insurance renews on", "You're reminded 60 days before.")}
        {dateField("propertyTaxDueDate", "Property tax due", "The next payment. You're reminded 30 days before; enter the next one once it's paid.")}
        <ContactPairField label="Mortgage" form={form} setForm={setForm} providerKey="mortgageCompany" contactKey="mortgageContact" providerPlaceholder="Lender name" />
      </div>
    ),
    manager: <FactFieldsEdit {...factProps("property.manager")} />,
    repairs: <FactFieldsEdit {...factProps("property.repairs")} />,
    facilities: <FactFieldsEdit {...factProps("property.facilities")} />,
    disclosures: <FactFieldsEdit {...factProps("property.disclosures")} />,
    conditions: <FactFieldsEdit {...factProps("property.conditions")} />,
    flood: <FactFieldsEdit {...factProps("property.flood")} />,
    condo: <FactFieldsEdit {...factProps("property.condo")} />,
  };

  const cards = catalog ? propertyCards(property, catalog, entities) : [];
  const left = cards.reduce((n, c) => n + c.left, 0);
  const canEdit = !editing && !archiving && !property.archived;
  const renderCard = (card) =>
    card.key === "entryCodes" ? (
      <EntryCodesCard key="entry-codes" api={api} propertyId={id} readOnly={Boolean(property.archived)} />
    ) : (
    <PropertyCard
      key={card.key}
      card={card}
      editing={editing === card.key || editing === "main"}
      canEdit={canEdit}
      submitting={submitting}
      onEdit={() => {
        setForm(property);
        setEditing(card.key);
      }}
      onCancel={() => {
        setForm(property);
        setEditing(false);
      }}
      onSave={handleSave}
      footer={card.docCard && <PropertyDocuments api={api} propertyId={id} data={propertyDocs} card={card.docCard} onChange={loadPropertyDocs} />}
    >
      {cardEdits[card.key]}
    </PropertyCard>
  );
  const sections = [
    ...GROUPS.map((g) => {
      const mine = cards.filter((c) => c.group === g.key);
      return { key: g.key, title: g.title, left: mine.reduce((n, c) => n + c.left, 0), links: mine.length > 2 ? mine.map((c) => [c.key, c.title]) : undefined, body: mine.map(renderCard) };
    }),
    { key: "tenants", title: "Tenants", hideTitle: true, body: <TenantSection propertyId={id} items={tenants} onChange={load} hideAddForm={!!property.archived} /> },
    { key: "portal", title: "Tenant portal", hideTitle: true, body: <TenantPortalCard api={api} property={property} readOnly={Boolean(property.archived)} /> },
    { key: "leases", title: "Leases", hideTitle: true, body: <LeaseSection propertyId={id} items={leases} onChange={load} hideAddForm={!!property.archived} /> },
    { key: "finances", title: "Finances", hideTitle: true, body: <FinancesSnapshotCard propertyId={id} incomes={incomes} expenses={expenses} /> },
    { key: "maintenance", title: "Maintenance", hideTitle: true, body: <MaintenanceSnapshotCard propertyId={id} requests={requests} schedules={schedules} /> },
  ];
  const county = [property.facts?.county && `${property.facts.county.replace(/ County$/i, "")} County`, property.facts?.island].filter(Boolean).join(" · ");
  const owner = entities.find((e) => e.id === property.entityId)?.legalName;
  const activeLease = leases.find((l) => l.status === "ACTIVE" && !l.deleted);

  return (
    <div className="space-y-6">
      <BackLink fallback="/properties" />

      {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        {property.archived && (
          <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <p className="font-medium">Archived {property.archivedAt ? new Date(property.archivedAt).toLocaleDateString() : ""}</p>
            {property.archivedReason && <p className="mt-0.5">{property.archivedReason}</p>}
            <p className="mt-1 text-xs text-amber-700">Hidden from normal browsing and locked from edits. Unarchive to make changes again.</p>
            <button onClick={handleUnarchive} className="mt-2 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-sm font-medium text-amber-800 hover:bg-amber-100">
              Unarchive
            </button>
          </div>
        )}
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="text-2xl text-stone-900">{property.name || property.address1}</h1>
            <p className="text-sm text-stone-600">
              {property.address1}
              {property.address2 ? `, ${property.address2}` : ""}, {property.city}, {property.state} {property.zip}
              {county ? ` · ${county}` : ""}
            </p>
            <p className="text-sm text-stone-600">
              {owner ? `Owned by ${owner}` : ""}
              {activeLease ? ` · Leased at $${Number(activeLease.monthlyRent).toLocaleString()}/mo` : " · No active lease"}
            </p>
            <Link to={`/properties/${id}/specs`} className="text-sm text-emerald-700 hover:underline">
              Property Specs →
            </Link>
          </div>
          <div className="flex flex-col items-end gap-2">
            {catalog && <StatusChip left={left} leftText={`${left} question${left === 1 ? "" : "s"} left`} doneText="All questions answered" />}
            {!editing && !archiving && !property.archived && (
              <div className="flex flex-wrap justify-end gap-2">
                {left > 0 && (
                  <button onClick={() => scrollToId(cards.find((c) => c.left > 0)?.key)} className={editButton}>
                    Show what's left
                  </button>
                )}
                <button
                  onClick={() => {
                    setForm(property);
                    setEditing("main");
                  }}
                  className={editButton}
                >
                  Edit everything
                </button>
                <button onClick={() => setArchiving(true)} className="px-2 text-sm text-stone-600 hover:underline">
                  Archive
                </button>
                {/* Delete only ever appears for a genuinely empty property (a real mistake,
                    nothing attached yet); once anything is attached, Archive is the way. Taylor's call. */}
                {property.canDelete && (
                  <button onClick={handleDelete} className="px-2 text-sm text-red-600 hover:underline">
                    Delete
                  </button>
                )}
              </div>
            )}
          </div>
        </div>

        {archiving && (
          <form onSubmit={handleArchive} className="mt-4 space-y-3 border-t border-stone-200 pt-4">
            <div>
              <p className="mb-1 text-sm font-medium text-stone-700">Reason for archiving (optional)</p>
              <div className="mb-2 flex flex-wrap gap-2">
                {["Sold", "Owner moved in / no longer rented", "Other"].map((suggestion) => (
                  <button
                    type="button"
                    key={suggestion}
                    onClick={() => setArchiveReason(suggestion === "Other" ? "" : suggestion)}
                    className="rounded-full border border-stone-300 px-3 py-1 text-xs text-stone-600 hover:bg-stone-50"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
              <textarea value={archiveReason} onChange={(e) => setArchiveReason(e.target.value)} rows={2} className={input} />
            </div>
            <p className="text-xs text-stone-500">
              This hides the property from normal browsing and locks it from further edits. Nothing is deleted: it stays recoverable from "View archived properties" and can be
              unarchived any time.
            </p>
            <div className="flex gap-2">
              <button type="submit" disabled={archiveSubmitting} className="rounded-lg bg-stone-700 px-4 py-2 text-sm font-medium text-white hover:bg-stone-800 disabled:opacity-50">
                {archiveSubmitting ? "Archiving..." : "Archive property"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setArchiving(false);
                  setArchiveReason("");
                }}
                className={secondaryButton}
              >
                Cancel
              </button>
            </div>
          </form>
        )}
      </div>

      <LandlordNeedsAttention scope={{ propertyId: id }} />

      <SectionedLayout sections={sections} />
    </div>
  );
}
