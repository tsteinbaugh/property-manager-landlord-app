import PaymentMethodField from "./PaymentMethodField";
import { useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import YesNo from "./YesNo";
import { formatDay, formatLocalDay } from "../lib/dates";

// Addenda to a signed lease (Taylor, 2026-11-29 and 2026-12-04; backend
// lib/addenda.js). A signed lease never changes: a change after signing is an
// addendum, drafted here, locked for signing, then signed with its signed copy
// uploaded, the same steps as the lease. Once signed, its terms reach the
// app's records from its date: a pet addendum's pet rent in Rent Tracker, a
// termination agreement on the Move-out card and its fee on the Settlement card.

const TIME_ZONE = Intl.DateTimeFormat().resolvedOptions().timeZone;
const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
const smallButton = "rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50";
const primaryButton = "rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50";
const money = (n) => `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const STAGE = { DRAFT: "Draft", OUT_FOR_SIGNING: "Out for signing", SIGNED: "Signed" };

function Field({ label, help, children }) {
  return (
    <div className="space-y-1">
      <p className="font-medium text-stone-800">{label}</p>
      {children}
      {help && <p className="text-xs text-stone-500">{help}</p>}
    </div>
  );
}

function MoneyInput({ value, onChange }) {
  return <input type="number" min="0" step="0.01" value={value ?? ""} onChange={(e) => onChange(e.target.value === "" ? null : e.target.value)} className={`${input} max-w-40`} />;
}

function DateInput({ value, onChange }) {
  return <input type="date" value={value || ""} onChange={(e) => onChange(e.target.value || null)} className={`${input} max-w-48`} />;
}

// A Yes/No with its amount, shown once the answer is Yes.
function Charge({ label, help, yes, amount, onYes, onAmount }) {
  return (
    <Field label={label} help={help}>
      <YesNo value={yes} onChange={onYes} />
      {yes === true && (
        <div className="flex items-center gap-2 pt-1">
          <span className="text-stone-600">Amount</span>
          <MoneyInput value={amount} onChange={onAmount} />
        </div>
      )}
    </Field>
  );
}

function PetQuestions({ t, set, pets }) {
  const ids = t.petIds || [];
  return (
    <>
      <Field label="Which pets does this addendum approve?" help="Not for an assistance animal: no pet rent, fee or deposit may be charged for one.">
        {pets.length === 0 ? (
          <p className="text-stone-600">No pets on this lease's tenants yet. Add the pet on the tenant's page first.</p>
        ) : (
          pets.map((p) => (
            <label key={p.id} className="flex items-center gap-2">
              <input type="checkbox" checked={ids.includes(p.id)} onChange={(e) => set({ petIds: e.target.checked ? [...ids, p.id] : ids.filter((x) => x !== p.id) })} className="h-4 w-4" />
              <span className="text-stone-700">
                {[p.name, p.type, p.breed].filter(Boolean).join(", ")} <span className="text-stone-500">({p.tenantName})</span>
              </span>
            </label>
          ))
        )}
      </Field>
      <Field label="The pets may live at the property from">
        <DateInput value={t.effectiveDate} onChange={(v) => set({ effectiveDate: v })} />
      </Field>
      <Charge label="Do you charge monthly pet rent for them?" help="It starts with the first rent due on or after that date, on top of any pet rent the lease already has." yes={t.petRentCharged} amount={t.petRentAmount} onYes={(v) => set({ petRentCharged: v })} onAmount={(v) => set({ petRentAmount: v })} />
      <Charge label="Do you charge a one-time, nonrefundable pet fee?" yes={t.petFeeCharged} amount={t.petFeeAmount} onYes={(v) => set({ petFeeCharged: v })} onAmount={(v) => set({ petFeeAmount: v })} />
      <Charge label="Do you take an additional pet deposit?" help="Refundable, held and returned like a security deposit." yes={t.petDepositCharged} amount={t.petDepositAmount} onYes={(v) => set({ petDepositCharged: v })} onAmount={(v) => set({ petDepositAmount: v })} />
      {(t.petFeeCharged === true || t.petDepositCharged === true) && (
        <Field label="The fee and deposit are due by">
          <DateInput value={t.paymentDueDate} onChange={(v) => set({ paymentDueDate: v })} />
        </Field>
      )}
      <Field label="Anything else about these pets (optional)" help="Printed as its own paragraph. Leave a blank line between paragraphs.">
        <textarea rows={3} value={t.otherTerms || ""} onChange={(e) => set({ otherTerms: e.target.value })} className={input} />
      </Field>
    </>
  );
}

function TerminationQuestions({ t, set }) {
  return (
    <>
      <Field label="The lease ends early on" help="The tenant moves out and returns the keys by this date, and pays rent through it.">
        <DateInput value={t.endDate} onChange={(v) => set({ endDate: v })} />
      </Field>
      <Charge label="Do you charge an early termination fee?" yes={t.feeCharged} amount={t.feeAmount} onYes={(v) => set({ feeCharged: v })} onAmount={(v) => set({ feeAmount: v })} />
      {t.feeCharged === true && (
        <Field label="The fee is due by">
          <DateInput value={t.feeDueDate} onChange={(v) => set({ feeDueDate: v })} />
        </Field>
      )}
      <Field label="Anything else you agreed (optional)" help="Printed as its own paragraph. Leave a blank line between paragraphs.">
        <textarea rows={3} value={t.otherTerms || ""} onChange={(e) => set({ otherTerms: e.target.value })} className={input} />
      </Field>
    </>
  );
}

// Moving in before the lease starts (2026-12-05): the date, and the rent for
// the early days, or none. Rent Tracker bills it on its own row.
function EarlyPossessionQuestions({ t, set }) {
  return (
    <>
      <Field label="The tenants move in on" help="Before the lease's start date. From then, the lease's terms apply; its term and rent don't change.">
        <DateInput value={t.possessionDate} onChange={(v) => set({ possessionDate: v })} />
      </Field>
      <Charge label="Do you charge rent for the early days?" yes={t.rentCharged} amount={t.rentAmount} onYes={(v) => set({ rentCharged: v })} onAmount={(v) => set({ rentAmount: v })} />
      {t.rentCharged === true && (
        <Field label="That rent is due by" help="Rent Tracker shows it as its own row.">
          <DateInput value={t.rentDueDate} onChange={(v) => set({ rentDueDate: v })} />
        </Field>
      )}
      <Field label="Anything else you agreed (optional)" help="Printed as its own paragraph. Leave a blank line between paragraphs.">
        <textarea rows={3} value={t.otherTerms || ""} onChange={(e) => set({ otherTerms: e.target.value })} className={input} />
      </Field>
    </>
  );
}

// How several tenants split the deposit refund (2026-12-04): each tenant's
// share, adding up to 100%. Every tenant signs it.
function RefundSplitQuestions({ t, set, tenants }) {
  const shares = t.shares || [];
  const people = tenants.filter((x) => x.role !== "GUARANTOR");
  const pct = (id) => shares.find((s) => s.tenantId === id)?.percent ?? "";
  const setPct = (id, v) => {
    const rest = shares.filter((s) => s.tenantId !== id);
    const next = people.map((p) => (p.id === id ? { tenantId: id, percent: v === "" ? null : Number(v) } : rest.find((s) => s.tenantId === p.id) || { tenantId: p.id, percent: null }));
    set({ shares: next });
  };
  const filled = shares.filter((s) => s.percent != null);
  const total = Math.round(filled.reduce((n, s) => n + Number(s.percent), 0) * 100) / 100;
  const even = () => {
    const each = Math.floor((10000 / people.length)) / 100;
    set({ shares: people.map((p, i) => ({ tenantId: p.id, percent: i === people.length - 1 ? Math.round((100 - each * (people.length - 1)) * 100) / 100 : each })) });
  };
  return (
    <>
      <Field label="Each tenant's share of the refund" help="The share of whatever is owed back after deductions. Put 0% for a tenant who gets nothing; every tenant still signs.">
        {people.map((p) => (
          <div key={p.id} className="flex items-center gap-2">
            <span className="min-w-0 flex-1 text-stone-700">{p.name}</span>
            <input type="number" min="0" max="100" step="0.01" value={pct(p.id)} onChange={(e) => setPct(p.id, e.target.value)} className={`${input.replace("w-full ", "")} w-24`} aria-label={`${p.name}'s share`} />
            <span className="text-stone-600">%</span>
          </div>
        ))}
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <span className={filled.length === people.length && total !== 100 ? "text-red-700" : "text-stone-600"}>Total: {total}%</span>
          {people.length > 1 && (
            <button type="button" onClick={even} className="text-sm text-emerald-700 hover:underline">
              Split evenly
            </button>
          )}
        </div>
      </Field>
      <Field label="Anything else you agreed (optional)" help="Printed as its own paragraph. Leave a blank line between paragraphs.">
        <textarea rows={3} value={t.otherTerms || ""} onChange={(e) => set({ otherTerms: e.target.value })} className={input} />
      </Field>
    </>
  );
}

