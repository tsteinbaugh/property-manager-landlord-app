// How a tenant paid. Codes match METHODS in backend/src/lib/receiptRules.js.
export const PAYMENT_METHODS = [
  ["CASH", "Cash"],
  ["PERSONAL_CHECK", "Personal check"],
  ["CASHIERS_CHECK", "Cashier's check"],
  ["MONEY_ORDER", "Money order"],
  ["ELECTRONIC", "Electronic"],
  ["OTHER", "Other"],
];

// "Electronic (Zelle)"; a payment recorded before the list has only its text.
export function paymentMethodLabel({ paidBy, method } = {}) {
  const label = PAYMENT_METHODS.find(([v]) => v === paidBy)?.[1];
  if (!label) return method || null;
  return method ? `${label} (${method})` : label;
}
