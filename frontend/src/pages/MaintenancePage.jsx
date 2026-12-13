import { useEffect, useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import { CardFrame, PageHeader, editButton } from "../components/PageSections";
import MaintenanceRequestSection from "../components/MaintenanceRequestSection";
import MaintenanceScheduleSection from "../components/MaintenanceScheduleSection";
import BackLink from "../components/BackLink";
import TextsQuestion, { withTexts } from "../components/TextsQuestion";

const EMPTY_VENDOR_FORM = { name: "", trade: "", phone: "", phoneTexts: null, email: "", preferred: false, notes: "" };

export default function MaintenancePage() {
  const api = useApi();
  const [searchParams] = useSearchParams();
  const filterPropertyId = searchParams.get("propertyId") || "";
  const [requests, setRequests] = useState([]);
  const [schedules, setSchedules] = useState([]);
  const [vendors, setVendors] = useState([]);
  const [properties, setProperties] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  // Deleted requests/schedules are hidden by default — this is the "dig and view" toggle,
  // mirroring PropertiesPage's showArchived pattern. Independent of the ?propertyId= mode:
  // still respects whichever property is being filtered to, if any.
  const [showDeleted, setShowDeleted] = useState(false);
  // Closed requests stay reachable: a finished repair's invoice and receipts are uploaded on it, and it can be charged to a former tenant (2026-12-04).
  // "Repair request: ..." links from a lease's Visits log (2026-12-12): open that request.
  const openRequestId = searchParams.get("request") || null;
  const [showClosed, setShowClosed] = useState(false);
  useEffect(() => {
    if (openRequestId && requests.some((r) => r.id === openRequestId && r.status === "CLOSED")) setShowClosed(true);
  }, [openRequestId, requests]);

  const [vendorFormOpen, setVendorFormOpen] = useState(false);
  const [vendorForm, setVendorForm] = useState(EMPTY_VENDOR_FORM);
  const [submitting, setSubmitting] = useState(false);

  // A quiet reload (after a save) keeps the page, and any open request, in place.
  async function load(deleted, { quiet = false } = {}) {
    if (!quiet) setLoading(true);
    try {
      const suffix = deleted ? "?deleted=true" : "";
      const [requestData, scheduleData, vendorData, propertyData] = await Promise.all([
        api.get(`/api/maintenance-requests${suffix}`),
        api.get(`/api/maintenance-schedules${suffix}`),
        api.get("/api/vendors"),
        api.get("/api/properties"),
      ]);
      setRequests(requestData);
      setSchedules(scheduleData);
      setVendors(vendorData);
      setProperties(propertyData);
      setError(null);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    load(showDeleted);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [showDeleted]);

  async function handleAddVendor(e) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);

    const body = { ...vendorForm };
    if (!body.trade) delete body.trade;
    if (!body.phone) delete body.phone;
    if (body.phoneTexts === null) delete body.phoneTexts;
    if (!body.email) delete body.email;
    if (!body.notes) delete body.notes;

    try {
      await api.post("/api/vendors", body);
      setVendorForm(EMPTY_VENDOR_FORM);
      setVendorFormOpen(false);
      await load(showDeleted);
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  const filterProperty = filterPropertyId ? properties.find((p) => p.id === filterPropertyId) : null;

  // In "View deleted" mode, show every deleted item for the (optionally property-filtered)
  // scope — status/nextDueDate filtering only makes sense for the normal open/upcoming view.
  const openRequests = showDeleted
    ? requests.filter((r) => !filterPropertyId || r.propertyId === filterPropertyId)
    : requests.filter((r) => (showClosed || r.status !== "CLOSED") && (!filterPropertyId || r.propertyId === filterPropertyId));
  const closedCount = requests.filter((r) => r.status === "CLOSED" && (!filterPropertyId || r.propertyId === filterPropertyId)).length;
  const upcomingSchedules = showDeleted
    ? schedules.filter((s) => !filterPropertyId || s.propertyId === filterPropertyId)
    : schedules
        .filter((s) => s.nextDueDate && (!filterPropertyId || s.propertyId === filterPropertyId))
        .sort((a, b) => new Date(a.nextDueDate) - new Date(b.nextDueDate));

  if (loading) return <p className="text-sm text-stone-500">Loading...</p>;

  return (
    <div className="space-y-6">
      {filterProperty && <BackLink fallback={`/properties/${filterProperty.id}`} />}
      <PageHeader
        title={filterProperty ? filterProperty.name || filterProperty.address1 : showDeleted ? "Deleted maintenance items" : "Maintenance"}
        subtitle={
          filterProperty
            ? `${filterProperty.address1}, ${filterProperty.city}, ${filterProperty.state} ${filterProperty.zip}`
            : showDeleted
              ? "Hidden from normal browsing. Open one to restore it."
              : "Open tickets, upcoming preventive work, and your vendor directory."
        }
        actions={
          <button type="button" onClick={() => setShowDeleted((v) => !v)} className="whitespace-nowrap text-sm font-medium text-stone-600 hover:text-stone-800 hover:underline">
            {showDeleted ? "← Back to maintenance" : "View deleted"}
          </button>
        }
      >
        {filterProperty && (
          <Link to={`/properties/${filterProperty.id}`} className="text-sm text-emerald-700 hover:underline">
            View this property's full page →
          </Link>
        )}
      </PageHeader>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">{error}</div>
      )}

      {!showDeleted && closedCount > 0 && (
        <div className="-mb-4 flex justify-end">
          <button type="button" onClick={() => setShowClosed((v) => !v)} className="text-sm font-medium text-emerald-700 hover:underline">
            {showClosed ? "Hide closed requests" : `Show closed requests (${closedCount})`}
          </button>
        </div>
      )}
      <MaintenanceRequestSection
        items={openRequests}
        vendors={vendors}
        onChange={() => load(showDeleted, { quiet: true })}
        hideAddForm={showDeleted}
        openId={openRequestId}
        {...(filterPropertyId ? { propertyId: filterPropertyId } : { properties })}
      />

      <MaintenanceScheduleSection
        items={upcomingSchedules}
        vendors={vendors}
        onChange={() => load(showDeleted)}
        hideAddForm={showDeleted}
        {...(filterPropertyId ? { propertyId: filterPropertyId } : { properties })}
      />

      {!showDeleted && (
      <CardFrame
        id="vendors"
        title="Vendors"
        action={
          !vendorFormOpen && (
            <button onClick={() => setVendorFormOpen(true)} className={editButton}>
              Add vendor
            </button>
          )
        }
      >

        {vendorFormOpen && (
          <form
            onSubmit={handleAddVendor}
            className="space-y-4 rounded-lg border border-stone-200 bg-stone-50 p-4"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Name *</span>
                <input
                  required
                  value={vendorForm.name}
                  onChange={(e) => setVendorForm({ ...vendorForm, name: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  placeholder="Frederick Plumbing Co."
                />
              </label>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Trade</span>
                <input
                  value={vendorForm.trade}
                  onChange={(e) => setVendorForm({ ...vendorForm, trade: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  placeholder="Plumber, electrician, HVAC..."
                />
              </label>
              <div>
                <label className="block text-sm">
                  <span className="mb-1 block font-medium text-stone-700">Phone</span>
                  <input
                    value={vendorForm.phone}
                    onChange={(e) => setVendorForm({ ...vendorForm, phone: e.target.value })}
                    className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                  />
                </label>
                <TextsQuestion value={vendorForm.phoneTexts} onChange={(v) => setVendorForm({ ...vendorForm, phoneTexts: v })} />
              </div>
              <label className="block text-sm">
                <span className="mb-1 block font-medium text-stone-700">Email</span>
                <input
                  type="email"
                  value={vendorForm.email}
                  onChange={(e) => setVendorForm({ ...vendorForm, email: e.target.value })}
                  className="w-full rounded-lg border border-stone-300 px-3 py-2 text-sm focus:border-emerald-600 focus:outline-none"
                />
              </label>
              <label className="flex items-center gap-2 self-end pb-2 text-sm">
                <input
                  type="checkbox"
                  checked={vendorForm.preferred}
                  onChange={(e) => setVendorForm({ ...vendorForm, preferred: e.target.checked })}
                  className="h-4 w-4 rounded border-stone-300"
                />
                <span className="font-medium text-stone-700">Preferred</span>
              </label>
              <label className="block text-sm sm:col-span-2">
                <span className="mb-1 block font-medium text-stone-700">Notes</span>
                <input
                  value={vendorForm.notes}
                  onChange={(e) => setVendorForm({ ...vendorForm, notes: e.target.value })}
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
                {submitting ? "Saving..." : "Create vendor"}
              </button>
              <button
                type="button"
                onClick={() => setVendorFormOpen(false)}
                className="rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50"
              >
                Cancel
              </button>
            </div>
          </form>
        )}

        {vendors.length === 0 ? (
          <p className="text-stone-500">
            No vendors yet.
          </p>
        ) : (
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {vendors.map((vendor) => (
              <Link
                key={vendor.id}
                to={`/vendors/${vendor.id}`}
                className="block space-y-1 rounded-lg border border-stone-200 p-3 hover:border-emerald-300"
              >
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-medium text-stone-900">{vendor.name}</h3>
                  {vendor.preferred && (
                    <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-xs font-medium text-emerald-800">
                      Preferred
                    </span>
                  )}
                </div>
                {vendor.trade && <p className="text-sm text-stone-500">{vendor.trade}</p>}
                {(vendor.phone || vendor.email) && (
                  <p className="text-xs text-stone-400">
                    {[withTexts(vendor.phone, vendor.phoneTexts), vendor.email].filter(Boolean).join(" · ")}
                  </p>
                )}
              </Link>
            ))}
          </div>
        )}
      </CardFrame>
      )}
    </div>
  );
}
