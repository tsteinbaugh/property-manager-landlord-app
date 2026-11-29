import { useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { displayValue, useFactCatalog } from "./FactQuestions";

// Known conditions (Taylor, 2026-11-28): answers about the property that can
// change between leases (bed bugs, code violations, mold, lead, drug
// contamination). The lease's clauses use them only once they're confirmed
// still true here; changing one on the property page counts as current.
export default function ConditionsCheck({ lease, onSaved }) {
  const api = useApi();
  const catalog = useFactCatalog();
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  const items = lease.conditionsToConfirm || [];
  if (items.length === 0 || !catalog) return null;
  const byId = Object.fromEntries(catalog.questions.property.map((q) => [q.id, q]));
  const when = (iso) => (iso ? new Date(iso).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" }) : "before dates were kept");

  async function confirm() {
    setSaving(true);
    setError(null);
    try {
      await api.post(`/api/leases/${lease.id}/confirm-conditions`, { ids: items.map((i) => i.id) });
      await onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div className="space-y-3 rounded-xl border border-amber-200 bg-amber-50 p-5">
      <div>
        <h3 className="text-sm font-semibold text-amber-900">Still true? Check these answers about the property</h3>
        <p className="mt-1 text-xs text-amber-800">
          They can change between tenants, and the law makes you tell the tenant about them. This lease won't use them until you confirm them.
        </p>
      </div>
      {error && <p className="text-sm text-red-700">{error}</p>}
      <ul className="space-y-1 text-sm text-stone-700">
        {items.map((i) => {
          const q = byId[i.id];
          return (
            <li key={i.id}>
              <span className="font-medium">{q?.short || q?.label || i.id}:</span> {q ? displayValue(q, i.value, catalog) : String(i.value)}{" "}
              <span className="text-xs text-stone-500">(answered {when(i.answeredAt)})</span>
            </li>
          );
        })}
      </ul>
      <div className="flex flex-wrap items-center gap-3">
        <button type="button" onClick={confirm} disabled={saving} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
          {saving ? "Saving..." : "Yes, all still true"}
        </button>
        <Link to={`/properties/${lease.propertyId}`} className="text-sm text-emerald-700 hover:underline">
          Change an answer on the property page
        </Link>
        {items.some((i) => byId[i.id]?.place?.startsWith("specs.")) && (
          <Link to={`/properties/${lease.propertyId}/specs`} className="text-sm text-emerald-700 hover:underline">
            or on Property Specs
          </Link>
        )}
      </div>
    </div>
  );
}
