import { useEffect, useState } from "react";
import NeedsAttention from "../components/NeedsAttention";
import { Link, useLocation, useNavigate, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import PortalLayout from "./PortalLayout";
import ConsentQuestion from "./ConsentQuestion";
import { formatDay, formatLocalDay } from "../lib/dates";
import { PERIOD_STATUS, monthLabel } from "../lib/rentTrackerStatus";
import { noticeTiming } from "../lib/noticeTiming";
import AddressFields, { partsOf, partsBody } from "../components/AddressFields";

const money = (n) => (n == null ? "" : `$${Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`);
const ordinal = (n) => `${n}${["th", "st", "nd", "rd"][(n % 100 > 10 && n % 100 < 14) || n % 10 > 3 ? 0 : n % 10]}`;
const ROLE = { PRIMARY: "Tenant", CO_TENANT: "Co-tenant" };
const DEPOSIT = { SECURITY: "Security deposit", PET: "Pet deposit", LAST_MONTH: "Last month's rent, paid in advance" };
const link = "font-medium text-emerald-800 hover:underline";
const wrap = "[overflow-wrap:anywhere]";

function Card({ title, id, children }) {
  return (
    <section id={id} className="scroll-mt-4 space-y-3 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
      <h2 className="text-base font-semibold text-stone-900">{title}</h2>
      {children}
    </section>
  );
}
// Where each of the tenant's To do items opens (Needs attention, 2026-12-11).
const TODO_LINK = {
  INSPECTION: (accessId) => ({ link: `/portal/rentals/${accessId}/inspections`, linkLabel: "Open inspections" }),
  NOTICE: (accessId) => ({ link: `/portal/rentals/${accessId}#moving-out`, linkLabel: "Go to Moving out" }),
  EMAIL_NOTICES: (accessId) => ({ link: `/portal/rentals/${accessId}#email-notices`, linkLabel: "Answer" }),
  NOTICE_RECEIVED: (accessId, it) => ({ link: `/portal/rentals/${accessId}#${it.visitId ? `visit-${it.visitId}` : it.noticeId ? `notice-${it.noticeId}` : "notices"}`, linkLabel: "Open it" }),
  VISIT: (accessId, it) => ({ link: `/portal/rentals/${accessId}#${it.visitId ? `visit-${it.visitId}` : "visits"}`, linkLabel: "Answer" }),
  BENEFITS_QUESTION: (accessId) => ({ link: `/portal/rentals/${accessId}#benefits-question`, linkLabel: "Answer" }),
};

// "Question this charge" (part 6, 2026-12-09): the questions already asked
// about this item, each with its answer, and a box to ask one. The household
// sees every question with the name of who asked.
function Questions({ lease, kind, refKey, ask, label = "Ask about this" }) {
  const [open, setOpen] = useState(false);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const asked = (lease.questions || []).filter((q) => q.kind === kind && q.ref === refKey);
  async function send() {
    setBusy(true);
    setError(null);
    try {
      await ask(lease.id, { kind, ref: refKey, question: text });
      setText("");
      setOpen(false);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  return (
    <div className="space-y-1">
      {asked.map((q) => (
        <div key={q.id} className={`rounded-lg bg-stone-50 px-3 py-2 text-xs text-stone-700 ${wrap}`}>
          <p>
            <span className="font-medium">{q.askedBy || "Your household"} asked {formatLocalDay(q.askedAt)}:</span> {q.question}
          </p>
          <p className={q.answer ? "text-emerald-900" : "text-stone-500"}>{q.answer ? <><span className="font-medium">Landlord's answer, {formatLocalDay(q.answeredAt)}:</span> {q.answer}</> : "Not answered yet."}</p>
        </div>
      ))}
      {!open && (
        <button type="button" onClick={() => setOpen(true)} className="text-xs font-medium text-emerald-800 hover:underline">
          {label}
        </button>
      )}
      {open && (
        <div className="space-y-2">
          <textarea rows={2} value={text} onChange={(e) => setText(e.target.value)} aria-label="Your question" className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm" />
          <div className="flex gap-2">
            <button type="button" disabled={busy || !text.trim()} onClick={send} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
              Send to the landlord
            </button>
            <button type="button" onClick={() => setOpen(false)} className="text-sm text-stone-500 hover:underline">
              Cancel
            </button>
          </div>
          {error && <p className="text-xs text-red-700">{error}</p>}
        </div>
      )}
    </div>
  );
}

const Row = ({ label, children }) =>
  children ? (
    <p className={`text-stone-700 ${wrap}`}>
      <span className="font-medium text-stone-800">{label}:</span> {children}
    </p>
  ) : null;

// One rental in the tenant portal (part 2, read-only; docs/tenant-portal.md,
// 2026-12-09): the lease and documents, rent and charges, the deposit,
// contacts and the property. Paying, signing, repairs and changes come later.
export default function RentalPage() {
  const { accessId } = useParams();
  const api = useApi();
  const [r, setR] = useState(null);
  // A link from the bell or Needs attention ("#visit-<id>", "#notices"): scroll there and
  // outline it in green for a moment, then drop the "#..." from the address so a refresh
  // stays put and the same link works again (Taylor, 2026-12-14).
  const { hash, pathname } = useLocation();
  const navigate = useNavigate();
  const loaded = Boolean(r);
  useEffect(() => {
    if (!loaded || !hash) return;
    const id = decodeURIComponent(hash.slice(1));
    // A visit no longer listed falls back to its card; the page may still be drawing, so try for a moment.
    const fallbacks = [id, ...(id.startsWith("visit-") ? ["visits", "notices"] : id.startsWith("notice-") ? ["notices"] : [])];
    let tries = 0;
    let timer;
    const jump = () => {
      const el = fallbacks.map((x) => document.getElementById(x)).find(Boolean);
      if (!el && tries++ < 20) return (timer = setTimeout(jump, 50));
      navigate(pathname, { replace: true });
      if (!el) return;
      el.scrollIntoView({ behavior: "smooth", block: "start" });
      el.classList.add("ring-2", "ring-emerald-400");
      setTimeout(() => el.classList.remove("ring-2", "ring-emerald-400"), 2500);
    };
    timer = setTimeout(jump, 0);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [hash, loaded]);
  const [isLandlord, setIsLandlord] = useState(false);
  const [consent, setConsent] = useState(undefined);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get(`/api/portal/rentals/${accessId}`).then(setR).catch((e) => setError(e.message));
    api
      .get("/api/portal/me")
      .then((m) => {
        setIsLandlord(m.isLandlord);
        setConsent(m.rentals.find((x) => x.accessId === accessId)?.consent ?? null);
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessId]);

  // A file opens in a new tab; the tab opens first so the browser allows it.
  // A question about a charge; the lease's questions come back updated.
  async function ask(leaseId, body) {
    const { questions } = await api.post(`/api/portal/rentals/${accessId}/leases/${leaseId}/questions`, body);
    setR((prev) => ({ ...prev, leases: prev.leases.map((l) => (l.id === leaseId ? { ...l, questions } : l)) }));
  }

  async function open(kind, id) {
    const w = window.open("", "_blank");
    try {
      const { url } = await api.get(`/api/portal/rentals/${accessId}/files/${kind}/${id}`);
      if (w) w.location = url;
      else window.location.href = url;
    } catch (e) {
      w?.close();
      setError(e.message);
    }
  }
  const FileButton = ({ kind, id, children }) => (
    <button type="button" onClick={() => open(kind, id)} className={link}>
      {children}
    </button>
  );
  // "Ask for a paper copy" (tenant portal design, 2026-12-10): a request the
  // landlord marks sent on the tenant's page.
  async function askPaper(what) {
    setError(null);
    try {
      await api.post(`/api/portal/rentals/${accessId}/requests`, { kind: "PAPER_COPY", what });
      setR(await api.get(`/api/portal/rentals/${accessId}`));
    } catch (e) {
      setError(e.message);
    }
  }
  // "Ask for a receipt" (2026-12-16): answered when the landlord makes it.
  async function askReceipt(ref) {
    setError(null);
    try {
      await api.post(`/api/portal/rentals/${accessId}/requests`, { kind: "RECEIPT", ...ref });
      setR(await api.get(`/api/portal/rentals/${accessId}`));
    } catch (e) {
      setError(e.message);
    }
  }
  const PaperCopy = ({ what }) => {
    const asked = (r?.paperCopies || []).find((p) => p.what === what && p.status !== "DECLINED");
    if (asked) return <span className="text-xs text-stone-500">{asked.status === "APPROVED" ? `Paper copy sent ${formatLocalDay(asked.decidedAt)}` : `Paper copy asked for ${formatLocalDay(asked.at)}`}</span>;
    return (
      <button type="button" onClick={() => askPaper(what)} className="text-xs text-stone-600 hover:underline">
        Ask for a paper copy
      </button>
    );
  };

  if (!r) return <PortalLayout isLandlord={isLandlord}>{error ? <p className="text-sm text-red-700">{error}</p> : <p className="text-sm text-stone-500">Loading...</p>}</PortalLayout>;

  const p = r.property;
  const current = r.leases.find((l) => l.id === r.currentLeaseId);
  const others = r.leases.filter((l) => l.id !== r.currentLeaseId);
  const shown = current || others[0];
  // Notice of intent: the current lease, or a signed one not started yet (Taylor, 2026-12-10).
  const noticeLease = r.leases.find((l) => l.noticeGuide);
  // A visit's notices are on the visit, under Visits; the rest here (Taylor, 2026-12-14).
  const shownVisits = new Set((r.visits || []).map((v) => v.id));
  const otherNotices = (r.notices || []).filter((n) => !n.visitId || !shownVisits.has(n.visitId));
  const opened = (x) => ({ ...x, openedAt: x.openedAt || new Date().toISOString() });
  const noticeOpened = (id) =>
    setR((prev) => ({
      ...prev,
      notices: prev.notices.map((x) => (x.id === id ? opened(x) : x)),
      visits: (prev.visits || []).map((v) => ({ ...v, notices: (v.notices || []).map((x) => (x.deliveryId === id ? opened(x) : x)) })),
      needsAttention: { ...prev.needsAttention, todo: prev.needsAttention.todo.filter((t) => t.key !== `notice-received:${id}`) },
    }));

  return (
    <PortalLayout isLandlord={isLandlord}>
      <Link to="/portal" className="text-sm text-emerald-800 hover:underline">
        ← My rentals
      </Link>
      <div>
        <h1 className="text-xl font-semibold text-stone-900">
          {p.address1}
          {p.address2 ? `, ${p.address2}` : ""}
        </h1>
        <p className="text-sm text-stone-600">
          {p.city}, {p.state} {p.zip}
          {r.landlordName ? ` · Landlord: ${r.landlordName}` : ""}
        </p>
      </div>
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}

      {r.leases.length === 0 && (
        <Card title="Your lease">
          <p className="text-stone-700">There's no lease for you here yet. Once the landlord gives you a lease to sign, it shows here with the rent, the deposit, contacts and the home's rules.</p>
        </Card>
      )}

      <NeedsAttention
        todo={(r.needsAttention?.todo || []).map((it) => ({ ...it, ...(TODO_LINK[it.kind]?.(accessId, it) || {}) }))}
        news={r.needsAttention?.news || []}
        seenPath="/api/portal/notifications/seen"
      />

      <Link to={`/portal/rentals/${accessId}/details`} className="block space-y-1 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm hover:border-emerald-300">
        <h2 className="text-base font-semibold text-stone-900">My details</h2>
        <p className="text-stone-600">Your phone, e-mail, emergency contact, renter's insurance, vehicles and household, and your forwarding address.</p>
      </Link>
      {r.leases.length > 0 && (
        <Link to={`/portal/rentals/${accessId}/repairs`} className="block space-y-1 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm hover:border-emerald-300">
          <h2 className="text-base font-semibold text-stone-900">Repairs</h2>
          <p className="text-stone-600">{current ? "Ask for a repair, with photos, and see where your requests stand." : "Your repair requests and where they stood."}</p>
        </Link>
      )}
      {r.leases.length > 0 && (
        <Link to={`/portal/rentals/${accessId}/inspections`} className="block space-y-1 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm hover:border-emerald-300">
          <h2 className="text-base font-semibold text-stone-900">Inspections</h2>
          <p className="text-stone-600">The move-in basics form, the move-in and move-out inspections your landlord gives you to review, and your own move-in inspection form where your state has one.</p>
        </Link>
      )}
      {(r.benefitsQuestions || []).map((q) => (
        <BenefitsQuestionCard key={q.id} accessId={accessId} q={q} landlord={r.landlordName} onChange={setR} />
      ))}
      {current && <LeaseCard lease={current} current FileButton={FileButton} PaperCopy={PaperCopy} />}
      {noticeLease && <NoticeCard lease={noticeLease} accessId={accessId} onNotices={(notices) => setR((prev) => ({ ...prev, leases: prev.leases.map((l) => (l.id === noticeLease.id ? { ...l, notices } : l)) }))} />}
      {r.visits?.length > 0 && <VisitsCard accessId={accessId} visits={r.visits} onChange={setR} onOpened={noticeOpened} />}
      {shown && <RentCard lease={shown} ask={ask} />}
      {shown && <PaymentsCard lease={shown} FileButton={FileButton} askReceipt={askReceipt} />}
      {shown && <DepositCard lease={shown} FileButton={FileButton} ask={ask} />}
      {shown && <DocumentsCard lease={shown} FileButton={FileButton} PaperCopy={PaperCopy} />}
      {r.contacts && <ContactsCard c={r.contacts} />}
      {r.propertyInfo && <PropertyCard info={r.propertyInfo} codes={r.entryCodes} />}
      {others.length > 0 && (
        <>
          <h2 className="pt-2 text-base font-semibold text-stone-900">{current ? "Earlier leases" : "Your leases"}</h2>
          {others.map((l) => (
            <LeaseCard key={l.id} lease={l} FileButton={FileButton} PaperCopy={PaperCopy} />
          ))}
        </>
      )}
      {consent !== undefined && <ConsentCard accessId={accessId} consent={consent} onChange={setConsent} />}
      {otherNotices.length > 0 && <NoticesCard accessId={accessId} notices={otherNotices} leases={r.leases} ask={ask} onOpened={noticeOpened} />}
      {r.emailNotices && <EmailNoticesCard accessId={accessId} ask={r.emailNotices} onChange={setR} />}
      {r.leases.length > 0 && (
        <p className="px-1 text-sm text-stone-600">
          Coming to the portal: paying and signing online. Until then, contact the landlord directly.
        </p>
      )}
    </PortalLayout>
  );
}

// Visits to the home (Notifications part 5, 2026-12-12): what's coming and
// what happened. The tenant can say they want to be home, ask to reschedule,
// answer a permission request, and in Oregon refuse a particular entry.
const clockWords = (hhmm) => {
  const [h, m] = hhmm.split(":").map(Number);
  if (h === 12 && m === 0) return "noon";
  return `${h % 12 || 12}:${String(m).padStart(2, "0")} ${h < 12 ? "a.m." : "p.m."}`;
};

// A visit's notices, each opened as its PDF (opening it is recorded).
function VisitNotices({ accessId, v, onOpened, all = false }) {
  const api = useApi();
  const [error, setError] = useState(null);
  const list = (v.notices || []).filter((n) => all || n.current);
  if (!list.length) return null;
  async function open(n) {
    setError(null);
    const w = window.open("", "_blank");
    try {
      const { url } = await api.get(`/api/portal/rentals/${accessId}/notices/${n.deliveryId}/pdf-url`);
      if (w) w.location = url;
      else window.location.href = url;
      onOpened(n.deliveryId);
    } catch (e) {
      w?.close();
      setError(e.message);
    }
  }
  return (
    <div className="space-y-1">
      {list.map((n) => (
        <p key={n.deliveryId} className="flex flex-wrap items-center gap-2 text-stone-700">
          <span>
            {n.title}, sent {formatLocalDay(n.sentAt)}
            {!n.current && " (for an earlier time)"}
          </span>
          {!n.openedAt && <span className="rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">New</span>}
          <button type="button" onClick={() => open(n)} className="font-medium text-emerald-800 hover:underline">
            Open notice
          </button>
          {n.openedAt && <span className="text-xs text-stone-500">You opened it on {when(n.openedAt)}.</span>}
        </p>
      ))}
      {error && <p className="text-red-700">{error}</p>}
    </div>
  );
}

function VisitsCard({ accessId, visits, onChange, onOpened }) {
  const upcoming = visits.filter((v) => v.scheduled);
  const past = visits.filter((v) => !v.scheduled);
  return (
    <Card id="visits" title="Visits">
      {upcoming.length === 0 && <p className="text-stone-600">No visits scheduled.</p>}
      <ul className="space-y-3">
        {upcoming.map((v) => (
          <TenantVisit key={v.id} v={v} accessId={accessId} onChange={onChange} onOpened={onOpened} />
        ))}
      </ul>
      {past.length > 0 && (
        <>
          <p className="font-medium text-stone-700">Recent</p>
          <ul className="space-y-2">
            {past.map((v) => (
              <li key={v.id} id={`visit-${v.id}`} className="scroll-mt-4 space-y-1 rounded-lg border border-stone-200 px-3 py-2 text-stone-700">
                <p className={wrap}>
                  <span className="font-medium">{v.emergency ? `Emergency entry: ${v.details}` : `${v.purposeLabel[0].toUpperCase()}${v.purposeLabel.slice(1)}${v.details ? `: ${v.details}` : ""}`}</span>
                </p>
                <p>{v.when}</p>
                {v.outcomeLabel && <p className="text-stone-600">{v.outcomeLabel}{v.outcomeNote ? `: ${v.outcomeNote}` : ""}</p>}
                {v.actualStart && <p className="text-stone-600">Went in at {clockWords(v.actualStart)}{v.actualEnd ? `, left at ${clockWords(v.actualEnd)}` : ""}</p>}
                <VisitNotices accessId={accessId} v={v} onOpened={onOpened} all />
              </li>
            ))}
          </ul>
        </>
      )}
    </Card>
  );
}

function TenantVisit({ v, accessId, onChange, onOpened }) {
  const api = useApi();
  const [asking, setAsking] = useState(null); // "RESCHEDULE" | "REFUSE"
  const [note, setNote] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  async function respond(kind, body = {}) {
    setBusy(true);
    setError(null);
    try {
      onChange(await api.post(`/api/portal/rentals/${accessId}/visits/${v.id}/respond`, { kind, ...body }));
      setAsking(null);
      setNote("");
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  const button = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
  const pending = v.pending.find((p) => p.kind === "RESCHEDULE" || p.kind === "REFUSE");
  return (
    <li id={`visit-${v.id}`} className="scroll-mt-4 space-y-2 rounded-lg border border-stone-200 px-3 py-2">
      <p className={`font-medium text-stone-800 ${wrap}`}>
        {v.purposeLabel[0].toUpperCase() + v.purposeLabel.slice(1)}
        {v.details ? `: ${v.details}` : ""}
      </p>
      <p className="text-stone-700">{v.when}</p>
      {v.who && <p className="text-stone-600">Who's coming: {v.who}</p>}
      {v.tenantShouldBeHome ? (
        <p className="text-amber-800">Please be home for this visit{v.homeReason ? `: ${v.homeReason}` : ""}.</p>
      ) : (
        <p className="text-stone-600">Your presence is not required for this visit.</p>
      )}
      <VisitNotices accessId={accessId} v={v} onOpened={onOpened} />
      {v.confirmAsked && v.canAgree && !pending && <p className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900">Your landlord asks you to confirm that this time works for you.</p>}
      {v.iAgreed && (
        <p className="font-medium text-emerald-700">
          {v.iAgreedAt ? `On ${new Date(v.iAgreedAt).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} at ${new Date(v.iAgreedAt).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })} you` : "You"} indicated that the currently scheduled date and time works for you.
        </p>
      )}
      {!v.tenantShouldBeHome && (
        <label className="flex items-center gap-2 text-stone-700">
          <input type="checkbox" checked={v.iWantHome} disabled={busy} onChange={(e) => respond(e.target.checked ? "WANT_HOME" : "NO_WANT_HOME")} className="h-4 w-4" />
          I want to be home for this visit
        </label>
      )}
      {pending ? (
        <p className="text-stone-600">
          You {pending.kind === "REFUSE" ? "refused this entry" : "asked to reschedule"}
          {pending.note ? `: "${pending.note}"` : ""}. Your landlord has been told.
        </p>
      ) : asking ? (
        <div className="space-y-2">
          <label className="block text-stone-700">
            {asking === "REFUSE" ? "Why (your landlord sees this)" : "What times would work better?"}
            <textarea rows={2} value={note} onChange={(e) => setNote(e.target.value)} className="mt-1 block w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm" />
          </label>
          {asking === "REFUSE" && <p className="text-stone-600">Oregon law lets you refuse a particular entry, but not unreasonably. Your landlord may still enter in an emergency.</p>}
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={busy || (asking === "RESCHEDULE" && !note.trim())} onClick={() => respond(asking, { note })} className={button}>
              Send
            </button>
            <button type="button" onClick={() => setAsking(null)} className={button}>
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <div className="flex flex-wrap gap-2">
          {v.canAgree && (
            <button type="button" disabled={busy} onClick={() => respond("AGREE")} className={button}>
              This works for me
            </button>
          )}
          <button type="button" onClick={() => setAsking("RESCHEDULE")} className={button}>
            Ask to reschedule
          </button>
          {v.canRefuse && (
            <button type="button" onClick={() => setAsking("REFUSE")} className={button}>
              I refuse this entry
            </button>
          )}
        </div>
      )}
      {error && <p className="text-red-700">{error}</p>}
    </li>
  );
}

// Their answer on receiving documents electronically, and changing it; every answer is kept.
function ConsentCard({ accessId, consent, onChange }) {
  const api = useApi();
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState(null);
  async function answer(consented) {
    if (consented === null) return;
    setError(null);
    try {
      const r = await api.post(`/api/portal/rentals/${accessId}/consent`, { consented });
      onChange(r.consent);
      setEditing(false);
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <Card title="Documents electronically">
      {error && <p className="text-red-700">{error}</p>}
      {editing ? (
        <ConsentQuestion value={consent?.consented ?? null} onChange={answer} />
      ) : (
        <p className="text-stone-700">
          {consent?.consented ? "You agreed to receive documents electronically" : "You chose paper: the landlord gives you documents on paper"}
          {consent ? ` (${formatLocalDay(consent.at)}).` : "."}{" "}
          <button type="button" onClick={() => setEditing(true)} className={link}>
            Change
          </button>
        </p>
      )}
    </Card>
  );
}

// Notices from your landlord (part 4, 2026-12-12): each one's PDF; opening it is recorded.
// "December 14, 2026 at 7:10 PM" (Taylor, 2026-12-14).
const when = (t) => `${new Date(t).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" })} at ${new Date(t).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" })}`;

function NoticesCard({ accessId, notices, leases, ask, onOpened }) {
  const api = useApi();
  const [error, setError] = useState(null);
  async function open(n) {
    setError(null);
    try {
      const { url } = await api.get(`/api/portal/rentals/${accessId}/notices/${n.id}/pdf-url`);
      window.open(url, "_blank", "noopener,noreferrer");
      onOpened(n.id);
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <Card id="notices" title="Notices from your landlord">
      {error && <p className="text-red-700">{error}</p>}
      <ul className="space-y-2">
        {notices.map((n) => {
          const lease = leases.find((l) => l.id === n.leaseId);
          return (
            <li key={n.id} id={`notice-${n.id}`} className="scroll-mt-4 space-y-1 rounded-lg px-1 py-1">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-stone-700">
                  <span className="font-medium">{n.title}</span>, sent {formatLocalDay(n.sentAt)}
                  {!n.openedAt && <span className="ml-2 rounded-full bg-amber-100 px-2 py-0.5 text-xs text-amber-800">New</span>}
                </span>
                <button type="button" onClick={() => open(n)} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50">
                  Open
                </button>
              </div>
              {n.replacedBy && <p className="text-xs italic text-stone-500">Replaced by the notice sent {when(n.replacedBy)}.</p>}
              {n.openedAt && <p className="text-xs text-stone-500">You opened this on {when(n.openedAt)}.</p>}
              {/* "Ask about this notice" (Taylor, 2026-12-14: "let's see it"). */}
              {lease?.questions && !String(n.kind || "").startsWith("VISIT_") && <Questions lease={lease} kind="NOTICE" refKey={n.noticeId} ask={ask} label="Ask about this notice" />}
            </li>
          );
        })}
      </ul>
    </Card>
  );
}

// Formal notices by e-mail (2026-12-11): where the law needs the tenant's own
// consent (after its disclosures), or lets the tenant ask for paper instead.
// Colorado's question about benefits before an eviction (Legal Tracker phase 2,
// 2026-12-18): the tenant answers for themselves, in writing; final once sent.
function BenefitsQuestionCard({ accessId, q, landlord, onChange }) {
  const api = useApi();
  const [answer, setAnswer] = useState("");
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  async function send() {
    setBusy(true);
    setError(null);
    try {
      onChange(await api.post(`/api/portal/rentals/${accessId}/benefits/${q.id}`, { answer }));
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }
  return (
    <Card id="benefits-question" title="Question from your landlord">
      <p>
        Colorado law gives a tenant who receives Supplemental Security Income (SSI), Social Security Disability Insurance (SSDI) or Colorado Works cash assistance the right to mediation with the landlord before the landlord files an eviction case. The mediation costs you nothing. {landlord || "Your landlord"} is asking each tenant, as the law has them do.
      </p>
      <p className="font-medium">Do you receive SSI, SSDI or Colorado Works cash assistance?</p>
      <fieldset className="space-y-2">
        <legend className="sr-only">Your answer</legend>
        {q.answers.map((a) => (
          <label key={a.id} className="flex items-center gap-2">
            <input type="radio" name={`benefits-${q.id}`} checked={answer === a.id} onChange={() => setAnswer(a.id)} />
            {a.label}
          </label>
        ))}
      </fieldset>
      <p className="text-stone-600">Please answer by {new Date(`${q.answerBy}T12:00:00Z`).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" })}. If you don't answer, or choose not to say, the landlord may file an eviction case without mediation. Your answer is sent to your landlord and can't be changed afterward.</p>
      {error && <p className="text-red-700">{error}</p>}
      <button type="button" className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50" disabled={!answer || busy} onClick={send}>
        {busy ? "Sending..." : "Send my answer"}
      </button>
    </Card>
  );
}

function EmailNoticesCard({ accessId, ask, onChange }) {
  const api = useApi();
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  async function answer(agreed) {
    setBusy(true);
    setError(null);
    try {
      onChange(await api.post(`/api/portal/rentals/${accessId}/email-notices`, { agreed }));
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  const latest = ask.latest;
  const button = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
  return (
    <Card id="email-notices" title="Notices by e-mail">
      {error && <p className="text-red-700">{error}</p>}
      {ask.mode === "CONSENT" ? (
        <>
          <p className="text-stone-700">Your landlord asks whether you agree to receive notices under your lease by e-mail{ask.email ? `, at ${ask.email}` : ""}. You don't have to agree; without it, notices come on paper.</p>
          {ask.disclosures.length > 0 && (
            <div className="space-y-1">
              <p className="font-medium text-stone-700">Before you answer</p>
              <ul className="list-disc space-y-1 pl-5 text-stone-700">
                {ask.disclosures.map((d, i) => (
                  <li key={i}>{d}</li>
                ))}
              </ul>
            </div>
          )}
          {latest?.agreed ? (
            <div className="space-y-2">
              <p className="text-stone-700">You agreed on {formatLocalDay(latest.at)}.</p>
              {ask.confirmReply && !latest.confirmedAt && <ConfirmTestNotice accessId={accessId} onChange={onChange} />}
              <button type="button" disabled={busy} className={button} onClick={() => answer(false)}>
                Withdraw: send my notices on paper
              </button>
            </div>
          ) : (
            <div className="space-y-2">
              {latest && <p className="text-stone-700">You said no on {formatLocalDay(latest.at)}; notices come on paper.</p>}
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={busy || !ask.email} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50" onClick={() => answer(true)}>
                  I agree to notices by e-mail
                </button>
                {!latest && (
                  <button type="button" disabled={busy} className={button} onClick={() => answer(false)}>
                    No, send them on paper
                  </button>
                )}
              </div>
              {!ask.email && <p className="text-amber-700">Add your e-mail address under My details first.</p>}
            </div>
          )}
        </>
      ) : latest?.agreed === false ? (
        <div className="space-y-2">
          <p className="text-stone-700">You asked for notices on paper on {formatLocalDay(latest.at)}.</p>
          <button type="button" disabled={busy} className={button} onClick={() => answer(true)}>
            Go back to e-mail
          </button>
        </div>
      ) : (
        <div className="space-y-2">
          <p className="text-stone-700">Your lease lets you and your landlord send notices by e-mail{ask.email ? `, to you at ${ask.email}` : ""}. You may ask for notices on paper instead at any time.</p>
          <button type="button" disabled={busy} className={button} onClick={() => answer(false)}>
            Send my notices on paper instead
          </button>
        </div>
      )}
    </Card>
  );
}

// The last step where the law asks for it: open a test notice (a PDF) and enter its code.
function ConfirmTestNotice({ accessId, onChange }) {
  const api = useApi();
  const [code, setCode] = useState("");
  const [error, setError] = useState(null);
  async function open() {
    setError(null);
    try {
      const blob = await api.blob(`/api/portal/rentals/${accessId}/email-notices/test-notice`);
      window.open(URL.createObjectURL(blob), "_blank", "noopener,noreferrer");
    } catch (e) {
      setError(e.message);
    }
  }
  async function confirm() {
    setError(null);
    try {
      onChange(await api.post(`/api/portal/rentals/${accessId}/email-notices/confirm`, { code }));
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <div className="space-y-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2">
      <p className="text-amber-800">One more step: open the test notice and enter the code it shows. That shows you can open notices in the form they'll come in.</p>
      {error && <p className="text-red-700">{error}</p>}
      <div className="flex flex-wrap items-center gap-2">
        <button type="button" onClick={open} className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50">
          Open the test notice
        </button>
        <input value={code} onChange={(e) => setCode(e.target.value)} inputMode="numeric" aria-label="Code" className="w-28 rounded-lg border border-stone-300 px-3 py-1.5 text-sm" />
        <button type="button" disabled={!code.trim()} onClick={confirm} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
          Confirm
        </button>
      </div>
    </div>
  );
}

function LeaseCard({ lease: l, current, FileButton, PaperCopy }) {
  const term = `${formatDay(l.startDate)} to ${l.endDate ? formatDay(l.endDate) : "no end date"}${l.status === "MONTH_TO_MONTH" ? ", now month to month" : ""}`;
  return (
    <Card title={current ? "Your lease" : `Lease, ${formatDay(l.startDate)}`}>
      {!l.signed && <p className="rounded-lg bg-amber-50 px-3 py-2 text-amber-800">Out for signing. Signing in the portal is coming later: sign it the way the landlord asks.</p>}
      <Row label="Term">{term}</Row>
      <Row label="Rent">
        {money(l.monthlyRent)} a month{l.rentDueDay ? `, due on the ${ordinal(l.rentDueDay)}` : ""}
        {l.petRent ? `, plus ${money(l.petRent)} pet rent` : ""}
      </Row>
      <Row label="Security deposit">{l.securityDeposit ? money(l.securityDeposit) : null}</Row>
      <Row label="On the lease">{l.tenants.map((t) => `${t.name}${t.you ? " (you)" : ""}${t.role === "CO_TENANT" ? ", co-tenant" : ""}`).join("; ")}</Row>
      {l.leftOn && <Row label="You left this lease">{formatDay(l.leftOn)}</Row>}
      {l.fees.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Fees</p>
          <ul className="list-disc pl-5 text-stone-700">
            {l.fees.map((f, i) => (
              <li key={i}>
                {f.name}: {f.amount != null ? money(f.amount) : f.amountNote}
                {f.frequency === "MONTHLY" ? " a month" : ""}
                {f.refundable ? " (refundable)" : ""}
              </li>
            ))}
          </ul>
        </div>
      )}
      <div className="flex flex-wrap gap-x-4 gap-y-1">
        {l.files.signedCopy && (
          <FileButton kind="lease-signed" id={l.id}>
            Signed lease
          </FileButton>
        )}
        {l.files.copyForSignature && !l.files.signedCopy && (
          <FileButton kind="lease-copy" id={l.id}>
            The lease
          </FileButton>
        )}
        {(l.files.signedCopy || l.files.copyForSignature) && <PaperCopy what={`${l.files.signedCopy ? "The signed lease" : "The lease"} (${formatDay(l.startDate)})`} />}
      </div>
      {l.addenda.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Addenda</p>
          <ul className="space-y-1 text-stone-700">
            {l.addenda.map((a) => (
              <li key={a.id} className="flex flex-wrap gap-x-3">
                <span>
                  {a.title}
                  {a.signed ? "" : " (out for signing)"}
                </span>
                {a.signedCopy && (
                  <FileButton kind="addendum-signed" id={a.id}>
                    Signed copy
                  </FileButton>
                )}
                {a.copyForSignature && !a.signedCopy && (
                  <FileButton kind="addendum-copy" id={a.id}>
                    Open
                  </FileButton>
                )}
                {(a.signedCopy || a.copyForSignature) && <PaperCopy what={`${a.title} (lease of ${formatDay(l.startDate)})`} />}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}

// The lease's own words on ending it early (Taylor, 2026-12-10).
function EarlyClauses({ clauses, backingOut }) {
  return (
    <>
      <p>{clauses.length ? "Your lease says this about ending it early:" : backingOut ? "Backing out is up to your landlord, and you may still owe rent or charges under your lease." : "Your lease has no section on ending it early. Leaving early is up to your landlord, and you may still owe rent or charges under your lease."}</p>
      {clauses.map((c, i) => (
        <div key={i} className="text-xs">
          <p className="font-medium">{c.title}</p>
          <p className={`whitespace-pre-line ${wrap}`}>{c.text}</p>
        </div>
      ))}
      {clauses.length > 0 && <p className="text-xs">Your landlord decides whether to hold you to it.</p>}
    </>
  );
}

// What the chosen move-out day means (Taylor, 2026-12-10): no warning for the
// day the tenant may leave, one box for each other case. `g` is the guide (or
// a sent notice, which carries the same fields); `sent` drops "by sending".
function DayNote({ t, g, day, sent, noRenewal }) {
  const lawOrLease = g.leaseEarliest ? "your lease" : "the law";
  const due = g.noticeBy ? `notice was due by ${formatDay(g.noticeBy)}${g.noticeDays ? ` (${g.noticeDays} days before your lease ends)` : ""}` : "";
  // On time: the box above the button already says what sending does
  // (Taylor, 2026-12-10), so only a day that needs its own word gets one.
  if (t === "ON_TIME") {
    if (sent) return null;
    if (g.termEnds && day === g.termEnds) return null;
    const line = g.termEnds
      ? `That's after your lease ends (${formatDay(g.termEnds)}). Because ${due}, the law here continues your tenancy after the lease ends, and this is the earliest it can end; you owe rent until then.`
      : `That day gives the notice ${lawOrLease} requires.`;
    return <p className="rounded-lg bg-stone-50 px-3 py-2 text-stone-700">{line}</p>;
  }
  const box = (children) => <div className="space-y-1 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-950">{children}</div>;
  if (t === "BEFORE_START")
    return box(
      <>
        <p className="font-medium">
          {sent ? "That day" : "You chose a day that"} is before your lease starts ({formatDay(g.notStarted)}). {sent ? "It tells" : "If you send this, it tells"} your landlord you don't intend to move in and keep a lease you signed.
        </p>
        <EarlyClauses clauses={g.earlyClauses || []} backingOut />
      </>,
    );
  if (t === "BEFORE_END")
    return box(
      <>
        <p className="font-medium">That day is before your lease ends ({formatDay(g.termEnds)}), so moving out then may come with penalties.</p>
        <EarlyClauses clauses={g.earlyClauses || []} />
      </>,
    );
  if (t === "SHORT_NOTICE")
    return box(
      <p className="font-medium">
        {g.termEnds
          ? `${sent ? "" : `By sending this you tell your landlord you intend to move out ${day === g.termEnds ? "when your lease ends" : `on ${formatDay(day)}`}. `}That isn't enough notice: ${due}. ${g.autoRenews ? "Your lease renews itself unless notice is given in time. " : g.earliestEnd ? `Because notice is late, the law here continues your tenancy after the lease ends: the earliest it can end is ${formatDay(g.earliestEnd)}. ` : ""}`
          : `That's less notice than ${lawOrLease} requires: with notice given ${sent ? "that day" : "today"}, the earliest is ${formatDay(g.earliestEnd || g.leaseEarliest)}. `}
        Moving out then may come with penalties, and accepting it is up to your landlord.
      </p>,
    );
  if (t === "AFTER_END")
    return box(
      <p className="font-medium">
        That day is after your lease ends ({formatDay(g.termEnds)}).{" "}
        {g.late && g.autoRenews
          ? `Because ${due}, your lease renews itself, so ending it then is up to your landlord and may come with penalties.`
          : "Staying past the end needs your landlord's agreement, for example going month to month until then. Without it you could be a holdover tenant, which may come with penalties."}
      </p>,
    );
  return <p className="text-stone-700">Neither the law here nor your lease sets how much notice you give, so your landlord decides.</p>;
}

// What the law here says about the tenant's notice, in plain words, folded
// away above the date box (Taylor, 2026-12-10).
function LawDetails({ g }) {
  const p = g?.rule?.period;
  if (!p?.text) return null;
  return (
    <details className="text-sm text-stone-700">
      <summary className="cursor-pointer font-medium text-emerald-800">What the law here says about your notice</summary>
      <p className="mt-1">{p.tenantText || p.text}</p>
      {p.cite && <p className="mt-1 text-stone-500">{p.cite}</p>}
    </details>
  );
}

// The written notice and the receipt for handing it in, printed (Taylor, 2026-12-10).
function PrintLinks({ accessId, n }) {
  const cls = "rounded-lg border border-emerald-700 px-3 py-1.5 text-sm font-medium text-emerald-800 hover:bg-emerald-50";
  return (
    <div className="flex flex-wrap gap-2">
      <Link to={`/portal/rentals/${accessId}/notices/${n.id}/print`} className={cls}>
        Print the written notice
      </Link>
      <Link to={`/portal/rentals/${accessId}/notices/${n.id}/print?doc=receipt`} className={cls}>
        Print a receipt for handing it in
      </Link>
    </div>
  );
}

// Notice of intent to move out (part 6, Taylor 2026-12-09/10): never disabled,
// and never the end of the lease: the landlord accepts or declines it. What
// the law of the place asks is shown first; where it requires writing, only
// the written notice is the true notice.
function NoticeCard({ lease: l, accessId, onNotices }) {
  const api = useApi();
  const g = l.noticeGuide;
  const today = new Date().toLocaleDateString("en-CA");
  const [form, setForm] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState(null);
  const notices = (l.notices || []).filter((n) => !n.revokedAt);
  const mine = notices.find((n) => n.mine);
  const open = mine && mine.response !== "DECLINED" ? mine : null;
  const others = notices.filter((n) => !n.mine && n.response !== "DECLINED");
  const noRenewal = g?.autoRenews;
  async function post(path, body) {
    setBusy(true);
    setError(null);
    try {
      const out = await api.post(`/api/portal/rentals/${accessId}/leases/${l.id}/${path}`, body);
      onNotices(out.notices);
      setForm(null);
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  }
  const t = form?.moveOutOn && g ? noticeTiming(form.moveOutOn, g) : null;
  // The day first, then why only when the day needs it (Taylor, 2026-12-10):
  // leaving early or on short notice is either a request or a legal right.
  const asksWhy = ["BEFORE_START", "BEFORE_END", "SHORT_NOTICE"].includes(t);
  const cotenants = (l.tenants || []).filter((x) => !x.you && x.role !== "GUARANTOR").map((x) => x.name);
  const victim = asksWhy && form?.reason === "LEGAL_RIGHT" && form.legalRight === "VICTIM";
  const ready = form?.moveOutOn && (!asksWhy || (form.reason && (form.reason !== "LEGAL_RIGHT" || form.legalRight))) && (victim || !cotenants.length || form.everyone != null);
  const start = g?.suggested && g.suggested >= today ? g.suggested : "";
  return (
    <Card id="moving-out" title={noRenewal ? "Moving out or not renewing" : "Moving out"}>
      {g && (
        <div className="space-y-1 text-stone-700">
          {g.notStarted && <p>Your lease starts {formatDay(g.notStarted)}.</p>}
          {g.inTerm && <p>Your lease ends {formatDay(g.termEnds)}.{noRenewal ? " It renews itself unless notice is given." : ""}</p>}
          {g.noticeBy && !g.late && <p>Notice is due by {formatDay(g.noticeBy)}.</p>}
          {g.late && (
            <p>
              The last day for notice before the lease ends ({formatDay(g.noticeBy)}) has passed, so {g.autoRenews ? "your lease renews itself unless your landlord agrees otherwise" : "the law here continues your tenancy after the lease ends, and it needs its own notice"}.
            </p>
          )}
          {g.earliestEnd && g.earliestEnd === g.termEnds ? null : g.earliestEnd ? (
            g.autoRenews ? null : (
            <p>
              <span className="font-medium text-stone-800">With notice given today, the earliest your tenancy can end:</span> {formatDay(g.earliestEnd)}.
            </p>
            )
          ) : (
            !g.inTerm && <p>No law here sets how much notice you give; your lease does.</p>
          )}
          {g.leaseDays ? (
            <p>
              Your lease asks for {g.leaseDays} days' notice{g.leaseEarliest ? `: with notice given today, the earliest is ${formatDay(g.leaseEarliest)}` : ""}.
            </p>
          ) : null}
        </div>
      )}
      {others.map((n) => (
        <div key={n.id} className="space-y-2 rounded-lg bg-stone-50 px-3 py-2 text-stone-700">
          <p>
            {n.givenBy || "Someone in your household"} told the landlord on {formatDay(n.givenOn)} that {n.everyone ? "everyone on the lease is" : "they are"} moving out {formatDay(n.moveOutOn)}
            {n.response === "ACKNOWLEDGED" ? "; the landlord acknowledged it." : n.response === "ACCEPTED" ? `; the landlord accepted${n.agreedMoveOutOn ? `, moving out ${formatDay(n.agreedMoveOutOn)}` : ""}.` : "."}
          </p>
          {n.everyone && (
            <div className="space-y-1">
              <p className="font-medium text-stone-800">Are you moving out too?{n.myReply != null ? ` You said: ${n.myReply ? "yes" : "no, you're staying"}.` : ""}</p>
              <div className="flex flex-wrap gap-2">
                <button type="button" disabled={busy || n.myReply === true} onClick={() => post(`notices/${n.id}/reply`, { movingOut: true })} className="rounded-lg border border-emerald-700 px-3 py-1.5 text-sm font-medium text-emerald-800 hover:bg-emerald-50 disabled:opacity-50">
                  Yes, I'm moving out too
                </button>
                <button type="button" disabled={busy || n.myReply === false} onClick={() => post(`notices/${n.id}/reply`, { movingOut: false })} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-100 disabled:opacity-50">
                  No, I'm staying
                </button>
              </div>
              {n.myReply === true && <p className="text-xs text-stone-600">Your landlord answers the notice for everyone. You can print the written notice from here and sign it too.</p>}
            </div>
          )}
          {n.everyone && n.myReply === true && <PrintLinks accessId={accessId} n={n} />}
        </div>
      ))}
      {mine?.response === "DECLINED" && (
        <div className="space-y-1 rounded-lg bg-stone-50 px-3 py-2 text-stone-700">
          <p>
            Your landlord declined your notice of {formatDay(mine.givenOn)} (moving out {formatDay(mine.moveOutOn)}).
          </p>
          {mine.landlordMessage && <p className={wrap}>"{mine.landlordMessage}"</p>}
        </div>
      )}
      {open ? (
        <div className="space-y-2 rounded-lg bg-stone-50 px-3 py-2">
          <p className="font-medium text-stone-800">
            You told your landlord on {formatDay(open.givenOn)} that {open.everyone && open.household?.length ? "everyone on your lease intends" : "you intend"} to move out {formatDay(open.moveOutOn)}
            {open.noRenewal ? " and not renew" : ""}.
          </p>
          <p className="text-stone-700">
            Why: {open.reasonLabel?.toLowerCase()}
            {open.legalRightLabel ? ` (${open.legalRightLabel.toLowerCase()})` : ""}.
            {open.private ? " The other tenants on your lease don't see this." : ""}
          </p>
          {open.household?.length > 0 && (
            <ul className="text-stone-700">
              {open.household.map((h) => (
                <li key={h.tenantId}>
                  {h.name}: {h.movingOut === true ? "moving out too" : h.movingOut === false ? "staying" : "hasn't answered yet"}
                </li>
              ))}
            </ul>
          )}
          {open.response === "ACKNOWLEDGED" ? (
            <p className="text-emerald-900">
              Your landlord acknowledged it {formatLocalDay(open.respondedAt)}.
              {open.landlordMessage ? <span className={`block ${wrap}`}>"{open.landlordMessage}"</span> : null}
            </p>
          ) : open.response === "ACCEPTED" ? (
            <p className="text-emerald-900">
              Your landlord accepted it {formatLocalDay(open.respondedAt)}: moving out {formatDay(open.agreedMoveOutOn || open.moveOutOn)}.
              {open.landlordMessage ? <span className={`block ${wrap}`}>"{open.landlordMessage}"</span> : null}
            </p>
          ) : (
            <p className="text-stone-700">Waiting for your landlord's answer. Until they accept it, nothing has changed.</p>
          )}
          {open.response !== "ACCEPTED" && <DayNote t={open.timing} g={open} day={open.moveOutOn} sent />}
          {open.writtenOn ? (
            <p className="text-stone-700">Your landlord recorded your written notice on {formatDay(open.writtenOn)}.</p>
          ) : (
            <>
              <p className="text-amber-900">{g?.followUp}</p>
              {g?.writingRequired && g.rule?.methods?.text && <p className="text-xs text-stone-600">{g.rule.methods.tenantText || g.rule.methods.text}</p>}
            </>
          )}
          <PrintLinks accessId={accessId} n={open} />
          {!open.response && (
            <button type="button" disabled={busy} onClick={() => post(`notices/${open.id}/revoke`)} className="text-sm text-stone-500 hover:underline">
              Revoke it
            </button>
          )}
        </div>
      ) : form ? (
        <div className="space-y-3">
          <LawDetails g={g} />
          <label className="block space-y-1">
            <span className="font-medium text-stone-800">The day you intend to move out</span>
            <input type="date" min={today} value={form.moveOutOn} onChange={(e) => setForm({ ...form, moveOutOn: e.target.value })} className="block rounded-lg border border-stone-300 px-3 py-2" />
          </label>
          <p className="text-xs text-stone-600">Moving out on this day means that by the end of it you've removed all your belongings, left the home in the condition your lease requires (as it was when you moved in, apart from normal wear and tear), returned every key, fob and remote, and handed the home back to your landlord.</p>
          {t && <DayNote t={t} g={g} day={form.moveOutOn} noRenewal={noRenewal} />}
          {asksWhy && (
            <fieldset className="space-y-1">
              <legend className="font-medium text-stone-800">Why are you leaving {t === "SHORT_NOTICE" ? "sooner" : "early"}?</legend>
              {[
                ["EARLY", `I'd like to leave ${t === "SHORT_NOTICE" ? "sooner" : "early"}, if my landlord agrees`],
                ["LEGAL_RIGHT", "A law lets me end my lease early"],
              ].map(([key, label]) => (
                <label key={key} className="flex items-start gap-2 text-stone-700">
                  <input type="radio" name="notice-reason" checked={form.reason === key} onChange={() => setForm({ ...form, reason: key })} className="mt-1" />
                  <span>{label}</span>
                </label>
              ))}
              {form.reason === "LEGAL_RIGHT" && (
                <select aria-label="Which law" value={form.legalRight} onChange={(e) => setForm({ ...form, legalRight: e.target.value })} className="block w-full rounded-lg border border-stone-300 px-3 py-2">
                  <option value="">Which one?</option>
                  {(g.legalRights || []).map((r) => (
                    <option key={r.key} value={r.key}>
                      {r.label}
                    </option>
                  ))}
                </select>
              )}
              {form.reason === "LEGAL_RIGHT" && (g.legalRights || []).find((r) => r.key === form.legalRight)?.note && <p className="text-xs text-stone-600">{g.legalRights.find((r) => r.key === form.legalRight).note}</p>}
            </fieldset>
          )}
          {cotenants.length > 0 && !victim && (
            <fieldset className="space-y-1">
              <legend className="font-medium text-stone-800">Is everyone on your lease moving out?</legend>
              {[
                [true, `Yes, all of us (${["you", ...cotenants].join(", ").replace(/, ([^,]*)$/, " and $1")})`],
                [false, "No, only me"],
              ].map(([v, label]) => (
                <label key={String(v)} className="flex items-start gap-2 text-stone-700">
                  <input type="radio" name="notice-everyone" checked={form.everyone === v} onChange={() => setForm({ ...form, everyone: v })} className="mt-1" />
                  <span>{label}</span>
                </label>
              ))}
              {form.everyone === true && <p className="text-xs text-stone-600">The others are asked to confirm they're moving out too.</p>}
              {form.everyone === false && <p className="text-xs text-stone-600">You're asking your landlord to let you leave while the others stay. Until your landlord releases you, you may still be responsible under the lease.</p>}
              {form.everyone != null && g.coTenant && <p className="text-xs text-stone-600">{g.coTenant}</p>}
            </fieldset>
          )}
          {cotenants.length > 0 && (
            <p className={`rounded-lg px-3 py-2 ${victim ? "bg-stone-50 text-stone-700" : "bg-amber-50 text-amber-900"}`}>
              {victim
                ? "Because of the reason you picked, the other tenants on your lease won't see this: only you and your landlord do. If you're in danger, call 911."
                : "The other tenants on your lease will see this in their portal. If you don't want them to know, don't send it here: contact your landlord directly."}
            </p>
          )}
          <div className="space-y-1">
            <AddressFields label="Where to reach you after you move out" value={form} onChange={setForm} />
            <p className="text-xs text-stone-600">For your deposit and anything else your landlord needs to send you. You can change it later in My details.</p>
          </div>
          <label className="block space-y-1">
            <span className="font-medium text-stone-800">Anything to add (optional)</span>
            <textarea rows={2} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} className="w-full rounded-lg border border-stone-300 px-3 py-2" />
          </label>
          <div className={`space-y-1 rounded-lg px-3 py-2 ${g?.writingRequired ? "bg-amber-50 text-amber-900" : "bg-stone-50 text-stone-700"}`}>
            <p>{g?.followUp}</p>
            {g?.writingRequired && g.rule?.methods?.text && <p className="text-xs">{g.rule.methods.tenantText || g.rule.methods.text}</p>}
          </div>
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={busy || !ready} onClick={() => post("notices", { givenOn: today, moveOutOn: form.moveOutOn, note: form.note, reason: asksWhy && form.reason === "LEGAL_RIGHT" ? "LEGAL_RIGHT" : null, legalRight: asksWhy && form.reason === "LEGAL_RIGHT" ? form.legalRight : null, everyone: victim ? false : form.everyone, forwarding: Object.values(partsBody(form)).some(Boolean) ? partsBody(form) : null })} className="rounded-lg bg-emerald-700 px-3 py-1.5 font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
              {noRenewal ? "Tell my landlord I don't intend to renew" : "Tell my landlord I intend to move out"}
            </button>
            <button type="button" onClick={() => setForm(null)} className="text-stone-500 hover:underline">
              Cancel
            </button>
          </div>
        </div>
      ) : (
        <button type="button" onClick={() => setForm({ reason: null, legalRight: "", everyone: cotenants.length ? null : true, moveOutOn: start, note: "", ...partsOf({}) })} className="rounded-lg border border-emerald-700 px-3 py-1.5 font-medium text-emerald-800 hover:bg-emerald-50">
          {noRenewal ? "Not renewing or moving out" : "I intend to move out"}
        </button>
      )}
      {error && <p className="text-red-700">{error}</p>}
    </Card>
  );
}

function RentCard({ lease: l, ask }) {
  if (!l.signed || !l.rent) return null;
  const owed = l.rent.filter((x) => x.status !== "UPCOMING").reduce((n, x) => n + Math.max(0, x.balance), 0) + l.charges.reduce((n, c) => n + c.unpaid, 0);
  return (
    <Card id="rent" title="Rent and charges">
      <p className="text-stone-700">
        As the landlord recorded it{owed > 0 ? `: ${money(owed)} unpaid.` : ": nothing unpaid."} If something looks wrong, ask about it under the charge. Paying in the portal is coming later.
      </p>
      <ul className="divide-y divide-stone-100">
        {l.rent.map((x) => {
          const s = PERIOD_STATUS[x.status] || { label: x.status, className: "bg-stone-100 text-stone-600" };
          return (
            <li key={x.period} className="space-y-1 py-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div>
                  <p className="font-medium text-stone-800">{monthLabel(x.period)}</p>
                  <p className="text-xs text-stone-500">
                    Due {formatDay(x.dueDate)} · {money(x.expected)}
                    {x.lateFee ? ` incl. ${money(x.lateFee)} late fee` : ""}
                    {x.lateFeeWaived ? " (late fee waived)" : ""} · paid {money(x.paid)}
                  </p>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${s.className}`}>{s.label}</span>
              </div>
              {x.status !== "UPCOMING" && <Questions lease={l} kind="RENT" refKey={x.period} ask={ask} />}
            </li>
          );
        })}
      </ul>
      {l.charges.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Other charges</p>
          <ul className="space-y-1 text-stone-700">
            {l.charges.map((c, i) => (
              <li key={i} className="space-y-1">
                <p>
                  {c.title}, {formatDay(c.chargedOn)}: {money(c.amount)}
                  {c.unpaid > 0 ? `, ${money(c.unpaid)} unpaid` : ", paid"}
                </p>
                <Questions lease={l} kind="REPAIR" refKey={c.ref} ask={ask} />
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}

// Each payment as the landlord recorded it, with its receipt (2026-12-16).
function PaymentsCard({ lease: l, FileButton, askReceipt }) {
  const [all, setAll] = useState(false);
  if (!l.payments?.length) return null;
  const shown = all ? l.payments : l.payments.slice(0, 6);
  return (
    <Card id="payments" title="Payments and receipts">
      <p className="text-stone-700">Payments your landlord has recorded.</p>
      <ul className="divide-y divide-stone-100">
        {shown.map((p, i) => {
          const r = p.receipt;
          return (
            <li key={p.ref ? Object.values(p.ref).join(":") : `void-${i}`} className="space-y-1 py-2 [overflow-wrap:anywhere]">
              <p className={`font-medium ${p.ref ? "text-stone-800" : "text-stone-500 line-through"}`}>
                {money(p.amount)}, {formatDay(p.paidOn)}
              </p>
              <p className="text-xs text-stone-500">{[p.covered.join(", "), p.paidBy].filter(Boolean).join(" · ")}</p>
              {r && (
                <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
                  <FileButton kind="receipt" id={r.id}>
                    Receipt No. {r.number}
                  </FileButton>
                  {r.void ? (
                    <span className="text-xs text-red-800">
                      Void {formatLocalDay(r.void.at)}: {r.void.reason}
                    </span>
                  ) : (
                    <span className="text-xs text-stone-500">
                      {r.signed ? "Signed copy" : r.onPaper ? "Made on paper" : "E-mailed"}, {formatLocalDay(r.at)}
                    </span>
                  )}
                </div>
              )}
              {p.ref && (!r || r.void) && (
                p.asked?.status === "PENDING" ? (
                  <p className="text-xs text-stone-500">You asked for a receipt {formatLocalDay(p.asked.at)}</p>
                ) : p.asked?.status === "APPROVED" && !r ? (
                  <p className="text-xs text-stone-500">Receipt given {formatLocalDay(p.asked.decidedAt)}</p>
                ) : (
                  <>
                    {p.asked?.status === "DECLINED" && <p className="text-xs text-stone-500">Your landlord declined your request {formatLocalDay(p.asked.decidedAt)}</p>}
                    <button type="button" onClick={() => askReceipt(p.ref)} className={link}>
                      Ask for a receipt
                    </button>
                  </>
                )
              )}
            </li>
          );
        })}
      </ul>
      {l.payments.length > 6 && (
        <button type="button" onClick={() => setAll(!all)} className={link}>
          {all ? "Show fewer" : `Show all ${l.payments.length} payments`}
        </button>
      )}
    </Card>
  );
}

function DepositCard({ lease: l, FileButton, ask }) {
  if (!l.deposits.length && !l.settlement && !l.depositHeldAt) return null;
  const s = l.settlement;
  return (
    <Card id="deposit" title="Deposit">
      {l.deposits.map((d) => (
        <Row key={d.type} label={DEPOSIT[d.type] || d.type}>
          {d.received.length > 1 ? `${money(d.amountHeld)} held: ${d.received.map((x) => `${money(x.amount)} received ${formatDay(x.on)}`).join(", ")}` : `${money(d.amountHeld)} received ${formatDay(d.dateReceived)}`}
          {d.returnedAmount != null ? `; ${money(d.returnedAmount)} returned ${formatDay(d.returnedDate)}` : ""}
        </Row>
      ))}
      <Row label="Where it's held">{l.depositHeldAt}</Row>
      {l.moveOut?.movedOutOn && <Row label="Moved out">{formatDay(l.moveOut.movedOutOn)}</Row>}
      {s && (
        <div className="space-y-1 rounded-lg bg-stone-50 px-3 py-2">
          <p className="font-medium text-stone-800">{s.final ? "Final deposit statement" : `Deposit statement${s.statementSentOn ? `, sent ${formatDay(s.statementSentOn)}` : ""}`}</p>
          {s.rentOwed > 0 && <p>Rent owed: {money(s.rentOwed)}</p>}
          {s.lateFeesOwed > 0 && <p>Late fees owed: {money(s.lateFeesOwed)}</p>}
          {s.charges.map((c, i) => (
            <div key={i} className="space-y-1">
              <p>
                {c.description}: {money(c.amount)}
              </p>
              <Questions lease={l} kind="SETTLEMENT" refKey={c.ref} ask={ask} />
            </div>
          ))}
          <p>Deposits held: {money(s.depositsHeld)}</p>
          {s.interest > 0 && <p>Interest: {money(s.interest)}</p>}
          {s.paymentsTotal > 0 && <p>You paid since: {money(s.paymentsTotal)}</p>}
          <p className="font-medium text-stone-800">
            {s.refundDue > 0 ? `Refund to you: ${money(s.refundDue)}${s.refundPaidOn ? `, paid ${formatDay(s.refundPaidOn)}` : ""}` : s.balanceOwed > 0 ? `You owe: ${money(s.balanceOwed)}` : "Nothing owed either way."}
          </p>
          {s.statement && (
            <FileButton kind="statement" id={l.id}>
              The statement
            </FileButton>
          )}
          <Questions lease={l} kind="SETTLEMENT" refKey="statement" ask={ask} label="Ask about the statement" />
        </div>
      )}
    </Card>
  );
}

function DocumentsCard({ lease: l, FileButton, PaperCopy }) {
  if (!l.documents.length) return null;
  return (
    <Card id="documents" title="Documents the landlord gave you">
      <ul className="space-y-3">
        {l.documents.map((d) => (
          <li key={d.id} className="space-y-0.5">
            <p className="font-medium text-stone-800">{d.title}</p>
            <p className="text-xs text-stone-500">Given {formatDay(d.givenOn)}</p>
            <div className="flex flex-wrap gap-x-4 gap-y-1">
              {d.signedCopy && (
                <FileButton kind="document-signed" id={d.id}>
                  Signed copy
                </FileButton>
              )}
              {d.written && (
                <FileButton kind="document-written" id={d.id}>
                  Open
                </FileButton>
              )}
              {d.propertyFile && (
                <FileButton kind="document-property" id={d.id}>
                  The file given
                </FileButton>
              )}
              {d.official.map((o) => (
                <a key={o.file} href={o.file} target="_blank" rel="noreferrer" className={link}>
                  {o.name}
                </a>
              ))}
              {d.officialPage && !d.official.length && (
                <a href={d.officialPage.url} target="_blank" rel="noreferrer" className={link}>
                  Official version
                </a>
              )}
              <PaperCopy what={d.title} />
            </div>
          </li>
        ))}
      </ul>
    </Card>
  );
}

function ContactsCard({ c }) {
  const m = c.manager;
  const rent = c.rent;
  return (
    <Card title="Contacts">
      <Row label="Owner">{[c.owner.name, c.owner.phone, c.owner.email].filter(Boolean).join(" · ")}</Row>
      {m && <Row label="Property manager">{[m.company, m.name, m.phone, m.email, m.address].filter(Boolean).join(" · ")}</Row>}
      <Row label="Emergencies">{c.emergencyPhone}</Row>
      <Row label="Repairs">{c.repairContact}</Row>
      <Row label="Notices to the landlord go to">{c.notices.address || c.notices.recipient}</Row>
      {c.notices.serviceAgent && <Row label="Agent for legal papers">{[c.notices.serviceAgent.name, c.notices.serviceAgent.address, c.notices.serviceAgent.phone].filter(Boolean).join(" · ")}</Row>}
      <Row label="Rent is paid to">{[rent.payee, rent.address, rent.phone].filter(Boolean).join(" · ")}</Row>
      <Row label="Ways to pay">{rent.forms}</Row>
      <Row label="In person">{rent.hours}</Row>
      {rent.portalUrl && (
        <Row label="Online">
          <a href={rent.portalUrl} target="_blank" rel="noreferrer" className={link}>
            {rent.portalUrl}
          </a>
        </Row>
      )}
      {c.utilities.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Utility companies</p>
          <ul className={`text-stone-700 ${wrap}`}>
            {c.utilities.map((u) => (
              <li key={u.kind}>
                {u.kind}: {u.name}
                {u.contact ? ` · ${u.contact}` : ""}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}

function PropertyCard({ info, codes }) {
  const t = info.trash;
  const empty =
    !codes?.length && !info.rules.length && !info.smoking && info.petsAllowed == null && !info.parking.types.length && !info.parking.guest && !Object.values(t).some(Boolean) && !info.mailbox && !info.utilities.length;
  return (
    <Card title="The home">
      {empty && <p className="text-stone-600">The landlord hasn't added the home's rules, parking, trash or utilities yet. Ask them if you need something.</p>}
      {codes?.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Entry codes</p>
          <ul className="text-stone-700">
            {codes.map((c) => (
              <li key={c.label}>
                {c.label}: <span className="font-mono">{c.code}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
      {info.rules.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Rules</p>
          <ol className="list-decimal space-y-1 pl-5 text-stone-700">
            {info.rules.map((x, i) => (
              <li key={i} className="whitespace-pre-wrap">
                {x}
              </li>
            ))}
          </ol>
        </div>
      )}
      <Row label="Smoking">{info.smoking && [info.smoking.policy, info.smoking.areas].filter(Boolean).join(": ")}</Row>
      <Row label="Pets">{info.petsAllowed == null ? null : info.petsAllowed ? "Allowed with the landlord's approval, as the lease says" : "Not allowed"}</Row>
      <Row label="Parking">{info.parking.types.join(", ")}</Row>
      {info.parking.guest && <Row label="Guest parking">{[info.parking.guest.where, info.parking.guest.limits].filter(Boolean).join("; ") || "Yes"}</Row>}
      <Row label="Trash pickup">{t.pickupDay}</Row>
      <Row label="Trash handled by">{t.hauling}</Row>
      <Row label="Trash cans kept">{t.canStorage}</Row>
      <Row label="Recycling kept">{t.recyclingLocation}</Row>
      {t.recyclingInstructions && <Row label="Recycling">{t.recyclingInstructions}</Row>}
      <Row label="Mailbox">{info.mailbox}</Row>
      {info.utilities.length > 0 && (
        <div>
          <p className="font-medium text-stone-800">Who pays the utilities</p>
          <ul className="text-stone-700">
            {info.utilities.map((u) => (
              <li key={u.kind}>
                {u.kind}: {u.whoPays}
              </li>
            ))}
          </ul>
        </div>
      )}
    </Card>
  );
}

