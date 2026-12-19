import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import YesNo from "./YesNo";
import { CardFrame, primaryButton, secondaryButton } from "./PageSections";

// Filing the eviction (Legal Tracker phase 2, part 3; Taylor, 2026-12-18;
// backend lib/legalFiling.js): the filing form, then the court's papers, each
// its own file, and what to bring. Everything warns, nothing blocks.
const input = "w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm";
const small = "rounded-lg border border-stone-300 px-3 py-1 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const money = (n) => `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const longDay = (d) => (d ? new Date(`${String(d).slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { weekday: "short", month: "long", day: "numeric", year: "numeric", timeZone: "UTC" }) : "");
const KIND = { TENANT: "Tenant", OCCUPANT: "Adult occupant", OTHER: "Added" };

export default function LegalFiling({ issue, api, onChange }) {
  const [error, setError] = useState(null);
  const [busy, setBusy] = useState(false);
  const f = issue.filing;
  const run = async (fn) => {
    setError(null);
    setBusy(true);
    try {
      await fn();
      await onChange();
    } catch (e) {
      setError(e.message);
    } finally {
      setBusy(false);
    }
  };

  if (!f) {
    return (
      <CardFrame id="filing-card" title="File the eviction" alwaysEditable>
        {error && <p className="text-red-700">{error}</p>}
        <p className="text-stone-700">
          {issue.fileFrom ? `The earliest safe day to file is ${longDay(issue.fileFrom)}. You can prepare the papers now and file then.` : "Once the notice is delivered and its time has run out, prepare the court's papers here."}
        </p>
        <div>
          <button type="button" className={primaryButton} disabled={busy} onClick={() => run(() => api.post(`/api/legal-issues/${issue.id}/filing`))}>
            Prepare the filing
          </button>
        </div>
      </CardFrame>
    );
  }
  return <FilingForm f={f} api={api} onChange={onChange} busy={busy} run={run} error={error} />;
}

