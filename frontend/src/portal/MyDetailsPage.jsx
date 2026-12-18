import { useEffect, useState } from "react";
import { LANGUAGES } from "../lib/languages";
import { Link, useParams } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import PortalLayout from "./PortalLayout";
import YesNo from "../components/YesNo";
import { formatDay } from "../lib/dates";
import { JURISDICTION_NAMES } from "../lib/jurisdictions";
import AddressFields, { AddressBoxes, partsOf, partsBody, recordParts, columnsOf, lineOf } from "../components/AddressFields";

const input = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm";
const primary = "rounded-lg bg-emerald-700 px-4 py-2 text-sm font-medium text-white hover:bg-emerald-800 disabled:opacity-50";
const secondary = "rounded-lg border border-stone-300 px-4 py-2 text-sm font-medium text-stone-700 hover:bg-stone-50";
const link = "text-sm font-medium text-emerald-800 hover:underline";
const STATES = Object.entries(JURISDICTION_NAMES).sort((a, b) => a[1].localeCompare(b[1]));

const CONTACT = [
  { key: "phone", label: "Phone", type: "tel" },
  { key: "phoneTexts", label: "Can that phone receive text messages?", type: "yesno" },
  { key: "email", label: "E-mail for the landlord to reach you", type: "email" },
  // Some notices must be in the tenant's primary language (2026-12-17).
  { key: "primaryLanguage", label: "Your primary language", type: "language" },
  { key: "primaryLanguageOther", label: "Which language", showIf: (v) => v.primaryLanguage === "OTHER" },
];
const EMERGENCY = [
  { key: "emergencyContactName", label: "Name" },
  { key: "emergencyContactRelation", label: "How they're related to you" },
  { key: "emergencyContactPhone", label: "Phone", type: "tel" },
  { key: "emergencyContactPhoneTexts", label: "Can that phone receive text messages?", type: "yesno" },
  { key: "emergencyContactAddress", label: "Address", type: "address", prefix: "emergencyContact" },
];
const INSURANCE = [
  { key: "rentersInsuranceInsurer", label: "Insurance company" },
  { key: "rentersInsurancePolicyNumber", label: "Policy number" },
  { key: "rentersInsuranceCoverageAmount", label: "Liability coverage ($)", type: "number" },
  { key: "rentersInsuranceExpirationDate", label: "Policy ends", type: "date" },
  { key: "rentersInsuranceLandlordAdditionalInsured", label: "Is the landlord listed on the policy?", type: "yesno" },
];
const VEHICLE = [
  { key: "make", label: "Make" },
  { key: "model", label: "Model" },
  { key: "year", label: "Year", type: "number" },
  { key: "color", label: "Color" },
  { key: "licensePlate", label: "License plate" },
  { key: "state", label: "Plate state", type: "state" },
];
const REQUEST_LABEL = {
  NAME: (c) => `Change your name to ${c.firstName} ${c.lastName}`,
  BIRTH_DATE: (c) => `Change your date of birth to ${formatDay(c.dateOfBirth)}`,
  OCCUPANT_ADD: (c) => `Add ${c.name} to the household`,
  OCCUPANT_REMOVE: (c) => `Remove ${c.name} from the household`,
  PET_ADD: (c) => `Add a pet: ${[c.name, c.type, c.breed].filter(Boolean).join(", ")}`,
  PET_REMOVE: (c) => `Remove a pet: ${[c.name, c.type].filter(Boolean).join(", ")}`,
  PAPER_COPY: (c) => `A paper copy of ${c.what}`,
  RECEIPT: (c) => `A receipt for the ${c.what}`,
  RENT_REMINDERS_STOP: () => "Stop sending me rent reminders",
};

function Card({ title, note, children }) {
  return (
    <section className="space-y-3 rounded-xl border border-stone-200 bg-white p-5 text-sm shadow-sm">
      <h2 className="text-base font-semibold text-stone-900">{title}</h2>
      {note && <p className="text-stone-600">{note}</p>}
      {children}
    </section>
  );
}

