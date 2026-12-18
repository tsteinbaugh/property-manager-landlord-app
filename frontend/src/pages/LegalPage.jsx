import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { CardFrame, PageHeader, primaryButton, secondaryButton } from "../components/PageSections";
import LegalNoticeForm from "../components/LegalNoticeForm";

// The Legal page (Legal Tracker, phase 1; Taylor, 2026-12-17): every issue,
// open ones first. Each lease's own are also on its Notices section.
const longDay = (d) => (d ? new Date(`${String(d).slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : "");
const TONE = { todo: "text-amber-800", act: "text-red-700", wait: "text-stone-700", done: "text-stone-500" };

function IssueList({ issues }) {
  return (
    <ul className="divide-y divide-stone-100">
      {issues.map((i) => (
        <li key={i.id} className="space-y-0.5 py-3">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <Link to={`/legal/${i.id}`} className="font-medium text-emerald-800 hover:underline">
              {i.title}
            </Link>
            {i.status === "OPEN" && i.fileFrom && <span className="text-xs text-stone-600">Earliest safe day to file: {longDay(i.fileFrom)}</span>}
          </div>
          <p className="text-stone-600">
            {i.tenants} · {i.address}
          </p>
          <p className={TONE[i.tone] || "text-stone-700"}>{i.line}</p>
        </li>
      ))}
    </ul>
  );
}

// New notice from the Legal page: pick the lease first (its property, tenants
// and dates), then the same form as the lease page's.
function NewNotice({ api, onCancel }) {
  const [leases, setLeases] = useState(null);
  const [leaseId, setLeaseId] = useState("");
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  useEffect(() => {
    api.get("/api/legal-issues/leases").then(setLeases).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    setData(null);
    if (!leaseId) return;
    api.get(`/api/leases/${leaseId}/legal-notices`).then(setData).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [leaseId]);
  const lease = leases?.find((l) => l.id === leaseId);
  return (
    <CardFrame id="new-notice" title="New lease violation notice" alwaysEditable>
      <div className="space-y-4">
        {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
        {!leases ? (
          !error && <p className="text-stone-500">Loading...</p>
        ) : !leases.some((l) => !l.whyNot) ? (
          <>
            <p className="text-stone-600">No signed lease can take one yet. A notice is given on a signed lease, in a place where the app has the court's notice forms (Colorado for now).</p>
            <button type="button" onClick={onCancel} className={secondaryButton}>
              Close
            </button>
          </>
        ) : (
          <label className="block text-stone-700">
            Which lease is it for?
            <select value={leaseId} onChange={(e) => setLeaseId(e.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm">
              <option value="">Pick the lease...</option>
              {leases.map((l) => (
                <option key={l.id} value={l.id} disabled={Boolean(l.whyNot)}>
                  {l.property} · {l.tenants || "no tenants"} · {longDay(l.startDate)} to {l.endDate ? longDay(l.endDate) : "month to month"}
                  {l.whyNot ? ` (can't: ${l.whyNot})` : ""}
                </option>
              ))}
            </select>
          </label>
        )}
        {lease && data && <LegalNoticeForm key={leaseId} api={api} lease={lease} data={data} onCancel={onCancel} />}
        {leases?.length > 0 && !lease && (
          <button type="button" onClick={onCancel} className={secondaryButton}>
            Cancel
          </button>
        )}
      </div>
    </CardFrame>
  );
}

export default function LegalPage() {
  const api = useApi();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [showClosed, setShowClosed] = useState(false);
  const [adding, setAdding] = useState(false);

  useEffect(() => {
    api.get("/api/legal-issues").then(setData).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const open = data?.issues.filter((i) => i.status === "OPEN") || [];
  const closed = data?.issues.filter((i) => i.status === "CLOSED") || [];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Legal"
        subtitle="Every violation you've given notice for, each tracked on its own. You can also start a notice from the lease page, under Notices."
        actions={
          !adding && (
            <button type="button" onClick={() => setAdding(true)} className={primaryButton}>
              New notice
            </button>
          )
        }
      />
      {adding && <NewNotice api={api} onCancel={() => setAdding(false)} />}
      {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}
      {!data ? (
        !error && <p className="text-sm text-stone-500">Loading...</p>
      ) : (
        <>
          <CardFrame id="open-issues" title={`Open (${open.length})`} alwaysEditable>
            {open.length ? <IssueList issues={open} /> : <p className="text-stone-500">Nothing open.</p>}
          </CardFrame>
          {closed.length > 0 && (
            <CardFrame
              id="closed-issues"
              title={`Closed (${closed.length})`}
              alwaysEditable
              action={
                <button type="button" onClick={() => setShowClosed((v) => !v)} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50">
                  {showClosed ? "Hide" : "Show"}
                </button>
              }
            >
              {showClosed && <IssueList issues={closed} />}
            </CardFrame>
          )}
        </>
      )}
    </div>
  );
}
