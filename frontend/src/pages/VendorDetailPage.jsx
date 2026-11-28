import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import BackLink from "../components/BackLink";
import { formatDay } from "../lib/dates";
import TextsQuestion, { withTexts } from "../components/TextsQuestion";
import { CardFrame, SectionedLayout, StatusChip, editButton, primaryButton, secondaryButton } from "../components/PageSections";

const STATUS_STYLES = {
  OPEN: "bg-amber-100 text-amber-800",
  IN_PROGRESS: "bg-sky-100 text-sky-800",
  CLOSED: "bg-stone-100 text-stone-600",
};

function money(amount) {
  if (amount === null || amount === undefined) return null;
  return `$${Number(amount).toLocaleString()}`;
}

export default function VendorDetailPage() {
  const { id } = useParams();
  const navigate = useNavigate();
  const api = useApi();

  const [vendor, setVendor] = useState(null);
  const [requests, setRequests] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  async function load() {
    setLoading(true);
    try {
      const [vendorData, requestData, scheduleData, propertyData] = await Promise.all([
        api.get(`/api/vendors/${id}`),
        api.get(`/api/maintenance-requests?vendorId=${id}`),
        api.get(`/api/maintenance-schedules?vendorId=${id}`),
        api.get("/api/properties"),
      ]);
      setVendor(vendorData);
      setRequests(requestData);
      setSchedules(scheduleData);
      setProperties(propertyData);
      setForm(vendorData);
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
    try {
      const updated = await api.put(`/api/vendors/${id}`, form);
      setVendor(updated);
      setForm(updated);
      setEditing(false);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  async function handleDelete() {
    if (!confirm(`Delete "${vendor.name}"? This can't be undone.`)) return;
    try {
      await api.del(`/api/vendors/${id}`);
      navigate("/vendors");
    } catch (err) {
      setError(err.message);
    }
  }

  const propertyLabel = (propertyId) => {
    const p = properties.find((prop) => prop.id === propertyId);
    return p ? p.name || p.address1 : "—";
  };

  const totalSpent = requests.reduce((sum, r) => sum + Number(r.actualCost || 0), 0);

  if (loading && !vendor) return <p className="text-sm text-stone-500">Loading...</p>;
  if (!vendor) return <p className="text-sm text-red-700">{error || "Vendor not found."}</p>;

  const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none";
  const field = (key, label, { type = "text", span = "", required = false } = {}) => (
    <label className={`block text-sm ${span}`}>
      <span className="mb-1 block font-medium text-stone-700">
        {label}
        {required ? " *" : ""}
      </span>
      <input required={required} type={type} value={form[key] || ""} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className={input} />
    </label>
  );
  const cancel = () => {
    setForm(vendor);
    setEditing(false);
  };
  const phoneLeft = vendor.phone && (vendor.phoneTexts === null || vendor.phoneTexts === undefined) ? 1 : 0;
  const rows = [
    ["Trade", vendor.trade],
    ["Phone", withTexts(vendor.phone, vendor.phoneTexts)],
    ["Email", vendor.email],
    ["Preferred", vendor.preferred ? "Yes" : null],
    ["Notes", vendor.notes],
  ].filter(([, v]) => v);

  const contactCard = (
    <CardFrame
      id="contact"
      title="Contact"
      left={phoneLeft}
      action={
        !editing && (
          <button onClick={() => setEditing(true)} className={editButton}>
            Edit
          </button>
        )
      }
    >
      {editing ? (
        <form onSubmit={handleSave} className="space-y-4">
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            {field("name", "Name", { required: true })}
            {field("trade", "Trade")}
            <div>
              {field("phone", "Phone")}
              <TextsQuestion value={form.phoneTexts} onChange={(v) => setForm({ ...form, phoneTexts: v })} />
            </div>
            {field("email", "Email", { type: "email" })}
            <label className="flex items-center gap-2 self-end pb-2 text-sm">
              <input type="checkbox" checked={form.preferred} onChange={(e) => setForm({ ...form, preferred: e.target.checked })} className="h-4 w-4 rounded border-stone-300" />
              <span className="font-medium text-stone-700">Preferred</span>
            </label>
            {field("notes", "Notes", { span: "sm:col-span-2" })}
          </div>
          <div className="flex gap-2">
            <button type="submit" disabled={submitting} className={primaryButton}>
              {submitting ? "Saving..." : "Save"}
            </button>
            <button type="button" onClick={cancel} className={secondaryButton}>
              Cancel
            </button>
          </div>
        </form>
      ) : rows.length ? (
        <div className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2">
          {rows.map(([label, value]) => (
            <p key={label} className={`text-stone-600 ${label === "Notes" ? "sm:col-span-2" : ""}`}>
              <span className="font-medium text-stone-700">{label}:</span> {value}
            </p>
          ))}
        </div>
      ) : (
        <p className="text-stone-500">Nothing entered yet.</p>
      )}
    </CardFrame>
  );

  const historyCard = (
    <CardFrame key="history" id="history" title="Maintenance history" action={requests.length > 0 && <span className="text-stone-600">Total spent: {money(totalSpent)}</span>}>
      {requests.length === 0 ? (
        <p className="text-stone-500">No maintenance requests assigned to this vendor yet.</p>
      ) : (
        <ul className="divide-y divide-stone-100">
          {requests.map((request) => (
            <li key={request.id} className="py-2">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="font-medium text-stone-900">{request.title}</span>
                  <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">{propertyLabel(request.propertyId)}</span>
                </div>
                <span className={`rounded-full px-2 py-0.5 text-xs font-medium ${STATUS_STYLES[request.status]}`}>{request.status.replace("_", " ")}</span>
              </div>
              <p className="text-xs text-stone-500">
                {formatDay(request.reportedDate)}
                {request.actualCost ? ` · ${money(request.actualCost)}` : ""}
              </p>
            </li>
          ))}
        </ul>
      )}
    </CardFrame>
  );

  const schedulesCard = (
    <CardFrame key="schedules" id="schedules" title="Recurring schedules">
      {schedules.length === 0 ? (
        <p className="text-stone-500">No recurring schedules assigned to this vendor.</p>
      ) : (
        <ul className="divide-y divide-stone-100">
          {schedules.map((schedule) => (
            <li key={schedule.id} className="py-2">
              <div className="flex items-center gap-2">
                <span className="font-medium text-stone-900">{schedule.title}</span>
                <span className="rounded-full bg-stone-100 px-2 py-0.5 text-xs font-medium text-stone-600">{propertyLabel(schedule.propertyId)}</span>
                {schedule.overdue && <span className="rounded-full bg-red-100 px-2 py-0.5 text-xs font-medium text-red-800">Overdue</span>}
              </div>
              <p className="text-xs text-stone-500">Every {schedule.intervalDays} days</p>
            </li>
          ))}
        </ul>
      )}
    </CardFrame>
  );

  const sections = [
    { key: "basics", title: "Basics", left: phoneLeft, body: contactCard },
    { key: "work", title: "Work", body: [historyCard, schedulesCard] },
  ];

  return (
    <div className="space-y-6">
      <BackLink fallback="/maintenance" />

      {error && <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>}

      <div className="flex flex-wrap items-start justify-between gap-4 rounded-xl border border-stone-200 bg-white p-5 shadow-sm">
        <div className="space-y-1">
          <h1 className="flex items-center gap-3 text-2xl text-stone-900">
            {vendor.name}
            {vendor.preferred && <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">Preferred</span>}
          </h1>
          <p className="text-sm text-stone-600">{[vendor.trade, withTexts(vendor.phone, vendor.phoneTexts), vendor.email].filter(Boolean).join(" · ")}</p>
          <p className="text-sm text-stone-600">
            {requests.length} request{requests.length === 1 ? "" : "s"}
            {requests.length > 0 ? `, ${money(totalSpent)} spent` : ""}
          </p>
        </div>
        <div className="flex flex-col items-end gap-2">
          <StatusChip left={phoneLeft} leftText="1 question left" doneText="All questions answered" />
          {!editing && (
            <button onClick={handleDelete} className="px-2 text-sm text-red-600 hover:underline">
              Delete
            </button>
          )}
        </div>
      </div>

      <SectionedLayout sections={sections} />
    </div>
  );
}
