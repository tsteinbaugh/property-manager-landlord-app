import { useState } from "react";
import { Link } from "react-router-dom";
import { CardFrame, primaryButton, secondaryButton } from "./PageSections";

// Colorado's mediation before an eviction on the issue page (Legal Tracker
// phase 2, part 2; Taylor, 2026-12-18; backend lib/mediation.js): the owner's
// exemption, the written question to the tenants (portal, e-mail, paper),
// their answers, and the mediation when a tenant says Yes.
const input = "w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm";
const small = "rounded-lg border border-stone-300 px-3 py-1 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const TONE = {
  todo: "border-amber-300 bg-amber-50 text-amber-900",
  wait: "border-stone-200 bg-stone-50 text-stone-800",
  act: "border-red-200 bg-red-50 text-red-800",
  done: "border-emerald-200 bg-emerald-50 text-emerald-800",
};
// A moment (an answer's time) on the landlord's own clock.
const dayOf = (at) => (at ? new Date(at).toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric" }) : "");
const longDay = (d) => (d ? new Date(`${String(d).slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : "");

export default function LegalMediation({ issueId, leaseId, m, api, onChange }) {
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const [showDraft, setShowDraft] = useState(false);
  const base = `/api/legal-issues/${issueId}/benefits-question`;
  const run = async (fn) => {
    setError(null);
    setBusy(true);
    try {
      await fn();
      await onChange();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };
  const anyYes = (m.tenants || []).some((t) => t.answer === "YES");

  return (
    <CardFrame id="mediation-card" title="Mediation before filing" alwaysEditable>
      {error && <p className="text-red-700">{error}</p>}
      <p className={`rounded-lg border px-3 py-2 ${TONE[m.tone] || TONE.wait}`}>{m.line}</p>
      {m.owner.status === "UNKNOWN" && m.ownerId && (
        <p className="text-stone-700">
          On the{" "}
          <Link to={`/entities/${m.ownerId}`} className="text-emerald-800 hover:underline">
            owner page
          </Link>
          : {m.owner.missing.join(" ")}
        </p>
      )}

      {m.draft && (
        <div className="space-y-2">
          <div className="flex flex-wrap gap-2">
            <button type="button" className={primaryButton} disabled={busy} onClick={() => run(() => api.post(base))}>
              {busy ? "Sending..." : "Ask the tenants"}
            </button>
            <button type="button" className={secondaryButton} onClick={() => setShowDraft(!showDraft)}>
              {showDraft ? "Hide the question" : "See the question"}
            </button>
          </div>
          <p className="text-stone-600">It goes to each tenant's portal and e-mail as a notice, asking for an answer by {longDay(m.draft.answerBy)}. Anyone with neither gets it on paper: print it from the lease's Notices log.</p>
          {showDraft && <Draft text={m.draft.text} />}
        </div>
      )}

      {m.question && (
        <div className="space-y-2">
          <p className="text-stone-700">
            Asked {longDay(m.question.askedOn)}, answers by {longDay(m.question.answerBy)}.{" "}
            <Link to={`/leases/${leaseId}#notices-log`} className="text-emerald-800 hover:underline">
              The question as sent
            </Link>
          </p>
          <ul className="divide-y divide-stone-200">
            {m.tenants.map((t) => (
              <TenantRow key={t.id} t={t} answers={m.answers} onSave={(answer, note) => run(() => api.post(`${base}/answers`, { tenantId: t.id, answer, note }))} busy={busy} />
            ))}
          </ul>
        </div>
      )}

      {anyYes && <MediationForm m={m} busy={busy} onSave={(body) => run(() => api.patch(`${base}/mediation`, body))} />}
    </CardFrame>
  );
}

function Draft({ text }) {
  return (
    <div className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3 text-stone-800">
      <p className="text-center font-medium">{text.title}</p>
      <p>{text.dateLine}</p>
      <p>{text.to}</p>
      <p>{text.leaseLine}</p>
      {text.paragraphs.map((p) => (
        <p key={p}>{p}</p>
      ))}
      {text.signoff.filter(Boolean).map((s) => (
        <p key={s} className="[overflow-wrap:anywhere]">
          {s}
        </p>
      ))}
    </div>
  );
}

