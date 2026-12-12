import { useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import { formatDay, formatLocalDay } from "../lib/dates";

// The tenants' notices of intent to move out (tenant portal part 6, Taylor
// 2026-12-09/10): intent, not the tenancy's end. One that gives the time the
// law or the lease requires is acknowledged, never declined; an early one, or
// one neither settles, you accept (on any day and terms you choose) or decline.
// Acknowledged and accepted are final. Where the law requires writing you also record the
// written notice. Nothing here changes the lease: use "Lease end" for that.
export const noticeLeft = (n) => (n.revokedAt || n.response === "DECLINED" ? 0 : (!n.response ? 1 : 0) + (n.writingRequired && !n.writtenOn ? 1 : 0));

// What the landlord's yes fills in (Taylor, 2026-12-10; tenantNotices.js fill).
function willFill(n, acceptedAs) {
  if (n.legalRight === "VICTIM") return "starts the tenant's victim protection record for you to finish: on the Move-out card for the only tenant, on the Addenda card while others stay.";
  if (!n.everyone) return "starts an \"A tenant leaves\" addendum on the Addenda card, where you choose whether they're released or stay bound.";
  if (n.reason === "EARLY" && acceptedAs !== "CLAUSE") return "starts an \"Agreement to end the lease early\" addendum on the Addenda card for everyone to sign; once signed, it fills in the Move-out card.";
  return "fills in the Move-out card (how the tenancy ends, the notice and the date). You can change it there.";
}
export const FILLED = {
  MOVE_OUT: "Filled in the Move-out card.",
  MOVE_OUT_TAKEN: "The Move-out card already said how the tenancy ended, so it was left alone.",
  TERMINATION: "Started an \"Agreement to end the lease early\" draft on the Addenda card.",
  RELEASE_TENANT: "Started an \"A tenant leaves\" draft on the Addenda card.",
  VICTIM_NOTICE: "Started the tenant's victim protection record: finish it on the Move-out card (the only tenant) or the Addenda card.",
};

function Answer({ lease, n, onChange, onDone }) {
  const onTime = n.timing === "ON_TIME";
  const early = n.reason === "EARLY" && n.everyone && !onTime;
  const hasClause = lease.moveOutHasEarlyClause !== false;
  const [acceptedAs, setAcceptedAs] = useState(early && hasClause && n.earlyClauses?.length ? "CLAUSE" : "AGREEMENT");
  const api = useApi();
  const [agreed, setAgreed] = useState(n.moveOutOn);
  const [message, setMessage] = useState(n.landlordMessage || "");
  const [error, setError] = useState(null);
  async function send(response) {
    setError(null);
    try {
      onChange((await api.put(`/api/leases/${lease.id}/tenant-notices/${n.id}/response`, { response, agreedMoveOutOn: response === "ACCEPTED" ? agreed : null, message, acceptedAs: early ? acceptedAs : null })).notices, response !== "DECLINED");
      onDone();
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <div className="space-y-2 rounded-lg bg-stone-50 p-3">
      {!onTime && (
        <label className="block space-y-1">
          <span className="font-medium text-stone-800">Move-out day, if you accept</span>
          <input type="date" value={agreed} onChange={(e) => setAgreed(e.target.value)} className="block rounded-lg border border-stone-300 px-3 py-1.5" />
        </label>
      )}
      {early && (
        <fieldset className="space-y-1">
          <legend className="font-medium text-stone-800">If you accept, it's</legend>
          {hasClause && (
            <label className="flex items-start gap-2 text-stone-700">
              <input type="radio" name={`as-${n.id}`} checked={acceptedAs === "CLAUSE"} onChange={() => setAcceptedAs("CLAUSE")} className="mt-1" />
              <span>Under the lease's early termination clause</span>
            </label>
          )}
          <label className="flex items-start gap-2 text-stone-700">
            <input type="radio" name={`as-${n.id}`} checked={acceptedAs === "AGREEMENT"} onChange={() => setAcceptedAs("AGREEMENT")} className="mt-1" />
            <span>On terms we agree (an agreement to end the lease early)</span>
          </label>
        </fieldset>
      )}
      <label className="block space-y-1">
        <span className="font-medium text-stone-800">Message to the tenant (optional)</span>
        <textarea rows={2} value={message} onChange={(e) => setMessage(e.target.value)} className="w-full rounded-lg border border-stone-300 px-3 py-2" />
      </label>
      <p className="text-stone-600">
        {onTime
          ? "This notice gives the time the law or the lease requires, so the tenant may leave that day: you acknowledge it, you can't refuse it."
          : "Accepting is final. You may accept a day the lease or the law wouldn't require you to, on any terms you put in the message."}{" "}
        {onTime ? "Acknowledging" : "Accepting"} {willFill(n, acceptedAs)}
      </p>
      <div className="flex flex-wrap gap-2">
        {onTime ? (
          <button type="button" onClick={() => send("ACKNOWLEDGED")} className="rounded-lg bg-emerald-700 px-3 py-1.5 font-medium text-white hover:bg-emerald-800">
            Acknowledge
          </button>
        ) : (
          <>
            <button type="button" disabled={!agreed} onClick={() => send("ACCEPTED")} className="rounded-lg bg-emerald-700 px-3 py-1.5 font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
              Accept
            </button>
            <button type="button" onClick={() => send("DECLINED")} className="rounded-lg border border-stone-300 px-3 py-1.5 font-medium text-stone-700 hover:bg-stone-100">
              Decline
            </button>
          </>
        )}
        <button type="button" onClick={onDone} className="text-stone-500 hover:underline">
          Cancel
        </button>
      </div>
      {error && <p className="text-red-700">{error}</p>}
    </div>
  );
}

// The answer as a letter, e-mailed and kept in "Notices sent" (2026-12-12).
function SendAnswer({ lease, n, onChange }) {
  const api = useApi();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  if (n.answerSentAt)
    return (
      <p className="text-stone-600">
        Written answer sent {formatLocalDay(n.answerSentAt)}; it's under <a href="#notices-sent" className="text-emerald-700 hover:underline">Notices sent</a>.
      </p>
    );
  async function send() {
    setBusy(true);
    setError(null);
    try {
      onChange((await api.post(`/api/leases/${lease.id}/tenant-notices/${n.id}/send-answer`, {})).notices, true);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="space-y-1">
      <button type="button" disabled={busy} onClick={send} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50">
        {busy ? "Sending..." : "Send the written answer"}
      </button>
      <p className="text-xs text-stone-500">Your answer as a letter, e-mailed to the tenant with a PDF and kept under Notices sent.</p>
      {error && <p className="text-red-700">{error}</p>}
    </div>
  );
}

function Written({ lease, n, onChange }) {
  const api = useApi();
  const [editing, setEditing] = useState(false);
  const [day, setDay] = useState(n.writtenOn || new Date().toLocaleDateString("en-CA"));
  const [error, setError] = useState(null);
  async function save(writtenOn) {
    setError(null);
    try {
      onChange((await api.patch(`/api/leases/${lease.id}/tenant-notices/${n.id}/written`, { writtenOn })).notices);
      setEditing(false);
    } catch (e) {
      setError(e.message);
    }
  }
  if (editing)
    return (
      <div className="flex flex-wrap items-center gap-2">
        <input type="date" value={day} onChange={(e) => setDay(e.target.value)} aria-label="Written notice received" className="rounded-lg border border-stone-300 px-3 py-1.5" />
        <button type="button" disabled={!day} onClick={() => save(day)} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
          Save
        </button>
        {n.writtenOn && (
          <button type="button" onClick={() => save(null)} className="text-sm text-stone-500 hover:underline">
            Clear
          </button>
        )}
        <button type="button" onClick={() => setEditing(false)} className="text-sm text-stone-500 hover:underline">
          Cancel
        </button>
        {error && <p className="text-red-700">{error}</p>}
      </div>
    );
  return n.writtenOn ? (
    <p className="text-emerald-900">
      Written notice received {formatDay(n.writtenOn)}.{" "}
      <button type="button" onClick={() => setEditing(true)} className="text-sm text-stone-500 hover:underline">
        Change
      </button>
    </p>
  ) : (
    <button type="button" onClick={() => setEditing(true)} className="rounded-lg border border-emerald-700 px-3 py-1.5 text-sm font-medium text-emerald-800 hover:bg-emerald-50">
      Record the written notice
    </button>
  );
}

function Notice({ lease, n, onChange }) {
  const [answering, setAnswering] = useState(false);
  const due = n.noticeBy ? `notice was due by ${formatDay(n.noticeBy)}${n.noticeDays ? ` (${n.noticeDays} days before the lease ends)` : ""}` : "";
  // Where the day falls (Taylor, 2026-12-10); see timing in backend/src/lib/tenantNotice.js.
  const why = {
    BEFORE_START: `It's before the lease starts (${formatDay(n.notStarted)}): the tenant is backing out of a signed lease.`,
    BEFORE_END: `It's before the lease ends (${formatDay(n.termEnds)}): ending the lease early.`,
    SHORT_NOTICE: n.termEnds
      ? `It isn't enough notice: ${due}.${n.autoRenews ? " The lease renews itself unless notice is given in time." : n.earliestEnd ? ` The law carries the tenancy on after the lease ends; the earliest it can end is ${formatDay(n.earliestEnd)}.` : ""}`
      : `It's less notice than ${n.leaseEarliest ? "the lease" : "the law"} requires: with notice given that day, the earliest end was ${formatDay(n.earliestEnd || n.leaseEarliest)}.`,
    AFTER_END: n.late && n.autoRenews ? `It's after the lease ends (${formatDay(n.termEnds)}), and because ${due} the lease renews itself.` : `It's after the lease ends (${formatDay(n.termEnds)}): staying that long needs your agreement (month to month, for example); without it the tenant would be holding over.`,
  }[n.timing];
  return (
    <div className={`space-y-2 rounded-lg border p-3 ${noticeLeft(n) ? "border-amber-300 bg-amber-50/50" : "border-stone-200"} ${n.revokedAt ? "opacity-70" : ""}`}>
      <p className="font-medium text-stone-800">
        {n.givenBy || "A tenant"} intends to move out {formatDay(n.moveOutOn)}
        {n.noRenewal ? " and not renew" : ""}
      </p>
      <p className="text-stone-700">
        Why: {n.reasonLabel ? n.reasonLabel.toLowerCase() : "not given"}
        {n.legalRightLabel ? ` (${n.legalRightLabel.toLowerCase()})` : ""}. {n.everyone ? (n.household.length ? "Everyone on the lease is moving out." : "") : "Only this tenant is moving out; the others stay."}
        {n.private ? " The other tenants don't see this notice." : ""}
      </p>
      {n.household.length > 0 && (
        <div className={n.household.every((h) => h.movingOut === true) ? "text-stone-700" : "rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-950"}>
          <ul>
            {n.household.map((h) => (
              <li key={h.tenantId}>
                {h.name}: {h.movingOut === true ? "confirmed they're moving out too" : h.movingOut === false ? "says they're staying" : "hasn't answered yet"}
              </li>
            ))}
          </ul>
          {!n.household.every((h) => h.movingOut === true) && <p className="text-xs">Not everyone has confirmed. {n.coTenant || "Whether one tenant's notice ends the lease for the others depends on the law here and the lease: talk to them before you answer."}</p>}
        </div>
      )}
      <p className="text-stone-600">
        Given in the portal {formatDay(n.givenOn)}.
        {n.termEnds ? ` The lease ends ${formatDay(n.termEnds)}.` : ""}
        {!n.termEnds && n.earliestEnd ? ` The earliest end the app read from the law for notice that day: ${formatDay(n.earliestEnd)}.` : ""}
        {n.leaseEarliest ? ` No law here sets the tenant's notice; by the lease's own period the earliest end was ${formatDay(n.leaseEarliest)}.` : ""}
        {n.timing === "ON_TIME" ? " It gives the time required." : ""}
        {n.timing === "UNKNOWN" ? " Neither the law here nor the lease sets the tenant's notice, so whether to accept it is up to you." : ""}
      </p>
      {why && (
        <div className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-950">
          <p className="font-medium">
            {why} {n.early ? (n.earlyClauses.length ? "The tenant was shown the lease's section on ending it early; holding them to it is your call:" : "The lease has no early termination section.") : "Accepting it is your call."}
          </p>
          {n.earlyClauses.map((c, i) => (
            <div key={i} className="text-xs">
              <p className="font-medium">{c.title}</p>
              <p className="whitespace-pre-line">{c.text}</p>
            </div>
          ))}
        </div>
      )}
      {n.note && <p className="text-stone-700 [overflow-wrap:anywhere]">"{n.note}"</p>}
      {n.revokedAt ? (
        <p className="text-stone-500">Revoked by the tenant {formatLocalDay(n.revokedAt)}.</p>
      ) : (
        <>
          {n.response === "ACKNOWLEDGED" && (
            <p className="text-emerald-900">
              You acknowledged it {formatLocalDay(n.respondedAt)}: moving out {formatDay(n.agreedMoveOutOn)}.{n.landlordMessage ? ` "${n.landlordMessage}"` : ""} {FILLED[n.filled] || ""}
            </p>
          )}
          {n.response === "ACCEPTED" && (
            <p className="text-emerald-900">
              You accepted it {formatLocalDay(n.respondedAt)}: moving out {formatDay(n.agreedMoveOutOn)}.{n.landlordMessage ? ` "${n.landlordMessage}"` : ""} {FILLED[n.filled] || ""}
            </p>
          )}
          {n.response === "DECLINED" && (
            <p className="text-stone-700">
              You declined it {formatLocalDay(n.respondedAt)}.{n.landlordMessage ? ` "${n.landlordMessage}"` : ""}
            </p>
          )}
          {n.response && !answering && <SendAnswer lease={lease} n={n} onChange={onChange} />}
          {!["ACCEPTED", "ACKNOWLEDGED"].includes(n.response) &&
            (answering ? (
              <Answer lease={lease} n={n} onChange={onChange} onDone={() => setAnswering(false)} />
            ) : (
              <button type="button" onClick={() => setAnswering(true)} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800">
                {n.response === "DECLINED" ? "Change your answer" : n.timing === "ON_TIME" ? "Acknowledge" : "Accept or decline"}
              </button>
            ))}
          {n.response !== "DECLINED" && (
            <>
              <p className="text-stone-600">
                {n.writingRequired ? "The law here requires the tenant's notice in writing; they were told only the written notice counts." : "The law here doesn't say the tenant's notice must be in writing; they were told to give it the way the lease says."}
              </p>
              <Written lease={lease} n={n} onChange={onChange} />
            </>
          )}
        </>
      )}
    </div>
  );
}

// onChange(notices, answered): `answered` reloads the page, since the answer
// may have filled in the Move-out card or started an addendum.
export default function TenantNoticesCard({ lease, notices, onChange }) {
  return (
    <CardFrame id="tenant-notices" title="Notice from the tenants" left={notices.reduce((s, n) => s + noticeLeft(n), 0)} alwaysEditable>
      <p className="text-stone-600">A tenant's notice of intent from the tenant portal. One that gives the time the law or the lease requires you acknowledge; an early one is yours to accept or decline. It changes nothing on the lease by itself: when you're ready, use Lease end.</p>
      <div className="space-y-2">
        {notices.map((n) => (
          <Notice key={n.id} lease={lease} n={n} onChange={onChange} />
        ))}
      </div>
    </CardFrame>
  );
}
