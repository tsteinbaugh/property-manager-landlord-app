import { useState } from "react";
import { useApi } from "../hooks/useApi";
import { Question, displayValue, helpFor, isVisible, warningFor } from "./FactQuestions";
import { viewLabel } from "./FactFields";
import YesNo from "./YesNo";
import { formatDay } from "../lib/dates";
import { CardFrame, editButton } from "./PageSections";

export { CardFrame, editButton };

// One headed card on the lease page (layout redo, Taylor, 2026-11-28): some of
// the lease's own fields (`core`, saved with PUT /api/leases/:id) and some
// Lease questions (`ids`, saved with PUT /api/leases/:id/facts), each card with
// its own Edit. A worked-out answer (lease.derivedFacts) is shown, never asked.
// Which card holds what is in leaseLayout.js.

const inputClass = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";

export function money(n) {
  if (n === null || n === undefined || n === "") return null;
  return `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// 1 -> "1st", 22 -> "22nd".
export function ordinal(n) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

export const STATUS_LABELS = { ACTIVE: "Active", EXPIRED: "Expired", MONTH_TO_MONTH: "Month-to-month", TERMINATED: "Terminated" };
export const LEASE_TYPE_LABELS = { FIXED: "Fixed term", MONTH_TO_MONTH: "Month-to-month" };

// The lease's own fields. `view` returns the line shown, or null; a field
// whose `showIf` is false is neither asked nor saved as anything but empty.
export const CORE = {
  startDate: { label: "Start date", type: "date", required: true, view: (l) => formatDay(l.startDate) },
  endDate: { label: "End date", type: "date", view: (l) => (l.endDate ? formatDay(l.endDate) : "Open-ended") },
  leaseType: { label: "Lease type", type: "select", options: LEASE_TYPE_LABELS, view: (l) => LEASE_TYPE_LABELS[l.leaseType] },
  status: { label: "Status", type: "select", options: STATUS_LABELS, required: true, noBlank: true, view: (l) => STATUS_LABELS[l.status] },
  monthlyRent: {
    label: "Monthly rent",
    type: "money",
    required: true,
    // NRS 118A.200(6): Nevada's lease states the rent as one figure with every
    // required monthly charge in it (2026-11-30).
    helpByState: { NV: "The base rent. Nevada requires the lease to state the rent as one figure that includes every required monthly charge (pet rent, parking, storage, required monthly fees, a utility charged back at a flat amount), so the lease adds them to this amount." },
    view: (l) => (l.derivedFacts?.nevadaMonthlyRent ? `${money(l.monthlyRent)} base rent; the lease states ${money(l.derivedFacts.nevadaMonthlyRent.value)} with the required monthly charges` : money(l.monthlyRent)),
  },
  rentDueDay: {
    label: "Day of the month rent is due",
    viewLabel: "Due",
    type: "int",
    min: 1,
    max: 28,
    help: "1 to 28. Blank means the 1st.",
    view: (l) => `the ${ordinal(l.rentDueDay || 1)} of each month`,
  },
  renewalRentIncreaseCap: { label: "Renewal rent increase cap", type: "text", view: (l) => l.renewalRentIncreaseCap },
  securityDepositTaken: {
    label: "Do you take a security deposit?",
    viewLabel: "Security deposit",
    type: "yesno",
    clears: ["securityDepositAmount"],
    view: (l) => (l.securityDepositTaken === false ? "None" : l.securityDepositTaken === true ? money(l.securityDepositAmount) ?? "Yes (amount not entered)" : null),
  },
  securityDepositAmount: { label: "Security deposit amount", type: "money", showIf: (f) => f.securityDepositTaken === true, view: () => null },
  lateFeeCharged: {
    label: "Do you charge a late fee?",
    viewLabel: "Late fee",
    type: "yesno",
    clears: ["lateFeeAmount", "lateFeeGraceDays"],
    view: (l) => {
      if (l.lateFeeCharged === false) return "None";
      if (l.lateFeeCharged !== true) return null;
      const amount = money(l.lateFeeAmount) ?? "Yes (amount not entered)";
      return l.lateFeeGraceDays != null ? `${amount} after ${l.lateFeeGraceDays} day${Number(l.lateFeeGraceDays) === 1 ? "" : "s"}` : amount;
    },
  },
  lateFeeAmount: { label: "Late fee amount", type: "money", showIf: (f) => f.lateFeeCharged === true, view: () => null },
  lateFeeGraceDays: { label: "Grace days before it's charged", type: "int", min: 0, showIf: (f) => f.lateFeeCharged === true, view: () => null },
  // Whether pets are allowed is the property's Pets card (Taylor, 2026-11-29).
  petRentAmount: { label: "Pet rent per month", type: "money", help: "Leave blank if you don't charge pet rent.", view: (l) => money(l.petRentAmount) },
  tenantInsuranceMinimumCoverage: { label: "Renter's insurance minimum coverage", type: "money", view: (l) => money(l.tenantInsuranceMinimumCoverage) },
  notes: { label: "Notes", type: "longtext", help: "For you only; never printed in the lease.", view: (l) => l.notes, wide: true },
};

function coreForm(lease, keys) {
  const form = {};
  for (const k of keys) {
    const f = CORE[k];
    const v = lease[k];
    if (f.type === "date") form[k] = v ? v.slice(0, 10) : "";
    else if (f.type === "yesno") form[k] = v ?? null;
    else form[k] = v ?? "";
  }
  return form;
}

// The changed lease fields as PUT /api/leases/:id wants them.
function coreBody(lease, keys, form) {
  const body = {};
  for (const k of keys) {
    const f = CORE[k];
    let v = form[k];
    if (f.showIf && !f.showIf(form)) v = null;
    if (v === "") {
      if (f.required) continue;
      v = null;
    }
    if (v !== null && ["money", "int"].includes(f.type)) v = Number(v);
    const was = f.type === "date" ? (lease[k] ? lease[k].slice(0, 10) : null) : lease[k] ?? null;
    const same = ["money", "int"].includes(f.type) ? (was === null ? v === null : v !== null && Number(was) === v) : was === v;
    if (!same) body[k] = v;
  }
  return body;
}

// The card's questions shown for this lease's state and answers, in the card's order.
export function cardQuestions(catalog, lease, card, answers) {
  if (!catalog) return [];
  const states = lease.property?.state ? [lease.property.state] : [];
  const skip = card.exclude ? card.exclude(lease) : [];
  const byId = new Map(catalog.questions.lease.map((q) => [q.id, q]));
  // A question that only fills an optional clause shows while that clause is on the lease.
  const used = new Set(lease.clauseVariables || []);
  const onLease = (q) => !q.withClause || (q.vars || []).some((v) => used.has(v));
  return (card.ids || []).map((id) => byId.get(id)).filter((q) => q && !skip.includes(q.id) && onLease(q) && isVisible(q, states, answers || {}));
}

// Blanks in this lease's clauses that this card answers: its questions, and
// (by label) its own lease fields.
export function cardLeft(lease, card) {
  const ids = new Set(card.ids || []);
  const core = new Set(card.core || []);
  const labels = new Set(card.blanks || []);
  return (lease.clauseBlanks || []).filter((b) => blankOn(b, ids, core, labels)).length;
}

// A blank is a Lease question (target "lease"), one of the lease's own fields
// (target "leaseField", answered inline in the builder too), or another field
// known only by its label.
export function blankOn(b, ids, core, labels) {
  if (b.target === "lease") return ids.has(b.question?.id);
  if (b.target === "leaseField") return core.has(b.question?.id);
  return !b.question && labels.has(b.label);
}

export function cardShows(catalog, lease, card) {
  return (card.core || []).length > 0 || cardQuestions(catalog, lease, card, lease.facts).length > 0;
}


function CoreInput({ k, form, setForm, state }) {
  const f = CORE[k];
  const help = f.helpByState?.[state] ?? f.help;
  const v = form[k];
  const set = (val) => {
    const next = { ...form, [k]: val };
    if (f.type === "yesno" && val !== true) for (const c of f.clears || []) next[c] = "";
    setForm(next);
  };
  let input;
  if (f.type === "yesno") input = <YesNo value={v} onChange={set} name={k} />;
  else if (f.type === "select")
    input = (
      <select value={v ?? ""} onChange={(e) => set(e.target.value)} className={inputClass}>
        {!f.noBlank && <option value="">Select…</option>}
        {Object.entries(f.options).map(([value, label]) => (
          <option key={value} value={value}>
            {label}
          </option>
        ))}
      </select>
    );
  else if (f.type === "longtext") input = <textarea rows={3} value={v ?? ""} onChange={(e) => set(e.target.value)} className={inputClass} />;
  else
    input = (
      <input
        type={f.type === "date" ? "date" : f.type === "text" ? "text" : "number"}
        min={f.type === "money" ? "0" : f.min}
        max={f.max}
        step={f.type === "money" ? "0.01" : f.type === "int" ? "1" : undefined}
        value={v ?? ""}
        onChange={(e) => set(e.target.value)}
        className={inputClass}
      />
    );
  return (
    <div className={`text-sm ${f.wide || f.type === "yesno" ? "sm:col-span-2" : ""}`}>
      <p className="mb-1 font-medium text-stone-700">{f.label}</p>
      {input}
      {help && <p className="mt-1 text-xs text-stone-500">{help}</p>}
    </div>
  );
}

function questionWide(q) {
  return q.wide || ["utilities", "appliances", "pickAny", "rentSchedule"].includes(q.type) || (q.label || "").length > 100;
}

export default function LeaseCard({ lease, catalog, card, onSaved, children }) {
  const api = useApi();
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  // A card with a list under it (occupants, pets) shows even with no questions.
  const hasFields = !!catalog && cardShows(catalog, lease, card);
  if (!catalog || (!hasFields && !children)) return null;
  const states = lease.property?.state ? [lease.property.state] : [];
  const core = card.core || [];
  const derived = lease.derivedFacts || {};
  const facts = lease.facts || {};

  function open() {
    setError(null);
    // A blank question with a suggested value starts from it; it's saved only
    // if the landlord keeps it and saves (Taylor, 2026-11-28).
    const start = { ...facts };
    for (const q of cardQuestions(catalog, lease, card, start)) {
      if (q.suggested !== undefined && (start[q.id] === undefined || start[q.id] === null || start[q.id] === "")) start[q.id] = q.suggested;
      // Or from one of the lease's own fields (the utilities deadline starts as the start date).
      else if (q.suggestedFrom && lease[q.suggestedFrom] && (start[q.id] === undefined || start[q.id] === null || start[q.id] === "")) start[q.id] = String(lease[q.suggestedFrom]).slice(0, 10);
    }
    setDraft({ core: coreForm(lease, core), facts: start });
  }

  async function save(e) {
    e.preventDefault();
    setError(null);
    const problem = card.validate?.(draft, lease);
    if (problem) return setError(problem);
    setSaving(true);
    try {
      const body = coreBody(lease, core, draft.core);
      if (Object.keys(body).length) await api.put(`/api/leases/${lease.id}`, body);
      const patch = {};
      for (const q of cardQuestions(catalog, lease, card, { ...draft.facts })) {
        if (derived[q.id]) continue;
        let now = draft.facts[q.id] ?? null;
        if (now === "") now = null;
        if (["number", "money"].includes(q.type) && now !== null) now = Number(now);
        if (JSON.stringify(facts[q.id] ?? null) !== JSON.stringify(now)) patch[q.id] = now;
      }
      // An answer whose question is now hidden (its Yes/No went to No) is cleared too.
      for (const id of card.ids || []) {
        if (patch[id] !== undefined || derived[id] || facts[id] == null) continue;
        if (!cardQuestions(catalog, lease, card, draft.facts).some((q) => q.id === id)) patch[id] = null;
      }
      if (Object.keys(patch).length) await api.put(`/api/leases/${lease.id}/facts`, { facts: patch });
      setDraft(null);
      await onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const left = cardLeft(lease, card);

  if (draft) {
    const coreShown = core.filter((k) => !CORE[k].showIf || CORE[k].showIf(draft.core));
    const questions = cardQuestions(catalog, lease, card, draft.facts).filter((q) => !derived[q.id] && !q.derivedOnly);
    const setFact = (id, v) => setDraft({ ...draft, facts: { ...draft.facts, [id]: v } });
    return (
      <CardFrame id={card.anchor} title={card.title} left={left} alwaysEditable={card.alwaysEditable}>
        <form onSubmit={save} className="space-y-4">
          {error && <p className="text-red-700">{error}</p>}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {coreShown.map((k) => (
              <CoreInput key={k} k={k} form={draft.core} setForm={(c) => setDraft({ ...draft, core: c })} state={lease.property?.state} />
            ))}
            {questions.map((q) => (
              <div key={q.id} className={`text-sm ${questionWide(q) ? "sm:col-span-2" : ""}`}>
                <p className="mb-1 font-medium text-stone-700">{q.label}</p>
                {helpFor(q, states) && <p className="mb-2 text-xs text-stone-500">{helpFor(q, states)}</p>}
                <Question question={q} value={draft.facts[q.id]} catalog={catalog} onChange={(v) => setFact(q.id, v)} />
                {warningFor(q, states, draft.facts[q.id]) && (
                  <p className="mt-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">{warningFor(q, states, draft.facts[q.id])}</p>
                )}
              </div>
            ))}
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
              {saving ? "Saving..." : "Save"}
            </button>
            <button type="button" onClick={() => setDraft(null)} className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50">
              Cancel
            </button>
          </div>
        </form>
      </CardFrame>
    );
  }

  const rows = [];
  for (const k of core) {
    const shown = CORE[k].view(lease);
    if (shown === null || shown === undefined || shown === "") continue;
    // The state's deposit limit (depositCaps.js): a limit an exception may lift only warns.
    // Colorado's pet rent limit (addenda.js), on the pet rent.
    const warning = k === "securityDepositTaken" ? lease.depositCap?.refuse || lease.depositCap?.warn || null : k === "petRentAmount" ? lease.petRentLimit || null : null;
    // Last month's rent up front, where it counts as part of the deposit (First and last month, 2026-12-17).
    const lm = k === "securityDepositTaken" && lease.lastMonth?.countsAsDeposit && facts.lastMonthRent === true && lease.lastMonth.amount != null ? lease.lastMonth.amount : null;
    const counted = lm == null ? undefined : `plus $${lm.toLocaleString("en-US", { minimumFractionDigits: 2 })} of last month's rent, which counts as part of the deposit`;
    rows.push({ key: k, label: CORE[k].viewLabel || CORE[k].label, shown, wide: CORE[k].wide, warning, note: counted });
  }
  for (const q of cardQuestions(catalog, lease, card, facts)) {
    if (derived[q.id]) {
      rows.push({ key: q.id, label: viewLabel(q), shown: `${displayValue(q, derived[q.id].value, catalog) ?? derived[q.id].value}`, note: derived[q.id].note || "worked out" });
      continue;
    }
    const v = facts[q.id];
    if (q.type === "checkbox" && !(v ?? q.default)) continue;
    const shown = displayValue(q, q.type === "checkbox" && v == null ? q.default ?? false : v, catalog);
    if (shown === null || (q.showOnlyWhenYes && v !== true)) continue;
    rows.push({ key: q.id, label: viewLabel(q), shown, warning: warningFor(q, states, v), wide: questionWide(q) });
  }

  return (
    <CardFrame
      id={card.anchor}
      title={card.title}
      left={left}
      alwaysEditable={card.alwaysEditable}
      action={
        !lease.deleted && hasFields && (
          <button type="button" onClick={open} className={editButton}>
            {rows.length ? "Edit" : "Answer"}
          </button>
        )
      }
    >
      {card.note && <p className="text-stone-600">{card.note}</p>}
      {(card.notes?.(lease) || []).map((n) => (
        <p key={n.text || n} className={n.warn ? "rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-sm text-amber-900" : n.passed ? "text-red-800" : "text-stone-600"}>
          {n.text || n}
        </p>
      ))}
      {(card.problems?.(lease) || []).map((p) => (
        <p key={p} className="mb-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-800">
          {p}
        </p>
      ))}
      {rows.length > 0 ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
          {rows.map((r) => (
            <p key={r.key} className={`text-stone-600 ${r.wide || String(r.label).length + String(r.shown).length > 60 ? "sm:col-span-2" : ""}`}>
              <span className="font-medium text-stone-700">{r.label}:</span> <span className={r.key === "notes" ? "whitespace-pre-line" : ""}>{r.shown}</span>
              {r.note && <span className="ml-1 text-xs text-stone-500">({r.note})</span>}
              {r.warning && <span className="mt-1 block rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-xs text-amber-900">{r.warning}</span>}
            </p>
          ))}
        </div>
      ) : (
        hasFields && <p className="text-stone-500">Nothing entered yet.</p>
      )}
      {children}
    </CardFrame>
  );
}
