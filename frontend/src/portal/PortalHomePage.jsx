import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import PortalLayout from "./PortalLayout";
import NotificationSettings from "../components/NotificationSettings";

const STATUS = {
  PENDING: "Interested: the landlord hasn't approved you as a tenant yet",
  APPROVED: "Approved tenant",
  REJECTED: "Not approved",
};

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
        <RentalCard key={r.accessId} rental={r} />
      ))}
      {me?.rentals.length > 0 && (
        <section className="space-y-2 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
          <h2 className="text-base font-semibold text-stone-900">E-mail from Steinoak</h2>
          <NotificationSettings audience="TENANT" />
        </section>
      )}
    </PortalLayout>
  );
}

function RentalCard({ rental: r }) {
  const p = r.property;
  return (
    <Link to={`/portal/rentals/${r.accessId}`} className="block space-y-1 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm hover:border-emerald-300">
      <h2 className="text-base font-semibold text-stone-900">
        {p.address1}
        {p.address2 ? `, ${p.address2}` : ""}
      </h2>
      <p className="text-stone-600">
        {p.city}, {p.state} {p.zip}
        {r.landlordName ? ` · Landlord: ${r.landlordName}` : ""}
      </p>
      <p className="text-stone-700">{STATUS[r.applicationStatus] || r.applicationStatus}</p>
      <p className="text-xs text-stone-500">{r.consent?.consented ? "Documents electronically" : "Documents on paper"}</p>
    </Link>
  );
}
