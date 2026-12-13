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
      {!request.deleted && request.status !== "CLOSED" && <ScheduleVisit api={api} request={request} />}
      <RequestExpenses api={api} request={request} onChange={onChange} />
      {!request.deleted && <ChargeCurrentTenants api={api} request={request} onChange={onChange} />}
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

// Charging the repair to a lease's tenants during the tenancy (Taylor,
// 2026-12-05): the charge stays on this request, payments are recorded here,
// and whatever is unpaid when the tenancy ends goes on its Settlement card.
function ChargeCurrentTenants({ api, request, onChange }) {
  const c = request.tenantCharge;
  const [leases, setLeases] = useState(null);
  const [open, setOpen] = useState(false);
  const [leaseId, setLeaseId] = useState("");
  const [amount, setAmount] = useState("");
  const [paying, setPaying] = useState(false);
  const [payment, setPayment] = useState({ amount: "", date: "", method: "" });
  const [error, setError] = useState(null);
  const cost = request.actualCost ?? request.estimatedCost;

  useEffect(() => {
    if (c) return undefined;
    let cancelled = false;
    api
      .get(`/api/maintenance-requests/${request.id}/chargeable-leases`)
      .then((l) => {
        if (cancelled) return;
        setLeases(l);
        if (l.length === 1) setLeaseId(l[0].leaseId);
      })
      .catch(() => !cancelled && setLeases([]));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request.id, Boolean(c)]);

  async function run(fn) {
    setError(null);
    try {
      await fn();
      onChange?.();
      return true;
    } catch (err) {
      setError(err.message);
      return false;
    }
  }

  if (!c && !(leases || []).length) return null;
  return (
    <section>
      <p className="mb-1 text-xs font-semibold text-stone-600">Charge the current tenants</p>
      {c ? (
        <div className="space-y-1 text-xs text-stone-700">
          <p>
            {money(c.amount)} charged {c.chargedOn ? formatDay(c.chargedOn) : ""} to{" "}
            <Link to={`/leases/${c.leaseId}`} className="text-emerald-700 hover:underline">
              {c.tenants.join(", ") || "the lease's tenants"}
            </Link>
            : {money(c.paid)} paid, <span className={c.unpaid > 0 ? "font-medium text-red-700" : ""}>{money(c.unpaid)} unpaid</span>.
          </p>
          {c.payments.map((p) => (
            <p key={p.id} className="text-stone-500">
              Paid {money(p.amount)} on {formatDay(p.date)}
              {p.method ? ` (${p.method})` : ""}
            </p>
          ))}
          {c.unpaid > 0 && <p className="text-stone-500">Whatever is unpaid when the tenancy ends goes on its Settlement card, where the deposit can cover it.</p>}
          {paying ? (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                run(() => api.post(`/api/maintenance-requests/${request.id}/tenant-charge/payments`, { ...payment, amount: Number(payment.amount) })).then((ok) => ok && setPaying(false));
              }}
              className="mt-1 grid gap-2 rounded border border-stone-200 p-2 sm:grid-cols-3"
            >
              <input type="number" step="0.01" min="0.01" required placeholder="Amount" value={payment.amount} onChange={(e) => setPayment({ ...payment, amount: e.target.value })} className={input} aria-label="Amount paid" />
              <input type="date" required value={payment.date} onChange={(e) => setPayment({ ...payment, date: e.target.value })} className={input} aria-label="Date paid" />
              <input placeholder="How (check, cash...)" value={payment.method} onChange={(e) => setPayment({ ...payment, method: e.target.value })} className={input} aria-label="How it was paid" />
              <div className="flex gap-3 sm:col-span-3">
                <button type="submit" className="rounded bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800">
                  Record payment
                </button>
                <button type="button" onClick={() => setPaying(false)} className="text-xs text-stone-500 hover:underline">
                  Cancel
                </button>
              </div>
            </form>
          ) : (
            <div className="flex gap-3">
              {c.unpaid > 0 && (
                <button type="button" onClick={() => setPaying(true)} className="text-emerald-700 hover:underline">
                  Record a payment
                </button>
              )}
              {c.payments.length === 0 && (
                <button type="button" onClick={() => run(() => api.del(`/api/maintenance-requests/${request.id}/tenant-charge`))} className="text-stone-500 hover:underline">
                  Remove the charge
                </button>
              )}
            </div>
          )}
        </div>
      ) : open ? (
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run(() => api.put(`/api/maintenance-requests/${request.id}/tenant-charge`, { leaseId, amount: Number(amount || cost) })).then((ok) => ok && setOpen(false));
          }}
          className="mt-1 grid gap-2 rounded border border-stone-200 p-2 sm:grid-cols-3"
        >
          {leases.length > 1 && (
            <select required value={leaseId} onChange={(e) => setLeaseId(e.target.value)} className={`${input} sm:col-span-2`} aria-label="Which lease's tenants">
              <option value="">Which lease's tenants?</option>
              {leases.map((l) => (
                <option key={l.leaseId} value={l.leaseId}>
                  {l.tenants.join(", ") || "Tenants"}, from {formatDay(l.startDate)}
                </option>
              ))}
            </select>
          )}
          <input type="number" step="0.01" min="0.01" required value={amount === "" && cost != null ? cost : amount} onChange={(e) => setAmount(e.target.value)} className={input} aria-label="Amount to charge" />
          <p className="text-xs text-stone-500 sm:col-span-3">Lower it if only part of the repair is the tenants'. It's never rent: Rent Tracker doesn't bill it.</p>
          <div className="flex gap-3 sm:col-span-3">
            <button type="submit" className="rounded bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800">
              Charge the tenants
            </button>
            <button type="button" onClick={() => setOpen(false)} className="text-xs text-stone-500 hover:underline">
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button type="button" onClick={() => setOpen(true)} className="text-emerald-700 hover:underline">
          Charge the current tenants
        </button>
      )}
      {error && <p className="text-xs text-red-700">{error}</p>}
    </section>
  );
}

// "Schedule a visit" (Notifications part 5, 2026-12-12): opens the Visits card
// on the property's current signed lease with this repair filled in.
function ScheduleVisit({ api, request }) {
  const [lease, setLease] = useState(undefined);
  useEffect(() => {
    let cancelled = false;
    const today = new Date().toISOString().slice(0, 10);
    api
      .get(`/api/leases?propertyId=${request.propertyId}`)
      .then((ls) => {
        if (cancelled) return;
        const current = ls.find((l) => l.stage === "SIGNED" && ["ACTIVE", "MONTH_TO_MONTH"].includes(l.status) && String(l.startDate).slice(0, 10) <= today && (l.status === "MONTH_TO_MONTH" || !l.endDate || String(l.endDate).slice(0, 10) >= today));
        setLease(current || null);
      })
      .catch(() => !cancelled && setLease(null));
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [request.id]);
  if (!lease) return null;
  const q = new URLSearchParams({ schedule: "REPAIR", requestId: request.id, details: request.title || "" });
  return (
    <section>
      <Link to={`/leases/${lease.id}?${q}#visits`} className="text-sm font-medium text-emerald-700 hover:underline">
        Schedule a visit to the home for this repair
      </Link>
    </section>
  );
}
