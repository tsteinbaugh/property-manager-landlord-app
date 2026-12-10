import { useEffect, useRef, useState } from "react";
import AddressFields, { partsOf, partsBody } from "./AddressFields";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import YesNo from "./YesNo";
import { EducationText } from "./AboutClause";
import { STATUS_LABELS, editButton } from "./LeaseCard";
import { formatDay } from "../lib/dates";
import { JURISDICTION_NAMES } from "../lib/jurisdictions";
import { Addendum } from "./AddendaCard";

// The lease page's Move-out card (Taylor, 2026-12-01): how and when the
// tenancy ended, the date Rent Tracker bills rent through, and where each
// tenant went. A record kept beside the lease, so it stays editable on a
// signed lease. The backend (moveOut.js) works out the rent charged through
// date from the reason; the app never decides what rent is legally owed.

const STATES = [
  "AL", "AK", "AZ", "AR", "CA", "CO", "CT", "DE", "DC", "FL", "GA", "HI", "ID", "IL", "IN", "IA", "KS", "KY", "LA", "ME", "MD", "MA", "MI", "MN", "MS", "MO",
  "MT", "NE", "NV", "NH", "NJ", "NM", "NY", "NC", "ND", "OH", "OK", "OR", "PA", "RI", "SC", "SD", "TN", "TX", "UT", "VT", "VA", "WA", "WV", "WI", "WY",
  "PR", "GU", "VI", "AS", "MP",
];
const METHODS = { CHECK_MAIL: "Check by mail", ELECTRONIC: "Electronic payment", IN_PERSON: "In person", OTHER: "Other" };
const FIELDS = ["reason", "noticeGivenOn", "noticeGivenBy", "tenancyEndsOn", "movedOutOn", "keysReturned", "keysReturnedOn", "belongingsLeft", "rentOwedAfterMoveOut", "rentChargedThrough", "rentChargedThroughNote", "leaseHasEarlyClause", "legalRight", "notes"];
const DATES = ["noticeGivenOn", "tenancyEndsOn", "movedOutOn", "keysReturnedOn", "rentChargedThrough"];
const YES_NO = ["keysReturned", "belongingsLeft", "rentOwedAfterMoveOut", "leaseHasEarlyClause"];
const day = (v) => (v ? String(v).slice(0, 10) : "");
const yesNo = (v) => (v === true ? "Yes" : v === false ? "No" : null);

const BASIS = {
  LEASE_END: "the lease's end date",
  TENANCY_ENDS: "the date the tenancy ends",
  MOVED_OUT: "the move-out date",
  UNDECIDED: "the move-out date, until you say whether rent continues",
  STAYED_PAST_END: "the move-out date, since the tenant stayed past the lease's end",
};
const BASIS_MISSING = {
  TENANCY_ENDS_MISSING: "Enter the date the tenancy ends.",
  MOVED_OUT_MISSING: "Enter the move-out date.",
  OWNER_DATE_NEEDED: "This lease has no end date: enter the date rent is charged through.",
};

function inputClass(extra = "") {
  return `rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none ${extra}`;
}

function DateField({ label, value, onChange, help }) {
  return (
    <label className="block text-sm">
      <span className="mb-1 block font-medium text-stone-700">{label}</span>
      {help && <span className="mb-1 block text-xs text-stone-500">{help}</span>}
      <input type="date" value={value} onChange={(e) => onChange(e.target.value)} className={inputClass()} />
    </label>
  );
}

function Row({ label, children }) {
  if (children === null || children === undefined || children === "") return null;
  return (
    <div>
      <p className="text-xs font-medium uppercase tracking-wide text-stone-500">{label}</p>
      <div className="text-stone-800">{children}</div>
    </div>
  );
}

// The state's education on ending a tenancy, shown under the card.
function Education({ rows, state }) {
  if (!rows.length) return null;
  return (
    <details className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2">
      <summary className="cursor-pointer font-medium text-stone-700">What {JURISDICTION_NAMES[state] || state}'s law says about this ({rows.length})</summary>
      <div className="mt-2 space-y-3">
        {rows.map((r) => (
          <div key={r.id}>
            <p className="font-medium text-stone-800">{r.title}</p>
            <EducationText text={r.bodyText} />
          </div>
        ))}
      </div>
    </details>
  );
}

