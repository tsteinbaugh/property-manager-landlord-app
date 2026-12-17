// When a landlord must give a receipt for a tenant's payment, per place
// (Notifications part 6, 2026-12-15; docs/notifications.md, "Receipts"; research
// in ~/receipt-research/). A receipt is offered on every payment; these rules
// only decide when the app reminds the landlord. Everything warns, nothing blocks.
//
// Each place: {cite, read, required, onRequest, content, deliver, text, ...}
//   required   rules that apply unasked: {kinds, methods | notMethods, within}
//              kinds/methods left out means any; within is {now: true} or
//              {days, business}, with inPerson / otherwise where they differ
//   onRequest  same shape: owed when the tenant asks
//   content    what the receipt must show (codes in CONTENT)
//   signed     the law asks for a signature (or lets the tenant demand one)
//   cautious   coverage of landlords is unsettled; the cautious course is to give one
//   balance    "REQUIRED" (must show other charges still owed) or "ADVISED"
//              (a later receipt without a reservation presumes earlier rent paid)
//   read       the date the official text was read; earlier than 2026-12-15 means
//              the state research's read, repeated only where ~/receipt-research/notes.md says
const METHODS = ["CASH", "MONEY_ORDER", "CASHIERS_CHECK", "PERSONAL_CHECK", "ELECTRONIC", "OTHER"];
const KINDS = ["RENT", "DEPOSIT", "LAST_MONTH", "OTHER"];
const CONTENT = {
  DATE: "the date paid",
  AMOUNT: "the amount",
  PURPOSE: "what the payment was for",
  PREMISES: "the home it was for",
  PERIOD: "the period it covers",
  PAYER: "who the payment is for",
  LANDLORD: "the landlord's name",
  LANDLORD_ADDRESS: "the landlord's legal name and address",
  RECEIVED_BY: "who received it",
  RECEIVER_TITLE: "the title of the person who received it",
  BALANCE: "any late fees, court costs or other charges still owed",
};
const NOW = { now: true };
const R = "2026-12-15";

