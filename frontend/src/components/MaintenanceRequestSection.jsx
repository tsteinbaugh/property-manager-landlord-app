import { useEffect, useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame, editButton } from "./PageSections";
import { SPEC_LINK_FIELD_NAMES, fetchSpecLinkOptions, encodeSpecLink, decodeSpecLink } from "../lib/specLinks";
import { formatDay } from "../lib/dates";
import MaintenanceRequestDetails from "./MaintenanceRequestDetails";

const MAINTENANCE_STATUSES = ["OPEN", "IN_PROGRESS", "CLOSED"];
const MAINTENANCE_STATUS_STYLES = {
  OPEN: "bg-amber-100 text-amber-800",
  IN_PROGRESS: "bg-sky-100 text-sky-800",
  CLOSED: "bg-stone-100 text-stone-600",
};

const EMPTY_REQUEST_FORM = {
  title: "",
  description: "",
  tenantId: "",
  vendorId: "",
  specLink: "",
  reportedBy: "",
  status: "OPEN",
  estimatedCost: "",
  actualCost: "",
  notes: "",
};

function money(amount) {
  if (amount === null || amount === undefined) return null;
  return `$${Number(amount).toLocaleString()}`;
}

// Renders on a single property's page (`propertyId` fixed, no picker — the
// common case) or on the cross-property Maintenance hub (`properties` list
// instead, enabling an in-form property picker + a per-row property badge).
// Pass exactly one of `propertyId` / `properties`. Tenants are fetched
// on-demand for whichever property is "active" in the form (fixed, or
// currently picked) — not eagerly loaded by the parent — since the hub
// spans every property and most of those tenant lists are irrelevant most
// of the time.
// `hideAddForm` suppresses the Add Request button/form — used by
// MaintenancePage's "View deleted" mode, where adding a new request doesn't apply.
export default function MaintenanceRequestSection({ items, vendors, onChange, propertyId, properties, hideAddForm = false, openId = null }) {
  const api = useApi();
  const isPickerMode = !propertyId;

  const [formOpen, setFormOpen] = useState(false);
  const [form, setForm] = useState(EMPTY_REQUEST_FORM);
  const [formPropertyId, setFormPropertyId] = useState(propertyId || "");
  const [tenants, setTenants] = useState([]);
  const [specLinkOptions, setSpecLinkOptions] = useState([]);
  const [editingId, setEditingId] = useState(null);
  const [expandedId, setExpandedId] = useState(openId);
  // Opened from a link: show it and scroll to it once it's listed.
  useEffect(() => {
    if (!openId || !items.some((r) => r.id === openId)) return;
    setExpandedId(openId);
    document.getElementById(`request-${openId}`)?.scrollIntoView({ block: "start" });
  }, [openId, items]);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!formPropertyId) {
      setTenants([]);
      return;
    }
    let cancelled = false;
    api
      .get(`/api/tenants?propertyId=${formPropertyId}`)
      .then((data) => {
        if (!cancelled) setTenants(data);
      })
      .catch(() => {
        if (!cancelled) setTenants([]);
      });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formPropertyId]);

  useEffect(() => {
    let cancelled = false;
    fetchSpecLinkOptions(api, formPropertyId).then((options) => {
      if (!cancelled) setSpecLinkOptions(options);
    });
    return () => {
      cancelled = true;
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formPropertyId]);

  function propertyLabel(pid) {
    const p = properties?.find((pp) => pp.id === pid);
    return p ? p.name || p.address1 : "—";
  }
  const vendorLabel = (vendorId) => vendors.find((v) => v.id === vendorId)?.name || null;

  function openForm(request) {
    if (request) {
      setForm({
        title: request.title,
        description: request.description || "",
        tenantId: request.tenantId || "",
        vendorId: request.vendorId || "",
        specLink: encodeSpecLink(request),
        reportedBy: request.reportedBy || "",
        status: request.status,
        estimatedCost: request.estimatedCost ?? "",
        actualCost: request.actualCost ?? "",
        notes: request.notes || "",
      });
      setFormPropertyId(request.propertyId);
      setEditingId(request.id);
    } else {
      setForm(EMPTY_REQUEST_FORM);
      setFormPropertyId(propertyId || "");
      setEditingId(null);
    }
    setFormOpen(true);
  }

  async function handleSave(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      const body = { ...form };
      if (!body.description) delete body.description;
      if (!body.tenantId) delete body.tenantId;
      if (!body.vendorId) delete body.vendorId;
      if (!body.reportedBy) delete body.reportedBy;
      if (!body.notes) delete body.notes;
      if (body.estimatedCost === "") delete body.estimatedCost;
      else body.estimatedCost = Number(body.estimatedCost);
      if (body.actualCost === "") delete body.actualCost;
      else body.actualCost = Number(body.actualCost);

      // Explicitly null out all 7 possible links, then set whichever one is
      // actually chosen — otherwise switching the dropdown (or clearing it)
      // wouldn't clear out whatever was previously linked.
      delete body.specLink;
      for (const field of SPEC_LINK_FIELD_NAMES) body[field] = null;
      Object.assign(body, decodeSpecLink(form.specLink));

      if (editingId) {
        await api.put(`/api/maintenance-requests/${editingId}`, body);
      } else {
        await api.post("/api/maintenance-requests", { ...body, propertyId: formPropertyId });
      }
      setFormOpen(false);
      onChange();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete(requestId) {
    if (!confirm('Delete this maintenance request? It\'ll be hidden but recoverable via "View deleted".')) return;
    try {
      await api.del(`/api/maintenance-requests/${requestId}`);
      onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  async function handleRestore(requestId) {
    try {
      await api.post(`/api/maintenance-requests/${requestId}/restore`);
      onChange();
    } catch (err) {
      setError(err.message);
    }
  }

  return (
    <CardFrame
      id="requests"
      title="Maintenance requests"
      action={
        !hideAddForm && !formOpen && (
          <button onClick={() => openForm(null)} className={editButton}>
            Add request
          </button>
        )
      }
    >

      {error && <p className="text-sm text-red-700">{error}</p>}

      {formOpen && (
        <form onSubmit={handleSave} className="space-y-4 rounded-lg border border-stone-200 bg-stone-50 p-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {isPickerMode && (
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Property *</span>
                {editingId ? (
                  <p className="rounded-lg border border-stone-200 bg-stone-50 px-3 py-2 text-sm text-stone-500">
                    {propertyLabel(formPropertyId)}
                  </p>
                ) : (
                  <select
                    required
                    value={formPropertyId}
                    onChange={(e) => setFormPropertyId(e.target.value)}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  >
                    <option value="">Select a property</option>
                    {properties.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.name || p.address1}
                      </option>
                    ))}
                  </select>
                )}
              </label>
            )}
            <label className="block text-sm sm:col-span-2 lg:col-span-3">
              <span className="mb-1 block font-medium text-stone-700">Title *</span>
              <input
                required
                value={form.title}
                onChange={(e) => setForm({ ...form, title: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                placeholder="Leaking kitchen faucet"
              />
            </label>
            <label className="block text-sm sm:col-span-2 lg:col-span-3">
              <span className="mb-1 block font-medium text-stone-700">Description</span>
              <input
                value={form.description}
                onChange={(e) => setForm({ ...form, description: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Status</span>
              <select
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              >
                {MAINTENANCE_STATUSES.map((s) => (
                  <option key={s} value={s}>
                    {s.replace("_", " ")}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Tenant</span>
              <select
                value={form.tenantId}
                onChange={(e) => {
                  const tenantId = e.target.value;
                  const tenant = tenants.find((t) => t.id === tenantId);
                  setForm({
                    ...form,
                    tenantId,
                    reportedBy: tenant ? `${tenant.firstName} ${tenant.lastName}` : "",
                  });
                }}
                disabled={isPickerMode && !formPropertyId}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none disabled:bg-stone-100"
              >
                <option value="">Not a tenant on file</option>
                {tenants.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.firstName} {t.lastName}
                  </option>
                ))}
              </select>
              <span className="mt-1 block text-xs text-stone-400">
                Links this request to their record — pick this if a tenant on file reported it.
              </span>
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Reported by</span>
              <input
                disabled={!!form.tenantId}
                value={form.reportedBy}
                onChange={(e) => setForm({ ...form, reportedBy: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none disabled:bg-stone-100 disabled:text-stone-400"
                placeholder="Landlord, a neighbor, etc."
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Vendor</span>
              <select
                value={form.vendorId}
                onChange={(e) => setForm({ ...form, vendorId: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              >
                <option value="">None</option>
                {vendors.map((v) => (
                  <option key={v.id} value={v.id}>
                    {v.name}
                  </option>
                ))}
              </select>
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Linked item</span>
              <select
                value={form.specLink}
                onChange={(e) => setForm({ ...form, specLink: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              >
                <option value="">None</option>
                {specLinkOptions.map((opt) => (
                  <option key={opt.value} value={opt.value}>
                    {opt.label}
                  </option>
                ))}
              </select>
              <span className="mt-1 block text-xs text-stone-400">
                Links this to a specific Property Specs item — its maintenance history shows there.
              </span>
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Estimated cost</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.estimatedCost}
                onChange={(e) => setForm({ ...form, estimatedCost: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <label className="block text-sm">
              <span className="mb-1 block font-medium text-stone-700">Actual cost</span>
              <input
                type="number"
                min="0"
                step="0.01"
                value={form.actualCost}
                onChange={(e) => setForm({ ...form, actualCost: e.target.value })}
                className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
              />
            </label>
            <label className="block text-sm sm:col-span-2 lg:col-span-3">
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
              {submitting ? "Saving..." : editingId ? "Save changes" : "Add request"}
            </button>
            <button
              type="button"
              onClick={() => setFormOpen(false)}
              className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
            >
              Cancel
            </button>
          </div>
        </form>
      )}

      {items.length === 0 ? (
        <p className="text-stone-500">
          {hideAddForm
            ? "No deleted maintenance requests."
            : isPickerMode
              ? "Nothing here yet."
              : "No maintenance requests for this property yet."}
        </p>
      ) : (
        <div className="space-y-2">
          {items.map((request) => (
            <div key={request.id} id={`request-${request.id}`} className="scroll-mt-4 rounded-lg border border-stone-200 p-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
                <div className="min-w-0">
                  <span className="font-medium text-stone-900">{request.title}</span>
                  <span
                    className={`ml-2 rounded-full px-2 py-0.5 text-xs font-medium ${MAINTENANCE_STATUS_STYLES[request.status]}`}
                  >
                    {request.status.replace("_", " ")}
                  </span>
                  {request.portalAccessId && (
                    <span className="ml-2 rounded-full bg-sky-50 px-2 py-0.5 text-xs font-medium text-sky-800">From the tenant</span>
                  )}
                  {request.urgency === "EMERGENCY" && request.status !== "CLOSED" && (
                    <span className="ml-2 rounded-full bg-red-50 px-2 py-0.5 text-xs font-medium text-red-700">Emergency</span>
                  )}
                  {isPickerMode && (
                    <span className="ml-2 rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">
                      {propertyLabel(request.propertyId)}
                    </span>
                  )}
                  <p className="text-xs text-stone-400">
                    {formatDay(request.reportedDate)}
                    {request.reportedBy ? ` · ${request.reportedBy}` : ""}
                    {vendorLabel(request.vendorId) ? ` · ${vendorLabel(request.vendorId)}` : ""}
                    {request.actualCost ? ` · ${money(request.actualCost)}` : ""}
                    {(() => {
                      const n = (request.documents?.length || 0) + (request.expenses || []).reduce((a, x) => a + x.documents.length, 0);
                      return n ? ` · ${n} file${n === 1 ? "" : "s"}` : "";
                    })()}
                    {request.settlementCharges?.length ? " · Charged to former tenant" : ""}
                  </p>
                </div>
                <div className="flex shrink-0 flex-wrap gap-3 text-sm">
                  <button
                    onClick={() => setExpandedId(expandedId === request.id ? null : request.id)}
                    className="text-stone-500 hover:underline"
                  >
                    {expandedId === request.id ? "Close" : "Details"}
                  </button>
                  {request.deleted ? (
                    <button onClick={() => handleRestore(request.id)} className="text-emerald-700 hover:underline">
                      Restore
                    </button>
                  ) : (
                    <>
                      <button onClick={() => openForm(request)} className="text-emerald-700 hover:underline">
                        Edit
                      </button>
                      <button onClick={() => handleDelete(request.id)} className="text-red-600 hover:underline">
                        Delete
                      </button>
                    </>
                  )}
                </div>
              </div>
              {expandedId === request.id && (
                <div className="mt-3 space-y-2 border-t border-stone-200 pt-3 text-xs text-stone-500">
                  {request.portalAccessId && <FromTenant request={request} />}
                  {request.notes && (
                    <p>
                      <span className="font-semibold text-stone-600">Notes: </span>
                      {request.notes}
                    </p>
                  )}
                  <MaintenanceRequestDetails api={api} request={request} onChange={onChange} />
                  <p className="font-semibold text-stone-600">History</p>
                  <div className="space-y-1">
                    {request.statusChanges.map((change) => (
                      <p key={change.id}>
                        {new Date(change.changedAt).toLocaleString()} —{" "}
                        {change.fromStatus ? `${change.fromStatus.replace("_", " ")} → ` : ""}
                        {change.toStatus.replace("_", " ")}
                      </p>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      )}
    </CardFrame>
  );
}

const URGENCY = { EMERGENCY: "Emergency", URGENT: "Urgent", ROUTINE: "Routine" };

// What a tenant sent from the portal (part 4, 2026-12-09), as they sent it.
function FromTenant({ request }) {
  const photos = (request.documents || []).filter((d) => d.fromTenant).length;
  return (
    <div className="space-y-1 rounded-lg border border-sky-100 bg-sky-50 p-2 text-stone-700">
      <p className="font-semibold text-sky-900">Sent by the tenant in the portal on {formatDay(request.reportedDate)}</p>
      <p>
        <span className="font-semibold">How urgent (their word): </span>
        {URGENCY[request.urgency] || "Not said"}
      </p>
      {request.location && (
        <p>
          <span className="font-semibold">Where: </span>
          {request.location}
        </p>
      )}
      {request.description && <p className="whitespace-pre-line [overflow-wrap:anywhere]">{request.description}</p>}
      <p>
        <span className="font-semibold">May someone come in to fix it? </span>
        {request.entryAllowed === true ? "Yes" : request.entryAllowed === false ? "No" : "Not answered"}
        {request.entryAllowed === true && request.entryTimes ? `. Best times: ${request.entryTimes}` : ""}
      </p>
      {request.entryAllowed === true && <p className="text-stone-500">Their permission doesn't replace any notice the law requires before entering.</p>}
      {photos > 0 && <p className="text-stone-500">Their photos ({photos}) are with this request's files below.</p>}
    </div>
  );
}