// Adding a tenant (Taylor, 2026-12-06): an approved tenant who applied for
// this property joins from a date. Every tenant and the new one sign.
function AddTenantQuestions({ t, set, candidates }) {
  const picked = candidates.find((c) => c.id === t.tenantId);
  return (
    <>
      <Field label="Who joins the lease?" help="A tenant who applied for this property. They must be approved before the addendum is locked for signing.">
        {candidates.length === 0 && !t.tenantId ? (
          <p className="text-stone-600">No one else has applied for this property. Add the new tenant on the Tenants page first.</p>
        ) : (
          <select value={t.tenantId || ""} onChange={(e) => set({ tenantId: e.target.value || null })} className={`${input} max-w-80`}>
            <option value="">Pick a tenant...</option>
            {candidates.map((c) => (
              <option key={c.id} value={c.id}>
                {c.name}
                {c.approved ? "" : ` (${c.status === "REJECTED" ? "rejected" : "not approved yet"})`}
              </option>
            ))}
            {t.tenantId && !picked && <option value={t.tenantId}>The tenant picked</option>}
          </select>
        )}
      </Field>
      <Field label="They join on" help="From this date they're a tenant with every right and duty under the lease.">
        <DateInput value={t.effectiveDate} onChange={(v) => set({ effectiveDate: v })} />
      </Field>
      <Field label="Do they also take on what's owed from before they join?" help="Rent, charges and damage from before that date. If not, the other tenants stay responsible for those.">
        <YesNo value={t.takesOnOwed} onChange={(v) => set({ takesOnOwed: v })} />
      </Field>
      <Charge label="Do you take an additional security deposit?" help="Added to the security deposit held and checked against this place's limit." yes={t.depositCharged} amount={t.depositAmount} onYes={(v) => set({ depositCharged: v })} onAmount={(v) => set({ depositAmount: v })} />
      <Charge label="Do you charge a fee for this change?" help="Some places limit or bar one: see Things to know below." yes={t.feeCharged} amount={t.feeAmount} onYes={(v) => set({ feeCharged: v })} onAmount={(v) => set({ feeAmount: v })} />
      {(t.depositCharged === true || t.feeCharged === true) && (
        <Field label={t.depositCharged === true && t.feeCharged === true ? "The deposit and fee are due by" : t.depositCharged === true ? "The deposit is due by" : "The fee is due by"}>
          <DateInput value={t.paymentDueDate} onChange={(v) => set({ paymentDueDate: v })} />
        </Field>
      )}
      <Field label="Anything else you agreed (optional)" help="Printed as its own paragraph. Leave a blank line between paragraphs.">
        <textarea rows={3} value={t.otherTerms || ""} onChange={(e) => set({ otherTerms: e.target.value })} className={input} />
      </Field>
    </>
  );
}