function Field({ f, value, onChange }) {
  if (f.type === "address") return <AddressBoxes label={f.label} value={value} onChange={onChange} />;
  if (f.type === "language")
    return (
      <label className="block space-y-1">
        <span className="font-medium text-stone-700">{f.label}</span>
        <select value={value || ""} onChange={(e) => onChange(e.target.value || null)} className={input}>
          <option value="">Pick one</option>
          {LANGUAGES.map(([v, label]) => (
            <option key={v} value={v}>
              {label}
            </option>
          ))}
        </select>
      </label>
    );
  if (f.type === "yesno")
    return (
      <div className="space-y-1">
        <p className="font-medium text-stone-700">{f.label}</p>
        <YesNo value={value ?? null} onChange={onChange} />
      </div>
    );
  return (
    <label className="block space-y-1">
      <span className="font-medium text-stone-700">{f.label}</span>
      {f.type === "state" ? (
        <select value={value || ""} onChange={(e) => onChange(e.target.value || null)} className={input}>
          <option value="">Pick one</option>
          {STATES.map(([code, name]) => (
            <option key={code} value={code}>
              {name}
            </option>
          ))}
        </select>
      ) : (
        <input type={f.type || "text"} value={value ?? ""} onChange={(e) => onChange(e.target.value)} className={input} />
      )}
    </label>
  );
}

// A card of fields that save right away, with Edit and Save.
function FieldsCard({ title, note, fields, values, onSave }) {
  const [form, setForm] = useState(null);
  const shown = (f) => {
    const v = values[f.key];
    if (v == null || v === "") return null;
    if (f.type === "yesno") return v ? "Yes" : "No";
    if (f.type === "date") return formatDay(v);
    if (f.type === "state") return JURISDICTION_NAMES[v] || v;
    if (f.type === "language") return Object.fromEntries(LANGUAGES)[v] || v;
    if (f.key === "rentersInsuranceCoverageAmount") return `$${Number(v).toLocaleString()}`;
    return v;
  };
  async function save(e) {
    e.preventDefault();
    const patch = {};
    for (const f of fields) {
      if (f.type === "address") {
        if (lineOf(form[f.key]) !== (values[f.key] || null)) Object.assign(patch, columnsOf(form[f.key], f.prefix));
      } else if (form[f.key] !== values[f.key]) patch[f.key] = form[f.key] === "" ? null : form[f.key];
    }
    if (await onSave(patch)) setForm(null);
  }
  return (
    <Card title={title} note={note}>
      {form ? (
        <form onSubmit={save} className="space-y-3">
          {fields
            .filter((f) => !f.showIf || f.showIf(form))
            .map((f) => (
              <Field key={f.key} f={f} value={form[f.key]} onChange={(v) => setForm({ ...form, [f.key]: v })} />
            ))}
          <div className="flex gap-2">
            <button type="submit" className={primary}>
              Save
            </button>
            <button type="button" onClick={() => setForm(null)} className={secondary}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          {fields.some((f) => shown(f)) ? (
            fields.map((f) =>
              shown(f) ? (
                <p key={f.key} className="text-stone-700 [overflow-wrap:anywhere]">
                  <span className="font-medium text-stone-800">{f.label}:</span> {shown(f)}
                </p>
              ) : null,
            )
          ) : (
            <p className="text-stone-500">Nothing entered yet.</p>
          )}
          <button type="button" onClick={() => setForm({ ...values, ...Object.fromEntries(fields.filter((f) => f.type === "address").map((f) => [f.key, recordParts(values, f.prefix, f.key)])) })} className={secondary}>
            Edit
          </button>
        </>
      )}
    </Card>
  );
}

