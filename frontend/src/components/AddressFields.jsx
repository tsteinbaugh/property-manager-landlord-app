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
  const keys = partsFor(prefix);
  const parts = Object.fromEntries(PART_KEYS.map((p, i) => [p, value[keys[i]]]));
  return <AddressBoxes label={label} value={parts} onChange={(next) => onChange({ ...value, ...Object.fromEntries(PART_KEYS.map((p, i) => [keys[i], next[p]])) })} />;
}

const PART_KEYS = ["street", "unit", "city", "state", "zip"];

// The same boxes for an address held as { street, unit, city, state, zip }
// (a property, lease or owner question, 2026-12-09).
export function AddressBoxes({ value, onChange, label }) {
  const v = value || {};
  const [street, unit, city, state, zip] = PART_KEYS;
  const set = (k) => (e) => onChange({ ...v, [k]: e.target.value });
  value = v;
  return (
    <fieldset className="space-y-2">
      {label && <legend className="mb-1 font-medium text-stone-700">{label}</legend>}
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

// One line in the order the server writes it ("street, unit, city, ST ZIP")
// back into its parts, to start the boxes from a saved answer. An older answer
// typed as free text is read as well as it can be; the boxes show the result.
export function parseLine(line) {
  const empty = { street: "", unit: "", city: "", state: "", zip: "" };
  if (!line || typeof line !== "string") return empty;
  const bits = line.split(",").map((b) => b.trim()).filter(Boolean);
  const last = bits[bits.length - 1] || "";
  const m = last.match(/^([A-Za-z]{2})(?:\s+(\d{5}(?:-\d{4})?))?$/);
  if (!m || bits.length < 3) return { ...empty, street: line };
  const [street, ...rest] = bits.slice(0, -1);
  const city = rest.pop() || "";
  return { street, unit: rest.join(", "), city, state: m[1].toUpperCase(), zip: m[2] || "" };
}

// The one line for parts, as the server builds it.
export function lineOf(p) {
  const t = (x) => (x || "").trim();
  const stateZip = [t(p?.state), t(p?.zip)].filter(Boolean).join(" ");
  return [t(p?.street), t(p?.unit), t(p?.city), stateZip].filter(Boolean).join(", ") || null;
}

// A record's address as { street, unit, city, state, zip }: its part columns
// when they're filled, otherwise its one line read back.
export function recordParts(rec, prefix, lineKey) {
  const keys = partsFor(prefix);
  if (keys.some((k) => rec?.[k])) return Object.fromEntries(PART_KEYS.map((p, i) => [p, rec[keys[i]] || ""]));
  return parseLine(rec?.[lineKey]);
}
// { street, ... } as a record's part columns for a request body (blank = null).
export const columnsOf = (parts, prefix) => Object.fromEntries(PART_KEYS.map((p, i) => [partsFor(prefix)[i], (parts?.[p] || "").trim() || null]));
