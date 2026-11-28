import { useEffect, useRef, useState } from "react";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import BackLink from "../components/BackLink";
import LeaseFieldSections from "../components/LeaseFieldSections";
import FeesSection from "../components/FeesSection";
import LeaseBuilderSection from "../components/LeaseBuilderSection";
import { useFactCatalog, YesNo } from "../components/FactQuestions";
import { FactFieldsEdit, FactFieldsView, factPatch } from "../components/FactFields";
import { DepositsDue, FirstMonthSection, NoticesSection, RentPaymentSection } from "../components/LeaseTermsSections";
import { formatDay } from "../lib/dates";

const LEASE_STATUSES = ["ACTIVE", "EXPIRED", "MONTH_TO_MONTH", "TERMINATED"];
const LEASE_TENANT_ROLES = ["PRIMARY", "CO_TENANT", "GUARANTOR"];

const TEXT_FIELDS = ["renewalRentIncreaseCap", "notes"];
const NUMBER_FIELDS = [
  "monthlyRent",
  "rentDueDay",
  "securityDepositAmount",
  "lateFeeAmount",
  "lateFeeGraceDays",
  "petRentAmount",
  "tenantInsuranceMinimumCoverage",
];
const DATE_FIELDS = ["startDate", "endDate"];
// Fields a lease can't be saved without: a cleared one is left as it was.
// Any other cleared field is saved as empty (null), not kept.
const REQUIRED_FIELDS = ["startDate", "monthlyRent"];

const LEASE_TYPE_LABELS = { FIXED: "Fixed term", MONTH_TO_MONTH: "Month-to-month" };

function toForm(lease) {
  const form = {
    status: lease.status,
    petPolicy: !!lease.petPolicy,
    securityDepositTaken: lease.securityDepositTaken ?? null,
    lateFeeCharged: lease.lateFeeCharged ?? null,
    leaseType: lease.leaseType ?? "",
    facts: lease.facts || {},
  };
  for (const f of TEXT_FIELDS) form[f] = lease[f] || "";
  for (const f of NUMBER_FIELDS) form[f] = lease[f] ?? "";
  for (const f of DATE_FIELDS) form[f] = lease[f] ? lease[f].slice(0, 10) : "";
  return form;
}

function money(amount) {
  if (amount === null || amount === undefined) return null;
  return `$${Number(amount).toLocaleString()}`;
}