const RULES = {
  CA: { cite: "Civ. Code § 1499; Evid. Code § 636", read: "2026-12-16", onRequest: [{}], balance: "ADVISED",
    text: "Give a written receipt for any payment when the tenant asks. Write any unpaid earlier balance on it: a receipt for later rent is presumed to show earlier rent was paid." },
  CT: { cite: "Conn. Gen. Stat. § 47a-3a(c)", read: "2026-12-16", required: [{ methods: ["CASH"], within: NOW }],
    content: ["DATE", "AMOUNT", "PURPOSE"],
    text: "Give whoever pays in cash a receipt showing the date, the amount and what the payment was for." },
  DC: { cite: "14 DCMR § 306", read: "2026-12-16", required: [{ notMethods: ["PERSONAL_CHECK"], within: NOW }],
    content: ["DATE", "AMOUNT", "PURPOSE", "BALANCE"], balance: "REQUIRED", personalCheckBalance: true,
    text: "Give a written receipt for every payment not made by personal check. It must show the exact amount, the date, what it was for and any other charges still owed. For a personal check, give a receipt listing those charges if any are still owed." },
  DE: { cite: "25 Del. C. § 5501(e)", read: R, required: [{ kinds: ["RENT"], methods: ["CASH"], within: { days: 15 } }], keepYears: 3,
    text: "Give a receipt for rent paid in cash within 15 days, and keep a record of cash rent receipts for 3 years." },
  GU: { cite: "18 GCA § 82215", read: "2026-11-20", onRequest: [{}], balance: "ADVISED",
    text: "Give a written receipt for any payment when the tenant asks. Write any unpaid earlier balance on it: a receipt for later rent is presumed to show earlier rent was paid." },
  HI: { cite: "HRS § 521-43(e)", read: R, required: [{ kinds: ["RENT"], notMethods: ["PERSONAL_CHECK"], within: NOW }],
    onRequest: [{ kinds: ["RENT"] }],
    text: "Give a written receipt for rent when it is paid. A canceled check counts as the receipt, so for rent paid by check give one when the tenant asks." },
  ID: { cite: "Idaho Code § 29-111", read: R, onRequest: [{}],
    text: "Give a written receipt for any payment when the tenant asks." },
  MA: { cite: "G.L. c. 186, § 15B(2)(a)-(b)", read: R, required: [{ kinds: ["DEPOSIT", "LAST_MONTH"], within: NOW }], signed: true,
    content: ["DATE", "AMOUNT", "PURPOSE", "PREMISES", "RECEIVED_BY", "LANDLORD"], lastMonthStatements: true,
    text: "Give a signed receipt when you take a security deposit, and a receipt when you take the last month's rent in advance, with the contents the law sets for each." },
  MD: { cite: "Real Prop. § 8-205", read: R, required: [{ methods: ["CASH"], within: NOW }], onRequest: [{}],
    county: { "Anne Arundel": { required: [{ kinds: ["RENT"], notMethods: ["PERSONAL_CHECK", "CASHIERS_CHECK"], within: NOW }], content: ["PERIOD"] } },
    text: "Give a written receipt when the tenant pays in cash or asks for one. If you don't, you owe the tenant $25. In Anne Arundel County, give one for rent paid any way but by check, showing the period it covers." },
  ME: { cite: "14 M.R.S. § 6022", read: R, required: [{ kinds: ["RENT", "DEPOSIT", "LAST_MONTH"], methods: ["CASH"], within: NOW }], signed: true,
    content: ["DATE", "AMOUNT", "PAYER", "PERIOD", "PURPOSE", "RECEIVED_BY"], separateReceipts: true, exemptOwnerOccupiedUnits: 5,
    text: "Hand the tenant a signed receipt when you accept rent or a deposit paid wholly or partly in cash, with a separate receipt for rent and for the deposit. This doesn't apply in a building of 5 or fewer units where you live in one." },
  MN: { cite: "Minn. Stat. § 504B.118, subd. 2", read: R,
    required: [{ methods: ["CASH"], within: { inPerson: NOW, otherwise: { days: 3, business: true } } }],
    text: "Give a written receipt for any cash payment: right away if it's paid in person, otherwise within 3 business days." },
  MP: { cite: "4 CMC §§ 51202, 51203", read: R, cautious: true, required: [{ within: NOW }],
    text: "Give a receipt for every payment if you rent as a business. The Sales Receipt Act requires receipts for sales, and whether it reaches home rentals is for the courts." },
  MT: { cite: "Mont. Code Ann. § 28-1-1111", read: R, onRequest: [{}], signed: true, balance: "ADVISED",
    text: "Give a written, signed receipt for any payment when the tenant asks; the tenant may hold the payment until you agree to sign one. Write any unpaid earlier balance on it: a receipt for later rent is presumed to show earlier rent was paid." },
  ND: { cite: "N.D.C.C. § 9-12-22", read: R, onRequest: [{}],
    text: "Give a written receipt for any payment when the tenant asks." },
  NH: { cite: "RSA 540-A:6, I(b)-(c)", read: R, signed: true,
    required: [{ kinds: ["DEPOSIT", "LAST_MONTH"], notMethods: ["PERSONAL_CHECK", "CASHIERS_CHECK"], within: NOW }],
    content: ["AMOUNT"], depositHeldAt: true,
    text: "Give a signed receipt for a deposit right away, stating the amount and where it will be held, unless it was paid by personal or bank check or by an agency's check." },
  NJ: { cite: "N.J.S.A. 46:8-49.2", read: R, required: [{ methods: ["CASH"], within: NOW }],
    content: ["DATE", "AMOUNT", "PURPOSE", "PAYER", "LANDLORD", "RECEIVED_BY"],
    text: "Give a printed or e-mailed receipt for every cash payment due under the lease. If you don't, the tenant has a defense to an eviction for that month's rent, and you may be fined." },
  NV: { cite: "NRS 118A.250", read: R, onRequest: [{}], signed: true,
    text: "Give a signed receipt for any payment when the tenant asks. The tenant may refuse to pay rent until you do." },
  NY: { cite: "Real Prop. Law § 235-e", read: R, signed: true, keepYears: 3, standingRequest: true,
    required: [{ kinds: ["RENT", "LAST_MONTH"], notMethods: ["PERSONAL_CHECK"], within: { inPerson: NOW, otherwise: { days: 15 } } }],
    onRequest: [{ kinds: ["RENT", "LAST_MONTH"] }],
    content: ["DATE", "AMOUNT", "PREMISES", "PERIOD", "RECEIVED_BY", "RECEIVER_TITLE"],
    text: "Give a signed receipt for rent paid any way but by the tenant's personal check: right away if it's paid in person, otherwise within 15 days. If the tenant asks in writing, give one for personal checks too, for the rest of the tenancy. Keep records of cash receipts for 3 years." },
  OR: { cite: "ORS 90.140(2); ORS 90.300(2)(a)", read: R, required: [{ kinds: ["DEPOSIT", "LAST_MONTH"], within: NOW }], onRequest: [{}],
    content: ["DATE", "AMOUNT", "LANDLORD"],
    text: "Give a receipt for any security deposit, and a written record of any other payment when the tenant asks." },
  PR: { cite: "Civ. Code art. 1129, 1130", read: "2026-12-16", cautious: true, required: [{ within: NOW }], onRequest: [{}], balance: "ADVISED",
    text: "Give a written receipt for every payment. Write any unpaid balance on it: a receipt for the latest payment is presumed to show the earlier ones were paid." },
  TX: { cite: "Tex. Prop. Code § 92.011(b)", read: "2026-11-20", required: [{ kinds: ["RENT", "LAST_MONTH"], methods: ["CASH"], within: NOW }],
    text: "Give a written receipt for rent paid in cash, and record the date and amount in your record book." },
  UT: { cite: "Utah Code § 78B-5-803", read: R, onRequest: [{}], signed: true,
    text: "Give a signed receipt for any payment when the tenant asks; the tenant may hold the payment until you agree to sign one." },
  VA: { cite: "Va. Code § 55.1-1204(J)(1)", read: R, required: [{ kinds: ["RENT", "LAST_MONTH"], methods: ["CASH", "MONEY_ORDER"], within: NOW }],
    text: "Give a written receipt whenever rent is paid in cash or by money order." },
  VI: { cite: "12A V.I.C. § 453", read: "2026-12-16", cautious: true, required: [{ minAmount: 5, within: NOW }], onRequest: [{}],
    content: ["DATE", "AMOUNT", "PURPOSE", "LANDLORD_ADDRESS"], keepYears: 7,
    text: "Offer a receipt for every payment of $5 or more, and give one for smaller payments when asked. It must show what each amount was for, the date, and your legal name and address." },
  WA: { cite: "RCW 59.18.063; RCW 59.18.270", read: R, required: [{ methods: ["CASH"], within: NOW }, { kinds: ["DEPOSIT"], within: NOW }], onRequest: [{}],
    text: "Give a receipt for every cash payment and a written receipt for any security deposit, and a written receipt for any other payment when the tenant asks." },
  WI: { cite: "Wis. Admin. Code § ATCP 134.03(2)", read: R,
    required: [
      { kinds: ["RENT", "LAST_MONTH"], methods: ["CASH"], within: NOW },
      { kinds: ["DEPOSIT"], notMethods: ["PERSONAL_CHECK", "CASHIERS_CHECK"], within: NOW },
    ],
    onRequest: [{ kinds: ["DEPOSIT"] }], content: ["PURPOSE", "AMOUNT"], depositCheckNeedsNote: true,
    text: "Give a written receipt for rent paid in cash and, right away, for a security deposit, stating what it's for and the amount. A deposit check that says what it's for needs no receipt unless the tenant asks." },
};

