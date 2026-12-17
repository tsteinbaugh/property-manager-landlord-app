import PaymentMethodField from "./PaymentMethodField";
import { paymentMethodLabel } from "../lib/paymentMethods";
import { useEffect, useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import { editButton } from "./LeaseCard";
import { formatDay } from "../lib/dates";
import DepositReturnSection from "./DepositReturnSection";

// The move-out settlement (Taylor, 2026-12-01): what's owed (Rent Tracker's
// unpaid rent and late fees, and the charges typed in), less the deposits
// held and their interest, gives a refund or a balance owed. Closing saves
// the figures for good: no edits, no reopening; payments and correcting
// entries can only be added afterward. The backend (settlement.js) does the math.

const STATEMENT_METHODS = { MAIL: "Mail", EMAIL: "Email", IN_PERSON: "In person", OTHER: "Other" };
const REFUND_METHODS = { CHECK_MAIL: "Check by mail", ELECTRONIC: "Electronic payment", IN_PERSON: "In person", OTHER: "Other" };
const FROM = { TENANT_CHARGE: "charged to the tenants during the tenancy, unpaid", SECURITY_DEPOSIT: "recorded on the security deposit", PET_DEPOSIT: "recorded on the pet deposit" };
const money = (n) => `${n < 0 ? "-" : ""}$${Math.abs(Number(n || 0)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const day = (v) => (v ? String(v).slice(0, 10) : "");
const input = "rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none";

function Line({ label, amount, note, strong, children }) {
  return (
    <div className={`flex items-baseline justify-between gap-3 py-1 ${strong ? "font-semibold text-stone-900" : "text-stone-700"}`}>
      <span>
        {label}
        {note && <span className="block text-xs font-normal text-stone-500">{note}</span>}
      </span>
      <span className="flex items-center gap-3 whitespace-nowrap">
        {children}
        {amount !== undefined && money(amount)}
      </span>
    </div>
  );
}

function AddPayment({ base, leaseBase, onDone, closed }) {
  const api = useApi();
  const [form, setForm] = useState(null);
  const [error, setError] = useState(null);
  if (!form)
    return (
      <button type="button" onClick={() => setForm({ toward: "RENT", date: new Date().toLocaleDateString("en-CA"), amount: "", paidBy: "", method: "", notes: "" })} className="text-sm text-emerald-700 hover:underline">
        {closed ? "Add a payment or a correcting entry" : "Add a payment toward the balance"}
      </button>
    );
  async function save(e) {
    e.preventDefault();
    setError(null);
    try {
      const { toward, ...body } = form;
      // Rent and late fees go through Rent Tracker's rent-first split, so
      // they land on the right months; the rest is a settlement payment.
      if (toward === "RENT") {
        await api.post(`${leaseBase}/rent-payments`, { ...body, amount: Number(body.amount), method: body.method || null, notes: body.notes || null });
        onDone(await api.get(base));
      } else onDone(await api.post(`${base}/payments`, { ...body, amount: Number(body.amount) }));
      setForm(null);
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <form onSubmit={save} className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3">
      {error && <p className="text-red-700">{error}</p>}
      <div className="flex flex-wrap gap-4 text-sm">
        {[
          ["RENT", "Toward rent and late fees"],
          ["OTHER", closed ? "Toward other charges, or a correcting entry" : "Toward other charges"],
        ].map(([v, l]) => (
          <label key={v} className="flex items-center gap-1.5">
            <input type="radio" checked={form.toward === v} onChange={() => setForm({ ...form, toward: v })} className="h-4 w-4 border-stone-300" />
            <span className="text-stone-700">{l}</span>
          </label>
        ))}
      </div>
      <p className="text-xs text-stone-500">
        {form.toward === "RENT"
          ? "Applied the way Rent Tracker applies a payment: rent first, oldest month first, then late fees."
          : "A correcting entry is a negative amount with a note saying what it corrects."}
      </p>
      <div className="flex flex-wrap gap-2">
        <input type="date" value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={input} />
        <input type="number" step="0.01" value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} placeholder="Amount" className={`${input} w-28`} />
        <PaymentMethodField value={form} onChange={(v) => setForm({ ...form, ...v })} className={`${input} w-44`} showLabel={false} required={!(Number(form.amount) < 0)} />
        <input value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} placeholder="Note" className={`${input} min-w-0 flex-1`} />
      </div>
      <div className="flex gap-2">
        <button type="submit" className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800">
          Add
        </button>
        <button type="button" onClick={() => setForm(null)} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50">
          Cancel
        </button>
      </div>
    </form>
  );
}

// A charge's repair: the maintenance request for it (Taylor, 2026-12-04).
// Its files and its expenses' receipts go with the statement.
function chargeLinkNote(c) {
  if (!c.repair) return "";
  const n = c.repair.files.length + c.repair.receipts.length;
  const estimate = c.repair.actualCost == null && c.repair.estimatedCost != null;
  return `Repair: ${c.repair.title}${estimate ? " (estimate)" : ""}, ${n ? `${n} file${n > 1 ? "s" : ""}` : "no invoice or receipt on it yet"}`;
}

const repairLabel = (m) => `${formatDay(m.reportedDate)}, ${m.title}${m.cost != null ? `, ${money(m.cost)}${m.costIsEstimate ? " estimated" : ""}` : ""}${m.files ? ` (${m.files} file${m.files > 1 ? "s" : ""})` : ""}`;

function RepairLink({ charge, options, onSave, onCancel }) {
  const [maintenanceRequestId, setMaintenanceRequestId] = useState(charge.maintenanceRequestId || "");
  if (!options) return <p className="px-3 py-2 text-stone-500">Loading...</p>;
  return (
    <div className="mb-2 space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3">
      <label className="block">
        <span className="mb-1 block text-xs font-medium text-stone-700">The maintenance request for the repair</span>
        <select value={maintenanceRequestId} onChange={(e) => setMaintenanceRequestId(e.target.value)} className={`${input} w-full`}>
          <option value="">None</option>
          {options.maintenanceRequests.map((m) => (
            <option key={m.id} value={m.id}>
              {repairLabel(m)}
            </option>
          ))}
        </select>
        <span className="mt-1 block text-xs text-stone-500">Its invoice and receipts are uploaded on the request, under Maintenance.</span>
      </label>
      <div className="flex gap-2">
        <button type="button" onClick={() => onSave({ maintenanceRequestId: maintenanceRequestId || null })} className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800">
          Save
        </button>
        <button type="button" onClick={onCancel} className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50">
          Cancel
        </button>
      </div>
    </div>
  );
}

// What the law's interest works out to (backend lib/depositInterest.js), with
// the few figures it needs; "Use this amount" fills the box, nothing more.
function InterestHelp({ est, inputs, onInputs, onUse }) {
  const [rate, setRate] = useState(inputs.rate ?? "");
  const [paid, setPaid] = useState(inputs.alreadyPaid ?? "");
  const [late, setLate] = useState((inputs.lateMonths || []).join(", "));
  const save = (patch) => onInputs(patch);
  return (
    <div className="space-y-2 rounded-lg border border-stone-200 bg-stone-50 p-3 text-sm text-stone-700">
      <p>{est.explain}</p>
      {est.cite && <p className="text-xs text-stone-500">{est.cite}</p>}
      {est.warnings.map((w) => (
        <p key={w} className="text-amber-800">
          {w}
        </p>
      ))}
      {!est.account && (
        <div className="flex flex-wrap gap-3">
          {est.state === "IL" && (
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-stone-700">Rate (% a year)</span>
              <input type="number" min="0" step="0.01" value={rate} onChange={(e) => setRate(e.target.value)} onBlur={() => save({ rate: rate === "" ? null : Number(rate) })} className={`${input} w-28`} />
            </label>
          )}
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-stone-700">Interest already paid or credited</span>
            <input type="number" min="0" step="0.01" value={paid} onChange={(e) => setPaid(e.target.value)} onBlur={() => save({ alreadyPaid: paid === "" ? null : Number(paid) })} className={`${input} w-28`} />
          </label>
          {est.state === "CT" && (
            <label className="block">
              <span className="mb-1 block text-xs font-medium text-stone-700">Months rent was over 10 days late with no late charge</span>
              <span className="mb-1 block text-xs text-stone-500">Written as 2025-02, separated by commas.</span>
              <input value={late} onChange={(e) => setLate(e.target.value)} onBlur={() => save({ lateMonths: late.split(",").map((x) => x.trim()).filter(Boolean) })} className={`${input} w-64`} />
            </label>
          )}
        </div>
      )}
      {est.amount != null && (
        <div className="flex items-center gap-3">
          <span className="font-medium">Works out to ${Number(est.amount).toFixed(2)}</span>
          <button type="button" onClick={() => onUse(est.amount)} className="rounded-lg border border-stone-300 px-3 py-1 text-sm hover:bg-white">
            Use this amount
          </button>
        </div>
      )}
    </div>
  );
}

// Where an addendum's charge came from, and its due date (2026-12-06).
function addendumChargeNote(addenda, addendumId) {
  const fee = (addenda?.terminationFees || []).find((x) => x.addendumId === addendumId);
  if (!fee) return "from a signed addendum";
  return `${fee.from}${fee.dueDate ? `, due ${formatDay(fee.dueDate)}` : ""}`;
}

export default function SettlementCard({ lease, addenda = null, onSaved }) {
  const api = useApi();
  const base = `/api/leases/${lease.id}/settlement`;
  const [s, setS] = useState(null);
  const [error, setError] = useState(null);
  const [draft, setDraft] = useState(null);
  const [charge, setCharge] = useState({ description: "", amount: "", maintenanceRequestId: "" });
  const [closeAs, setCloseAs] = useState("");
  const [confirming, setConfirming] = useState(false);
  const [linking, setLinking] = useState(null);
  const [linkOptions, setLinkOptions] = useState(null);

  useEffect(() => {
    if (!lease.moveOut) return;
    api.get(base).then(setS).catch((err) => setError(err.message));
    api.get(`${base}/link-options`).then(setLinkOptions).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lease]);

  if (!lease.moveOut)
    return (
      <CardFrame id="settlement" title="Settlement" alwaysEditable>
        <p className="text-stone-600">Once the move-out is recorded, settle up here: what's owed, less the deposits, gives the refund or the balance owed.</p>
      </CardFrame>
    );
  if (!s) return <CardFrame id="settlement" title="Settlement" alwaysEditable>{error ? <p className="text-red-700">{error}</p> : <p className="text-stone-500">Loading...</p>}</CardFrame>;

  const closed = Boolean(s.closedAs);
  const f = s.figures;
  const run = async (fn) => {
    setError(null);
    try {
      const next = await fn();
      if (next) setS(next);
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  };
  const preferred = (lease.leaseTenants || [])
    .filter((lt) => lt.role !== "GUARANTOR" && lt.tenant?.depositReturnMethod)
    .map((lt) => `${lt.tenant.firstName}: ${REFUND_METHODS[lt.tenant.depositReturnMethod]}${lt.tenant.depositReturnDetails ? ` (${lt.tenant.depositReturnDetails})` : ""}`);

  async function openLinks(c) {
    setLinking(c);
    if (!linkOptions) {
      try {
        setLinkOptions(await api.get(`${base}/link-options`));
      } catch (err) {
        setError(err.message);
      }
    }
  }
  async function addCharge(e) {
    e.preventDefault();
    if (await run(() => api.post(`${base}/charges`, { description: charge.description, amount: Number(charge.amount), ...(charge.maintenanceRequestId ? { maintenanceRequestId: charge.maintenanceRequestId } : {}) }))) setCharge({ description: "", amount: "", maintenanceRequestId: "" });
  }
  // Picking a maintenance request fills the charge from it; the amount can be lowered.
  function pickRepair(id) {
    const m = linkOptions?.maintenanceRequests.find((x) => x.id === id);
    setCharge(m ? { description: m.title, amount: m.cost ?? "", maintenanceRequestId: m.id } : { ...charge, maintenanceRequestId: "" });
  }
  async function saveRecords(e) {
    e.preventDefault();
    if (await run(() => api.put(base, { ...draft, depositInterest: draft.depositInterest === "" ? null : Number(draft.depositInterest) }))) setDraft(null);
  }
  async function close() {
    if (await run(() => api.post(`${base}/close`, { closedAs: closeAs }))) {
      setConfirming(false);
      onSaved();
    } else setConfirming(false);
  }
  const openRecords = () =>
    setDraft({
      depositInterest: s.depositInterest ?? "",
      statementSentOn: day(s.statementSentOn),
      statementMethod: s.statementMethod || "",
      refundPaidOn: day(s.refundPaidOn),
      refundMethod: s.refundMethod || "",
      refundNote: s.refundNote || "",
      notes: s.notes || "",
    });
  const closeLabel = s.closeOptions.find((o) => o.key === closeAs)?.label;

  return (
    <CardFrame
      id="settlement"
      title="Settlement"
      alwaysEditable
      note={closed ? null : "Open until you close it. Closing saves these figures for good."}
      action={
        !closed &&
        !draft && (
          <button type="button" onClick={openRecords} className={editButton}>
            Edit records
          </button>
        )
      }
    >
      {error && <p className="text-red-700">{error}</p>}
      {closed && (
        <p className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-stone-700">
          <span className="font-semibold">{s.closedAsLabel}</span> on {new Date(s.closedAt).toLocaleDateString()}. These are the figures saved at closing; they can't be changed or reopened.
        </p>
      )}

      <div>
        <p className="font-medium text-stone-800">Charges</p>
        <div className="divide-y divide-stone-100">
          <Line label="Unpaid rent" amount={f.rentOwed} note={`From Rent Tracker${lease.moveOut.rentThrough ? `, billed through ${formatDay(lease.moveOut.rentThrough)}` : ""}${(f.earlierLeases || []).length ? `; includes what's still owed under the earlier lease${f.earlierLeases.length > 1 ? "s" : ""} this one renews (${f.earlierLeases.map((l) => `ended ${formatDay(l.endDate)}: ${[l.rent > 0 && `rent ${money(l.rent)}`, l.lateFees > 0 && `late fees ${money(l.lateFees)}`].filter(Boolean).join(", ")}`).join("; ")})` : ""}`} />
          <Line label="Unpaid late fees" amount={f.lateFeesOwed} />
          {f.charges.map((c) => (
            <div key={c.id}>
              <Line label={c.description} amount={c.amount} note={[c.inspectionItemId ? "from the move-out inspection" : c.addendumId ? addendumChargeNote(addenda, c.addendumId) : FROM[c.from], chargeLinkNote(c), c.tenantDispute ? `The tenant disputes this item: ${c.tenantDispute}` : null].filter(Boolean).join(". ") || null}>
                {!closed && c.from === "SETTLEMENT" && (
                  <>
                    <button type="button" onClick={() => openLinks(c)} className="text-xs text-emerald-700 hover:underline">
                      {c.maintenanceRequestId ? "Change repair" : "Link repair"}
                    </button>
                    <button type="button" onClick={() => run(() => api.del(`${base}/charges/${c.id}`))} className="text-xs text-red-600 hover:underline">
                      Remove
                    </button>
                  </>
                )}
              </Line>
              {linking?.id === c.id && (
                <RepairLink charge={c} options={linkOptions} onCancel={() => setLinking(null)} onSave={async (body) => (await run(() => api.put(`${base}/charges/${c.id}`, body))) && setLinking(null)} />
              )}
            </div>
          ))}
          <Line label="Total charges" amount={f.totalOwed} strong />
        </div>
        {/* A signed termination agreement's fee (2026-12-04): added only if it's still owed, the landlord's call. */}
        {!closed &&
          (addenda?.terminationFees || [])
            .filter((fee) => !f.charges.some((c) => c.addendumId === fee.addendumId))
            .map((fee) => (
              <div key={fee.addendumId} className="mt-2 flex flex-wrap items-center gap-2 rounded-lg bg-stone-50 px-3 py-2">
                <span className="text-stone-700">
                  {fee.description}: {money(fee.amount)}
                  {fee.dueDate ? `, due ${formatDay(fee.dueDate)}` : ""}. If it hasn't been paid,
                </span>
                <button type="button" onClick={() => run(() => api.post(`${base}/charges`, { description: fee.description, amount: fee.amount, addendumId: fee.addendumId }))} className="rounded-lg border border-stone-300 px-3 py-1 text-xs font-medium text-stone-700 hover:bg-white">
                  Add charge
                </button>
              </div>
            ))}
        {!closed && (
          <form onSubmit={addCharge} className="mt-2 space-y-1">
            {linkOptions?.maintenanceRequests.some((m) => !f.charges.some((c) => c.maintenanceRequestId === m.id)) && (
              <select value={charge.maintenanceRequestId || ""} onChange={(e) => pickRepair(e.target.value)} className={`${input} w-full`} aria-label="From a maintenance request">
                <option value="">From a maintenance request (optional)</option>
                {linkOptions.maintenanceRequests
                  .filter((m) => !f.charges.some((c) => c.maintenanceRequestId === m.id))
                  .map((m) => (
                    <option key={m.id} value={m.id}>
                      {repairLabel(m)}
                    </option>
                  ))}
              </select>
            )}
            <div className="flex gap-2">
              <input value={charge.description} onChange={(e) => setCharge({ ...charge, description: e.target.value })} placeholder="Charge" className={`${input} min-w-0 flex-1`} />
              <input type="number" min="0" step="0.01" value={charge.amount} onChange={(e) => setCharge({ ...charge, amount: e.target.value })} placeholder="Amount" className={`${input} w-28`} />
              <button type="submit" className="shrink-0 rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50">
                Add
              </button>
            </div>
            <p className="text-xs text-stone-500">Damage, cleaning, rekeying, unreturned keys. Log a repair in Maintenance with its invoice and receipts, then pick it here (or use "Charge to the former tenant" on the request). Items on the move-out inspection are added there, with Add charge.</p>
          </form>
        )}
      </div>

      <div>
        <p className="font-medium text-stone-800">Less what you hold or have been paid</p>
        <div className="divide-y divide-stone-100">
          {f.deposits.length === 0 && <Line label="No deposit held" amount={0} />}
          {f.deposits.map((d) => (
            <Line key={d.id} label={d.type === "PET" ? "Pet deposit held" : d.type === "LAST_MONTH" ? "Last month's rent left over" : "Security deposit held"} amount={d.amountHeld} note={`${d.used > 0 ? `${money(d.used)} paid the final month's rent. ` : ""}${money(d.kept)} kept, ${money(d.returned)} back`} />
          ))}
          {f.lastMonthBeyondRent > 0 && !closed && (
            <p className="my-2 rounded border border-amber-200 bg-amber-50 px-3 py-2 text-xs text-amber-900">
              The lease says last month's rent is used only for rent, and {money(f.lastMonthBeyondRent)} of it would go to other charges here. Send that part back to the tenant, or get their written OK to put it toward what they owe.
            </p>
          )}
          <Line label="Interest on the deposit" amount={f.interest} />
          {f.payments.map((p) => (
            <Line key={p.id} label={`Paid ${formatDay(p.date)}${paymentMethodLabel(p) ? `, ${paymentMethodLabel(p)}` : ""}`} amount={p.amount} note={p.notes} />
          ))}
        </div>
      </div>

      <div className={`rounded-lg px-3 py-2 ${f.balanceOwed > 0 ? "bg-amber-50 text-amber-900" : "bg-emerald-50 text-emerald-900"}`}>
        <Line label={f.balanceOwed > 0 ? "Balance the tenant owes" : "Refund due to the tenant"} amount={f.balanceOwed > 0 ? f.balanceOwed : f.refundDue} strong />
      </div>

      {closed && s.sinceClosing && (
        <div>
          <p className="font-medium text-stone-800">Since closing</p>
          {s.sinceClosing.entries.length === 0 ? (
            <p className="text-stone-500">Nothing received since closing.</p>
          ) : (
            <div className="divide-y divide-stone-100">
              {s.sinceClosing.entries.map((p) => (
                <Line key={p.id} label={`${formatDay(p.date)}${paymentMethodLabel(p) ? `, ${paymentMethodLabel(p)}` : ""}`} amount={p.amount} note={p.notes} />
              ))}
              {f.balanceOwed > 0 && <Line label="Balance now" amount={s.sinceClosing.balanceNow} strong />}
            </div>
          )}
        </div>
      )}
      <AddPayment base={base} leaseBase={`/api/leases/${lease.id}`} closed={closed} onDone={setS} />

      {draft ? (
        <form onSubmit={saveRecords} className="space-y-3 border-t border-stone-100 pt-3">
          <label className="block">
            <span className="mb-1 block font-medium text-stone-700">Interest on the deposit</span>
            <span className="mb-1 block text-xs text-stone-500">Where the lease or the law has interest paid on the deposit.</span>
            <input type="number" min="0" step="0.01" value={draft.depositInterest} onChange={(e) => setDraft({ ...draft, depositInterest: e.target.value })} className={`${input} w-32`} />
          </label>
          {s.interestEstimate && <InterestHelp est={s.interestEstimate} inputs={s.interestInputs || {}} onInputs={(v) => run(() => api.put(base, { interestInputs: v }))} onUse={(amount) => setDraft({ ...draft, depositInterest: String(amount) })} />}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
            <label className="block">
              <span className="mb-1 block font-medium text-stone-700">Statement sent on</span>
              <input type="date" value={draft.statementSentOn} onChange={(e) => setDraft({ ...draft, statementSentOn: e.target.value })} className={input} />
            </label>
            <label className="block">
              <span className="mb-1 block font-medium text-stone-700">Sent by</span>
              <select value={draft.statementMethod} onChange={(e) => setDraft({ ...draft, statementMethod: e.target.value })} className={input}>
                <option value="">Pick one</option>
                {Object.entries(STATEMENT_METHODS).map(([k, l]) => (
                  <option key={k} value={k}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
            <label className="block">
              <span className="mb-1 block font-medium text-stone-700">Refund paid on</span>
              <input type="date" value={draft.refundPaidOn} onChange={(e) => setDraft({ ...draft, refundPaidOn: e.target.value })} className={input} />
            </label>
            <label className="block">
              <span className="mb-1 block font-medium text-stone-700">Paid by</span>
              {preferred.length > 0 && <span className="mb-1 block text-xs text-stone-500">Asked for: {preferred.join("; ")}</span>}
              <select value={draft.refundMethod} onChange={(e) => setDraft({ ...draft, refundMethod: e.target.value })} className={input}>
                <option value="">Pick one</option>
                {Object.entries(REFUND_METHODS).map(([k, l]) => (
                  <option key={k} value={k}>
                    {l}
                  </option>
                ))}
              </select>
            </label>
          </div>
          <label className="block">
            <span className="mb-1 block font-medium text-stone-700">Refund note</span>
            <input value={draft.refundNote} onChange={(e) => setDraft({ ...draft, refundNote: e.target.value })} className={`${input} w-full`} />
          </label>
          <label className="block">
            <span className="mb-1 block font-medium text-stone-700">Notes</span>
            <textarea rows={2} value={draft.notes} onChange={(e) => setDraft({ ...draft, notes: e.target.value })} className={`${input} w-full`} />
          </label>
          <div className="flex gap-2">
            <button type="submit" className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800">
              Save
            </button>
            <button type="button" onClick={() => setDraft(null)} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="grid grid-cols-1 gap-x-6 gap-y-1 border-t border-stone-100 pt-3 text-stone-700 sm:grid-cols-2">
          <p>
            <span className="text-stone-500">Statement sent: </span>
            {s.statementSentOn ? (
              `${formatDay(s.statementSentOn)}${s.statementMethod ? `, by ${STATEMENT_METHODS[s.statementMethod].toLowerCase()}` : ""}`
            ) : s.depositReturn?.status?.sentOn ? (
              `${formatDay(s.depositReturn.status.sentOn)} (see the deliveries below)`
            ) : (
              <span className="text-amber-700">Not recorded</span>
            )}
          </p>
          <p>
            <span className="text-stone-500">Refund paid: </span>
            {s.refundPaidOn ? `${formatDay(s.refundPaidOn)}${s.refundMethod ? `, ${REFUND_METHODS[s.refundMethod].toLowerCase()}` : ""}` : f.refundDue > 0 ? <span className="text-amber-700">Not recorded</span> : "Nothing to refund"}
          </p>
          {s.refundNote && <p className="sm:col-span-2">{s.refundNote}</p>}
          {s.notes && <p className="whitespace-pre-line sm:col-span-2">{s.notes}</p>}
        </div>
      )}

      <DepositReturnSection s={s} base={base} closed={closed} run={run} />

      {!closed && !draft && (
        <div className="space-y-2 border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-800">Close the settlement</p>
          {confirming ? (
            <div className="space-y-2 rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-amber-900">
              <p>
                Close as <span className="font-semibold">{closeLabel}</span>? This can't be undone or reopened. The figures are saved as they are now, the deposit records show what came back, and the move-out can't change. After this, payments and correcting entries can only be added.
              </p>
              <div className="flex gap-2">
                <button type="button" onClick={close} className="rounded-lg bg-amber-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-amber-800">
                  Yes, close it
                </button>
                <button type="button" onClick={() => setConfirming(false)} className="rounded-lg border border-stone-300 bg-white px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50">
                  Back
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-wrap items-center gap-2">
              <select value={closeAs} onChange={(e) => setCloseAs(e.target.value)} className={input}>
                <option value="">How did it end?</option>
                {s.closeOptions.map((o) => (
                  <option key={o.key} value={o.key}>
                    {o.label}
                  </option>
                ))}
              </select>
              <button type="button" disabled={!closeAs} onClick={() => setConfirming(true)} className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50">
                Close
              </button>
            </div>
          )}
          {closeAs === "COLLECTIONS" && s.collectionsWarning && <p className="text-xs font-medium text-amber-700">{s.collectionsWarning}</p>}
          <p className="text-xs text-stone-500">Settled when nothing is owed and any refund is paid. With a balance still owed: written off, sent to Legal Tracker, or sent to collections.</p>
        </div>
      )}
    </CardFrame>
  );
}
