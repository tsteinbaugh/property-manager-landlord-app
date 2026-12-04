import { useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import { formatDay } from "../lib/dates";

// A move-in or move-out inspection (Taylor, 2026-12-03; docs/product-spec.md).
// It lists the property's Property Specs items by room: the same list as Specs,
// so an item added here is added to Specs. Built for a phone (walking the unit)
// as much as a computer. The backend copies each item's room and name in, so a
// signed inspection never changes when Specs do.

export const CONDITIONS = [
  { value: "GOOD", label: "Good", on: "border-emerald-600 bg-emerald-600 text-white" },
  { value: "FAIR", label: "Fair", on: "border-stone-600 bg-stone-600 text-white" },
  { value: "POOR", label: "Poor", on: "border-amber-600 bg-amber-600 text-white" },
  { value: "MISSING", label: "Missing", on: "border-red-700 bg-red-700 text-white" },
  { value: "DAMAGED", label: "Damaged", on: "border-red-700 bg-red-700 text-white" },
];
const TITLES = { "move-in": "Move-in inspection", "move-out": "Move-out inspection" };
const FIXTURE_TYPES = [
  ["DOOR", "Door"], ["WINDOW", "Window"], ["WINDOW_COVERING", "Blinds or window covering"], ["LIGHT_FIXTURE", "Light fixture"],
  ["OUTLET_SWITCH", "Outlets and switches"], ["CABINET", "Cabinets"], ["CLOSET", "Closet"], ["SCREEN", "Screen"], ["CEILING_FAN", "Ceiling fan"],
  ["SINK", "Sink"], ["FAUCET", "Faucet"], ["SHOWER_TUB", "Shower / Tub"], ["TOILET", "Toilet"], ["HARDWARE", "Hardware"], ["OTHER", "Other"],
];
const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
const smallButton = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const isVideo = (m) => m.contentType.startsWith("video/");
const canShow = (m) => isVideo(m) || ["image/jpeg", "image/png", "image/webp"].includes(m.contentType);

// Upload one file straight to storage, reporting progress (videos are large).
function putWithProgress(url, file, onProgress) {
  return new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open("PUT", url);
    xhr.setRequestHeader("Content-Type", file.type);
    xhr.upload.onprogress = (e) => e.lengthComputable && onProgress(Math.round((e.loaded / e.total) * 100));
    xhr.onload = () => (xhr.status >= 200 && xhr.status < 300 ? resolve() : reject(new Error("Upload to storage failed")));
    xhr.onerror = () => reject(new Error("Upload to storage failed"));
    xhr.send(file);
  });
}

function Media({ items, editable, onDelete }) {
  if (!items.length) return null;
  return (
    <div className="flex flex-wrap gap-2">
      {items.map((m) => (
        <div key={m.id} className="relative">
          {canShow(m) ? (
            isVideo(m) ? (
              <video src={m.url} controls preload="metadata" className="h-24 w-36 rounded-lg border border-stone-200 bg-black object-cover" />
            ) : (
              <a href={m.url} target="_blank" rel="noreferrer">
                <img src={m.url} alt={m.fileName} className="h-24 w-24 rounded-lg border border-stone-200 object-cover" />
              </a>
            )
          ) : (
            <a href={m.url} target="_blank" rel="noreferrer" className="flex h-24 w-24 items-center justify-center rounded-lg border border-stone-200 p-1 text-center text-xs text-emerald-800 underline">
              {m.fileName}
            </a>
          )}
          {editable && (
            <button type="button" onClick={() => onDelete(m)} aria-label={`Delete ${m.fileName}`} className="absolute -right-2 -top-2 h-6 w-6 rounded-full border border-stone-300 bg-white text-xs text-stone-600 shadow hover:text-red-700">
              ✕
            </button>
          )}
        </div>
      ))}
    </div>
  );
}

