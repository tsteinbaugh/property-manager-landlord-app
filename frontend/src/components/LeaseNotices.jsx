import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import { NewNoticeForm, SentNotice } from "./FormalNoticesCard";
import { EmergencyForm, Visit, VisitForm, blank } from "./VisitsCard";
import LegalNoticeForm from "./LegalNoticeForm";

// The lease page's Notices section (Taylor, 2026-12-14): "Notices sent" and
// "Visits" in one place. Three cards:
// - New notice: the dropdown, with the two entry notices beside the formal ones.
//   "Notice of intent to enter" schedules the visit, then its notice opens;
//   "Notice of an emergency entry" records the entry, then its notice of entry opens.
// - Upcoming visits: each scheduled visit with its notices inside it.
// - Log (folded): everything done, newest first. A formal notice is one entry; a
//   past or cancelled visit, or an emergency entry, is one entry with its notices
//   inside, so a visit's notice is never listed twice.
const smallButton = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const input = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm";
const ENTRY = { INTENT: "__intent_to_enter", EMERGENCY: "__emergency_entry" };
// The court's eviction notices (Legal Tracker, 2026-12-17).
const COURT = "__court_notice";
const TONE = { todo: "text-amber-800", act: "text-red-700", wait: "text-stone-700", done: "text-stone-500" };

