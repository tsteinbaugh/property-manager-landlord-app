import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { CardFrame, secondaryButton } from "./PageSections";
import YesNo from "./YesNo";

const HOW = {
  EMAIL_MATCH: "connected by their verified e-mail",
  NEW_PROSPECT: "came in through the property's portal link",
  MERGED: "came in through the portal link; merged into this record",
};
// What the tenant changed or asked for in the portal (part 3, 2026-12-09).
const FIELD = {
  phone: "phone",
  phoneTexts: "texts on that phone",
  email: "e-mail",
  emergencyContactName: "emergency contact",
  emergencyContactPhone: "emergency contact's phone",
  emergencyContactPhoneTexts: "texts on the emergency contact's phone",
  emergencyContactRelation: "emergency contact's relation",
  emergencyContactAddress: "emergency contact's address",
  rentersInsuranceInsurer: "insurance company",
  rentersInsurancePolicyNumber: "policy number",
  rentersInsuranceCoverageAmount: "liability coverage",
  rentersInsuranceExpirationDate: "policy end date",
  rentersInsuranceLandlordAdditionalInsured: "landlord listed on the policy",
  forwardingAddress: "forwarding address",
  mailingAddress: "mailing address",
  currentState: "state they're moving to",
  make: "make",
  model: "model",
  year: "year",
  color: "color",
  licensePlate: "plate",
  state: "plate state",
  vin: "VIN",
};
const val = (v) => (v === true ? "Yes" : v === false ? "No" : v == null || v === "" ? "blank" : String(v));
const fieldList = (c) =>
  Object.entries(c)
    .filter(([k]) => FIELD[k])
    .map(([k, x]) => `${FIELD[k]} ${val(x.from)} → ${val(x.to)}`)
    .join("; ");
function describe(c) {
  const x = c.changes || {};
  switch (c.kind) {
    case "DETAILS":
      return `Changed ${fieldList(x)}`;
    case "VEHICLE_ADD":
      return `Added a vehicle: ${fieldList(x).replace(/blank → /g, "")}`;
    case "VEHICLE_EDIT":
      return `Changed a vehicle: ${fieldList(x)}`;
    case "VEHICLE_REMOVE":
      return `Removed a vehicle: ${[x.vehicle?.make, x.vehicle?.model, x.vehicle?.licensePlate].filter(Boolean).join(" ")}`;
    case "MOVE_OUT_PLAN":
      return x.plannedOn ? `Plans to move out on ${new Date(`${x.plannedOn}T12:00:00`).toLocaleDateString()} (not a notice to move out)` : "Cleared their planned move-out date";
    case "NAME":
      return `Change their name to ${x.firstName} ${x.lastName}${x.reason ? ` (${x.reason})` : ""}`;
    case "BIRTH_DATE":
      return `Change their date of birth to ${new Date(`${x.dateOfBirth}T12:00:00`).toLocaleDateString()}`;
    case "OCCUPANT_ADD":
      return `Add ${x.name} to the household${x.dateOfBirth ? `, born ${new Date(`${x.dateOfBirth}T12:00:00`).toLocaleDateString()}` : ""}`;
    case "OCCUPANT_REMOVE":
      return `Remove ${x.name} from the household`;
    case "PET_ADD":
      return `Add a pet: ${[x.name, x.type, x.breed].filter(Boolean).join(", ")}`;
    case "PET_REMOVE":
      return `Remove a pet: ${[x.name, x.type].filter(Boolean).join(", ")}`;
    case "PAPER_COPY":
      return `Get a paper copy of ${x.what}`;
    case "RECEIPT":
      return `Get a receipt for the ${x.what}`;
    case "RENT_REMINDERS_STOP":
      return "Stop sending them rent reminders";
    case "RENT_REMINDERS_START":
      return "Started rent reminders again";
    default:
      return c.kind;
  }
}
const DECIDED = { APPROVED: "approved", DECLINED: "declined" };

const day = (d) => new Date(d).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric" });

