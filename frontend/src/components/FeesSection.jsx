import { useState } from "react";
import { useApi } from "../hooks/useApi";
import { useFactCatalog } from "./FactQuestions";
import YesNo from "./YesNo";

// The lease page's Fees section (Taylor, 2026-11-28): when the move-in amounts
// are due, and one row per fee besides rent, pet rent, parking, storage and the
// deposits. The clause lists (fees the tenant must pay, nonrefundable fees,
// amounts due at signing, Virginia's statement, Minnesota's Total Monthly
// Payment, Maine's recurring fees) are worked out from these.

const DUE_LABELS = { SIGNING: "At signing", MOVE_IN: "On or before the start date", WITH_RENT: "With rent", IF_EVENT: "Only if something happens", OTHER: "Other" };
const money = (n) => `$${Number(n).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
const blankFee = { name: "", amount: "", amountNote: "", frequency: "ONE_TIME", required: null, refundable: null, due: "SIGNING", dueNote: "", purpose: "" };

// Arizona states each nonrefundable fee's purpose (A.R.S. § 33-1321(B)); North
// Dakota's lease lists every fee with what it covers; Nevada's, every required
// fee (NRS 118A.200(3)(e)).
function purposeNeeded(state, fee) {
  if (state === "ND") return true;
  if (state === "NV") return fee.required === true || fee.due === "IF_EVENT";
  if (state === "AZ") return fee.frequency === "ONE_TIME" && fee.refundable === false;
  return false;
}

function storedFees(lease) {
  const f = lease.facts || {};
  const out = [];
  if (Number(lease.petRentAmount) > 0) out.push(["Pet rent", `${money(lease.petRentAmount)} per month`, "Pets"]);
  if (f.parkingCharged === true && Number(f.parkingFeePerSpace) > 0 && Number(f.parkingAssigned) > 0)
    out.push(["Parking fee", `${money(Number(f.parkingFeePerSpace) * Number(f.parkingAssigned))} per month`, "Parking, storage and keys"]);
  if (Number(f.storageUnitFee) > 0) out.push(["Storage unit fee", `${money(f.storageUnitFee)} per month`, "Parking, storage and keys"]);
  if (Number(f.nonrefundablePetFee) > 0) out.push(["Nonrefundable pet fee", money(f.nonrefundablePetFee), "Pets", "One time", "No"]);
  return out;
}

function FeeForm({ initial, onSave, onCancel, saving, state }) {
  const [fee, setFee] = useState(initial);
  const set = (patch) => setFee({ ...fee, ...patch });
  const needsPurpose = purposeNeeded(state, fee);
  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        onSave(fee);
      }}
      className="space-y-3 rounded-lg border border-stone-200 bg-stone-50 p-4"
    >
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">Fee name</span>
          <input value={fee.name} onChange={(e) => set({ name: e.target.value })} className={input} />
        </label>
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">Amount</span>
          <input type="number" min="0" step="0.01" value={fee.amount ?? ""} onChange={(e) => set({ amount: e.target.value })} className={input} />
        </label>
        <label className="block sm:col-span-2">
          <span className="mb-1 block font-medium text-stone-700">Or, if it isn't a set amount, how it's figured</span>
          <input value={fee.amountNote ?? ""} onChange={(e) => set({ amountNote: e.target.value })} className={input} />
        </label>
        {fee.due !== "IF_EVENT" && <label className="block">
          <span className="mb-1 block font-medium text-stone-700">How often</span>
          <select value={fee.frequency} onChange={(e) => set({ frequency: e.target.value, refundable: e.target.value === "MONTHLY" ? null : fee.refundable })} className={input}>
            <option value="ONE_TIME">One time</option>
            <option value="MONTHLY">Every month</option>
          </select>
        </label>}
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">When it's due</span>
          <select value={fee.due} onChange={(e) => set(e.target.value === "IF_EVENT" ? { due: "IF_EVENT", frequency: "ONE_TIME", required: true, refundable: null } : { due: e.target.value })} className={input}>
            {Object.entries(DUE_LABELS).map(([v, l]) => (
              <option key={v} value={v}>
                {l}
              </option>
            ))}
          </select>
        </label>
        {fee.due === "IF_EVENT" && (
          <label className="block sm:col-span-2">
            <span className="mb-1 block font-medium text-stone-700">It's owed if...</span>
            <input value={fee.dueNote ?? ""} onChange={(e) => set({ dueNote: e.target.value })} className={input} />
            <span className="mt-1 block text-xs text-stone-500">Only for a charge with a set price. Damage is charged at its actual repair cost, so it isn't listed here.</span>
          </label>
        )}
        {fee.due === "OTHER" && (
          <label className="block sm:col-span-2">
            <span className="mb-1 block font-medium text-stone-700">When, then</span>
            <input value={fee.dueNote ?? ""} onChange={(e) => set({ dueNote: e.target.value })} className={input} />
          </label>
        )}
        {fee.due !== "IF_EVENT" && <div>
          <span className="mb-1 block font-medium text-stone-700">Must the tenant pay it?</span>
          <p className="mb-1 text-xs text-stone-500">No if the tenant can choose not to (an optional service).</p>
          <YesNo value={fee.required} onChange={(v) => set({ required: v })} />
          {state === "NV" && fee.required === true && fee.frequency === "MONTHLY" && (
            <p className="mt-1 text-xs text-stone-500">Nevada: the lease adds this fee to the Monthly Rent and states the rent as one figure, so it needs a set amount.</p>
          )}
        </div>}
        {fee.frequency === "ONE_TIME" && fee.due !== "IF_EVENT" && (
          <div>
            <span className="mb-1 block font-medium text-stone-700">Is it refundable?</span>
            <YesNo value={fee.refundable} onChange={(v) => set({ refundable: v })} />
          </div>
        )}
      </div>
      {needsPurpose && (
        <label className="block">
          <span className="mb-1 block font-medium text-stone-700">What it pays for</span>
          <input value={fee.purpose ?? ""} onChange={(e) => set({ purpose: e.target.value })} className={input} />
          <span className="mt-1 block text-xs text-stone-500">
            {state === "AZ" ? "Arizona leases state the purpose of every nonrefundable fee." : state === "NV" ? "Nevada leases list every required fee with what it is for." : "North Dakota leases list every fee with what it covers."}
          </span>
        </label>
      )}
      <div className="flex gap-2">
        <button type="submit" disabled={saving || (needsPurpose && !fee.purpose?.trim())} className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50">
          {saving ? "Saving..." : "Save fee"}
        </button>
        <button type="button" onClick={onCancel} className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50">
          Cancel
        </button>
      </div>
    </form>
  );
}

export default function FeesSection({ lease, onSaved }) {
  const api = useApi();
  const catalog = useFactCatalog();
  const [editingFee, setEditingFee] = useState(null); // "new" or a fee id
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState(null);
  if (!catalog) return null;
  const fees = lease.fees || [];
  const state = lease.property?.state;
  const stored = storedFees(lease);
  const chargesFees = fees.length > 0 ? true : (lease.facts?.chargesFees ?? null);
  const showTable = chargesFees === true;
  const total = lease.derivedFacts?.totalMonthlyPayment;

  async function run(fn) {
    setSaving(true);
    setError(null);
    try {
      await fn();
      await onSaved();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    } finally {
      setSaving(false);
    }
  }
  // Saves as soon as it's clicked; Yes opens the fee table (Taylor, 2026-11-28).
  const setChargesFees = (v) => {
    if (v === false && fees.length > 0) return;
    run(async () => {
      await api.put(`/api/leases/${lease.id}/facts`, { facts: { chargesFees: v } });
      if (v === true && fees.length === 0) setEditingFee("new");
    });
  };
  const saveFee = (fee) =>
    run(async () => {
      const body = { ...fee, amount: fee.amount === "" ? null : fee.amount };
      if (editingFee === "new") await api.post(`/api/leases/${lease.id}/fees`, body);
      else await api.put(`/api/leases/${lease.id}/fees/${editingFee}`, body);
      setEditingFee(null);
    });
  const removeFee = (id) => run(() => api.del(`/api/leases/${lease.id}/fees/${id}`));

  return (
    <div id="fees" className="scroll-mt-4 space-y-4 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
      <h3 className="flex items-center gap-2 text-base font-semibold text-stone-900">
        Fees
        {chargesFees === null && <span data-left-tag className="rounded-full bg-amber-50 px-2 py-0.5 text-xs font-medium text-amber-800">1 left</span>}
      </h3>
        <p className="text-stone-600">
          Every amount the tenant pays besides rent. The lease clauses that list fees, nonrefundable fees and what's due at signing are filled in from here.
        </p>
        {error && <p className="text-red-700">{error}</p>}

        <div>
          <p className="mb-1 font-medium text-stone-700">Do you charge any other fees?</p>
          <p className="mb-2 text-xs text-stone-500">
            Besides rent, pet rent, parking, storage and the deposits.
          </p>
          <YesNo value={chargesFees} onChange={(v) => setChargesFees(v)} />
          {fees.length > 0 && chargesFees === false && <p className="mt-1 text-xs text-amber-700">Remove the fees below first.</p>}
        </div>

        {(stored.length > 0 || showTable) && (
          <div className="overflow-x-auto border-t border-stone-200 pt-4">
            <table className="w-full text-left">
              <thead className="text-xs uppercase tracking-wide text-stone-500">
                <tr>
                  <th className="py-2 pr-3 font-medium">Fee</th>
                  <th className="py-2 pr-3 font-medium">Amount</th>
                  <th className="py-2 pr-3 font-medium">Required</th>
                  <th className="py-2 pr-3 font-medium">Refundable</th>
                  <th className="py-2 pr-3 font-medium">Due</th>
                  <th />
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {stored.map(([name, amount, where, when = "With rent", refundable = "-"]) => (
                  <tr key={name} className="text-stone-500">
                    <td className="py-2 pr-3">{name}</td>
                    <td className="py-2 pr-3">{amount}</td>
                    <td className="py-2 pr-3">Yes</td>
                    <td className="py-2 pr-3">{refundable}</td>
                    <td className="py-2 pr-3">{when}</td>
                    <td className="py-2 text-xs">From {where}</td>
                  </tr>
                ))}
                {fees.map((f) =>
                  editingFee === f.id ? (
                    <tr key={f.id}>
                      <td colSpan={6} className="py-2">
                        <FeeForm initial={{ ...blankFee, ...f, amount: f.amount ?? "" }} onSave={saveFee} onCancel={() => setEditingFee(null)} saving={saving} state={state} />
                      </td>
                    </tr>
                  ) : (
                    <tr key={f.id} className="text-stone-700">
                      <td className="py-2 pr-3 font-medium">
                        {f.name}
                        {f.purpose && <span className="block text-xs font-normal text-stone-500">{f.purpose}</span>}
                      </td>
                      <td className="py-2 pr-3">
                        {f.amount != null ? money(f.amount) : f.amountNote}
                        {f.frequency === "MONTHLY" ? " per month" : ""}
                      </td>
                      <td className="py-2 pr-3">{f.due === "IF_EVENT" ? "If it happens" : f.required ? "Yes" : "No, optional"}</td>
                      <td className="py-2 pr-3">{f.frequency === "MONTHLY" || f.due === "IF_EVENT" ? "-" : f.refundable === true ? "Yes" : f.refundable === false ? "No" : "Not answered"}</td>
                      <td className="py-2 pr-3">{f.due === "OTHER" ? f.dueNote : f.due === "IF_EVENT" ? `If ${f.dueNote}` : DUE_LABELS[f.due]}</td>
                      <td className="whitespace-nowrap py-2 text-right">
                        <button type="button" onClick={() => setEditingFee(f.id)} className="mr-3 text-emerald-700 hover:underline">
                          Edit
                        </button>
                        <button type="button" onClick={() => removeFee(f.id)} className="text-red-600 hover:underline">
                          Remove
                        </button>
                      </td>
                    </tr>
                  ),
                )}
              </tbody>
            </table>
          </div>
        )}

        {showTable &&
          (editingFee === "new" ? (
            <FeeForm initial={blankFee} onSave={saveFee} onCancel={() => setEditingFee(null)} saving={saving} state={state} />
          ) : (
            <button type="button" onClick={() => setEditingFee("new")} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50">
              Add a fee
            </button>
          ))}
      {/* A nonrefundable pet fee against the place's rules (petFees.js): a refusal holds the PDF. */}
      {[...(lease.petFeeProblems?.refuse || []), ...(lease.petFeeProblems?.warn || [])].map((m, i) => (
        <p key={m} className={`rounded-lg px-3 py-2 text-sm ${i < (lease.petFeeProblems?.refuse || []).length ? "bg-red-50 text-red-800" : "bg-amber-50 text-amber-800"}`}>
          {m}
        </p>
      ))}
      {state === "NV" && lease.derivedFacts?.nevadaMonthlyRent && (
        <p className="border-t border-stone-200 pt-3 text-stone-600">
          <span className="font-medium text-stone-700">Monthly Rent in the lease:</span> {money(lease.derivedFacts.nevadaMonthlyRent.value)}{" "}
          <span className="text-xs text-stone-500">(the base rent plus the required monthly charges: Nevada requires one figure)</span>
        </p>
      )}
      {total && state !== "NV" && (
        <p className="border-t border-stone-200 pt-3 text-stone-600">
          <span className="font-medium text-stone-700">Total monthly payment:</span> {money(total.value)} <span className="text-xs text-stone-500">(rent plus the required monthly fees, worked out)</span>
        </p>
      )}
    </div>
  );
}
