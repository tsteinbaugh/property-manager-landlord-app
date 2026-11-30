import { useState } from "react";
import { useApi } from "../hooks/useApi";
import YesNo from "./YesNo";
import { CardFrame, editButton } from "./PageSections";

function emptyFormFor(fields) {
  return Object.fromEntries(fields.map((f) => [f.key, f.type === "checkbox" ? false : f.type === "yesno" ? null : ""]));
}

// Shared add/edit/delete UI for Occupant/Pet/Vehicle records, which are
// linked to a Tenant (not a Lease) — usable from both the Tenant page
// (the canonical place to add them, even pre-lease during application) and
// the Lease page's read-only rollup doesn't use this component at all;
// see LeaseDetailPage's LinkedRecordsSection for that.
export default function SimpleRecordSection({
  title,
  addLabel,
  emptyLabel,
  items,
  fields,
  apiPath,
  tenantOptions,
  defaultTenantId,
  onChange,
  renderSummary,
  showTenantLabel = true,
  anchor,
  // A deleted tenant's records show without Add, Edit or Delete.
  readOnly = false,
  // A blank-start Yes/No asked before the list ("Does this tenant have
  // pets?", 2026-11-29): Add shows only after a Yes.
  gate = null,
}) {
  const api = useApi();
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(() => emptyFormFor(fields));
  const [tenantId, setTenantId] = useState(defaultTenantId);
  const [editingId, setEditingId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  const canAdd = tenantOptions.length > 0;

  function openForm(item) {
    if (item) {
      const f = {};
      for (const field of fields) {
        const v = item[field.key];
        f[field.key] = field.type === "date" && v ? String(v).slice(0, 10) : v ?? (field.type === "checkbox" ? false : field.type === "yesno" ? null : "");
      }
      setForm(f);
      setTenantId(item.tenant?.id || defaultTenantId);
      setEditingId(item.id);
    } else {
      setForm(emptyFormFor(fields));
      setTenantId(defaultTenantId);
      setEditingId(null);
    }
    setFormOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const body = { ...form };
      for (const field of fields) {
        if (body[field.key] === "") delete body[field.key];
        else if (field.type === "number") body[field.key] = Number(body[field.key]);
      }

      if (editingId) {
        await api.put(`${apiPath}/${editingId}`, { ...body, tenantId });
      } else {
        await api.post(apiPath, { ...body, tenantId });
      }
      setFormOpen(false);
      onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(itemId) {
    if (!confirm("Delete this record? This can't be undone.")) return;
    setError(null);
    try {
      await api.del(`${apiPath}/${itemId}`);
      onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <CardFrame
      id={anchor}
      title={title}
      left={gate && gate.value == null ? 1 : 0}
      action={
        !formOpen && !readOnly && (!gate || gate.value === true) && (
          <button onClick={() => openForm(null)} disabled={!canAdd} className={`${editButton} disabled:opacity-50`}>
            {addLabel}
          </button>
        )
      }
    >
      {error && <p className="text-sm text-red-700">{error}</p>}

      {gate && (
        <div className="text-sm">
          <span className="mb-1 block font-medium text-stone-700">{gate.label}</span>
          {readOnly ? <p>{gate.value === true ? "Yes" : gate.value === false ? "No" : "Not answered"}</p> : <YesNo value={gate.value ?? null} onChange={gate.onChange} />}
        </div>
      )}

      {!canAdd && (
        <p className="text-stone-500">
          Attach a tenant before adding {title.toLowerCase()}.
        </p>
      )}

      {formOpen && (
        <form onSubmit={handleSave} className="space-y-4 rounded-lg border border-stone-200 bg-stone-50 p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {tenantOptions.length > 1 && (
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Linked tenant</span>
                <select
                  value={tenantId}
                  onChange={(e) => setTenantId(e.target.value)}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                >
                  {tenantOptions.map((t) => (
                    <option key={t.id} value={t.id}>
                      {t.firstName} {t.lastName}
                      {t.role === "PRIMARY" ? " (Primary)" : ""}
                    </option>
                  ))}
                </select>
              </label>
            )}
            {fields.map((field) =>
              field.type === "yesno" ? (
                <div key={field.key} className="text-sm">
                  <span className="mb-1 block font-medium text-stone-700">{field.label}</span>
                  <YesNo value={form[field.key] ?? null} onChange={(v) => setForm({ ...form, [field.key]: v })} />
                </div>
              ) : field.type === "checkbox" ? (
                <label key={field.key} className="flex items-center gap-2 self-end pb-2 text-sm">
                  <input
                    type="checkbox"
                    checked={!!form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.checked })}
                    className="h-4 w-4 rounded border-stone-300"
                  />
                  <span className="font-medium text-stone-700">{field.label}</span>
                </label>
              ) : (
              <label key={field.key} className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">
                  {field.label}
                  {field.required ? " *" : ""}
                </span>
                <input
                  required={field.required}
                  type={field.type || "text"}
                  value={form[field.key]}
                  onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                  placeholder={field.placeholder}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </label>
              ),
            )}
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              {submitting ? "Saving..." : editingId ? "Save changes" : addLabel}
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

      {canAdd &&
        (!gate || gate.value === true || items.length > 0) &&
        (items.length === 0 ? (
          <p className="text-stone-500">
            {emptyLabel}
          </p>
        ) : (
          <div className="space-y-2">
            {items.map((item) => (
              <div
                key={item.id}
                className="flex items-center justify-between rounded-lg border border-stone-200 px-3 py-2"
              >
                <div>
                  <p className="text-sm text-stone-700">{renderSummary(item)}</p>
                  {showTenantLabel && item.tenant && (
                    <p className="text-xs text-stone-400">
                      Linked to {item.tenant.firstName} {item.tenant.lastName}
                    </p>
                  )}
                </div>
                {!readOnly && <div className="flex gap-3 text-sm">
                  <button onClick={() => openForm(item)} className="text-emerald-700 hover:underline">
                    Edit
                  </button>
                  <button onClick={() => handleDelete(item.id)} className="text-red-600 hover:underline">
                    Delete
                  </button>
                </div>}
              </div>
            ))}
          </div>
        ))}
    </CardFrame>
  );
}