// The tenant's portal connection, on their page (docs/tenant-portal.md,
// 2026-12-08): whether and how they're connected, their e-consent answer
// (paper when No), what they entered coming in, turning access off or on,
// and "This is the same person as..." for a portal record already on file.
export default function TenantPortalStatus({ api, tenant, onChange, onReload }) {
  const navigate = useNavigate();
  const a = tenant.portalAccess;
  const [others, setOthers] = useState([]);
  const [target, setTarget] = useState("");
  const [error, setError] = useState(null);
  const canMerge = Boolean(tenant.fromPortal && a && !tenant.deleted);
  // The portal invite e-mail (part 2, 2026-12-11), while they aren't connected.
  const [invites, setInvites] = useState([]);
  const [sending, setSending] = useState(false);
  useEffect(() => {
    if (a || tenant.deleted) return;
    api.get(`/api/tenants/${tenant.id}/portal-invites`).then(setInvites).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tenant.id, Boolean(a)]);
  async function invite() {
    setError(null);
    setSending(true);
    try {
      setInvites(await api.post(`/api/tenants/${tenant.id}/portal-invite`));
    } catch (e) {
      setError(e.message);
    } finally {
      setSending(false);
    }
  }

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

  async function decide(changeId, approve) {
    setError(null);
    try {
      onChange(await api.post(`/api/tenants/${tenant.id}/portal-requests/${changeId}/${approve ? "approve" : "decline"}`));
      if (approve) onReload?.();
    } catch (e) {
      setError(e.message);
    }
  }
  const changes = tenant.portalChanges || [];
  const pending = changes.filter((c) => c.status === "PENDING");
  const history = changes.filter((c) => c.status !== "PENDING").slice(0, 15);

  const consent = a?.consents?.[0];
  const intake = a?.intake || {};
  return (
    <CardFrame id="portal" title="Tenant portal" alwaysEditable>
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
      {!a && (
        <div className="space-y-2">
          <p className="text-stone-600">Not connected. They connect by following the property's portal link (the Tenant portal card on the property page) with the e-mail address you have for them.</p>
          {!tenant.deleted && (
            <div className="flex flex-wrap items-center gap-3">
              <button type="button" onClick={invite} disabled={sending || !tenant.email} className={secondaryButton}>
                {sending ? "Sending..." : invites.length ? "E-mail the invite again" : "E-mail them the portal link"}
              </button>
              {!tenant.email && <span className="text-xs text-stone-500">Add their e-mail address first.</span>}
            </div>
          )}
          {invites.length > 0 && (
            <ul className="space-y-0.5 text-xs text-stone-500">
              {invites.map((i) => (
                <li key={i.id} className="[overflow-wrap:anywhere]">
                  Invite e-mailed to {i.to} on {day(i.at)}
                  {i.lastEvent === "bounced" ? ": it bounced, so check the address" : i.lastEvent === "delivered" ? ": delivered" : ""}
                  {i.status === "FAILED" ? ": sending failed" : ""}
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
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
          {/* Rent reminders to this tenant (part 3): on unless turned off here or a request to stop is approved. */}
          <div className="space-y-1">
            <p className="font-medium text-stone-700">Send this tenant rent reminders?</p>
            <YesNo
              name="tenant-rent-reminders"
              value={!tenant.rentRemindersOff}
              onChange={async (on) => {
                if (on == null) return;
                setError(null);
                try {
                  await api.put(`/api/tenants/${tenant.id}/rent-reminders`, { on });
                  onReload?.();
                } catch (e) {
                  setError(e.message);
                }
              }}
            />
          </div>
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
      {pending.length > 0 && (
        <div className="space-y-2 rounded-lg border border-amber-200 bg-amber-50 p-3">
          <p className="font-medium text-amber-900">The tenant asks to:</p>
          <ul className="space-y-2">
            {pending.map((c) => (
              <li key={c.id} className="space-y-1">
                <p className="text-stone-800">
                  {describe(c)} <span className="text-xs text-stone-500">({day(c.createdAt)})</span>
                </p>
                {c.kind === "RECEIPT" && c.changes.byLaw && <p className="text-xs text-stone-600">The law here requires a receipt for this payment when the tenant asks.</p>}
                <div className="flex gap-3">
                  {c.kind === "RECEIPT" && (
                    <Link to={c.changes.incomeId ? `/finances/${tenant.propertyId}?receipt=${c.changes.incomeId}` : `/leases/${c.changes.leaseId}#deposits-held`} className="text-sm font-medium text-emerald-800 hover:underline">
                      Make the receipt
                    </Link>
                  )}
                  <button onClick={() => decide(c.id, true)} className="text-sm font-medium text-emerald-800 hover:underline">
                    {c.kind === "PAPER_COPY" ? "Mark sent" : c.kind === "RECEIPT" ? "Mark given" : "Approve"}
                  </button>
                  <button onClick={() => decide(c.id, false)} className="text-sm text-stone-700 hover:underline">
                    Decline
                  </button>
                </div>
              </li>
            ))}
          </ul>
          {pending.some((c) => !["PAPER_COPY", "RECEIPT", "RENT_REMINDERS_STOP"].includes(c.kind)) && <p className="text-xs text-stone-600">Approving updates this tenant's record. A locked or signed lease keeps what was signed; a later lease or renewal picks up the change.</p>}
        </div>
      )}
      {history.length > 0 && (
        <div className="space-y-1 border-t border-stone-100 pt-3">
          <p className="font-medium text-stone-800">Changed by the tenant in the portal</p>
          <ul className="space-y-1 text-stone-700 [overflow-wrap:anywhere]">
            {history.map((c) => (
              <li key={c.id}>
                {describe(c)}
                {DECIDED[c.status] ? `: you ${c.status === "APPROVED" && c.kind === "PAPER_COPY" ? "sent" : c.status === "APPROVED" && c.kind === "RECEIPT" ? "gave" : DECIDED[c.status]} it` : ""} <span className="text-xs text-stone-500">({day(c.createdAt)})</span>
              </li>
            ))}
          </ul>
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
