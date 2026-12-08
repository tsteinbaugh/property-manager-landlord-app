import { useEffect, useState } from "react";
import PdfWarnings from "./PdfWarnings";
import MissingFactsPanel from "./MissingFactsPanel";
import ConditionsCheck from "./ConditionsCheck";
import AboutClause from "./AboutClause";
import { ClauseBlanksPanel, ClauseTerms } from "./ClauseBlanks";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import SearchableSelect from "./SearchableSelect";
import LeaseAttachmentsPanel from "./LeaseAttachmentsPanel";
import { isWrongForCauseVariant, coForCauseExemption } from "../lib/forCauseEvictionVariant";
import { pickerTitle, sortClausesForDisplay } from "../lib/jurisdictions";

const EMPTY_CLAUSE_FORM = { title: "", bodyText: "", group: "" };

// Encodes which pool an attach-picker option came from into its value, so a
// single combined SearchableSelect can drive either POST body shape
// (`clauseId` vs `templateId`) on submit.
function encodeOption(kind, id) {
  return `${kind}:${id}`;
}
function decodeOption(value) {
  const [kind, ...rest] = value.split(":");
  return { kind, id: rest.join(":") };
}

// The clauses attached to one lease, in order — the v2 Lease Builder.
// Sits between the Tenants section and Document (generating a PDF here
// updates the same Document section a v1 upload would).
export default function LeaseBuilderSection({ lease, onChange, applicability }) {
  const api = useApi();
  const [library, setLibrary] = useState([]);
  const [templates, setTemplates] = useState([]);
  const [groups, setGroups] = useState([]);
  const [addMode, setAddMode] = useState(null); // null | "library" | "custom"
  const [selectedOption, setSelectedOption] = useState("");
  const [customForm, setCustomForm] = useState(EMPTY_CLAUSE_FORM);
  const [editingId, setEditingId] = useState(null);
  const [editForm, setEditForm] = useState(EMPTY_CLAUSE_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [generating, setGenerating] = useState(false);
  const [pdfWarnings, setPdfWarnings] = useState([]);
  const [error, setError] = useState(null);
  // Apply a formatting rule to your own clause (phase 4): it's saved on the
  // clause, so every draft using it follows.
  async function handleApplyFormat(clause, format) {
    setError(null);
    try {
      await api.put(`/api/clauses/${clause.sourceClauseId}`, { format: { ...(clause.ownFormat || {}), ...format } });
      onChange?.();
    } catch (err) {
      setError(err.message);
    }
  }
  // The picker offers only clauses for this lease's own property state (Taylor, 2026-11-21: a
  // lease never needs another state's clauses; browsing every state is the Clause Library's job).
  const stateFilter = lease.property?.state || null;

  // The fill-in-the-gaps questions and the clauses the law requires for this
  // lease now (GET /api/leases/:id/applicability), fetched by the lease page
  // whenever the lease changes (its summary card counts them too).
  const lockedTemplateIds = new Set((applicability?.clauses.required || []).map((c) => c.templateId));
  const missingRequired = (applicability?.clauses.required || []).filter((c) => !c.attached);
  const missingLegalDuty = (applicability?.clauses.legalDuty || []).filter((c) => !c.attached);
  // A clause the answers pick (the smoking clause, the late fee clause), if removed (2026-11-28).
  // One you removed is listed under "Removed by you" instead, so it isn't asked twice.
  const missingPicked = (applicability?.clauses.recommended || []).filter((c) => !c.attached && !(lease.removedClauseKeys || []).includes(`t:${c.templateId}`));
  const blockingQuestions = (applicability?.questions || []).filter((q) => q.blocks);
  // Recommended and Optional clauses this lease's answers rule out (pool rules
  // without a pool) are hidden from the picker unless the landlord asks to see them.
  const ruledOutIds = new Set((applicability?.hidden || []).map((h) => h.templateId));
  const [showRuledOut, setShowRuledOut] = useState(false);

  async function handleAddMissing(templateId) {
    setSubmitting(true);
    setError(null);
    try {
      await api.post(`/api/leases/${lease.id}/clauses`, { templateId });
      await onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  useEffect(() => {
    Promise.all([api.get("/api/clauses"), api.get("/api/clause-templates"), api.get("/api/clause-groups")])
      .then(([clauseData, templateData, groupData]) => {
        setLibrary(clauseData);
        setTemplates(templateData);
        setGroups(groupData);
      })
      .catch((err) => setError(err.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const attachedClauseIds = new Set(lease.leaseClauses.map((lc) => lc.sourceClauseId).filter(Boolean));
  // Your version of a provided clause counts as it, and is offered in its place (2026-11-29).
  const attachedTemplateIds = new Set(lease.leaseClauses.map((lc) => lc.sourceTemplateId || lc.standsInFor).filter(Boolean));
  const versionOf = new Map(library.filter((c) => c.replacesTemplateId && c.inUse).map((c) => [c.replacesTemplateId, c]));

  // `treatBlankAsUniversal` defaults to true for a landlord's own personal clauses — they wrote
  // the text themselves, so a never-tagged clause still means "applies everywhere I use it."
  // Provided-library templates pass `false`: per clauseTemplates.js's header, blank `states`
  // there means "not yet verified for any state," so it never stands in as a verified-looking
  // clause for a state nobody's checked it against (see the security-deposit-return latent-trap finding
  // Ohio's research surfaced and Taylor decided to fix, 2026-09-18).
  function matchesStateFilter(item, { treatBlankAsUniversal = true } = {}) {
    if (!item.states || item.states.length === 0) return treatBlankAsUniversal;
    return item.states.includes(stateFilter);
  }

  // When filtered to a specific state, hide a universal template that a visible state-specific
  // template fully replaces (see clauseTemplates.js's `supersedes` field) — same behavior as
  // ClauseLibraryPage, so the picker doesn't offer both a generic and a more-specific version
  // of the same clause at once.
  const matchingTemplates = templates.filter((t) => matchesStateFilter(t, { treatBlankAsUniversal: false }));
  const supersededTemplateIds = new Set(matchingTemplates.filter((t) => t.supersedes).map((t) => t.supersedes));

  // Two CO clause templates (month-to-month-notice-co-exempt / -covered) cover mutually
  // exclusive legal situations for the same property fact — which one applies is a property
  // fact, not a landlord judgment call, so hide whichever one doesn't match: worked out from the
  // property's facts and the lease dates (2026-11-27), never picked by hand.
  const forCauseExemption = coForCauseExemption(lease.property, lease);

  // Templates sharing a `choiceGroup` are mutually exclusive alternatives (e.g. California's
  // TPA-covered vs TPA-exempt notice) — once one is attached, stop offering the others. The
  // backend refuses a second one anyway; see backend/src/lib/clauseChoiceGroups.js.
  const attachedChoiceGroups = new Set(
    templates.filter((t) => t.choiceGroup && attachedTemplateIds.has(t.id)).map((t) => t.choiceGroup),
  );

  // Grouped by lease section (in the lease's own section order), then sorted by title.
  const pickerItems = [
    ...library
      .filter((c) => !c.replacesTemplateId && !attachedClauseIds.has(c.id) && matchesStateFilter(c))
      .map((c) => ({ ...c, optionValue: encodeOption("clause", c.id) })),
    ...matchingTemplates
      .filter(
        (t) =>
          !attachedTemplateIds.has(t.id) &&
          !supersededTemplateIds.has(t.id) &&
          !isWrongForCauseVariant(t.id, forCauseExemption) &&
          !(t.choiceGroup && attachedChoiceGroups.has(t.choiceGroup)) &&
          (showRuledOut || !ruledOutIds.has(t.id)),
      )
      .map((t) => {
        const mine = versionOf.get(t.id);
        return mine ? { ...t, title: mine.title, optionValue: encodeOption("clause", mine.id) } : { ...t, optionValue: encodeOption("template", t.id) };
      }),
  ];
  const pickerOptions = groups.flatMap((group) =>
    sortClausesForDisplay(
      pickerItems.filter((item) => item.group === group),
      templates,
    ).map((item) => ({ value: item.optionValue, label: pickerTitle(item.title), group })),
  );


  async function handleAttach(e) {
    e.preventDefault();
    if (!selectedOption) return;
    setSubmitting(true);
    setError(null);
    try {
      const { kind, id } = decodeOption(selectedOption);
      const body = kind === "template" ? { templateId: id } : { clauseId: id };
      await api.post(`/api/leases/${lease.id}/clauses`, body);
      setSelectedOption("");
      setAddMode(null);
      await onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleAddCustom(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await api.post(`/api/leases/${lease.id}/clauses`, customForm);
      setCustomForm(EMPTY_CLAUSE_FORM);
      setAddMode(null);
      await onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  function startEdit(clause) {
    setEditingId(clause.id);
    setEditForm({ title: clause.title, bodyText: clause.bodyText, group: clause.ownGroup || clause.group });
  }

  async function handleSaveEdit(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await api.put(`/api/leases/${lease.id}/clauses/${editingId}`, editForm);
      setEditingId(null);
      await onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleRemove(clauseId) {
    if (!confirm("Remove this clause from the lease?")) return;
    setError(null);
    try {
      await api.del(`/api/leases/${lease.id}/clauses/${clauseId}`);
      await onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  // A draft's clauses follow its answers (Taylor, 2026-11-29): Acknowledge
  // clears the note saying what the app added or took off, and why.
  async function handleAcknowledge(path, body = {}) {
    setError(null);
    try {
      await api.post(`/api/leases/${lease.id}/${path}`, body);
      await onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  // A clause the landlord removed stays off until added back here.
  async function handleAddBack(key) {
    setError(null);
    try {
      const [kind, id] = [key.slice(0, 1), key.slice(2)];
      await api.post(`/api/leases/${lease.id}/clauses`, kind === "t" ? { templateId: id } : { clauseId: id });
      await onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAddDefaults() {
    setSubmitting(true);
    setError(null);
    try {
      await api.post(`/api/leases/${lease.id}/clauses/add-defaults`, {});
      await onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  // A clause flagged by the library (Taylor, 2026-11-29): approve its new
  // wording, or keep a retired clause's wording as the landlord's own.
  async function handleReview(clauseId, action) {
    setError(null);
    try {
      await api.post(`/api/leases/${lease.id}/clauses/${clauseId}/${action}`, {});
      await onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleGenerate() {
    setGenerating(true);
    setError(null);
    try {
      const made = await api.post(`/api/leases/${lease.id}/generate-document`, { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone });
      setPdfWarnings(made?.pdfWarnings || []);
      await onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setGenerating(false);
    }
  }

  const templatesById = new Map(templates.map((t) => [t.id, t]));
  const toReview = lease.clausesToReview || [];

  // Out for signing or signed: the clauses exactly as they print, nothing to change.
  if (lease.stage && lease.stage !== "DRAFT") {
    let group = null;
    return (
      <section className="space-y-3">
        <h2 className="text-lg font-medium text-stone-900">Lease Builder</h2>
        <p className="rounded-xl border border-stone-200 bg-stone-50 p-4 text-sm text-stone-600">
          {lease.stage === "SIGNED"
            ? "This lease is signed. The clauses below are exactly as they were locked for signing, and they never change."
            : "This lease is locked for signing. The clauses below are exactly as they print, and nothing changes them, not library updates or changes to the property, tenants or owner. Cancel signing to make changes."}
        </p>
        <div className="space-y-2">
          {lease.leaseClauses.map((clause) => {
            const heading = clause.group !== group;
            group = clause.group;
            return (
              <div key={clause.id}>
                {heading && (
                  <h3 className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wide text-stone-400 first:mt-0">
                    {clause.sectionLabel ? `${clause.sectionLabel.split(".")[0]}. ${clause.group}` : clause.group}
                  </h3>
                )}
                <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
                  <p className="text-sm font-medium text-stone-900">
                    {clause.sectionLabel ? `${clause.sectionLabel} ` : ""}{clause.title}
                  </p>
                  <p className="mt-1 whitespace-pre-wrap wrap-anywhere text-sm text-stone-600">{clause.resolvedBodyText}</p>
                  <PrintsAs clause={clause} />
                </div>
              </div>
            );
          })}
        </div>
        <LeaseAttachmentsPanel api={api} leaseId={lease.id} />
      </section>
    );
  }

  const selected = selectedOption ? decodeOption(selectedOption) : null;
  // Picking your version shows the provided clause's "About this clause" too.
  const selectedTemplate =
    selected?.kind === "template" ? templatesById.get(selected.id) : templatesById.get(library.find((c) => c.id === selected?.id)?.replacesTemplateId) || null;
  let lastGroup = null;
  // Clauses the landlord removed from this draft, still off it (2026-11-29).
  const removedByYou = (lease.removedClauseKeys || [])
    .map((key) => {
      const id = key.slice(2);
      const own = key.startsWith("c:");
      const title = own ? library.find((c) => c.id === id)?.title : templatesById.get(id)?.title;
      const onLease = lease.leaseClauses.some((c) => (own ? c.sourceClauseId === id : (c.sourceTemplateId || c.standsInFor) === id));
      return title && !onLease ? { key, title } : null;
    })
    .filter(Boolean);

  return (
    <section className="space-y-3">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-medium text-stone-900">Lease Builder</h2>
        <Link to="/clauses" className="text-xs text-emerald-700 hover:underline">
          Manage clause library →
        </Link>
      </div>

      {error && <p className="text-sm text-red-700">{error}</p>}
      <PdfWarnings warnings={pdfWarnings} />

      <ConditionsCheck lease={lease} onSaved={onChange} />
      {applicability?.questions.length > 0 && (
        <MissingFactsPanel lease={lease} questions={applicability.questions} onSaved={onChange} />
      )}
      <ClauseBlanksPanel lease={lease} onSaved={onChange} />

      {(lease.clauseChangeNotes || []).length > 0 && (
        <div className="space-y-2 rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm">
          <p className="font-medium text-amber-900">Taken off this lease because its answers changed</p>
          {lease.clauseChangeNotes.map((n) => (
            <div key={n.templateId} className="flex items-start justify-between gap-3">
              <p className="text-amber-900">
                <span className="font-medium">{n.title}:</span> {n.note}
              </p>
              <button onClick={() => handleAcknowledge("clause-changes/acknowledge", { templateId: n.templateId })} className="shrink-0 rounded-lg border border-amber-300 bg-white px-2 py-1 text-xs font-medium text-amber-900 hover:bg-amber-100">
                Acknowledge
              </button>
            </div>
          ))}
        </div>
      )}

      {lease.leaseClauses.length > 0 && (missingRequired.length > 0 || missingLegalDuty.length > 0 || missingPicked.length > 0) && (
        <MissingClausesNotice
          required={missingRequired}
          legalDuty={missingLegalDuty}
          picked={missingPicked}
          disabled={submitting}
          onAdd={handleAddMissing}
        />
      )}

      {lease.leaseClauses.length === 0 ? (
        <p className="rounded-xl border border-dashed border-stone-300 bg-white p-6 text-sm text-stone-500">
          No clauses attached yet.
        </p>
      ) : (
        <div className="space-y-2">
          {lease.leaseClauses.map((clause) => {
            const showGroupHeading = clause.group !== lastGroup;
            lastGroup = clause.group;

            return (
              <div key={clause.id}>
                {showGroupHeading && (
                  <h3 className="mb-2 mt-4 text-xs font-semibold uppercase tracking-wide text-stone-400 first:mt-0">
                    {clause.sectionLabel ? `${clause.sectionLabel.split(".")[0]}. ${clause.group}` : clause.group}
                  </h3>
                )}
                {editingId === clause.id ? (
                  <form
                    onSubmit={handleSaveEdit}
                    className="space-y-3 rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
                  >
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      <label className="block text-xs">
                        <span className="mb-1 block font-medium text-stone-700">Title *</span>
                        <input
                          required
                          value={editForm.title}
                          onChange={(e) => setEditForm({ ...editForm, title: e.target.value })}
                          className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
                        />
                      </label>
                      <label className="block text-xs">
                        <span className="mb-1 block font-medium text-stone-700">Group *</span>
                        <select
                          required
                          value={editForm.group}
                          onChange={(e) => setEditForm({ ...editForm, group: e.target.value })}
                          className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
                        >
                          {groups.map((g) => (
                            <option key={g} value={g}>
                              {g}
                            </option>
                          ))}
                        </select>
                      </label>
                      <label className="block text-xs sm:col-span-2">
                        <span className="mb-1 block font-medium text-stone-700">Clause text (verbatim) *</span>
                        <textarea
                          required
                          rows={4}
                          value={editForm.bodyText}
                          onChange={(e) => setEditForm({ ...editForm, bodyText: e.target.value })}
                          className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
                        />
                      </label>
                    </div>
                    <div className="flex gap-2">
                      <button
                        type="submit"
                        disabled={submitting}
                        className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
                      >
                        {submitting ? "Saving..." : "Save"}
                      </button>
                      <button
                        type="button"
                        onClick={() => setEditingId(null)}
                        className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
                      >
                        Cancel
                      </button>
                    </div>
                  </form>
                ) : (
                  <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
                    <p className="text-sm font-medium text-stone-900">
                      {clause.sectionLabel ? `${clause.sectionLabel} ` : ""}{clause.title}
                      {clause.sourceTemplateId && (
                        <span className="ml-2 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">
                          Provided
                        </span>
                      )}
                      {clause.standsInFor && (
                        <span className="ml-2 rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-medium text-emerald-800">Your version</span>
                      )}
                      {clause.library?.status === "UPDATED" && (
                        <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">Wording updated</span>
                      )}
                      {clause.library?.status === "RETIRED" && (
                        <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">No longer in the library</span>
                      )}
                    </p>
                    {clause.changeNote && (
                      <div className="mt-2 flex items-start justify-between gap-3 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
                        <p>{clause.changeNote}</p>
                        <button onClick={() => handleAcknowledge(`clauses/${clause.id}/acknowledge`)} className="shrink-0 rounded-lg border border-amber-300 bg-white px-2 py-1 text-xs font-medium hover:bg-amber-100">
                          Acknowledge
                        </button>
                      </div>
                    )}
                    {clause.library && <LibraryChange clause={clause} onReview={(action) => handleReview(clause.id, action)} onRemove={() => handleRemove(clause.id)} />}
                    <p className="mt-1 whitespace-pre-wrap wrap-anywhere text-sm text-stone-600">{clause.resolvedBodyText}</p>
                    <PrintsAs clause={clause} />
                    <FormatWarnings clause={clause} onApply={(format) => handleApplyFormat(clause, format)} />
                    <ClauseTerms clause={clause} lease={lease} onSaved={onChange} />
                    <AboutClause
                      template={templatesById.get(clause.sourceTemplateId || clause.standsInFor)}
                      state={stateFilter}
                      actions={
                        <div className="flex shrink-0 gap-3 text-sm">
                          {!clause.sourceTemplateId && (
                            <button onClick={() => startEdit(clause)} className="text-emerald-700 hover:underline">
                              Edit
                            </button>
                          )}
                          {lockedTemplateIds.has(clause.sourceTemplateId || clause.standsInFor) ? (
                            <span className="text-stone-400" title="The law requires this clause in this lease">
                              Required, can't be removed
                            </span>
                          ) : (
                            <button onClick={() => handleRemove(clause.id)} className="text-red-600 hover:underline">
                              Remove
                            </button>
                          )}
                        </div>
                      }
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}

      {removedByYou.length > 0 && (
        <div className="rounded-xl border border-stone-200 bg-stone-50 p-4 text-sm">
          <p className="mb-1 font-medium text-stone-700">Removed by you, and kept off this lease</p>
          <ul className="space-y-1">
            {removedByYou.map(({ key, title }) => (
              <li key={key} className="flex items-center justify-between gap-3 text-stone-600">
                <span>{title}</span>
                <button onClick={() => handleAddBack(key)} className="text-emerald-700 hover:underline">
                  Add back
                </button>
              </li>
            ))}
          </ul>
        </div>
      )}

      {addMode === null && (
        <div className="flex flex-wrap gap-2">
          <button
            onClick={handleAddDefaults}
            disabled={submitting}
            className="rounded-lg border border-emerald-300 bg-emerald-50 px-3 py-1.5 text-sm font-medium text-emerald-800 hover:bg-emerald-100 disabled:opacity-50"
          >
            Add my defaults to this lease
          </button>
          <button
            onClick={() => setAddMode("library")}
            className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800"
          >
            Attach a clause
          </button>
          <button
            onClick={() => setAddMode("custom")}
            className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            Add custom clause
          </button>
        </div>
      )}

      {addMode === "library" && (
        <form
          onSubmit={handleAttach}
          className="flex flex-wrap items-end gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
        >
          {!stateFilter && (
            <p className="w-full text-sm text-amber-700">
              This lease's property has no state set, so only your own untagged clauses are listed. Set the
              property's state to see the provided clauses for it.
            </p>
          )}
          <div className="min-w-64 flex-1">
            <span className="mb-1 block text-sm font-medium text-stone-700">Clause</span>
            {ruledOutIds.size > 0 && (
              <button
                type="button"
                onClick={() => setShowRuledOut(!showRuledOut)}
                className="mb-2 text-xs text-stone-500 hover:text-stone-700 hover:underline"
              >
                {showRuledOut
                  ? "Hide clauses your answers rule out"
                  : `${ruledOutIds.size} clause${ruledOutIds.size === 1 ? "" : "s"} hidden because your answers rule ${ruledOutIds.size === 1 ? "it" : "them"} out (for example, pool rules for a property without a pool). Show them`}
              </button>
            )}
            {pickerOptions.length === 0 ? (
              <p className="text-sm text-stone-500">
                Nothing left to attach —{" "}
                <Link to="/clauses" className="text-emerald-700 hover:underline">
                  manage your library here
                </Link>
                .
              </p>
            ) : (
              <SearchableSelect
                value={selectedOption}
                onChange={setSelectedOption}
                options={pickerOptions}
                placeholder="Search your library and provided clauses..."
              />
            )}
          </div>
          <button
            type="submit"
            disabled={!selectedOption || submitting}
            className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
          >
            Attach
          </button>
          <button
            type="button"
            onClick={() => setAddMode(null)}
            className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            Cancel
          </button>
          {selectedTemplate && (
            <div className="w-full">
              <AboutClause key={selectedTemplate.id} template={selectedTemplate} state={stateFilter} />
            </div>
          )}
        </form>
      )}

      {addMode === "custom" && (
        <form
          onSubmit={handleAddCustom}
          className="space-y-3 rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
        >
          <p className="text-xs text-stone-500">
            This one-off clause is added to this lease only — it doesn't get saved to your library.
          </p>
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Title *</span>
              <input
                required
                value={customForm.title}
                onChange={(e) => setCustomForm({ ...customForm, title: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Group *</span>
              <select
                required
                value={customForm.group}
                onChange={(e) => setCustomForm({ ...customForm, group: e.target.value })}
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
            <label className="block text-sm sm:col-span-2">
              <span className="mb-1 block font-medium text-stone-700">Clause text (verbatim) *</span>
              <textarea
                required
                rows={4}
                value={customForm.bodyText}
                onChange={(e) => setCustomForm({ ...customForm, bodyText: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              {submitting ? "Saving..." : "Add clause"}
            </button>
            <button
              type="button"
              onClick={() => setAddMode(null)}
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      <LeaseAttachmentsPanel api={api} leaseId={lease.id} />

      <div id="generate" className="scroll-mt-4 rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
        <button
          onClick={handleGenerate}
          disabled={generating || lease.leaseClauses.length === 0 || missingRequired.length > 0 || blockingQuestions.length > 0 || toReview.length > 0}
          className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
        >
          {generating ? "Generating..." : "Generate draft PDF"}
        </button>
        {lease.leaseClauses.length === 0 && (
          <p className="mt-2 text-xs text-stone-400">Attach at least one clause to generate a lease document.</p>
        )}
        {lease.leaseClauses.length > 0 && blockingQuestions.length > 0 && (
          <p className="mt-2 text-xs text-red-700">
            Answer the {blockingQuestions.length === 1 ? "question" : `${blockingQuestions.length} questions`} marked
            "Needed for the lease" at the top of the Lease Builder before generating the lease.
          </p>
        )}
        {lease.leaseClauses.length > 0 && blockingQuestions.length === 0 && missingRequired.length > 0 && (
          <p className="mt-2 text-xs text-red-700">
            Add the {missingRequired.length === 1 ? "clause" : `${missingRequired.length} clauses`} the law requires
            (listed above) before generating the lease.
          </p>
        )}
        {toReview.length > 0 && (
          <p className="mt-2 text-xs text-red-700">
            Review the {toReview.length === 1 ? "clause" : `${toReview.length} clauses`} marked in orange above before generating the lease.
          </p>
        )}
        <p className="mt-2 text-xs text-stone-400">
          The draft PDF is marked DRAFT on every page, for reading over; it isn't for signing. When the lease is ready,
          lock it for signing at the top of the page: that makes the unsigned copy for signature.
        </p>
      </div>
    </section>
  );
}

// The clauses the law requires for this lease now that it doesn't have, for
// example after an answer changed once clauses were added (Taylor, 2026-11-22):
// a missing Required clause blocks the PDF, a missing Legal duty clause warns.
function MissingClausesNotice({ required, legalDuty, picked = [], disabled, onAdd }) {
  const row = (c, warning = false) => (
    <li key={c.templateId} className="flex items-start justify-between gap-3">
      <span>
        {warning ? (
          <>
            {c.note} <span className="font-medium">{c.title}</span> matches it.
          </>
        ) : (
          <>
            <span className="font-medium">{c.title}</span>
            {c.note && <span className="text-stone-600">: applies {c.note}</span>}
          </>
        )}
      </span>
      <button
        type="button"
        disabled={disabled}
        onClick={() => onAdd(c.templateId)}
        className="shrink-0 rounded-lg border border-stone-300 bg-white px-2 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50"
      >
        Add it
      </button>
    </li>
  );
  return (
    <div className="space-y-3">
      {required.length > 0 && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-900">
          <p className="font-semibold">This lease is missing {required.length === 1 ? "a clause" : "clauses"} the law requires for it</p>
          <p className="mt-1 text-xs">The lease PDF can't be generated until {required.length === 1 ? "it's" : "they're"} added.</p>
          <ul className="mt-2 space-y-2">{required.map((c) => row(c))}</ul>
        </div>
      )}
      {legalDuty.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-semibold">The law requires you to give the tenant this information</p>
          <p className="mt-1 text-xs">
            Add the clause, or untick it in the Clause Library if you give the tenant this another way.
          </p>
          <ul className="mt-2 space-y-2">{legalDuty.map((c) => row(c))}</ul>
        </div>
      )}
      {picked.length > 0 && (
        <div className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-900">
          <p className="font-semibold">Your answers call for {picked.length === 1 ? "this clause" : "these clauses"}</p>
          <p className="mt-1 text-xs">If the lease has another version of {picked.length === 1 ? "it" : "one"}, remove that first.</p>
          <ul className="mt-2 space-y-2">{picked.map((c) => row(c, true))}</ul>
        </div>
      )}
    </div>
  );
}


// What the library changed in a clause on this draft, and what to do about it
// (Taylor, 2026-11-29). The PDF waits until it's reviewed.
function LibraryChange({ clause, onReview, onRemove }) {
  const [open, setOpen] = useState(false);
  if (clause.library.status === "RETIRED") {
    return (
      <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
        <p>The clause library no longer offers this clause for this state. Remove it, or keep its wording as your own clause.</p>
        <div className="mt-2 flex flex-wrap gap-3">
          <button type="button" onClick={() => onReview("keep-as-own")} className="rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-xs font-medium text-amber-900 hover:bg-amber-100">
            Keep as my own clause
          </button>
          <button type="button" onClick={onRemove} className="text-xs font-medium text-red-600 hover:underline">
            Remove from this lease
          </button>
        </div>
      </div>
    );
  }
  return (
    <div className="mt-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-sm text-amber-900">
      <p>The clause library's wording for this clause changed since you approved it. The lease now shows the new wording; review it before the PDF.</p>
      <div className="mt-2 flex flex-wrap items-center gap-3">
        <button type="button" onClick={() => setOpen(!open)} className="text-xs font-medium text-amber-900 underline">
          {open ? "Hide what changed" : "See what changed"}
        </button>
        <button type="button" onClick={() => onReview("approve-update")} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800">
          Reviewed and approved
        </button>
      </div>
      {open && (
        <div className="mt-3 space-y-2 rounded-lg border border-stone-200 bg-white p-3 text-stone-700">
          {clause.approvedTitle !== clause.title && (
            <p className="text-xs">
              <span className="font-medium">Title: </span>
              <del className="bg-red-50 text-red-700">{clause.approvedTitle}</del> <ins className="bg-emerald-50 text-emerald-800 no-underline">{clause.title}</ins>
            </p>
          )}
          <p className="whitespace-pre-wrap wrap-anywhere text-xs leading-relaxed">
            {wordDiff(clause.approvedBodyText, clause.bodyText).map(([kind, text], i) =>
              kind === "same" ? (
                <span key={i}>{text}</span>
              ) : kind === "removed" ? (
                <del key={i} className="bg-red-50 text-red-700">{text}</del>
              ) : (
                <ins key={i} className="bg-emerald-50 text-emerald-800 no-underline">{text}</ins>
              ),
            )}
          </p>
          <p className="text-xs text-stone-500">Removed wording is struck through in red; new wording is in green.</p>
        </div>
      )}
    </div>
  );
}

// Word-level differences between two texts: [kind, text] runs, kind "same",
// "removed" or "added" (a longest-common-subsequence diff; clauses are short).
export function wordDiff(before, after) {
  const a = (before || "").split(/(\s+)/);
  const b = (after || "").split(/(\s+)/);
  const n = a.length;
  const m = b.length;
  const lcs = Array.from({ length: n + 1 }, () => new Uint16Array(m + 1));
  for (let i = n - 1; i >= 0; i--) for (let j = m - 1; j >= 0; j--) lcs[i][j] = a[i] === b[j] ? lcs[i + 1][j + 1] + 1 : Math.max(lcs[i + 1][j], lcs[i][j + 1]);
  const runs = [];
  const push = (kind, text) => {
    const last = runs[runs.length - 1];
    if (last && last[0] === kind) last[1] += text;
    else runs.push([kind, text]);
  };
  let i = 0;
  let j = 0;
  while (i < n && j < m) {
    if (a[i] === b[j]) {
      push("same", a[i]);
      i++;
      j++;
    } else if (lcs[i + 1][j] >= lcs[i][j + 1]) push("removed", a[i++]);
    else push("added", b[j++]);
  }
  while (i < n) push("removed", a[i++]);
  while (j < m) push("added", b[j++]);
  return runs;
}

// Formatting the law asks for that a clause doesn't have (phase 4,
// 2026-12-07): a copy's edit that dropped formatted text, or your own clause
// on a subject with a known rule, with Apply for the latter.
function FormatWarnings({ clause, onApply }) {
  const list = clause.formatWarnings || [];
  if (!list.length) return null;
  return list.map((w, i) => (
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
      {w.kind === "SUBJECT" && clause.sourceClauseId && (
        <button onClick={() => onApply(w.format)} className="shrink-0 rounded-lg border border-amber-300 bg-white px-2 py-1 text-xs font-medium hover:bg-amber-100">
          Apply
        </button>
      )}
    </div>
  ));
}

// Where a clause prints when the law keeps it apart (phase 3, 2026-12-07),
// with a link to the "Give the tenant" item that prints it.
function PrintsAs({ clause }) {
  const note = "mt-2 rounded border border-sky-200 bg-sky-50 px-2 py-1 text-xs text-sky-900";
  const link = clause.printsFrom ? (
    <a href={`#give-tenant-${clause.printsFrom}`} className="font-medium text-sky-800 underline">
      Make it under Give the tenant
    </a>
  ) : null;
  if (clause.printsAs === "SEPARATE")
    return <p className={note}>The law wants this as its own document, signed apart from the lease. The lease prints only its title and a line saying so. {link}</p>;
  if (clause.printsAs === "OMITTED")
    return <p className={note}>The law keeps this out of the lease, so the lease doesn't print it at all; give it on its own when it's due. {link}</p>;
  if (clause.printsAs === "ALSO")
    return <p className={note}>Prints in the lease, and the law also has you give it before the lease is signed. {link}</p>;
  if (clause.printsAs === "OWN_PAGE") return <p className={note}>Prints on a page of its own in the lease, as the law asks.</p>;
  return null;
}
