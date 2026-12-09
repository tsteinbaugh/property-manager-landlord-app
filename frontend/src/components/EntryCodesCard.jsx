import { useEffect, useState } from "react";
import { CardFrame } from "./PageSections";
import { formatDay } from "../lib/dates";

const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
const smallButton = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50";

// Door and keypad codes (Taylor, 2026-11-22; built 2026-12-05): stored
// encrypted, shown only on "Show". A new code for a lock keeps the old one's
// date, so you can see when it was last changed (say, between tenants).
export default function EntryCodesCard({ api, propertyId, readOnly }) {
  const base = `/api/properties/${propertyId}/entry-codes`;
  const [locks, setLocks] = useState(null);
  const [shown, setShown] = useState({});
  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get(base).then(setLocks).catch((err) => setError(err.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [propertyId]);

  async function run(fn) {
    setError(null);
    try {
      setLocks(await fn());
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }
  async function toggle(id) {
    if (shown[id]) return setShown({ ...shown, [id]: null });
    try {
      const { code } = await api.get(`${base}/${id}/reveal`);
      setShown({ ...shown, [id]: code });
    } catch (err) {
      setError(err.message);
    }
  }
  const today = new Date().toISOString().slice(0, 10);

  return (
    <CardFrame id="entry-codes" title="Door and keypad codes">
      {locks && locks.length === 0 && !form && <p className="text-stone-500">No codes recorded.</p>}
      <ul className="space-y-2">
        {(locks || []).map((l) => (
          <li key={l.label} className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <span className="font-medium text-stone-800">{l.label}:</span>
            <span className="font-mono text-stone-800">{shown[l.current.id] ?? "••••"}</span>
            <button type="button" onClick={() => toggle(l.current.id)} className="text-sm text-emerald-700 hover:underline">
              {shown[l.current.id] ? "Hide" : "Show"}
            </button>
            <span className="text-xs text-stone-500">
              changed {formatDay(l.current.changedOn)}
              {l.history.length > 0 && `; earlier codes set ${l.history.map((h) => formatDay(h.changedOn)).join(", ")}`}
            </span>
            {!readOnly && (
              <button type="button" onClick={() => setForm({ label: l.label, code: "", changedOn: today })} className="text-sm text-emerald-700 hover:underline">
                Change code
              </button>
            )}
            {/* Tenant portal (2026-12-09): the tenants see a shared code only while their lease is current. */}
            <span className="w-full text-xs text-stone-500">
              {l.shareWithTenant ? "Tenants see this code in the portal while their lease is current." : "Not shown to tenants."}{" "}
              {!readOnly && (
                <button type="button" onClick={() => run(() => api.post(`${base}/${l.current.id}/share`, { share: !l.shareWithTenant }))} className="text-emerald-700 hover:underline">
                  {l.shareWithTenant ? "Stop sharing" : "Share with tenants"}
                </button>
              )}
            </span>
          </li>
        ))}
      </ul>
      {form ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(() => api.post(base, form)).then((ok) => ok && setForm(null));
          }}
          className="grid gap-2 rounded-lg border border-stone-200 p-3 sm:grid-cols-3"
        >
          <input required placeholder="Lock" value={form.label} onChange={(e) => setForm({ ...form, label: e.target.value })} className={input} aria-label="Which lock" />
          <input required value={form.code} onChange={(e) => setForm({ ...form, code: e.target.value })} className={input} aria-label="Code" autoComplete="off" />
          <input type="date" required value={form.changedOn} onChange={(e) => setForm({ ...form, changedOn: e.target.value })} className={input} aria-label="Date set" />
          <p className="text-xs text-stone-500 sm:col-span-3">The lock's name (front door, garage keypad, lockbox), the code and the day it was set.</p>
          <div className="flex gap-2 sm:col-span-3">
            <button type="submit" className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800">
              Save
            </button>
            <button type="button" onClick={() => setForm(null)} className={smallButton}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        !readOnly && (
          <button type="button" onClick={() => setForm({ label: "", code: "", changedOn: today })} className={smallButton}>
            Add a code
          </button>
        )
      )}
      {error && <p className="text-red-700">{error}</p>}
    </CardFrame>
  );
}
