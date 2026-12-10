import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import PortalLayout from "./PortalLayout";
import YesNo from "../components/YesNo";
import { formatDay } from "../lib/dates";

// Repair requests (tenant portal part 4, 2026-12-09): what's wrong, where, how
// urgent, photos, and whether someone may come in. Each request's status
// shows as the landlord moves it along. The portal is never the only way to
// ask, and an emergency is a phone call first.
const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm";
const primary = "rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50";
const secondary = "rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50";
const link = "text-sm font-medium text-emerald-800 hover:underline";
const URGENCY = [
  ["EMERGENCY", "Emergency", "Danger to people or the home right now: no heat in freezing weather, flooding, a gas smell, sparking wires, no way to lock the door."],
  ["URGENT", "Urgent", "Needs fixing in a day or two: no hot water, a toilet that won't work (and no other), a broken fridge."],
  ["ROUTINE", "Routine", "Can wait for a normal visit: a dripping faucet, a stuck window, a loose handle."],
];
const URGENCY_LABEL = Object.fromEntries(URGENCY.map(([v, l]) => [v, l]));
const STATUS = { OPEN: "Received", IN_PROGRESS: "Being worked on", CLOSED: "Done" };
const STATUS_STYLE = { OPEN: "bg-amber-50 text-amber-800", IN_PROGRESS: "bg-sky-50 text-sky-800", CLOSED: "bg-stone-100 text-stone-600" };
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];

function Card({ title, note, children }) {
  return (
    <section className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
      <h2 className="text-base font-semibold text-stone-900">{title}</h2>
      {note && <p className="text-stone-600">{note}</p>}
      {children}
    </section>
  );
}

function EmergencyNote({ d }) {
  return (
    <div className="space-y-1 rounded-lg border border-red-200 bg-red-50 p-3 text-red-900">
      <p className="font-semibold">In an emergency, call first.</p>
      <p>If anyone is in danger, or there's a fire or a gas smell, leave and call 911.</p>
      {d.emergencyPhone ? (
        <p>
          Then call the landlord's emergency line:{" "}
          <a href={`tel:${d.emergencyPhone}`} className="font-semibold underline">
            {d.emergencyPhone}
          </a>
          .
        </p>
      ) : (
        <p>Then call your landlord. A request here may not be seen right away.</p>
      )}
    </div>
  );
}

const blank = { title: "", location: "", description: "", urgency: null, entryAllowed: null, entryTimes: "" };

function NewRequest({ d, api, base, onSent }) {
  const [f, setF] = useState(blank);
  const [photos, setPhotos] = useState([]);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const set = (patch) => setF({ ...f, ...patch });

  async function send(e) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { repair } = await api.post(`${base}/repairs`, { ...f, today: new Date().toLocaleDateString("en-CA") });
      // Photos go up once the request exists; a failed photo doesn't undo the request.
      const failed = [];
      for (const file of photos) {
        try {
          const { uploadUrl, key } = await api.post(`${base}/repairs/${repair.id}/photos/upload-url`, { fileName: file.name, contentType: file.type });
          const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
          if (!put.ok) throw new Error();
          await api.post(`${base}/repairs/${repair.id}/photos/confirm`, { key, fileName: file.name });
        } catch {
          failed.push(file.name);
        }
      }
      setF(blank);
      setPhotos([]);
      onSent(failed);
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <Card title="Ask for a repair" note="You can also ask your landlord the usual way: this is one more way, not the only one.">
      <form onSubmit={send} className="space-y-4">
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">What needs fixing?</span>
          <input value={f.title} onChange={(e) => set({ title: e.target.value })} className={input} maxLength={200} required />
        </label>
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">Where is it?</span>
          <span className="mb-1 block text-xs text-stone-500">The room or spot, so whoever comes can find it.</span>
          <input value={f.location} onChange={(e) => set({ location: e.target.value })} className={input} maxLength={200} />
        </label>
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">Tell us more (optional)</span>
          <span className="mb-1 block text-xs text-stone-500">When it started, what you've noticed, anything you've tried.</span>
          <textarea rows={3} value={f.description} onChange={(e) => set({ description: e.target.value })} className={input} maxLength={4000} />
        </label>
        <fieldset className="space-y-2">
          <legend className="mb-1 font-medium text-stone-700">How urgent is it?</legend>
          {URGENCY.map(([value, label, help]) => (
            <label key={value} className="flex items-start gap-2">
              <input type="radio" name="urgency" checked={f.urgency === value} onChange={() => set({ urgency: value })} className="mt-1" />
              <span>
                <span className="font-medium text-stone-800">{label}</span>
                <span className="block text-xs text-stone-500">{help}</span>
              </span>
            </label>
          ))}
        </fieldset>
        {f.urgency === "EMERGENCY" && <EmergencyNote d={d} />}
        <div className="space-y-2">
          <p className="font-medium text-stone-700">May the landlord or a repair person come in to fix it if you're not home?</p>
          <YesNo name="entry" value={f.entryAllowed} onChange={(v) => set({ entryAllowed: v })} />
          {f.entryAllowed === true && (
            <label className="block">
              <span className="mb-1 block text-xs text-stone-500">Best days and times, and anything they should know (a pet inside, a code).</span>
              <textarea rows={2} value={f.entryTimes} onChange={(e) => set({ entryTimes: e.target.value })} className={input} maxLength={1000} />
            </label>
          )}
        </div>
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">Photos (optional)</span>
          <input
            type="file"
            accept={PHOTO_TYPES.join(",")}
            multiple
            onChange={(e) => {
              const files = [...e.target.files];
              const bad = files.filter((x) => !PHOTO_TYPES.includes(x.type));
              setError(bad.length ? `Only JPEG, PNG or WebP photos: ${bad.map((x) => x.name).join(", ")}` : null);
              setPhotos(files.filter((x) => PHOTO_TYPES.includes(x.type)).slice(0, 10));
            }}
            className="block w-full text-sm"
          />
          {photos.length > 0 && <span className="mt-1 block text-xs text-stone-500">{photos.length} photo{photos.length === 1 ? "" : "s"} ready to send.</span>}
        </label>
        {error && <p className="text-sm text-red-700">{error}</p>}
        <button type="submit" disabled={busy || !f.title.trim() || !f.urgency} className={primary}>
          {busy ? "Sending..." : "Send to the landlord"}
        </button>
      </form>
    </Card>
  );
}