function AddMedia({ label, onFiles, busy }) {
  return (
    <label className={`${smallButton} inline-block cursor-pointer ${busy ? "pointer-events-none opacity-50" : ""}`}>
      {label}
      <input type="file" accept="image/*,video/*" multiple className="hidden" disabled={busy} onChange={(e) => { const files = [...e.target.files]; e.target.value = ""; if (files.length) onFiles(files); }} />
    </label>
  );
}

function ItemRow({ item, editable, moveOut, run, upload, uploading }) {
  const [note, setNote] = useState(item.note || "");
  const [noteOpen, setNoteOpen] = useState(Boolean(item.note));
  const saveNote = () => note.trim() !== (item.note || "") && run("PATCH", `items/${item.id}`, { note });
  return (
    <div className={`space-y-2 rounded-lg border p-3 ${item.carriedOver ? "border-amber-300 bg-amber-50" : "border-stone-200"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-medium text-stone-900">{item.name}</p>
        {!item.condition && editable && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">Not rated</span>}
      </div>
      {item.carriedOver && (
        <div className="flex flex-wrap items-center gap-2 text-sm text-amber-900">
          <span>From the last move-out. Is it still like this?</span>
          {editable && (
            <button type="button" onClick={() => run("PATCH", `items/${item.id}`, { confirm: true })} className={smallButton}>
              Yes, confirm
            </button>
          )}
        </div>
      )}
      <div className="flex flex-wrap gap-2">
        {CONDITIONS.map((c) => (
          <button
            key={c.value}
            type="button"
            disabled={!editable}
            onClick={() => run("PATCH", `items/${item.id}`, { condition: item.condition === c.value ? null : c.value })}
            className={`min-w-[4.5rem] rounded-lg border px-3 py-2 text-sm font-medium ${item.condition === c.value ? c.on : "border-stone-300 bg-white text-stone-700 hover:bg-stone-50"} disabled:cursor-default`}
          >
            {c.label}
          </button>
        ))}
      </div>
      {moveOut && ["DAMAGED", "MISSING"].includes(item.condition) && (
        <p className="text-xs text-stone-500">Charging for it comes with the move-out comparison (next in the build).</p>
      )}
      {editable && noteOpen && (
        <textarea value={note} onChange={(e) => setNote(e.target.value)} onBlur={saveNote} rows={2} aria-label={`Note on ${item.name}`} className={input} />
      )}
      {!editable && item.note && <p className="whitespace-pre-wrap text-stone-700">{item.note}</p>}
      <Media items={item.media} editable={editable} onDelete={(m) => run("DELETE", `media/${m.id}`)} />
      {editable && (
        <div className="flex flex-wrap items-center gap-3">
          <AddMedia label={uploading === item.id ? "Uploading…" : "Add photo or video"} busy={Boolean(uploading)} onFiles={(files) => upload(files, item.id)} />
          {!noteOpen && (
            <button type="button" onClick={() => setNoteOpen(true)} className={smallButton}>
              Add a note
            </button>
          )}
        </div>
      )}
    </div>
  );
}

function AddItem({ rooms, propertyId, onAdded }) {
  const api = useApi();
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ location: rooms[0] || "", fixtureType: "DOOR", description: "" });
  const [error, setError] = useState(null);
  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={smallButton}>
        Add an item
      </button>
    );
  }
  async function save(e) {
    e.preventDefault();
    try {
      await api.post("/api/fixtures", { propertyId, location: form.location.trim(), fixtureType: form.fixtureType, description: form.description.trim() || undefined });
      setOpen(false);
      setForm({ ...form, description: "" });
      onAdded();
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <form onSubmit={save} className="space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-3">
      <p className="text-stone-600">
        The item is added to Property Specs too. Appliances, furniture, paint and flooring are added on{" "}
        <Link to={`/properties/${propertyId}/specs`} className="text-emerald-800 underline">
          Property Specs
        </Link>
        .
      </p>
      <label className="block">
        <span className="mb-1 block font-medium text-stone-700">Room</span>
        <input required list="inspection-rooms" value={form.location} onChange={(e) => setForm({ ...form, location: e.target.value })} className={input} />
        <datalist id="inspection-rooms">
          {rooms.map((r) => (
            <option key={r} value={r} />
          ))}
        </datalist>
      </label>
      <label className="block">
        <span className="mb-1 block font-medium text-stone-700">Type</span>
        <select value={form.fixtureType} onChange={(e) => setForm({ ...form, fixtureType: e.target.value })} className={input}>
          {FIXTURE_TYPES.map(([v, l]) => (
            <option key={v} value={v}>
              {l}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="mb-1 block font-medium text-stone-700">Description</span>
        <span className="mb-1 block text-xs text-stone-500">Which one, if the room has more than one: closet door, front window.</span>
        <input value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={input} />
      </label>
      {error && <p className="text-red-700">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800">
          Add
        </button>
        <button type="button" onClick={() => setOpen(false)} className={smallButton}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default function InspectionCard({ lease, which, inspection, onChange }) {
  const api = useApi();
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [uploading, setUploading] = useState(null);
  const [progress, setProgress] = useState("");
  const [confirmDelete, setConfirmDelete] = useState(false);
  const base = `/api/leases/${lease.id}/inspections`;
  const title = TITLES[which];
  const anchor = `inspection-${which}`;

  async function run(method, path, body) {
    setError(null);
    try {
      const url = `${base}/${which}${path ? `/${path}` : ""}`;
      const next = method === "PATCH" ? await api.patch(url, body) : method === "DELETE" ? await api.del(url) : await api.post(url, body);
      onChange(which, method === "DELETE" && !path ? null : next);
    } catch (err) {
      setError(err.message);
    }
  }

  async function start() {
    setBusy(true);
    setError(null);
    try {
      onChange(which, await api.post(base, { kind: which }));
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  async function upload(files, itemId) {
    setUploading(itemId || "inspection");
    setError(null);
    try {
      let latest = null;
      for (let i = 0; i < files.length; i++) {
        const file = files[i];
        const label = files.length > 1 ? `${i + 1} of ${files.length}: ` : "";
        setProgress(`${label}${file.name}`);
        const { uploadUrl, key } = await api.post(`${base}/${which}/media/upload-url`, { fileName: file.name, contentType: file.type, itemId });
        await putWithProgress(uploadUrl, file, (pct) => setProgress(`${label}${file.name}, ${pct}%`));
        latest = await api.post(`${base}/${which}/media`, { key, fileName: file.name, contentType: file.type, itemId, sizeBytes: file.size });
      }
      if (latest) onChange(which, latest);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(null);
      setProgress("");
    }
  }

  async function reload() {
    try {
      onChange(which, await api.get(`${base}/${which}`));
    } catch (err) {
      setError(err.message);
    }
  }

  if (!inspection) {
    return (
      <CardFrame id={anchor} title={title} alwaysEditable>
        <p className="text-stone-600">
          {which === "move-in"
            ? "Walk the home before the tenant moves in: rate each item on Property Specs, room by room, with photos and video. If an earlier tenant's move-out was inspected here, it starts from that."
            : "Walk the home after the tenant leaves, item by item, beside the move-in inspection."}
        </p>
        {error && <p className="text-red-700">{error}</p>}
        <button type="button" disabled={busy} onClick={start} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
          {busy ? "Starting…" : `Start the ${title.toLowerCase()}`}
        </button>
      </CardFrame>
    );
  }

  const editable = !inspection.frozen && !(which === "move-out" && lease.settlement?.closedAs);
  const rooms = [];
  for (const item of inspection.items) {
    const last = rooms[rooms.length - 1];
    if (last && last.room === item.room) last.items.push(item);
    else rooms.push({ room: item.room, items: [item] });
  }

  return (
    <CardFrame id={anchor} title={title} left={editable ? inspection.left : 0} alwaysEditable>
      {!editable && (
        <p className="rounded-lg bg-stone-100 px-3 py-2 text-stone-700">
          {inspection.frozen ? "The tenant signed this inspection; it can't be changed." : "The move-out settlement is closed; this inspection can't be changed."}
        </p>
      )}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">Date inspected</span>
          {editable ? (
            <input type="date" defaultValue={inspection.inspectedOn ? inspection.inspectedOn.slice(0, 10) : ""} onBlur={(e) => run("PATCH", "", { inspectedOn: e.target.value || null })} className={input} />
          ) : (
            <span className="text-stone-800">{inspection.inspectedOn ? formatDay(inspection.inspectedOn) : "Not recorded"}</span>
          )}
        </label>
      </div>
      <div className="space-y-2">
        <p className="font-medium text-stone-700">Walk-through video and photos of the whole home</p>
        <Media items={inspection.media} editable={editable} onDelete={(m) => run("DELETE", `media/${m.id}`)} />
        {editable && <AddMedia label={uploading === "inspection" ? "Uploading…" : "Add photo or video"} busy={Boolean(uploading)} onFiles={(files) => upload(files, null)} />}
      </div>
      {progress && <p className="text-stone-600">Uploading {progress}</p>}
      {error && <p className="text-red-700">{error}</p>}

      {inspection.items.length === 0 && (
        <p className="text-stone-600">
          Property Specs has no items for this property yet. Add them here or on{" "}
          <Link to={`/properties/${lease.propertyId}/specs`} className="text-emerald-800 underline">
            Property Specs
          </Link>
          .
        </p>
      )}
      <div className="space-y-2">
        {rooms.map((r) => {
          const left = r.items.filter((i) => !i.condition || i.carriedOver).length;
          return (
            <details key={r.room} className="rounded-lg border border-stone-200" open={editable && left > 0}>
              <summary className="flex cursor-pointer items-center gap-2 px-3 py-2 font-medium text-stone-800">
                {r.room}
                {editable && left > 0 ? (
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">{left} left</span>
                ) : (
                  <span className="text-xs font-normal text-stone-500">{r.items.length} {r.items.length === 1 ? "item" : "items"}</span>
                )}
              </summary>
              <div className="space-y-2 px-3 pb-3">
                {r.items.map((item) => (
                  <ItemRow key={item.id} item={item} editable={editable} moveOut={which === "move-out"} run={run} upload={upload} uploading={uploading} />
                ))}
              </div>
            </details>
          );
        })}
      </div>
      {editable && <AddItem rooms={rooms.map((r) => r.room)} propertyId={lease.propertyId} onAdded={reload} />}

      <label className="block">
        <span className="mb-1 block font-medium text-stone-700">Notes</span>
        {editable ? (
          <textarea defaultValue={inspection.notes || ""} onBlur={(e) => e.target.value.trim() !== (inspection.notes || "") && run("PATCH", "", { notes: e.target.value })} rows={2} className={input} />
        ) : (
          <span className="whitespace-pre-wrap text-stone-800">{inspection.notes || "None"}</span>
        )}
      </label>

      {editable && (
        <div className="border-t border-stone-100 pt-3">
          {confirmDelete ? (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-stone-700">Delete this inspection, its ratings, notes, photos and videos?</span>
              <button type="button" onClick={() => run("DELETE", "")} className="rounded-lg bg-red-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-red-800">
                Delete
              </button>
              <button type="button" onClick={() => setConfirmDelete(false)} className={smallButton}>
                Keep it
              </button>
            </div>
          ) : (
            <button type="button" onClick={() => setConfirmDelete(true)} className="text-sm text-red-700 hover:underline">
              Started by mistake? Delete this inspection
            </button>
          )}
        </div>
      )}
    </CardFrame>
  );
}