// Where one tenant went, saved on the tenant (it's needed for the deposit and
// for where a former tenant can be sued).
function WhereTheyWent({ lt, onSaved, confidential = false }) {
  const api = useApi();
  const t = lt.tenant;
  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);
  const name = `${t.firstName} ${t.lastName}`;
  async function save(e) {
    e.preventDefault();
    setError(null);
    try {
      await api.put(`/api/tenants/${t.id}`, {
        ...partsBody(form),
        currentState: form.currentState || form.forwardingState || null,
        depositReturnMethod: form.depositReturnMethod || null,
        depositReturnDetails: form.depositReturnDetails.trim() || null,
      });
      setForm(null);
      onSaved();
    } catch (err) {
      setError(err.message);
    }
  }
  if (!form)
    return (
      <div className="flex items-start justify-between gap-3 py-2">
        <div>
          <Link to={`/tenants/${t.id}`} className="font-medium text-emerald-700 hover:underline">
            {name}
          </Link>
          {confidential && <p className="text-xs font-medium text-red-700">Confidential: this tenant left under a victim protection law. Don't share where they went with anyone, the other tenants included.</p>}
          {t.forwardingAddress ? (
            <p className="whitespace-pre-line text-stone-700">
              {t.forwardingAddress}
              {t.currentState ? ` (now in ${t.currentState})` : ""}
            </p>
          ) : (
            <p className="text-amber-700">No forwarding address yet.</p>
          )}
          {t.depositReturnMethod && (
            <p className="text-stone-600">
              Deposit back by: {METHODS[t.depositReturnMethod]}
              {t.depositReturnDetails ? `, ${t.depositReturnDetails}` : ""}
            </p>
          )}
        </div>
        <button
          type="button"
          onClick={() => setForm({ ...partsOf(t), currentState: t.currentState || "", depositReturnMethod: t.depositReturnMethod || "", depositReturnDetails: t.depositReturnDetails || "" })}
          className={editButton}
        >
          {t.forwardingAddress ? "Edit" : "Answer"}
        </button>
      </div>
    );
  return (
    <form onSubmit={save} className="space-y-3 py-2">
      <p className="font-medium text-stone-800">{name}</p>
      {error && <p className="text-red-700">{error}</p>}
      {t.forwardingAddress && !t.forwardingStreet && <p className="text-xs text-stone-500">On file as one line: {t.forwardingAddress}</p>}
      <AddressFields label="Forwarding address" value={form} onChange={(next) => setForm(next.forwardingState !== form.forwardingState && (!form.currentState || form.currentState === form.forwardingState) ? { ...next, currentState: next.forwardingState } : next)} />
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">State they live in now</span>
          <select value={form.currentState} onChange={(e) => setForm({ ...form, currentState: e.target.value })} className={inputClass()}>
            <option value="">Not known</option>
            {STATES.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">How they'd like the deposit back</span>
          <select value={form.depositReturnMethod} onChange={(e) => setForm({ ...form, depositReturnMethod: e.target.value })} className={inputClass()}>
            <option value="">Not asked yet</option>
            {Object.entries(METHODS).map(([k, v]) => (
              <option key={k} value={k}>
                {v}
              </option>
            ))}
          </select>
        </label>
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">Details</span>
          <input value={form.depositReturnDetails} onChange={(e) => setForm({ ...form, depositReturnDetails: e.target.value })} className={inputClass("w-full")} />
        </label>
      </div>
      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800">
          Save
        </button>
        <button type="button" onClick={() => setForm(null)} className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50">
          Cancel
        </button>
      </div>
    </form>
  );
}

// The only tenant leaving under a victim protection law (Taylor, 2026-12-06):
// the tenant's notice is recorded here (the same record the Addenda card
// keeps when other tenants stay), and recording it fills this card in.
function VictimRecord({ lease, addenda, onAddendaChange, onRecorded }) {
  const api = useApi();
  const [error, setError] = useState(null);
  const base = `/api/leases/${lease.id}/addenda`;
  if (!addenda) return null;
  const a = (addenda.addenda || []).find((x) => x.kind === "VICTIM_NOTICE" && x.outcome?.soleTenant && (x.stage === "DRAFT" || x.id === lease.moveOut?.addendumId));
  if (!a)
    return (
      <div className="space-y-2 rounded-lg border border-stone-200 p-4">
        {error && <p className="text-red-700">{error}</p>}
        <p className="text-stone-700">Record the tenant's notice: which document they gave you and when they move out. Recording it fills in this card. It's your record only: nobody signs it, it's never printed, and nothing in it is shared.</p>
        <button
          type="button"
          onClick={async () => {
            setError(null);
            try {
              onAddendaChange(await api.post(base, { kind: "VICTIM_NOTICE" }));
            } catch (err) {
              setError(err.message);
            }
          }}
          className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800"
        >
          Start the record
        </button>
      </div>
    );
  return <Addendum key={`${a.id}:${a.stage}`} a={a} data={addenda} base={base} onChange={onAddendaChange} onSigned={onRecorded} />;
}

// Hidden until "Lease end" → Move out (Taylor, 2026-12-05): then it opens
// with its form (`startOpen`), and canceling before anything is saved closes
// it again (`onCancel`).
export default function MoveOutCard({ lease, onSaved, addenda = null, onAddendaChange = () => {}, startOpen = false, onCancel = null }) {
  const api = useApi();
  const mo = lease.moveOut;
  const reasons = lease.moveOutReasons || [];
  const state = lease.property?.state;
  const [draft, setDraft] = useState(null);
  const [confirmStatus, setConfirmStatus] = useState(null);
  const [confirmRemove, setConfirmRemove] = useState(false);
  const [error, setError] = useState(null);
  const [saving, setSaving] = useState(false);

  const reasonOf = (key) => reasons.find((r) => r.key === key) || null;
  const education = (lease.moveOutEducation || []).filter((r) => {
    const reason = draft?.reason ?? mo?.reason;
    const topics = new Set(["abandoned-property", "surrender-end-of-term", "security-deposit-return", "deposit-surrender-notice"]);
    if (reason === "TENANT_LEFT") topics.add("abandonment-and-mitigation");
    if (reason === "EARLY_CLAUSE") topics.add("early-termination");
    if (reason === "TERM_ENDED") topics.add("automatic-renewal");
    if (reason === "TENANT_LEGAL_RIGHT") {
      const which = (lease.moveOutLegalRights || []).find((x) => x.key === (draft ? draft.legalRight : mo?.legalRight));
      (which?.topics || ["statutory-early-termination", "dv-lease-termination", "servicemember-rights"]).forEach((t) => topics.add(t));
    }
    if (reason === "TENANT_DIED") topics.add("tenant-death");
    if (mo?.daysPastEnd > 0) ["holdover", "holdover-rate"].forEach((t) => topics.add(t));
    return topics.has(r.topicKey);
  });
  const tenants = (lease.leaseTenants || []).filter((lt) => lt.role !== "GUARANTOR");
  // The picker: the early termination clause only where the lease has one
  // (or no clauses are on record); a month-to-month lease ends by notice, a
  // fixed term at its end. The saved reason always stays offered.
  const monthToMonth = lease.leaseType === "MONTH_TO_MONTH" || lease.status === "MONTH_TO_MONTH";
  const offered = reasons.filter(
    (x) =>
      x.key === mo?.reason ||
      (!(x.needsClause && lease.moveOutHasEarlyClause === false) && !(x.key === "TERM_ENDED" && monthToMonth) && !(x.key === "MONTH_TO_MONTH_NOTICE" && !monthToMonth && lease.leaseType)),
  );
  const options = (list) =>
    list.map((x) => (
      <option key={x.key} value={x.key}>
        {x.label}
      </option>
    ));
  const terms = lease.moveOutNoticeTerms || {};

  function open() {
    setError(null);
    const init = {};
    for (const f of FIELDS) {
      if (DATES.includes(f)) init[f] = day(mo?.[f]);
      else if (YES_NO.includes(f)) init[f] = mo?.[f] ?? null;
      else init[f] = mo?.[f] ?? "";
    }
    setDraft(init);
  }

  useEffect(() => {
    if (startOpen && !mo) open();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [startOpen]);

  async function send(setStatus) {
    setSaving(true);
    setError(null);
    try {
      const body = Object.fromEntries(FIELDS.map((f) => [f, draft[f] === "" ? null : draft[f]]));
      await api.put(`/api/leases/${lease.id}/move-out`, { ...body, setStatus });
      setDraft(null);
      setConfirmStatus(null);
      onSaved();
    } catch (err) {
      setError(err.message);
      setConfirmStatus(null);
    } finally {
      setSaving(false);
    }
  }

  function save(e) {
    e.preventDefault();
    const r = reasonOf(draft.reason);
    // Marking the lease Expired or Terminated asks first (Taylor, 2026-12-01).
    if (r && lease.status !== r.status) setConfirmStatus(r.status);
    else send(false);
  }

  async function remove() {
    try {
      await api.del(`/api/leases/${lease.id}/move-out`);
      setConfirmRemove(false);
      onSaved();
    } catch (err) {
      setError(err.message);
    }
  }

  // Once the settlement is closed, the move-out is part of the frozen record (Taylor, 2026-12-01).
  const closed = Boolean(lease.settlement?.closedAs);
  const left = closed ? 0 : mo?.left?.length || 0;
  const fileRef = useRef(null);
  const [busy, setBusy] = useState(false);
  // The paper behind the reason (Taylor, 2026-12-01).
  const paperLabel = mo?.reason === "EARLY_AGREEMENT" ? "The signed agreement" : mo?.noticeLabel ? "The notice" : null;
  async function handleFile(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;
    if (!["application/pdf", "image/jpeg", "image/png"].includes(file.type)) return setError("Only PDF, JPEG, or PNG files are supported.");
    setBusy(true);
    setError(null);
    try {
      const base = `/api/leases/${lease.id}/move-out`;
      const { uploadUrl, key } = await api.post(`${base}/upload-url`, { fileName: file.name, contentType: file.type });
      const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      if (!put.ok) throw new Error("Upload to storage failed");
      await api.post(`${base}/confirm`, { key, fileName: file.name });
      onSaved();
    } catch (err) {
      setError(err.message);
    } finally {
      setBusy(false);
    }
  }
  async function viewFile() {
    try {
      const { downloadUrl } = await api.get(`/api/leases/${lease.id}/move-out/download-url`);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message);
    }
  }

  if (draft) {
    const r = reasonOf(draft.reason);
    const set = (k) => (v) => setDraft({ ...draft, [k]: v });
    // The saved default, shown while the reason is the saved one.
    const unchanged = mo && draft.reason === mo.reason;
    // The victim option is recorded from the tenant's notice, not saved here.
    const victimRecorded = mo?.legalRight === "VICTIM";
    const victimPick = draft.reason === "TENANT_LEGAL_RIGHT" && draft.legalRight === "VICTIM" && !victimRecorded;
    // Nothing else is asked until "Which one?" is answered (Taylor, 2026-12-06).
    // Nor until how it ended is picked.
    const needsWhich = !draft.reason || (draft.reason === "TENANT_LEGAL_RIGHT" && !draft.legalRight);
    return (
      <CardFrame id="move-out" title="Move-out" alwaysEditable>
        <form onSubmit={save} className="space-y-4">
          {error && <p className="text-red-700">{error}</p>}
          <p className="text-xs text-stone-500">Renewed, or went month-to-month? That isn't a move-out: start the new lease, or set this lease's status to Month-to-month.</p>
          <label className="block">
            <span className="mb-1 block font-medium text-stone-700">How did the tenancy end?</span>
            <select value={draft.reason || ""} disabled={victimRecorded} onChange={(e) => setDraft({ ...draft, reason: e.target.value || null })} className={inputClass("w-full")}>
              <option value="">Pick one</option>
              {options(offered)}
            </select>
          </label>
          {draft.reason === "TENANT_LEGAL_RIGHT" && (
            <div>
              <label className="block">
                <span className="mb-1 block font-medium text-stone-700">Which one?</span>
                <select value={draft.legalRight || ""} disabled={victimRecorded} onChange={(e) => setDraft({ ...draft, legalRight: e.target.value || null })} className={inputClass("w-full")}>
                  <option value="">Pick one</option>
                  {(lease.moveOutLegalRights || []).map((x) => (
                    <option key={x.key} value={x.key}>
                      {x.label}
                    </option>
                  ))}
                </select>
              </label>
              {victimRecorded && <p className="mt-1 text-xs text-stone-500">From the tenant's recorded notice, so it can't be changed.</p>}
            </div>
          )}
          {victimPick || needsWhich ? (
            <>
              {victimPick && <VictimRecord lease={lease} addenda={addenda} onAddendaChange={onAddendaChange} onRecorded={() => { setDraft(null); onSaved(); }} />}
              <button
                type="button"
                onClick={() => {
                  setDraft(null);
                  if (!mo) onCancel?.();
                }}
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
              >
                {victimPick ? "Close" : "Cancel"}
              </button>
            </>
          ) : (
          <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {r?.noticeLabel && <DateField label={r.noticeLabel} value={draft.noticeGivenOn || ""} onChange={set("noticeGivenOn")} help={draft.reason === "TERM_ENDED" ? "If the lease or the law needs one." : null} />}
            {r?.asksWho && (
              <div>
                <p className="mb-1 font-medium text-stone-700">{r.asksWho}</p>
                <div className="flex gap-4 text-sm">
                  {[["TENANT", "Tenant"], ["LANDLORD", "Landlord"]].map(([v, l]) => (
                    <label key={v} className="flex items-center gap-1.5">
                      <input type="radio" checked={draft.noticeGivenBy === v} onChange={() => setDraft({ ...draft, noticeGivenBy: v })} className="h-4 w-4 border-stone-300" />
                      <span className="text-stone-700">{l}</span>
                    </label>
                  ))}
                </div>
              </div>
            )}
            {r?.endsLabel && <DateField label={r.endsLabel} value={draft.tenancyEndsOn || ""} onChange={set("tenancyEndsOn")} />}
            <DateField label="Moved out (possession returned)" value={draft.movedOutOn || ""} onChange={set("movedOutOn")} help="The day the tenant gave the home back. It can be before or after the lease's end." />
          </div>
          {draft.reason === "TERM_ENDED" && (
            <p className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-stone-700">
              {terms.renewalNoticeDays != null || terms.tenantNonrenewalNoticeDays != null
                ? `This lease asks for notice before the term ends: ${[terms.renewalNoticeDays != null && `${terms.renewalNoticeDays} days from you`, terms.tenantNonrenewalNoticeDays != null && `${terms.tenantNonrenewalNoticeDays} days from the tenant`].filter(Boolean).join(", ")}. `
                : "Some leases, and some states, need notice before the term ends. "}
              If the notice came late or never came, the lease may have renewed or gone month-to-month under its terms. That's for the lease and the law to say, not the app.
            </p>
          )}
          {draft.reason === "EARLY_CLAUSE" && lease.moveOutHasEarlyClause == null && (
            <div>
              <p className="mb-1 font-medium text-stone-700">Does your lease have an early termination clause?</p>
              <YesNo value={draft.leaseHasEarlyClause} onChange={set("leaseHasEarlyClause")} />
              <p className="mt-1 text-xs text-stone-500">This lease's clauses aren't on record in the app, so it can't check.</p>
              {draft.leaseHasEarlyClause === false && <p className="mt-1 text-xs text-red-700">Then it can't have ended under one: pick another reason.</p>}
            </div>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <p className="mb-1 font-medium text-stone-700">Did the tenant leave belongings behind?</p>
              <YesNo value={draft.belongingsLeft} onChange={set("belongingsLeft")} />
            </div>
            <div>
              <p className="mb-1 font-medium text-stone-700">Were the keys returned?</p>
              <YesNo value={draft.keysReturned} onChange={set("keysReturned")} />
              {draft.keysReturned === true && (
                <div className="mt-2">
                  <DateField label="Keys returned on" value={draft.keysReturnedOn || ""} onChange={set("keysReturnedOn")} />
                </div>
              )}
              {draft.keysReturned === false && <p className="mt-1 text-xs text-stone-500">Rekeying or replacement keys can be charged in the settlement.</p>}
            </div>
          </div>
          {draft.belongingsLeft === true && draft.keysReturned === true && (
            <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-amber-900">
              Taking the keys back while the tenant's belongings are still there can count as accepting the home back. That can start the deposit deadline, and leave the belongings for you to deal with. See what {JURISDICTION_NAMES[state] || state}'s law says below.
            </p>
          )}
          {r?.asksRentAfterLeaving && (
            <div className="space-y-2 rounded-lg border border-stone-200 p-3">
              <p className="font-medium text-stone-700">Does the tenant still owe rent after moving out?</p>
              <p className="text-xs text-stone-500">That depends on the lease and the law; the app doesn't decide it. Until you answer, Rent Tracker stops at the move-out date.</p>
              {(lease.moveOutRentClauses || []).length ? (
                <p className="text-stone-700">
                  Reread this lease's clauses on it first:{" "}
                  {lease.moveOutRentClauses.map((c, i) => (
                    <span key={c.id}>
                      {i > 0 && ", "}
                      {c.number ? `${c.number} ` : ""}
                      {c.title}
                    </span>
                  ))}
                  .
                </p>
              ) : (
                <p className="text-amber-800">This lease has no clause on ending early or leaving early. Whether rent is owed after the tenant left is for the courts.</p>
              )}
              <YesNo value={draft.rentOwedAfterMoveOut} onChange={set("rentOwedAfterMoveOut")} />
            </div>
          )}
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <DateField
              label="Rent charged through"
              value={draft.rentChargedThrough || ""}
              onChange={set("rentChargedThrough")}
              help={`Leave blank for the date the reason sets${unchanged && mo?.defaultRentThrough ? ` (${formatDay(mo.defaultRentThrough)})` : ""}. Change it when, for example, new tenants start: the day before their lease begins. It can be after the lease's end only when the tenant stayed past it.`}
            />
            <label className="block">
              <span className="mb-1 block font-medium text-stone-700">Why this date</span>
              <input value={draft.rentChargedThroughNote || ""} onChange={(e) => setDraft({ ...draft, rentChargedThroughNote: e.target.value })} className={inputClass("w-full")} />
            </label>
          </div>
          <label className="block">
            <span className="mb-1 block font-medium text-stone-700">Notes</span>
            <textarea rows={2} value={draft.notes || ""} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} className={inputClass("w-full")} />
          </label>
          {confirmStatus ? (
            <div className="space-y-2 rounded-lg border border-amber-300 bg-amber-50 px-3 py-3">
              <p className="text-amber-900">
                Also mark this lease {STATUS_LABELS[confirmStatus]}? It's now {STATUS_LABELS[lease.status] || lease.status}.
              </p>
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={saving} onClick={() => send(true)} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                  Yes, mark it {STATUS_LABELS[confirmStatus]}
                </button>
                <button type="button" disabled={saving} onClick={() => send(false)} className="rounded-lg border border-stone-300 bg-white px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50">
                  Save, keep it {STATUS_LABELS[lease.status] || lease.status}
                </button>
                <button type="button" onClick={() => setConfirmStatus(null)} className="px-2 text-sm text-stone-600 hover:underline">
                  Back
                </button>
              </div>
            </div>
          ) : (
            <div className="flex gap-2">
              <button type="submit" disabled={saving || !draft.reason} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
                {saving ? "Saving..." : "Save"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setDraft(null);
                  if (!mo) onCancel?.();
                }}
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
              >
                Cancel
              </button>
            </div>
          )}
          <Education rows={education} state={state} />
          </>
          )}
        </form>
      </CardFrame>
    );
  }

  if (!mo)
    return (
      <CardFrame
        id="move-out"
        title="Move-out"
        alwaysEditable
        action={
          !lease.deleted && (
            <button type="button" onClick={open} className={editButton}>
              Record a move-out
            </button>
          )
        }
      >
        <p className="text-stone-600">When this tenancy ends, record how and when here. Rent Tracker then bills rent through the date it sets.</p>
        <p className="text-stone-500">Renewed, or went month-to-month? That isn't a move-out: start the new lease, or set this lease's status to Month-to-month.</p>
        {["EXPIRED", "TERMINATED"].includes(lease.status) && !lease.endDate && (
          <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900">
            This lease is marked {STATUS_LABELS[lease.status] || lease.status} but has no end date, so Rent Tracker can't tell when rent stopped. Until you record the move-out, it bills only through the last month a payment went to.
          </p>
        )}
      </CardFrame>
    );

  const rentLine = mo.rentThrough ? (
    <>
      {formatDay(mo.rentThrough)}
      <span className="block text-xs text-stone-500">
        {mo.rentChargedThrough
          ? `Your date${mo.rentChargedThroughNote ? `: ${mo.rentChargedThroughNote}` : ""}${mo.defaultRentThrough && mo.defaultRentThrough !== mo.rentThrough ? ` (the reason sets ${formatDay(mo.defaultRentThrough)})` : ""}`
          : `From ${BASIS[mo.defaultBasis] || "the reason"}`}
      </span>
    </>
  ) : (
    <span className="text-amber-700">{BASIS_MISSING[mo.defaultBasis] || "Not set yet."}</span>
  );

  return (
    <CardFrame
      id="move-out"
      title="Move-out"
      left={left}
      alwaysEditable
      note={closed ? "The settlement is closed, so this record can't change." : null}
      action={
        !lease.deleted && !closed && (
          <button type="button" onClick={open} className={editButton}>
            Edit
          </button>
        )
      }
    >
      {error && <p className="text-red-700">{error}</p>}
      <div className="grid grid-cols-1 gap-x-6 gap-y-3 sm:grid-cols-2">
        <Row label="How it ended">
          {mo.reasonLabel}
          {mo.legalRightLabel ? `: ${mo.legalRightLabel.toLowerCase()}` : ""}
        </Row>
        <Row label={mo.noticeLabel || "Notice given on"}>{mo.noticeLabel && mo.noticeGivenOn && `${formatDay(mo.noticeGivenOn)}${mo.noticeGivenBy ? `, by the ${mo.noticeGivenBy === "TENANT" ? "tenant" : "landlord"}` : ""}`}</Row>
        <Row label={mo.asksWho || "Who"}>{mo.asksWho && !mo.noticeGivenOn && mo.noticeGivenBy && (mo.noticeGivenBy === "TENANT" ? "Tenant" : "Landlord")}</Row>
        <Row label={mo.endsLabel || "Tenancy ends"}>{mo.endsLabel && mo.tenancyEndsOn && formatDay(mo.tenancyEndsOn)}</Row>
        <Row label="Moved out (possession returned)">
          {mo.movedOutOn ? (
            <>
              {formatDay(mo.movedOutOn)}
              {mo.daysPastEnd > 0 && <span className="block text-xs text-amber-800">Stayed {mo.daysPastEnd} day{mo.daysPastEnd === 1 ? "" : "s"} past the lease's end ({formatDay(lease.endDate)})</span>}
            </>
          ) : (
            <span className="text-amber-700">Not entered yet</span>
          )}
        </Row>
        <Row label="Keys returned">{yesNo(mo.keysReturned) && `${yesNo(mo.keysReturned)}${mo.keysReturnedOn ? `, ${formatDay(mo.keysReturnedOn)}` : ""}`}</Row>
        <Row label="Belongings left behind">{yesNo(mo.belongingsLeft)}</Row>
        {mo.asksRentAfterLeaving && (
          <Row label="Rent owed after moving out">{yesNo(mo.rentOwedAfterMoveOut) || <span className="text-amber-700">Not decided yet</span>}</Row>
        )}
        <Row label="Rent charged through">{rentLine}</Row>
        <Row label="Notes">{mo.notes && <span className="whitespace-pre-line">{mo.notes}</span>}</Row>
      </div>
      {mo.belongingsLeft === true && mo.keysReturned === true && (
        <p className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-amber-900">
          The keys came back while belongings were still there, which can count as accepting the home back. See what {JURISDICTION_NAMES[state] || state}'s law says below.
        </p>
      )}
      {/* The only tenant's victim protection notice: the record itself is here (2026-12-06). */}
      {mo.addendumId && mo.legalRight === "VICTIM" && (
        <div className="space-y-2 border-t border-stone-100 pt-2">
          <p className="font-medium text-stone-800">The tenant's notice</p>
          <p className="text-xs text-stone-500">Its notice and move-out dates filled in this card.</p>
          <VictimRecord lease={lease} addenda={addenda} onAddendaChange={onAddendaChange} onRecorded={onSaved} />
        </div>
      )}
      {/* A termination agreement made in the app: the signed addendum is the paper (2026-12-04). */}
      {mo.addendumId && mo.legalRight !== "VICTIM" && (
        <div className="flex flex-wrap items-center gap-3 border-t border-stone-100 pt-2">
          <p className="font-medium text-stone-800">The signed agreement</p>
          <a href="#addenda" className="text-emerald-700 hover:underline">
            Addendum {(addenda?.addenda || []).find((a) => a.id === mo.addendumId)?.number ?? ""}, under Addenda
          </a>
          <span className="text-xs text-stone-500">Its end date and signing date filled in this card.</span>
        </div>
      )}
      {paperLabel && !mo.addendumId && (
        <div className="flex flex-wrap items-center gap-3 border-t border-stone-100 pt-2">
          <p className="font-medium text-stone-800">{paperLabel}</p>
          {mo.documentKey ? (
            <>
              <button type="button" onClick={viewFile} className="text-emerald-700 hover:underline">
                {mo.fileName}
              </button>
              <span className="text-xs text-stone-500">uploaded {new Date(mo.uploadedAt).toLocaleString()}</span>
              {!closed && (
                <button type="button" disabled={busy} onClick={() => fileRef.current?.click()} className="text-sm text-stone-600 hover:underline">
                  Replace
                </button>
              )}
            </>
          ) : closed ? (
            <span className="text-stone-500">None uploaded</span>
          ) : (
            <button type="button" disabled={busy} onClick={() => fileRef.current?.click()} className="text-emerald-700 hover:underline disabled:opacity-50">
              {busy ? "Uploading..." : "Upload a copy"}
            </button>
          )}
          <input ref={fileRef} type="file" accept="application/pdf,image/jpeg,image/png" className="hidden" onChange={handleFile} />
          {mo.reason === "EARLY_AGREEMENT" && <p className="w-full text-xs text-stone-500">For an agreement made outside the app. One made in the app is an addendum: start it under Addenda.</p>}
        </div>
      )}
      <div className="border-t border-stone-100 pt-2">
        <p className="font-medium text-stone-800">Where they went</p>
        <div className="divide-y divide-stone-100">
          {tenants.length ? tenants.map((lt) => <WhereTheyWent key={lt.id} lt={lt} onSaved={onSaved} confidential={(lease.addressConfidential || []).includes(lt.tenantId)} />) : <p className="py-2 text-stone-500">No tenants on this lease.</p>}
        </div>
      </div>
      <Education rows={education} state={state} />
      {!lease.deleted &&
        !closed &&
        (confirmRemove ? (
          <div className="flex flex-wrap items-center gap-2 rounded-lg border border-stone-200 bg-stone-50 px-3 py-2">
            <span className="text-stone-700">Remove this move-out record? Rent Tracker goes back to the lease's own dates; the lease's status stays as it is.</span>
            <button type="button" onClick={remove} className="text-sm font-medium text-red-700 hover:underline">
              Remove
            </button>
            <button type="button" onClick={() => setConfirmRemove(false)} className="text-sm text-stone-600 hover:underline">
              Cancel
            </button>
          </div>
        ) : (
          <button type="button" onClick={() => setConfirmRemove(true)} className="text-xs text-stone-500 hover:text-red-700">
            Recorded by mistake? Remove it
          </button>
        ))}
    </CardFrame>
  );
}