// My details (part 3, docs/tenant-portal.md, 2026-12-09): contact details,
// emergency contact, insurance and vehicles save right away; a name, birth
// date, occupant or pet goes to the landlord to approve.
export default function MyDetailsPage() {
  const { accessId } = useParams();
  const api = useApi();
  const base = `/api/portal/rentals/${accessId}`;
  const [d, setD] = useState(null);
  const [error, setError] = useState(null);
  const [saved, setSaved] = useState(null);

  useEffect(() => {
    api.get(`${base}/details`).then(setD).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [accessId]);

  async function run(fn, message) {
    setError(null);
    setSaved(null);
    try {
      setD(await fn());
      if (message) setSaved(message);
      return true;
    } catch (e) {
      setError(e.message);
      return false;
    }
  }
  const saveFields = (patch) => run(() => api.put(`${base}/details`, patch), "Saved. The landlord sees the change.");
  const ask = (body) => run(() => api.post(`${base}/requests`, body), "Sent to the landlord. Nothing changes until they approve it.");

  if (!d) return <PortalLayout>{error ? <p className="text-sm text-red-700">{error}</p> : <p className="text-sm text-stone-500">Loading...</p>}</PortalLayout>;

  return (
    <PortalLayout>
      <Link to={`/portal/rentals/${accessId}`} className={link}>
        ← Back to the rental
      </Link>
      <h1 className="text-xl font-semibold text-stone-900">My details</h1>
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{error}</p>}
      {saved && <p className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-sm text-emerald-800">{saved}</p>}

      {d.requests.length > 0 && (
        <Card title="Waiting for the landlord">
          <ul className="space-y-2">
            {d.requests.map((r) => (
              <li key={r.id} className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-stone-700">{REQUEST_LABEL[r.kind]?.(r.changes) || r.kind}</span>
                <button type="button" onClick={() => run(() => api.del(`${base}/requests/${r.id}`), "Request withdrawn.")} className={link}>
                  Withdraw
                </button>
              </li>
            ))}
          </ul>
        </Card>
      )}

      <NameCard d={d} ask={ask} />
      <FieldsCard title="Contact" fields={CONTACT} values={d.fields} onSave={saveFields} />
      <MailingCard d={d} onSave={saveFields} />
      <FieldsCard title="Emergency contact" note="Someone the landlord can reach if they can't reach you." fields={EMERGENCY} values={d.fields} onSave={saveFields} />
      <FieldsCard title="Renter's insurance" fields={INSURANCE} values={d.fields} onSave={saveFields} />
      <VehiclesCard d={d} api={api} base={base} run={run} />
      <HouseholdCard d={d} ask={ask} />
      <Card title="Rent reminders" note="A reminder 3 days before rent is due, with what you owe listed line by line.">
        {d.rentRemindersOff ? (
          <div className="flex flex-wrap items-center gap-3">
            <span className="text-stone-700">Rent reminders are off.</span>
            <button type="button" onClick={() => run(() => api.post(`${base}/rent-reminders/start`), "Rent reminders are back on.")} className={link}>
              Start them again
            </button>
          </div>
        ) : d.requests.some((r) => r.kind === "RENT_REMINDERS_STOP") ? (
          <p className="text-stone-700">You've asked your landlord to stop them. They keep coming until your landlord agrees.</p>
        ) : (
          <button type="button" onClick={() => ask({ kind: "RENT_REMINDERS_STOP" })} className={link}>
            Ask my landlord to stop rent reminders
          </button>
        )}
      </Card>
      <MoveOutCard d={d} onSave={(body) => run(() => api.put(`${base}/move-out`, body), "Saved. The landlord sees it.")} />
    </PortalLayout>
  );
}

// Where their mail goes, if not the rental; saved right away.
function MailingCard({ d, onSave }) {
  const [form, setForm] = useState(null);
  return (
    <Card title="Mailing address" note="Only if your mail goes somewhere other than the rental.">
      {form ? (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (await onSave(partsBody(form, "mailing"))) setForm(null);
          }}
          className="space-y-3"
        >
          <AddressFields label="Mailing address" prefix="mailing" value={form} onChange={setForm} />
          <div className="flex gap-2">
            <button type="submit" className={primary}>
              Save
            </button>
            <button type="button" onClick={() => setForm(null)} className={secondary}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          <p className={d.fields.mailingAddress ? "text-stone-700 [overflow-wrap:anywhere]" : "text-stone-500"}>{d.fields.mailingAddress || "Mail goes to the rental."}</p>
          <button type="button" onClick={() => setForm(partsOf(d.fields, "mailing"))} className={secondary}>
            Edit
          </button>
        </>
      )}
    </Card>
  );
}

