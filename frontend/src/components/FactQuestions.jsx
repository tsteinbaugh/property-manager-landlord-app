import { useEffect, useState } from "react";
import { AddressBoxes, parseLine, lineOf } from "./AddressFields";
import { useApi } from "../hooks/useApi";
import { formatDay } from "../lib/dates";
import { JURISDICTION_NAMES as STATE_NAMES } from "../lib/jurisdictions";
import { CardFrame, editButton, primaryButton, secondaryButton } from "./PageSections";

// The applicability questions (backend/src/lib/factCatalog.js) for one record:
// a property, a lease, a property's owner or the landlord's account. Mirrors the backend's
// visibility rules.

let catalogPromise = null;
export function useFactCatalog() {
  const api = useApi();
  const [catalog, setCatalog] = useState(null);
  useEffect(() => {
    if (!catalogPromise) catalogPromise = api.get("/api/fact-catalog").catch((err) => {
      catalogPromise = null;
      throw err;
    });
    catalogPromise.then(setCatalog).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return catalog;
}

// ownerKind: "person" or "business", for an owner's questions (a question with
// `kind` fits only one of them: only a person lives somewhere).
// A question's help, with a state's own wording where it has one
// (`helpByState`, 2026-11-27): one state's rule never shows in another.
export function helpFor(q, states) {
  const list = [].concat(states || []);
  for (const s of list) if (q?.helpByState?.[s]) return q.helpByState[s];
  return q?.help || null;
}

// A warning shown under a question when the answer picks a value that a
// state's rule flags (`warnWhen: { ST: { values, text } }`, Taylor, 2026-11-27:
// New York's rent-stabilized units need the state's own lease forms).
// A utilities warning names the utilities it's about; its values are who pays.
export function warningFor(q, states, value) {
  for (const s of [].concat(states || [])) {
    const w = q?.warnWhen?.[s];
    if (!w) continue;
    const picked = w.utilities ? w.utilities.map((u) => value?.[u]?.whoPays).filter(Boolean) : [].concat(value ?? []);
    if (w.values.some((v) => picked.includes(v))) return w.text;
  }
  return null;
}

export function isVisible(question, states, answers, ownerKind = null) {
  // `alsoIf`: a condition a whole card shares (Condominium: only for a condo unit).
  if (question.alsoIf && !isVisible({ showIf: question.alsoIf }, states, answers, ownerKind)) return false;
  if (question.builderOnly || question.ownSection) return false;
  if (question.kind && question.kind !== ownerKind) return false;
  // A state the address boxes above already answer (2026-12-09).
  // While editing, the address is its parts ({ street, ..., state }).
  if (question.stateOf && (answers?.[`${question.stateOf}Parts`]?.state || answers?.[question.stateOf]?.state)) return false;
  if (question.states && !question.states.some((s) => states.includes(s))) return false;
  if (question.showIf && (!question.showIf.states || question.showIf.states.some((s) => states.includes(s)))) {
    if (question.showIf.isSet) {
      const ids = [].concat(question.showIf.id);
      if (!ids.some((id) => answers?.[id] !== undefined && answers?.[id] !== null && answers?.[id] !== "")) return false;
    } else if (question.showIf.whoPays) {
      const entries = Object.values(answers?.[question.showIf.id] || {});
      if (!entries.some((u) => question.showIf.whoPays.includes(u?.whoPays))) return false;
    } else {
      // `id` may list several answers; any one of them in `in` shows it.
      const values = [].concat(question.showIf.id).flatMap((id) => [].concat(answers?.[id]));
      if (!values.some((v) => question.showIf.in.includes(v))) return false;
    }
  }
  return true;
}

const inputClass =
  "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";

export { default as YesNo } from "./YesNo";
import YesNo from "./YesNo";

export function Question({ question, value, onChange, catalog }) {
  const q = question;
  switch (q.type) {
    case "yesno":
      return <YesNo value={value} onChange={onChange} name={q.label} />;
    case "checkbox":
      return null;
    case "pickOne":
      if (q.choice) {
        return (
          <div className="space-y-1">
            {q.options.map((o) => (
              <label key={o.value} className="flex items-start gap-2 text-sm text-stone-700">
                <input type="radio" name={q.id} checked={value === o.value} onChange={() => onChange(o.value)} className="mt-0.5" />
                <span>{o.label}</span>
              </label>
            ))}
          </div>
        );
      }
      return (
        <select value={value ?? ""} onChange={(e) => onChange(e.target.value || null)} className={inputClass}>
          <option value="">Select…</option>
          {q.options.map((o) => (
            <option key={o.value} value={o.value}>
              {o.label}
            </option>
          ))}
        </select>
      );
    case "state":
      return (
        <select value={value ?? ""} onChange={(e) => onChange(e.target.value || null)} className={inputClass}>
          <option value="">Select…</option>
          {Object.entries(STATE_NAMES).map(([code, name]) => (
            <option key={code} value={code}>
              {name}
            </option>
          ))}
        </select>
      );
    // One item per box, added one at a time, with move up, move down and
    // remove (Taylor, 2026-11-28: the property's rules).
    case "rentSchedule":
      return <RentScheduleEditor value={value} onChange={onChange} />;
    case "list": {
      const items = Array.isArray(value) && value.length ? value : [""];
      const set = (next) => onChange(next.some((v) => v.trim()) ? next : null);
      const small = "rounded border border-stone-300 px-2 py-1 text-xs text-stone-700 hover:bg-stone-50 disabled:opacity-40";
      return (
        <div className="space-y-2">
          {items.map((item, i) => (
            <div key={i} className="flex items-center gap-2">
              <span className="w-5 text-right text-sm text-stone-500">{i + 1}.</span>
              <input value={item} onChange={(e) => set(items.map((v, j) => (j === i ? e.target.value : v)))} aria-label={`${q.itemLabel || "Item"} ${i + 1}`} className={inputClass} />
              <button type="button" className={small} disabled={i === 0} onClick={() => set(items.map((v, j) => (j === i - 1 ? items[i] : j === i ? items[i - 1] : v)))} aria-label="Move up">
                ↑
              </button>
              <button type="button" className={small} disabled={i === items.length - 1} onClick={() => set(items.map((v, j) => (j === i + 1 ? items[i] : j === i ? items[i + 1] : v)))} aria-label="Move down">
                ↓
              </button>
              <button type="button" className={small} onClick={() => set(items.filter((_, j) => j !== i))} aria-label="Remove">
                Remove
              </button>
            </div>
          ))}
          <button type="button" className={small} onClick={() => onChange([...items, ""])}>
            {`Add ${(q.itemLabel || "item").toLowerCase()}`}
          </button>
        </div>
      );
    }
    case "pickAny": {
      const chosen = Array.isArray(value) ? value : [];
      return (
        <div className="flex flex-wrap gap-x-4 gap-y-1 text-sm">
          {q.options.map((o) => (
            <label key={o.value} className="flex items-center gap-1.5">
              <input
                type="checkbox"
                checked={chosen.includes(o.value)}
                onChange={(e) => {
                  let next;
                  if (!e.target.checked) next = chosen.filter((v) => v !== o.value);
                  else if (o.exclusive) next = [o.value];
                  else next = [...chosen.filter((v) => !q.options.find((x) => x.value === v)?.exclusive), o.value];
                  onChange(next.length ? next : null);
                }}
                className="h-4 w-4 rounded border-stone-300"
              />
              <span className="text-stone-700">{o.label}</span>
            </label>
          ))}
        </div>
      );
    }
    case "number":
      return (
        <input
          type="number"
          min="0"
          placeholder={question.placeholder}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
          className={inputClass}
        />
      );
    case "money":
      return (
        <div className="flex items-center gap-2">
          <span className="text-stone-500">$</span>
          <input
            type="number"
            min="0"
            step="0.01"
            value={value ?? ""}
            onChange={(e) => onChange(e.target.value === "" ? null : Number(e.target.value))}
            className={inputClass}
          />
        </div>
      );
    case "date":
      return <input type="date" value={value ?? ""} onChange={(e) => onChange(e.target.value || null)} className={inputClass} />;
    case "text":
      return <input type="text" value={value ?? ""} onChange={(e) => onChange(e.target.value || null)} className={inputClass} />;
    case "longtext":
      return <textarea rows={2} value={value ?? ""} onChange={(e) => onChange(e.target.value || null)} className={inputClass} />;
    // Street, unit, city, state, ZIP (2026-12-09): a saved answer is its one
    // line, read back into the boxes; an edit sends the parts.
    case "address":
      return <AddressBoxes value={value && typeof value === "object" ? value : parseLine(value)} onChange={(p) => onChange(lineOf(p) ? p : null)} />;
    case "utilities": {
      const current = value || {};
      const set = (kind, patch) => {
        const entry = { ...(current[kind] || {}), ...patch };
        if (entry.whoPays !== "CHARGED_BACK") delete entry.method;
        if (entry.method !== "FLAT") delete entry.flatAmount;
        onChange({ ...current, [kind]: entry });
      };
      return (
        <div className="space-y-2">
          {catalog.utilityKinds.map((u) => (
            <div key={u.value} className="grid grid-cols-1 gap-2 sm:grid-cols-[6rem_1fr_1fr] sm:items-center">
              <span className="text-sm font-medium text-stone-700">{u.label}</span>
              <select value={current[u.value]?.whoPays ?? ""} onChange={(e) => set(u.value, { whoPays: e.target.value || null })} className={inputClass}>
                <option value="">Select…</option>
                {catalog.utilityWhoPays.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
              {current[u.value]?.whoPays === "CHARGED_BACK" ? (
                <div className="flex gap-2">
                  <select value={current[u.value]?.method ?? ""} onChange={(e) => set(u.value, { method: e.target.value || null })} className={inputClass}>
                    <option value="">Select…</option>
                    {catalog.utilityMethods.map((o) => (
                      <option key={o.value} value={o.value}>
                        {o.label}
                      </option>
                    ))}
                  </select>
                  {current[u.value]?.method === "FLAT" && (
                    <input type="number" min="0" step="0.01" aria-label="Flat charge per month" placeholder="$ per month" value={current[u.value]?.flatAmount ?? ""} onChange={(e) => set(u.value, { flatAmount: e.target.value === "" ? null : Number(e.target.value) })} className={inputClass} />
                  )}
                </div>
              ) : (
                <span />
              )}
            </div>
          ))}
        </div>
      );
    }
    case "appliances": {
      const current = value || {};
      return (
        <div className="space-y-2">
          {catalog.applianceKinds.map((a) => (
            <div key={a.value} className="grid grid-cols-1 gap-2 sm:grid-cols-[10rem_1fr] sm:items-center">
              <span className="text-sm font-medium text-stone-700">{a.label}</span>
              <select
                value={current[a.value] ?? ""}
                onChange={(e) => {
                  const next = { ...current };
                  if (e.target.value) next[a.value] = e.target.value;
                  else delete next[a.value];
                  onChange(next);
                }}
                className={inputClass}
              >
                <option value="">Select…</option>
                {catalog.applianceTerms.map((o) => (
                  <option key={o.value} value={o.value}>
                    {o.label}
                  </option>
                ))}
              </select>
            </div>
          ))}
        </div>
      );
    }
    default:
      return null;
  }
}

// The Rent card's rent changes (Taylor, 2026-11-29): one row per change, the
// date it starts and the new monthly base rent. Only complete rows are saved.
function RentScheduleEditor({ value, onChange }) {
  const [rows, setRows] = useState(() => (Array.isArray(value) && value.length ? value.map((r) => ({ start: r.start, amount: String(r.amount) })) : [{ start: "", amount: "" }]));
  const update = (next) => {
    setRows(next);
    const complete = next.filter((r) => r.start && r.amount !== "" && Number(r.amount) > 0).map((r) => ({ start: r.start, amount: Number(r.amount) }));
    onChange(complete.length ? complete : null);
  };
  const small = "rounded border border-stone-300 px-2 py-1 text-xs text-stone-700 hover:bg-stone-50";
  return (
    <div className="space-y-2">
      {rows.map((r, i) => (
        <div key={i} className="flex flex-wrap items-center gap-2">
          <span className="text-sm text-stone-600">From</span>
          <input type="date" aria-label={`Change ${i + 1}: date it starts`} value={r.start} onChange={(e) => update(rows.map((x, j) => (j === i ? { ...x, start: e.target.value } : x)))} className="rounded-lg border border-stone-300 px-3 py-2 text-sm" />
          <span className="text-sm text-stone-600">the monthly rent is $</span>
          <input type="number" min="0" step="0.01" aria-label={`Change ${i + 1}: monthly rent`} value={r.amount} onChange={(e) => update(rows.map((x, j) => (j === i ? { ...x, amount: e.target.value } : x)))} className="w-32 rounded-lg border border-stone-300 px-3 py-2 text-sm" />
          <button type="button" className={small} onClick={() => update(rows.length > 1 ? rows.filter((_, j) => j !== i) : [{ start: "", amount: "" }])}>
            Remove
          </button>
        </div>
      ))}
      <button type="button" className={small} onClick={() => setRows([...rows, { start: "", amount: "" }])}>
        Add a rent change
      </button>
    </div>
  );
}

export function displayValue(q, value, catalog) {
  if (value === undefined || value === null || value === "") return null;
  switch (q.type) {
    case "address":
      return typeof value === "object" ? lineOf(value) : value;
    case "yesno":
      return value ? "Yes" : q.label.startsWith("To your best knowledge") ? "No, not to my knowledge" : "No";
    case "checkbox":
      return value ? "Yes" : "No";
    case "pickOne":
      return q.options.find((o) => o.value === value)?.label ?? value;
    case "money":
      return `$${Number(value).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
    case "date":
      return formatDay(value);
    case "state":
      return STATE_NAMES[value] ?? value;
    case "pickAny":
      return value.map((v) => q.options.find((o) => o.value === v)?.label ?? v).join(", ") || null;
    case "rentSchedule":
      return Array.isArray(value) && value.length ? (
        <ul className="list-disc space-y-0.5 pl-5">
          {value.map((r) => (
            <li key={r.start}>
              From {formatDay(r.start)}: ${Number(r.amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })} a month
            </li>
          ))}
        </ul>
      ) : null;
    case "list": {
      const items = (Array.isArray(value) ? value : []).filter((v) => v.trim());
      return items.length ? (
        <ul className="list-disc space-y-0.5 pl-5">
          {items.map((v, i) => (
            <li key={i}>{v}</li>
          ))}
        </ul>
      ) : null;
    }
    case "utilities": {
      const parts = catalog.utilityKinds
        .filter((u) => value[u.value]?.whoPays)
        .map((u) => {
          const who = catalog.utilityWhoPays.find((o) => o.value === value[u.value].whoPays)?.label;
          const how = catalog.utilityMethods.find((o) => o.value === value[u.value].method)?.label;
          return `${u.label}: ${who}${how ? ` (${how.toLowerCase()})` : ""}`;
        });
      return parts.length ? parts.join("; ") : null;
    }
    case "appliances": {
      const parts = catalog.applianceKinds
        .filter((a) => value[a.value])
        .map((a) => `${a.label}: ${catalog.applianceTerms.find((t) => t.value === value[a.value])?.label.toLowerCase()}`);
      return parts.length ? parts.join("; ") : null;
    }
    default:
      return String(value);
  }
}

// A card listing the questions for `target`, grouped by section, with an Edit
// mode. `onSave(patch)` receives only the answers that changed (null = cleared).
// fromSpecs: answers Property Specs supply when the landlord hasn't answered
// (carpet flooring answers "Does the rental have carpet?"), shown but not saved.
// places: show only the questions that live in these page sections (factCatalog.js `place`).
// How many questions a FactQuestionsCard shows that still need an answer (the
// backend's isUnanswered test): its "N left" tag and the page's menu dots.
export function factQuestionsLeft(catalog, target, states, answers, places = null, ownerKind = null) {
  if (!catalog) return 0;
  return catalog.questions[target].filter((q) => {
    if (places && !places.includes(q.place)) return false;
    if (!isVisible(q, states, answers || {}, ownerKind)) return false;
    if (q.counts === false || q.type === "checkbox" || q.type === "appliances" || q.derivedOnly) return false;
    const v = answers?.[q.id];
    if (q.type === "pickAny" || q.type === "list") return !Array.isArray(v) || v.length === 0;
    if (q.type === "utilities") return catalog.utilityKinds.some((u) => !v?.[u.value]?.whoPays);
    return v === undefined || v === null || v === "";
  }).length;
}

// `inline`: the questions at the top of another card, with no box or
// heading of their own (Property Specs, Taylor, 2026-11-28: "just absorb it
// into the rest of the section"). `flat`: no section headings.
// The card's own title carries the "N left" tag.
function InlineFrame({ id, action, children }) {
  return (
    <div id={id} className="space-y-3 border-b border-stone-200 pb-4">
      {children}
      {action && <div>{action}</div>}
    </div>
  );
}

export default function FactQuestionsCard({ id, title, target, states, answers, onSave, disabled, intro, fromSpecs = {}, places = null, ownerKind = null, inline = false, flat = inline }) {
  const catalog = useFactCatalog();
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState(answers || {});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!editing) setDraft(answers || {});
  }, [answers, editing]);

  if (!catalog) return null;

  const source = editing ? draft : answers || {};
  const inPlace = (q) => !places || places.includes(q.place);
  // An answer Property Specs supply opens its follow-ups too (a sprinkler
  // system item asks when it was last inspected).
  const questions = catalog.questions[target].filter((q) => inPlace(q) && isVisible(q, states, { ...fromSpecs, ...source }, ownerKind));
  const sections = [...new Set(questions.map((q) => q.section))];

  function valueOf(q) {
    const v = source[q.id];
    if (q.type === "checkbox" && (v === undefined || v === null)) return q.default ?? false;
    return v;
  }

  // One answered row for the read-only view, or null (an unticked checkbox and
  // an ordinary No aren't shown).
  function rowFor(q) {
    const v = source[q.id] ?? fromSpecs[q.id];
    if (q.type === "checkbox" && !v) return null;
    if (q.showOnlyWhenYes && v !== true) return null;
    const own = displayValue(q, valueOf(q), catalog);
    const shown = own ?? (fromSpecs[q.id] !== undefined ? `${displayValue(q, fromSpecs[q.id], catalog)} (from Property Specs)` : null);
    return shown === null ? null : { q, shown };
  }

  // Not answered at all (an ordinary No is an answer, though it isn't shown).
  function unanswered(q) {
    const v = source[q.id] ?? fromSpecs[q.id];
    return v === undefined || v === null || v === "" || (Array.isArray(v) && v.length === 0);
  }

  async function handleSave(e) {
    e.preventDefault();
    const patch = {};
    for (const q of catalog.questions[target].filter(inPlace)) {
      const before = answers?.[q.id] ?? null;
      let after = draft[q.id] ?? null;
      if (after === null && q.type === "checkbox" && before === null) continue;
      if (q.type === "appliances" && after && Object.keys(after).length === 0) after = null;
      if (q.type === "list" && Array.isArray(after)) after = after.map((v) => v.trim()).filter(Boolean).length ? after.map((v) => v.trim()).filter(Boolean) : null;
      if (JSON.stringify(before) !== JSON.stringify(after)) patch[q.id] = after;
    }
    setSaving(true);
    setError(null);
    try {
      if (Object.keys(patch).length) await onSave(patch);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  // An answer Property Specs supply counts as answered, as the card shows it.
  const left = factQuestionsLeft(catalog, target, states, { ...fromSpecs, ...(answers || {}) }, places, ownerKind);
  if (questions.length === 0) return null;
  const Frame = inline ? InlineFrame : CardFrame;
  const heading = (section) => !flat && !(sections.length === 1 && section === title);

  return (
    <Frame
      id={id}
      title={title}
      left={left}
      note={intro}
      action={
        !editing &&
        !disabled && (
          <button type="button" onClick={() => setEditing(true)} className={editButton}>
            {/* The same count as the "N left" tag (2026-11-28). */}
            {questions.some(rowFor) ? (inline ? "Edit answers" : "Edit") : inline && left > 0 ? `Answer ${left === 1 ? "the question" : `the ${left} questions`}` : "Answer"}
          </button>
        )
      }
    >
      {error && <p className="text-sm text-red-600">{error}</p>}

      {editing ? (
        <form onSubmit={handleSave} className="space-y-6">
          {sections.map((section) => (
            <div key={section}>
              {heading(section) && (
                <h3 className="mb-3 text-sm font-semibold text-stone-800">{section}</h3>
              )}
              <div className="space-y-4">
                {questions
                  .filter((q) => q.section === section)
                  .map((q) =>
                    q.type === "checkbox" ? (
                      <label key={q.id} className="flex items-center gap-2 text-sm">
                        <input
                          type="checkbox"
                          checked={!!valueOf(q)}
                          onChange={(e) => setDraft({ ...draft, [q.id]: e.target.checked })}
                          className="h-4 w-4 rounded border-stone-300"
                        />
                        <span className="font-medium text-stone-700">{q.label}</span>
                      </label>
                    ) : (
                      <div key={q.id}>
                        <p className="mb-1 text-sm font-medium text-stone-700">
                          {q.label}
                        </p>
                        {helpFor(q, states) && <p className="mb-2 text-xs text-stone-500">{helpFor(q, states)}</p>}
                        <Question question={q} value={draft[q.id]} catalog={catalog} onChange={(v) => setDraft({ ...draft, [q.id]: v })} />
                      </div>
                    ),
                  )}
              </div>
            </div>
          ))}
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={saving}
              className={primaryButton}
            >
              {saving ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => {
                setDraft(answers || {});
                setEditing(false);
              }}
              className={secondaryButton}
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <dl className="space-y-4">
          {!inline && !questions.some(rowFor) && <p className="text-stone-500">Nothing answered yet.</p>}
          {/* Inline, the questions still to answer show as themselves. */}
          {inline && questions.some(unanswered) && (
            <ul className="space-y-1 text-stone-700">
              {questions.filter(unanswered).map((q) => (
                <li key={q.id}>{q.label}</li>
              ))}
            </ul>
          )}
          {sections.map((section) => {
            // Answered rows only; an unticked checkbox and an ordinary No aren't shown.
            const rows = questions
              .filter((q) => q.section === section)
              .map(rowFor)
              .filter(Boolean);
            if (rows.length === 0) return null;
            return (
              <div key={section}>
                {heading(section) && (
                  <h3 className="mb-2 text-sm font-semibold text-stone-800">{section}</h3>
                )}
                <div className="space-y-1">
                  {rows.map(({ q, shown }) => (
                    <div key={q.id} className="grid grid-cols-1 gap-1 sm:grid-cols-[1fr_1fr] sm:gap-4">
                      <dt className="text-stone-500">{q.short || q.label}</dt>
                      <dd className="text-stone-800">{shown}</dd>
                    </div>
                  ))}
                </div>
              </div>
            );
          })}
        </dl>
      )}
    </Frame>
  );
}
