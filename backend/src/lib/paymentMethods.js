// How a tenant paid (Taylor, 2026-12-15): a fixed list, since most places' receipt
// rules turn on it (receiptRules.js). The detail ("Zelle") is kept beside it.
// The labels are in frontend/src/lib/paymentMethods.js.
const { METHODS } = require("./receiptRules");

// {data: {paidBy, method}} cleaned for saving, from the fields the body has, or {error}.
function paymentMethodFields(body = {}) {
  const data = {};
  if (body.paidBy !== undefined) {
    if (body.paidBy && !METHODS.includes(body.paidBy)) return { error: `paidBy must be one of: ${METHODS.join(", ")}` };
    data.paidBy = body.paidBy || null;
  }
  if (body.method !== undefined) data.method = body.method ? String(body.method).trim() || null : null;
  return { data };
}

module.exports = { paymentMethodFields };