function RepairItem({ r, api, base }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(null);
  async function openPhoto(p) {
    try {
      const { url } = await api.get(`${base}/repairs/${r.id}/photos/${p.id}`);
      window.open(url, "_blank", "noopener,noreferrer");
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <div className="rounded-lg border border-stone-200 p-3">
      <button type="button" onClick={() => setOpen(!open)} className="flex w-full flex-wrap items-center justify-between gap-2 text-left">
        <span className="min-w-0 font-medium text-stone-900 [overflow-wrap:anywhere]">{r.title}</span>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLE[r.status]}`}>{STATUS[r.status]}</span>
      </button>
      <p className="text-xs text-stone-500">
        Sent {formatDay(r.sentOn)}
        {r.location ? ` · ${r.location}` : ""} · {URGENCY_LABEL[r.urgency] || ""}
      </p>
      {open && (
        <div className="mt-2 space-y-2 border-t border-stone-100 pt-2 text-stone-700">
          {r.description && <p className="whitespace-pre-line [overflow-wrap:anywhere]">{r.description}</p>}
          <p>
            Come in to fix it: {r.entryAllowed === true ? "Yes" : r.entryAllowed === false ? "No" : "Not answered"}
            {r.entryAllowed === true && r.entryTimes ? `. ${r.entryTimes}` : ""}
          </p>
          {r.photos.length > 0 && (
            <div className="flex flex-wrap gap-2">
              {r.photos.map((p) => (
                <button key={p.id} type="button" onClick={() => openPhoto(p)} className={`${secondary} max-w-full truncate px-2 py-1 text-xs`}>
                  {p.fileName}
                </button>
              ))}
            </div>
          )}
          <ul className="space-y-0.5 text-xs text-stone-500">
            {r.history.map((h, i) => (
              <li key={i}>
                {STATUS[h.status]}: {new Date(h.on).toLocaleDateString()}
              </li>
            ))}
          </ul>
          {error && <p className="text-sm text-red-700">{error}</p>}
        </div>
      )}
    </div>
  );
}

export default function RepairsPage() {
  const { accessId } = useParams();
  const api = useApi();
  const base = `/api/portal/rentals/${accessId}`;
  const [d, setD] = useState(null);
  const [error, setError] = useState(null);
  const [sent, setSent] = useState(null);
  const load = () => api.get(`${base}/repairs`).then(setD).catch((e) => setError(e.message));

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessId]);

  if (!d) return <PortalLayout>{error ? <p className="text-sm text-red-700">{error}</p> : <p className="text-sm text-stone-500">Loading...</p>}</PortalLayout>;
  const open = d.repairs.filter((r) => r.status !== "CLOSED");
  const done = d.repairs.filter((r) => r.status === "CLOSED");

  return (
    <PortalLayout>
      <Link to={`/portal/rentals/${accessId}`} className={link}>
        ← Back to the rental
      </Link>
      <h1 className="text-xl font-semibold text-stone-900">Repairs</h1>
      {sent && <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{sent}</p>}
      {d.canAsk ? (
        <NewRequest
          d={d}
          api={api}
          base={base}
          onSent={(failed) => {
            setSent(failed.length ? `Sent. These photos didn't go through: ${failed.join(", ")}.` : "Sent to the landlord. Its status shows below.");
            load();
          }}
        />
      ) : (
        <Card title="Ask for a repair">
          <p className="text-stone-700">Repair requests here are for a current lease. Contact your landlord directly.</p>
        </Card>
      )}
      {d.repairContact && (
        <p className="text-sm text-stone-600">
          For repairs, the landlord also lists: <span className="font-medium text-stone-800">{d.repairContact}</span>
        </p>
      )}
      <Card title="Your requests">
        {d.repairs.length === 0 && <p className="text-stone-600">Nothing sent yet.</p>}
        {open.map((r) => (
          <RepairItem key={r.id} r={r} api={api} base={base} />
        ))}
        {done.length > 0 && (
          <>
            <p className="pt-1 font-medium text-stone-700">Done</p>
            {done.map((r) => (
              <RepairItem key={r.id} r={r} api={api} base={base} />
            ))}
          </>
        )}
      </Card>
    </PortalLayout>
  );
}