function NameCard({ d, ask }) {
  const [form, setForm] = useState(null);
  return (
    <Card title="Name and date of birth" note="These are what you were screened and signed under, so the landlord approves a change.">
      <p className="text-stone-700">
        <span className="font-medium text-stone-800">Legal name:</span> {d.firstName} {d.lastName}
      </p>
      {d.dateOfBirth && (
        <p className="text-stone-700">
          <span className="font-medium text-stone-800">Date of birth:</span> {formatDay(d.dateOfBirth)}
        </p>
      )}
      {form ? (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const ok = form.kind === "NAME" ? await ask({ kind: "NAME", firstName: form.firstName, lastName: form.lastName, reason: form.reason }) : await ask({ kind: "BIRTH_DATE", dateOfBirth: form.dateOfBirth });
            if (ok) setForm(null);
          }}
          className="space-y-3"
        >
          {form.kind === "NAME" ? (
            <>
              <Field f={{ label: "First name" }} value={form.firstName} onChange={(v) => setForm({ ...form, firstName: v })} />
              <Field f={{ label: "Last name" }} value={form.lastName} onChange={(v) => setForm({ ...form, lastName: v })} />
              <Field f={{ label: "Why it changed (optional)" }} value={form.reason} onChange={(v) => setForm({ ...form, reason: v })} />
            </>
          ) : (
            <Field f={{ label: "Date of birth", type: "date" }} value={form.dateOfBirth} onChange={(v) => setForm({ ...form, dateOfBirth: v })} />
          )}
          <div className="flex gap-2">
            <button type="submit" className={primary}>
              Send to the landlord
            </button>
            <button type="button" onClick={() => setForm(null)} className={secondary}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap gap-4">
          <button type="button" onClick={() => setForm({ kind: "NAME", firstName: d.firstName, lastName: d.lastName, reason: "" })} className={link}>
            Ask to change your name
          </button>
          <button type="button" onClick={() => setForm({ kind: "BIRTH_DATE", dateOfBirth: d.dateOfBirth || "" })} className={link}>
            {d.dateOfBirth ? "Ask to correct your date of birth" : "Add your date of birth"}
          </button>
        </div>
      )}
    </Card>
  );
}

function VehiclesCard({ d, api, base, run }) {
  const [form, setForm] = useState(null);
  const label = (v) => [v.year, v.color, v.make, v.model].filter(Boolean).join(" ") + (v.licensePlate ? `, plate ${v.licensePlate}${v.state ? ` (${v.state})` : ""}` : "");
  async function save(e) {
    e.preventDefault();
    const { id, ...body } = form;
    for (const k of Object.keys(body)) if (body[k] === "") body[k] = null;
    const ok = await run(() => (id ? api.put(`${base}/vehicles/${id}`, body) : api.post(`${base}/vehicles`, body)), "Saved. The landlord sees the change.");
    if (ok) setForm(null);
  }
  return (
    <Card title="Vehicles">
      {d.vehicles.length === 0 && !form && <p className="text-stone-500">None entered.</p>}
      <ul className="space-y-1">
        {d.vehicles.map((v) => (
          <li key={v.id} className="flex flex-wrap items-center gap-x-3 text-stone-700">
            <span>{label(v) || "A vehicle"}</span>
            <button type="button" onClick={() => setForm({ ...v })} className={link}>
              Edit
            </button>
            <button type="button" onClick={() => window.confirm("Remove this vehicle?") && run(() => api.del(`${base}/vehicles/${v.id}`), "Removed.")} className={link}>
              Remove
            </button>
          </li>
        ))}
      </ul>
      {form ? (
        <form onSubmit={save} className="space-y-3">
          <div className="grid gap-3 sm:grid-cols-2">
            {VEHICLE.map((f) => (
              <Field key={f.key} f={f} value={form[f.key]} onChange={(v) => setForm({ ...form, [f.key]: v })} />
            ))}
          </div>
          <div className="flex gap-2">
            <button type="submit" className={primary}>
              Save
            </button>
            <button type="button" onClick={() => setForm(null)} className={secondary}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <button type="button" onClick={() => setForm({})} className={secondary}>
          Add a vehicle
        </button>
      )}
    </Card>
  );
}

