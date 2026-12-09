import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { CardFrame, secondaryButton } from "./PageSections";

const HOW = {
  EMAIL_MATCH: "connected by their verified e-mail",
  NEW_PROSPECT: "came in through the property's portal link",
  MERGED: "came in through the portal link; merged into this record",
};
const day = (d) => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

// The tenant's portal connection, on their page (docs/tenant-portal.md,
// 2026-12-08): whether and how they're connected, their e-consent answer
// (paper when No), what they entered coming in, turning access off or on,
// and "This is the same person as..." for a portal record already on file.
export default function TenantPortalStatus({ api, tenant, onChange }) {
  const navigate = useNavigate();
  const a = tenant.portalAccess;
  const [others, setOthers] = useState([]);
  const [target, setTarget] = useState("");
  const [error, setError] = useState(null);
  const canMerge = Boolean(tenant.fromPortal && a && !tenant.deleted);

  useEffect(() => {
    if (!canMerge) return;
    api
      .get(`/api/tenants?propertyId=${tenant.propertyId}`)
      .then((list) => setOthers(list.filter((t) => t.id !== tenant.id && !t.portalAccess)))
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tenant.id, canMerge]);

  async function act(path) {
    setError(null);
    try {
      onChange(await api.post(`/api/tenants/${tenant.id}/${path}`));
    } catch (e) {
      setError(e.message);
    }
  }

  async function merge() {
    const t = others.find((o) => o.id === target);
    if (!t || !window.confirm(`Merge into ${t.firstName} ${t.lastName}? Their portal account moves there, blank contact details are filled in from this record, and this record is deleted.`)) return;
    setError(null);
    try {
      const merged = await api.post(`/api/tenants/${tenant.id}/merge-into`, { targetTenantId: target });
      navigate(`/tenants/${merged.id}`, { replace: true });
    } catch (e) {
      setError(e.message);
    }
  }

  const consent = a?.consents?.[0];
  const intake = a?.intake || {};
  return (
    <CardFrame id="portal" title="Tenant portal" alwaysEditable>
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
      {!a && <p className="text-stone-600">Not connected. They connect by following the property's portal link (the Tenant portal card on the property page) with the e-mail address you have for them.</p>}
      {a && (
        <div className="space-y-2">
          <p className="text-stone-800 [overflow-wrap:anywhere]">
            {a.disabledAt ? `Access turned off ${day(a.disabledAt)}.` : "Connected"} {a.user?.email ? `as ${a.user.email}, ` : ""}
            {HOW[a.how] || ""} ({day(a.connectedAt)}).
          </p>
          <p className={consent?.consented ? "text-stone-700" : "font-medium text-amber-800"}>
            {consent?.consented
              ? `Agreed to receive documents electronically (${day(consent.at)}).`
              : `Chose paper${consent ? ` (${day(consent.at)})` : ""}: give this tenant documents on paper; nothing in the portal counts as delivered to them.`}
          </p>
          {(intake.moveInDate || intake.message) && (
            <div className="rounded-lg bg-stone-50 px-3 py-2 text-stone-700">
              {intake.moveInDate && <p>Would like to move in: {day(`${intake.moveInDate}T12:00:00`)}</p>}
              {intake.message && <p className="whitespace-pre-wrap">Message: {intake.message}</p>}
            </div>
          )}
          <div className="flex flex-wrap gap-3">
            {a.disabledAt ? (
              <button onClick={() => act("portal-access/on")} className="text-sm text-emerald-800 hover:underline">
                Turn access back on
              </button>
            ) : (
              <button onClick={() => act("portal-access/off")} className="text-sm text-stone-700 hover:underline">
                Turn access off
              </button>
            )}
          </div>
        </div>
      )}
      {canMerge && others.length > 0 && (
        <div className="space-y-2 border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-800">This is the same person as...</p>
          <p className="text-stone-600">If this person is already on file here (with no e-mail, or a different one), merge this record into theirs.</p>
          <div className="flex flex-wrap gap-2">
            <select value={target} onChange={(e) => setTarget(e.target.value)} className="max-w-full rounded-lg border border-stone-300 px-3 py-2 text-sm">
              <option value="">Pick the tenant on file</option>
              {others.map((o) => (
                <option key={o.id} value={o.id}>
                  {o.firstName} {o.lastName}
                  {o.email ? ` (${o.email})` : ""}
                </option>
              ))}
            </select>
            <button onClick={merge} disabled={!target} className={`${secondaryButton} disabled:opacity-50`}>
              Merge
            </button>
          </div>
        </div>
      )}
    </CardFrame>
  );
}
