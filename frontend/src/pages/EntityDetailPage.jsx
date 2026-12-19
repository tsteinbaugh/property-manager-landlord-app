import { useEffect, useState } from "react";
import { AddressBoxes, recordParts, columnsOf } from "../components/AddressFields";
import { Link, useNavigate, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import BackLink from "../components/BackLink";
import { formatDay } from "../lib/dates";
import FactQuestionsCard, { factQuestionsLeft, useFactCatalog } from "../components/FactQuestions";
import { CardFrame, SectionedLayout, StatusChip, editButton, primaryButton, secondaryButton } from "../components/PageSections";
import TextsQuestion, { withTexts } from "../components/TextsQuestion";

// Shown beside the field, since most small landlords won't know the term
// (Taylor, 2026-11-26).
const REGISTERED_AGENT_HELP =
  "The person or company your LLC (or other business) has named to receive lawsuits and official government mail for it. Most states require every LLC to have one, with an address in that state. It can be you, someone you trust, or a paid registered-agent service.";

const ENTITY_TYPES = [
  { value: "LLC", label: "LLC" },
  { value: "S_CORP", label: "S-Corp" },
  { value: "PERSONAL", label: "Self / Personal" },
  { value: "OTHER", label: "Other" },
];

const EDITABLE_FIELDS = [
  "contactEmail",
  "contactPhone",
  "stateOfFormation",
  "ein",
  "registeredAgent",
  "bankAccount",
  "formationDate",
  "annualReportDueDate",
];

function emptyForm(entity) {
  const form = {};
  for (const field of EDITABLE_FIELDS) {
    const value = entity[field];
    form[field] = value && (field === "formationDate" || field === "annualReportDueDate") ? value.slice(0, 10) : value || "";
  }
  // Addresses in parts (2026-12-09).
  form.mailingParts = recordParts(entity, "mailing", "mailingAddress");
  form.registeredAgentParts = recordParts(entity, "registeredAgent", "registeredAgentAddress");
  form.contactPhoneTexts = entity.contactPhoneTexts ?? null;
  return form;
}

function isDueSoon(dateStr) {
  if (!dateStr) return false;
  const days = (new Date(dateStr).getTime() - Date.now()) / (1000 * 60 * 60 * 24);
  return days >= 0 && days <= 60;
}

export default function EntityDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const api = useApi();

  const [entity, setEntity] = useState(null);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState({});
  const [nameForm, setNameForm] = useState({ legalName: "", entityType: "LLC" });
  const [submitting, setSubmitting] = useState(false);
  const [ownerFacts, setOwnerFacts] = useState(null);
  const catalog = useFactCatalog();

  async function load() {
    setLoading(true);
    try {
      const [entityData, propertyData, factData] = await Promise.all([
        api.get(`/api/entities/${id}`),
        api.get(`/api/properties?entityId=${id}`),
        api.get(`/api/entities/${id}/facts`),
      ]);
      setEntity(entityData);
      setOwnerFacts(factData);
      setProperties(propertyData);
      setForm(emptyForm(entityData));
      setNameForm({ legalName: entityData.legalName, entityType: entityData.entityType });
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

  async function handleSave(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const { mailingParts, registeredAgentParts, ...rest } = form;
    const body = entity.isDefault ? { ...rest } : { ...nameForm, ...rest };
    for (const key of Object.keys(body)) {
      if (body[key] === "") delete body[key];
    }
    Object.assign(body, columnsOf(mailingParts, "mailing"));
    if (!isPerson) Object.assign(body, columnsOf(registeredAgentParts, "registeredAgent"));

    try {
      const updated = await api.put(`/api/entities/${id}`, body);
      setEntity(updated);
      setForm(emptyForm(updated));
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!confirm(`Delete "${entity.legalName}"? This can't be undone.`)) return;
    try {
      await api.del(`/api/entities/${id}`);
      navigate("/entities");
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading && !entity) return <p className="text-sm text-stone-500">Loading...</p>;
  const isPerson = entity?.entityType === "PERSONAL";
  if (!entity) return <p className="text-sm text-red-700">{error || "Owner not found."}</p>;

  const input = "w-full rounded-lg border border-stone-300 bg-white px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
  const field = (key, label, { type = "text", span = "" } = {}) => (
    <label className={`block text-sm ${span}`}>
      <span className="mb-1 block font-medium text-stone-700">{label}</span>
      <input type={type} value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className={input} />
    </label>
  );
  const cancel = () => {
    setForm(emptyForm(entity));
    setNameForm({ legalName: entity.legalName, entityType: entity.entityType });
    setEditing(false);
  };
  const typeLabel = ENTITY_TYPES.find((t) => t.value === entity.entityType)?.label || entity.entityType;

  const cards = [
    {
      key: "contact",
      title: "Name and contact",
      note: entity.isDefault ? "The name and type follow your account name; change it from the account menu, top right." : null,
      left: entity.contactPhone && (entity.contactPhoneTexts === null || entity.contactPhoneTexts === undefined) ? 1 : 0,
      rows: [
        ["Legal name", entity.legalName],
        ["Owner type", typeLabel],
        ["Contact email", entity.contactEmail],
        ["Contact phone", withTexts(entity.contactPhone, entity.contactPhoneTexts)],
        ["Mailing address", entity.mailingAddress],
      ],
      edit: (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {!entity.isDefault && (
            <>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Legal name *</span>
                <input required value={nameForm.legalName} onChange={(e) => setNameForm({ ...nameForm, legalName: e.target.value })} className={input} />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Owner type *</span>
                <select required value={nameForm.entityType} onChange={(e) => setNameForm({ ...nameForm, entityType: e.target.value })} className={input}>
                  {ENTITY_TYPES.map((t) => (
                    <option key={t.value} value={t.value}>
                      {t.label}
                    </option>
                  ))}
                </select>
              </label>
            </>
          )}
          {field("contactEmail", "Contact email", { type: "email" })}
          <div>
            {field("contactPhone", "Contact phone")}
            <TextsQuestion value={form.contactPhoneTexts} onChange={(v) => setForm({ ...form, contactPhoneTexts: v })} />
          </div>
          <div className="sm:col-span-2">
            <AddressBoxes label="Mailing address (can differ from any property's address)" value={form.mailingParts} onChange={(p) => setForm({ ...form, mailingParts: p })} />
          </div>
        </div>
      ),
    },
    {
      key: "legal",
      title: "Legal and banking",
      rows: [
        ["State of formation", entity.stateOfFormation],
        ["EIN", entity.ein],
        ...(isPerson ? [] : [["Registered agent", [entity.registeredAgent, entity.registeredAgentAddress].filter(Boolean).join(", ")]]),
        ["Bank account", entity.bankAccount],
        ["Formation date", entity.formationDate ? formatDay(entity.formationDate) : null],
        ["Annual report due", entity.annualReportDueDate ? `${formatDay(entity.annualReportDueDate)}${isDueSoon(entity.annualReportDueDate) ? " (due soon)" : ""}` : null],
      ],
      edit: (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          {field("stateOfFormation", "State of formation")}
          {field("ein", "EIN")}
          {!isPerson && (
            <div className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3 sm:col-span-2">
              <p className="text-sm font-medium text-stone-700">Registered agent</p>
              <p className="text-xs text-stone-500">{REGISTERED_AGENT_HELP}</p>
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {field("registeredAgent", "Name")}
                <div className="sm:col-span-2">
                  <AddressBoxes label="Address" value={form.registeredAgentParts} onChange={(p) => setForm({ ...form, registeredAgentParts: p })} />
                </div>
              </div>
            </div>
          )}
          {field("bankAccount", "Bank account")}
          {field("formationDate", "Formation date", { type: "date" })}
          {field("annualReportDueDate", "Annual report due date", { type: "date" })}
        </div>
      ),
    },
  ];

  const renderCard = (card) => {
    const open = editing === card.key || editing === "main";
    const rows = card.rows.filter(([, v]) => v);
    return (
      <CardFrame
        key={card.key}
        id={card.key}
        title={card.title}
        left={card.left}
        note={card.note}
        action={
          !editing && (
            <button
              onClick={() => {
                cancel();
                setEditing(card.key);
              }}
              className={editButton}
            >
              {rows.length ? "Edit" : "Answer"}
            </button>
          )
        }
      >
        {open ? (
          <form onSubmit={handleSave} className="space-y-4">
            {card.edit}
            <div className="flex gap-2">
              <button type="submit" disabled={submitting} className={primaryButton}>
                {submitting ? "Saving..." : "Save"}
              </button>
              <button type="button" onClick={cancel} className={secondaryButton}>
                Cancel
              </button>
            </div>
          </form>
        ) : rows.length ? (
          <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
            {rows.map(([label, value]) => (
              <p key={label} className="text-stone-600">
                <span className="font-medium text-stone-700">{label}:</span> {value}
              </p>
            ))}
          </div>
        ) : (
          <p className="text-stone-500">Nothing entered yet.</p>
        )}
      </CardFrame>
    );
  };

  const ownerKind = isPerson ? "person" : "business";
  const saveFacts = async (facts) => {
    const updated = await api.put(`/api/entities/${id}/facts`, { facts });
    setOwnerFacts({ ...ownerFacts, facts: updated.facts });
  };
  const factCards = ownerFacts
    ? [
        { key: "location", title: isPerson ? "Where this owner lives" : "Principal office", places: ["owner.location"], intro: isPerson ? "Some states' leases depend on whether the owner lives in the same state, or on the same island, as the rental." : "Some states' leases depend on whether the owner is in the same state, or on the same island, as the rental." },
        // Colorado's two questions together (the five-day rent demand and mediation before an eviction; Taylor, 2026-12-18).
        ownerFacts.propertyStates.includes("CO") && { key: "rentals", title: "Rentals this owner has", places: ["owner.rentals"], intro: "Count every rental this owner has, including any not set up in Steinoak." },
        ownerFacts.propertyStates.includes("HI") && { key: "tax-numbers", title: "Tax and license numbers", places: ["owner.taxNumbers"], intro: "Numbers that belong to this owner, which some states' leases print." },
      ].filter(Boolean)
    : [];
  const factsLeft = factCards.reduce((n, c) => n + factQuestionsLeft(catalog, "owner", ownerFacts.propertyStates, ownerFacts.facts, c.places, ownerKind), 0);
  const left = cards.reduce((n, c) => n + (c.left || 0), 0) + factsLeft;

  const sections = [
    { key: "basics", title: "Basics", left: cards.reduce((n, c) => n + (c.left || 0), 0), body: cards.map(renderCard) },
    {
      key: "lease-questions",
      title: "For the leases",
      left: factsLeft,
      body: factCards.map((c) => (
        <FactQuestionsCard key={c.key} id={c.key} title={c.title} intro={c.intro} target="owner" places={c.places} ownerKind={ownerKind} states={ownerFacts.propertyStates} answers={ownerFacts.facts} onSave={saveFacts} />
      )),
    },
    {
      key: "properties",
      title: "Properties",
      body: (
        <CardFrame id="property-list" title={`Properties (${properties.length})`}>
          {properties.length === 0 ? (
            <p className="text-stone-500">
              No properties assigned to this owner yet.{" "}
              <Link to="/properties" className="text-emerald-700 hover:underline">
                Add one
              </Link>
              .
            </p>
          ) : (
            <ul className="divide-y divide-stone-100">
              {properties.map((property) => (
                <li key={property.id} className="py-2">
                  <Link to={`/properties/${property.id}`} className="font-medium text-emerald-700 hover:underline">
                    {property.name || property.address1}
                  </Link>
                  <p className="text-stone-600">
                    {property.address1}
                    {property.address2 ? `, ${property.address2}` : ""}, {property.city}, {property.state} {property.zip}
                  </p>
                </li>
              ))}
            </ul>
          )}
        </CardFrame>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <BackLink fallback="/entities" />

      {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="space-y-1">
          <h1 className="flex items-center gap-3 text-2xl text-stone-900">
            {entity.legalName}
            {entity.isDefault && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">Default</span>}
          </h1>
          <p className="text-sm text-stone-600">
            {typeLabel} · {properties.length} propert{properties.length === 1 ? "y" : "ies"}
          </p>
          {entity.annualReportDueDate && (
            <p className={`text-sm ${isDueSoon(entity.annualReportDueDate) ? "font-medium text-amber-700" : "text-stone-600"}`}>
              Annual report due {formatDay(entity.annualReportDueDate)}
              {isDueSoon(entity.annualReportDueDate) ? " (due soon)" : ""}
            </p>
          )}
        </div>
        <div className="flex flex-col items-end gap-2">
          {catalog && <StatusChip left={left} leftText={`${left} question${left === 1 ? "" : "s"} left`} doneText="All questions answered" />}
          {!editing && (
            <div className="flex flex-wrap justify-end gap-2">
              <button
                onClick={() => {
                  cancel();
                  setEditing("main");
                }}
                className={editButton}
              >
                Edit everything
              </button>
              {entity.canDelete && (
                <button onClick={handleDelete} className="px-2 text-sm text-red-600 hover:underline">
                  Delete
                </button>
              )}
            </div>
          )}
        </div>
      </div>

      <SectionedLayout sections={sections} />
    </div>
  );
}