function TenantRow({ t, answers, onSave, busy }) {
  const [recording, setRecording] = useState(false);
  const [answer, setAnswer] = useState("");
  const [note, setNote] = useState("");
  const how = [t.inPortal && "portal", t.emailed && "e-mail"].filter(Boolean).join(" and ");
  return (
    <li className="space-y-1 py-2">
      <p>
        <span className="font-medium">{t.name}:</span>{" "}
        {t.answer ? (
          <>
            {t.answerLabel} <span className="text-stone-500">({t.by === "TENANT" ? "in the portal" : "recorded from paper"}, {dayOf(t.at)})</span>
          </>
        ) : (
          <span className="text-stone-600">No answer yet{how ? ` (sent by ${how})` : ""}</span>
        )}
      </p>
      {t.note && <p className="text-stone-600">{t.note}</p>}
      {t.paperNeeded && !t.answer && <p className="text-amber-800">{t.name} has no e-mail or portal: give them the question on paper (print it from the lease's Notices log) and record the delivery there.</p>}
      {!t.answer &&
        (recording ? (
          <div className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3">
            <fieldset>
              <legend className="font-medium">Their written answer</legend>
              <div className="flex flex-wrap gap-4">
                {Object.entries(answers).map(([id, label]) => (
                  <label key={id} className="flex items-center gap-2">
                    <input type="radio" name={`answer-${t.id}`} checked={answer === id} onChange={() => setAnswer(id)} />
                    {label}
                  </label>
                ))}
              </div>
            </fieldset>
            <label className="block">
              <span className="font-medium">Note (optional)</span>
              <input className={input} value={note} onChange={(e) => setNote(e.target.value)} />
            </label>
            <p className="text-stone-600">Keep the signed page: it's your proof they were asked in writing. Add it under Proof.</p>
            <div className="flex gap-2">
              <button type="button" className={primaryButton} disabled={!answer || busy} onClick={() => onSave(answer, note)}>
                Save
              </button>
              <button type="button" className={secondaryButton} onClick={() => setRecording(false)}>
                Cancel
              </button>
            </div>
          </div>
        ) : (
          <button type="button" className={small} onClick={() => setRecording(true)}>
            Record an answer from paper
          </button>
        ))}
    </li>
  );
}

function MediationForm({ m, busy, onSave }) {
  const x = m.mediation || {};
  const [requestedOn, setRequestedOn] = useState(x.requestedOn || "");
  const [scheduledOn, setScheduledOn] = useState(x.scheduledOn || "");
  const [heldOn, setHeldOn] = useState(x.heldOn || "");
  const [outcome, setOutcome] = useState(x.outcome || "");
  const [note, setNote] = useState(x.note || "");
  return (
    <div className="space-y-3 border-t border-stone-200 pt-3">
      <p className="font-medium">The mediation</p>
      <p className="text-stone-700">
        Request it through the Office of Dispute Resolution:{" "}
        <a href={m.odrUrl} target="_blank" rel="noreferrer" className="text-emerald-800 hover:underline [overflow-wrap:anywhere]">
          the court's mediation page
        </a>
        . It schedules within 14 days; you pay a $100 advance ($50 an hour), the tenant pays nothing. Take part before you file, even if the tenant offers to skip it.
      </p>
      <div className="flex flex-wrap gap-3">
        <label className="block">
          <span className="font-medium">Requested on</span>
          <input type="date" className={input} value={requestedOn} onChange={(e) => setRequestedOn(e.target.value)} />
        </label>
        <label className="block">
          <span className="font-medium">Scheduled for</span>
          <input type="date" className={input} value={scheduledOn} onChange={(e) => setScheduledOn(e.target.value)} />
        </label>
        <label className="block">
          <span className="font-medium">Held on</span>
          <input type="date" className={input} value={heldOn} onChange={(e) => setHeldOn(e.target.value)} />
        </label>
      </div>
      <label className="block">
        <span className="font-medium">How it went</span>
        <select className={input} value={outcome} onChange={(e) => setOutcome(e.target.value)}>
          <option value="">Not yet</option>
          {Object.entries(m.outcomes).map(([id, label]) => (
            <option key={id} value={id}>
              {label}
            </option>
          ))}
        </select>
      </label>
      <label className="block">
        <span className="font-medium">Note (optional)</span>
        <textarea className={input} rows={2} value={note} onChange={(e) => setNote(e.target.value)} />
      </label>
      <button type="button" className={primaryButton} disabled={busy} onClick={() => onSave({ requestedOn, scheduledOn, heldOn, outcome, note })}>
        Save
      </button>
    </div>
  );
}
