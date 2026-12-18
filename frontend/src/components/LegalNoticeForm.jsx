import { useEffect, useMemo, useState } from "react";
import { useNavigate } from "react-router-dom";
import YesNo from "./YesNo";
import { primaryButton, secondaryButton } from "./PageSections";

// The court's eviction notices (Legal Tracker, phase 1; Taylor, 2026-12-17):
// pick the reasons, answer the questions that set the time, see the notices it
// makes, then save. Printing and the delivery log are on the issue page.
const input = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm";
const box = "space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-3";
const money = (n) => `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const longDay = (d) => (d ? new Date(`${d}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : "");
const todayLocal = () => new Intl.DateTimeFormat("en-CA", { timeZone: "America/Denver" }).format(new Date());

const KINDS = [
  ["RENT", "Unpaid rent"],
  ["TERM", "Breaking a lease term"],
  ["CONDUCT", "Disturbing conduct"],
  ["SUBSTANTIAL", "Serious violation (criminal behavior)"],
];
const CARES = [
  ["YES", "Yes"],
  ["NO", "No"],
  ["UNSURE", "Not sure"],
];
const OTHER = "__other";

export default function LegalNoticeForm({ api, lease, data, onCancel }) {
  const navigate = useNavigate();
  const base = `/api/leases/${lease.id}/legal-notices`;
  const [picked, setPicked] = useState({});
  const [rent, setRent] = useState({ amount: data.rent.amount ? String(data.rent.amount) : "", dueDates: data.rent.dueDates });
  const [terms, setTerms] = useState([{ key: "", other: "", description: "", repeat: null }]);
  const [conduct, setConduct] = useState("");
  const [serious, setSerious] = useState({ kind: "", description: "" });
  const [answers, setAnswers] = useState({
    caresActCovered: data.caresActCovered || "",
    employerHousing: null,
    englishPrimary: null,
    county: data.county || "",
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
    if (picked.RENT) reasons.push({ kind: "RENT", amount: rent.amount, dueDates: rent.dueDates });
    if (picked.TERM)
      for (const t of terms) {
        const chosen = t.key && t.key !== OTHER ? termByKey.get(t.key) : null;
        const term = chosen ? chosen.label : t.other;
        if (term) reasons.push({ kind: "TERM", term, termKey: chosen ? chosen.key : null, description: t.description, repeat: t.repeat });
      }
    if (picked.CONDUCT) reasons.push({ kind: "CONDUCT", description: conduct });
    if (picked.SUBSTANTIAL) reasons.push({ kind: "SUBSTANTIAL", substantialKind: serious.kind || null, description: serious.description });
    return { ...answers, caresActCovered: answers.caresActCovered || null, reasons, backup: backup || undefined };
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
        The court's own forms, filled in from this lease: the {data.forms.JDF_99A.label} and, for a repeat or serious violation, the {data.forms.JDF_99B.label}. Each reason is tracked as its own issue.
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
          <label className="block text-stone-700">
            Rent owed (rent only: late fees and other charges don't go on the notice)
            <input type="number" min="0" step="0.01" value={rent.amount} onChange={(e) => setRent((r) => ({ ...r, amount: e.target.value }))} className={`${input} mt-1 block w-40`} />
          </label>
          <div>
            <p className="text-stone-700">Rent due dates it covers</p>
            {data.rent.rows.length ? (
              data.rent.rows.map((r) => (
                <label key={r.dueDate} className="flex items-center gap-2">
                  <input
                    type="checkbox"
                    checked={rent.dueDates.includes(r.dueDate)}
                    onChange={(e) => setRent((x) => ({ ...x, dueDates: e.target.checked ? [...x.dueDates, r.dueDate].sort() : x.dueDates.filter((d) => d !== r.dueDate) }))}
                    className="h-4 w-4"
                  />
                  <span>
                    {longDay(r.dueDate)}: {money(r.rent)} unpaid
                  </span>
                </label>
              ))
            ) : (
              <p className="text-stone-500">Rent Tracker shows no unpaid rent on this lease.</p>
            )}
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
          <p className="font-medium text-stone-800">A few questions that set the dates</p>
          <div>
            <p className="text-stone-700">Is the property covered by the federal CARES Act?</p>
            <p className="text-xs text-stone-500">
              It is if the mortgage is federally backed (Fannie Mae, Freddie Mac, FHA, VA or USDA) or the property is in a federal housing program or takes vouchers. Your loan servicer can tell you. Saved on the property.
            </p>
            <div className="mt-1 flex flex-wrap gap-4">
              {CARES.map(([v, label]) => (
                <label key={v} className="flex items-center gap-1.5">
                  <input type="radio" checked={answers.caresActCovered === v} onChange={() => set("caresActCovered", v)} className="h-4 w-4" />
                  {label}
                </label>
              ))}
            </div>
          </div>
          <div>
            <p className="text-stone-700">Is this employer-provided housing (the home comes with the tenant's job)?</p>
            <YesNo value={answers.employerHousing} onChange={(v) => set("employerHousing", v)} />
          </div>
          <div>
            <p className="text-stone-700">Is English the tenant's primary language?</p>
            <YesNo value={answers.englishPrimary} onChange={(v) => set("englishPrimary", v)} />
          </div>
          <div>
            <p className="text-stone-700">Has the tenant given you documents showing they're a victim-survivor of domestic violence, stalking or unlawful sexual behavior?</p>
            <p className="text-xs text-stone-500">It changes how the notice is delivered: three tries in person before posting, plus a copy by certified mail.</p>
            <YesNo value={answers.victimSurvivor} onChange={(v) => set("victimSurvivor", v)} />
          </div>
          <label className="block text-stone-700">
            County
            <input value={answers.county} onChange={(e) => set("county", e.target.value)} className={`${input} mt-1 block w-48`} />
          </label>
          <label className="block text-stone-700">
            Who signs it
            <select value={answers.signer} onChange={(e) => set("signer", e.target.value)} className={`${input} mt-1 block`}>
              <option value="LANDLORD">The landlord</option>
              <option value="AGENT">The landlord's agent</option>
              <option value="ATTORNEY">The landlord's attorney</option>
            </select>
          </label>
          <label className="block text-stone-700">
            The day you plan to deliver it
            <input type="date" value={answers.plannedOn} onChange={(e) => set("plannedOn", e.target.value)} className={`${input} mt-1 block`} />
            <span className="mt-1 block text-xs text-stone-500">The move-out date on the notice is counted from the day after, so a second try the next day still fits.</span>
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
                <p key={w} className="text-amber-800">
                  {w}
                </p>
              ))}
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
      <p className="text-xs text-stone-500">Saving makes the notice and its issues. You print it from the issue page, and it stays editable until you log the first delivery try.</p>
    </div>
  );
}
