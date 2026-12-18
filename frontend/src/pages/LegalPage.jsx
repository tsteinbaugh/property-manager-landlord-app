import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { CardFrame, PageHeader } from "../components/PageSections";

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

export default function LegalPage() {
  const api = useApi();
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [showClosed, setShowClosed] = useState(false);

  useEffect(() => {
    api.get("/api/legal-issues").then(setData).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const open = data?.issues.filter((i) => i.status === "OPEN") || [];
  const closed = data?.issues.filter((i) => i.status === "CLOSED") || [];

  return (
    <div className="space-y-6">
      <PageHeader title="Legal" subtitle="Every violation you've given notice for, each tracked on its own. To start one, open the lease and pick an eviction notice under Notices → New notice." />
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