export default function LeaseNotices({ lease }) {
  const api = useApi();
  const noticesBase = `/api/leases/${lease.id}/formal-notices`;
  const visitsBase = `/api/leases/${lease.id}/visits`;
  const [notices, setNotices] = useState(null);
  const [visitData, setVisitData] = useState(null);
  const [legal, setLegal] = useState(null);
  const [kind, setKind] = useState("");
  const [initial, setInitial] = useState({});
  const [error, setError] = useState(null);
  const [logOpen, setLogOpen] = useState(false);
  // A visit just scheduled or an emergency entry just recorded: its notice opens.
  const [justSaved, setJustSaved] = useState(null);
  const [params] = useSearchParams();
  const asked = params.get("notice");

  const loadNotices = () => api.get(noticesBase).then(setNotices);
  useEffect(() => {
    Promise.all([api.get(noticesBase), api.get(visitsBase), api.get(`/api/leases/${lease.id}/legal-notices`).catch(() => null)])
      .then(([n, v, lg]) => {
        setNotices(n);
        setVisitData(v);
        setLegal(lg);
        // "Send the notice" on a reminder: open that notice, filled in.
        if (asked && n.kinds.some((k) => k.key === asked)) {
          setKind(asked);
          const pick = (keys) => Object.fromEntries(keys.map((k) => [k, params.get(k) || ""]).filter(([, x]) => x));
          setInitial(asked === "RENT_INCREASE" ? pick(["newRent", "effectiveOn"]) : asked === "MTM_END" ? { endsOn: n.mtm?.earliest || "" } : {});
        }
        // "Schedule a visit" from an inspection or a repair request.
        if (params.get("schedule")) {
          setKind(ENTRY.INTENT);
          setInitial({ ...blank, purpose: params.get("schedule"), maintenanceRequestId: params.get("requestId") || "", inspectionId: params.get("inspectionId") || undefined, details: params.get("details") || "" });
        }
      })
      .catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lease.id, lease.stage, asked, params.get("schedule"), params.get("requestId"), params.get("inspectionId")]);

  // Once a just-saved visit is drawn, bring it into view.
  useEffect(() => {
    if (!justSaved) return;
    const t = setTimeout(() => document.getElementById(`visit-${justSaved}`)?.scrollIntoView({ behavior: "smooth", block: "start" }), 150);
    return () => clearTimeout(t);
  }, [justSaved]);

  if (!notices || !visitData) return error ? <p className="text-red-700">{error}</p> : null;

  function start(k) {
    setKind(k);
    setInitial(k === "MTM_END" ? { endsOn: notices.mtm?.earliest || "" } : k === ENTRY.INTENT ? blank : {});
  }
  // A visit changed (scheduled, moved, a notice sent, recorded): its notices may have too.
  const visitsChanged = (visits) => {
    setVisitData((d) => ({ ...d, visits }));
    loadNotices().catch(() => null);
  };
  const ctx = { api, base: visitsBase, data: visitData, lease, request: null, propertyId: lease.propertyId, onRequestChange: null };
  const log = { base: noticesBase, api, methods: notices.paperMethods, onChange: (sent) => setNotices((d) => ({ ...d, sent })) };

  const visitIds = new Set(visitData.visits.map((v) => v.id));
  const ofVisit = (v) => notices.sent.filter((n) => n.fields?.visitId === v.id);
  const upcoming = visitData.visits.filter((v) => v.status === "SCHEDULED").sort((a, b) => `${a.date}${a.startTime}`.localeCompare(`${b.date}${b.startTime}`));
  const visitWhen = (v) => (v.status === "CANCELLED" && v.cancelledAt ? new Date(v.cancelledAt) : new Date(`${v.date}T${v.actualStart || v.startTime || "12:00"}`));
  // A visit notice whose visit isn't on this lease's list stays a plain entry.
  const entries = [
    ...notices.sent.filter((n) => !n.fields?.visitId || !visitIds.has(n.fields.visitId)).map((n) => ({ key: `n-${n.id}`, at: new Date(n.sentAt), notice: n })),
    ...visitData.visits.filter((v) => v.status !== "SCHEDULED").map((v) => ({ key: `v-${v.id}`, at: visitWhen(v), visit: v })),
  ].sort((a, b) => b.at - a.at);
  const showLog = logOpen || Boolean(justSaved && entries.some((e) => e.visit?.id === justSaved));

  const kinds = [
    ...notices.kinds,
    { key: ENTRY.INTENT, label: "Notice of intent to enter" },
    { key: ENTRY.EMERGENCY, label: "Notice of an emergency entry" },
    ...(legal?.offered ? [{ key: COURT, label: "Eviction notice (the court's form): unpaid rent, a broken lease term, conduct" }] : []),
  ];
  const saved = (visits, visit) => {
    visitsChanged(visits);
    start("");
    if (visit && !visit.vacant) setJustSaved(visit.id);
  };

  return (
    <>
      <CardFrame id="new-notice" title="New notice" alwaysEditable note="Notices to the tenants: drafted here, sent only when you click Send, and kept exactly as sent.">
        {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
        <select value={kind} onChange={(e) => start(e.target.value)} className={input} aria-label="New notice">
          <option value="">New notice...</option>
          {kinds.map((k) => (
            <option key={k.key} value={k.key}>
              {k.label}
            </option>
          ))}
        </select>
        {kind === ENTRY.INTENT && <VisitForm key={JSON.stringify(initial)} ctx={ctx} initial={initial} onCancel={() => start("")} onSaved={saved} />}
        {kind === ENTRY.EMERGENCY && <EmergencyForm ctx={ctx} onCancel={() => start("")} onSaved={saved} />}
        {kind === COURT && <LegalNoticeForm api={api} lease={lease} data={legal} onCancel={() => start("")} />}
        {kind && !Object.values(ENTRY).includes(kind) && kind !== COURT && (
          <NewNoticeForm
            key={`${kind}:${JSON.stringify(initial)}`}
            api={api}
            base={noticesBase}
            data={notices}
            kind={kind}
            initial={initial}
            onCancel={() => start("")}
            onSent={(sent) => {
              setNotices((d) => ({ ...d, sent }));
              start("");
              setLogOpen(true);
            }}
          />
        )}
      </CardFrame>

      {legal?.issues?.length > 0 && (
        <CardFrame id="legal-issues" title="Legal issues" alwaysEditable note="Each violation is tracked on its own. All of them are on the Legal page.">
          <ul className="divide-y divide-stone-100">
            {legal.issues.map((i) => (
              <li key={i.id} className="py-2">
                <Link to={`/legal/${i.id}`} className="font-medium text-emerald-800 hover:underline">
                  {i.title}
                </Link>
                <p className={TONE[i.tone] || "text-stone-700"}>{i.line}</p>
              </li>
            ))}
          </ul>
        </CardFrame>
      )}

      <CardFrame id="visits" title="Upcoming visits" alwaysEditable>
        {!upcoming.length ? (
          <p className="text-stone-500">No visits scheduled. To schedule one, pick "Notice of intent to enter" under New notice.</p>
        ) : (
          <ul className="space-y-3">
            {upcoming.map((v) => (
              <Visit key={v.id} v={v} ctx={ctx} onChange={visitsChanged} openNotice={v.id === justSaved} sent={ofVisit(v)} log={log} />
            ))}
          </ul>
        )}
      </CardFrame>

      <CardFrame
        id="notices-log"
        title="Notices log"
        alwaysEditable
        action={
          entries.length > 0 && (
            <button type="button" onClick={() => (setLogOpen(!showLog), setJustSaved(null))} className={smallButton}>
              {showLog ? "Hide" : "Show"}
            </button>
          )
        }
      >
        {!entries.length ? (
          <p className="text-stone-500">Nothing sent or recorded yet.</p>
        ) : showLog ? (
          <ul className="space-y-3">
            {entries.map((e) =>
              e.visit ? (
                <Visit key={e.key} v={e.visit} ctx={ctx} onChange={visitsChanged} openNotice={e.visit.id === justSaved} sent={ofVisit(e.visit)} log={log} />
              ) : (
                <SentNotice key={e.key} n={e.notice} {...log} />
              ),
            )}
          </ul>
        ) : (
          <p className="text-stone-600">
            {entries.length} entr{entries.length === 1 ? "y" : "ies"}: notices sent, and past and cancelled visits with their notices.
          </p>
        )}
      </CardFrame>
    </>
  );
}
