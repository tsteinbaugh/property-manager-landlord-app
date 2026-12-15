import { CONDITIONS, conditionLabel } from "../lib/inspectionConditions";
import ItemRepair from "./ItemRepair";
import { useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import { formatDay } from "../lib/dates";
import { toJpegIfHeic } from "../lib/heic";
import YesNo from "./YesNo";
import ResponsePanel, { ItemReviews } from "./InspectionResponse";
import RoomPicker from "./RoomPicker";
import { photoTakenAt, photoDateLabel } from "../lib/photoTime";

// A move-in or move-out inspection (Taylor, 2026-12-03; docs/product-spec.md).
// It lists the property's Property Specs items by room: the same list as Specs,
// so an item added here is added to Specs. Built for a phone (walking the unit)
// as much as a computer. The backend copies each item's room and name in, so a
// signed inspection never changes when Specs do.

const TITLES = { "move-in": "Move-in inspection", "move-out": "Move-out inspection", renewal: "Walk-through before renewal", "tenant-form": "Tenant's move-in form" };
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
          {photoDateLabel(m) && <p className="mt-0.5 max-w-36 text-[11px] leading-tight text-stone-500">{photoDateLabel(m)}</p>}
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

const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

// What the item was like earlier: at move-in (on the move-out), or at the last move-out (on a carried-over move-in).
function Earlier({ label, earlier }) {
  if (!earlier) return null;
  return (
    <div className="space-y-1 rounded-lg bg-stone-50 px-3 py-2">
      <p className="text-stone-700">
        <span className="font-medium">{label}:</span> {conditionLabel(earlier.condition) || "Not rated"}
        {earlier.note ? ` (${earlier.note})` : ""}
      </p>
      <Media items={earlier.media} editable={false} />
    </div>
  );
}

// "Add charge" on a Damaged or Missing move-out item (Taylor, 2026-12-03): the
// landlord decided it's damage, not wear; the charge goes on the Settlement card.
function AddCharge({ lease, item, onAdded }) {
  const api = useApi();
  const state = item.condition === "MISSING" ? "missing" : "damaged";
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ description: `${item.room}: ${item.name}, ${state}`, amount: "", openRequest: true });
  const [error, setError] = useState(null);
  const wasAlready = ["DAMAGED", "MISSING"].includes(item.moveIn?.condition);
  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={smallButton}>
        Add charge
      </button>
    );
  }
  async function save(e) {
    e.preventDefault();
    setError(null);
    try {
      await api.post(`/api/leases/${lease.id}/settlement/charges`, { description: form.description, amount: Number(form.amount), inspectionItemId: item.id, createMaintenanceRequest: form.openRequest === true });
      setOpen(false);
      onAdded();
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <form onSubmit={save} className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3">
      {wasAlready && (
        <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-amber-900">
          This item was already {item.moveIn.condition === "MISSING" ? "missing" : "damaged"} at move-in. Check that this is new before charging for it.
        </p>
      )}
      <label className="block">
        <span className="mb-1 block font-medium text-stone-700">Charge</span>
        <input required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={input} />
      </label>
      <label className="block">
        <span className="mb-1 block font-medium text-stone-700">Amount</span>
        <input required type="number" min="0.01" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className={`${input} max-w-[10rem]`} />
      </label>
      {/* A maintenance request for the repair (Taylor, 2026-12-04): its invoice and receipts go there, and with the statement. */}
      <div>
        <span className="mb-1 block font-medium text-stone-700">Open a maintenance request for the repair?</span>
        <YesNo name={`open-request-${item.id}`} value={form.openRequest} onChange={(v) => setForm({ ...form, openRequest: v })} />
        <span className="mt-1 block text-xs text-stone-500">The amount is its estimate. Upload the invoice and receipts on the request in Maintenance; they go with the deposit statement.</span>
      </div>
      {error && <p className="text-red-700">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800">
          {wasAlready ? "Add charge anyway" : "Add to the settlement"}
        </button>
        <button type="button" onClick={() => setOpen(false)} className={smallButton}>
          Cancel
        </button>
      </div>
    </form>
  );
}

// Damage found at the renewal walk-through (Taylor, 2026-12-05): charged to the
// current tenants on a maintenance request for the repair; payments are
// recorded there, and what's unpaid at move-out goes on the Settlement card.
function ChargeTenants({ base, item, onCharged }) {
  const api = useApi();
  const state = item.condition === "MISSING" ? "missing" : "damaged";
  const [open, setOpen] = useState(false);
  const [form, setForm] = useState({ description: `Repair: ${item.room}, ${item.name} (${state})`, amount: "" });
  const [error, setError] = useState(null);
  const wasAlready = ["DAMAGED", "MISSING"].includes(item.moveIn?.condition);
  if (!open) {
    return (
      <button type="button" onClick={() => setOpen(true)} className={smallButton}>
        Charge the tenants
      </button>
    );
  }
  async function save(e) {
    e.preventDefault();
    setError(null);
    try {
      onCharged(await api.post(`${base}/renewal/items/${item.id}/charge`, { description: form.description, amount: Number(form.amount) }));
      setOpen(false);
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <form onSubmit={save} className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3">
      {wasAlready && (
        <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-amber-900">
          This item was already {item.moveIn.condition === "MISSING" ? "missing" : "damaged"} at move-in. Check that this is new before charging for it.
        </p>
      )}
      <label className="block">
        <span className="mb-1 block font-medium text-stone-700">Repair</span>
        <input required value={form.description} onChange={(e) => setForm({ ...form, description: e.target.value })} className={input} />
      </label>
      <label className="block">
        <span className="mb-1 block font-medium text-stone-700">Amount to charge</span>
        <input required type="number" min="0.01" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className={`${input} max-w-[10rem]`} />
      </label>
      <p className="text-xs text-stone-500">Opens a maintenance request for the repair with the charge on it. Record the tenants' payments there; whatever is unpaid when they move out goes on the Settlement card, where the deposit can cover it.</p>
      {error && <p className="text-red-700">{error}</p>}
      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800">
          Charge the tenants
        </button>
        <button type="button" onClick={() => setOpen(false)} className={smallButton}>
          Cancel
        </button>
      </div>
    </form>
  );
}

function ItemRow({ lease, item, editable, moveOut, renewal, base, run, upload, uploading, onCharged, onWalkCharged }) {
  const [note, setNote] = useState(item.note || "");
  const [noteOpen, setNoteOpen] = useState(Boolean(item.note));
  const saveNote = () => note.trim() !== (item.note || "") && run("PATCH", `items/${item.id}`, { note });
  return (
    <div className={`space-y-2 rounded-lg border p-3 ${item.carriedOver ? "border-amber-300 bg-amber-50" : "border-stone-200"}`}>
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-medium text-stone-900">{item.name}</p>
        {!item.condition && editable && <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">Not rated</span>}
      </div>
      {(moveOut || renewal) && (item.moveIn ? <Earlier label="At move-in" earlier={item.moveIn} /> : <p className="text-xs text-stone-500">Not on the move-in inspection.</p>)}
      {item.turnover && <p className="text-xs text-stone-600">{item.turnover}</p>}
      {item.carriedOver && <Earlier label="At the last move-out" earlier={item.carriedFrom} />}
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
      {moveOut && (item.charges || []).map((c) => (
        <p key={c.id} className="text-stone-700">
          Charged {money(c.amount)}: {c.description}.{" "}
          <a href="#settlement" className="text-emerald-800 underline">
            On the Settlement card
          </a>
        </p>
      ))}
      {moveOut && editable && ["DAMAGED", "MISSING"].includes(item.condition) && <AddCharge lease={lease} item={item} onAdded={onCharged} />}
      {renewal && (item.charges || []).map((c) => (
        <p key={c.maintenanceRequestId} className="text-stone-700">
          Charged {money(c.amount)} ({money(c.unpaid)} unpaid): {c.description}.{" "}
          <Link to={`/maintenance?propertyId=${lease.propertyId}`} className="text-emerald-800 underline">
            In Maintenance
          </Link>
        </p>
      ))}
      {renewal && !lease.moveOut && ["DAMAGED", "MISSING"].includes(item.condition) && <ChargeTenants base={base} item={item} onCharged={onWalkCharged} />}
      {editable && noteOpen && (
        <textarea value={note} onChange={(e) => setNote(e.target.value)} onBlur={saveNote} rows={2} aria-label={`Note on ${item.name}`} className={input} />
      )}
      {!editable && item.note && <p className="whitespace-pre-wrap wrap-anywhere text-stone-700">{item.note}</p>}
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
      <div className="block">
        <span className="mb-1 block font-medium text-stone-700">Room</span>
        <RoomPicker required value={form.location} options={rooms} onChange={(location) => setForm({ ...form, location })} />
      </div>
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

const TIME_ZONE = Intl.DateTimeFormat().resolvedOptions().timeZone;
// image/* rather than naming HEIC: an iPhone then hands the page a JPEG itself.
const SIGNED_ACCEPT = "application/pdf,image/*";

// The report to print and sign, and the signed copy, which locks the
// inspection for good (Taylor, 2026-12-03).
function Report({ which, base, inspection, editable, onChange, state }) {
  const api = useApi();
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  const [confirmSign, setConfirmSign] = useState(false);
  const [progress, setProgress] = useState("");
  const ready = inspection.left === 0;

  async function open(path, body) {
    setBusy(path);
    setError(null);
    try {
      const { downloadUrl } = body ? await api.post(`${base}/${which}/${path}`, body) : await api.get(`${base}/${which}/${path}`);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(null);
    }
  }

  async function saveSigned(picked) {
    setBusy("signed");
    setError(null);
    try {
      const file = await toJpegIfHeic(picked);
      const { uploadUrl, key } = await api.post(`${base}/${which}/signed/upload-url`, { fileName: file.name, contentType: file.type });
      await putWithProgress(uploadUrl, file, (pct) => setProgress(`${file.name}, ${pct}%`));
      onChange(which, await api.post(`${base}/${which}/signed`, { key, fileName: file.name }));
      setConfirmSign(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(null);
      setProgress("");
    }
  }

  const fileButton = (label) => (
    <label className={`${smallButton} inline-block cursor-pointer`}>
      {busy === "signed" ? "Uploading…" : label}
      <input
        type="file"
        accept={SIGNED_ACCEPT}
        className="hidden"
        disabled={Boolean(busy)}
        onChange={(e) => {
          const f = e.target.files?.[0];
          e.target.value = "";
          if (f) saveSigned(f);
        }}
      />
    </label>
  );

  return (
    <div className="space-y-2 border-t border-stone-100 pt-3">
      <p className="font-medium text-stone-700">Report and signed copy</p>
      {which === "move-out" && state === "MI" && <p className="text-xs text-stone-500">Michigan has you complete a termination inventory checklist on the same form as the move-in checklist, listing all the damages you claim the tenant caused. It lists the charges on the Settlement card as the damages claimed, so add those first.</p>}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" disabled={Boolean(busy)} onClick={() => open("pdf", { timeZone: TIME_ZONE })} className={smallButton}>
          {busy === "pdf" ? "Making the PDF…" : "Print the report (PDF)"}
        </button>
        {/* Michigan's termination inventory checklist (Mich. Comp. Laws § 554.608(5), 2026-12-05): the move-in checklist's form, with the move-out conditions and the damages claimed. */}
        {which === "move-out" && state === "MI" && (
          <button type="button" disabled={Boolean(busy)} onClick={() => open("termination-checklist", { timeZone: TIME_ZONE })} className={smallButton}>
            {busy === "termination-checklist" ? "Making the PDF…" : "Termination inventory checklist (PDF)"}
          </button>
        )}
        {inspection.signed && (
          <button type="button" disabled={Boolean(busy)} onClick={() => open("signed-url")} className={smallButton}>
            View the signed copy
          </button>
        )}
      </div>
      {inspection.signed ? (
        <div className="flex flex-wrap items-center gap-2 text-stone-700">
          <span>
            Signed copy: {inspection.signedFileName}, uploaded {new Date(inspection.signedUploadedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })}.
          </span>
          {fileButton("Replace the file")}
        </div>
      ) : !editable ? null : !ready ? (
        <p className="text-stone-600">Once every item is rated (and carried-over ones confirmed), upload the signed report here.</p>
      ) : confirmSign ? (
        <div className="space-y-2 rounded-lg border border-amber-300 bg-amber-50 p-3 text-amber-900">
          <p>Saving the signed copy locks this inspection for good: its ratings, notes, photos and videos can't change after.</p>
          <div className="flex flex-wrap gap-2">
            {fileButton("Choose the signed file")}
            <button type="button" onClick={() => setConfirmSign(false)} className={smallButton}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setConfirmSign(true)} className={smallButton}>
          Upload the signed copy
        </button>
      )}
      {progress && <p className="text-stone-600">Uploading {progress}</p>}
      {error && <p className="text-red-700">{error}</p>}
    </div>
  );
}

export default function InspectionCard({ lease, which, inspection, onChange, onLeaseChanged }) {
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
      const next = method === "PATCH" ? await api.patch(url, body) : method === "PUT" ? await api.put(url, body) : method === "DELETE" ? await api.del(url) : await api.post(url, body);
      onChange(which, method === "DELETE" && !path ? null : next);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  // A photo on a dispute or on an addition (inspection responses, 2026-12-05).
  async function uploadReview(files, target) {
    setUploading(target.reviewId || target.itemId);
    setError(null);
    try {
      let latest = null;
      for (const picked of files) {
        const takenAt = await photoTakenAt(picked);
        const file = await toJpegIfHeic(picked);
        setProgress(file.name);
        const { uploadUrl, key } = await api.post(`${base}/${which}/review/media/upload-url`, { fileName: file.name, contentType: file.type, ...target });
        await putWithProgress(uploadUrl, file, (pct) => setProgress(`${file.name}, ${pct}%`));
        latest = await api.post(`${base}/${which}/review/media`, { key, fileName: file.name, contentType: file.type, sizeBytes: file.size, takenAt, ...target });
      }
      if (latest) onChange(which, latest);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(null);
      setProgress("");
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
        const takenAt = await photoTakenAt(files[i]);
        const file = await toJpegIfHeic(files[i]);
        const label = files.length > 1 ? `${i + 1} of ${files.length}: ` : "";
        setProgress(`${label}${file.name}`);
        const { uploadUrl, key } = await api.post(`${base}/${which}/media/upload-url`, { fileName: file.name, contentType: file.type, itemId });
        await putWithProgress(uploadUrl, file, (pct) => setProgress(`${label}${file.name}, ${pct}%`));
        latest = await api.post(`${base}/${which}/media`, { key, fileName: file.name, contentType: file.type, itemId, sizeBytes: file.size, takenAt });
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
          {which === "tenant-form"
            ? "The law here has the tenant fill in a move-in form. It starts with the same items, room by room, with no conditions: the tenant rates each one and returns it, then you answer it item by item. Your own move-in inspection above stays yours. Until the tenant portal exists, you enter the tenant's answers from the form they return."
            : which === "move-in"
            ? "Walk the home before the tenant moves in: rate each item on Property Specs, room by room, with photos and video. If an earlier tenant's move-out was inspected here, it starts from that."
            : which === "renewal"
              ? "Optional: walk the home with the tenants before renewing, item by item, beside the move-in inspection. Damage you find can be charged to them on a maintenance request for the repair."
              : "Walk the home after the tenant leaves, item by item, beside the move-in inspection."}
        </p>
        {error && <p className="text-red-700">{error}</p>}
        <button type="button" disabled={busy} onClick={start} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
          {busy ? "Starting…" : `Start the ${title.toLowerCase()}`}
        </button>
      </CardFrame>
    );
  }

  const closed = which === "move-out" && Boolean(lease.settlement?.closedAs);
  const given = Boolean(inspection.response?.givenForReviewOn);
  // The tenant's form is theirs once they fill it in the portal (part 5, 2026-12-09).
  const editable = !inspection.frozen && !closed && !given && !(inspection.kind === "TENANT_FORM" && inspection.response?.inPortal);
  const responds = which !== "renewal";
  const rooms = [];
  // Additions from a response show in the response section, not among the rooms.
  for (const item of inspection.items.filter((i) => !i.addedBy)) {
    const last = rooms[rooms.length - 1];
    if (last && last.room === item.room) last.items.push(item);
    else rooms.push({ room: item.room, items: [item] });
  }

  return (
    <CardFrame id={anchor} title={title} left={editable ? inspection.left : 0} alwaysEditable>
      {!editable && (
        <p className="rounded-lg bg-stone-100 px-3 py-2 text-stone-700">
          {closed ? "The move-out settlement is closed; this inspection can't be changed." : inspection.frozen ? (inspection.response?.recordsOnly ? "The signed copy is uploaded; its ratings can't be changed." : "The tenant signed this inspection; its ratings can't be changed.") : which === "tenant-form" ? "The tenant returned it, so their ratings stay as they are." : "It was given for review, so its ratings stay as they are."}
        </p>
      )}
      {/* A visit while the tenants live there (Notifications part 5, 2026-12-12); a move-in is before they do. */}
      {editable && lease.stage === "SIGNED" && (which === "move-out" || which === "renewal") && (
        <Link to={`?${new URLSearchParams({ schedule: "INSPECTION", inspectionId: inspection.id, details: title.toLowerCase() })}#new-notice`} className="block text-sm font-medium text-emerald-700 hover:underline">
          Schedule a visit for this inspection
        </Link>
      )}
      {which === "tenant-form" && editable && <p className="rounded-lg bg-amber-50 px-3 py-2 text-amber-900">These are the tenant's ratings: enter them from the form the tenant returned. Tenants will fill it in themselves once the tenant portal exists.</p>}
      <div className="grid gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">{which === "tenant-form" ? "Date the tenant completed it" : "Date inspected"}</span>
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
          // A room with a disputed item opens, and says so (Taylor, 2026-12-09).
          const disputed = r.items.filter((i) => (i.reviews || []).some((x) => x.verdict === "DISPUTED")).length;
          return (
            <details key={r.room} className="rounded-lg border border-stone-200" open={(editable && left > 0) || disputed > 0}>
              <summary className="flex cursor-pointer items-center gap-2 px-3 py-2 font-medium text-stone-800">
                {r.room}
                {editable && left > 0 ? (
                  <span className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">{left} left</span>
                ) : (
                  <span className="text-xs font-normal text-stone-500">{r.items.length} {r.items.length === 1 ? "item" : "items"}</span>
                )}
                {disputed > 0 && <span className="rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700">{disputed} disputed</span>}
              </summary>
              <div className="space-y-2 px-3 pb-3">
                {r.items.map((item) => (
                  <div key={item.id} className="space-y-1">
                  <ItemRow
                    key={item.id}
                    lease={lease}
                    item={item}
                    editable={editable}
                    moveOut={which === "move-out"}
                    renewal={which === "renewal"}
                    base={base}
                    onWalkCharged={(next) => onChange(which, next)}
                    run={run}
                    upload={upload}
                    uploading={uploading}
                    onCharged={() => {
                      reload();
                      onLeaseChanged?.();
                    }}
                  />
                  {responds && <ItemReviews key={`${item.id}-reviews`} item={item} response={closed ? null : inspection.response} call={run} uploadReview={uploadReview} uploading={uploading} filledBy={inspection.response?.filledBy} />}
                  {responds && <ItemRepair item={item} kind={inspection.kind} propertyId={lease.propertyId} run={run} />}
                  </div>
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
          <span className="whitespace-pre-wrap wrap-anywhere text-stone-800">{inspection.notes || "None"}</span>
        )}
      </label>

      {responds && <ResponsePanel inspection={inspection} propertyId={lease.propertyId} call={run} rooms={rooms.map((r) => r.room)} uploadReview={uploadReview} uploading={uploading} closed={closed} />}

      <Report which={which} base={base} inspection={inspection} editable={editable} onChange={onChange} state={lease.property?.state} />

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
