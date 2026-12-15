import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";

// Formal notices (Notifications part 4, 2026-12-12; backend lib/formalNotices.js).
// "New notice": the app drafts it from the lease, the landlord reviews the
// preview (its warnings and how each tenant's copy is delivered) and clicks
// Send. Below, everything sent: the delivery log, kept as sent, with each
// tenant's e-mail, the paper delivery (recorded once) and when they opened it.
const smallButton = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const primary = "rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50";
const input = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm";
const PAPER_LABELS = { HAND: "Handed to the tenant", FIRST_CLASS: "First-class mail", CERTIFIED: "Certified mail", POSTED: "Posted on the door", OTHER: "Another way" };
const day = (d) => new Date(`${String(d).slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });
const today = () => {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
};

export default function FormalNoticesCard({ lease }) {
  const api = useApi();
  const base = `/api/leases/${lease.id}/formal-notices`;
  const [data, setData] = useState(null);
  const [kind, setKind] = useState("");
  const [answers, setAnswers] = useState({});
  const [draft, setDraft] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);

  const [params] = useSearchParams();
  const asked = params.get("notice");

  useEffect(() => {
    api
      .get(base)
      .then((d) => {
        setData(d);
        // "Send the notice" on a reminder: open that notice, filled in.
        if (asked && d.kinds.some((k) => k.key === asked)) {
          setKind(asked);
          const pick = (keys) => Object.fromEntries(keys.map((k) => [k, params.get(k) || ""]).filter(([, v]) => v));
          if (asked === "RENT_INCREASE") setAnswers(pick(["newRent", "effectiveOn"]));
          else if (asked === "MTM_END") setAnswers({ endsOn: d.mtm?.earliest || "" });
        }
      })
      .catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lease.id, lease.stage, asked]);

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
  const body = () => ({ kind, ...answers });
  const preview = (over = {}) =>
    run(async () => {
      const { note, ...rest } = { ...body(), ...over };
      setDraft(await api.post(`${base}/preview`, rest));
    });
  // The too-late flag's "Use [date]": change the date and preview again.
  const useDate = (field, date) => {
    setAnswers((a) => ({ ...a, [field]: date }));
    preview({ [field]: date });
  };
  const send = () =>
    run(async () => {
      const r = await api.post(base, body());
      setData((d) => ({ ...d, sent: r.sent }));
      setKind("");
      setAnswers({});
      setDraft(null);
    });
  function start(k) {
    setKind(k);
    setDraft(null);
    setAnswers(k === "MTM_END" ? { endsOn: data.mtm?.earliest || "" } : {});
  }

  if (!data || (!data.kinds.length && !data.sent.length)) return null;
  const set = (k) => (e) => {
    setAnswers((a) => ({ ...a, [k]: e.target.value }));
    setDraft(null);
  };

  return (
    <CardFrame id="notices-sent" title="Notices sent" alwaysEditable note="Formal notices to the tenants: drafted here, sent only when you click Send, and kept exactly as sent.">
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
      {data.kinds.length > 0 && (
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2">
            <select value={kind} onChange={(e) => start(e.target.value)} className={input}>
              <option value="">New notice...</option>
              {data.kinds.map((k) => (
                <option key={k.key} value={k.key}>
                  {k.label}
                </option>
              ))}
            </select>
          </div>
          {kind && (
            <div className="space-y-3 rounded-lg border border-stone-200 p-3">
              {kind === "RENT_INCREASE" && (
                <div className="flex flex-wrap gap-3">
                  <label className="block text-stone-700">
                    New monthly rent
                    <input type="number" min="0" step="0.01" value={answers.newRent || ""} onChange={set("newRent")} className={`${input} mt-1 block w-36`} />
                  </label>
                  <label className="block text-stone-700">
                    Starts on
                    <input type="date" value={answers.effectiveOn || ""} onChange={set("effectiveOn")} className={`${input} mt-1 block`} />
                  </label>
                </div>
              )}
              {kind === "MTM_END" && (
                <div className="space-y-3">
                  <label className="block text-stone-700">
                    The tenancy ends on
                    <input type="date" value={answers.endsOn || ""} onChange={set("endsOn")} className={`${input} mt-1 block`} />
                    {data.mtm?.earliest && <span className="mt-1 block text-xs text-stone-500">Sent today, the earliest lawful end here is {day(data.mtm.earliest)}.</span>}
                  </label>
                  <label className="block text-stone-700">
                    The reason{data.mtm?.reasonNeeded ? "" : " (optional)"}
                    <textarea rows={2} value={answers.reason || ""} onChange={set("reason")} className={`${input} mt-1 block w-full`} />
                    {data.mtm?.reasonNeeded && <span className="mt-1 block text-xs text-stone-500">The law here needs a reason it lists, stated in the notice.</span>}
                  </label>
                </div>
              )}
              {kind === "RENEWAL_REMINDER" && <p className="text-stone-600">Filled in from the lease: the renewal date and term, the rent, how to stop the renewal, and the lease's renewal section itself.</p>}
              {/* The lease's own end, worked out from the lease (Taylor, 2026-12-14). */}
              {kind === "NONRENEWAL" && data.nonrenewalEndsOn && <p className="text-stone-700">The lease ends on {day(data.nonrenewalEndsOn)}.</p>}
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={busy} onClick={() => preview()} className={smallButton}>
                  Preview
                </button>
                <button type="button" onClick={() => start("")} className={smallButton}>
                  Cancel
                </button>
              </div>
              {/* Too late for the date picked (Taylor, 2026-12-14): the visit's too-soon flag turned around. */}
              {draft?.tooLate && (
                <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-800">
                  <p>{draft.tooLate.text}</p>
                  {draft.tooLate.date && (
                    <button type="button" disabled={busy} onClick={() => useDate(draft.tooLate.field, draft.tooLate.date)} className={smallButton}>
                      Use {day(draft.tooLate.date)}
                    </button>
                  )}
                </div>
              )}
              {draft && (
                <Preview
                  draft={answers.note?.trim() ? { ...draft, paragraphs: [...draft.paragraphs, answers.note.trim()] } : draft}
                  busy={busy}
                  onSend={send}
                  afterText={
                    <label className="block text-stone-700">
                      Additional notes (optional; added to the notice as you type)
                      <textarea rows={2} value={answers.note || ""} onChange={(e) => setAnswers((a) => ({ ...a, note: e.target.value }))} className={`${input} mt-1 block w-full`} />
                    </label>
                  }
                  actions={
                    <button type="button" onClick={() => start("")} className={smallButton}>
                      Cancel
                    </button>
                  }
                />
              )}
            </div>
          )}
        </div>
      )}
      {data.sent.length > 0 && (
        <ul className="space-y-3">
          {data.sent.map((n) => (
            <SentNotice key={n.id} n={n} base={base} api={api} methods={data.paperMethods} onChange={(sent) => setData((d) => ({ ...d, sent }))} />
          ))}
        </ul>
      )}
    </CardFrame>
  );
}

export function NoticeText({ text }) {
  const [first, ...rest] = text.paragraphs;
  return (
    <div className="space-y-2 rounded-lg bg-stone-50 p-3 text-stone-800">
      <p className="text-center font-semibold">{text.title}</p>
      {text.dateLine && <p>{text.dateLine}</p>}
      <p>{text.to}</p>
      <p>{text.leaseLine}</p>
      {first && <p>{first}</p>}
      {text.lines?.length > 0 && (
        <ul className="pl-4">
          {text.lines.map((l, i) => (
            <li key={i} className={/^Total due:/.test(l) ? "font-semibold" : ""}>
              {l}
            </li>
          ))}
        </ul>
      )}
      {rest.map((p, i) => (
        <p key={i}>{p}</p>
      ))}
      {text.signoff?.map((s, i) => (
        <p key={i} className={i === 0 ? "pt-2" : ""}>
          {s}
        </p>
      ))}
    </div>
  );
}

// `afterText` goes right under the notice (the visit's additional notes box);
// `actions` sit beside Send.
export function Preview({ draft, busy, onSend, afterText = null, actions = null }) {
  return (
    <div className="space-y-3">
      {draft.warnings.length > 0 && (
        <ul className="list-disc space-y-1 rounded-lg border border-amber-200 bg-amber-50 py-2 pl-8 pr-3 text-amber-800">
          {draft.warnings.map((w, i) => (
            <li key={i}>{w}</li>
          ))}
        </ul>
      )}
      <NoticeText text={draft} />
      {afterText}
      <div className="space-y-1">
        <p className="font-medium text-stone-700">How each tenant gets it</p>
        <ul className="space-y-1">
          {draft.deliveries.map((d) => (
            <li key={d.tenantId} className={d.emailCounts ? "text-emerald-700" : "text-amber-700"}>
              {d.name}: {d.emailCounts ? `the e-mail to ${d.email} is the notice.` : `${d.email ? `an e-mail copy to ${d.email}; ` : ""}deliver it on paper.`} <span className="text-stone-600">{d.why}</span>
            </li>
          ))}
        </ul>
        {draft.paper?.methods?.length > 0 && draft.deliveries.some((d) => !d.emailCounts) && (
          <p className="text-stone-600">
            On paper here: {draft.paper.methods.join(", ")}. {draft.paper.text}
          </p>
        )}
      </div>
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" disabled={busy} onClick={onSend} className={primary}>
          {busy ? "Sending..." : "Send"}
        </button>
        {actions}
      </div>
    </div>
  );
}

// "December 14, 2026 at 7:10 PM" (Taylor, 2026-12-14: times, as on visits).
const when = (t) => `${new Date(t).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} at ${new Date(t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;

// One line, in color, for where a sent notice stands (as on a visit's card):
// red when an e-mail failed, amber while paper delivery is waiting or no one has
// opened it, green when every tenant has it and has opened it.
function NoticeStatus({ n }) {
  const failed = n.deliveries.filter((d) => d.emailFailed && !d.paper);
  const waiting = n.deliveries.filter((d) => !d.emailFailed && d.paperNeeded && !d.emailCounts && !d.paper);
  const delivered = n.deliveries.filter((d) => d.paper || (d.emailCounts && !d.emailFailed));
  const opened = n.deliveries.filter((d) => d.openedAt);
  const all = n.deliveries.length;
  const names = (list) => list.map((d) => d.name).join(", ");
  if (failed.length) return <p className="text-sm font-medium text-red-700">The e-mail to {names(failed)} couldn't be delivered: deliver it on paper.</p>;
  if (waiting.length) return <p className="text-sm text-amber-800">Paper delivery not recorded yet for {names(waiting)}.</p>;
  const openedWords = !opened.length ? "not opened in the portal yet" : opened.length === all ? (all === 1 ? "opened by the tenant" : "opened by every tenant") : `opened by ${opened.length} of ${all} tenants`;
  const done = delivered.length === all && opened.length === all;
  return (
    <p className={done ? "text-sm font-semibold text-emerald-800" : delivered.length === all ? "text-sm text-emerald-700" : "text-sm text-amber-800"}>
      {done ? "✓ " : ""}
      {delivered.length === all ? (all === 1 ? "Delivered" : "Delivered to every tenant") : `Delivered to ${delivered.length} of ${all} tenants`}; {openedWords}.
    </p>
  );
}

function SentNotice({ n, base, api, methods, onChange }) {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState(null);
  async function pdf() {
    setError(null);
    try {
      const { downloadUrl } = await api.get(`${base}/${n.id}/pdf-url`);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <li className="space-y-2 rounded-lg border border-stone-200 px-3 py-2">
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div>
          <p className="font-medium text-stone-800">{n.title}</p>
          <p className="text-xs text-stone-500">Sent {when(n.sentAt)}</p>
          {n.replacedBy && <p className="text-xs italic text-stone-500">Replaced by the notice sent {when(n.replacedBy)}.</p>}
          <NoticeStatus n={n} />
        </div>
        <div className="flex gap-2">
          <button type="button" onClick={() => setOpen(!open)} className={smallButton}>
            {open ? "Hide text" : "Show text"}
          </button>
          <button type="button" onClick={pdf} className={smallButton}>
            PDF
          </button>
        </div>
      </div>
      {error && <p className="text-red-700">{error}</p>}
      {open && <NoticeText text={n.text} />}
      <ul className="space-y-2">
        {n.deliveries.map((d) => (
          <Delivery key={d.id} d={d} n={n} base={base} api={api} methods={methods} onChange={onChange} />
        ))}
      </ul>
    </li>
  );
}

function Delivery({ d, n, base, api, methods, onChange }) {
  const [recording, setRecording] = useState(false);
  const [method, setMethod] = useState("");
  const [on, setOn] = useState(today());
  const [note, setNote] = useState("");
  const [error, setError] = useState(null);
  async function save() {
    setError(null);
    try {
      const r = await api.post(`${base}/${n.id}/paper`, { tenantId: d.tenantId, method, on, note: note || null });
      onChange(r.sent);
    } catch (e) {
      setError(e.message);
    }
  }
  const email = d.emailTo ? `${d.emailCounts ? "E-mailed (the notice)" : "E-mailed a copy"} to ${d.emailTo}${d.emailStatus ? `: ${d.emailStatus.toLowerCase()}` : ""}.` : "No e-mail on file.";
  return (
    <li className="text-stone-700">
      <p>
        <span className="font-medium">{d.name}</span>: {email}{" "}
        {d.paper ? (
          <span className="text-emerald-700">
            On paper: {PAPER_LABELS[d.paper.method].toLowerCase()}, {day(d.paper.on)}
            {d.paper.note ? ` (${d.paper.note})` : ""}.
          </span>
        ) : d.emailFailed ? (
          <span className="text-red-700">The e-mail couldn't be delivered: deliver it on paper and record it here, and check the e-mail address.</span>
        ) : d.emailCounts || !d.paperNeeded ? null : (
          <span className="text-amber-700">Paper delivery not recorded yet.</span>
        )}{" "}
        {d.openedAt && <span className="text-stone-500">Opened in the portal {when(d.openedAt)}.</span>}
      </p>
      {!d.paper && d.paperNeeded && !recording && (
        <button type="button" onClick={() => setRecording(true)} className={`${smallButton} mt-1`}>
          Record paper delivery
        </button>
      )}
      {!d.paper && d.paperNeeded && recording && (
        <div className="mt-2 flex flex-wrap items-end gap-2">
          <select value={method} onChange={(e) => setMethod(e.target.value)} className={input} aria-label="How it was delivered">
            <option value="">How...</option>
            {methods.map((m) => (
              <option key={m} value={m}>
                {PAPER_LABELS[m]}
              </option>
            ))}
          </select>
          <input type="date" value={on} onChange={(e) => setOn(e.target.value)} className={input} aria-label="Delivered on" />
          {method === "OTHER" && <input value={note} onChange={(e) => setNote(e.target.value)} className={input} aria-label="How" />}
          <button type="button" disabled={!method} onClick={save} className={smallButton}>
            Save
          </button>
          <button type="button" onClick={() => setRecording(false)} className={smallButton}>
            Cancel
          </button>
          {error && <p className="w-full text-red-700">{error}</p>}
        </div>
      )}
    </li>
  );
}
