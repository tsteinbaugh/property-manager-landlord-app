import { Link } from "react-router-dom";
import AboutClause from "../components/AboutClause";
import { useEffect, useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame, PageHeader, SectionedLayout, editButton, scrollToId } from "../components/PageSections";
import BackLink from "../components/BackLink";
import { sortJurisdictions, sortClausesForDisplay } from "../lib/jurisdictions";

// states is edited as a single comma-separated text field ("CO, NY, TX") and parsed into an
// array on submit — simpler UI than a multi-select for what's usually 0-1 states, still
// supports the multi-state case (several states sharing identical clause language).
// Passages that print only for one answer, {{#name:value}}...{{/name}}, read as "[If yes: ...]".
const readable = (text) => text.replace(/\{\{#[a-z_]+:([^}]*)\}\}\s*/g, " [If $1: ").replace(/\{\{\/[a-z_]+\}\}/g, "]");

const EMPTY_FORM = { title: "", bodyText: "", group: "", states: "", format: {} };

// How your own clause prints (lease PDF formatting, phase 4, 2026-12-07).
// On your version of a provided clause these only add to what the law asks.
const FORMAT_CHECKS = [
  ["bold", "Bold"],
  ["underline", "Underlined"],
  ["caps", "All capitals"],
  ["box", "In a box"],
];
function formatSummary(format) {
  if (!format) return null;
  const parts = FORMAT_CHECKS.filter(([k]) => format[k]).map(([, label]) => label.toLowerCase());
  if (format.size) parts.push(`${format.size}-point`);
  if (format.recital) parts.push("named just above the signatures");
  return parts.length ? `Prints ${parts.join(", ")}.` : null;
}
const cleanFormat = (format) => {
  const out = Object.fromEntries(Object.entries(format || {}).filter(([, v]) => v));
  return Object.keys(out).length ? out : null;
};
const ALL_STATES = "ALL";

function parseStatesInput(value) {
  return value
    .split(",")
    .map((s) => s.trim().toUpperCase())
    .filter(Boolean);
}

const AVAILABLE_VARIABLES = [
  ["monthly_rent", "Monthly rent"],
  ["security_deposit", "Security deposit amount"],
  ["pet_deposit", "Pet deposit amount (from the lease's PET-type Deposit)"],
  ["late_fee_amount", "Late fee amount"],
  ["late_fee_grace_days", "Late fee grace period (days)"],
  ["pet_rent_amount", "Pet rent amount"],
  ["tenant_insurance_minimum", "Required minimum renter's-insurance coverage"],
  ["renewal_rent_increase_cap", "Renewal rent increase cap"],
  ["start_date", "Lease start date"],
  ["end_date", "Lease end date"],
  ["tenant_names", "Tenant name(s)"],
  ["occupant_names", "Additional occupants linked to the lease's tenant(s)"],
  ["appliance_list", "Property's active appliances (from Property Specs)"],
  ["property_address", "Property address"],
  ["landlord_name", "Landlord name (the property's owner)"],
  ["landlord_notice_address", "Where the tenant sends notices: the lease's Notices address, else the owner's mailing address"],
  ["state", "Property's state"],
];

// "All states" is for troubleshooting only: it shows in local development and
// never in a production build (Taylor, 2026-11-21).
const SHOW_ALL_STATES = import.meta.env.DEV;

function groupByGroup(items, groups, allTemplates) {
  return groups
    .map((group) => ({ group, items: sortClausesForDisplay(items.filter((i) => i.group === group), allTemplates) }))
    .filter((g) => g.items.length > 0);
}

function VariableHint() {
  return (
    <details className="text-xs text-stone-500">
      <summary className="cursor-pointer text-emerald-700 hover:underline">Available variables</summary>
      <p className="mt-1">
        These fill in automatically from the lease they're attached to (left as-is if unset):
      </p>
      <ul className="mt-1 grid grid-cols-1 gap-x-4 sm:grid-cols-2">
        {AVAILABLE_VARIABLES.map(([key, label]) => (
          <li key={key}>
            <code className="text-stone-700">{`{{${key}}}`}</code> — {label}
          </li>
        ))}
      </ul>
    </details>
  );
}

// Whether the law requires a provided clause in the lease, requires the
// landlord to give the tenant the information some way (a legal duty), or it's
// recommended or optional (generate.py derives it; SOP rule 56). A clause that
// applies only in some situations shows the tag it has when it applies.
const TAG_STYLES = {
  REQUIRED: ["Required", "bg-rose-100 text-rose-700"],
  LEGAL_DUTY: ["Legal duty", "bg-amber-100 text-amber-800"],
  RECOMMENDED: ["Recommended", "bg-emerald-100 text-emerald-700"],
  OPTIONAL: ["Optional", "bg-stone-200 text-stone-700"],
};
const TAG_HINTS = {
  REQUIRED: "The law requires this text in the lease.",
  LEGAL_DUTY: "The law requires you to give the tenant this information. This clause is one way to do it; leave it out only if you give it another way.",
  RECOMMENDED: "Not required by law. A common lease term you may choose to include.",
  OPTIONAL: "Not required by law. A term you may choose to use, within the limits the law sets.",
};
function ClauseTag({ tag }) {
  if (!TAG_STYLES[tag]) return null;
  const [label, style] = TAG_STYLES[tag];
  return (
    <span title={TAG_HINTS[tag]} className={`ml-2 rounded-full px-2 py-0.5 text-xs font-medium ${style}`}>
      {label}
    </span>
  );
}

// A clause's state tags on their own line, wrapping, so a clause shared by many
// states doesn't push the card off the screen. Shown only in the "All states" view.
function StateTags({ states }) {
  if (!states?.length) return null;
  return (
    <div className="mt-2 flex flex-wrap gap-1">
      {sortJurisdictions(states).map((s) => (
        <span key={s} className="rounded-full bg-sky-100 px-2 py-0.5 text-xs font-medium text-sky-700">
          {s}
        </span>
      ))}
    </div>
  );
}

export default function ClauseLibraryPage() {
  const api = useApi();
  const [clauses, setClauses] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [groups, setGroups] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [stateFilter, setStateFilter] = useState(null);
  const [propertyStates, setPropertyStates] = useState([]);
  // "Copy to customize" makes your version of a provided clause (Taylor, 2026-11-24).
  const [copyOf, setCopyOf] = useState(null);
  const [requiredWarning, setRequiredWarning] = useState(null);
  const [openProvided, setOpenProvided] = useState(new Set());

  async function load() {
    setLoading(true);
    try {
      const [clauseData, templateData, groupData, propertyData] = await Promise.all([
        api.get("/api/clauses"),
        api.get("/api/clause-templates"),
        api.get("/api/clause-groups"),
        api.get("/api/properties"),
      ]);
      setClauses(clauseData);
      setTemplates(templateData);
      setGroups(groupData);
      const states = sortJurisdictions(new Set(propertyData.map((p) => p.state).filter(Boolean)));
      setPropertyStates(states);
      setStateFilter((current) => current ?? states[0] ?? (SHOW_ALL_STATES ? ALL_STATES : null));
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
  }, []);

  function openForm(clause) {
    setCopyOf(null);
    if (clause) {
      setForm({ title: clause.title, bodyText: clause.bodyText, group: clause.group, states: (clause.states || []).join(", "), format: clause.format || {}, replacesTemplateId: clause.replacesTemplateId || null });
      setEditingId(clause.id);
    } else {
      setForm({ ...EMPTY_FORM, group: groups[0] || "" });
      setEditingId(null);
    }
    setFormOpen(true);
    setTimeout(() => scrollToId("your-clauses"), 50);
  }

  // Copying a provided clause prefills the add form with its content; saving
  // makes your version, which takes the provided clause's place. A Required
  // clause asks first (wording approved by Taylor, 2026-11-24).
  // Every copy shows the notice first (Taylor, 2026-12-07); a Required clause
  // also says the law requires the subject.
  function copyTemplate(template) {
    setRequiredWarning(template);
  }

  function startCopy(template) {
    setRequiredWarning(null);
    setCopyOf(template);
    setForm({
      title: template.title,
      bodyText: template.bodyText,
      group: template.group,
      states: (template.states || []).join(", "),
      format: {},
    });
    setEditingId(null);
    setFormOpen(true);
    // The form is in "Your clauses" at the top; take the landlord there.
    setTimeout(() => scrollToId("your-clauses"), 50);
  }

  // Only the states the landlord's own properties are in (Taylor, 2026-11-21). In development,
  // "All states" and every tagged state are available too, for troubleshooting.
  const availableStates = SHOW_ALL_STATES
    ? sortJurisdictions(new Set([...propertyStates, ...[...clauses, ...templates].flatMap((c) => c.states || [])]))
    : propertyStates;

  // `treatBlankAsUniversal` defaults to true for a landlord's own personal clauses — they wrote
  // the text themselves, so a never-tagged clause still means "applies everywhere I use it."
  // Provided-library templates pass `false`: per clauseTemplates.js's header, blank `states`
  // there means "not yet verified for any state," so it should only surface when actually
  // browsing "All states," not silently stand in as a verified-looking clause for a specific
  // state nobody's checked it against (see the security-deposit-return latent-trap finding
  // Ohio's research surfaced and Taylor decided to fix, 2026-09-18).
  function matchesStateFilter(item, { treatBlankAsUniversal = true } = {}) {
    if (stateFilter === ALL_STATES) return true;
    if (!item.states || item.states.length === 0) return treatBlankAsUniversal;
    return item.states.includes(stateFilter);
  }

  // When filtered to a specific state, a universal template that a visible state-specific
  // template fully replaces (see clauseTemplates.js's `supersedes` field) is hidden — showing
  // both would just be a more-generic and more-specific version of the same clause side by
  // side. Only applies to provided templates; personal "Your Clauses" copies aren't linked
  // back to a template, so there's nothing to supersede there.
  function visibleTemplates() {
    const filtered = templates.filter((t) => matchesStateFilter(t, { treatBlankAsUniversal: false }));
    if (stateFilter === ALL_STATES) return filtered;
    const supersededIds = new Set(filtered.filter((t) => t.supersedes).map((t) => t.supersedes));
    return filtered.filter((t) => !supersededIds.has(t.id));
  }

  // Apply a formatting rule the app knows to your clause (phase 4).
  async function applyFormat(clause, format) {
    setError(null);
    try {
      await api.put(`/api/clauses/${clause.id}`, { format: { ...(clause.format || {}), ...format } });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleSave(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const payload = { ...form, format: cleanFormat(form.format), states: parseStatesInput(form.states), ...(copyOf && !editingId ? { replacesTemplateId: copyOf.id } : {}) };
      if (editingId) {
        await api.put(`/api/clauses/${editingId}`, payload);
      } else {
        await api.post("/api/clauses", payload);
      }
      setFormOpen(false);
      setCopyOf(null);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  // "Go back to the provided version" keeps yours, set aside; "Use my version" puts it back.
  async function setVersionInUse(clause, inUse) {
    setError(null);
    try {
      await api.put(`/api/clauses/${clause.id}`, { inUse });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  function toggleProvided(id) {
    const next = new Set(openProvided);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setOpenProvided(next);
  }

  async function handleDelete(id) {
    if (!confirm("Delete this clause from your library? Leases it's already attached to keep their own copy.")) return;
    setError(null);
    try {
      await api.del(`/api/clauses/${id}`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function toggleClauseDefault(clause) {
    setError(null);
    try {
      await api.put(`/api/clauses/${clause.id}`, { isDefault: !clause.isDefault });
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  // Toggling a provided template's default status never copies or edits its
  // wording — it's just remembered separately (DefaultClauseTemplate) and
  // resolved fresh from the static template each time it's attached.
  // A shared clause that is a legal duty only in some states shows its other
  // tag when the library is showing one of the other states.
  function dutyHere(template) {
    if (!template.dutyStates || !stateFilter || stateFilter === ALL_STATES) return true;
    return template.dutyStates.includes(stateFilter);
  }

  async function toggleTemplateDefault(template) {
    setError(null);
    try {
      if (template.isDefault) {
        await api.del(`/api/clause-templates/${template.id}/default`);
      } else {
        await api.post(`/api/clause-templates/${template.id}/default`, {});
      }
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p className="text-sm text-stone-500">Loading...</p>;

  const providedGroups = groupByGroup(visibleTemplates(), groups, templates);
  const versionOf = new Map(clauses.filter((c) => c.replacesTemplateId).map((c) => [c.replacesTemplateId, c]));
  const ownClauses = clauses.filter((c) => !c.replacesTemplateId);
  const groupAnchor = (group) => `group-${group.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

  return (
    <div className="space-y-6">
      <BackLink fallback="/leases" />

      <PageHeader
        title="Clause Library"
        actions={
          <>
        <label className="flex items-center gap-2 text-sm">
          <span className="font-medium text-stone-700">State</span>
          <select
            value={stateFilter ?? ""}
            onChange={(e) => setStateFilter(e.target.value)}
            className="rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
          >
            {propertyStates.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
            {SHOW_ALL_STATES && <option value={ALL_STATES}>All states (development only)</option>}
            {SHOW_ALL_STATES &&
              availableStates
                .filter((s) => !propertyStates.includes(s))
                .map((s) => (
                  <option key={s} value={s}>
                    {s} (development only)
                  </option>
                ))}
          </select>
        </label>
          </>
        }
      >
        <p className="text-sm text-stone-600">
          You can't change the wording of a provided clause, but you can copy it to make your version, which then takes
          its place: the Lease Builder offers yours, and you can go back to the provided version at any time. Your own
          clauses are fully editable. Either kind can be attached to a lease from the Lease Builder, or check "Include by default"
          to have it added whenever you click "Add my default clauses" on a lease. To write your own clause from
          scratch, click "Add clause".
        </p>
        <p className="text-sm">
          <Link to="/knowledge" className="font-medium text-emerald-700 hover:underline">
            Knowledge base: what the law asks of landlords in your states
          </Link>
        </p>
      </PageHeader>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      {availableStates.length === 0 && (
        <p className="text-sm text-amber-700">
          Provided clauses are listed by state. Add a property with its state to see the ones for it.
        </p>
      )}

      <SectionedLayout
        sections={[
          {
            key: "yours",
            title: "Your clauses",
            hideTitle: true,
            body: (
              <CardFrame
                id="your-clauses"
                title="Your clauses"
                action={
                  !formOpen && (
                    <button onClick={() => openForm(null)} className={editButton}>
                      Add clause
                    </button>
                  )
                }
              >
      {formOpen && (
        <form onSubmit={handleSave} className="space-y-4 rounded-lg border border-stone-200 bg-stone-50 p-4">
          {copyOf && !editingId && (
            <p className="rounded-lg border border-stone-200 bg-white px-3 py-2 text-xs text-stone-600">
              Your version of "{copyOf.title}". Once saved it takes the provided clause's place: the Lease Builder offers yours,
              and your draft leases switch to it. You can go back to the provided version at any time.
            </p>
          )}
          {editingId && (
            <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-800">
              Your draft leases using this clause change with it. Leases out for signing or signed keep the wording they were
              locked with, and a lease where you changed this clause keeps your change.
            </p>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Title *</span>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Group *</span>
              <select
                required
                value={form.group}
                onChange={(e) => setForm({ ...form, group: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              >
                <option value="">Select a group</option>
                {groups.map((g) => (
                  <option key={g} value={g}>
                    {g}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">States (optional)</span>
              <input
                value={form.states}
                onChange={(e) => setForm({ ...form, states: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm uppercase focus:border-emerald-600 focus:outline-none"
              />
              <span className="mt-1 block text-xs text-stone-500">State abbreviations, separated by commas. Leave it blank to use the clause everywhere.</span>
            </label>
            <label className="block text-sm sm:col-span-2">
              <span className="mb-1 block font-medium text-stone-700">Clause text (verbatim) *</span>
              <textarea
                required
                rows={5}
                value={form.bodyText}
                onChange={(e) => setForm({ ...form, bodyText: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <div className="sm:col-span-2">
              <VariableHint />
            </div>
            <fieldset className="sm:col-span-2 rounded-lg border border-stone-200 p-3 text-sm">
              <legend className="px-1 font-medium text-stone-700">How it prints</legend>
              <div className="flex flex-wrap gap-x-5 gap-y-2">
                {FORMAT_CHECKS.map(([key, label]) => (
                  <label key={key} className="flex items-center gap-1.5 text-stone-700">
                    <input
                      type="checkbox"
                      checked={Boolean(form.format?.[key])}
                      onChange={(e) => setForm({ ...form, format: { ...form.format, [key]: e.target.checked } })}
                      className="h-4 w-4 rounded border-stone-300"
                    />
                    {label}
                  </label>
                ))}
                <label className="flex items-center gap-1.5 text-stone-700">
                  Type size
                  <select
                    value={form.format?.size || 12}
                    onChange={(e) => setForm({ ...form, format: { ...form.format, size: Number(e.target.value) > 12 ? Number(e.target.value) : undefined } })}
                    className="rounded border border-stone-300 px-2 py-1 text-sm"
                  >
                    <option value={12}>12 (the lease's size)</option>
                    <option value={14}>14</option>
                    <option value={16}>16</option>
                  </select>
                </label>
              </div>
              <span className="mt-2 block text-xs text-stone-500">
                {copyOf || form.replacesTemplateId
                  ? "Any formatting the law asks for this clause still applies; these can only add to it."
                  : "Some laws say how a clause must look. If yours is about one of them, the app says so and offers to apply it."}
              </span>
            </fieldset>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              {submitting ? "Saving..." : editingId ? "Save changes" : copyOf ? "Save my version" : "Add clause"}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

        {ownClauses.length === 0 ? (
          <p className="text-stone-500">
            No clauses of your own yet. Add one, or copy a provided clause below to make your version of it.
          </p>
        ) : (
          <div className="space-y-4">
            {groupByGroup(ownClauses.filter(matchesStateFilter), groups, templates).map(({ group, items }) => (
              <div key={group} className="space-y-2">
                <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-400">{group}</h3>
                {items.map((clause) => (
                  <div key={clause.id} className="rounded-lg border border-stone-200 p-3">
                    <p className="text-sm font-medium text-stone-900">{clause.title}</p>
                    {stateFilter === ALL_STATES && <StateTags states={clause.states} />}
                    <p className="mt-1 whitespace-pre-wrap wrap-anywhere text-sm text-stone-600">{readable(clause.bodyText)}</p>
                    {formatSummary(clause.format) && <p className="mt-1 text-xs text-stone-500">{formatSummary(clause.format)}</p>}
                    {(clause.formatWarnings || [])
                      .filter((w) => w.kind !== "SUBJECT" || stateFilter === ALL_STATES || w.ruleId.slice(-2).toUpperCase() === stateFilter)
                      .map((w, i) => (
                        <div key={i} className="mt-2 flex items-start justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                          <p>
                            {w.text} {w.learnMore && (
        <>
          Read more:{" "}
          {w.learnMore.entries.map((e, k) => (
            <span key={e.id}>
              {k > 0 && ", "}
              <Link to={`/knowledge?state=${w.learnMore.state}&open=${encodeURIComponent(e.id)}`} className="font-medium text-amber-900 underline">
                {e.title}
              </Link>
            </span>
          ))}
        </>
      )}
                          </p>
                          {w.kind === "SUBJECT" && (
                            <button onClick={() => applyFormat(clause, w.format)} className="shrink-0 rounded-lg border border-amber-300 bg-white px-2 py-1 text-xs font-medium hover:bg-amber-100">
                              Apply
                            </button>
                          )}
                        </div>
                      ))}
                    <div className="mt-2 flex items-center justify-end gap-3 text-sm">
                      <label className="flex items-center gap-1.5 text-xs text-stone-600">
                        <input
                          type="checkbox"
                          checked={clause.isDefault}
                          onChange={() => toggleClauseDefault(clause)}
                          className="h-4 w-4 rounded border-stone-300"
                        />
                        Include by default
                      </label>
                      <button onClick={() => openForm(clause)} className="text-emerald-700 hover:underline">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(clause.id)} className="text-red-600 hover:underline">
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            ))}
          </div>
        )}
              </CardFrame>
            ),
          },
          {
            key: "provided",
            title: "Provided clauses",
            links: providedGroups.map(({ group }) => [groupAnchor(group), group]),
            body: [
              <div key="note">
        <p className="text-xs text-stone-500">
          Generic starting points, not legal advice — locked as shipped; copy one to edit it for your lease and
          state.
        </p>
              </div>,
              ...providedGroups.map(({ group, items }) => (
                <CardFrame key={group} id={groupAnchor(group)} title={group}>
                  {items.map((template) => {
                    const mine = versionOf.get(template.id);
                    const mineInUse = mine && mine.inUse;
                    const providedOpen = !mineInUse || openProvided.has(template.id);
                    const defaultBox = (
                      <label
                        className={`flex items-center gap-1.5 text-xs ${template.autoDefault ? "text-stone-400" : "text-stone-600"}`}
                        title={(dutyHere(template) ? template.autoDefaultNote : template.noteElsewhere) || undefined}
                      >
                        <input
                          type="checkbox"
                          checked={template.isDefault}
                          disabled={template.autoDefault}
                          onChange={() => toggleTemplateDefault(template)}
                          className="h-4 w-4 rounded border-stone-300 disabled:opacity-50"
                        />
                        Include by default
                      </label>
                    );
                    return (
                      <div key={template.id} className="space-y-2">
                        {mineInUse && (
                          <div className="rounded-lg border border-emerald-200 bg-white p-3">
                            <p className="text-sm font-medium text-stone-900">
                              {mine.title}
                              <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800">Your version</span>
                              <ClauseTag tag={dutyHere(template) ? template.tag : template.tagElsewhere} />
                            </p>
                            <p className="mt-1 whitespace-pre-wrap wrap-anywhere text-sm text-stone-600">{readable(mine.bodyText)}</p>
                            {formatSummary(mine.format) && <p className="mt-1 text-xs text-stone-500">{formatSummary(mine.format)}</p>}
                            {(mine.formatWarnings || []).filter((w) => w.kind === "DROPPED").map((w, i) => (
                              <p key={i} className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                                {w.text} {w.learnMore && (
        <>
          Read more:{" "}
          {w.learnMore.entries.map((e, k) => (
            <span key={e.id}>
              {k > 0 && ", "}
              <Link to={`/knowledge?state=${w.learnMore.state}&open=${encodeURIComponent(e.id)}`} className="font-medium text-amber-900 underline">
                {e.title}
              </Link>
            </span>
          ))}
        </>
      )}
                              </p>
                            ))}
                            <div className="mt-2 flex items-center justify-end gap-3 text-sm">
                              {defaultBox}
                              <button onClick={() => openForm(mine)} className="text-emerald-700 hover:underline">
                                Edit
                              </button>
                            </div>
                          </div>
                        )}
                        <div className={`rounded-lg border border-stone-200 bg-stone-50 p-3 ${mineInUse ? "ml-4" : ""}`}>
                          {mineInUse && (
                            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
                              <span className="text-stone-500">Provided version, not in use</span>
                              <span className="flex gap-3">
                                <button onClick={() => toggleProvided(template.id)} className="text-emerald-700 hover:underline">
                                  {providedOpen ? "Hide" : "View"}
                                </button>
                                <button onClick={() => setVersionInUse(mine, false)} className="text-emerald-700 hover:underline">
                                  Go back to the provided version
                                </button>
                              </span>
                            </div>
                          )}
                          {providedOpen && (
                            <>
                              <p className={`text-sm font-medium text-stone-900 ${mineInUse ? "mt-2" : ""}`}>
                                {template.title}
                                {!mineInUse && <ClauseTag tag={dutyHere(template) ? template.tag : template.tagElsewhere} />}
                              </p>
                              {stateFilter === ALL_STATES && <StateTags states={template.states} />}
                              {template.choiceGroup && (
                                <p className="mt-1 text-xs text-amber-700">
                                  Use only one of:{" "}
                                  {templates
                                    .filter((t) => t.choiceGroup === template.choiceGroup)
                                    .map((t) => `${t.title}${t.choiceGroupDefault ? " (usual choice)" : ""}`)
                                    .join(" · ")}
                                </p>
                              )}
                              <p className="mt-1 whitespace-pre-wrap wrap-anywhere text-sm text-stone-600">{readable(template.bodyText)}</p>
                              <AboutClause
                                key={stateFilter}
                                template={template}
                                state={stateFilter === ALL_STATES ? null : stateFilter}
                                actions={
                                  !mineInUse && (
                                    <div className="flex shrink-0 items-center gap-3 text-sm">
                                      {defaultBox}
                                      {!mine && (
                                        <button onClick={() => copyTemplate(template)} className="text-emerald-700 hover:underline">
                                          Copy to customize
                                        </button>
                                      )}
                                    </div>
                                  )
                                }
                              />
                              {mine && !mine.inUse && (
                                <div className="mt-2 flex flex-wrap items-center justify-between gap-2 border-t border-stone-200 pt-2 text-sm">
                                  <span className="text-stone-500">Your version, not in use</span>
                                  <span className="flex gap-3">
                                    <button onClick={() => toggleProvided(`mine-${template.id}`)} className="text-emerald-700 hover:underline">
                                      {openProvided.has(`mine-${template.id}`) ? "Hide" : "View"}
                                    </button>
                                    <button onClick={() => setVersionInUse(mine, true)} className="text-emerald-700 hover:underline">
                                      Use my version
                                    </button>
                                    <button onClick={() => handleDelete(mine.id)} className="text-red-600 hover:underline">
                                      Delete
                                    </button>
                                  </span>
                                  {openProvided.has(`mine-${template.id}`) && (
                                    <div className="w-full rounded-lg border border-stone-200 bg-white p-3">
                                      <p className="text-sm font-medium text-stone-900">{mine.title}</p>
                                      <p className="mt-1 whitespace-pre-wrap wrap-anywhere text-sm text-stone-600">{readable(mine.bodyText)}</p>
                                      {formatSummary(mine.format) && <p className="mt-1 text-xs text-stone-500">{formatSummary(mine.format)}</p>}
                                      {(mine.formatWarnings || []).filter((w) => w.kind === "DROPPED").map((w, i) => (
                                        <p key={i} className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                                {w.text} {w.learnMore && (
        <>
          Read more:{" "}
          {w.learnMore.entries.map((e, k) => (
            <span key={e.id}>
              {k > 0 && ", "}
              <Link to={`/knowledge?state=${w.learnMore.state}&open=${encodeURIComponent(e.id)}`} className="font-medium text-amber-900 underline">
                {e.title}
              </Link>
            </span>
          ))}
        </>
      )}
                              </p>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              )}
                            </>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </CardFrame>
              )),
            ],
          },
        ]}
      />
      {requiredWarning && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4" role="dialog" aria-modal="true" aria-labelledby="required-warning-title">
          <div className="w-full max-w-md space-y-3 rounded-xl bg-white p-5 shadow-lg">
            <h2 id="required-warning-title" className="text-lg font-semibold text-stone-900">
              {(dutyHere(requiredWarning) ? requiredWarning.tag : requiredWarning.tagElsewhere) === "REQUIRED" ? "Required by law" : "Your own version"}
            </h2>
            {(dutyHere(requiredWarning) ? requiredWarning.tag : requiredWarning.tagElsewhere) === "REQUIRED" && (
              <p className="text-sm text-stone-700">
                The law requires your lease to cover this subject. Whether you edit this clause or not, you are responsible for making sure your lease follows the law.
              </p>
            )}
            <p className="text-sm text-stone-700">
              Your version is your own wording. The app won't update it when the law or our wording changes, won't check your changes against the law, and won't keep formatting the law asks for if you change that wording.
            </p>
            <div className="flex justify-end gap-2">
              <button onClick={() => setRequiredWarning(null)} className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50">
                Cancel
              </button>
              <button onClick={() => startCopy(requiredWarning)} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800">
                Make my version
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
