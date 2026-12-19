import { useEffect, useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import YesNo from "./YesNo";
import NoticeDocuments from "./NoticeDocuments";
import { primaryButton, secondaryButton } from "./PageSections";

// A lease violation notice (Legal Tracker, phase 1; Taylor, 2026-12-17): pick
// the reasons, see the answers that set the time (asked on the property, lease
// and tenant pages, never here), see the notices it makes, then save.
// Printing and the delivery log are on the issue page.
const input = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm";
const box = "space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-3";
const money = (n) => `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const longDay = (d) => (d ? new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : "");
const todayLocal = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Denver" }).format(new Date());

const KINDS = [
  ["RENT", "Unpaid rent"],
  ["TERM", "Breaking a lease term"],
  ["CONDUCT", "Nuisance, disturbing neighbors or damaging the home"],
  ["SUBSTANTIAL", "Serious violation (criminal behavior)"],
];
const CARES = { YES: "Yes: the notice gives 30 days", NO: "No", UNSURE: "Not sure: the notice gives 30 days" };
const OTHER = "__other";

export default function LegalNoticeForm({ api, lease, data, onCancel }) {
  const navigate = useNavigate();
  const base = `/api/leases/${lease.id}/legal-notices`;
  const [picked, setPicked] = useState({});
  const [terms, setTerms] = useState([{ key: "", other: "", description: "", repeat: null }]);
  const [conduct, setConduct] = useState("");
  const [serious, setSerious] = useState({ kind: "", description: "" });
  const [answers, setAnswers] = useState({
    signer: "LANDLORD",
    victimSurvivor: null,
    plannedOn: todayLocal(),
  });
  const [backup, setBackup] = useState("");
  const [plan, setPlan] = useState(null);
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const set = (k, v) => setAnswers((a) => ({ ...a, [k]: v }));

  const termByKey = useMemo(() => new Map(data.terms.map((t) => [t.key, t])), [data.terms]);
  const sections = useMemo(() => {
    const out = [];
    for (const t of data.terms) {
      let s = out.find((x) => x.name === t.section);
      if (!s) out.push((s = { name: t.section, items: [] }));
      s.items.push(t);
    }
    return out;
  }, [data.terms]);
  const earlierFor = (t) => {
    const key = t.key && t.key !== OTHER ? t.key : null;
    const name = key ? termByKey.get(key)?.label : t.other;
    const norm = (s) => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    return data.earlier.filter((e) => (key && e.termKey ? e.termKey === key : norm(e.term) === norm(name))).sort((a, b) => b.servedOn.localeCompare(a.servedOn))[0] || null;
  };

  const body = () => {
    const reasons = [];
    if (picked.RENT) reasons.push({ kind: "RENT" });
    if (picked.TERM)
      for (const t of terms) {
        const chosen = t.key && t.key !== OTHER ? termByKey.get(t.key) : null;
        const term = chosen ? chosen.label : t.other;
        if (term) reasons.push({ kind: "TERM", term, termKey: chosen ? chosen.key : null, description: t.description, repeat: t.repeat });
      }
    if (picked.CONDUCT) reasons.push({ kind: "CONDUCT", description: conduct });
    if (picked.SUBSTANTIAL) reasons.push({ kind: "SUBSTANTIAL", substantialKind: serious.kind || null, description: serious.description });
    return { ...answers, reasons, backup: backup || undefined };
  };

  // The plan follows the answers.
  const key = JSON.stringify(body());
  useEffect(() => {
    const b = JSON.parse(key);
    if (!b.reasons.length || !b.plannedOn) return setPlan(null);
    const t = setTimeout(() => {
      api
        .post(`${base}/plan`, b)
        .then((p) => (setPlan(p), setError(null)))
        .catch((e) => (setPlan(null), setError(e.message)));
    }, 300);
    return () => clearTimeout(t);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);

  async function save() {
    setBusy(true);
    setError(null);
    try {
      const { notices } = await api.post(base, body());
      navigate(`/legal/${notices[0].issueIds[0]}`);
    } catch (e) {
      setError(e.message);
      setBusy(false);
    }
  }

  const setTerm = (i, patch) => setTerms((ts) => ts.map((t, j) => (j === i ? { ...t, ...patch } : t)));
  const anyPicked = Object.values(picked).some(Boolean);

  return (
    <div className="space-y-4">
      <p className="text-stone-600">
        In Colorado this is the court's {data.forms.JDF_99A.label} or, for a repeat or serious violation, its {data.forms.JDF_99B.label}, filled in from this lease. Each reason is tracked as its own issue.
      </p>

      <div className={box}>
        <p className="font-medium text-stone-800">What happened? Check every reason that applies.</p>
        {KINDS.map(([k, label]) => (
          <label key={k} className="flex items-center gap-2">
            <input type="checkbox" checked={Boolean(picked[k])} onChange={(e) => setPicked((p) => ({ ...p, [k]: e.target.checked }))} className="h-4 w-4" />
            <span>{label}</span>
          </label>
        ))}
      </div>

      {picked.RENT && (
        <div className={box}>
          <p className="font-medium text-stone-800">Unpaid rent</p>
          {data.rent.rows.length ? (
            <>
              <p className="text-stone-700">
                From Rent Tracker: <strong>{money(data.rent.amount)}</strong> in rent owed today, for:
              </p>
              <ul className="list-disc pl-5 text-stone-700">
                {data.rent.rows.map((r) => (
                  <li key={r.dueDate}>
                    Rent due {longDay(r.dueDate)}: {money(r.rent)} unpaid
                  </li>
                ))}
              </ul>
              <p className="text-xs text-stone-500">If this isn't right, record the missing payments in Rent Tracker first: the notice uses its figures.</p>
            </>
          ) : (
            <p className="text-stone-500">Rent Tracker shows no unpaid rent on this lease.</p>
          )}
          <div>
            {data.rent.lateFees > 0 && <p className="mt-1 text-stone-500">Late fees owed ({money(data.rent.lateFees)}) stay off the notice: they're never rent owed.</p>}
          </div>
        </div>
      )}

      {picked.TERM &&
        terms.map((t, i) => {
          const earlier = earlierFor(t);
          const chosen = t.key && t.key !== OTHER ? termByKey.get(t.key) : null;
          return (
            <div key={i} className={box}>
              <div className="flex items-center justify-between">
                <p className="font-medium text-stone-800">Lease term broken{terms.length > 1 ? ` (${i + 1})` : ""}</p>
                {terms.length > 1 && (
                  <button type="button" onClick={() => setTerms((ts) => ts.filter((_, j) => j !== i))} className="text-xs text-stone-500 hover:underline">
                    Remove
                  </button>
                )}
              </div>
              <select value={t.key} onChange={(e) => setTerm(i, { key: e.target.value, repeat: null })} className={`${input} block w-full sm:w-auto`} aria-label="Lease term">
                <option value="">Pick the term...</option>
                {sections.map((s) => (
                  <optgroup key={s.name} label={s.name}>
                    {s.items.map((x) => (
                      <option key={x.key} value={x.key}>
                        {x.label}
                      </option>
                    ))}
                  </optgroup>
                ))}
                <option value={OTHER}>Something else</option>
              </select>
              {t.key === OTHER && <input value={t.other} onChange={(e) => setTerm(i, { other: e.target.value })} aria-label="The lease term, in your words" className={`${input} block w-full`} />}
              {chosen && <p className="whitespace-pre-line rounded border border-stone-200 bg-white p-2 text-stone-700">{chosen.text}</p>}
              {earlier && (
                <div className="space-y-1 rounded border border-amber-200 bg-amber-50 p-2 text-amber-900">
                  <p>A Demand for Compliance for this term was delivered {longDay(earlier.servedOn)}. Breaking it again lets you end the tenancy with a Notice to Terminate (JDF 99 B), which the tenant can't fix.</p>
                  <label className="flex items-center gap-2">
                    <input type="radio" checked={t.repeat !== "99A"} onChange={() => setTerm(i, { repeat: "99B" })} className="h-4 w-4" />
                    Use the Notice to Terminate (JDF 99 B)
                  </label>
                  <label className="flex items-center gap-2">
                    <input type="radio" checked={t.repeat === "99A"} onChange={() => setTerm(i, { repeat: "99A" })} className="h-4 w-4" />
                    Give another chance (Demand for Compliance, JDF 99 A)
                  </label>
                </div>
              )}
              <label className="block text-stone-700">
                What happened (it goes on the notice: be specific, with dates)
                <textarea value={t.description} onChange={(e) => setTerm(i, { description: e.target.value })} rows={3} className={`${input} mt-1 block w-full`} />
              </label>
            </div>
          );
        })}
      {picked.TERM && (
        <button type="button" onClick={() => setTerms((ts) => [...ts, { key: "", other: "", description: "", repeat: null }])} className="text-sm text-emerald-700 hover:underline">
          + Another lease term
        </button>
      )}

      {picked.CONDUCT && (
        <div className={box}>
          <p className="font-medium text-stone-800">Disturbing conduct</p>
          <label className="block text-stone-700">
            Who is bothered and what the conduct is (it goes on the notice: be specific, with dates)
            <textarea value={conduct} onChange={(e) => setConduct(e.target.value)} rows={3} className={`${input} mt-1 block w-full`} />
          </label>
        </div>
      )}

      {picked.SUBSTANTIAL && (
        <div className={box}>
          <p className="font-medium text-stone-800">Serious violation: the tenant, or someone they invited onto the property...</p>
          {Object.entries(data.substantialKinds).map(([k, label]) => (
            <label key={k} className="flex items-start gap-2">
              <input type="radio" checked={serious.kind === k} onChange={() => setSerious((s) => ({ ...s, kind: k }))} className="mt-0.5 h-4 w-4" />
              <span>{label}</span>
            </label>
          ))}
          <label className="block text-stone-700">
            What happened (it goes on the notice)
            <textarea value={serious.description} onChange={(e) => setSerious((s) => ({ ...s, description: e.target.value }))} rows={3} className={`${input} mt-1 block w-full`} />
          </label>
        </div>
      )}

      {anyPicked && (
        <div className={box}>
          <p className="font-medium text-stone-800">What sets the dates</p>
          <div className="space-y-1 text-stone-700">
            <p>
              CARES Act property: <strong>{CARES[data.caresActCovered] || "Not answered yet: the notice gives 30 days"}</strong>{" "}
              <Link to={`/properties/${data.propertyId}`} className="text-emerald-700 hover:underline">
                {data.caresActCovered ? "Change on the property page" : "Answer on the property page"}
              </Link>
            </p>
            <p>
              Employer-provided housing: <strong>{data.employerHousing ? "Yes, from the lease's employee question: 3 days" : "No"}</strong>{" "}
              <span className="text-xs text-stone-500">(the lease's "Is the tenant your employee?" question)</span>
            </p>
            <p>
              County: <strong>{data.county || "Not on the property yet"}</strong>{" "}
              {!data.county && (
                <Link to={`/properties/${data.propertyId}`} className="text-emerald-700 hover:underline">
                  Add it on the property page
                </Link>
              )}
            </p>
            {data.tenants.map((t) => (
              <p key={t.id}>
                {t.name}'s primary language: <strong>{t.language || "Not answered yet"}</strong>{" "}
                <Link to={`/tenants/${t.id}`} className="text-emerald-700 hover:underline">
                  {t.language ? "Change" : "Answer on their page"}
                </Link>
              </p>
            ))}
          </div>
          <div>
            <p className="text-stone-700">Has the tenant given you documents showing they're a victim-survivor of domestic violence, stalking or unlawful sexual behavior?</p>
            <p className="text-xs text-stone-500">It changes how the notice is delivered: three attempts in person before posting, plus a copy by certified mail.</p>
            <YesNo value={answers.victimSurvivor} onChange={(v) => set("victimSurvivor", v)} />
          </div>
          <label className="block text-stone-700">
            Who signs it
            <select value={answers.signer} onChange={(e) => set("signer", e.target.value)} className={`${input} mt-1 block`}>
              <option value="LANDLORD">The landlord</option>
              <option value="AGENT">The landlord's agent</option>
              <option value="ATTORNEY">The landlord's attorney</option>
            </select>
          </label>
          <label className="block text-stone-700">
            The day you'll deliver it
            <input type="date" value={answers.plannedOn} onChange={(e) => set("plannedOn", e.target.value)} className={`${input} mt-1 block`} />
            <span className="mt-1 block text-xs text-stone-500">
              The law counts the tenant's time from the day the notice is handed over or posted, and the move-out date has to be on the paper before then, so the app counts it from this day. If no one's home, you pick the next attempt's day and print a new copy with a later move-out date. The form's "Date Served" is filled in with this day too; how it was served is filled in once you log the delivery.
            </span>
          </label>
        </div>
      )}

      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}

      {plan && (
        <div className="space-y-3">
          {plan.backupNeeded && (
            <div className="space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-3 text-amber-900">
              {plan.notes.slice(0, 2).map((n) => (
                <p key={n}>{n}</p>
              ))}
              <label className="flex items-center gap-2">
                <input type="radio" checked={backup === "TERMINATE_ONLY"} onChange={() => setBackup("TERMINATE_ONLY")} className="h-4 w-4" />
                The Notice to Terminate only
              </label>
              <label className="flex items-center gap-2">
                <input type="radio" checked={backup === "BOTH"} onChange={() => setBackup("BOTH")} className="h-4 w-4" />
                Both: add the Demand for Compliance as a backup
              </label>
            </div>
          )}
          {plan.notes.slice(plan.backupNeeded ? 2 : 0).map((n) => (
            <p key={n} className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900">
              {n}
            </p>
          ))}
          {plan.notices.map((n) => (
            <div key={n.form} className="space-y-1 rounded-lg border border-stone-200 bg-white p-3">
              <p className="font-medium text-stone-900">
                {n.formLabel}
                {n.backup ? " (backup)" : ""}
              </p>
              <p className="text-stone-700">For: {n.reasons.map((r) => (r.term ? `${r.label.toLowerCase()} (${r.term})` : r.label.toLowerCase())).join(", ")}</p>
              <p className="text-stone-900">
                Move out by <strong>{longDay(n.moveOutOn)}, 11:59 PM</strong>
              </p>
              <p className="text-stone-600">{n.why}</p>
              {n.warnings.map((w) => (
                <p key={w} className="[overflow-wrap:anywhere] text-amber-800">
                  {w}
                </p>
              ))}
              <NoticeDocuments documents={n.documents} compact />
            </div>
          ))}
          {plan.dropped.length > 0 && <p className="text-stone-600">Not on a notice now: {plan.dropped.map((r) => r.label.toLowerCase()).join(", ")}.</p>}
        </div>
      )}

      <div className="flex flex-wrap gap-2">
        <button type="button" disabled={busy || !plan || (plan.backupNeeded && !backup)} onClick={save} className={primaryButton}>
          {busy ? "Saving..." : "Save and open"}
        </button>
        <button type="button" onClick={onCancel} className={secondaryButton}>
          Cancel
        </button>
      </div>
      <p className="text-xs text-stone-500">Saving makes the notice and its issues. You print it from the issue page, and it stays editable until you log that it was delivered.</p>
    </div>
  );
}