// No receipt rule for an ordinary tenant payment in the state research. A few
// have one for a narrow case only, given here for the screen that needs it.
const NO_RULE = ["AK", "AL", "AR", "AS", "AZ", "CO", "FL", "GA", "IA", "IL", "IN", "KS", "KY", "LA", "MI", "MO",
  "MS", "NC", "NE", "NM", "OH", "OK", "PA", "RI", "SC", "SD", "TN", "VT", "WV", "WY"];
const NARROW = {
  AR: "While an eviction case with the tenant's defenses is pending, give a written receipt for each rent payment not made by check.",
  FL: "If you accept part of the rent after a 3-day notice, a receipt with the date, the amount and the agreed date and balance due is one of the steps that lets you still file.",
  NM: "While an eviction appeal is pending, give a written receipt right away when the tenant pays you directly and asks.",
  SC: "While an eviction case with the tenant's defenses is pending, give a written receipt for each rent payment not made by check.",
};
const DEFAULT_TEXT = "Give a receipt for every cash payment, and keep a copy.";

function applies(rule, { method, kind, amount }) {
  if (rule.kinds && !rule.kinds.includes(kind)) return false;
  if (rule.methods && !rule.methods.includes(method)) return false;
  if (rule.notMethods && rule.notMethods.includes(method)) return false;
  if (rule.minAmount && amount != null && Number(amount) < rule.minAmount) return false;
  return true;
}

// What the place asks for one payment: required (with the deadline), or owed
// when the tenant asks. `askMethod` is true when the answer turns on how it was
// paid and that isn't recorded.
function receiptDuty(state, { method = null, kind = "RENT", amount = null, county = null } = {}) {
  const place = RULES[state];
  if (!place) return { required: false, onRequest: false, text: DEFAULT_TEXT, narrow: NARROW[state] || null };
  const local = (place.county && county && place.county[county.replace(/ County$/i, "")]) || {};
  const rules = [...(place.required || []), ...(local.required || [])];
  const rule = method ? rules.find((r) => applies(r, { method, kind, amount })) : null;
  const matching = method ? [] : METHODS.map((m) => rules.some((r) => applies(r, { method: m, kind, amount })));
  return {
    required: method ? !!rule : matching.length > 0 && matching.every(Boolean),
    askMethod: !method && matching.some(Boolean) && !matching.every(Boolean),
    within: rule ? rule.within : null,
    onRequest: (place.onRequest || []).some((r) => applies(r, { method, kind, amount })),
    cautious: !!place.cautious,
    // Massachusetts calls for a signature on a deposit's receipt, not last month's rent.
    signed: !!place.signed && !(kind === "LAST_MONTH" && place.lastMonthStatements),
    content: [...new Set([...(place.content || []), ...(local.content || [])])],
    balance: place.balance || null,
    text: place.text,
    cite: place.cite,
  };
}

module.exports = { RULES, NO_RULE, NARROW, METHODS, KINDS, CONTENT, DEFAULT_TEXT, receiptDuty };
