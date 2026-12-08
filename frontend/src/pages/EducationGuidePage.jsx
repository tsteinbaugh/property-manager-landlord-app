import { useSearchParams } from "react-router-dom";
import { useEffect, useMemo, useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame, PageHeader } from "../components/PageSections";
import { EducationText } from "../components/AboutClause";
import { JURISDICTION_NAMES, sortJurisdictions } from "../lib/jurisdictions";

// The Knowledge base (Taylor, 2026-11-30; "Things to know" before, linked from
// the Clause Library): all of a state's landlord education, the rows under
// clauses' "About this clause" too. In the sidebar. Only the states the
// landlord's properties are in; every jurisdiction in development (as the
// Clause Library).
const SHOW_ALL_STATES = import.meta.env.DEV;

export default function EducationGuidePage() {
  const api = useApi();
  // A link can open one entry: /knowledge?state=CO&open=<id> (phase 4, 2026-12-07).
  const [params] = useSearchParams();
  const linkedState = params.get("state");
  const linkedId = params.get("open");
  const [propertyStates, setPropertyStates] = useState([]);
  const [state, setState] = useState(null);
  const [rows, setRows] = useState(null);
  const [query, setQuery] = useState("");
  const [open, setOpen] = useState(new Set());
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get("/api/properties")
      .then((props) => {
        const states = sortJurisdictions(new Set(props.map((p) => p.state).filter(Boolean)));
        setPropertyStates(states);
        const fromLink = linkedState && (states.includes(linkedState) || SHOW_ALL_STATES) ? linkedState : null;
        setState((s) => s ?? fromLink ?? states[0] ?? (SHOW_ALL_STATES ? "CO" : null));
      })
      .catch((err) => setError(err.message));
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (!state) return;
    setRows(null);
    setOpen(new Set());
    api
      .get(`/api/clause-templates/guide/${state}`)
      .then((r) => {
        setRows(r);
        setError(null);
        if (linkedId && r.some((x) => x.id === linkedId)) {
          setOpen(new Set([linkedId]));
          setTimeout(() => document.getElementById(`kb-${linkedId}`)?.scrollIntoView({ block: "start" }), 50);
        }
      })
      .catch((err) => setError(err.message));
  }, [state]); // eslint-disable-line react-hooks/exhaustive-deps

  const groups = useMemo(() => {
    if (!rows) return [];
    const q = query.trim().toLowerCase();
    const shown = q ? rows.filter((r) => `${r.title} ${r.bodyText}`.toLowerCase().includes(q)) : rows;
    const by = new Map();
    for (const r of shown) {
      if (!by.has(r.group)) by.set(r.group, []);
      by.get(r.group).push(r);
    }
    return [...by.entries()];
  }, [rows, query]);

  const choices = SHOW_ALL_STATES ? sortJurisdictions(new Set([...propertyStates, ...Object.keys(JURISDICTION_NAMES)])) : propertyStates;
  const toggle = (id) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });

  return (
    <div className="space-y-6">
      <PageHeader
        title="Knowledge base"
        actions={
          <label className="flex items-center gap-2 text-sm">
            <span className="font-medium text-stone-700">State</span>
            <select
              value={state ?? ""}
              onChange={(e) => setState(e.target.value)}
              className="w-44 rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none sm:w-auto"
            >
              {choices.map((s) => (
                <option key={s} value={s}>
                  {JURISDICTION_NAMES[s] || s}
                  {!propertyStates.includes(s) ? " (development only)" : ""}
                </option>
              ))}
            </select>
          </label>
        }
      >
        <p className="text-sm text-stone-600">
          What the law in this state asks of landlords, by section. What goes with a clause also shows under that clause, in "About this clause".
        </p>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search"
          aria-label="Search"
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none sm:w-80"
        />
      </PageHeader>

      {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
      {!state && !error && <p className="text-sm text-stone-600">Add a property to see what applies in its state.</p>}
      {state && !rows && !error && <p className="text-sm text-stone-600">Loading...</p>}
      {rows && groups.length === 0 && <p className="text-sm text-stone-600">Nothing matches.</p>}

      {groups.map(([group, items]) => (
        <CardFrame key={group} title={group} alwaysEditable>
          <ul className="divide-y divide-stone-100">
            {items.map((r) => (
              <li key={r.id} id={`kb-${r.id}`} className="scroll-mt-24 py-2">
                <button type="button" onClick={() => toggle(r.id)} aria-expanded={open.has(r.id)} className="text-left font-medium text-stone-800 hover:text-emerald-700">
                  {open.has(r.id) ? "▾" : "▸"} {r.title}
                </button>
                {open.has(r.id) && (
                  <div className="mt-1 text-stone-700">
                    <EducationText text={r.bodyText} />
                  </div>
                )}
              </li>
            ))}
          </ul>
        </CardFrame>
      ))}
    </div>
  );
}
