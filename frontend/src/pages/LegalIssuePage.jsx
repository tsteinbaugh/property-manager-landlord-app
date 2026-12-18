import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import BackLink from "../components/BackLink";
import { CardFrame, SectionedLayout, primaryButton, secondaryButton } from "../components/PageSections";

// One issue (Legal Tracker, phase 1; Taylor, 2026-12-17): a violation, its
// notice, the delivery log, and the earliest safe day to file. "Issue" until
// it's filed with a case number (phase 2).
const input = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm";
const small = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const money = (n) => `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const longDay = (d) => (d ? new Date(`${String(d).slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : "");
const stamp = (at) => {
  const [d, t] = String(at).split("T");
  const [h, m] = t.split(":").map(Number);
  return `${longDay(d)}, ${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
};
const nowLocal = () => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Denver", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date()).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
};
const TONE = {
  todo: "border-amber-300 bg-amber-50 text-amber-900",
  wait: "border-stone-200 bg-stone-50 text-stone-800",
  act: "border-red-200 bg-red-50 text-red-800",
  done: "border-emerald-200 bg-emerald-50 text-emerald-800",
};

export default function LegalIssuePage() {
  const { id } = useParams();
  const api = useApi();
  const [issue, setIssue] = useState(null);
  const [error, setError] = useState(null);
  const [closing, setClosing] = useState(null);

  const load = () => api.get(`/api/legal-issues/${id}`).then(setIssue).catch((e) => setError(e.message));
  useEffect(() => {
    setIssue(null);
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  if (!issue) return error ? <p className="text-red-700">{error}</p> : <p className="text-sm text-stone-500">Loading...</p>;

  const act = async (fn) => {
    setError(null);
    try {
      await fn();
      await load();
    } catch (e) {
      setError(e.message);
    }
  };
  const open = issue.status === "OPEN";
  const fixedLabel = issue.kind === "UNPAID_RENT" ? "Tenant paid" : "Tenant fixed it";
  const current = [...issue.notices].reverse().find((n) => !n.cancelledAt);

  const sections = [
    {
      key: "steps",
      title: "Steps",
      body: <Steps issue={issue} notice={current} />,
    },
    {
      key: "violation",
      title: "Violation",
      body: (
        <CardFrame id="violation-card" title={issue.kindLabel} alwaysEditable>
          {issue.term && (
            <p>
              <span className="font-medium">Lease term:</span> {issue.term}
              {issue.clauseSection ? ` (${issue.clauseSection})` : ""}
            </p>
          )}
          {issue.clauseText && <p className="whitespace-pre-line rounded border border-stone-200 bg-stone-50 p-3 text-stone-700">{issue.clauseText}</p>}
          {issue.description && (
            <p>
              <span className="font-medium">What happened:</span> {issue.description}
            </p>
          )}
          {issue.repeatOf && (
            <p>
              Repeats an earlier issue:{" "}
              <Link to={`/legal/${issue.repeatOf.id}`} className="text-emerald-800 hover:underline">
                {issue.repeatOf.title}
              </Link>
            </p>
          )}
          {issue.repeats.map((r) => (
            <p key={r.id}>
              Broken again later:{" "}
              <Link to={`/legal/${r.id}`} className="text-emerald-800 hover:underline">
                {r.title}
              </Link>
            </p>
          ))}
          {issue.related.length > 0 && (
            <div>
              <p className="font-medium">On the same notice:</p>
              {issue.related.map((r) => (
                <p key={r.id}>
                  <Link to={`/legal/${r.id}`} className="text-emerald-800 hover:underline">
                    {r.title}
                  </Link>{" "}
                  <span className="text-stone-500">({r.status === "OPEN" ? "open" : "closed"})</span>
                </p>
              ))}
            </div>
          )}
          {issue.proofWarning && <p className="text-amber-800">{issue.proofWarning}</p>}
        </CardFrame>
      ),
    },
    {
      key: "notice",
      title: "Notice and delivery",
      body: issue.notices.length ? [...issue.notices].reverse().map((n) => <NoticeCard key={n.id} n={n} act={act} api={api} />) : <p className="text-stone-500">No notice.</p>,
    },
    issue.money && {
      key: "money",
      title: "Money",
      body: (
        <CardFrame id="money-card" title="Rent owed now" alwaysEditable note="From Rent Tracker. Rent only: late fees are kept apart and never counted as rent owed.">
          {issue.money.rows.length ? (
            <ul>
              {issue.money.rows.map((r) => (
                <li key={r.dueDate} className="flex justify-between gap-4">
                  <span>Rent due {longDay(r.dueDate)}</span>
                  <span>{money(r.rent)}</span>
                </li>
              ))}
              <li className="flex justify-between gap-4 border-t border-stone-200 pt-1 font-medium">
                <span>Total rent owed</span>
                <span>{money(issue.money.amount)}</span>
              </li>
            </ul>
          ) : (
            <p className="text-emerald-800">No rent owed now.</p>
          )}
          {issue.money.lateFees > 0 && <p className="text-stone-600">Late fees owed, separately: {money(issue.money.lateFees)}</p>}
          <Link to={`/leases/${issue.leaseId}#rent-payment`} className="text-emerald-800 hover:underline">
            Record a payment on the lease
          </Link>
          {issue.receipts.length > 0 && (
            <div>
              <p className="font-medium">Receipts with a reservation of rights</p>
              {issue.receipts.map((r) => (
                <p key={r.id} className="text-stone-700">
                  No. {r.number}, {longDay(r.createdAt)}: {r.note}
                </p>
              ))}
            </div>
          )}
        </CardFrame>
      ),
    },
    issue.court && {
      key: "court",
      title: "Your court",
      body: (
        <CardFrame id="court-card" title={issue.court.court} alwaysEditable>
          {issue.court.locations.map((l) => (
            <p key={l.address}>
              {l.name ? `${l.name}: ` : ""}
              {l.address}
              {l.phone ? ` · ${l.phone}` : ""}
            </p>
          ))}
          {issue.court.file && <p className="text-stone-700">Filing: {issue.court.file}</p>}
          {issue.court.selfHelp && <p className="text-stone-700">Self-help center: {issue.court.selfHelp}</p>}
          <p className="text-stone-500">Filing the case (the complaint and summons) comes next in the Legal Tracker.</p>
        </CardFrame>
      ),
    },
    {
      key: "history",
      title: "History",
      body: <History issue={issue} />,
    },
  ].filter(Boolean);

  return (
    <div className="space-y-6">
      <BackLink fallback="/legal" />
      {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <h1 className="flex flex-wrap items-center gap-3 text-2xl text-stone-900">
              {issue.title}
              <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-700">Issue</span>
            </h1>
            <p className="text-sm text-stone-600">
              {issue.tenants} ·{" "}
              <Link to={`/leases/${issue.leaseId}`} className="text-emerald-800 hover:underline">
                {issue.address}
              </Link>
            </p>
          </div>
          {open && (
            <div className="flex flex-wrap gap-2">
              <button type="button" className={small} onClick={() => setClosing(issue.kind === "UNPAID_RENT" ? "PAID" : "FIXED")}>
                {fixedLabel}
              </button>
              <button type="button" className={small} onClick={() => setClosing("MOVED_OUT")}>
                Tenant moved out
              </button>
              <button type="button" className={small} onClick={() => setClosing("DROPPED")}>
                Drop it
              </button>
            </div>
          )}
        </div>
        <p className={`rounded-lg border px-3 py-2 text-sm ${TONE[issue.tone] || TONE.wait}`}>{issue.line}</p>
        {open && issue.fileFrom && (
          <p className="text-sm text-stone-800">
            <span className="font-medium">Earliest safe day to file:</span> {longDay(issue.fileFrom)}. <span className="text-stone-600">{issue.fileWhy}</span>
          </p>
        )}
        {closing && (
          <CloseForm
            how={closing}
            label={{ PAID: "Tenant paid", FIXED: "Tenant fixed it", MOVED_OUT: "Tenant moved out", DROPPED: "Drop it" }[closing]}
            related={issue.related.filter((r) => r.status === "OPEN")}
            onCancel={() => setClosing(null)}
            onSave={(note) => act(async () => (await api.post(`/api/legal-issues/${issue.id}/close`, { how: closing, note }), setClosing(null)))}
          />
        )}
      </div>

      <SectionedLayout sections={sections} />
    </div>
  );
}

