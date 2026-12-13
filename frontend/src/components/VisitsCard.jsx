import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import { Preview } from "./FormalNoticesCard";
import YesNo from "./YesNo";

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

// Visits (Taylor, 2026-12-12). On the lease page: the Visits card (schedule,
// emergency entry, what's coming up) and below it a folded Visits log of past
// and cancelled visits. Inside a repair request (`request`): that request's
// visits, scheduled for it. The app works out each visit's lease from its day;
// with none the property is vacant then: no notice, no tenants.
export default function VisitsCard({ lease = null, request = null, onRequestChange = null }) {
  const api = useApi();
  const base = lease ? `/api/leases/${lease.id}/visits` : `/api/properties/${request.propertyId}/visits`;
  const [data, setData] = useState(null);
  const [mode, setMode] = useState(null); // "schedule" | "emergency"
  const [error, setError] = useState(null);
  const [params] = useSearchParams();
  const [prefill, setPrefill] = useState(null);
  const [logOpen, setLogOpen] = useState(false);
  // Schedule opens the new visit's notice preview right away (Taylor, 2026-12-12).
  const [justScheduled, setJustScheduled] = useState(null);

  useEffect(() => {
    api
      .get(base)
      .then(setData)
      .catch((e) => setError(e.message));
    // "Schedule a visit" from an inspection.
    if (lease && params.get("schedule")) {
      setPrefill({ ...blank, purpose: params.get("schedule"), maintenanceRequestId: params.get("requestId") || "", inspectionId: params.get("inspectionId") || undefined, details: params.get("details") || "" });
      setMode("schedule");
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base, params.get("schedule"), params.get("requestId"), params.get("inspectionId")]);

  if (!data) return error ? <p className="text-red-700">{error}</p> : null;
  const setVisits = (visits) => setData((d) => ({ ...d, visits }));
  const mine = request ? data.visits.filter((v) => v.request?.id === request.id) : data.visits;
  const upcoming = mine.filter((v) => v.status === "SCHEDULED").sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`));
  const past = mine.filter((v) => v.status !== "SCHEDULED");
  const ctx = { api, base, data, lease, request, propertyId: lease ? lease.propertyId : request.propertyId, onRequestChange };
  const start = request ? { ...blank, maintenanceRequestId: request.id, details: request.title || "" } : blank;

  const buttons = !mode && (
    <div className="flex flex-wrap gap-2">
      <button type="button" onClick={() => setMode("schedule")} className={smallButton}>
        Schedule a visit
      </button>
      <button type="button" onClick={() => setMode("emergency")} className={smallButton}>
        Record an emergency entry
      </button>
    </div>
  );
  const forms = (
    <>
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
      {mode === "schedule" && (
        <VisitForm
          ctx={ctx}
          initial={prefill || start}
          onCancel={() => {
            setMode(null);
            setPrefill(null);
          }}
          onSaved={(visits, visit) => {
            setVisits(visits);
            setMode(null);
            setPrefill(null);
            if (visit && !visit.vacant) setJustScheduled(visit.id);
          }}
        />
      )}
      {mode === "emergency" && <EmergencyForm ctx={ctx} onCancel={() => setMode(null)} onSaved={(visits) => (setVisits(visits), setMode(null))} />}
    </>
  );
  const list = (visits) => (
    <ul className="space-y-3">
      {visits.map((v) => (
        <Visit key={v.id} v={v} ctx={ctx} onChange={setVisits} openNotice={v.id === justScheduled} />
      ))}
    </ul>
  );

  // Inside a repair request: one plain section.
  if (request)
    return (
      <section className="space-y-3 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="text-xs font-semibold text-stone-600">Visits for this job</p>
          {buttons}
        </div>
        {forms}
        {!mine.length && !mode && <p className="text-stone-500">No visits yet.</p>}
        {upcoming.length > 0 && list(upcoming)}
        {past.length > 0 && (
          <div className="space-y-2">
            <p className="font-medium text-stone-700">Past and cancelled</p>
            {list(past)}
          </div>
        )}
      </section>
    );

  return (
    <>
      <CardFrame id="visits" title="Visits" alwaysEditable note="Visits to the home. A visit's notice is sent only when you click Send, and kept exactly as sent." action={buttons}>
        {forms}
        {!upcoming.length && !mode && <p className="text-stone-500">No visits scheduled.</p>}
        {upcoming.length > 0 && list(upcoming)}
      </CardFrame>
      <CardFrame
        id="visits-log"
        title="Visits log"
        alwaysEditable
        action={
          past.length > 0 && (
            <button type="button" onClick={() => setLogOpen(!logOpen)} className={smallButton}>
              {logOpen ? "Hide" : "Show"}
            </button>
          )
        }
      >
        {!past.length ? (
          <p className="text-stone-500">No past visits yet.</p>
        ) : logOpen ? (
          list(past)
        ) : (
          <p className="text-stone-600">
            {past.length} past or cancelled visit{past.length === 1 ? "" : "s"}, repair visits included.
          </p>
        )}
      </CardFrame>
    </>
  );
}

// Whether the property is vacant on a day, and who lives there then (the
// server works it out from the signed leases): { vacant, outsideLease, household, after }.
function useDay(ctx, f) {
  const [day, setDay] = useState(null);
  useEffect(() => {
    if (!f.date) return setDay(null);
    let cancelled = false;
    ctx.api
      .post(`${ctx.base}/check`, { date: f.date, purpose: f.purpose })
      .then((d) => !cancelled && setDay(d))
      .catch(() => !cancelled && setDay(null));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [f.date]);
  return day;
}

// Which repair request a visit is for: one of the property's open requests,
// or a new one (its title), or, where allowed, none.
function RequestPick({ ctx, value, onChange, optional = false }) {
  const opts = ctx.data.openRequests || [];
  const v = value.newTitle != null ? "__new" : value.maintenanceRequestId || "";
  return (
    <div className="space-y-2">
      <label className={label}>
        Repair request{optional ? " (optional)" : ""}
        <select
          value={v}
          onChange={(e) => onChange(e.target.value === "__new" ? { maintenanceRequestId: "", newTitle: "" } : { maintenanceRequestId: e.target.value, newTitle: null })}
          className={`${input} mt-1 block w-full sm:w-96`}
        >
          <option value="">{optional ? "None" : "Pick one..."}</option>
          {opts.map((r) => (
            <option key={r.id} value={r.id}>
              {r.title}
            </option>
          ))}
          <option value="__new">Start a new request...</option>
        </select>
      </label>
      {value.newTitle != null && (
        <label className={label}>
          What needs doing (the new request's title)
          <input value={value.newTitle} onChange={(e) => onChange({ newTitle: e.target.value })} className={`${input} mt-1 block w-full sm:w-96`} />
        </label>
      )}
    </div>
  );
}

// A new repair request first, when one was asked for; returns the body to save.
async function withRequest(ctx, f) {
  const { newTitle, ...rest } = f;
  if (newTitle == null) return rest;
  if (!newTitle.trim()) throw new Error("Give the new repair request a title.");
  const created = await ctx.api.post("/api/maintenance-requests", { propertyId: ctx.propertyId, title: newTitle.trim() });
  ctx.onRequestChange?.();
  return { ...rest, maintenanceRequestId: created.id };
}

function VisitForm({ ctx, initial, onCancel, onSaved, visitId }) {
  const [f, setF] = useState({ newTitle: null, ...initial });
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.type === "checkbox" ? e.target.checked : e.target.value }));
  const needsRequest = !ctx.request && ["REPAIR", "SERVICE"].includes(f.purpose);
  const day = useDay(ctx, f);
  const vacant = Boolean(day?.vacant);

  async function save() {
    setBusy(true);
    setError(null);
    try {
      const body = needsRequest ? await withRequest(ctx, f) : (({ newTitle, ...rest }) => rest)(f);
      const r = visitId ? await ctx.api.patch(`${ctx.base}/${visitId}`, body) : await ctx.api.post(ctx.base, body);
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
            {ctx.data.purposes.map((p) => (
              <option key={p.key} value={p.key}>
                {p.label[0].toUpperCase() + p.label.slice(1)}
              </option>
            ))}
          </select>
        </label>
        <label className={`${label} min-w-0 flex-1`}>
          {vacant ? "In a few words" : "In a few words (the tenant sees this)"}
          <input value={f.details || ""} onChange={set("details")} className={`${input} mt-1 block w-full`} />
        </label>
      </div>
      {needsRequest && <RequestPick ctx={ctx} value={f} onChange={(x) => setF((y) => ({ ...y, ...x }))} />}
      <div className="flex flex-wrap gap-3">
        <label className={label}>
          Day
          <input type="date" value={f.date} onChange={set("date")} className={`${input} mt-1 block`} />
        </label>
        <fieldset>
          <legend className="text-stone-700">Arrival window</legend>
          <div className="mt-1 flex items-center gap-2">
            <input type="time" aria-label="Arrival window from" value={f.startTime || ""} onChange={set("startTime")} className={input} />
            <span className="text-stone-600">to</span>
            <input type="time" aria-label="Arrival window to" value={f.endTime || ""} onChange={set("endTime")} className={input} />
          </div>
        </fieldset>
      </div>
      {day?.outsideLease ? (
        <p className="text-amber-800">That day isn't during this lease. Pick a day in the lease, or schedule it from the repair request.</p>
      ) : vacant ? (
        <p className="text-stone-600">No one lives there on that day, so this visit needs no notice.</p>
      ) : (
        <p className="text-xs text-stone-500">The notice says they'll arrive in this window and stay as long as the visit takes.</p>
      )}
      <label className={label}>
        {vacant ? "Who is coming" : "Who is coming (the notice names them)"}
        <input value={f.who || ""} onChange={set("who")} className={`${input} mt-1 block w-full sm:w-96`} />
      </label>
      {!vacant && (
        <label className="flex items-center gap-2 text-stone-700">
          <input type="checkbox" checked={Boolean(f.tenantShouldBeHome)} onChange={set("tenantShouldBeHome")} className="h-4 w-4" />
          The tenant should be home
        </label>
      )}
      {!vacant && f.tenantShouldBeHome && (
        <label className={label}>
          Why (optional; the notice says it)
          <input value={f.homeReason || ""} onChange={set("homeReason")} placeholder="To show you the problem, or to let in someone without a key" className={`${input} mt-1 block w-full sm:w-96`} />
        </label>
      )}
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

function EmergencyForm({ ctx, onCancel, onSaved }) {
  const [f, setF] = useState({ date: today(), startTime: "", endTime: "", what: "", who: "", note: "", present: [], presentOthers: "", maintenanceRequestId: ctx.request?.id || "", newTitle: null });
  const [error, setError] = useState(null);
  const set = (k) => (e) => setF((x) => ({ ...x, [k]: e.target.value }));
  const day = useDay(ctx, f);
  async function save() {
    setError(null);
    try {
      onSaved((await ctx.api.post(`${ctx.base}/emergency`, await withRequest(ctx, f))).visits);
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <div className="space-y-3 rounded-lg border border-stone-200 p-3">
      <p className="text-stone-600">Recorded after the fact: when you went in and left, what the emergency was, who was there and what was done.</p>
      {day?.after?.required && <p className="text-amber-800">{day.after.text}</p>}
      {day?.outsideLease && <p className="text-amber-800">That day isn't during this lease. Record it from the repair request instead.</p>}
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
      {!ctx.request && <RequestPick ctx={ctx} value={f} onChange={(x) => setF((y) => ({ ...y, ...x }))} optional />}
      <label className={label}>
        Who went in
        <input value={f.who} onChange={set("who")} className={`${input} mt-1 block w-full sm:w-96`} />
      </label>
      <Presence household={day?.household || []} value={f} onChange={(x) => setF((y) => ({ ...y, ...x }))} />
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
      {!household.length && <p className="text-xs text-stone-500">No one lived there then.</p>}
      {household.map((h) => (
        <label key={`${h.kind}:${h.name}`} className="flex items-center gap-2 text-stone-700">
          <input type="checkbox" checked={value.present.includes(h.name)} onChange={() => toggle(h.name)} className="h-4 w-4" />
          {h.name} <span className="text-xs text-stone-500">({h.kind.toLowerCase()})</span>
        </label>
      ))}
      <label className={`${label} pt-1`}>
        {household.length ? "Anyone else" : "Names"}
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

function Visit({ v, ctx, onChange, openNotice = false }) {
  const { api, base } = ctx;
  const [panel, setPanel] = useState(null); // "edit" | "notice" | "outcome" | "cancel" | "after" | "paper"
  const [draft, setDraft] = useState(null);
  const [note, setNote] = useState("");
  const [outcome, setOutcome] = useState({ status: "DONE", who: v.who || "", note: "", refusedByTenantId: "", actualStart: "", actualEnd: "", present: [], presentOthers: "" });
  // After a repair visit is recorded Done: "Is the repair finished?" Yes closes
  // the repair request; No or no answer leaves it open (Taylor, 2026-12-12).
  const [finished, setFinished] = useState(null);
  async function saveOutcome() {
    const r = await api.post(`${base}/${v.id}/outcome`, outcome);
    if (outcome.status === "DONE" && v.request && finished === true) {
      await api.put(`/api/maintenance-requests/${v.request.id}`, { status: "CLOSED" });
      ctx.onRequestChange?.();
    }
    done(r);
  }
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
          {v.request && !ctx.request && (
            <p className="text-stone-600">
              Repair request:{" "}
              <Link to={`/maintenance?request=${v.request.id}`} className="text-emerald-700 hover:underline">
                {v.request.title}
              </Link>
              {v.request.status === "CLOSED" ? " (closed)" : ""}
            </p>
          )}
          {v.tenantShouldBeHome && <p className="text-stone-600">The tenant should be home{v.homeReason ? `: ${v.homeReason}` : ""}.</p>}
          {v.wantsHome.length > 0 && <p className="text-sky-800">{v.wantsHome.join(", ")} asked to be home for this visit.</p>}
        </div>
        <span className={`rounded-full border px-2.5 py-0.5 text-xs font-medium ${STATUS_STYLE[v.status]}`}>{v.status === "SCHEDULED" ? "Scheduled" : v.status === "CANCELLED" ? "Cancelled" : v.outcomeLabel}</span>
      </div>

      {scheduled && (
        <>
          {/* The notice, in one place (Taylor, 2026-12-12). */}
          {v.vacant ? (
            <p className="text-stone-600">No one lives there on that day, so no notice is needed.</p>
          ) : v.noticeSentAt ? (
            <p className="text-emerald-700">Notice sent {new Date(v.noticeSentAt).toLocaleString()} (delivery under Notices sent).</p>
          ) : (
            <p className="text-amber-800">{v.noticeOutdated ? "The notice sent was for the earlier time: send a new one" : "Notice not sent"}</p>
          )}
          {!v.noticeSentAt && v.guide?.notice && <p className="text-stone-600">{v.guide.notice.words[0].toUpperCase() + v.guide.notice.words.slice(1)}.</p>}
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
              {!v.vacant && (
                <button type="button" disabled={busy} onClick={() => run(async () => (setDraft(await api.post(`${base}/${v.id}/notice/preview`, {})), setPanel("notice")))} className={smallButton}>
                  {v.noticeSentAt ? "Send the notice again" : "Preview notice"}
                </button>
              )}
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

      {v.emergency && !v.vacant && (
        <div className="space-y-2">
          {v.after?.required && <p className={afterSent ? "text-stone-600" : "text-amber-800"}>{v.after.text}</p>}
          {afterSent ? (
            <p className="text-emerald-700">Notice of entry sent (under Notices sent{v.after?.leaveInside ? "; print its PDF to leave inside" : ""}).</p>
          ) : (
            !panel && (
              <button type="button" disabled={busy} onClick={() => run(async () => (setDraft(await api.post(`${base}/${v.id}/after-notice/preview`, {})), setPanel("after")))} className={smallButton}>
                {v.after?.required ? "Preview notice of entry" : "Send the tenants a notice of entry (optional)"}
              </button>
            )
          )}
        </div>
      )}

      {panel === "edit" && (
        <VisitForm ctx={ctx} visitId={v.id} initial={{ maintenanceRequestId: v.maintenanceRequestId || "", purpose: v.purpose, details: v.details || "", date: v.date, startTime: v.startTime || "", endTime: v.endTime || "", who: v.who || "", tenantShouldBeHome: v.tenantShouldBeHome, homeReason: v.homeReason || "" }} onCancel={() => setPanel(null)} onSaved={(visits) => (onChange(visits), setPanel(null))} />
      )}
      {(panel === "notice" || panel === "after") && draft && (
        <div className="space-y-3 rounded-lg border border-stone-200 p-3">
          {panel === "notice" && draft.tooSoon && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-800">
              <p>{draft.tooSoon.text}</p>
              <button type="button" onClick={() => (setPanel("edit"), setDraft(null), setNote(""))} className={smallButton}>
                Change the time
              </button>
            </div>
          )}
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
            {v.tenants.map((t) => (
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
              {v.outcomes.map((o) => (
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
                {v.tenants.map((t) => (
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
          {outcome.status !== "NOT_HOME" && <Presence household={v.household} value={outcome} onChange={(x) => setOutcome((o) => ({ ...o, ...x }))} />}
          <label className={label}>
            {outcome.status === "DONE" ? (v.vacant ? "What was done" : "What was done (the tenant sees this)") : outcome.status === "REFUSED" ? "When, and any reason they gave" : outcome.status === "NO_ENTRY" ? "Why you couldn't get in" : "Notes (optional)"}
            <textarea rows={2} value={outcome.note} onChange={(e) => setOutcome((o) => ({ ...o, note: e.target.value }))} className={`${input} mt-1 block w-full`} />
          </label>
          {outcome.status === "DONE" && v.request && v.request.status !== "CLOSED" && (
            <div className="space-y-1">
              <p className="text-stone-700">Is the repair finished?</p>
              <YesNo value={finished} onChange={setFinished} />
              <p className="text-xs text-stone-500">Yes closes the repair request ({v.request.title}).</p>
            </div>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={busy} onClick={() => run(saveOutcome)} className={primary}>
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
