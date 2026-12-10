// The property is sold with the tenants in place (Taylor, 2026-12-05): the
// lease carries over to the buyer. The Sale card records the sale date, the
// buyer, the deposits handed over and the notice to the tenants, beside the
// place's own rules (the library's VERIFIED rows on the two sale topics, shown
// as they are). Rent Tracker stops billing at the sale. Ending the lease by
// agreement instead is the existing termination addendum. Everything warns;
// nothing blocks. What the law requires of a sale is the landlord's to follow.

const { applyAddressParts } = require("./address");
const SALE_FIELDS = ["soldOn", "rentThrough", "buyerName", "buyerAddress", "buyerStreet", "buyerUnit", "buyerCity", "buyerState", "buyerZip", "buyerContact", "depositsTransferred", "depositsTransferredOn", "tenantNotified", "tenantNotifiedOn", "tenantNotifiedHow", "notes"];
const SALE_DATES = ["soldOn", "rentThrough", "depositsTransferredOn", "tenantNotifiedOn"];
const SALE_YES_NO = ["depositsTransferred", "tenantNotified"];
const SALE_TOPICS = ["security-deposit-on-sale", "sale-or-management-change"];

const DAY = 86400000;
const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);

// The last day of rent that's the seller's: the date entered, else the day before the sale.
function saleRentThrough(sale) {
  if (!sale?.soldOn) return null;
  if (sale.rentThrough) return new Date(sale.rentThrough);
  return new Date(new Date(sale.soldOn).getTime() - DAY);
}

// Parse and check a save; returns { data } or { error }.
function normalizeSale(body, current = {}) {
  // The buyer's address in parts (2026-12-09), and its one line.
  const addressError = applyAddressParts(body, current, "leaseSale");
  if (addressError) return { error: addressError };
  const data = {};
  for (const f of SALE_FIELDS) {
    if (body[f] === undefined) continue;
    let v = body[f] === "" ? null : body[f];
    if (SALE_DATES.includes(f) && v !== null) {
      if (!/^\d{4}-\d{2}-\d{2}/.test(String(v)) || Number.isNaN(new Date(v).getTime())) return { error: `${f} must be a date` };
      v = new Date(String(v).slice(0, 10));
    }
    if (SALE_YES_NO.includes(f) && v !== null && typeof v !== "boolean") return { error: `${f} must be true, false or blank` };
    if (!SALE_DATES.includes(f) && !SALE_YES_NO.includes(f) && v !== null) v = String(v).trim().slice(0, 2000) || null;
    data[f] = v;
  }
  const next = { ...current, ...data };
  if (next.soldOn && next.rentThrough && new Date(next.rentThrough) >= new Date(new Date(next.soldOn).getTime() + 31 * DAY)) {
    return { error: "Rent through is the last day of rent that's yours: it can't be more than a month after the sale." };
  }
  if (next.depositsTransferred !== true) data.depositsTransferredOn = null;
  if (next.tenantNotified !== true) {
    data.tenantNotifiedOn = null;
    data.tenantNotifiedHow = null;
  }
  return { data, next: { ...next, ...data } };
}

// What the card still needs.
function saleLeft(sale, { depositsHeld = 0 } = {}) {
  if (!sale) return [];
  const left = [];
  if (!sale.soldOn) left.push("soldOn");
  if (!sale.buyerName) left.push("buyerName");
  if (depositsHeld > 0 && sale.depositsTransferred == null) left.push("depositsTransferred");
  if (sale.tenantNotified == null) left.push("tenantNotified");
  return left;
}

function saleView(sale, { depositsHeld = 0 } = {}) {
  if (!sale) return null;
  return {
    soldOn: day(sale.soldOn),
    rentThrough: day(sale.rentThrough),
    rentThroughUsed: day(saleRentThrough(sale)),
    buyerName: sale.buyerName,
    buyerAddress: sale.buyerAddress,
    buyerStreet: sale.buyerStreet,
    buyerUnit: sale.buyerUnit,
    buyerCity: sale.buyerCity,
    buyerState: sale.buyerState,
    buyerZip: sale.buyerZip,
    buyerContact: sale.buyerContact,
    depositsTransferred: sale.depositsTransferred,
    depositsTransferredOn: day(sale.depositsTransferredOn),
    tenantNotified: sale.tenantNotified,
    tenantNotifiedOn: day(sale.tenantNotifiedOn),
    tenantNotifiedHow: sale.tenantNotifiedHow,
    notes: sale.notes,
    fileName: sale.fileName || null,
    uploadedAt: sale.uploadedAt || null,
    hasFile: Boolean(sale.documentKey),
    left: saleLeft(sale, { depositsHeld }),
  };
}

module.exports = { SALE_FIELDS, SALE_TOPICS, saleRentThrough, normalizeSale, saleLeft, saleView };
