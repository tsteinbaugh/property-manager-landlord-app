import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import ReceiptsPanel from "./ReceiptsPanel";
import { formatDay } from "../lib/dates";

const money = (n) => `$${Number(n || 0).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";

// A maintenance request's details (Taylor, 2026-12-04): its own files (the
// invoice, an estimate, photos), the expenses bought for it (parts, a
// replacement), each with its receipts, and "Charge to the former tenant",
// which adds the repair to an open move-out settlement on the property.
export default function MaintenanceRequestDetails({ api, request, onChange }) {
  return (
    <div className="space-y-4">
      <section>
        <p className="mb-1 text-xs font-semibold text-stone-600">Files for this job</p>
        {!request.deleted && <p className="mb-2 text-xs text-stone-500">The contractor's invoice, an estimate, before and after photos.</p>}
        <ReceiptsPanel api={api} basePath={`/api/maintenance-requests/${request.id}`} noun="file" readOnly={request.deleted} />
      </section>
      <RequestExpenses api={api} request={request} onChange={onChange} />
      {!request.deleted && <ChargeFormerTenant api={api} request={request} onChange={onChange} />}
    </div>
  );
}

function RequestExpenses({ api, request, onChange }) {
  const [adding, setAdding] = useState(false);
  const [form, setForm] = useState({ category: "REPAIRS", amount: "", date: "", payee: "" });
  const [openId, setOpenId] = useState(null);
  const [error, setError] = useState(null);
  const expenses = request.expenses || [];

  async function add(e) {
    e.preventDefault();
    setError(null);
    try {
      const created = await api.post("/api/expenses", {
        propertyId: request.propertyId,
        category: form.category,
        amount: Number(form.amount),
        date: form.date,
        ...(form.payee ? { payee: form.payee } : {}),
        maintenanceRequestId: request.id,
      });
      setAdding(false);
      setForm({ category: "REPAIRS", amount: "", date: "", payee: "" });
      setOpenId(created.id);
      onChange?.();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <section>
      <p className="mb-1 text-xs font-semibold text-stone-600">Expenses for this job</p>
      <p className="mb-2 text-xs text-stone-500">
        Anything bought to do the repair, or a replacement. Each is an expense in{" "}
        <Link to={`/finances/${request.propertyId}`} className="text-emerald-700 hover:underline">
          Finances
        </Link>
        , with its receipt.
      </p>
      {expenses.length > 0 && (
        <ul className="mb-2 space-y-2">
          {expenses.map((x) => (
            <li key={x.id} className="rounded border border-stone-200 p-2">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-stone-700">
                  {formatDay(x.date)} · {money(x.amount)}
                  {x.payee ? ` · ${x.payee}` : ""} · {x.documents.length} receipt{x.documents.length === 1 ? "" : "s"}
                </span>
                <button type="button" onClick={() => setOpenId(openId === x.id ? null : x.id)} className="text-emerald-700 hover:underline">
                  {openId === x.id ? "Close" : "Receipts"}
                </button>
              </div>
              {openId === x.id && (
                <div className="mt-2">
                  <ReceiptsPanel api={api} basePath={`/api/expenses/${x.id}`} readOnly={request.deleted} />
                </div>
              )}
            </li>
          ))}
        </ul>
      )}
      {!request.deleted &&
        (adding ? (
          <form onSubmit={add} className="grid gap-2 rounded border border-stone-200 p-2 sm:grid-cols-4">
            <select value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })} className={input} aria-label="Category">
              <option value="REPAIRS">Repairs</option>
              <option value="MAINTENANCE">Maintenance</option>
              <option value="OTHER">Other</option>
            </select>
            <input type="number" step="0.01" min="0" required value={form.amount} onChange={(e) => setForm({ ...form, amount: e.target.value })} className={input} aria-label="Amount" placeholder="Amount" />
            <input type="date" required value={form.date} onChange={(e) => setForm({ ...form, date: e.target.value })} className={input} aria-label="Date" />
            <input value={form.payee} onChange={(e) => setForm({ ...form, payee: e.target.value })} className={input} aria-label="Paid to" placeholder="Paid to" />
            {error && <p className="text-xs text-red-700 sm:col-span-4">{error}</p>}
            <div className="flex gap-3 sm:col-span-4">
              <button type="submit" className="rounded bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800">
                Add the expense
              </button>
              <button type="button" onClick={() => setAdding(false)} className="text-xs text-stone-500 hover:underline">
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button type="button" onClick={() => setAdding(true)} className="text-emerald-700 hover:underline">
            Add an expense for this
          </button>
        ))}
    </section>
  );
}

function ChargeFormerTenant({ api, request, onChange }) {
  const [options, setOptions] = useState(null);
  const [open, setOpen] = useState(false);
  const [leaseId, setLeaseId] = useState("");
  const [amount, setAmount] = useState("");
  const [description, setDescription] = useState(request.title);
  const [error, setError] = useState(null);
  const charged = request.settlementCharges || [];

  useEffect(() => {
    let cancelled = false;
    api
      .get(`/api/maintenance-requests/${request.id}/open-settlements`)
      .then((o) => {
        if (cancelled) return;
        setOptions(o);
        if (o.length === 1) setLeaseId(o[0].leaseId);
      })
      .catch(() => !cancelled && setOptions([]));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request.id, charged.length]);

  const cost = request.actualCost ?? request.estimatedCost;

  async function charge(e) {
    e.preventDefault();
    setError(null);
    try {
      await api.post(`/api/maintenance-requests/${request.id}/settlement-charge`, { leaseId, amount: Number(amount || cost), description });
      setOpen(false);
      onChange?.();
    } catch (err) {
      setError(err.message);
    }
  }

  const chargedLeases = new Set(charged.map((c) => c.settlement.leaseId));
  const chargeable = (options || []).filter((o) => !chargedLeases.has(o.leaseId));
  if (!charged.length && !chargeable.length) return null;

  return (
    <section>
      <p className="mb-1 text-xs font-semibold text-stone-600">Charge to the former tenant</p>
      {charged.map((c) => (
        <p key={c.id} className="text-xs text-stone-600">
          Charged on the{" "}
          <Link to={`/leases/${c.settlement.leaseId}`} className="text-emerald-700 hover:underline">
            move-out settlement
          </Link>
          {c.settlement.closedAs ? " (closed)" : ""}.
        </p>
      ))}
      {chargeable.length > 0 &&
        (open ? (
          <form onSubmit={charge} className="mt-1 grid gap-2 rounded border border-stone-200 p-2 sm:grid-cols-3">
            {chargeable.length > 1 && (
              <select required value={leaseId} onChange={(e) => setLeaseId(e.target.value)} className={`${input} sm:col-span-3`} aria-label="Whose settlement">
                <option value="">Whose settlement?</option>
                {chargeable.map((o) => (
                  <option key={o.leaseId} value={o.leaseId}>
                    {o.tenants.join(", ") || "Former tenants"}
                    {o.movedOutOn ? `, moved out ${formatDay(o.movedOutOn)}` : ""}
                  </option>
                ))}
              </select>
            )}
            <input required value={description} onChange={(e) => setDescription(e.target.value)} className={`${input} sm:col-span-2`} aria-label="What the charge is for" />
            <input type="number" step="0.01" min="0.01" required value={amount === "" && cost != null ? cost : amount} onChange={(e) => setAmount(e.target.value)} className={input} aria-label="Amount to charge" />
            <p className="text-xs text-stone-500 sm:col-span-3">
              {request.actualCost != null ? "The amount starts at the job's actual cost." : request.estimatedCost != null ? "The amount starts at the estimate; the statement says the repair isn't finished." : "Enter the amount."} Lower it if only part of it is the tenant's.
            </p>
            {error && <p className="text-xs text-red-700 sm:col-span-3">{error}</p>}
            <div className="flex gap-3 sm:col-span-3">
              <button type="submit" className="rounded bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800">
                Add to the settlement
              </button>
              <button type="button" onClick={() => setOpen(false)} className="text-xs text-stone-500 hover:underline">
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <button type="button" onClick={() => setOpen(true)} className="text-emerald-700 hover:underline">
            Charge to the former tenant
          </button>
        ))}
    </section>
  );
}