// A tenant leaving while the others stay (Taylor, 2026-12-06): released after
// the day they leave, or still bound; their share of the deposit stays or is
// refunded now.
function ReleaseTenantQuestions({ t, set, tenants, securityHeld }) {
  const people = tenants.filter((x) => x.role !== "GUARANTOR" && !x.leftOn);
  const name = tenants.find((x) => x.id === t.tenantId)?.name || "this tenant";
  return (
    <>
      <Field label="Who is leaving?">
        <select value={t.tenantId || ""} onChange={(e) => set({ tenantId: e.target.value || null })} className={`${input} max-w-80`}>
          <option value="">Pick a tenant...</option>
          {people.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </Field>
      <Field label="They move out by">
        <DateInput value={t.leaveDate} onChange={(v) => set({ leaveDate: v })} />
      </Field>
      <Field label={`Is ${name} released from the lease after that date?`} help="Released: they owe nothing for the time after it, and stay responsible for everything through it. Not released: they stay a tenant, responsible for the whole lease, after moving out.">
        <YesNo value={t.released} onChange={(v) => set({ released: v })} />
      </Field>
      <Field label="Their share of the security deposit" help={securityHeld != null ? `Security deposit held: ${money(securityHeld)}.` : "No security deposit is recorded under Deposits held."}>
        {[
          ["STAYS", "Stays with the deposit until the tenancy ends (the tenants settle it between themselves)"],
          ["REFUNDED", "Refunded to them now"],
        ].map(([v, label]) => (
          <label key={v} className="flex items-start gap-2">
            <input type="radio" name={`share-${t.tenantId || "x"}`} checked={t.depositShare === v} onChange={() => set({ depositShare: v })} className="mt-1 h-4 w-4" />
            <span className="text-stone-700">{label}</span>
          </label>
        ))}
      </Field>
      {t.depositShare === "REFUNDED" && (
        <>
          <Field label="Refund amount">
            <MoneyInput value={t.refundAmount} onChange={(v) => set({ refundAmount: v })} />
          </Field>
          <Field label="Refunded by">
            <DateInput value={t.refundDueDate} onChange={(v) => set({ refundDueDate: v })} />
          </Field>
        </>
      )}
      <Field label="Anything else you agreed (optional)" help="Printed as its own paragraph. Leave a blank line between paragraphs.">
        <textarea rows={3} value={t.otherTerms || ""} onChange={(e) => set({ otherTerms: e.target.value })} className={input} />
      </Field>
    </>
  );
}

// A tenant leaving under a victim protection law (2026-12-06; backend
// lib/victimNotice.js): the tenant's notice, recorded here, never signed or
// printed. Whether anyone else stays decides the rest, and the app reads that.
const PROOF_NOT_YET = "Not received yet";
// The place's rule with the route the notice picked (the law's second routes, 2026-12-06).
export function victimRoute(victim, t) {
  const v = victim?.variants?.[t?.variant];
  return v ? { ...victim, ...Object.fromEntries(Object.entries(v.rule).filter(([, x]) => x != null)) } : victim;
}

function VictimNoticeQuestions({ t, set, tenants, victim: place, securityHeld }) {
  const victim = victimRoute(place, t);
  const people = tenants.filter((x) => x.role !== "GUARANTOR" && !x.leftOn);
  const name = tenants.find((x) => x.id === t.tenantId)?.name || "this tenant";
  // Asked only where the place's law turns on it (2026-12-06).
  const othersStay = t.tenantId && people.some((p) => p.id !== t.tenantId) && victim?.fullDepositIfResponsibleOnLease && !victim?.allLeave;
  const proofs = { ...(victim?.proofs || {}), NOT_YET: PROOF_NOT_YET };
  return (
    <>
      <p className="rounded-lg bg-stone-50 px-3 py-2 text-stone-700">This is your record of the tenant's notice. Nobody signs it, it's never printed, and nothing in it is shared with anyone, the other tenants included.</p>
      {/* Asked only when there's a choice: the only tenant is filled in (Taylor, 2026-12-06). */}
      {!(people.length === 1 && t.tenantId === people[0].id) && (
      <Field label="Which tenant gave the notice?">
        <select value={t.tenantId || ""} onChange={(e) => set({ tenantId: e.target.value || null })} className={`${input} max-w-80`}>
          <option value="">Pick a tenant...</option>
          {people.map((p) => (
            <option key={p.id} value={p.id}>
              {p.name}
            </option>
          ))}
        </select>
      </Field>
      )}
      {place?.variants && (
        <Field label={Object.keys(place.variants).length === 1 ? "Does this apply?" : "Does one of these apply?"} help={Object.keys(place.variants).length === 1 ? "The law has a separate route for it; most notices aren't." : "The law has a separate route for these; most notices are neither."}>
          <select value={t.variant || ""} onChange={(e) => set({ variant: e.target.value || null, proofKind: null })} className={input}>
            <option value="">{Object.keys(place.variants).length === 1 ? "No" : "No, neither of these"}</option>
            {Object.entries(place.variants).map(([k, v]) => (
              <option key={k} value={k}>
                {v.label}
              </option>
            ))}
          </select>
        </Field>
      )}
      <Field label="Notice given on" help="The day the written notice reached you, from the tenant or someone helping them.">
        <DateInput value={t.noticeDate} onChange={(v) => set({ noticeDate: v })} />
      </Field>
      <Field label="They move out on">
        <DateInput value={t.leaveDate} onChange={(v) => set({ leaveDate: v })} />
      </Field>
      <Field label="Which document did they give you?" help={`${victim?.proofsHelp ? `${victim.proofsHelp} ` : ""}Upload it below; it's kept confidential.`}>
        <select value={t.proofKind || ""} onChange={(e) => set({ proofKind: e.target.value || null })} className={input}>
          <option value="">Pick one...</option>
          {Object.entries(proofs).map(([v, label]) => (
            <option key={v} value={v}>
              {label}
            </option>
          ))}
        </select>
        {victim?.proofNotes?.[t.proofKind] && <p className="mt-1 text-xs text-stone-600">{victim.proofNotes[t.proofKind]}</p>}
      </Field>
      {victim?.proofLater?.afterLeaveDays && t.proofKind && t.proofKind !== "NOT_YET" && (
        <Field label="The document reached you on">
          <DateInput value={t.proofReceivedOn} onChange={(v) => set({ proofReceivedOn: v })} />
        </Field>
      )}
      {victim?.actDate && (
        <Field label="Date of the most recent abuse (optional)" help={`If the notice or documents show it: the law counts ${victim.actDate.beforeNotice} days before the notice and ${victim.actDate.endWithin} days to the end date from it.`}>
          <DateInput value={t.actDate} onChange={(v) => set({ actDate: v })} />
        </Field>
      )}
      {t.proofKind === "NOT_YET" && victim?.proofLater?.requestDays && (
        <Field label="You asked for it in writing on">
          <DateInput value={t.proofRequestedOn} onChange={(v) => set({ proofRequestedOn: v })} />
        </Field>
      )}
      {othersStay && (
        <Field label="Is the person responsible also a tenant on this lease?" help="If so, the law presumes the leaving tenant gets the whole security deposit back now, less only what the law lets you keep.">
          <YesNo value={t.responsibleOnLease} onChange={(v) => set({ responsibleOnLease: v })} />
        </Field>
      )}
      {othersStay && t.responsibleOnLease === true && (
        <>
          <Field label={`Deposit refund to ${name}`} help={securityHeld != null ? `Security deposit held: ${money(securityHeld)}.` : "No security deposit is recorded under Deposits held."}>
            <MoneyInput value={t.refundAmount} onChange={(v) => set({ refundAmount: v })} />
          </Field>
          <Field label="Refunded by">
            <DateInput value={t.refundDueDate} onChange={(v) => set({ refundDueDate: v })} />
          </Field>
        </>
      )}
      <Field label="Notes (optional)" help="For you only.">
        <textarea rows={3} value={t.notes || ""} onChange={(e) => set({ notes: e.target.value })} className={input} />
      </Field>
    </>
  );
}

// The tenant's document, kept confidential: shown only here.
function ProofFile({ a, url, busy, run, api }) {
  async function upload(file) {
    await run("proof", async () => {
      const { uploadUrl, key } = await api.post(`${url}/proof/upload-url`, { fileName: file.name, contentType: file.type });
      const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      if (!put.ok) throw new Error("Upload to storage failed");
      return api.post(`${url}/proof/confirm`, { key, fileName: file.name });
    });
  }
  async function open() {
    await run("proof-open", async () => {
      const { downloadUrl } = await api.get(`${url}/proof/download-url`);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
      return null;
    });
  }
  const recorded = a.stage === "SIGNED";
  return (
    <div className="flex flex-wrap items-center gap-2">
      <span className="font-medium text-stone-800">The document (confidential):</span>
      {a.signedCopy ? (
        <>
          <button type="button" disabled={Boolean(busy)} onClick={open} className={smallButton}>
            {a.signedCopy.fileName}
          </button>
          <span className="text-xs text-stone-500">uploaded {formatLocalDay(a.signedCopy.uploadedAt)}</span>
          {!recorded && (
            <button type="button" disabled={Boolean(busy)} onClick={() => run("proof-remove", () => api.del(`${url}/proof`))} className="px-2 py-1.5 text-sm text-red-600 hover:underline">
              Remove
            </button>
          )}
        </>
      ) : (
        <label className={`${smallButton} cursor-pointer`}>
          {busy === "proof" ? "Uploading..." : "Upload it"}
          <input
            type="file"
            accept="application/pdf,image/jpeg,image/png,image/heic,image/heif"
            className="hidden"
            disabled={Boolean(busy)}
            onChange={(e) => {
              const f = e.target.files?.[0];
              e.target.value = "";
              if (f) upload(f);
            }}
          />
        </label>
      )}
    </div>
  );
}

// After recording: the document arriving later, and the written statement of
// losses (only when no other tenant stays).
function VictimNoticeLater({ a, url, busy, run, api, victim: place }) {
  const t0 = a.terms || {};
  const victim = victimRoute(place, t0);
  const [t, setT] = useState({ proofKind: t0.proofKind, proofReceivedOn: t0.proofReceivedOn || null, collectionsNoticeSentOn: t0.collectionsNoticeSentOn || null, damagesStatementSentOn: t0.damagesStatementSentOn || null, damagesAmount: t0.damagesAmount || null });
  const o = a.outcome || {};
  const save = (body) => run("later", () => api.post(`${url}/update-record`, body));
  return (
    <div className="space-y-3 border-t border-stone-100 pt-3">
      {t0.proofKind === "NOT_YET" && (
        <Field label="Once the document arrives, which one is it?">
          <div className="flex flex-wrap items-center gap-2">
            <select value={t.proofKind || ""} onChange={(e) => setT({ ...t, proofKind: e.target.value })} className={`${input} max-w-96`}>
              <option value="NOT_YET">{PROOF_NOT_YET}</option>
              {Object.entries(victim?.proofs || {}).map(([v, label]) => (
                <option key={v} value={v}>
                  {label}
                </option>
              ))}
            </select>
            {victim?.proofLater?.afterLeaveDays && (
              <label className="text-sm text-stone-700">
                <span className="mb-1 block">Reached you on</span>
                <DateInput value={t.proofReceivedOn} onChange={(v) => setT({ ...t, proofReceivedOn: v })} />
              </label>
            )}
            <button type="button" disabled={Boolean(busy) || t.proofKind === "NOT_YET"} onClick={() => save(victim?.proofLater?.afterLeaveDays ? { proofKind: t.proofKind, proofReceivedOn: t.proofReceivedOn } : { proofKind: t.proofKind })} className={smallButton}>
              Save
            </button>
          </div>
        </Field>
      )}
      {o.soleTenant && o.chargeLimit > 0 && (
        <Field
          label="Charge for ending early"
          help={
            victim?.charge?.statementDays
              ? `To charge anything, give the tenant a written statement of your actual losses by ${formatDay(o.statementBy)}. At most ${money(o.chargeLimit)}${o.dueBy ? `; it's due by ${formatDay(o.dueBy)}` : ""}. Then add it on the Settlement card.`
              : `At most ${money(o.chargeLimit)}${victim?.charge?.needsClause ? ", and only if the lease provides for it" : ""}. Then add it on the Settlement card.`
          }
        >
          <div className="flex flex-wrap items-end gap-3">
            {victim?.charge?.statementDays && (
              <label className="text-sm text-stone-700">
                <span className="mb-1 block">Statement given on</span>
                <DateInput value={t.damagesStatementSentOn} onChange={(v) => setT({ ...t, damagesStatementSentOn: v })} />
              </label>
            )}
            <label className="text-sm text-stone-700">
              <span className="mb-1 block">Amount</span>
              <MoneyInput value={t.damagesAmount} onChange={(v) => setT({ ...t, damagesAmount: v })} />
            </label>
            <button type="button" disabled={Boolean(busy)} onClick={() => save({ damagesStatementSentOn: t.damagesStatementSentOn, damagesAmount: t.damagesAmount })} className={smallButton}>
              Save
            </button>
          </div>
        </Field>
      )}
      {o.soleTenant && o.chargeLimit > 0 && t0.damagesAmount > 0 && victim?.collectionsNoticeDays && (
        <Field label="Written notice before collections (only if it goes to a collection agency)" help={`The law bars sending this charge to a collection agency without ${victim.collectionsNoticeDays} days' written notice to the tenant.`}>
          <div className="flex flex-wrap items-end gap-3">
            <label className="text-sm text-stone-700">
              <span className="mb-1 block">Notice given on</span>
              <DateInput value={t.collectionsNoticeSentOn} onChange={(v) => setT({ ...t, collectionsNoticeSentOn: v })} />
            </label>
            <button type="button" disabled={Boolean(busy)} onClick={() => save({ collectionsNoticeSentOn: t.collectionsNoticeSentOn })} className={smallButton}>
              Save
            </button>
          </div>
        </Field>
      )}
    </div>
  );
}

function CustomQuestions({ t, set }) {
  return (
    <>
      <Field label="Title" help={'Printed as "Addendum N: [title]". Leave blank for "Addendum".'}>
        <input value={t.title || ""} onChange={(e) => set({ title: e.target.value })} maxLength={120} className={input} />
      </Field>
      <Field label="It takes effect on">
        <DateInput value={t.effectiveDate} onChange={(v) => set({ effectiveDate: v })} />
      </Field>
      <Field label="What it says" help="Leave a blank line between paragraphs. Each prints numbered.">
        <textarea rows={6} value={t.body || ""} onChange={(e) => set({ body: e.target.value })} className={input} />
      </Field>
    </>
  );
}

function AddendumText({ text }) {
  if (!text) return null;
  return (
    <div className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 px-4 py-3 text-stone-800">
      {text.title && <p className="font-semibold">{text.title}</p>}
      <p>{text.intro}</p>
      <ol className="list-decimal space-y-1.5 pl-5">
        {text.paragraphs.map((p, i) => (
          <li key={i}>{p}</li>
        ))}
      </ol>
      <p>{text.closing}</p>
    </div>
  );
}

function effectLine(e, number, terms = {}, names = {}) {
  const by = `Addendum ${number}`;
  const who = names[e.tenantId] || "The tenant";
  if (e.term === "tenantAdded") return `${who} joins the lease ${formatDay(e.date)} (${by}). Give them this lease's "Give the tenant" documents too.`;
  if (e.term === "tenantLeft" && e.byLaw) return e.soleTenant ? `${who} moves out ${formatDay(e.date)}; no other tenant stays, so the tenancy ends then (on the Move-out card).` : `${who} moves out ${formatDay(e.date)} and is released from the lease after it; the lease goes on for the other tenants.`;
  if (e.term === "victimChargeLimit") return `For losses from ending early: at most ${money(e.amount)} (one month's rent), only with a written statement of your losses given by ${formatDay(e.statementBy)}; due by ${formatDay(e.dueBy)}. You can't send it to collections without 90 days' written notice.`;
  if (e.term === "victimNoCharge") return `Another tenant stays, so you may not collect anything from ${who} for ending early.`;
  if (e.term === "victimProofDue") return `The document you asked for is due by ${formatDay(e.date)}.`;
  if (e.term === "tenantLeft") return e.released ? `${who} leaves ${formatDay(e.date)} and is released from the lease after it (${by}).` : `${who} leaves ${formatDay(e.date)} and stays bound by the lease (${by}).`;
  if (e.term === "securityDeposit" && terms.depositRecordedOn) return `Security deposit: ${money(e.amount)} more, received ${formatDay(terms.depositRecordedOn)} and added to Deposits held.`;
  if (e.term === "securityDeposit") return `Security deposit: ${money(e.amount)} more, due ${formatDay(e.from)}. Record it under Deposits held once it's paid.`;
  if (e.term === "changeFee") return `Fee for adding the tenant: ${money(e.amount)}, due ${formatDay(e.from)}.`;
  if (e.term === "depositRefund" && terms.refundRecordedOn) return `Deposit refund: ${money(e.amount)}, paid ${formatDay(terms.refundRecordedOn)} and taken out of Deposits held.`;
  if (e.term === "depositRefund") return `Deposit refund: ${money(e.amount)}, due ${formatDay(e.from)}. Record it once it's paid; it comes out of the security deposit held.`;
  if (e.term === "petDeposit" && terms.depositRecordedOn) return `Pet deposit: ${money(e.amount)} more, received ${formatDay(terms.depositRecordedOn)} and added to Deposits held.`;
  if (e.term === "petRent") return `Pet rent: ${money(e.amount)} a month more from the rent due ${formatDay(e.from)}, in Rent Tracker (changed by ${by}).`;
  if (e.term === "petDeposit") return `Pet deposit: ${money(e.amount)} more, due ${formatDay(e.from)}. Record it under Deposits held once it's paid.`;
  if (e.term === "petFee") return `Pet fee: ${money(e.amount)}, due ${formatDay(e.from)}.`;
  if (e.term === "possessionDate") return `The tenants take possession ${formatDay(e.date)}, before the lease starts; any rent for the early days is in Rent Tracker (${by}).`;
  if (e.term === "endDate") return `The tenancy ends ${formatDay(e.date)}, on the Move-out card (changed by ${by}).`;
  return null;
}

export function Addendum({ a, data, base, onChange, onSigned }) {
  const api = useApi();
  const [t, setT] = useState(a.terms || {});
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(null);
  const [error, setError] = useState(null);
  const [confirm, setConfirm] = useState(null);
  const url = `${base}/${a.id}`;
  const draft = a.stage === "DRAFT";
  const set = (patch) => {
    setT((cur) => ({ ...cur, ...patch }));
    setDirty(true);
  };

  async function run(key, fn) {
    setBusy(key);
    setError(null);
    try {
      const next = await fn();
      if (next) onChange(next);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setBusy(null);
    }
  }
  const save = () => run("save", () => api.put(url, t)).then((ok) => ok && setDirty(false));
  async function openFile(path, body) {
    await run(path, async () => {
      if (body) await api.post(`${url}/generate-document`, body).then(onChange);
      const { downloadUrl } = await api.get(`${url}/${path}?timeZone=${encodeURIComponent(TIME_ZONE)}`);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
      return null;
    });
  }
  async function upload(file) {
    await run("upload", async () => {
      const { uploadUrl, key } = await api.post(`${url}/signed/upload-url`, { fileName: file.name, contentType: file.type });
      const put = await fetch(uploadUrl, { method: "PUT", headers: { "Content-Type": file.type }, body: file });
      if (!put.ok) throw new Error("Upload to storage failed");
      return api.post(`${url}/signed/confirm`, { key, fileName: file.name });
    });
  }

  const left = a.left.length;
  return (
    <div className="space-y-3 rounded-lg border border-stone-200 p-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="font-semibold text-stone-900">{a.text?.title || `Addendum ${a.number}`}</p>
        <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${a.stage === "SIGNED" ? "bg-emerald-50 text-emerald-800" : a.stage === "DRAFT" ? "bg-stone-100 text-stone-700" : "bg-sky-50 text-sky-800"}`}>
          {a.recordOnly && a.stage === "SIGNED" ? "Recorded" : STAGE[a.stage]}
          {a.stage === "SIGNED" && a.signedAt ? ` ${formatLocalDay(a.signedAt)}` : ""}
          {draft && left > 0 ? ` · ${left} left` : ""}
        </span>
      </div>
      {error && <p className="text-red-700">{error}</p>}

      {draft && (
        <>
          {a.kind === "PET" && <PetQuestions t={t} set={set} pets={data.pets} />}
          {a.kind === "TERMINATION" && <TerminationQuestions t={t} set={set} />}
          {a.kind === "EARLY_POSSESSION" && <EarlyPossessionQuestions t={t} set={set} />}
          {a.kind === "REFUND_SPLIT" && <RefundSplitQuestions t={t} set={set} tenants={data.tenants} />}
          {a.kind === "ADD_TENANT" && <AddTenantQuestions t={t} set={set} candidates={data.candidates || []} />}
          {a.kind === "RELEASE_TENANT" && <ReleaseTenantQuestions t={t} set={set} tenants={data.tenants} securityHeld={data.securityHeld} />}
          {a.kind === "VICTIM_NOTICE" && <VictimNoticeQuestions t={t} set={set} tenants={data.tenants} victim={data.victim} securityHeld={data.securityHeld} />}
          {a.kind === "VICTIM_NOTICE" && <ProofFile a={a} url={url} busy={busy} run={run} api={api} />}
          {a.kind === "CUSTOM" && <CustomQuestions t={t} set={set} />}
          {(data.education?.[a.kind] || []).length > 0 && (
            <details className="rounded-lg bg-stone-50 px-3 py-2">
              <summary className="cursor-pointer font-medium text-stone-700">Things to know</summary>
              <div className="mt-2 space-y-2">
                {data.education[a.kind].map((e) => (
                  <div key={e.id}>
                    <p className="font-medium text-stone-800">{e.title}</p>
                    <p className="text-stone-600">{e.bodyText}</p>
                  </div>
                ))}
              </div>
            </details>
          )}
          <div className="flex flex-wrap gap-2">
            <button type="button" disabled={!dirty || Boolean(busy)} onClick={save} className={primaryButton}>
              {busy === "save" ? "Saving..." : "Save"}
            </button>
          </div>
          {a.problems.refuse.map((p) => (
            <p key={p} className="rounded-lg bg-red-50 px-3 py-2 text-red-800">{p}</p>
          ))}
          {a.problems.warn.map((p) => (
            <p key={p} className="rounded-lg bg-amber-50 px-3 py-2 text-amber-900">{p}</p>
          ))}
          <details>
            <summary className="cursor-pointer text-stone-700">How it reads{dirty ? " (as last saved)" : ""}</summary>
            <div className="mt-2">
              <AddendumText text={a.text} />
            </div>
          </details>
          {a.recordOnly && (
            <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3">
              {confirm === "record" ? (
                <>
                  <span className="text-stone-700">Recording is for good: the tenant's leaving reaches the lease, and this record can't be deleted.</span>
                  <button type="button" disabled={Boolean(busy)} onClick={() => run("record", () => api.post(`${url}/record`, {})).then((ok) => { setConfirm(null); if (ok) onSigned(); })} className={primaryButton}>
                    Record it
                  </button>
                  <button type="button" onClick={() => setConfirm(null)} className={smallButton}>
                    Not yet
                  </button>
                </>
              ) : (
                <button type="button" disabled={dirty || left > 0 || a.problems.refuse.length > 0 || Boolean(busy)} onClick={() => setConfirm("record")} className={primaryButton}>
                  Record it
                </button>
              )}
              <button type="button" onClick={() => run("delete", () => api.del(url))} className="px-2 py-1.5 text-sm text-red-600 hover:underline">
                Delete
              </button>
            </div>
          )}
          {!a.recordOnly && (
          <div className="flex flex-wrap gap-2 border-t border-stone-100 pt-3">
            <button type="button" disabled={dirty || left > 0 || a.problems.refuse.length > 0 || Boolean(busy)} onClick={() => openFile("generated-document-url", { timeZone: TIME_ZONE })} className={smallButton}>
              {busy === "generated-document-url" ? "Making the PDF..." : "Preview PDF"}
            </button>
            {confirm === "lock" ? (
              <span className="flex flex-wrap items-center gap-2">
                <span className="text-stone-700">Locking freezes the text and makes the copy for signature.</span>
                <button type="button" disabled={Boolean(busy)} onClick={() => run("lock", () => api.post(`${url}/lock`, { timeZone: TIME_ZONE })).then(() => setConfirm(null))} className={primaryButton}>
                  Lock it
                </button>
                <button type="button" onClick={() => setConfirm(null)} className={smallButton}>
                  Not yet
                </button>
              </span>
            ) : (
              <button type="button" disabled={dirty || left > 0 || a.problems.refuse.length > 0 || Boolean(busy)} onClick={() => setConfirm("lock")} className={smallButton}>
                Lock for signing
              </button>
            )}
            {confirm === "delete" ? (
              <span className="flex items-center gap-2">
                <button type="button" onClick={() => run("delete", () => api.del(url))} className="rounded-lg border border-red-300 px-3 py-1.5 text-sm font-medium text-red-700 hover:bg-red-50">
                  Delete this draft
                </button>
                <button type="button" onClick={() => setConfirm(null)} className={smallButton}>
                  Keep it
                </button>
              </span>
            ) : (
              <button type="button" onClick={() => setConfirm("delete")} className="px-2 py-1.5 text-sm text-red-600 hover:underline">
                Delete
              </button>
            )}
          </div>
          )}
          {(dirty || left > 0) && <p className="text-xs text-stone-500">{dirty ? "Save first." : a.recordOnly ? "Answer every question to record it." : "Answer every question to make the PDF."}</p>}
        </>
      )}

      {!draft && a.recordOnly && (
        <>
          <AddendumText text={{ ...a.text, title: null }} />
          {a.problems.warn.map((p) => (
            <p key={p} className="rounded-lg bg-amber-50 px-3 py-2 text-amber-900">{p}</p>
          ))}
          <ProofFile a={a} url={url} busy={busy} run={run} api={api} />
          <VictimNoticeLater a={a} url={url} busy={busy} run={run} api={api} victim={data.victim} />
        </>
      )}
      {!draft && (
        <>
          {!a.recordOnly && (
          <details open={a.stage === "OUT_FOR_SIGNING"}>
            <summary className="cursor-pointer text-stone-700">How it reads</summary>
            <div className="mt-2">
              <AddendumText text={a.text} />
            </div>
          </details>
          )}
          {!a.recordOnly && a.effects.length > 0 && (
            <ul className="list-disc space-y-1 pl-5 text-stone-700">
              {a.effects.map((e, i) => (
                <li key={i}>{effectLine(e, a.number, a.terms, data.names || {})}</li>
              ))}
            </ul>
          )}
          {a.effects.some((e) => e.term === "depositRefund") && !a.terms?.refundRecordedOn && (
            <div className="flex flex-wrap items-end gap-2">
              <label className="text-sm text-stone-700">
                <span className="mb-1 block font-medium">Refund paid on</span>
                <input type="date" value={t.paidOn || ""} onChange={(ev) => setT((cur) => ({ ...cur, paidOn: ev.target.value }))} className="rounded-lg border border-stone-300 px-2 py-1" />
              </label>
              <button type="button" disabled={Boolean(busy) || !t.paidOn} onClick={() => run("refund", () => api.post(`${url}/record-refund`, { paidOn: t.paidOn })).then((ok) => ok && onSigned())} className={smallButton}>
                Take it out of Deposits held
              </button>
            </div>
          )}
          {a.effects.some((e) => e.term === "petDeposit" || e.term === "securityDeposit") && !a.terms?.depositRecordedOn && (
            <div className="flex flex-wrap items-end gap-2">
              <label className="text-sm text-stone-700">
                <span className="mb-1 block font-medium">{a.kind === "PET" ? "Pet deposit" : "Security deposit"} received on</span>
                <input type="date" value={t.receivedOn || ""} onChange={(ev) => setT((cur) => ({ ...cur, receivedOn: ev.target.value }))} className="rounded-lg border border-stone-300 px-2 py-1" />
              </label>
              <PaymentMethodField value={t.receivedBy || {}} onChange={(v) => setT((cur) => ({ ...cur, receivedBy: v }))} className="rounded-lg border border-stone-300 px-2 py-1" />
              <button type="button" disabled={Boolean(busy) || !t.receivedOn || !t.receivedBy?.paidBy} onClick={() => run("deposit", () => api.post(`${url}/record-deposit`, { receivedOn: t.receivedOn, ...t.receivedBy })).then((ok) => ok && onSigned())} className={smallButton}>
                Record under Deposits held
              </button>
            </div>
          )}
          {!a.recordOnly && (
          <div className="flex flex-wrap items-center gap-2 border-t border-stone-100 pt-3">
            {a.hasGeneratedDocument && (
              <button type="button" disabled={Boolean(busy)} onClick={() => openFile("generated-document-url")} className={smallButton}>
                Copy for signature
              </button>
            )}
            {a.signedCopy && (
              <button type="button" disabled={Boolean(busy)} onClick={() => openFile("signed/download-url")} className={smallButton}>
                Signed copy
              </button>
            )}
            {a.stage === "OUT_FOR_SIGNING" && !a.signedCopy && (
              <label className={`${smallButton} cursor-pointer`}>
                {busy === "upload" ? "Uploading..." : "Upload the signed copy"}
                <input
                  type="file"
                  accept="application/pdf,image/jpeg,image/png"
                  className="hidden"
                  disabled={Boolean(busy)}
                  onChange={(e) => {
                    const f = e.target.files?.[0];
                    e.target.value = "";
                    if (f) upload(f);
                  }}
                />
              </label>
            )}
            {a.stage === "OUT_FOR_SIGNING" && a.signedCopy && (
              <>
                <span className="text-xs text-stone-500">
                  {a.signedCopy.fileName}, uploaded {formatLocalDay(a.signedCopy.uploadedAt)}
                </span>
                <button type="button" disabled={Boolean(busy)} onClick={() => run("remove", () => api.del(`${url}/signed`))} className="px-2 py-1.5 text-sm text-red-600 hover:underline">
                  Remove
                </button>
              </>
            )}
          </div>
          )}
          {a.stage === "OUT_FOR_SIGNING" && (
            <div className="flex flex-wrap items-center gap-2">
              {confirm === "sign" ? (
                <>
                  <span className="text-stone-700">Signed is for good: the addendum can't be changed or deleted afterward, and its terms reach your records.</span>
                  <button type="button" disabled={Boolean(busy)} onClick={() => run("sign", () => api.post(`${url}/mark-signed`, {})).then((ok) => { setConfirm(null); if (ok) onSigned(); })} className={primaryButton}>
                    Mark as signed
                  </button>
                  <button type="button" onClick={() => setConfirm(null)} className={smallButton}>
                    Not yet
                  </button>
                </>
              ) : (
                <button type="button" disabled={!a.signedCopy || Boolean(busy)} onClick={() => setConfirm("sign")} className={primaryButton}>
                  Mark as signed
                </button>
              )}
              <button type="button" disabled={Boolean(a.signedCopy) || Boolean(busy)} onClick={() => run("cancel", () => api.post(`${url}/cancel-signing`, {}))} className={smallButton}>
                Cancel signing
              </button>
              {!a.signedCopy && <span className="text-xs text-stone-500">Upload the signed copy to mark it signed. Canceling returns it to a draft.</span>}
            </div>
          )}
        </>
      )}
    </div>
  );
}

export default function AddendaCard({ lease, data, onChange, onLeaseChanged }) {
  const api = useApi();
  const [kind, setKind] = useState("");
  const [error, setError] = useState(null);
  const base = `/api/leases/${lease.id}/addenda`;
  if (!data) return null;
  // The only tenant's victim protection notice is on the Move-out card (Taylor, 2026-12-06).
  const shown = data.addenda.filter((a) => !(a.kind === "VICTIM_NOTICE" && a.outcome?.soleTenant));
  const left = shown.filter((a) => a.stage === "DRAFT").reduce((n, a) => n + a.left.length, 0);
  const closed = Boolean(lease.settlement?.closedAs);

  async function start() {
    setError(null);
    try {
      onChange(await api.post(base, { kind }));
      setKind("");
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <CardFrame
      id="addenda"
      title="Addenda"
      left={left}
      alwaysEditable
      note="The signed lease doesn't change. A change after signing is an addendum: drafted here, locked for signing, then signed. Once signed, its terms reach Rent Tracker and the Move-out card from its date."
    >
      {error && <p className="text-red-700">{error}</p>}
      {shown.length === 0 && <p className="text-stone-500">None yet.</p>}
      {shown.map((a) => (
        // Keyed by stage too, so the questions reset from the saved answers after a lock or cancel.
        <Addendum key={`${a.id}:${a.stage}`} a={a} data={data} base={base} onChange={onChange} onSigned={onLeaseChanged} />
      ))}
      {data.canAdd && !closed && (
        <div className="flex flex-wrap items-center gap-2">
          <select value={kind} onChange={(e) => setKind(e.target.value)} className="min-w-0 max-w-full rounded-lg border border-stone-300 px-3 py-1.5 text-sm">
            <option value="">New addendum...</option>
            {data.kinds.map((k) => (
              <option key={k.key} value={k.key}>
                {k.label}
              </option>
            ))}
          </select>
          <button type="button" disabled={!kind} onClick={start} className={smallButton}>
            Start
          </button>
        </div>
      )}
    </CardFrame>
  );
}
