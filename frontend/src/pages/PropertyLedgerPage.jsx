import PaymentMethodField from "../components/PaymentMethodField";
import { paymentMethodLabel } from "../lib/paymentMethods";
import { Fragment, useEffect, useState } from "react";
import { Link, useParams, useSearchParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { PageHeader } from "../components/PageSections";
import ReceiptsPanel from "../components/ReceiptsPanel";
import PaymentReceipts from "../components/PaymentReceipts";
import VoidForm from "../components/VoidForm";
import RentTrackerSection from "../components/RentTrackerSection";
import { categoryLabel, INCOME_CATEGORIES, EXPENSE_CATEGORIES } from "../lib/financeLabels";
import BackLink from "../components/BackLink";
import { formatLocalDay, formatDay } from "../lib/dates";

function money(amount) {
  return `$${Number(amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

const EMPTY_INCOME_FORM = { category: "RENT", amount: "", date: "", paidBy: "", method: "", notes: "", leaseId: "" };
const EMPTY_EXPENSE_FORM = { category: "MORTGAGE", amount: "", date: "", payee: "", method: "", paid: true, notes: "", maintenanceRequestId: "" };

export default function PropertyLedgerPage() {
  const { id } = useParams();
  const api = useApi();

  const [property, setProperty] = useState(null);
  const [incomes, setIncomes] = useState([]);
  const [expenses, setExpenses] = useState([]);
  const [leases, setLeases] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [tab, setTab] = useState("ledger");
  // ?receipt=<payment> (a "give a receipt" reminder) opens that payment's receipts.
  const [searchParams] = useSearchParams();
  const receiptFor = searchParams.get("receipt");
  const [highlightIncomeId, setHighlightIncomeId] = useState(receiptFor);
  const [receiptsDue, setReceiptsDue] = useState(new Set());

  const [kindFilter, setKindFilter] = useState("all");
  // Deleted expense rows are hidden by default — this is the "dig and view" toggle,
  // mirroring PropertiesPage's showArchived pattern. Kept as a separate fetch/list rather
  // than folded into `entries` above, since the running balance must stay computed from only
  // the real (non-deleted) ledger — a deleted row shouldn't count toward it.
  const [showDeleted, setShowDeleted] = useState(false);
  const [deletedEntries, setDeletedEntries] = useState([]);
  const [loadingDeleted, setLoadingDeleted] = useState(false);
  const [formKind, setFormKind] = useState(null); // "income" | "expense" | null
  const [form, setForm] = useState(EMPTY_INCOME_FORM);
  const [editingEntry, setEditingEntry] = useState(null); // { kind, id }
  const [voidingId, setVoidingId] = useState(null);
  const [expandedKey, setExpandedKey] = useState(receiptFor ? `income-${receiptFor}` : null); // `${kind}-${id}`
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState(null);
  const [repairs, setRepairs] = useState([]); // maintenance requests an expense can be for (2026-12-04)
  const repairLabel = (rid) => {
    const r = repairs.find((x) => x.id === rid);
    return r ? `${r.title}${r.deleted ? " (deleted)" : ""}` : "a maintenance request";
  };

  // Payments whose receipt the law requires and none is given yet.
  async function loadReceiptsDue() {
    const { todo } = await api.get(`/api/notifications/needs-attention?propertyId=${id}`).catch(() => ({ todo: [] }));
    setReceiptsDue(new Set(todo.filter((t) => t.kind === "RECEIPT_DUE").map((t) => t.key)));
  }

  async function load() {
    loadReceiptsDue();
    setLoading(true);
    try {
      const [propertyData, incomeData, expenseData, leaseData, repairData, voidedData] = await Promise.all([
        api.get(`/api/properties/${id}`),
        api.get(`/api/income?propertyId=${id}`),
        api.get(`/api/expenses?propertyId=${id}`),
        api.get(`/api/leases?propertyId=${id}`),
        api.get(`/api/maintenance-requests?propertyId=${id}&deleted=all`).catch(() => []),
        api.get(`/api/income?propertyId=${id}&voided=true`),
      ]);
      setRepairs(repairData);
      setProperty(propertyData);
      setIncomes([...incomeData, ...voidedData]);
      setExpenses(expenseData);
      setLeases(leaseData);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [id]);

  async function loadDeleted() {
    setLoadingDeleted(true);
    try {
      setDeletedEntries(
        (await api.get(`/api/expenses?propertyId=${id}&deleted=true`))
          .map((e) => ({ ...e, kind: "expense" }))
          .sort((x, y) => new Date(y.deletedAt) - new Date(x.deletedAt)),
      );
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoadingDeleted(false);
    }
  }

  function toggleShowDeleted() {
    const next = !showDeleted;
    setShowDeleted(next);
    if (next) loadDeleted();
  }

  async function handleRestore(entry) {
    try {
      await api.post(`/api/expenses/${entry.id}/restore`);
      await loadDeleted();
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  // Jumping here from the Rent Tracker tab: switch to the Ledger, scroll the
  // specific payment into view, and briefly highlight it so it's obvious
  // which row answers "where's this money in my books."
  function jumpToIncome(incomeId) {
    setTab("ledger");
    setHighlightIncomeId(incomeId);
  }

  useEffect(() => {
    if (tab !== "ledger" || !highlightIncomeId) return;
    const el = document.getElementById(`income-row-${highlightIncomeId}`);
    if (!el) return;
    el.scrollIntoView({ behavior: "smooth", block: "center" });
    const timeout = setTimeout(() => setHighlightIncomeId(null), 2500);
    return () => clearTimeout(timeout);
  }, [tab, highlightIncomeId, loading]);

  const entries = [
    ...incomes.map((i) => ({ ...i, kind: "income" })),
    ...expenses.map((e) => ({ ...e, kind: "expense" })),
  ].sort((a, b) => new Date(a.date) - new Date(b.date));

  // Balance always reflects the whole ledger, even when the table below is
  // filtered down to just income or just expenses.
  let runningBalance = 0;
  for (const entry of entries) {
    if (!entry.voidedAt) runningBalance += entry.kind === "income" ? Number(entry.amount) : -Number(entry.amount);
    entry.balance = runningBalance;
  }
  entries.reverse();

  const totalIncome = entries.filter((e) => e.kind === "income" && !e.voidedAt).reduce((sum, e) => sum + Number(e.amount), 0);
  const totalExpenses = entries.filter((e) => e.kind === "expense").reduce((sum, e) => sum + Number(e.amount), 0);

  const visibleEntries = entries.filter((e) => kindFilter === "all" || e.kind === kindFilter);

  function openAddForm(kind) {
    setFormKind(kind);
    setForm(kind === "income" ? EMPTY_INCOME_FORM : EMPTY_EXPENSE_FORM);
    setEditingEntry(null);
    setFormError(null);
  }

  function openEditForm(entry) {
    setFormKind(entry.kind);
    setEditingEntry({ kind: entry.kind, id: entry.id });
    setFormError(null);
    if (entry.kind === "income") {
      setForm({
        category: entry.category,
        amount: entry.amount,
        date: entry.date.slice(0, 10),
        paidBy: entry.paidBy || "",
        method: entry.method || "",
        notes: entry.notes || "",
        leaseId: entry.leaseId || "",
      });
    } else {
      setForm({
        category: entry.category,
        amount: entry.amount,
        date: entry.date.slice(0, 10),
        payee: entry.payee || "",
        method: entry.method || "",
        paid: entry.paid,
        notes: entry.notes || "",
        maintenanceRequestId: entry.maintenanceRequestId || "",
      });
    }
  }

  function closeForm() {
    setFormKind(null);
    setEditingEntry(null);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSubmitting(true);
    setFormError(null);
    try {
      const body = { ...form, amount: Number(form.amount) };
      if (formKind === "expense" && !body.method) delete body.method;
      if (!body.notes) delete body.notes;
      if (formKind === "income" && !body.leaseId) delete body.leaseId;
      if (formKind === "expense" && !body.payee) delete body.payee;
      if (formKind === "expense" && !body.maintenanceRequestId) body.maintenanceRequestId = editingEntry ? null : undefined;

      const base = formKind === "income" ? "/api/income" : "/api/expenses";
      if (editingEntry) {
        await api.put(`${base}/${editingEntry.id}`, body);
      } else {
        await api.post(base, { ...body, propertyId: id });
      }
      closeForm();
      load();
    } catch (err) {
      setFormError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  // Expenses only: a payment is voided, never deleted (Taylor, 2026-12-15).
  async function handleDelete(entry) {
    if (!confirm(`Delete this expense record? It'll be hidden but recoverable under "Deleted expenses".`)) return;
    try {
      await api.del(`/api/expenses/${entry.id}`);
      load();
    } catch (err) {
      setError(err.message);
    }
  }

  if (loading) return <p className="text-sm text-stone-500">Loading...</p>;
  if (!property) return <p className="text-sm text-red-700">{error || "Property not found."}</p>;

  return (
    <div className="space-y-6">
      <BackLink fallback="/finances" />

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      <PageHeader title={property.name || property.address1} subtitle={`${property.address1}, ${property.city}, ${property.state} ${property.zip}`}>
        <Link to={`/properties/${property.id}`} className="text-sm text-emerald-700 hover:underline">
          View this property's full page →
        </Link>
      </PageHeader>

      <div className="flex items-center justify-between border-b border-stone-200">
        <div className="flex gap-1">
          {[
            { key: "ledger", label: "Ledger" },
            { key: "rent-tracker", label: "Rent Tracker" },
          ].map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`-mb-px border-b-2 px-4 py-2 text-sm font-medium ${
                tab === t.key
                  ? "border-emerald-700 text-emerald-700"
                  : "border-transparent text-stone-500 hover:text-stone-700"
              }`}
            >
              {t.label}
            </button>
          ))}
        </div>
        {tab === "ledger" && (
          <button
            type="button"
            onClick={toggleShowDeleted}
            className="mb-2 whitespace-nowrap text-sm font-medium text-stone-500 hover:text-stone-700 hover:underline"
          >
            {showDeleted ? "← Back to ledger" : "Deleted expenses"}
          </button>
        )}
      </div>

      {tab === "ledger" && showDeleted ? (
        <div className="space-y-3">
          <p className="text-sm text-stone-500">
            Deleted expenses, hidden from the ledger and its totals. You can restore them.
          </p>
          {loadingDeleted ? (
            <p className="text-sm text-stone-500">Loading...</p>
          ) : deletedEntries.length === 0 ? (
            <p className="rounded-xl border border-dashed border-stone-300 bg-white p-6 text-sm text-stone-500">
              No deleted expenses.
            </p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white shadow-sm">
              <table className="min-w-full divide-y divide-stone-200 text-sm">
                <thead className="bg-stone-50">
                  <tr>
                    <th className="px-4 py-2 text-left font-medium text-stone-500">Date</th>
                    <th className="px-4 py-2 text-left font-medium text-stone-500">Type</th>
                    <th className="px-4 py-2 text-left font-medium text-stone-500">Category</th>
                    <th className="px-4 py-2 text-right font-medium text-stone-500">Amount</th>
                    <th className="px-4 py-2 text-left font-medium text-stone-500">Deleted</th>
                    <th className="px-4 py-2"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-stone-100">
                  {deletedEntries.map((entry) => (
                    <tr key={`${entry.kind}-${entry.id}`}>
                      <td className="px-4 py-2">{formatDay(entry.date)}</td>
                      <td className="px-4 py-2 capitalize">{entry.kind}</td>
                      <td className="px-4 py-2">{categoryLabel(entry.category)}</td>
                      <td className="px-4 py-2 text-right">{money(entry.amount)}</td>
                      <td className="px-4 py-2 text-stone-500">
                        {entry.deletedAt ? new Date(entry.deletedAt).toLocaleDateString() : ""}
                      </td>
                      <td className="px-4 py-2 text-right">
                        <button onClick={() => handleRestore(entry)} className="text-emerald-700 hover:underline">
                          Restore
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      ) : tab === "ledger" ? (
        <>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
            <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-medium text-stone-500">Total income</p>
              <p className="mt-1 text-xl font-semibold text-emerald-700">{money(totalIncome)}</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-medium text-stone-500">Total expenses</p>
              <p className="mt-1 text-xl font-semibold text-red-700">{money(totalExpenses)}</p>
            </div>
            <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
              <p className="text-xs font-medium text-stone-500">Net</p>
              <p className="mt-1 text-xl font-semibold text-stone-900">{money(totalIncome - totalExpenses)}</p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex gap-1">
              {[
                { key: "all", label: "All" },
                { key: "income", label: "Income" },
                { key: "expense", label: "Expenses" },
              ].map((f) => (
                <button
                  key={f.key}
                  onClick={() => setKindFilter(f.key)}
                  className={`rounded-full px-3 py-1 text-xs font-medium ${
                    kindFilter === f.key
                      ? "bg-emerald-700 text-white"
                      : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                  }`}
                >
                  {f.label}
                </button>
              ))}
            </div>
            <div className="flex gap-2">
              <button
                onClick={() => openAddForm("income")}
                className="rounded-lg bg-emerald-700 px-3 py-1.5 text-sm font-medium text-white hover:bg-emerald-800"
              >
                Add income
              </button>
              <button
                onClick={() => openAddForm("expense")}
                className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50"
              >
                Add expense
              </button>
            </div>
          </div>

          {formKind && (
            <form
              onSubmit={handleSave}
              className="space-y-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm"
            >
              <h3 className="text-sm font-medium text-stone-900">
                {editingEntry ? "Edit" : "Add"} {formKind === "income" ? "income" : "expense"}
              </h3>
              {formError && <p className="text-sm text-red-700">{formError}</p>}
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
                <label className="block text-sm">
                  <span className="mb-1 block font-medium text-stone-700">Category *</span>
                  <select
                    required
                    value={form.category}
                    onChange={(e) => setForm({ ...form, category: e.target.value })}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  >
                    {(formKind === "income" ? INCOME_CATEGORIES : EXPENSE_CATEGORIES).map((c) => (
                      <option key={c} value={c}>
                        {categoryLabel(c)}
                      </option>
                    ))}
                  </select>
                </label>
                <label className="block text-sm">
                  <span className="mb-1 block font-medium text-stone-700">Amount *</span>
                  <input
                    required
                    type="number"
                    min="0"
                    step="0.01"
                    value={form.amount}
                    onChange={(e) => setForm({ ...form, amount: e.target.value })}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </label>
                <label className="block text-sm">
                  <span className="mb-1 block font-medium text-stone-700">Date *</span>
                  <input
                    required
                    type="date"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </label>

                {formKind === "income" ? (
                  <label className="block text-sm">
                    <span className="mb-1 block font-medium text-stone-700">Lease</span>
                    <select
                      value={form.leaseId}
                      onChange={(e) => setForm({ ...form, leaseId: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                    >
                      <option value="">None</option>
                      {leases.map((lease) => (
                        <option key={lease.id} value={lease.id}>
                          {money(lease.monthlyRent)}/mo — {formatDay(lease.startDate)}
                        </option>
                      ))}
                    </select>
                  </label>
                ) : (
                  <label className="block text-sm">
                    <span className="mb-1 block font-medium text-stone-700">Payee</span>
                    <input
                      value={form.payee}
                      onChange={(e) => setForm({ ...form, payee: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  </label>
                )}

                {formKind === "income" ? (
                  <PaymentMethodField required={!editingEntry || Boolean(incomes.find((i) => i.id === editingEntry.id)?.paidBy)} value={form} onChange={(v) => setForm({ ...form, ...v })} className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none" />
                ) : (
                  <label className="block text-sm">
                    <span className="mb-1 block font-medium text-stone-700">Method</span>
                    <input value={form.method} onChange={(e) => setForm({ ...form, method: e.target.value })} className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none" />
                  </label>
                )}

                {formKind === "expense" && repairs.some((r) => !r.deleted || r.id === form.maintenanceRequestId) && (
                  <label className="block text-sm">
                    <span className="mb-1 block font-medium text-stone-700">For maintenance request</span>
                    <select
                      value={form.maintenanceRequestId}
                      onChange={(e) => setForm({ ...form, maintenanceRequestId: e.target.value })}
                      className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                    >
                      <option value="">None</option>
                      {repairs.filter((r) => !r.deleted || r.id === form.maintenanceRequestId).map((r) => (
                        <option key={r.id} value={r.id}>
                          {r.title} ({formatDay(r.reportedDate)}){r.deleted ? " (deleted)" : ""}
                        </option>
                      ))}
                    </select>
                  </label>
                )}

                {formKind === "expense" && (
                  <label className="flex items-center gap-2 self-end pb-2 text-sm">
                    <input
                      type="checkbox"
                      checked={form.paid}
                      onChange={(e) => setForm({ ...form, paid: e.target.checked })}
                      className="h-4 w-4 rounded border-stone-300"
                    />
                    <span className="font-medium text-stone-700">Paid</span>
                  </label>
                )}

                <label className="block text-sm sm:col-span-2 lg:col-span-3">
                  <span className="mb-1 block font-medium text-stone-700">Notes</span>
                  <input
                    value={form.notes}
                    onChange={(e) => setForm({ ...form, notes: e.target.value })}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </label>
              </div>
              <div className="flex gap-2">
                <button
                  type="submit"
                  disabled={submitting}
                  className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
                >
                  {submitting ? "Saving..." : editingEntry ? "Save changes" : "Add"}
                </button>
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
                >
                  Cancel
                </button>
              </div>
            </form>
          )}

          {visibleEntries.length === 0 ? (
            <p className="rounded-xl border border-dashed border-stone-300 bg-white p-6 text-sm text-stone-500">
              {kindFilter === "all"
                ? "No income or expenses logged for this property yet."
                : kindFilter === "income"
                  ? "No income logged for this property yet."
                  : "No expenses logged for this property yet."}
            </p>
          ) : (
            <div className="overflow-x-auto rounded-xl border border-stone-200 bg-white shadow-sm">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-stone-200 text-left text-xs font-medium text-stone-500">
                    <th className="hidden px-2 py-2 sm:px-4 sm:table-cell">Date</th>
                    <th className="px-2 py-2 sm:px-4">Category</th>
                    <th className="hidden px-2 py-2 sm:px-4 sm:table-cell">Details</th>
                    <th className="px-2 py-2 sm:px-4 text-right">Amount</th>
                    <th className="hidden px-2 py-2 sm:px-4 text-right sm:table-cell">Balance</th>
                    <th className="px-2 py-2 sm:px-4 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {visibleEntries.map((entry) => {
                    const key = `${entry.kind}-${entry.id}`;
                    return (
                      <Fragment key={key}>
                        <tr
                          id={entry.kind === "income" ? `income-row-${entry.id}` : undefined}
                          className={`border-b border-stone-100 last:border-0 ${
                            entry.kind === "income" && entry.id === highlightIncomeId ? "bg-emerald-50" : ""
                          }`}
                        >
                          <td className="hidden whitespace-nowrap px-2 py-2 sm:px-4 text-stone-500 sm:table-cell">
                            {formatDay(entry.date)}
                          </td>
                          <td className="px-2 py-2 sm:px-4 text-stone-700">
                            <span className={`whitespace-nowrap ${entry.voidedAt ? "line-through" : ""}`}>{categoryLabel(entry.category)}</span>
                            {receiptsDue.has(`receipt:income:${entry.id}`) && (
                              <span className="ml-2 whitespace-nowrap rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">Receipt due</span>
                            )}
                            {entry.voidedAt && (
                              <>
                                <span className="ml-2 rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">Void</span>
                                <span className="block text-xs text-stone-500">
                                  Voided {formatLocalDay(entry.voidedAt)}: {entry.voidReason}
                                </span>
                              </>
                            )}
                            {/* On a phone the date and details sit under the category. */}
                            <span className="block text-xs text-stone-500 sm:hidden">
                              {formatDay(entry.date)}
                              {entry.kind === "expense" && !entry.paid ? " · Unpaid" : ""}
                              {[entry.payee, entry.kind === "income" ? paymentMethodLabel(entry) : entry.method, entry.notes, entry.maintenanceRequestId ? `For: ${repairLabel(entry.maintenanceRequestId)}` : null].filter(Boolean).map((x) => ` · ${x}`).join("")}
                            </span>
                          </td>
                          <td className="hidden px-2 py-2 sm:px-4 text-stone-500 sm:table-cell">
                            {entry.kind === "expense" && !entry.paid && (
                              <span className="mr-1 rounded-full bg-amber-100 px-2 py-0.5 text-xs font-medium text-amber-800">
                                Unpaid
                              </span>
                            )}
                            {entry.kind === "income" && entry.allocations?.length > 1 && (
                              <span className="mr-1 text-stone-600">
                                {entry.allocations
                                  .map((a) => `${categoryLabel(a.category)} ${money(a.amount)}`)
                                  .join(" + ")}
                              </span>
                            )}
                            {[entry.payee, entry.kind === "income" ? paymentMethodLabel(entry) : entry.method, entry.notes, entry.maintenanceRequestId ? `For: ${repairLabel(entry.maintenanceRequestId)}` : null].filter(Boolean).join(" · ")}
                          </td>
                          <td
                            className={`whitespace-nowrap px-2 py-2 sm:px-4 text-right font-medium ${entry.voidedAt ? "text-stone-400 line-through" : entry.kind === "income" ? "text-emerald-700" : "text-red-700"}`}
                          >
                            {entry.kind === "income" ? "+" : "-"}
                            {money(entry.amount)}
                          </td>
                          <td className="hidden whitespace-nowrap px-2 py-2 sm:px-4 text-right text-stone-500 sm:table-cell">
                            {money(entry.balance)}
                          </td>
                          <td className="whitespace-nowrap px-2 py-2 sm:px-4 text-right text-xs">
                            <div className="flex flex-col items-end gap-1 sm:flex-row sm:justify-end sm:gap-3">
                              <button
                                onClick={() => setExpandedKey(expandedKey === key ? null : key)}
                                className="text-stone-500 hover:underline"
                              >
                                {entry.kind === "income" ? "Receipt" : "Receipts"}
                              </button>
                              {!entry.voidedAt && (
                                <>
                                  <button onClick={() => openEditForm(entry)} className="text-emerald-700 hover:underline">
                                    Edit
                                  </button>
                                  {entry.kind === "income" ? (
                                    <button onClick={() => setVoidingId(voidingId === entry.id ? null : entry.id)} className="text-red-600 hover:underline">
                                      Void
                                    </button>
                                  ) : (
                                    <button onClick={() => handleDelete(entry)} className="text-red-600 hover:underline">
                                      Delete
                                    </button>
                                  )}
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                        {voidingId === entry.id && !entry.voidedAt && (
                          <tr className="border-b border-stone-100 bg-stone-50 last:border-0">
                            <td colSpan={6} className="px-4 py-3">
                              <VoidForm
                                help="The payment stays here marked void and no longer counts. If a receipt was given, it's voided too and the tenants are e-mailed this reason."
                                button="Void the payment"
                                onVoid={async (reason) => {
                                  await api.post(`/api/income/${entry.id}/void`, { reason });
                                  setVoidingId(null);
                                  load();
                                }}
                                onCancel={() => setVoidingId(null)}
                              />
                            </td>
                          </tr>
                        )}
                        {expandedKey === key && (
                          <tr className="border-b border-stone-100 bg-stone-50 last:border-0">
                            <td colSpan={6} className="px-4 py-3">
                              {entry.kind === "income" && entry.leaseId && Number(entry.amount) > 0 && (
                                <PaymentReceipts api={api} readOnly={Boolean(entry.voidedAt)} onMade={loadReceiptsDue} payment={{ incomeId: entry.id }} current={{ amount: entry.amount, paidOn: entry.date.slice(0, 10), paidBy: entry.paidBy }} />
                              )}
                              {entry.kind === "income" && !entry.leaseId && <p className="text-sm text-stone-500">To make a receipt, the payment needs a lease.</p>}
                              <ReceiptsPanel
                                api={api}
                                basePath={
                                  entry.kind === "income" ? `/api/income/${entry.id}` : `/api/expenses/${entry.id}`
                                }
                                noun={entry.kind === "income" ? "file" : "receipt"}
                              />
                            </td>
                          </tr>
                        )}
                      </Fragment>
                    );
                  })}
                </tbody>
              </table>
            </div>
          )}
        </>
      ) : (
        <RentTrackerSection leases={leases} onJumpToPayment={jumpToIncome} onChange={load} />
      )}
    </div>
  );
}
