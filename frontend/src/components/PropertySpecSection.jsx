import { useState } from "react";
import { useApi } from "../hooks/useApi";
import SearchableSelect from "./SearchableSelect";
import SpecItemDetailFields from "./SpecItemDetailFields";
import { CardFrame, editButton } from "./PageSections";

// The room an item is in (Taylor, 2026-11-28: "Room", picked, so By room
// groups reliably); "Other" types one. A saved value not on the list shows
// as typed.
function RoomPicker({ value, options, onChange, required }) {
  const [custom, setCustom] = useState(Boolean(value) && !options.includes(value));
  return (
    <div className="space-y-2">
      <select
        required={required && !custom}
        value={custom ? "__other" : value || ""}
        onChange={(e) => {
          const v = e.target.value;
          setCustom(v === "__other");
          onChange(v === "__other" ? "" : v);
        }}
        className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
      >
        <option value="">Select…</option>
        {options.map((room) => (
          <option key={room} value={room}>
            {room}
          </option>
        ))}
        <option value="__other">Other…</option>
      </select>
      {custom && (
        <input
          required={required}
          value={value || ""}
          onChange={(e) => onChange(e.target.value)}
          aria-label="Room name"
          className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
        />
      )}
    </div>
  );
}

function emptyFormFor(fields) {
  return Object.fromEntries(fields.map((f) => [f.key, f.type === "select" ? f.options[0]?.value || "" : ""]));
}

// The Category-view building block for Property Specs — one shared component used for
// all 7 categories (Paint, Flooring, Countertops, Fixtures, Appliances, Backsplash,
// Exterior/Grounds), each with its own `fields` config. Always fixed-propertyId (Property
// Specs is always property-scoped, no cross-property picker needed), combined with
// SimpleRecordSection's fields-array-driven form rendering, extended with
// `select`/`searchable-select` field types.
// `questions`: the lease questions about this category, shown at the top (Taylor, 2026-11-28).
export default function PropertySpecSection({ anchor, title, addLabel, emptyLabel, items, fields, apiPath, propertyId, onChange, renderSummary, questions = null, left = 0, canAdd = true }) {
  const api = useApi();
  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(() => emptyFormFor(fields));
  const [editingId, setEditingId] = useState(null);
  const [expandedId, setExpandedId] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  function openForm(item) {
    if (item) {
      const f = {};
      for (const field of fields) f[field.key] = field.type === "yesno" ? (item[field.key] == null ? "" : String(item[field.key])) : item[field.key] ?? "";
      setForm(f);
      setEditingId(item.id);
    } else {
      setForm(emptyFormFor(fields));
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
        // A field its condition hides (`showIf`) is cleared, so an old
        // answer doesn't linger after the type changes.
        if (field.showIf && !field.showIf(form)) body[field.key] = editingId ? null : "";
        if (body[field.key] === "") delete body[field.key];
        else if (field.type === "number" && body[field.key] !== null) body[field.key] = Number(body[field.key]);
        else if (field.type === "yesno" && body[field.key] !== null) body[field.key] = body[field.key] === "true";
      }

      if (editingId) {
        await api.put(`${apiPath}/${editingId}`, body);
      } else {
        await api.post(apiPath, { ...body, propertyId });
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

  // Replacing is deliberately not "edit in place" — that would silently
  // misattribute this item's prior maintenance history to whatever comes
  // after it. This creates a fresh active row and retires the current one.
  async function handleReplace(itemId) {
    if (!confirm("Replace this item? The current record will be retired (kept for history), and a new one created.")) return;
    setError(null);
    try {
      await api.post(`${apiPath}/${itemId}/replace`, {});
      onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <CardFrame
      id={anchor}
      title={title}
      left={left}
      action={
        !formOpen && canAdd && (
          <button onClick={() => openForm(null)} className={editButton}>
            {addLabel}
          </button>
        )
      }
    >
      {questions}
      {error && <p className="text-sm text-red-700">{error}</p>}

      {formOpen && (
        <form onSubmit={handleSave} className="space-y-4 rounded-lg border border-stone-200 bg-stone-50 p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {fields.filter((field) => !field.showIf || field.showIf(form)).map((field) => (
              <label key={field.key} className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">
                  {typeof field.label === "function" ? field.label(form) : field.label}
                  {field.required ? " *" : ""}
                </span>
                {field.type === "searchable-select" ? (
                  <SearchableSelect
                    value={form[field.key]}
                    onChange={(v) => setForm({ ...form, [field.key]: v })}
                    options={field.options}
                    placeholder={field.placeholder || "Search..."}
                  />
                ) : field.type === "room" ? (
                  <RoomPicker required={field.required} value={form[field.key]} options={field.options} onChange={(v) => setForm({ ...form, [field.key]: v })} />
                ) : field.type === "yesno" ? (
                  <select
                    value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  >
                    <option value="">Not answered</option>
                    <option value="true">Yes</option>
                    <option value="false">No</option>
                  </select>
                ) : field.type === "select" ? (
                  <select
                    required={field.required}
                    value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  >
                    {field.options.map((opt) => (
                      <option key={opt.value} value={opt.value}>
                        {opt.label}
                      </option>
                    ))}
                  </select>
                ) : (
                  <input
                    required={field.required}
                    type={field.type || "text"}
                    value={form[field.key]}
                    onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                    placeholder={field.placeholder}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                )}
                {field.help && <span className="mt-1 block text-xs text-stone-500">{field.help}</span>}
              </label>
            ))}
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

      {items.length === 0 ? (
        <p className="text-stone-500">{emptyLabel}</p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => {
            const expanded = expandedId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setExpandedId(expanded ? null : item.id)}
                className={`cursor-pointer rounded-lg border bg-white px-3 py-2 hover:border-emerald-300 ${item.active === false ? "border-stone-200 opacity-60" : "border-stone-200"}`}
              >
                <div className="flex flex-col gap-1 sm:flex-row sm:items-center sm:justify-between">
                  <div className="flex min-w-0 flex-wrap items-center gap-2">
                    <p className="text-sm text-stone-700">{renderSummary(item)}</p>
                    {item.active === false && (
                      <span className="rounded-full bg-stone-200 px-2 py-0.5 text-xs font-medium text-stone-500">Retired</span>
                    )}
                  </div>
                  {item.active === false ? (
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleDelete(item.id);
                      }}
                      className="text-sm text-red-600 hover:underline"
                    >
                      Delete
                    </button>
                  ) : (
                    <div className="flex shrink-0 gap-3 text-sm">
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          openForm(item);
                        }}
                        className="text-emerald-700 hover:underline"
                      >
                        Edit
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleReplace(item.id);
                        }}
                        className="text-emerald-700 hover:underline"
                      >
                        Replace
                      </button>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(item.id);
                        }}
                        className="text-red-600 hover:underline"
                      >
                        Delete
                      </button>
                    </div>
                  )}
                </div>
                {expanded && (
                  <div className="mt-3 border-t border-stone-200 pt-3" onClick={(e) => e.stopPropagation()}>
                    <SpecItemDetailFields item={item} fields={fields} />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </CardFrame>
  );
}