function CloseForm({ how, label, related, onCancel, onSave }) {
  const [note, setNote] = useState("");
  return (
    <div className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3 text-sm">
      <p className="font-medium">{label}: close this issue</p>
      {related.length > 0 && <p className="text-stone-600">This closes this issue only. {related.map((r) => r.title).join(", ")} stay{related.length === 1 ? "s" : ""} open.</p>}
      {how === "MOVED_OUT" && <p className="text-stone-600">Record the move-out on the lease's Move-out card too.</p>}
      <label className="block text-stone-700">
        Note (optional)
        <input value={note} onChange={(e) => setNote(e.target.value)} className={`${input} mt-1 block w-full`} />
      </label>
      <div className="flex gap-2">
        <button type="button" className={primaryButton} onClick={() => onSave(note)}>
          Close the issue
        </button>
        <button type="button" className={secondaryButton} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

// Where the issue is: notice made, printed, delivered, time runs out, file.
function Steps({ issue, notice }) {
  const steps = [
    ["Notice made", Boolean(notice)],
    ["Printed", Boolean(notice?.printedAt)],
    ["Delivered", Boolean(notice?.servedOn), notice?.servedOn ? longDay(notice.servedOn) : notice ? `Planned ${longDay(notice.plannedOn)}` : null],
    ["The tenant's time runs out", issue.tone === "act", notice ? `${longDay(notice.moveOutOn)}, 11:59 PM` : null],
    ["File the eviction", false, issue.fileFrom ? `From ${longDay(issue.fileFrom)}` : null],
  ];
  return (
    <CardFrame id="steps-card" title="Where it stands" alwaysEditable>
      <ol className="space-y-1">
        {steps.map(([label, done, when]) => (
          <li key={label} className="flex items-start gap-2">
            <span className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] ${done ? "bg-emerald-600 text-white" : "border border-stone-300"}`}>{done ? "✓" : ""}</span>
            <span>
              {label}
              {when && <span className="text-stone-500"> · {when}</span>}
            </span>
          </li>
        ))}
      </ol>
    </CardFrame>
  );
}

function NoticeCard({ n, act, api }) {
  const [editing, setEditing] = useState(false);
  const [logging, setLogging] = useState(false);
  const [redo, setRedo] = useState(null);
  const locked = Boolean(n.lockedAt);
  const status = n.cancelledAt ? "Cancelled" : n.servedOn ? `Delivered ${longDay(n.servedOn)} (${n.serviceMethod === "POSTING" ? "posted on the door" : "in person"})` : locked ? "Delivery tried" : n.printedAt ? "Printed, not delivered yet" : "Not printed yet";

  async function print() {
    const { downloadUrl } = await api.post(`/api/legal-notices/${n.id}/print`);
    window.open(downloadUrl, "_blank", "noopener,noreferrer");
  }

  return (
    <CardFrame id={`notice-${n.id}`} title={n.formLabel} alwaysEditable note={`${status}. The court's form, ${n.revised}.`}>
      {n.cancelledAt ? (
        <p className="text-stone-500">Replaced or cancelled {longDay(n.cancelledAt)}.</p>
      ) : (
        <>
          <p>
            For: {n.reasons.map((r) => (r.term ? `${r.label.toLowerCase()} (${r.term})` : r.label.toLowerCase())).join(", ")}
            {n.answers?.backup ? " · a backup to the Notice to Terminate" : ""}
          </p>
          <p>
            Move out by <strong>{longDay(n.moveOutOn)}, 11:59 PM</strong>
            {!n.servedOn && <span className="text-stone-600"> · planned delivery {longDay(n.plannedOn)}</span>}
          </p>
          {n.warnings.map((w) => (
            <p key={w} className="rounded border border-amber-200 bg-amber-50 px-2 py-1 text-amber-900">
              {w}
            </p>
          ))}
          {n.delivery.next && <p className="font-medium text-stone-800">{n.delivery.next}</p>}
          <div className="flex flex-wrap gap-2">
            <button type="button" className={small} onClick={() => act(print)}>
              {n.servedOn ? "Print it as delivered (for the court file)" : n.printedAt ? "Print again" : "Print the court's form"}
            </button>
            {!locked && (
              <button type="button" className={small} onClick={() => setEditing((v) => !v)}>
                Edit
              </button>
            )}
            {!n.servedOn && (
              <button type="button" className={small} onClick={() => setLogging((v) => !v)}>
                Log a delivery try
              </button>
            )}
            {(n.delivery.late || (locked && !n.servedOn)) && (
              <button type="button" className={small} onClick={() => setRedo((v) => (v == null ? "" : null))}>
                Start a new notice with a later date
              </button>
            )}
            {!locked && (
              <button type="button" className="px-2 text-sm text-red-600 hover:underline" onClick={() => act(() => api.post(`/api/legal-notices/${n.id}/cancel`))}>
                Cancel this notice
              </button>
            )}
          </div>
          {!locked && <p className="text-xs text-stone-500">You can edit and reprint it until you log the first delivery try; then it's fixed. Sign and date it by hand before delivering.</p>}
          {n.servedOn && <p className="text-xs text-stone-500">The printed copy has the service section filled in; sign it there for the court file.</p>}
          {editing && <EditNotice n={n} onCancel={() => setEditing(false)} onSave={(body) => act(async () => (await api.patch(`/api/legal-notices/${n.id}`, body), setEditing(false)))} />}
          {logging && <AttemptForm n={n} onCancel={() => setLogging(false)} onSave={(body) => act(async () => (await api.post(`/api/legal-notices/${n.id}/attempts`, body), setLogging(false)))} />}
          {redo != null && (
            <div className="flex flex-wrap items-end gap-2 rounded-lg border border-stone-200 bg-stone-50 p-3">
              <label className="text-stone-700">
                New planned delivery day
                <input type="date" value={redo} onChange={(e) => setRedo(e.target.value)} className={`${input} mt-1 block`} />
              </label>
              <button type="button" disabled={!redo} className={primaryButton} onClick={() => act(async () => (await api.post(`/api/legal-notices/${n.id}/redo`, { plannedOn: redo }), setRedo(null)))}>
                Make the new notice
              </button>
            </div>
          )}
        </>
      )}
      {n.attempts.length > 0 && (
        <div>
          <p className="font-medium">Delivery log</p>
          <ul className="space-y-0.5">
            {n.attempts.map((a) => (
              <li key={a.id}>
                {stamp(a.at)}: {a.outcomeLabel}
                {a.person ? ` (${a.person})` : ""}
                {a.note ? <span className="text-stone-600"> · {a.note}</span> : null}
              </li>
            ))}
          </ul>
        </div>
      )}
    </CardFrame>
  );
}

function EditNotice({ n, onCancel, onSave }) {
  const [plannedOn, setPlannedOn] = useState(n.plannedOn);
  const [reasons, setReasons] = useState(n.reasons.map((r) => ({ issueId: r.issueId, kind: r.kind, label: r.label, term: r.term, description: r.description || "", amount: r.amount ?? "" })));
  const setR = (i, patch) => setReasons((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  return (
    <div className="space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-3">
      <label className="block text-stone-700">
        The day you plan to deliver it
        <input type="date" value={plannedOn} onChange={(e) => setPlannedOn(e.target.value)} className={`${input} mt-1 block`} />
      </label>
      {reasons.map((r, i) =>
        r.kind === "RENT" ? (
          <label key={r.issueId} className="block text-stone-700">
            Rent owed
            <input type="number" min="0" step="0.01" value={r.amount} onChange={(e) => setR(i, { amount: e.target.value })} className={`${input} mt-1 block w-40`} />
          </label>
        ) : (
          <label key={r.issueId} className="block text-stone-700">
            What happened{r.term ? ` (${r.term})` : ""}
            <textarea value={r.description} onChange={(e) => setR(i, { description: e.target.value })} rows={3} className={`${input} mt-1 block w-full`} />
          </label>
        ),
      )}
      <div className="flex gap-2">
        <button type="button" className={primaryButton} onClick={() => onSave({ plannedOn, reasons: reasons.map((r) => (r.kind === "RENT" ? { issueId: r.issueId, amount: r.amount } : { issueId: r.issueId, description: r.description })) })}>
          Save
        </button>
        <button type="button" className={secondaryButton} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

const OUTCOME_OPTIONS = [
  ["HANDED", "Handed it to the tenant"],
  ["LEFT_WITH_RESIDENT", "Left it with someone over 15 who lives there"],
  ["NO_ONE_HOME", "No one home, or no one answered"],
  ["POSTED", "Posted it on the door"],
];

function AttemptForm({ n, onCancel, onSave }) {
  const [at, setAt] = useState(nowLocal());
  const [outcome, setOutcome] = useState("");
  const [person, setPerson] = useState("");
  const [note, setNote] = useState("");
  const [mailedOn, setMailedOn] = useState("");
  const first = !n.lockedAt;
  return (
    <div className="space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-3">
      <label className="block text-stone-700">
        When
        <input type="datetime-local" value={at} onChange={(e) => setAt(e.target.value)} className={`${input} mt-1 block`} />
      </label>
      <div>
        <p className="text-stone-700">What happened</p>
        {OUTCOME_OPTIONS.map(([v, label]) => (
          <label key={v} className="flex items-center gap-2">
            <input type="radio" checked={outcome === v} onChange={() => setOutcome(v)} className="h-4 w-4" />
            {label}
          </label>
        ))}
      </div>
      {outcome === "LEFT_WITH_RESIDENT" && (
        <label className="block text-stone-700">
          Who took it
          <input value={person} onChange={(e) => setPerson(e.target.value)} className={`${input} mt-1 block w-full`} />
        </label>
      )}
      {outcome === "POSTED" && <p className="text-stone-600">Take a photo of the notice on the door and keep it.</p>}
      {outcome === "POSTED" && n.answers?.victimSurvivor && (
        <label className="block text-stone-700">
          Day the certified-mail copy was sent
          <input type="date" value={mailedOn} onChange={(e) => setMailedOn(e.target.value)} className={`${input} mt-1 block`} />
        </label>
      )}
      <label className="block text-stone-700">
        Note (optional)
        <input value={note} onChange={(e) => setNote(e.target.value)} className={`${input} mt-1 block w-full`} />
      </label>
      {first && <p className="text-amber-800">Logging this try fixes the notice: after this it can't be edited or reprinted with changes.</p>}
      <div className="flex gap-2">
        <button type="button" disabled={!outcome || !at} className={primaryButton} onClick={() => onSave({ at, outcome, person, note, mailedOn: mailedOn || undefined })}>
          Save the try
        </button>
        <button type="button" className={secondaryButton} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

function History({ issue }) {
  const events = [[issue.createdAt, "Issue opened"]];
  for (const n of issue.notices) {
    events.push([n.createdAt, `${n.formLabel} made`]);
    if (n.printedAt) events.push([n.printedAt, `${n.formLabel} first printed`]);
    for (const a of n.attempts) events.push([`${a.at}:00Z`, `Delivery try: ${a.outcomeLabel.toLowerCase()}`]);
    if (n.cancelledAt) events.push([n.cancelledAt, `${n.formLabel} cancelled`]);
  }
  if (issue.closedAt) events.push([issue.closedAt, `Closed: ${issue.closedHow ? { PAID: "tenant paid", FIXED: "tenant fixed it", MOVED_OUT: "tenant moved out", DROPPED: "dropped" }[issue.closedHow] : ""}`]);
  events.sort((a, b) => new Date(a[0]) - new Date(b[0]));
  return (
    <CardFrame id="history-card" title="History" alwaysEditable>
      <ul className="space-y-0.5">
        {events.map(([at, what], i) => (
          <li key={i}>
            <span className="text-stone-500">{longDay(String(new Date(at).toISOString()).slice(0, 10))}:</span> {what}
          </li>
        ))}
      </ul>
    </CardFrame>
  );
}
