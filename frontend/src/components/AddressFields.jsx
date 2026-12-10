import { JURISDICTION_NAMES } from "../lib/jurisdictions";

const STATES = Object.entries(JURISDICTION_NAMES).sort((a, b) => a[1].localeCompare(b[1]));
const box = "w-full rounded-lg border border-stone-300 px-3 py-2 text-sm";
const SUFFIXES = ["Street", "Unit", "City", "State", "Zip"];
const partsFor = (prefix) => SUFFIXES.map((s) => `${prefix}${s}`);
export const FORWARDING_PARTS = partsFor("forwarding");

// An address in parts: street, unit, city, state, ZIP (Taylor, 2026-12-09).
// The server builds the one line the lease and deposit statement print.
// `prefix` is "forwarding" or "mailing"; `value` holds that address's parts
// (with anything else the form has); `onChange` gets the whole set back.
export default function AddressFields({ value, onChange, label = "New address", prefix = "forwarding" }) {
  const [street, unit, city, state, zip] = partsFor(prefix);
  const set = (k) => (e) => onChange({ ...value, [k]: e.target.value });
  return (
    <fieldset className="space-y-2">
      <legend className="mb-1 font-medium text-stone-700">{label}</legend>
      <input aria-label="Street" placeholder="Street" value={value[street] || ""} onChange={set(street)} className={box} autoComplete="address-line1" />
      <input aria-label="Apartment or unit" placeholder="Apartment or unit (optional)" value={value[unit] || ""} onChange={set(unit)} className={box} autoComplete="address-line2" />
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-[2fr_1.5fr_1fr]">
        <input aria-label="City" placeholder="City" value={value[city] || ""} onChange={set(city)} className={box} autoComplete="address-level2" />
        <select aria-label="State" value={value[state] || ""} onChange={set(state)} className={box}>
          <option value="">State</option>
          {STATES.map(([code, name]) => (
            <option key={code} value={code}>
              {name}
            </option>
          ))}
        </select>
        <input aria-label="ZIP code" placeholder="ZIP" inputMode="numeric" value={value[zip] || ""} onChange={set(zip)} className={box} autoComplete="postal-code" />
      </div>
    </fieldset>
  );
}

// The parts of a tenant record, for a form's starting value.
export const partsOf = (t, prefix = "forwarding") => Object.fromEntries(partsFor(prefix).map((k) => [k, t?.[k] || ""]));
// The parts as a request body: blanks become null.
export const partsBody = (form, prefix = "forwarding") => Object.fromEntries(partsFor(prefix).map((k) => [k, (form[k] || "").trim() || null]));
