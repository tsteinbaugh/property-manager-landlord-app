import { useEffect, useState } from "react";
import { useApi } from "../hooks/useApi";
import PortalLayout from "./PortalLayout";
import ConsentQuestion from "./ConsentQuestion";

const STATUS = {
  PENDING: "Interested: the landlord hasn't approved you as a tenant yet",
  APPROVED: "Approved tenant",
  REJECTED: "Not approved",
};
// What the portal will hold, built in later parts (docs/tenant-portal.md).
const COMING = ["Your lease and documents", "Contacts", "The property", "Rent and charges", "Deposit and move-out", "Your details", "Repairs", "Inspections"];

const day = (d) => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

// The tenant portal's home (part 1, 2026-12-08): each home this person is
// connected to, and their answer on receiving documents electronically.
export default function PortalHomePage() {
  const api = useApi();
  const [me, setMe] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api
      .get("/api/portal/me")
      .then(setMe)
      .catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const replace = (r) => setMe((m) => ({ ...m, rentals: m.rentals.map((x) => (x.accessId === r.accessId ? r : x)) }));

  return (
    <PortalLayout isLandlord={me?.isLandlord}>
      <h1 className="text-xl font-semibold text-stone-900">My rentals</h1>
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {me && me.rentals.length === 0 && (
        <p className="rounded-xl border border-stone-200 bg-white p-5 text-sm text-stone-700 shadow-sm">
          You're not connected to a home yet. Ask the landlord for their property's portal link or QR code.
        </p>
      )}
      {me?.rentals.map((r) => (
        <RentalCard key={r.accessId} rental={r} onChange={replace} />
      ))}
    </PortalLayout>
  );
}

function RentalCard({ rental: r, onChange }) {
  const api = useApi();
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState(null);
  const p = r.property;

  async function answer(consented) {
    if (consented === null) return;
    setError(null);
    try {
      onChange(await api.post(`/api/portal/rentals/${r.accessId}/consent`, { consented }));
      setEditing(false);
    } catch (e) {
      setError(e.message);
    }
  }

  return (
    <div className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
      <div>
        <h2 className="text-base font-semibold text-stone-900">
          {p.address1}
          {p.address2 ? `, ${p.address2}` : ""}
        </h2>
        <p className="text-stone-600">
          {p.city}, {p.state} {p.zip}
          {r.landlordName ? ` · Landlord: ${r.landlordName}` : ""}
        </p>
        <p className="mt-1 text-stone-700">{STATUS[r.applicationStatus] || r.applicationStatus}</p>
      </div>
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
      <div className="space-y-1">
        <p className="font-medium text-stone-800">Documents electronically</p>
        {editing ? (
          <ConsentQuestion value={r.consent?.consented ?? null} onChange={answer} />
        ) : (
          <p className="text-stone-700">
            {r.consent?.consented ? "You agreed to receive documents electronically" : "You chose paper: the landlord gives you documents on paper"}
            {r.consent ? ` (${day(r.consent.at)}).` : "."}{" "}
            <button type="button" onClick={() => setEditing(true)} className="font-medium text-emerald-800 hover:underline">
              Change
            </button>
          </p>
        )}
      </div>
      <div className="space-y-1">
        <p className="font-medium text-stone-800">Coming to the portal</p>
        <p className="text-stone-600">{COMING.join(" · ")}. Until then, contact the landlord directly.</p>
      </div>
    </div>
  );
}
