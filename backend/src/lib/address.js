// Addresses entered in parts (street, unit, city, state, ZIP; Taylor,
// 2026-12-09). Each keeps its one line, which the lease clauses, PDFs, the
// Settlement card and the deposit statement already read: the line is built
// from the parts whenever they're entered, and an older one-line answer stays
// until someone re-enters it in parts.

const SUFFIXES = ["Street", "Unit", "City", "State", "Zip"];
const PART_KEYS = ["street", "unit", "city", "state", "zip"];
const partsFor = (prefix) => SUFFIXES.map((s) => `${prefix}${s}`);

// Each record's addresses: [prefix of its part columns, its one-line column].
const RECORD_ADDRESSES = {
  tenant: [
    ["forwarding", "forwardingAddress"],
    ["mailing", "mailingAddress"],
    ["emergencyContact", "emergencyContactAddress"],
  ],
  entity: [
    ["mailing", "mailingAddress"],
    ["registeredAgent", "registeredAgentAddress"],
  ],
  settlementDelivery: [["address", "address"]],
  leaseSale: [["buyer", "buyerAddress"]],
};
const FORWARDING_PARTS = partsFor("forwarding");
const MAILING_PARTS = partsFor("mailing");

const clean = (v) => (typeof v === "string" && v.trim() ? v.trim() : null);

// "123 Main St, Apt 2, Miami, FL 33101", or null when nothing is entered.
// `parts` is { street, unit, city, state, zip }.
function lineOf(parts) {
  const [street, unit, city, state, zip] = PART_KEYS.map((k) => clean(parts?.[k]));
  const stateZip = [state, zip].filter(Boolean).join(" ");
  return [street, unit, city, stateZip || null].filter(Boolean).join(", ") || null;
}
const formatAddress = (record, prefix = "forwarding") => lineOf(Object.fromEntries(PART_KEYS.map((k, i) => [k, record[partsFor(prefix)[i]]])));

// Checks { street, unit, city, state, zip }: the cleaned parts, or { error }.
function checkParts(parts) {
  if (!parts || typeof parts !== "object" || Array.isArray(parts)) return { error: "An address must have its parts" };
  const out = {};
  for (const k of PART_KEYS) {
    const v = parts[k];
    if (v != null && typeof v !== "string") return { error: `The address's ${k} must be text` };
    out[k] = clean(v);
    if (out[k] && out[k].length > 200) return { error: `The address's ${k} must be under 200 characters` };
  }
  if (Object.keys(parts).some((k) => !PART_KEYS.includes(k))) return { error: "An address has only street, unit, city, state and ZIP" };
  if (out.state) {
    out.state = out.state.toUpperCase();
    // Read when used: the fact catalog reads this file for its address questions.
    if (!require("./factCatalog").STATE_CODES.includes(out.state)) return { error: "Pick the address's state" };
  }
  if (out.zip && !/^\d{5}(-\d{4})?$/.test(out.zip)) return { error: "Enter a 5-digit ZIP code" };
  return { parts: out };
}

// When a body sets any part of one of the record's addresses: checks them and
// adds its one line; for a tenant's forwarding address, unless the body sets
// it, the state they live in now. Returns an error message or null; changes
// `body` in place. The one-line column itself can't be set directly once
// parts exist for the record kind.
function applyAddressParts(body, existing = {}, kind = "tenant") {
  for (const [prefix, lineKey] of RECORD_ADDRESSES[kind]) {
    const keys = partsFor(prefix);
    if (!keys.some((k) => k in body)) continue;
    const merged = Object.fromEntries(PART_KEYS.map((p, i) => [p, keys[i] in body ? body[keys[i]] : existing?.[keys[i]] ?? null]));
    const { parts, error } = checkParts(merged);
    if (error) return error;
    keys.forEach((k, i) => {
      if (k in body) body[k] = parts[PART_KEYS[i]];
    });
    body[lineKey] = lineOf(parts);
    if (kind === "tenant" && prefix === "forwarding" && !("currentState" in body) && parts.state) body.currentState = parts.state;
  }
  return null;
}

// Every part column of a record kind, for its routes' allowed fields.
const partColumns = (kind) => RECORD_ADDRESSES[kind].flatMap(([prefix]) => partsFor(prefix));

module.exports = { FORWARDING_PARTS, MAILING_PARTS, PART_KEYS, RECORD_ADDRESSES, lineOf, formatAddress, checkParts, applyAddressParts, applyForwardingParts: applyAddressParts, partColumns, partsFor };