function FilingForm({ f, api, onChange, busy, run, error }) {
  const a = f.answers;
  const [form, setForm] = useState(() => start(f));
  useEffect(() => setForm(start(f)), [f]);
  const set = (k, v) => setForm((x) => ({ ...x, [k]: v }));
  const [extra, setExtra] = useState("");
  const [cancelling, setCancelling] = useState(false);
  const base = `/api/legal-filings/${f.id}`;
  const save = (patch = form) => run(() => api.patch(base, patch));
  const print = (doc) =>
    run(async () => {
      const { downloadUrl } = await api.post(`${base}/print`, { doc });
      window.open(downloadUrl, "_blank", "noopener");
    });
  const included = f.people.filter((p) => p.included);

  return (
    <CardFrame id="filing-card" title="File the eviction" alwaysEditable note={f.notice ? `On the ${f.notice.formLabel} served ${longDay(f.notice.servedOn)}.` : null}>
      {error && <p className="text-red-700">{error}</p>}
      {f.warnings.length > 0 && (
        <ul className="space-y-1">
          {f.warnings.map((w) => (
            <li key={w} className="rounded-lg border border-amber-300 bg-amber-50 px-3 py-2 text-amber-900 [overflow-wrap:anywhere]">
              {w}
            </li>
          ))}
        </ul>
      )}

      <Part title="What it's for">
        {f.issues.map((i) => (
          <label key={i.id} className="flex items-center gap-2">
            <input type="checkbox" checked={form.issueIds.includes(i.id)} onChange={(e) => set("issueIds", e.target.checked ? [...form.issueIds, i.id] : form.issueIds.filter((x) => x !== i.id))} />
            <Link to={`/legal/${i.id}`} className="text-emerald-800 hover:underline">
              {i.title}
            </Link>
            {i.status !== "OPEN" && <span className="text-stone-500">(closed)</span>}
          </label>
        ))}
      </Part>

      <Part title="Who you're evicting" help="Every tenant, by full name, and any other adult living there. Each one is served.">
        {f.people.map((p) => (
          <label key={p.id} className="flex items-center gap-2">
            <input type="checkbox" checked={!form.excluded.includes(p.id)} onChange={(e) => set("excluded", e.target.checked ? form.excluded.filter((x) => x !== p.id) : [...form.excluded, p.id])} disabled={p.kind === "OTHER"} />
            {p.name} <span className="text-stone-500">({KIND[p.kind]})</span>
          </label>
        ))}
        <div className="flex flex-wrap items-end gap-2">
          <label className="block grow">
            <span className="text-stone-700">Another adult who lives there (full name)</span>
            <input className={input} value={extra} onChange={(e) => setExtra(e.target.value)} />
          </label>
          <button type="button" className={small} disabled={!extra.trim()} onClick={() => (set("extraDefendants", [...form.extraDefendants, extra.trim()]), setExtra(""))}>
            Add
          </button>
        </div>
        {form.extraDefendants.length > 0 && (
          <p className="text-stone-700">
            Added: {form.extraDefendants.join(", ")}{" "}
            <button type="button" className="text-xs text-stone-500 hover:underline" onClick={() => set("extraDefendants", [])}>
              Remove
            </button>
          </p>
        )}
        <div>
          <p className="text-stone-700">Add "and all other occupants"?</p>
          <YesNo value={form.otherOccupants} onChange={(v) => set("otherOccupants", v)} />
          <p className="text-stone-500">Some sheriffs say it lets them remove anyone else living there.</p>
        </div>
      </Part>

      <Part title="The court">
        <div className="flex flex-wrap gap-4">
          {[
            ["COUNTY", "County Court"],
            ["DISTRICT", "District Court"],
          ].map(([id, label]) => (
            <label key={id} className="flex items-center gap-2">
              <input type="radio" checked={form.courtType === id} onChange={() => set("courtType", id)} />
              {label}
            </label>
          ))}
        </div>
        {f.court && (
          <p className="text-stone-700">
            {form.courtType === "COUNTY" ? f.court.court : `${f.court.county} County District Court`}
            {f.court.address ? `, ${f.court.address}` : ""}. {f.court.file}
          </p>
        )}
        <div>
          <p className="text-stone-700">Do you need an interpreter?</p>
          <YesNo value={form.interpreter} onChange={(v) => set("interpreter", v)} />
          {form.interpreter && <input className={`${input} mt-1`} placeholder="" aria-label="Language" value={form.interpreterLanguage} onChange={(e) => set("interpreterLanguage", e.target.value)} />}
        </div>
        <div>
          <p className="text-stone-700">How will you attend court?</p>
          <div className="flex flex-wrap gap-4">
            {[
              [false, "In person"],
              [true, "By phone or video"],
            ].map(([v, label]) => (
              <label key={label} className="flex items-center gap-2">
                <input type="radio" checked={form.remote === v} onChange={() => set("remote", v)} />
                {label}
              </label>
            ))}
          </div>
        </div>
        <div>
          <p className="text-stone-700">Ask for a jury trial?</p>
          <YesNo value={form.jury} onChange={(v) => set("jury", v)} />
          <p className="text-stone-500">A jury costs $98 more ($93 from July 1, 2027), paid when you file, and isn't refunded.</p>
        </div>
      </Part>

      <Part title="Money">
        {f.money.rent > 0 || f.money.dueDates.length ? (
          <>
            <p>
              Rent owed: {money(f.money.rent)}
              {f.money.dueDates.length ? ` (rent due ${f.money.dueDates.map(longDay).join(", ")})` : ""}. Late fees: {money(f.money.lateFees)}. From Rent Tracker.
            </p>
            <label className="block">
              <span className="text-stone-700">Rent per day until you get the home back</span>
              <input className={input} inputMode="decimal" value={form.rentPerDay} onChange={(e) => set("rentPerDay", e.target.value)} />
              <span className="text-stone-500">The monthly rent times 12, divided by 365.</span>
            </label>
          </>
        ) : null}
        <label className="block">
          <span className="text-stone-700">Damages (optional): money owed beyond rent, such as repairs</span>
          <input className={input} inputMode="decimal" value={form.damages} onChange={(e) => set("damages", e.target.value)} />
        </label>
        {Number(form.damages) > 0 && (
          <label className="block">
            <span className="text-stone-700">Damages per day until you get the home back (optional)</span>
            <input className={input} inputMode="decimal" value={form.damagesPerDay} onChange={(e) => set("damagesPerDay", e.target.value)} />
          </label>
        )}
        <p className="font-medium">
          Total asked: {money(f.money.total)}. Filing fee: {money(f.money.fee)}
          {f.money.jury ? ", with the jury fee" : ""}.
        </p>
        <p className="text-stone-500">
          Can't pay the fee? Ask the court to waive it with{" "}
          <a href={f.links.JDF_205} target="_blank" rel="noreferrer" className="text-emerald-800 hover:underline">
            JDF 205
          </a>{" "}
          and{" "}
          <a href={f.links.JDF_206} target="_blank" rel="noreferrer" className="text-emerald-800 hover:underline">
            JDF 206
          </a>
          .
        </p>
      </Part>

      <Part title="What the complaint says">
        <p className="text-stone-700">
          Military service: {f.military === true ? "Yes" : f.military === false ? "No (from each tenant's page)" : "not answered on every tenant's page"}. Mediation: {f.mediationLine}.
        </p>
        {f.victim && (
          <div>
            <p className="text-stone-700">A tenant told you they're a victim-survivor. Did they agree to share that with the court?</p>
            <YesNo value={form.victimSurvivorConsent} onChange={(v) => set("victimSurvivorConsent", v)} />
          </div>
        )}
        <label className="block">
          <span className="text-stone-700">Why you're evicting (Section 12, in your words; you swear to it when you sign)</span>
          <textarea className={input} rows={8} value={form.explanation} onChange={(e) => set("explanation", e.target.value)} />
        </label>
        {a.explanationEdited && (
          <button type="button" className="text-xs text-stone-500 hover:underline" onClick={() => save({ explanation: "" })}>
            Go back to the app's wording
          </button>
        )}
        <label className="block">
          <span className="text-stone-700">Your name, as you'll sign it</span>
          <input className={input} value={form.signerName} onChange={(e) => set("signerName", e.target.value)} />
        </label>
      </Part>

      <div className="flex flex-wrap gap-2">
        <button type="button" className={primaryButton} disabled={busy} onClick={() => save()}>
          {busy ? "Saving..." : "Save"}
        </button>
      </div>

      <Part title="The papers" help="Save first: the papers are filled in from what's saved. Each is its own file.">
        <ul className="space-y-2">
          {f.documents.map((d) => (
            <li key={d.key} className="flex items-start justify-between gap-3">
              <span className="min-w-0">
                <span className="font-medium">{d.title}</span> <span className="text-stone-500">{d.note}</span>
              </span>
              <button type="button" className={`${small} shrink-0`} disabled={busy || d.ready === false} onClick={() => print(d.key)}>
                Print
              </button>
            </li>
          ))}
        </ul>
      </Part>

      <p className="text-stone-600">{f.reminder}</p>

      <Part title="Bring to the court">
        <ul className="list-disc space-y-1 pl-5 text-stone-700">
          <li>The signed complaint with its attachments, and a copy of everything for each person you're evicting ({included.length}).</li>
          <li>The summons: the clerk fills in the return date and signs it.</li>
          <li>
            A blank{" "}
            <a href={f.links.JDF_103} target="_blank" rel="noreferrer" className="text-emerald-800 hover:underline">
              Eviction Answer (JDF 103)
            </a>{" "}
            and{" "}
            <a href={f.links.JDF_108} target="_blank" rel="noreferrer" className="text-emerald-800 hover:underline">
              Request for Documents (JDF 108)
            </a>{" "}
            for each tenant: they're served with the summons. The clerk usually gives you these.
          </li>
          <li>The filing fee, {money(f.money.fee)}.</li>
        </ul>
      </Part>

      <div className="border-t border-stone-200 pt-3">
        {cancelling ? (
          <div className="flex flex-wrap items-center gap-2">
            <span>Cancel this filing? Its answers are lost.</span>
            <button type="button" className={small} onClick={() => run(() => api.post(`${base}/cancel`))}>
              Cancel the filing
            </button>
            <button type="button" className={small} onClick={() => setCancelling(false)}>
              Keep it
            </button>
          </div>
        ) : (
          <button type="button" className={secondaryButton} onClick={() => setCancelling(true)}>
            Cancel this filing
          </button>
        )}
      </div>
    </CardFrame>
  );
}

const start = (f) => ({
  issueIds: f.issues.filter((i) => i.included).map((i) => i.id),
  excluded: f.people.filter((p) => !p.included).map((p) => p.id),
  extraDefendants: f.people.filter((p) => p.kind === "OTHER").map((p) => p.name),
  otherOccupants: f.answers.otherOccupants,
  courtType: f.answers.courtType,
  interpreter: f.answers.interpreter,
  interpreterLanguage: f.answers.interpreterLanguage || "",
  remote: f.answers.remote,
  jury: f.answers.jury,
  rentPerDay: f.answers.rentPerDay ?? "",
  damages: f.answers.damages ?? "",
  damagesPerDay: f.answers.damagesPerDay ?? "",
  victimSurvivorConsent: f.answers.victimSurvivorConsent,
  explanation: f.answers.explanation || "",
  signerName: f.answers.signerName || "",
});

function Part({ title, help, children }) {
  return (
    <div className="space-y-2 border-t border-stone-200 pt-3">
      <p className="font-medium">{title}</p>
      {help && <p className="text-stone-500">{help}</p>}
      {children}
    </div>
  );
}