function HouseholdCard({ d, ask }) {
  const [form, setForm] = useState(null);
  return (
    <Card title="Household" note="Who lives with you and your pets. The landlord approves any change, since your lease may need their permission.">
      <div>
        <p className="font-medium text-stone-800">People living with you</p>
        {d.occupants.length === 0 && <p className="text-stone-500">None listed.</p>}
        <ul className="space-y-1">
          {d.occupants.map((o) => (
            <li key={o.id} className="flex flex-wrap gap-x-3 text-stone-700">
              <span>
                {o.name}
                {o.dateOfBirth ? `, born ${formatDay(o.dateOfBirth)}` : ""}
              </span>
              <button type="button" onClick={() => ask({ kind: "OCCUPANT_REMOVE", occupantId: o.id })} className={link}>
                Ask to remove
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div>
        <p className="font-medium text-stone-800">Pets</p>
        {d.pets.length === 0 && <p className="text-stone-500">None listed.</p>}
        <ul className="space-y-1">
          {d.pets.map((p) => (
            <li key={p.id} className="flex flex-wrap gap-x-3 text-stone-700">
              <span>{[p.name, p.type, p.breed].filter(Boolean).join(", ")}</span>
              <button type="button" onClick={() => ask({ kind: "PET_REMOVE", petId: p.id })} className={link}>
                Ask to remove
              </button>
            </li>
          ))}
        </ul>
      </div>
      {form ? (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            const { kind, ...rest } = form;
            if (await ask({ kind, ...rest, dateOfBirth: rest.dateOfBirth || null })) setForm(null);
          }}
          className="space-y-3"
        >
          {form.kind === "OCCUPANT_ADD" ? (
            <>
              <Field f={{ label: "Their name" }} value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
              <Field f={{ label: "Date of birth (optional)", type: "date" }} value={form.dateOfBirth} onChange={(v) => setForm({ ...form, dateOfBirth: v })} />
            </>
          ) : (
            <>
              <Field f={{ label: "What kind of animal" }} value={form.type} onChange={(v) => setForm({ ...form, type: v })} />
              <Field f={{ label: "Breed (optional)" }} value={form.breed} onChange={(v) => setForm({ ...form, breed: v })} />
              <Field f={{ label: "Name (optional)" }} value={form.name} onChange={(v) => setForm({ ...form, name: v })} />
            </>
          )}
          <div className="flex gap-2">
            <button type="submit" className={primary}>
              Send to the landlord
            </button>
            <button type="button" onClick={() => setForm(null)} className={secondary}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => setForm({ kind: "OCCUPANT_ADD", name: "", dateOfBirth: "" })} className={secondary}>
            Ask to add a person
          </button>
          <button type="button" onClick={() => setForm({ kind: "PET_ADD", type: "", breed: "", name: "" })} className={secondary}>
            Ask to add a pet
          </button>
        </div>
      )}
    </Card>
  );
}

// Where to reach the tenant after they move out (Taylor, 2026-12-10: the
// planned date went into the notice of intent on the rental page).
function MoveOutCard({ d, onSave }) {
  const [form, setForm] = useState(null);
  return (
    <Card title="Forwarding address" note="Where to reach you after you move out, for your deposit and anything else the landlord needs to send you. To tell your landlord you're moving out, use your rental page.">
      {form ? (
        <form
          onSubmit={async (e) => {
            e.preventDefault();
            if (await onSave(partsBody(form))) setForm(null);
          }}
          className="space-y-3"
        >
          <AddressFields label="Your new address" value={form} onChange={setForm} />
          <div className="flex gap-2">
            <button type="submit" className={primary}>
              Save
            </button>
            <button type="button" onClick={() => setForm(null)} className={secondary}>
              Cancel
            </button>
          </div>
        </form>
      ) : (
        <>
          {d.fields.forwardingAddress && <p className="text-stone-700 [overflow-wrap:anywhere]">New address: {d.fields.forwardingAddress}</p>}
          <button type="button" onClick={() => setForm(partsOf(d.fields))} className={secondary}>
            {d.fields.forwardingAddress ? "Change" : "Enter"}
          </button>
        </>
      )}
    </Card>
  );
}
