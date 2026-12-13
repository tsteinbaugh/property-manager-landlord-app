import { useEffect, useRef, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import { Preview } from "./FormalNoticesCard";

// Visits to the home (Notifications part 5, 2026-12-12; backend lib/visits.js,
// routes/visits.routes.js). Schedule a visit with a time window; the app checks
// it against the place's entry rules as you type (warnings, never a block), the
// notice is a formal notice sent on your Send, you can ask the tenants'
// permission, and afterward you record how it went. An emergency entry is
// recorded afterward, with the notice of entry where the law asks for one.
const smallButton = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const primary = "rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50";
const input = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm";
const label = "block text-stone-700";
const STATUS_STYLE = {
  SCHEDULED: "border-sky-200 bg-sky-50 text-sky-800",
  DONE: "border-emerald-200 bg-emerald-50 text-emerald-800",
  REFUSED: "border-red-200 bg-red-50 text-red-800",
  NOT_HOME: "border-stone-200 bg-stone-50 text-stone-700",
  NO_ENTRY: "border-amber-200 bg-amber-50 text-amber-800",
  CANCELLED: "border-stone-200 bg-stone-50 text-stone-500",
};
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};
const blank = { purpose: "REPAIR", details: "", date: "", startTime: "", endTime: "", who: "", tenantShouldBeHome: false, homeReason: "" };

