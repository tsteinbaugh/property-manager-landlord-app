import { useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import YesNo from "./YesNo";

// Rent reminders (notifications part 3, Taylor, 2026-12-10/11): the tenants on
// this lease get one 3 days before rent is due, with what's owed itemized, on
// by default. Not a lease term, so it changes on a locked or signed lease too.
// A tenant's own switch is on their page's Tenant portal card.
export default function RentRemindersCard({ lease, onSaved }) {
  const api = useApi();
  const [error, setError] = useState(null);
  async function set(on) {
    setError(null);
    try {
      await api.put(`/api/leases/${lease.id}/rent-reminders`, { on });
      await onSaved();
    } catch (e) {
      setError(e.message);
    }
  }
  return (
    <CardFrame id="rent-reminders" title="Rent reminders" alwaysEditable>
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
      <p className="text-stone-600">Tenants connected to the portal get a reminder 3 days before rent is due, with what they owe listed line by line and when the late fee starts.</p>
      <div className="space-y-1">
        <p className="font-medium text-stone-700">Send rent reminders for this lease?</p>
        <YesNo name="rent-reminders" value={!lease.rentRemindersOff} onChange={(v) => v != null && set(v)} />
      </div>
    </CardFrame>
  );
}
