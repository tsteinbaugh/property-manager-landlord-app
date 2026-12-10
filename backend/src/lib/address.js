// A tenant's addresses entered in parts (street, unit, city, state, ZIP;
// Taylor, 2026-12-09): the forwarding address after moving out and the
// mailing address when mail goes somewhere other than the rental. Each keeps
// its one line (Tenant.forwardingAddress, Tenant.mailingAddress), which the
// lease, the deposit statement and the Settlement card already read.
const { STATE_CODES } = require("./factCatalog");

const SUFFIXES = ["Street", "Unit", "City", "State", "Zip"];
const partsFor = (prefix) => SUFFIXES.map((s) => `${prefix}${s}`);
const ADDRESSES = { forwarding: "forwardingAddress", mailing: "mailingAddress" };
const FORWARDING_PARTS = partsFor("forwarding");
const MAILING_PARTS = partsFor("mailing");

const clean = (v) => (typeof v === "string" && v.trim() ? v.trim() : null);

// "123 Main St, Apt 2, Miami, FL 33101", or null when nothing is entered.
function formatAddress(parts, prefix = "forwarding") {
  const [street, unit, city, state, zip] = partsFor(prefix).map((k) => clean(parts[k]));
  const stateZip = [state, zip].filter(Boolean).join(" ");
  return [street, unit, city, stateZip || null].filter(Boolean).join(", ") || null;
}

// When a body sets any part of an address: checks them and adds its one line;
// for the forwarding address, unless the body sets it, the state they live in
// now (the new address's state). Returns an error message or null; changes
// `body` in place.
function applyAddressParts(body, existing = {}) {
  for (const [prefix, lineKey] of Object.entries(ADDRESSES)) {
    const keys = partsFor(prefix);
    if (!keys.some((k) => k in body)) continue;
    for (const k of keys) {
      if (!(k in body)) continue;
      if (body[k] != null && typeof body[k] !== "string") return `${k} must be text`;
      body[k] = clean(body[k]);
      if (body[k] && body[k].length > 200) return `${k} must be under 200 characters`;
    }
    const [, , , stateKey, zipKey] = keys;
    if (body[stateKey]) {
      body[stateKey] = body[stateKey].toUpperCase();
      if (!STATE_CODES.includes(body[stateKey])) return "Pick the address's state";
    }
    if (body[zipKey] && !/^\d{5}(-\d{4})?$/.test(body[zipKey])) return "Enter a 5-digit ZIP code";
    const merged = Object.fromEntries(keys.map((k) => [k, k in body ? body[k] : existing[k] ?? null]));
    body[lineKey] = formatAddress(merged, prefix);
    if (prefix === "forwarding" && !("currentState" in body) && merged[stateKey]) body.currentState = merged[stateKey];
  }
  return null;
}

module.exports = { FORWARDING_PARTS, MAILING_PARTS, formatAddress, applyAddressParts, applyForwardingParts: applyAddressParts };