export default function VisitsCard({ lease }) {
  const api = useApi();
  const base = `/api/leases/${lease.id}/visits`;
  const [data, setData] = useState(null);
  const [mode, setMode] = useState(null); // "schedule" | "emergency"
  const [error, setError] = useState(null);
  const [params] = useSearchParams();
  const [prefill, setPrefill] = useState(null);
  // Schedule opens the new visit's notice preview right away (Taylor, 2026-12-12).
  const [justScheduled, setJustScheduled] = useState(null);

  useEffect(() => {
    api
      .get(base)
      .then(setData)
      .catch((e) => setError(e.message));
    // "Schedule a visit" from a repair request or an inspection.
    if (params.get("schedule")) {
      setPrefill({ ...blank, purpose: params.get("schedule"), maintenanceRequestId: params.get("requestId") || undefined, inspectionId: params.get("inspectionId") || undefined, details: params.get("details") || "" });
      setMode("schedule");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lease.id, params.get("schedule"), params.get("requestId"), params.get("inspectionId")]);

  if (!data) return error ? <p className="text-red-700">{error}</p> : null;
  const setVisits = (visits) => setData((d) => ({ ...d, visits }));
  const upcoming = data.visits.filter((v) => v.status === "SCHEDULED").sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`));
  const past = data.visits.filter((v) => v.status !== "SCHEDULED");

  return (
    <CardFrame
      id="visits"
      title="Visits"
      alwaysEditable
      note="Visits to the home. A visit's notice is sent only when you click Send, and kept exactly as sent."
      action={
        !mode && (
          <div className="flex flex-wrap gap-2">
            <button type="button" onClick={() => setMode("schedule")} className={smallButton}>
              Schedule a visit
            </button>
            <button type="button" onClick={() => setMode("emergency")} className={smallButton}>
              Record an emergency entry
            </button>
          </div>
        )
      }
    >
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
      {mode === "schedule" && (
        <VisitForm
          api={api}
          base={base}
          purposes={data.purposes}
          initial={prefill || blank}
          onCancel={() => {
            setMode(null);
            setPrefill(null);
          }}
          onSaved={(visits, visit) => {
            setVisits(visits);
            setMode(null);
            setPrefill(null);
            if (visit) setJustScheduled(visit.id);
          }}
        />
      )}
      {mode === "emergency" && <EmergencyForm api={api} base={base} after={data.after} household={data.household} onCancel={() => setMode(null)} onSaved={(visits) => (setVisits(visits), setMode(null))} />}
      {!data.visits.length && !mode && <p className="text-stone-500">No visits yet.</p>}
      {upcoming.length > 0 && (
        <ul className="space-y-3">
          {upcoming.map((v) => (
            <Visit key={v.id} v={v} data={data} api={api} base={base} onChange={setVisits} openNotice={v.id === justScheduled} />
          ))}
        </ul>
      )}
      {past.length > 0 && (
        <div className="space-y-2">
          <p className="font-medium text-stone-700">Past and cancelled</p>
          <ul className="space-y-3">
            {past.map((v) => (
              <Visit key={v.id} v={v} data={data} api={api} base={base} onChange={setVisits} />
            ))}
          </ul>
        </div>
      )}
    </CardFrame>
  );
}

// The check as the form is filled in: the notice the law asks for, the earliest
// lawful start, warnings and the place's lines.
function Check({ guide }) {
  const [open, setOpen] = useState(false);
  if (!guide) return null;
  return (
    <div className="space-y-2">
      {guide.notice && (
        <p className="text-stone-700">
          Notice: {guide.notice.words}.{!guide.short && ` Sent now, the earliest start is ${guide.notice.earliestWords.replace(/\.$/, "")}.`}
        </p>
      )}
      {guide.warnings?.length > 0 && (
        <ul className="list-disc space-y-1 rounded-lg border border-amber-200 bg-amber-50 py-2 pl-8 pr-3 text-amber-800">
          {guide.warnings.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
      )}
      {guide.permission?.required && <p className="text-amber-800">{guide.permission.why} Ask the tenants' permission for this visit.</p>}
      {!guide.permission?.required && guide.permission?.offered && <p className="text-stone-600">The tenants can agree to this time: after saving, use Ask for permission.</p>}
      {guide.lines?.length > 0 && (
        <div>
          <button type="button" onClick={() => setOpen(!open)} className="text-sm text-emerald-700 hover:underline">
            {open ? "Hide" : "What the law here says"}
          </button>
          {open && (
            <ul className="mt-1 list-disc space-y-1 pl-6 text-stone-600">
              {guide.lines.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}

function VisitForm({ api, base, purposes, initial, onCancel, onSaved, visitId }) {
  const [f, setF] = useState(initial);
  const [guide, setGuide] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const timer = useRef(null);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));

  useEffect(() => {
    clearTimeout(timer.current);
    if (!f.date || !f.startTime) return setGuide(null);
    timer.current = setTimeout(() => {
      api
        .post(`${base}/check`, { purpose: f.purpose, date: f.date, startTime: f.startTime, endTime: f.endTime })
        .then(setGuide)
        .catch(() => setGuide(null));
    }, 300);
    return () => clearTimeout(timer.current);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f.purpose, f.date, f.startTime, f.endTime]);

  async function save() {
    setBusy(true);
    setError(null);
    try {
      const r = visitId ? await api.patch(`${base}/${visitId}`, f) : await api.post(base, f);
      onSaved(r.visits, visitId ? null : r.visit);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="space-y-3 rounded-lg border border-stone-200 p-3">
      <div className="flex flex-wrap gap-3">
        <label className={label}>
          What for
          <select value={f.purpose} onChange={set("purpose")} className={`${input} mt-1 block`}>
            {purposes.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label[0].toUpperCase() + p.label.slice(1)}
              </option>
            ))}
          </select>
        </label>
        <label className={`${label} min-w-0 flex-1`}>
          In a few words (the tenant sees this)
          <input value={f.details || ""} onChange={set("details")} className={`${input} mt-1 block w-full`} />
        </label>
      </div>
      <div className="flex flex-wrap gap-3">
        <label className={label}>
          Day
          <input type="date" value={f.date} onChange={set("date")} className={`${input} mt-1 block`} />
        </label>
        <label className={label}>
          Arriving between
          <input type="time" value={f.startTime || ""} onChange={set("startTime")} className={`${input} mt-1 block`} />
        </label>
        <label className={label}>
          and
          <input type="time" value={f.endTime || ""} onChange={set("endTime")} className={`${input} mt-1 block`} />
        </label>
      </div>
      <p className="text-xs text-stone-500">The notice says they'll arrive in this window and stay as long as the visit takes.</p>
      <label className={label}>
        Who is coming (the notice names them)
        <input value={f.who || ""} onChange={set("who")} className={`${input} mt-1 block w-full sm:w-96`} />
      </label>
      <label className="flex items-center gap-2 text-stone-700">
        <input type="checkbox" checked={Boolean(f.tenantShouldBeHome)} onChange={set("tenantShouldBeHome")} className="h-4 w-4" />
        The tenant should be home
      </label>
      {f.tenantShouldBeHome && (
        <label className={label}>
          Why (optional; the notice says it)
          <input value={f.homeReason || ""} onChange={set("homeReason")} placeholder="To show you the problem, or to let in someone without a key" className={`${input} mt-1 block w-full sm:w-96`} />
        </label>
      )}
      <Check guide={guide} />
      {error && <p className="text-red-700">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={busy} onClick={save} className={primary}>
          {visitId ? "Save" : "Schedule"}
        </button>
        <button type="button" onClick={onCancel} className={smallButton}>
          Cancel
        </button>
      </div>
    </div>
  );
}

function EmergencyForm({ api, base, after, household, onCancel, onSaved }) {
  const [f, setF] = useState({ date: today(), startTime: "", endTime: "", what: "", who: "", note: "", present: [], presentOthers: "" });
  const [error, setError] = useState(null);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  async function save() {
    setError(null);
    try {
      onSaved((await api.post(`${base}/emergency`, f)).visits);
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <div className="space-y-3 rounded-lg border border-stone-200 p-3">
      <p className="text-stone-600">Recorded after the fact: when you went in and left, what the emergency was, who was there and what was done.</p>
      {after?.required && <p className="text-amber-800">{after.text}</p>}
      <div className="flex flex-wrap gap-3">
        <label className={label}>
          Day
          <input type="date" value={f.date} max={today()} onChange={set("date")} className={`${input} mt-1 block`} />
        </label>
        <label className={label}>
          Went in at
          <input type="time" value={f.startTime} onChange={set("startTime")} className={`${input} mt-1 block`} />
        </label>
        <label className={label}>
          Left at
          <input type="time" value={f.endTime} onChange={set("endTime")} className={`${input} mt-1 block`} />
        </label>
      </div>
      <label className={label}>
        What the emergency was
        <input value={f.what} onChange={set("what")} className={`${input} mt-1 block w-full`} />
      </label>
      <label className={label}>
        Who went in
        <input value={f.who} onChange={set("who")} className={`${input} mt-1 block w-full sm:w-96`} />
      </label>
      <Presence household={household} value={f} onChange={(x) => setF((y) => ({ ...y, ...x }))} />
      <label className={label}>
        What was done
        <textarea rows={2} value={f.note} onChange={set("note")} className={`${input} mt-1 block w-full`} />
      </label>
      {error && <p className="text-red-700">{error}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="button" onClick={save} className={primary}>
          Save
        </button>
        <button type="button" onClick={onCancel} className={smallButton}>
          Cancel
        </button>
      </div>
    </div>
  );
}

// Who was there (Taylor, 2026-12-12: a record in case of a later dispute): the
// tenants and occupants on file, ticked, and anyone else in words.
function Presence({ household = [], value, onChange }) {
  const toggle = (name) => onChange({ present: value.present.includes(name) ? value.present.filter((n) => n !== name) : [...value.present, name] });
  return (
    <fieldset className="space-y-1">
      <legend className="text-stone-700">Who was there</legend>
      {household.map((h) => (
        <label key={`${h.kind}:${h.name}`} className="flex items-center gap-2 text-stone-700">
          <input type="checkbox" checked={value.present.includes(h.name)} onChange={() => toggle(h.name)} className="h-4 w-4" />
          {h.name} <span className="text-xs text-stone-500">({h.kind.toLowerCase()})</span>
        </label>
      ))}
      <label className={`${label} pt-1`}>
        Anyone else
        <input value={value.presentOthers} onChange={(e) => onChange({ presentOthers: e.target.value })} className={`${input} mt-1 block w-full sm:w-96`} />
      </label>
    </fieldset>
  );
}

const timeWords = (hhmm) => {
  if (!hhmm) return "";
  const [h, m] = hhmm.split(":").map(Number);
  if (h === 12 && m === 0) return "noon";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "a.m." : "p.m."}`;
};

function Visit({ v, data, api, base, onChange, openNotice = false }) {
  const [panel, setPanel] = useState(null); // "edit" | "notice" | "outcome" | "cancel" | "after" | "paper"
  const [draft, setDraft] = useState(null);
  const [note, setNote] = useState("");
  const [outcome, setOutcome] = useState({ status: "DONE", who: v.who || "", note: "", refusedByTenantId: "", actualStart: "", actualEnd: "", present: [], presentOthers: "" });
  const [paper, setPaper] = useState({ tenantId: "", kind: "AGREE" });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  async function run(fn) {
    setBusy(true);
    setError(null);
    try {
      await fn();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  const done = (r) => {
    onChange(r.visits);
    setPanel(null);
    setDraft(null);
    setNote("");
  };
  const scheduled = v.status === "SCHEDULED";
  useEffect(() => {
    if (openNotice && scheduled && !v.noticeSentAt) run(async () => (setDraft(await api.post(`${base}/${v.id}/notice/preview`, {})), setPanel("notice")));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [openNotice]);
  const openAsks = v.responses.filter((r) => ["RESCHEDULE", "REFUSE", "DECLINE"].includes(r.kind) && !r.answeredAt);
  const afterSent = v.notices.some((n) => n.kind === "VISIT_AFTER");

  return (
    <li className="space-y-2 rounded-lg border border-stone-200 px-3 py-2">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-medium text-stone-800">
            {v.emergency ? "Emergency entry" : v.purposeLabel[0].toUpperCase() + v.purposeLabel.slice(1)}
            {v.emergency ? `: ${v.emergencyWhat}` : v.details ? `: ${v.details}` : ""}
          </p>
          <p className="text-stone-600">
            {v.when}
            {v.who && !v.emergency ? ` · ${v.who}` : ""}
          </p>
          {v.tenantShouldBeHome && <p className="text-stone-600">The tenant should be home{v.homeReason ? `: ${v.homeReason}` : ""}.</p>}
          {v.wantsHome.length > 0 && <p className="text-sky-800">{v.wantsHome.join(", ")} asked to be home for this visit.</p>}
        </div>
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLE[v.status]}`}>{v.status === "SCHEDULED" ? "Scheduled" : v.status === "CANCELLED" ? "Cancelled" : v.outcomeLabel}</span>
      </div>

      {scheduled && (
        <>
          {v.noticeSentAt ? (
            <p className="text-emerald-700">Notice sent {new Date(v.noticeSentAt).toLocaleString()} (delivery under Notices sent).</p>
          ) : v.noticeOutdated ? (
            <p className="text-amber-800">The notice sent was for the earlier time: send a new one.</p>
          ) : (
            <p className="text-amber-800">Notice not sent yet.</p>
          )}
          {v.guide?.notice && <p className="text-stone-600">Notice: {v.guide.notice.words}.</p>}
          {v.guide?.warnings?.length > 0 && (
            <ul className="list-disc space-y-1 rounded-lg border border-amber-200 bg-amber-50 py-2 pl-8 pr-3 text-amber-800">
              {v.guide.warnings.map((w, i) => (
                <li key={i}>{w}</li>
              ))}
            </ul>
          )}
          {v.guide?.permission?.required && !v.permissionAskedAt && <p className="text-amber-800">{v.guide.permission.why}</p>}
          {v.permission && (
            <div className="text-stone-700">
              <p>Permission asked {new Date(v.permissionAskedAt).toLocaleDateString()}:</p>
              <ul className="pl-4">
                {v.permission.map((p) => (
                  <li key={p.tenantId} className={p.answer === "AGREE" ? "text-emerald-700" : p.answer === "DECLINE" ? "text-red-700" : "text-stone-500"}>
                    {p.name}: {p.answer === "AGREE" ? "agreed" : p.answer === "DECLINE" ? "declined" : "no answer yet"}
                  </li>
                ))}
              </ul>
            </div>
          )}
          {openAsks.map((r) => (
            <div key={r.id} className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900">
              <p>
                {r.name} {r.kind === "RESCHEDULE" ? "asked to reschedule" : r.kind === "REFUSE" ? "refused this entry" : "declined"}
                {r.note ? `: "${r.note}"` : "."}
              </p>
              <div className="mt-1 flex flex-wrap gap-2">
                <button type="button" onClick={() => setPanel("edit")} className={smallButton}>
                  Move the visit
                </button>
                <button type="button" disabled={busy} onClick={() => run(async () => done(await api.post(`${base}/${v.id}/responses/${r.id}/answered`, {})))} className={smallButton}>
                  Mark answered
                </button>
              </div>
            </div>
          ))}
          {!panel && (
            <div className="flex flex-wrap gap-2">
              <button type="button" disabled={busy} onClick={() => run(async () => (setDraft(await api.post(`${base}/${v.id}/notice/preview`, {})), setPanel("notice")))} className={smallButton}>
                {v.noticeSentAt ? "Send the notice again" : "Preview the notice"}
              </button>
              {(v.guide?.permission?.offered || v.guide?.permission?.required) && (
                <button type="button" disabled={busy} onClick={() => run(async () => done(await api.post(`${base}/${v.id}/ask-permission`, {})))} className={smallButton}>
                  {v.permissionAskedAt ? "Ask for permission again" : "Ask for permission"}
                </button>
              )}
              {v.permissionAskedAt && (
                <button type="button" onClick={() => setPanel("paper")} className={smallButton}>
                  Record an answer given on paper
                </button>
              )}
              <button type="button" onClick={() => setPanel("edit")} className={smallButton}>
                Edit
              </button>
              <button type="button" onClick={() => setPanel("outcome")} className={smallButton}>
                Record visit
              </button>
              <button type="button" onClick={() => setPanel("cancel")} className={smallButton}>
                Cancel the visit
              </button>
            </div>
          )}
        </>
      )}

      {!scheduled && v.status !== "CANCELLED" && (
        <div className="text-stone-700">
          {v.outcomeWho && <p>Who went in: {v.outcomeWho}</p>}
          {v.actualStart && (
            <p>
              {v.status === "DONE" ? "Went in" : "Arrived"} at {timeWords(v.actualStart)}
              {v.actualEnd ? `, left at ${timeWords(v.actualEnd)}` : ""}
            </p>
          )}
          {v.status !== "NOT_HOME" && (v.present?.length > 0 || v.presentOthers) && <p>Who was there: {[...(v.present || []), v.presentOthers].filter(Boolean).join(", ")}</p>}
          {v.refusedBy && <p>Refused by: {v.refusedBy}</p>}
          {v.outcomeNote && <p>{v.emergency || v.status === "DONE" ? "What was done" : "Notes"}: {v.outcomeNote}</p>}
          {v.refusal?.length > 0 && (
            <ul className="mt-1 list-disc space-y-1 rounded-lg border border-stone-200 bg-stone-50 py-2 pl-8 pr-3 text-stone-700">
              {v.refusal.map((l, i) => (
                <li key={i}>{l}</li>
              ))}
            </ul>
          )}
        </div>
      )}

      {v.emergency && (
        <div className="space-y-2">
          {v.after?.required && <p className={afterSent ? "text-stone-600" : "text-amber-800"}>{v.after.text}</p>}
          {afterSent ? (
            <p className="text-emerald-700">Notice of entry sent (under Notices sent{v.after?.leaveInside ? "; print its PDF to leave inside" : ""}).</p>
          ) : (
            !panel && (
              <button type="button" disabled={busy} onClick={() => run(async () => (setDraft(await api.post(`${base}/${v.id}/after-notice/preview`, {})), setPanel("after")))} className={smallButton}>
                {v.after?.required ? "Preview the notice of entry" : "Send the tenants a notice of entry (optional)"}
              </button>
            )
          )}
        </div>
      )}

      {panel === "edit" && (
        <VisitForm api={api} base={base} purposes={data.purposes} visitId={v.id} initial={{ purpose: v.purpose, details: v.details || "", date: v.date, startTime: v.startTime || "", endTime: v.endTime || "", who: v.who || "", tenantShouldBeHome: v.tenantShouldBeHome, homeReason: v.homeReason || "" }} onCancel={() => setPanel(null)} onSaved={(visits) => (onChange(visits), setPanel(null))} />
      )}
      {(panel === "notice" || panel === "after") && draft && (
        <div className="space-y-3 rounded-lg border border-stone-200 p-3">
          <Preview
            draft={note.trim() ? { ...draft, paragraphs: [...draft.paragraphs, note.trim()] } : draft}
            busy={busy}
            onSend={() => run(async () => done(await api.post(`${base}/${v.id}/${panel === "after" ? "after-notice" : "notice"}`, { note })))}
            afterText={
              <label className={label}>
                Additional notes (optional; added to the notice as you type)
                <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} className={`${input} mt-1 block w-full`} />
              </label>
            }
            actions={
              <>
                <button type="button" onClick={() => (setPanel(null), setDraft(null), setNote(""))} className={smallButton}>
                  Cancel
                </button>
                {panel === "notice" && (v.guide?.short || v.guide?.permission?.required) && (
                  <button type="button" disabled={busy} onClick={() => run(async () => done(await api.post(`${base}/${v.id}/ask-permission`, {})))} className={smallButton}>
                    Ask for permission instead
                  </button>
                )}
              </>
            }
          />
        </div>
      )}
      {panel === "paper" && (
        <div className="flex flex-wrap items-end gap-2">
          <select value={paper.tenantId} onChange={(e) => setPaper((p) => ({ ...p, tenantId: e.target.value }))} className={input} aria-label="Tenant">
            <option value="">Tenant...</option>
            {data.tenants.map((t) => (
              <option key={t.id} value={t.id}>
                {t.name}
              </option>
            ))}
          </select>
          <select value={paper.kind} onChange={(e) => setPaper((p) => ({ ...p, kind: e.target.value }))} className={input} aria-label="Answer">
            <option value="AGREE">Agreed</option>
            <option value="DECLINE">Declined</option>
          </select>
          <button type="button" disabled={!paper.tenantId || busy} onClick={() => run(async () => done(await api.post(`${base}/${v.id}/paper-answer`, paper)))} className={smallButton}>
            Save
          </button>
          <button type="button" onClick={() => setPanel(null)} className={smallButton}>
            Cancel
          </button>
        </div>
      )}
      {panel === "outcome" && (
        <div className="space-y-2 rounded-lg border border-stone-200 p-3">
          <label className={label}>
            How it went
            <select value={outcome.status} onChange={(e) => setOutcome((o) => ({ ...o, status: e.target.value }))} className={`${input} mt-1 block`}>
              {data.outcomes.map((o) => (
                <option key={o.key} value={o.key}>
                  {o.label}
                </option>
              ))}
            </select>
          </label>
          {outcome.status === "DONE" && (
            <label className={label}>
              Who went in
              <input value={outcome.who} onChange={(e) => setOutcome((o) => ({ ...o, who: e.target.value }))} className={`${input} mt-1 block w-full sm:w-96`} />
            </label>
          )}
          {outcome.status === "REFUSED" && (
            <label className={label}>
              Who refused
              <select value={outcome.refusedByTenantId} onChange={(e) => setOutcome((o) => ({ ...o, refusedByTenantId: e.target.value }))} className={`${input} mt-1 block`}>
                <option value="">Not sure</option>
                {data.tenants.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.name}
                  </option>
                ))}
              </select>
            </label>
          )}
          <div className="flex flex-wrap gap-3">
            <label className={label}>
              {outcome.status === "DONE" ? "Went in at" : "Arrived at"}
              <input type="time" value={outcome.actualStart} onChange={(e) => setOutcome((o) => ({ ...o, actualStart: e.target.value }))} className={`${input} mt-1 block`} />
            </label>
            {outcome.status === "DONE" && (
              <label className={label}>
                Left at
                <input type="time" value={outcome.actualEnd} onChange={(e) => setOutcome((o) => ({ ...o, actualEnd: e.target.value }))} className={`${input} mt-1 block`} />
              </label>
            )}
          </div>
          {outcome.status !== "NOT_HOME" && <Presence household={data.household} value={outcome} onChange={(x) => setOutcome((o) => ({ ...o, ...x }))} />}
          <label className={label}>
            {outcome.status === "DONE" ? "What was done (the tenant sees this)" : outcome.status === "REFUSED" ? "When, and any reason they gave" : outcome.status === "NO_ENTRY" ? "Why you couldn't get in" : "Notes (optional)"}
            <textarea rows={2} value={outcome.note} onChange={(e) => setOutcome((o) => ({ ...o, note: e.target.value }))} className={`${input} mt-1 block w-full`} />
          </label>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={busy} onClick={() => run(async () => done(await api.post(`${base}/${v.id}/outcome`, outcome)))} className={primary}>
              Save
            </button>
            <button type="button" onClick={() => setPanel(null)} className={smallButton}>
              Cancel
            </button>
          </div>
        </div>
      )}
      {panel === "cancel" && (
        <div className="flex flex-wrap items-center gap-2 text-stone-700">
          <span>Cancel this visit?{v.noticeSentAt || v.permissionAskedAt ? " The tenants are told." : ""}</span>
          <button type="button" disabled={busy} onClick={() => run(async () => done(await api.post(`${base}/${v.id}/cancel`, {})))} className={smallButton}>
            Yes, cancel it
          </button>
          <button type="button" onClick={() => setPanel(null)} className={smallButton}>
            No
          </button>
        </div>
      )}
      {error && <p className="text-red-700">{error}</p>}
    </li>
  );
}
