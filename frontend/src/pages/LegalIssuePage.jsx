import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import BackLink from "../components/BackLink";
import YesNo from "../components/YesNo";
import NoticeDocuments from "../components/NoticeDocuments";
import LegalProof from "../components/LegalProof";
import LegalMediation from "../components/LegalMediation";
import LegalFiling from "../components/LegalFiling";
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
        </CardFrame>
      ),
    },
    {
      key: "proof",
      title: "Proof",
      left: (issue.proof.warning ? 1 : 0) + issue.proof.items.filter((p) => p.warning).length,
      body: <LegalProof issueId={issue.id} proof={issue.proof} api={api} onChange={load} />,
    },
    issue.mediation && {
      key: "mediation",
      title: "Mediation",
      left: issue.mediation.tone === "todo" || issue.mediation.tone === "act" ? 1 : 0,
      body: <LegalMediation issueId={issue.id} leaseId={issue.leaseId} m={issue.mediation} api={api} onChange={load} />,
    },
    {
      key: "notice",
      title: "Notice and delivery",
      body: (
        <>
          {/* Ask about benefits the day the notice is delivered (Taylor, 2026-12-18): they answer by the end of the notice's time, so it adds no wait. Not offered to an exempt owner. */}
          {open && issue.mediation?.draft && current?.servedOn && (
            <div className="space-y-2 rounded-xl border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
              <p>
                Delivered. Now ask the tenants whether they receive SSI, SSDI or Colorado Works cash assistance: they answer by {longDay(issue.mediation.draft.answerBy)}, the end of the notice's time, so it adds no wait before you can file.
              </p>
              <div className="flex flex-wrap gap-2">
                <button type="button" className={primaryButton} onClick={() => act(() => api.post(`/api/legal-issues/${issue.id}/benefits-question`))}>
                  Ask the tenants
                </button>
                <a href="#mediation-card" className={secondaryButton}>
                  See the question
                </a>
              </div>
            </div>
          )}
          {issue.notices.length ? [...issue.notices].reverse().map((n) => <NoticeCard key={n.id} n={n} act={act} api={api} />) : <p className="text-stone-500">No notice.</p>}
        </>
      ),
    },
    // Filing (phase 2, part 3): once a notice is delivered, or a filing is started.
    ((open && current?.servedOn) || issue.filing) && {
      key: "filing",
      title: "Filing",
      left: issue.filing ? issue.filing.warnings.length : 0,
      body: <LegalFiling issue={issue} api={api} onChange={load} />,
    },
    issue.money && {
      key: "money",
      title: "Money",
      body: (
        <CardFrame id="money-card" title="Rent currently owed" alwaysEditable note="From Rent Tracker. Rent only: late fees are kept apart and never counted as rent owed.">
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
            <p className="text-emerald-800">No rent currently owed.</p>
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
          <p className="text-stone-500">The complaint and summons are prepared in the Filing section once the notice is delivered.</p>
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
  // What the last "Send notification" did, shown until the page changes.
  const [sentNow, setSentNow] = useState(null);
  const [sending, setSending] = useState(false);
  const notify = () =>
    act(async () => {
      setSending(true);
      try {
        const out = await api.post(`/api/legal-notices/${n.id}/send-copy`);
        const s = out.sent || {};
        const done = [["e-mailed", s.emailed], ["texted", s.texted], ["notified in their portal", s.portal]].filter(([, x]) => x?.length).map(([how, x]) => `${how} ${x.join(", ")}`);
        setSentNow({ ok: done.length > 0, text: done.length ? `Sent: ${done.join("; ")}.` : "Nothing was sent: no tenant has an e-mail, a phone that takes texts, or the portal." });
      } finally {
        setSending(false);
      }
    });
  const delivered = Boolean(n.servedOn);
  const attempted = n.attempts.length > 0;
  const misses = n.attempts.filter((a) => a.outcome === "NO_ONE_HOME").length;
  const status = n.cancelledAt
    ? "Cancelled"
    : delivered
      ? `Delivered ${longDay(n.servedOn)} (${n.serviceMethod === "POSTING" ? "posted on the door" : "in person"})`
      : attempted
        ? `No one home on ${misses} attempt${misses === 1 ? "" : "s"}`
        : n.printedAt
          ? "Printed, not delivered yet"
          : "Not printed yet";
  // The last attempt's day: after it, the next attempt needs a later day and a new copy.
  const lastAttempt = attempted ? n.attempts[n.attempts.length - 1].at.slice(0, 10) : null;
  const needsDay = Boolean(n.delivery.needsDay);

  async function print() {
    const { downloadUrl } = await api.post(`/api/legal-notices/${n.id}/print`);
    window.open(downloadUrl, "_blank", "noopener,noreferrer");
  }

  async function saveAttempt(body, photos) {
    const out = await api.post(`/api/legal-notices/${n.id}/attempts`, body);
    for (const file of photos) await uploadPhoto(api, n.id, out.attemptId, file);
    setLogging(false);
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
            {!delivered && !needsDay && <span className="text-stone-600"> · {attempted ? "next attempt" : "planned delivery"} {longDay(n.plannedOn)}</span>}
          </p>
          {n.warnings.map((w) => (
            <p key={w} className="[overflow-wrap:anywhere] rounded border border-amber-200 bg-amber-50 px-2 py-1 text-amber-900">
              {w}
            </p>
          ))}
          {n.needsReprint && !needsDay && (
            <p className="rounded border border-amber-200 bg-amber-50 px-2 py-1 text-amber-900">The copy you printed has an earlier move-out date. Print the copy for {longDay(n.plannedOn)} and take that one.</p>
          )}
          {!delivered && <NoticeDocuments documents={n.documents} />}
          {n.delivery.next && <p className="font-medium text-stone-800">{n.delivery.next}</p>}
          <div className="flex flex-wrap gap-2">
            {needsDay ? (
              <button type="button" className={primaryButton} onClick={() => setEditing(true)}>
                Pick the next attempt's day
              </button>
            ) : (
              <button type="button" className={small} onClick={() => act(print)}>
                {delivered ? "Print it as delivered (for the court file)" : attempted ? `Print the copy for ${longDay(n.plannedOn)}` : n.printedAt ? "Print again" : "Print the court's form"}
              </button>
            )}
            {!delivered && !needsDay && (
              <button type="button" className={small} onClick={() => setEditing((v) => !v)}>
                {attempted ? "Change the next attempt's day" : "Edit"}
              </button>
            )}
            {!delivered && !needsDay && (
              <button type="button" className={small} onClick={() => setLogging((v) => !v)}>
                Log a delivery attempt
              </button>
            )}
            {(n.delivery.late || n.delivery.documentsMissing) && (
              <button type="button" className={small} onClick={() => setRedo((v) => (v == null ? "" : null))}>
                Start a new notice with a later date
              </button>
            )}
            {!delivered && (
              <button type="button" className="px-2 text-sm text-red-600 hover:underline" onClick={() => act(() => api.post(`/api/legal-notices/${n.id}/cancel`))}>
                Cancel this notice
              </button>
            )}
          </div>
          {!delivered && (
            <p className="text-xs text-stone-500">
              Sign and date it by hand before delivering. Its "Date Served" is {longDay(n.plannedOn)}, so deliver it that day. Once you log the delivery, print it again as delivered (with how it was served) for the court file. You can edit it until it's delivered.
            </p>
          )}
          {delivered && <p className="text-xs text-stone-500">The as-delivered copy has the "Date Served" part filled in, with how it was served; sign it there for the court file.</p>}
          {delivered && !n.cancelledAt && (
            <div className="space-y-1 rounded-lg border border-stone-200 bg-stone-50 p-3">
              {sentNow && <p className={`rounded border px-2 py-1 font-medium ${sentNow.ok ? "border-emerald-200 bg-emerald-50 text-emerald-800" : "border-amber-200 bg-amber-50 text-amber-900"}`}>{sentNow.text}</p>}
              {n.answers?.copySentAt ? (
                <>
                  <p>Tenants notified {new Date(n.answers.copySentAt).toLocaleString("en-US", { timeZone: "America/Denver", dateStyle: "long", timeStyle: "short" })}. The copy is in the lease page's Notices log.</p>
                  {[
                    ["E-mailed", n.answers.copySentTo?.emailed],
                    ["Texted", n.answers.copySentTo?.texted],
                    ["In their portal", n.answers.copySentTo?.portal],
                    ["Not reached (no e-mail, texting phone or portal)", n.answers.copySentTo?.none],
                  ]
                    .filter(([, names]) => names?.length)
                    .map(([label, names]) => (
                      <p key={label} className="text-stone-600">
                        {label}: {names.join(", ")}
                      </p>
                    ))}
                  {n.answers.copySentTo?.none?.length > 0 && (
                    <>
                      <p className="text-stone-600">Add an e-mail or a phone that takes texts on their tenant page, then send it to them.</p>
                      <button type="button" className={small} disabled={sending} onClick={notify}>
                        {sending ? "Sending..." : "Send to tenants not reached"}
                      </button>
                    </>
                  )}
                </>
              ) : (
                <>
                  <p>Let the tenants know: an e-mail with a copy, a text and a portal notification, to each tenant you have them for. The paper you delivered is still the notice.</p>
                  <button type="button" className={small} disabled={sending} onClick={notify}>
                    {sending ? "Sending..." : "Send notification to tenants"}
                  </button>
                </>
              )}
            </div>
          )}
          {editing && (
            <EditNotice
              n={n}
              nextAttempt={attempted}
              lastAttempt={lastAttempt}
              onCancel={() => setEditing(false)}
              onSave={(body) => act(async () => (await api.patch(`/api/legal-notices/${n.id}`, body), setEditing(false)))}
            />
          )}
          {logging && <AttemptForm n={n} onCancel={() => setLogging(false)} onSave={(body, photos) => act(() => saveAttempt(body, photos))} />}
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
      {attempted && (
        <div>
          <p className="font-medium">Delivery log</p>
          <ul className="space-y-2">
            {n.attempts.map((a) => (
              <AttemptRow key={a.id} a={a} n={n} api={api} act={act} />
            ))}
          </ul>
        </div>
      )}
    </CardFrame>
  );
}

const PHOTO_TYPES = ["image/jpeg", "image/png", "image/heic", "image/heif", "image/webp"];
async function uploadPhoto(api, noticeId, attemptId, file) {
  const base = `/api/legal-notices/${noticeId}/attempts/${attemptId}/photos`;
  const { uploadUrl, key } = await api.post(`${base}/upload-url`, { fileName: file.name, contentType: file.type });
  const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
  if (!put.ok) throw new Error("The photo didn't upload. Try again.");
  await api.post(base, { key });
}

// One line of the delivery log, with its photos (the notice on the door).
function AttemptRow({ a, n, api, act }) {
  const [urls, setUrls] = useState(null);
  const who = a.outcome === "HANDED" && a.tenantName ? `Handed to ${a.tenantName}` : a.outcome === "LEFT_WITH_RESIDENT" && a.person ? `Left with ${a.person}, who lives there` : a.outcomeLabel;
  return (
    <li className="space-y-1">
      <p>
        {stamp(a.at)}: {who}
        {a.note ? <span className="text-stone-600"> · {a.note}</span> : null}
      </p>
      {a.documentsGiven?.map((d) => (
        <p key={d.id} className={d.given ? "text-stone-600" : "text-amber-800"}>
          {d.title}: {d.given ? "given with it" : "not given with it"}
        </p>
      ))}
      {(a.photoCount > 0 || a.outcome === "POSTED") && (
        <div className="flex flex-wrap items-center gap-2 text-sm">
          {a.photoCount > 0 &&
            (urls ? (
              urls.map((p, i) => (
                <a key={p.key} href={p.url} target="_blank" rel="noopener noreferrer" className="text-emerald-700 hover:underline">
                  Photo {i + 1}
                </a>
              ))
            ) : (
              <button type="button" className="text-emerald-700 hover:underline" onClick={() => act(async () => setUrls(await api.get(`/api/legal-notices/${n.id}/attempts/${a.id}/photos`)))}>
                {a.photoCount} photo{a.photoCount === 1 ? "" : "s"}: show
              </button>
            ))}
          {a.outcome === "POSTED" && (
            <label className="cursor-pointer text-emerald-700 hover:underline">
              Add a photo
              <input
                type="file"
                accept={PHOTO_TYPES.join(",")}
                multiple
                className="hidden"
                onChange={(e) => {
                  const files = [...e.target.files];
                  e.target.value = "";
                  act(async () => {
                    for (const f of files) await uploadPhoto(api, n.id, a.id, f);
                    setUrls(null);
                  });
                }}
              />
            </label>
          )}
        </div>
      )}
    </li>
  );
}

function EditNotice({ n, nextAttempt, lastAttempt, onCancel, onSave }) {
  const dayAfter = (d) => new Date(Date.parse(`${d}T12:00:00Z`) + 86400000).toISOString().slice(0, 10);
  const [plannedOn, setPlannedOn] = useState(nextAttempt && n.plannedOn <= lastAttempt ? dayAfter(lastAttempt) : n.plannedOn);
  const [reasons, setReasons] = useState(n.reasons.filter((r) => r.kind !== "RENT").map((r) => ({ issueId: r.issueId, kind: r.kind, label: r.label, term: r.term, description: r.description || "" })));
  const setR = (i, patch) => setReasons((rs) => rs.map((r, j) => (j === i ? { ...r, ...patch } : r)));
  return (
    <div className="space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-3">
      <label className="block text-stone-700">
        {nextAttempt ? "The day of your next attempt" : "The day you plan to deliver it"}
        <input type="date" value={plannedOn} min={lastAttempt || undefined} onChange={(e) => setPlannedOn(e.target.value)} className={`${input} mt-1 block`} />
        <span className="mt-1 block text-xs text-stone-500">The move-out date is counted from this day. Print the new copy before you go.</span>
      </label>
      {!nextAttempt && n.reasons.some((r) => r.kind === "RENT") && <p className="text-stone-600">The rent owed is taken again from Rent Tracker when you save.</p>}
      {!nextAttempt &&
        reasons.map((r, i) => (
          <label key={r.issueId} className="block text-stone-700">
            What happened{r.term ? ` (${r.term})` : ""}
            <textarea value={r.description} onChange={(e) => setR(i, { description: e.target.value })} rows={3} className={`${input} mt-1 block w-full`} />
          </label>
        ))}
      <div className="flex gap-2">
        <button type="button" disabled={!plannedOn} className={primaryButton} onClick={() => onSave(nextAttempt ? { plannedOn } : { plannedOn, reasons: reasons.map((r) => ({ issueId: r.issueId, description: r.description })) })}>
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
  ["HANDED", "Handed it to a tenant"],
  ["LEFT_WITH_RESIDENT", "Left it with someone over 15 who lives there"],
  ["NO_ONE_HOME", "No one home, or no one answered"],
  ["POSTED", "Posted it on the door"],
];

function AttemptForm({ n, onCancel, onSave }) {
  const [at, setAt] = useState(nowLocal());
  const [outcome, setOutcome] = useState("");
  const [tenantId, setTenantId] = useState(n.tenants.length === 1 ? n.tenants[0].id : "");
  const [person, setPerson] = useState("");
  const [note, setNote] = useState("");
  const [mailedOn, setMailedOn] = useState("");
  const [photos, setPhotos] = useState([]);
  const [given, setGiven] = useState({});
  const delivers = ["HANDED", "LEFT_WITH_RESIDENT", "POSTED"].includes(outcome);
  const docs = delivers ? n.documents || [] : [];
  const ready = at && outcome && (outcome !== "HANDED" || tenantId) && (outcome !== "LEFT_WITH_RESIDENT" || person.trim()) && docs.every((d) => !d.required || typeof given[d.id] === "boolean");
  return (
    <div className="space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-3">
      <label className="block text-stone-700">
        When
        <input type="datetime-local" value={at} onChange={(e) => setAt(e.target.value)} className={`${input} mt-1 block`} />
      </label>
      <div>
        <p className="text-stone-700">What happened</p>
        {OUTCOME_OPTIONS.map(([v, label]) => {
          // Posting only after the attempts the law requires (Taylor, 2026-12-17).
          const off = v === "POSTED" && !n.delivery.canPost;
          return (
            <label key={v} className={`flex items-center gap-2 ${off ? "text-stone-400" : ""}`}>
              <input type="radio" disabled={off} checked={outcome === v} onChange={() => setOutcome(v)} className="h-4 w-4" />
              {label}
              {off && ` (after ${n.delivery.needed === 1 ? "an attempt" : `${n.delivery.needed} attempts on separate days`} with no one home)`}
            </label>
          );
        })}
      </div>
      {outcome === "HANDED" && n.tenants.length > 1 && (
        <div>
          <p className="text-stone-700">Which tenant?</p>
          {n.tenants.map((t) => (
            <label key={t.id} className="flex items-center gap-2">
              <input type="radio" checked={tenantId === t.id} onChange={() => setTenantId(t.id)} className="h-4 w-4" />
              {t.name}
            </label>
          ))}
        </div>
      )}
      {outcome === "LEFT_WITH_RESIDENT" && (
        <label className="block text-stone-700">
          Name of the person who took it
          <input value={person} onChange={(e) => setPerson(e.target.value)} className={`${input} mt-1 block w-full`} />
        </label>
      )}
      {outcome === "POSTED" && (
        <div className="text-stone-700">
          <p>Photo of the notice on the door</p>
          <label className={`${secondaryButton} mt-1 inline-block cursor-pointer`}>
            {photos.length ? "Choose different photos" : "Upload a photo"}
            <input type="file" accept={PHOTO_TYPES.join(",")} multiple onChange={(e) => setPhotos([...e.target.files])} className="hidden" />
          </label>
          {photos.length > 0 && <p className="mt-1 text-sm">{photos.map((f) => f.name).join(", ")}: uploaded when you save.</p>}
          <p className="mt-1 text-xs text-stone-500">Optional, and you can add one later from the delivery log.</p>
        </div>
      )}
      {outcome === "POSTED" && !n.answers?.victimSurvivor && <p className="text-stone-600">We recommend also mailing a copy by certified mail and keeping the receipt. It isn't required.</p>}
      {outcome === "POSTED" && n.answers?.victimSurvivor && (
        <p className="text-amber-800">For a victim-survivor tenant, also send a copy by certified mail with return receipt (or a commercial carrier with a receipt). The law requires it.</p>
      )}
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
      {docs.map((d) => (
        <div key={d.id}>
          <p className="text-stone-700">
            Did the city's "{d.title}" go with it?{d.required ? "" : " (optional)"}
          </p>
          <YesNo value={given[d.id]} onChange={(v) => setGiven((g) => ({ ...g, [d.id]: v }))} />
          {given[d.id] === false && d.required && <p className="mt-1 text-amber-800">{d.why} To be safe, deliver a new notice with it.</p>}
        </div>
      ))}
      {delivers && at.slice(0, 10) > n.plannedOn && (
        <p className="rounded border border-red-200 bg-red-50 px-2 py-1 text-red-700">
          The copy you have was printed for {longDay(n.plannedOn)}. Delivered on a later day, its move-out date is too early. Don't deliver it: cancel this, change the next attempt's day to the day you'll deliver it, and print a new copy first.
        </p>
      )}
      {delivers && at.slice(0, 10) < n.plannedOn && <p className="text-stone-600">The copy you have was printed for {longDay(n.plannedOn)}. Delivering it earlier is fine: the tenant gets a little more time than the law requires.</p>}
      {delivers && <p className="text-amber-800">Logging the delivery fixes the notice for good, and fills in how it was served.</p>}
      {outcome === "NO_ONE_HOME" && <p className="text-stone-600">After you save, pick the day of your next attempt and print a new copy for it.</p>}
      <div className="flex gap-2">
        <button type="button" disabled={!ready} className={primaryButton} onClick={() => onSave({ at, outcome, tenantId: outcome === "HANDED" ? tenantId : undefined, person: outcome === "LEFT_WITH_RESIDENT" ? person : undefined, note, mailedOn: mailedOn || undefined, documentsGiven: delivers ? given : undefined }, outcome === "POSTED" ? photos : [])}>
          Save the attempt
        </button>
        <button type="button" className={secondaryButton} onClick={onCancel}>
          Cancel
        </button>
      </div>
    </div>
  );
}

// Colorado wall time ("YYYY-MM-DDTHH:mm"), the form attempts are logged in.
const denver = (at) => {
  const p = Object.fromEntries(new Intl.DateTimeFormat("en-US", { timeZone: "America/Denver", hourCycle: "h23", year: "numeric", month: "2-digit", day: "2-digit", hour: "2-digit", minute: "2-digit" }).formatToParts(new Date(at)).map((x) => [x.type, x.value]));
  return `${p.year}-${p.month}-${p.day}T${p.hour}:${p.minute}`;
};

function History({ issue }) {
  const events = [[denver(issue.createdAt), "Issue opened"]];
  for (const n of issue.notices) {
    events.push([denver(n.createdAt), `${n.formLabel} made`]);
    if (n.printedAt) events.push([denver(n.printedAt), `${n.formLabel} first printed`]);
    for (const a of n.attempts) events.push([a.at, `Delivery attempt: ${a.outcomeLabel.toLowerCase()}`]);
    if (n.cancelledAt) events.push([denver(n.cancelledAt), `${n.formLabel} cancelled`]);
  }
  if (issue.closedAt) events.push([denver(issue.closedAt), `Closed: ${issue.closedHow ? { PAID: "tenant paid", FIXED: "tenant fixed it", MOVED_OUT: "tenant moved out", DROPPED: "dropped" }[issue.closedHow] : ""}`]);
  events.sort((a, b) => a[0].localeCompare(b[0]));
  return (
    <CardFrame id="history-card" title="History" alwaysEditable>
      <ul className="space-y-0.5">
        {events.map(([at, what], i) => (
          <li key={i}>
            <span className="text-stone-500">
              {longDay(at.slice(0, 10))}, {new Date(`2000-01-01T${at.slice(11, 16)}:00Z`).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", timeZone: "UTC" })}:
            </span>{" "}
            {what}
          </li>
        ))}
      </ul>
    </CardFrame>
  );
}
