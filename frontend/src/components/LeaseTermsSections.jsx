import { useState } from "react";
import { useApi } from "../hooks/useApi";
import { useFactCatalog, helpFor } from "./FactQuestions";
import YesNo from "./YesNo";

// The lease page's First and last month and Notices sections (Taylor, 2026-11-22).
// Both save to the lease's Lease questions answers (PUT /api/leases/:id/facts).

const inputClass =
  "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";

function money(n) {
  return `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Rent is due on the lease's rent due day (blank = the 1st), so a lease that
// starts on another day has a partial first period: from the start date to the
// day before the next due day, prorated over the days in the rent period it
// falls in. Same math as backend/src/lib/firstMonth.js.
export function firstMonthFacts(lease) {
  if (!lease.startDate) return null;
  const [y, m, d] = lease.startDate.slice(0, 10).split("-").map(Number);
  const dueDay = lease.rentDueDay || 1;
  const fmt = (dt) => dt.toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
  const monthName = new Date(Date.UTC(y, m - 1, 1)).toLocaleString("en-US", { month: "long", timeZone: "UTC" });
  const start = Date.UTC(y, m - 1, d);
  const next = d < dueDay ? new Date(Date.UTC(y, m - 1, dueDay)) : new Date(Date.UTC(y, m, dueDay));
  const prev = new Date(Date.UTC(next.getUTCFullYear(), next.getUTCMonth() - 1, dueDay));
  const DAY = 86400000;
  const startsOnDueDay = d === dueDay;
  const days = Math.round((next - start) / DAY);
  const periodDays = Math.round((next - prev) / DAY);
  const prorated = Math.round(((Number(lease.monthlyRent) * days) / periodDays) * 100) / 100;
  return {
    startsOnDueDay,
    dueDay,
    days,
    periodDays,
    monthName,
    nextDue: fmt(next),
    lastDay: fmt(new Date(next - DAY)),
    prorated,
    startDay: d,
  };
}

const CHOICES = [
  { value: "FULL", label: "Full month's rent" },
  { value: "PRORATED", label: "Prorated: rent only for the days before the first full month" },
  { value: "WAIVED", label: "Free: no rent for the days before the first full month" },
];

const RENT_DUE = [
  { value: "SIGNING", label: "At signing" },
  { value: "MOVE_IN", label: "On or before the start date" },
];

// First and last month on one card (Taylor, 2026-12-17). Last month's rent up
// front is asked only where it may be collected (backend/src/lib/lastMonthRent.js).
export function FirstMonthSection({ lease, onSaved }) {
  const api = useApi();
  const facts = lease.facts || {};
  const info = firstMonthFacts(lease);
  const last = lease.lastMonth?.offered ? lease.lastMonth : null;
  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  if (!info && !last) return null;
  const midPeriod = Boolean(info && !info.startsOnDueDay);
  const set = (k, v) => setDraft((d) => ({ ...d, [k]: v }));
  const ordinal = (n) => n + (["th", "st", "nd", "rd"][n % 100 > 10 && n % 100 < 14 ? 0 : n % 10] || "th");
  const day = (d) => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", timeZone: "UTC" });
  const hasRent = lease.monthlyRent != null && lease.monthlyRent !== "";
  const num = (v) => (v === "" || v == null ? null : Number(v));

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      await api.put(`/api/leases/${lease.id}/facts`, {
        facts: {
          ...(info && {
            firstMonthRent: midPeriod ? draft.choice || null : null,
            firstMonthAmount: midPeriod && draft.choice === "PRORATED" ? num(draft.amount) : null,
            firstRentDue: draft.due || null,
          }),
          ...(last && {
            lastMonthRent: draft.last,
            lastMonthAmount: draft.last === true ? num(draft.lastAmount) : null,
            lastMonthDue: draft.last === true ? draft.lastDue || null : null,
          }),
        },
      });
      setDraft(null);
      await onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const current = CHOICES.find((c) => c.value === facts.firstMonthRent);
  const suggested = CHOICES.find((c) => c.value === "PRORATED");
  const dueLabel = (v) => RENT_DUE.find((c) => c.value === v)?.label.toLowerCase();

  // What a final partial month leaves over, at the amount typed or saved.
  function leftOver(amount) {
    const p = last?.partial;
    if (!p || amount == null || !(amount > p.rent)) return null;
    return `The lease ends partway through a rent period. Rent for ${day(p.from)} to ${day(p.to)} is ${money(p.rent)}, so ${money(amount - p.rent)} of this will be left over for the tenant. It shows on the Settlement card at move-out.`;
  }
  const DueChoice = ({ value, onPick }) =>
    RENT_DUE.map((c) => (
      <label key={c.value} className="flex items-start gap-2">
        <input type="radio" checked={value === c.value} onChange={() => onPick(c.value)} className="mt-0.5 h-4 w-4 border-stone-300" />
        <span className="text-stone-700">{c.label}</span>
      </label>
    ));
  const heading = (t) => last && info && <h4 className="font-semibold text-stone-800">{t}</h4>;
  const typedLast = draft ? num(draft.lastAmount) ?? (hasRent ? Number(lease.monthlyRent) : null) : null;

  return (
    <div id="first-month" className="scroll-mt-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm text-sm">
      <h3 className="mb-2 text-base font-semibold text-stone-900">{last ? "First and last month" : "First month"}</h3>
      {error && <p className="mb-2 text-red-700">{error}</p>}
      {info && (
        <p className="text-stone-600">
          {info.startsOnDueDay
            ? `The lease starts on ${info.monthName} ${ordinal(info.startDay)}, the day rent is due, so the first month is a full month.`
            : `The lease starts on ${info.monthName} ${ordinal(info.startDay)} and rent is due on the ${ordinal(info.dueDay)}, so the first period runs ${info.days} days, through ${info.lastDay}. The first full month starts ${info.nextDue}.`}
        </p>
      )}
      {draft ? (
        <form onSubmit={save} className="mt-3 space-y-3">
          {info && (
            <>
              {heading("First month")}
              {midPeriod && <p className="font-medium text-stone-700">How is the first month's rent handled?</p>}
              {midPeriod &&
                CHOICES.map((c) => (
                  <label key={c.value} className="flex items-start gap-2">
                    <input type="radio" checked={draft.choice === c.value} onChange={() => set("choice", c.value)} className="mt-0.5 h-4 w-4 border-stone-300" />
                    <span className="text-stone-700">
                      {c.label}
                      {c === suggested && <span className="ml-2 text-xs text-emerald-700">Suggested</span>}
                    </span>
                  </label>
                ))}
              {midPeriod && draft.choice === "PRORATED" && (
                <label className="block max-w-xs">
                  <span className="mb-1 block font-medium text-stone-700">First month's rent</span>
                  <input type="number" min="0" step="0.01" placeholder={hasRent ? String(info.prorated) : ""} value={draft.amount} onChange={(e) => set("amount", e.target.value)} className={inputClass} />
                  {hasRent && (
                    <span className="mt-1 block text-xs text-stone-500">
                      Worked out as {money(lease.monthlyRent)} × {info.days}/{info.periodDays} days = {money(info.prorated)}. Leave it blank to use that, or enter your own.
                    </span>
                  )}
                </label>
              )}
              <p className="pt-2 font-medium text-stone-700">When is the first month's rent due?</p>
              <DueChoice value={draft.due} onPick={(v) => set("due", v)} />
            </>
          )}
          {last && (
            <div className={`space-y-3 ${info ? "border-t border-stone-100 pt-3" : ""}`}>
              {heading("Last month")}
              <p className="font-medium text-stone-700">Will you collect last month's rent up front?</p>
              <YesNo name="last-month-rent" value={draft.last} onChange={(v) => set("last", v)} />
              {last.note && <p className="text-xs text-stone-500">{last.note}</p>}
              {last.carried != null && (
                <p className="text-xs text-stone-600">
                  You hold {money(last.carried)} of last month's rent under the earlier lease. {draft.last === false ? "With a No, it stays with that lease: it pays that lease's final month, or goes back to the tenant." : "It carries over when this lease is signed, so the tenant pays only what's above it."}
                </p>
              )}
              {draft.last === true && (
                <>
                  <label className="block max-w-xs">
                    <span className="mb-1 block font-medium text-stone-700">Last month's rent</span>
                    <input type="number" min="0.01" step="0.01" placeholder={hasRent ? String(Number(lease.monthlyRent)) : ""} value={draft.lastAmount} onChange={(e) => set("lastAmount", e.target.value)} className={inputClass} />
                    {hasRent && <span className="mt-1 block text-xs text-stone-500">Leave it blank to use the monthly rent, {money(lease.monthlyRent)}. If the rent goes up later, the tenant pays the difference in the final month.</span>}
                  </label>
                  {leftOver(typedLast) && <p className="rounded border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">{leftOver(typedLast)}</p>}
                  {(last.carried == null || typedLast == null || typedLast > last.carried) && (
                    <>
                      <p className="pt-2 font-medium text-stone-700">When is last month's rent due?</p>
                      <DueChoice value={draft.lastDue} onPick={(v) => set("lastDue", v)} />
                    </>
                  )}
                </>
              )}
            </div>
          )}
          <div className="flex gap-2">
            <button type="submit" disabled={saving} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
              {saving ? "Saving..." : "Save"}
            </button>
            <button type="button" onClick={() => setDraft(null)} className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="mt-3 flex items-start justify-between gap-4">
          <div className="space-y-3">
            {info && (
              <div>
                {heading("First month")}
                {!midPeriod ? null : current ? (
                  <p className="text-stone-800">
                    {current.label}
                    {current.value === "PRORATED" && (hasRent || facts.firstMonthAmount != null) && `: ${money(facts.firstMonthAmount ?? info.prorated)}`}
                  </p>
                ) : (
                  <p className="text-stone-500">
                    Suggested: Prorated{hasRent && ` (${money(info.prorated)})`}.
                  </p>
                )}
                {facts.firstRentDue ? <p className="mt-1 text-stone-800">Due {dueLabel(facts.firstRentDue)}</p> : <p className="mt-1 text-amber-700">When it's due: not answered yet</p>}
              </div>
            )}
            {last && (
              <div>
                {heading("Last month")}
                {facts.lastMonthRent === true ? (
                  <>
                    <p className="text-stone-800">Collected up front{last.amount != null && `: ${money(last.amount)}`}</p>
                    {last.carried != null && <p className="mt-1 text-stone-600">{money(last.carried)} carries over from the earlier lease.</p>}
                    {last.carried != null && last.amount != null && last.amount <= last.carried ? null : facts.lastMonthDue ? (
                      <p className="mt-1 text-stone-800">Due {dueLabel(facts.lastMonthDue)}</p>
                    ) : (
                      <p className="mt-1 text-amber-700">When it's due: not answered yet</p>
                    )}
                    {leftOver(last.amount) && <p className="mt-1 text-xs text-stone-600">{leftOver(last.amount)}</p>}
                  </>
                ) : facts.lastMonthRent === false ? (
                  <p className="text-stone-800">Not collected up front</p>
                ) : (
                  <p className="text-amber-700">Collecting last month's rent up front: not answered yet</p>
                )}
              </div>
            )}
          </div>
          <button
            type="button"
            onClick={() =>
              setDraft({
                choice: midPeriod ? facts.firstMonthRent ?? "PRORATED" : "",
                amount: facts.firstMonthAmount ?? "",
                due: facts.firstRentDue ?? "",
                last: facts.lastMonthRent ?? null,
                lastAmount: facts.lastMonthAmount ?? "",
                lastDue: facts.lastMonthDue ?? "",
              })
            }
            className="shrink-0 rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
          >
            {facts.firstRentDue || current || facts.lastMonthRent != null ? "Edit" : "Answer"}
          </button>
        </div>
      )}
    </div>
  );
}

export function NoticesSection({ lease, onSaved }) {
  const api = useApi();
  const entity = lease.property?.entity;
  const own = lease.facts?.noticeAddress || "";
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(own);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  async function save(address) {
    setSaving(true);
    setError(null);
    try {
      await api.put(`/api/leases/${lease.id}/facts`, { facts: { noticeAddress: address || null } });
      setEditing(false);
      await onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div id="notices" className="scroll-mt-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm text-sm">
      <h3 className="mb-2 text-base font-semibold text-stone-900">Where notices go</h3>
        <p className="text-stone-600">Where the tenant sends notices to you under this lease. The lease clauses fill it in.</p>
        {error && <p className="mt-2 text-red-700">{error}</p>}
        {editing ? (
          <form
            onSubmit={(e) => {
              e.preventDefault();
              save(value.trim());
            }}
            className="mt-3 space-y-3"
          >
            <textarea rows={3} value={value} onChange={(e) => setValue(e.target.value)} className={inputClass} placeholder="Street, city, state and ZIP" />
            <div className="flex gap-2">
              <button type="submit" disabled={saving || !value.trim()} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                {saving ? "Saving..." : "Save"}
              </button>
              <button type="button" onClick={() => setEditing(false)} className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50">
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-3 flex items-start justify-between gap-4">
            <div>
              {own ? (
                <>
                  <p className="whitespace-pre-wrap wrap-anywhere text-stone-800">{own}</p>
                  <p className="mt-1 text-xs text-stone-500">A different address for this lease.</p>
                </>
              ) : entity?.mailingAddress ? (
                <>
                  <p className="whitespace-pre-wrap wrap-anywhere text-stone-800">{entity.mailingAddress}</p>
                  <p className="mt-1 text-xs text-stone-500">{entity.legalName}'s mailing address (the default).</p>
                </>
              ) : (
                <p className="text-amber-700">
                  {entity?.legalName || "The owner"} has no mailing address yet. Add one on the owner's page, or enter an
                  address for this lease.
                </p>
              )}
            </div>
            <div className="flex shrink-0 flex-col items-end gap-1">
              <button
                type="button"
                onClick={() => {
                  setValue(own);
                  setEditing(true);
                }}
                className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
              >
                {own ? "Edit" : entity?.mailingAddress ? "Use a different address" : "Enter an address"}
              </button>
              {own && (
                <button type="button" disabled={saving} onClick={() => save(null)} className="text-xs text-stone-500 hover:underline">
                  Use the owner's address instead
                </button>
              )}
            </div>
          </div>
        )}
    </div>
  );
}

// Who rent is paid to, where and how; it fills the rent payment {{variables}}.
// A blank field uses the default shown (the entity's name and phone, the
// lease's notice address), as Notices does (Taylor, 2026-11-23).
const RENT_PAYMENT_FIELDS = [
  { id: "rentPayeeName", label: "Rent is paid to", defaultOf: (l, e) => e?.legalName, placeholder: "Name" },
  { id: "rentPaymentAddress", label: "Where rent is paid", defaultOf: (l, e) => l.facts?.noticeAddress || e?.mailingAddress, placeholder: "Street, city, state and ZIP", rows: 2 },
  { id: "rentPayeePhone", label: "Phone for rent", defaultOf: (l, e) => e?.contactPhone, placeholder: "Phone" },
  { id: "rentPaymentForms", label: "Forms of payment accepted" },
  { id: "rentPaymentDaysHours", label: "Days and hours rent can be paid in person" },
  { id: "nonelectronicPayment", label: "Non-electronic way to pay rent" },
  { id: "paymentPortalUrl", label: "Payment portal web address", placeholder: "https://" },
];

export function RentPaymentSection({ lease, onSaved }) {
  const api = useApi();
  const catalog = useFactCatalog();
  // A field the catalog limits to some states shows only there.
  const fields = RENT_PAYMENT_FIELDS.filter((f) => {
    const states = catalog?.questions.lease.find((q) => q.id === f.id)?.states;
    return catalog && (!states || states.includes(lease.property?.state));
  });
  const entity = lease.property?.entity;
  const facts = lease.facts || {};
  const [editing, setEditing] = useState(false);
  const [values, setValues] = useState({});
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);

  function startEdit() {
    setValues(Object.fromEntries(fields.map((f) => [f.id, facts[f.id] || ""])));
    setEditing(true);
  }

  async function save(e) {
    e.preventDefault();
    setSaving(true);
    setError(null);
    try {
      const patch = Object.fromEntries(fields.map((f) => [f.id, values[f.id]?.trim() || null]));
      await api.put(`/api/leases/${lease.id}/facts`, { facts: patch });
      setEditing(false);
      await onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  const rows = fields.map((f) => {
    const own = facts[f.id];
    const fallback = f.defaultOf?.(lease, entity);
    return { ...f, value: own || fallback || null, isDefault: !own && !!fallback };
  });
  const anything = rows.some((r) => r.value);

  return (
    <div id="rent-payment" className="scroll-mt-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm text-sm">
      <h3 className="mb-2 text-base font-semibold text-stone-900">How rent is paid</h3>
        <p className="text-stone-600">Who the tenant pays, where and how. The lease clauses fill it in; a blank uses the default shown.</p>
        {error && <p className="mt-2 text-red-700">{error}</p>}
        {editing ? (
          <form onSubmit={save} className="mt-3 space-y-3">
            {rows.map((f) => (
              <label key={f.id} className="block">
                <span className="mb-1 block font-medium text-stone-700">{f.label}</span>
                {(() => {
                  // A state's own rule for this field (2026-11-27), from the catalog.
                  const help = helpFor(catalog?.questions.lease.find((q) => q.id === f.id), [lease.property?.state]);
                  return help ? <span className="mb-1 block text-xs text-stone-500">{help}</span> : null;
                })()}
                {f.rows ? (
                  <textarea
                    rows={f.rows}
                    value={values[f.id]}
                    onChange={(e) => setValues({ ...values, [f.id]: e.target.value })}
                    className={inputClass}
                    placeholder={f.defaultOf?.(lease, entity) || f.placeholder}
                  />
                ) : (
                  <input
                    value={values[f.id]}
                    onChange={(e) => setValues({ ...values, [f.id]: e.target.value })}
                    className={inputClass}
                    placeholder={f.defaultOf?.(lease, entity) || f.placeholder}
                  />
                )}
              </label>
            ))}
            <div className="flex gap-2">
              <button type="submit" disabled={saving} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                {saving ? "Saving..." : "Save"}
              </button>
              <button type="button" onClick={() => setEditing(false)} className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50">
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-3 flex items-start justify-between gap-4">
            {!anything && <p className="text-stone-500">Nothing entered yet.</p>}
            <dl className={`grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-[max-content_1fr] ${anything ? "" : "hidden"}`}>
              {rows
                .filter((r) => r.value)
                .map((r) => (
                  <div key={r.id} className="contents">
                    <dt className="text-stone-500">{r.label}</dt>
                    <dd className="whitespace-pre-wrap wrap-anywhere text-stone-800">
                      {r.value}
                      {r.isDefault && <span className="ml-2 text-xs text-stone-500">(default)</span>}
                    </dd>
                  </div>
                ))}
            </dl>
            <button
              type="button"
              onClick={startEdit}
              className="shrink-0 rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              Edit
            </button>
          </div>
        )}
    </div>
  );
}

// When the deposits are due, asked in the Deposits section (Taylor, 2026-11-28).
// Saves as soon as it's picked.
export function DepositsDue({ lease, onSaved }) {
  const api = useApi();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const value = lease.facts?.depositsDue ?? null;
  async function pick(v) {
    setSaving(true);
    setError(null);
    try {
      await api.put(`/api/leases/${lease.id}/facts`, { facts: { depositsDue: v } });
      await onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }
  return (
    <div className="rounded-xl border border-stone-200 bg-white p-4 text-sm shadow-sm">
      <p className="mb-2 font-medium text-stone-700">When are the deposits due?</p>
      {error && <p className="mb-2 text-red-700">{error}</p>}
      <div className="flex flex-wrap gap-4">
        {RENT_DUE.map((c) => (
          <label key={c.value} className="flex items-center gap-2">
            <input type="radio" name={`deposits-due-${lease.id}`} checked={value === c.value} disabled={saving} onChange={() => pick(c.value)} className="h-4 w-4 border-stone-300" />
            <span className="text-stone-700">{c.label}</span>
          </label>
        ))}
      </div>
    </div>
  );
}