export default function LeaseDetailPage() {
  const { id } = useParams();
  const api = useApi();
  const fileInputRef = useRef(null);

  const [lease, setLease] = useState(null);
  const [propertyTenants, setPropertyTenants] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);
  const catalog = useFactCatalog();
  const [submitting, setSubmitting] = useState(false);

  const [attachTenantId, setAttachTenantId] = useState("");
  const [attachRole, setAttachRole] = useState("PRIMARY");
  const [uploading, setUploading] = useState(false);
  const [documentBusy, setDocumentBusy] = useState(false);

  const [deposits, setDeposits] = useState([]);
  const [occupants, setOccupants] = useState([]);
  const [pets, setPets] = useState([]);
  const [vehicles, setVehicles] = useState([]);

  async function load() {
    setLoading(true);
    try {
      const data = await api.get(`/api/leases/${id}`);
      setLease(data);
      setForm(toForm(data));
      const [tenants, depositData, occupantData, petData, vehicleData] = await Promise.all([
        api.get(`/api/tenants?propertyId=${data.propertyId}`),
        api.get(`/api/deposits?leaseId=${id}`),
        api.get(`/api/occupants?leaseId=${id}`),
        api.get(`/api/pets?leaseId=${id}`),
        api.get(`/api/vehicles?leaseId=${id}`),
      ]);
      setPropertyTenants(tenants);
      setDeposits(depositData);
      setOccupants(occupantData);
      setPets(petData);
      setVehicles(vehicleData);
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

  async function handleSave(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    if (form.securityDepositTaken === true && !(Number(form.securityDepositAmount) > 0)) {
      setError("Enter the security deposit amount (more than $0), or answer No.");
      setSubmitting(false);
      return;
    }

    if (form.lateFeeCharged === true && !(Number(form.lateFeeAmount) > 0)) {
      setError("Enter the late fee amount (more than $0), or answer No.");
      setSubmitting(false);
      return;
    }

    // Checked before anything saves, so the lease isn't half saved (the server checks too).
    const spaces = lease.property?.facts?.parkingSpaces;
    const assigned = form.facts?.parkingAssigned;
    if (spaces != null && assigned !== "" && assigned != null && Number(assigned) > Number(spaces)) {
      setError(`The property has ${spaces} parking space${Number(spaces) === 1 ? "" : "s"}, so this lease can't assign more.`);
      setSubmitting(false);
      return;
    }

    const body = { ...form, leaseType: form.leaseType || null };
    delete body.facts;
    for (const key of [...TEXT_FIELDS, ...NUMBER_FIELDS, ...DATE_FIELDS]) {
      if (body[key] === "") {
        if (REQUIRED_FIELDS.includes(key)) delete body[key];
        else body[key] = null;
      }
    }
    for (const key of NUMBER_FIELDS) {
      if (body[key] !== undefined && body[key] !== null) body[key] = Number(body[key]);
    }
    if (body.securityDepositTaken === false) body.securityDepositAmount = null;
    if (body.lateFeeCharged === false) {
      body.lateFeeAmount = null;
      body.lateFeeGraceDays = null;
    }

    try {
      let updated = await api.put(`/api/leases/${id}`, body);
      const patch = factPatch(catalog, "lease", lease.facts, form.facts, ["lease.details"]);
      if (Object.keys(patch).length) updated = await api.put(`/api/leases/${id}/facts`, { facts: patch });
      setLease(updated);
      setForm(toForm(updated));
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!confirm('Delete this lease? It\'ll be hidden but recoverable via "View deleted" on the Leases page.')) return;
    try {
      await api.del(`/api/leases/${id}`);
      // Soft delete — stay on this page (it still resolves fine) and show the "Deleted"
      // banner + Restore button, rather than navigating away as if the record were gone.
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRestore() {
    try {
      await api.post(`/api/leases/${id}/restore`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  // Defaults the Role picker to Primary for the first tenant on a lease
  // (there's no primary yet) and Co-Tenant after that — re-derived any time
  // the attached-tenant count changes (initial load, after an attach, after
  // a detach), so it's always the right guess for whoever's added next.
  // Still just a default: the landlord can override it before submitting.
  useEffect(() => {
    if (!lease) return;
    setAttachRole(lease.leaseTenants.length === 0 ? "PRIMARY" : "CO_TENANT");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [lease?.leaseTenants?.length]);

  async function handleAttachTenant(e) {
    e.preventDefault();
    if (!attachTenantId) return;
    setError(null);
    try {
      await api.post(`/api/leases/${id}/tenants`, { tenantId: attachTenantId, role: attachRole });
      setAttachTenantId("");
      // Occupants/Pets/Vehicles are keyed off which tenants are on this
      // lease, so a full reload is needed here too (not just setLease) —
      // otherwise the newly-attached tenant's records only show up after a
      // manual refresh.
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleDetachTenant(tenantId) {
    setError(null);
    try {
      await api.del(`/api/leases/${id}/tenants/${tenantId}`);
      await load();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleFileSelected(e) {
    const file = e.target.files[0];
    e.target.value = "";
    if (!file) return;

    if (file.type !== "application/pdf") {
      setError("Only PDF files are supported for lease documents.");
      return;
    }

    setUploading(true);
    setError(null);
    try {
      const { uploadUrl, key } = await api.post(`/api/leases/${id}/document-upload-url`, {
        fileName: file.name,
        contentType: file.type,
      });

      const putRes = await fetch(uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!putRes.ok) throw new Error("Upload to storage failed");

      const updated = await api.post(`/api/leases/${id}/document-confirm`, { key });
      setLease(updated);
    } catch (err) {
      setError(err.message);
    } finally {
      setUploading(false);
    }
  }

  async function handleViewDocument() {
    setDocumentBusy(true);
    setError(null);
    try {
      const { downloadUrl } = await api.get(`/api/leases/${id}/document-url`);
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message);
    } finally {
      setDocumentBusy(false);
    }
  }

  async function handleDeleteDocument() {
    if (!confirm("Remove the uploaded lease document?")) return;
    setDocumentBusy(true);
    setError(null);
    try {
      await api.del(`/api/leases/${id}/document`);
      await load();
    } catch (err) {
      setError(err.message);
    } finally {
      setDocumentBusy(false);
    }
  }

  if (loading) return <p className="text-sm text-stone-500">Loading...</p>;
  if (!lease) return <p className="text-sm text-red-700">{error || "Lease not found."}</p>;

  const attachableTenants = propertyTenants.filter(
    (t) => t.applicationStatus === "APPROVED" && !lease.leaseTenants.some((lt) => lt.tenantId === t.id),
  );
  const hasUnapprovedTenants = propertyTenants.some(
    (t) => t.applicationStatus !== "APPROVED" && !lease.leaseTenants.some((lt) => lt.tenantId === t.id),
  );


  return (
    <div className="space-y-6">
      <BackLink fallback={`/properties/${lease.propertyId}`} />

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        {lease.deleted && (
          <div className="mb-4 flex items-center justify-between gap-2 rounded-lg border border-amber-200 bg-amber-50 px-4 py-3 text-sm text-amber-800">
            <p>
              Deleted {lease.deletedAt ? new Date(lease.deletedAt).toLocaleDateString() : ""} — hidden from normal
              browsing, still fully recoverable.
            </p>
            <button
              onClick={handleRestore}
              className="shrink-0 rounded-lg border border-amber-300 bg-white px-3 py-1.5 text-sm font-medium text-amber-800 hover:bg-amber-100"
            >
              Restore
            </button>
          </div>
        )}
        <div className="flex items-start justify-between gap-2">
          <div>
            <h1 className="text-2xl text-stone-900">{money(lease.monthlyRent)}/mo</h1>
            <p className="text-sm text-stone-600">Due on the {ordinal(lease.rentDueDay || 1)} of each month</p>
            <p className="text-sm text-stone-500">
              {formatDay(lease.startDate)}
              {lease.endDate ? ` – ${formatDay(lease.endDate)}` : " – open"}
            </p>
          </div>
          {!editing && !lease.deleted && (
            <div className="flex shrink-0 gap-3 text-sm">
              <button onClick={() => setEditing(true)} className="text-emerald-700 hover:underline">
                Edit
              </button>
              <button onClick={handleDelete} className="text-red-600 hover:underline">
                Delete
              </button>
            </div>
          )}
        </div>

        {editing ? (
          <form onSubmit={handleSave} className="mt-4 space-y-4 border-t border-stone-200 pt-4">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Start date</span>
                <input
                  type="date"
                  value={form.startDate}
                  onChange={(e) => setForm({ ...form, startDate: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">End date</span>
                <input
                  type="date"
                  value={form.endDate}
                  onChange={(e) => setForm({ ...form, endDate: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Monthly rent</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.monthlyRent}
                  onChange={(e) => setForm({ ...form, monthlyRent: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Day of the month rent is due</span>
                <input
                  type="number"
                  min="1"
                  max="28"
                  step="1"
                  value={form.rentDueDay}
                  onChange={(e) => setForm({ ...form, rentDueDay: e.target.value })}
                  placeholder="1"
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
                <span className="mt-1 block text-xs text-stone-500">1 to 28. Blank means the 1st.</span>
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Status</span>
                <select
                  value={form.status}
                  onChange={(e) => setForm({ ...form, status: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                >
                  {LEASE_STATUSES.map((s) => (
                    <option key={s} value={s}>
                      {s}
                    </option>
                  ))}
                </select>
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Lease type</span>
                <select
                  value={form.leaseType}
                  onChange={(e) => setForm({ ...form, leaseType: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                >
                  <option value="">Select…</option>
                  <option value="FIXED">Fixed term</option>
                  <option value="MONTH_TO_MONTH">Month-to-month</option>
                </select>
              </label>
              <div className="text-sm sm:col-span-2">
                <span className="mb-1 block font-medium text-stone-700">Do you take a security deposit?</span>
                <div className="flex flex-wrap items-center gap-4">
                  <YesNo
                    value={form.securityDepositTaken}
                    onChange={(v) =>
                      setForm(v === true ? { ...form, securityDepositTaken: true } : { ...form, securityDepositTaken: v, securityDepositAmount: "" })
                    }
                  />
                  {form.securityDepositTaken === true && (
                    <input
                      type="number"
                      min="0.01"
                      step="0.01"
                      required
                      placeholder="Amount"
                      value={form.securityDepositAmount}
                      onChange={(e) => setForm({ ...form, securityDepositAmount: e.target.value })}
                      className="w-40 rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                    />
                  )}
                </div>
              </div>
              <div className="text-sm sm:col-span-2">
                <span className="mb-1 block font-medium text-stone-700">Do you charge a late fee?</span>
                <div className="flex flex-wrap items-center gap-4">
                  <YesNo
                    value={form.lateFeeCharged}
                    onChange={(v) =>
                      setForm(v === true ? { ...form, lateFeeCharged: true } : { ...form, lateFeeCharged: v, lateFeeAmount: "", lateFeeGraceDays: "" })
                    }
                  />
                </div>
                {form.lateFeeCharged === true && (
                  <div className="mt-2 grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <label className="block">
                      <span className="mb-1 block text-stone-600">Late fee amount</span>
                      <input
                        type="number"
                        min="0.01"
                        step="0.01"
                        required
                        value={form.lateFeeAmount}
                        onChange={(e) => setForm({ ...form, lateFeeAmount: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                      />
                    </label>
                    <label className="block">
                      <span className="mb-1 block text-stone-600">Grace days before it's charged</span>
                      <input
                        type="number"
                        min="0"
                        step="1"
                        value={form.lateFeeGraceDays}
                        onChange={(e) => setForm({ ...form, lateFeeGraceDays: e.target.value })}
                        className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                      />
                    </label>
                  </div>
                )}
              </div>
              <label className="flex items-center gap-2 self-end pb-2 text-sm">
                <input
                  type="checkbox"
                  checked={form.petPolicy}
                  onChange={(e) => setForm({ ...form, petPolicy: e.target.checked })}
                  className="h-4 w-4 rounded border-stone-300"
                />
                <span className="font-medium text-stone-700">Pets allowed</span>
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Pet rent</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.petRentAmount}
                  onChange={(e) => setForm({ ...form, petRentAmount: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Tenant insurance minimum coverage</span>
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={form.tenantInsuranceMinimumCoverage}
                  onChange={(e) => setForm({ ...form, tenantInsuranceMinimumCoverage: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  placeholder="e.g. 100000"
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Renewal rent increase cap</span>
                <input
                  value={form.renewalRentIncreaseCap}
                  onChange={(e) => setForm({ ...form, renewalRentIncreaseCap: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  placeholder="e.g. 3% max annually"
                />
              </label>
              <FactFieldsEdit
                catalog={catalog}
                target="lease"
                place="lease.details"
                states={lease.property?.state ? [lease.property.state] : []}
                answers={form.facts}
                onChange={(facts) => setForm({ ...form, facts })}
                flow
              />
              <label className="block text-sm sm:col-span-2">
                <span className="mb-1 block font-medium text-stone-700">Notes</span>
                <textarea
                  value={form.notes}
                  onChange={(e) => setForm({ ...form, notes: e.target.value })}
                  rows={3}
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
                {submitting ? "Saving..." : "Save changes"}
              </button>
              <button
                type="button"
                onClick={() => {
                  setForm(toForm(lease));
                  setEditing(false);
                }}
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
              >
                Cancel
              </button>
            </div>
          </form>
        ) : (
          <div className="mt-4 grid grid-cols-1 gap-x-8 gap-y-2 border-t border-stone-200 pt-4 text-sm sm:grid-cols-2">
            <DetailRow label="Status" value={lease.status} />
            <DetailRow label="Lease type" value={LEASE_TYPE_LABELS[lease.leaseType]} />
            <DetailRow
              label="Security deposit"
              value={
                lease.securityDepositTaken === false
                  ? "None"
                  : lease.securityDepositTaken === true
                    ? money(lease.securityDepositAmount) ?? "Yes (amount not entered)"
                    : null
              }
            />
            <DetailRow
              label="Late fee"
              value={
                lease.lateFeeCharged === false
                  ? "None"
                  : lease.lateFeeCharged === true
                    ? money(lease.lateFeeAmount) ?? "Yes (amount not entered)"
                    : null
              }
            />
            {lease.lateFeeCharged === true && <DetailRow label="Late fee grace days" value={lease.lateFeeGraceDays} />}
            <DetailRow label="Pets allowed" value={lease.petPolicy ? "Yes" : "No"} />
            <DetailRow label="Pet rent" value={money(lease.petRentAmount)} />
            <DetailRow label="Tenant insurance minimum coverage" value={money(lease.tenantInsuranceMinimumCoverage)} />
            <DetailRow label="Renewal rent increase cap" value={lease.renewalRentIncreaseCap} />
            <FactFieldsView
              catalog={catalog}
              target="lease"
              place="lease.details"
              states={lease.property?.state ? [lease.property.state] : []}
              answers={lease.facts}
            />
            {lease.notes && (
              <div className="sm:col-span-2">
                <span className="text-stone-400">Notes: </span>
                <span className="text-stone-700">{lease.notes}</span>
              </div>
            )}
          </div>
        )}
      </div>

      <FirstMonthSection lease={lease} onSaved={load} />
      <NoticesSection lease={lease} onSaved={load} />
      <RentPaymentSection lease={lease} onSaved={load} />
      <FeesSection lease={lease} onSaved={load} />
      <LeaseFieldSections lease={lease} onSaved={load} />

      <section className="space-y-3">
        <h2 className="text-lg font-medium text-stone-900">Deposits</h2>
        <DepositsDue lease={lease} onSaved={load} />
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
          <DepositCard
            leaseId={id}
            type="SECURITY"
            label="Security deposit"
            deposit={deposits.find((d) => d.type === "SECURITY") || null}
            onChange={load}
          />
          <DepositCard
            leaseId={id}
            type="PET"
            label="Pet deposit"
            deposit={deposits.find((d) => d.type === "PET") || null}
            onChange={load}
          />
        </div>
      </section>

      <section className="space-y-3">
        <h2 className="text-lg font-medium text-stone-900">Tenants on this lease</h2>

        {lease.leaseTenants.length === 0 ? (
          <p className="rounded-xl border border-dashed border-stone-300 bg-white p-6 text-sm text-stone-500">
            No tenants attached yet.
          </p>
        ) : (
          <div className="space-y-2">
            {lease.leaseTenants.map((lt) => (
              <div
                key={lt.id}
                className="flex items-center justify-between rounded-xl border border-stone-200 bg-white p-4 shadow-sm"
              >
                <div>
                  <Link to={`/tenants/${lt.tenant.id}`} className="font-medium text-emerald-700 hover:underline">
                    {lt.tenant.firstName} {lt.tenant.lastName}
                  </Link>
                  <span className="ml-2 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">
                    {lt.role}
                  </span>
                </div>
                <button onClick={() => handleDetachTenant(lt.tenant.id)} className="text-sm text-red-600 hover:underline">
                  Remove
                </button>
              </div>
            ))}
          </div>
        )}

        {attachableTenants.length > 0 && (
          <form onSubmit={handleAttachTenant} className="flex flex-wrap items-end gap-3 rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Tenant</span>
              <select
                value={attachTenantId}
                onChange={(e) => setAttachTenantId(e.target.value)}
                className="rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              >
                <option value="">Select a tenant</option>
                {attachableTenants.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.firstName} {t.lastName}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Role</span>
              <select
                value={attachRole}
                onChange={(e) => setAttachRole(e.target.value)}
                className="rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              >
                {LEASE_TENANT_ROLES.map((r) => (
                  <option key={r} value={r}>
                    {r}
                  </option>
                ))}
              </select>
            </label>
            <button
              type="submit"
              disabled={!attachTenantId}
              className="rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              Attach
            </button>
          </form>
        )}

        {hasUnapprovedTenants && (
          <p className="text-xs text-stone-400">
            Some applicants on this property aren't shown here — only approved tenants can be attached to a
            lease.
          </p>
        )}
      </section>

      <LinkedRecordsSection
        title="Occupants"
        emptyLabel="No occupants linked to a tenant on this lease yet — add them from the tenant's page (anyone living here who isn't a tenant on the lease: kids, an aging parent, etc.)."
        items={occupants}
        renderSummary={(o) =>
          [o.name, o.dateOfBirth ? `born ${formatDay(o.dateOfBirth)}` : null, [o.phone, o.email].filter(Boolean).join(", ") || null]
            .filter(Boolean)
            .join(" · ")
        }
      />

      <LinkedRecordsSection
        title="Pets"
        emptyLabel="No pets linked to a tenant on this lease yet — add them from the tenant's page."
        items={pets}
        renderSummary={(p) =>
          [p.name, p.type, p.breed, p.license ? `license ${p.license}` : null, p.age ? `age ${p.age}` : null]
            .filter(Boolean)
            .join(" · ")
        }
      />

      <LinkedRecordsSection
        title="Vehicles"
        emptyLabel="No vehicles linked to a tenant on this lease yet — add them from the tenant's page."
        items={vehicles}
        renderSummary={(v) =>
          [
            [v.year, v.color, v.make, v.model].filter(Boolean).join(" ") || null,
            v.licensePlate ? `${v.licensePlate}${v.state ? ` (${v.state})` : ""}` : null,
            v.vin ? `VIN ${v.vin}` : null,
            v.parkingSpot ? `spot ${v.parkingSpot}` : null,
          ]
            .filter(Boolean)
            .join(" · ") || "No details yet"
        }
      />


      <LeaseBuilderSection lease={lease} onChange={load} />

      <section className="space-y-3">
        <h2 className="text-lg font-medium text-stone-900">Document</h2>
        <div className="rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
          {lease.documentKey ? (
            <div className="flex items-center gap-4 text-sm">
              <button
                onClick={handleViewDocument}
                disabled={documentBusy}
                className="text-emerald-700 hover:underline disabled:opacity-50"
              >
                View lease PDF
              </button>
              <button
                onClick={handleDeleteDocument}
                disabled={documentBusy}
                className="text-red-600 hover:underline disabled:opacity-50"
              >
                Remove
              </button>
            </div>
          ) : (
            <p className="text-sm text-stone-500">No lease PDF uploaded yet.</p>
          )}
          <div className="mt-3">
            <input
              ref={fileInputRef}
              type="file"
              accept="application/pdf"
              onChange={handleFileSelected}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={uploading}
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50 disabled:opacity-50"
            >
              {uploading ? "Uploading..." : lease.documentKey ? "Replace PDF" : "Upload PDF"}
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function DetailRow({ label, value }) {
  if (value === null || value === undefined || value === "") return null;
  return (
    <div>
      <span className="text-stone-400">{label}: </span>
      <span className="text-stone-700">{value}</span>
    </div>
  );
}

const DEPOSIT_STATUSES = ["HELD", "PARTIALLY_RETURNED", "FULLY_RETURNED", "FORFEITED"];

function depositToForm(deposit) {
  return {
    amountHeld: deposit.amountHeld,
    dateReceived: deposit.dateReceived.slice(0, 10),
    storageMethod: deposit.storageMethod || "",
    status: deposit.status,
    returnedAmount: deposit.returnedAmount ?? "",
    returnedDate: deposit.returnedDate ? deposit.returnedDate.slice(0, 10) : "",
  };
}

const EMPTY_DEPOSIT_FORM = {
  amountHeld: "",
  dateReceived: "",
  storageMethod: "",
  status: "HELD",
  returnedAmount: "",
  returnedDate: "",
};

function DepositCard({ leaseId, type, label, deposit, onChange }) {
  const api = useApi();
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(deposit ? depositToForm(deposit) : EMPTY_DEPOSIT_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);
  const [deductionForm, setDeductionForm] = useState({ description: "", amount: "" });

  function startEditing() {
    setForm(deposit ? depositToForm(deposit) : EMPTY_DEPOSIT_FORM);
    setEditing(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const body = { ...form, amountHeld: Number(form.amountHeld) };
      if (!body.storageMethod) delete body.storageMethod;
      if (body.returnedAmount === "") delete body.returnedAmount;
      else body.returnedAmount = Number(body.returnedAmount);
      if (!body.returnedDate) delete body.returnedDate;

      if (deposit) {
        await api.put(`/api/deposits/${deposit.id}`, body);
      } else {
        await api.post("/api/deposits", { ...body, leaseId, type });
      }
      setEditing(false);
      onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!confirm(`Delete the ${label.toLowerCase()}? This can't be undone.`)) return;
    try {
      await api.del(`/api/deposits/${deposit.id}`);
      onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleAddDeduction(e) {
    e.preventDefault();
    if (!deductionForm.description || !deductionForm.amount) return;
    setError(null);
    try {
      await api.post(`/api/deposits/${deposit.id}/deductions`, {
        description: deductionForm.description,
        amount: Number(deductionForm.amount),
      });
      setDeductionForm({ description: "", amount: "" });
      onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRemoveDeduction(deductionId) {
    setError(null);
    try {
      await api.del(`/api/deposits/${deposit.id}/deductions/${deductionId}`);
      onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <div className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
      <div className="flex items-center justify-between">
        <h3 className="font-medium text-stone-900">{label}</h3>
        {!editing && deposit && (
          <div className="flex gap-3 text-sm">
            <button onClick={startEditing} className="text-emerald-700 hover:underline">
              Edit
            </button>
            <button onClick={handleDelete} className="text-red-600 hover:underline">
              Delete
            </button>
          </div>
        )}
      </div>

      {error && <p className="mt-2 text-sm text-red-700">{error}</p>}

      {!deposit && !editing && (
        <div className="mt-2">
          <p className="text-sm text-stone-500">Not tracked yet.</p>
          <button onClick={startEditing} className="mt-2 text-sm text-emerald-700 hover:underline">
            Add {label.toLowerCase()}
          </button>
        </div>
      )}

      {editing ? (
        <form onSubmit={handleSave} className="mt-3 space-y-3">
          <div className="grid grid-cols-2 gap-3">
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Amount held *</span>
              <input
                required
                type="number"
                min="0"
                step="0.01"
                value={form.amountHeld}
                onChange={(e) => setForm({ ...form, amountHeld: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Date received *</span>
              <input
                required
                type="date"
                value={form.dateReceived}
                onChange={(e) => setForm({ ...form, dateReceived: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Storage method</span>
              <input
                value={form.storageMethod}
                onChange={(e) => setForm({ ...form, storageMethod: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
                placeholder="Escrow account"
              />
            </label>
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Status</span>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
              >
                {DEPOSIT_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s.replaceAll("_", " ")}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Returned amount</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.returnedAmount}
                onChange={(e) => setForm({ ...form, returnedAmount: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <label className="block text-xs">
              <span className="mb-1 block font-medium text-stone-700">Returned date</span>
              <input
                type="date"
                value={form.returnedDate}
                onChange={(e) => setForm({ ...form, returnedDate: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-2 py-1.5 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
          </div>
          <div className="flex gap-2">
            <button
              type="submit"
              disabled={submitting}
              className="rounded-lg bg-emerald-700 px-3 py-1.5 text-xs font-medium text-white hover:bg-emerald-800 disabled:opacity-50"
            >
              {submitting ? "Saving..." : "Save"}
            </button>
            <button
              type="button"
              onClick={() => setEditing(false)}
              className="rounded-lg border border-stone-300 px-3 py-1.5 text-xs font-medium text-stone-700 hover:bg-stone-50"
            >
              Cancel
            </button>
          </div>
        </form>
      ) : (
        deposit && (
          <div className="mt-2 space-y-1 text-sm">
            <DetailRow label="Amount held" value={money(deposit.amountHeld)} />
            <DetailRow label="Date received" value={formatDay(deposit.dateReceived)} />
            <DetailRow label="Storage method" value={deposit.storageMethod} />
            <DetailRow label="Status" value={deposit.status.replaceAll("_", " ")} />
            <DetailRow label="Returned amount" value={money(deposit.returnedAmount)} />
            <DetailRow
              label="Returned date"
              value={deposit.returnedDate ? formatDay(deposit.returnedDate) : null}
            />

            <div className="pt-2">
              <p className="text-xs font-semibold text-stone-500">Deductions</p>
              {deposit.deductions.length === 0 ? (
                <p className="text-xs text-stone-400">None</p>
              ) : (
                <div className="mt-1 space-y-1">
                  {deposit.deductions.map((d) => (
                    <div key={d.id} className="flex items-center justify-between text-xs">
                      <span>
                        {d.description} — {money(d.amount)}
                      </span>
                      <button onClick={() => handleRemoveDeduction(d.id)} className="text-red-600 hover:underline">
                        Remove
                      </button>
                    </div>
                  ))}
                </div>
              )}
              <form onSubmit={handleAddDeduction} className="mt-2 flex gap-2">
                <input
                  value={deductionForm.description}
                  onChange={(e) => setDeductionForm({ ...deductionForm, description: e.target.value })}
                  placeholder="Description"
                  className="min-w-0 flex-1 rounded-lg border border-stone-300 px-2 py-1 text-xs focus:border-emerald-600 focus:outline-none"
                />
                <input
                  type="number"
                  min="0"
                  step="0.01"
                  value={deductionForm.amount}
                  onChange={(e) => setDeductionForm({ ...deductionForm, amount: e.target.value })}
                  placeholder="Amount"
                  className="w-20 rounded-lg border border-stone-300 px-2 py-1 text-xs focus:border-emerald-600 focus:outline-none"
                />
                <button
                  type="submit"
                  className="shrink-0 rounded-lg border border-stone-300 px-2 py-1 text-xs font-medium text-stone-700 hover:bg-stone-50"
                >
                  Add
                </button>
              </form>
            </div>
          </div>
        )
      )}
    </div>
  );
}

// Occupants/Pets/Vehicles are linked to a Tenant now, not this Lease — the
// Tenant page is where they're added/edited (available even pre-lease,
// during application). This section is a read-only rollup of everything
// linked to a tenant currently on this lease, linking back to that tenant's
// page for any changes — same "detail page edits, rollup links back" pattern
// CLAUDE.md already uses for the top-level Tenants/Leases/Finances nav.
function LinkedRecordsSection({ title, emptyLabel, items, renderSummary }) {
  return (
    <section className="space-y-3">
      <h2 className="text-lg font-medium text-stone-900">{title}</h2>

      {items.length === 0 ? (
        <p className="rounded-xl border border-dashed border-stone-300 bg-white p-6 text-sm text-stone-500">
          {emptyLabel}
        </p>
      ) : (
        <div className="space-y-2">
          {items.map((item) => (
            <div key={item.id} className="rounded-xl border border-stone-200 bg-white p-4 shadow-sm">
              <p className="text-sm text-stone-700">{renderSummary(item)}</p>
              {item.tenant && (
                <Link to={`/tenants/${item.tenant.id}`} className="text-xs text-emerald-700 hover:underline">
                  Linked to {item.tenant.firstName} {item.tenant.lastName} — edit there
                </Link>
              )}
            </div>
          ))}
        </div>
      )}
    </section>
  );
}

// 1 -> "1st", 22 -> "22nd".
function ordinal(n) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}
