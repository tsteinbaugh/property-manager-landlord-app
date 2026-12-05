// A one-time fee due at or before the start of a tenancy, in the places that
// allow nothing then but rent, the deposit and a short list (2026-12-04). Pet
// fees are checked first in petFees.js; a refundable fee is security, counted
// toward the deposit limit (depositCaps.js). Each list was read from the
// statute itself on 2026-12-04:
//   NY Real Prop. Law 238-a(1)(a); CT Gen. Stat. 47a-4d(b); MA G.L. c. 186,
//   15B(1)(b); HI HRS 521-44(b); GU 21 GCA 48201(a); ME 14 M.R.S. 6022-A(1).
// `allowed` names the fees the statute lets through, by the fee's name.
// `anyTime` is a fee barred whenever it's charged (Connecticut's move-in and
// move-out fees).

const SCREENING = /\b(background|credit|screening)\b/i;
const MOVE_FEE = /\bmove[- ]?(in|out)\b.*\bfee\b/i;

const UPFRONT_FEE_RULES = {
  NY: { allowed: SCREENING, why: "New York bars any fee at or before the start of a tenancy other than background and credit checks (Real Prop. Law § 238-a(1)(a))." },
  CT: { allowed: SCREENING, why: "Connecticut bars any fee at or before the start of a tenancy other than the security deposit, the first month's rent, a key or special-equipment deposit and the screening report fee (Gen. Stat. § 47a-4d(b))." },
  MA: { allowed: /\b(lock|locks|key|keys)\b/i, why: "Massachusetts allows only the first and last month's rent, a security deposit of no more than the first month's rent and the cost of a lock and key at or before the start of a tenancy (G.L. c. 186, § 15B(1)(b))." },
  HI: { allowed: null, why: "Hawaii allows only the first month's rent and the security deposit at the beginning of a rental agreement (HRS § 521-44(b))." },
  GU: { allowed: null, why: "Guam allows only the first month's rent and the security deposit when a lease begins (21 GCA § 48201(a))." },
  ME: { allowed: null, why: "Maine allows only the first full month's rent, the security deposit and properly disclosed recurring fees when a tenancy begins (14 M.R.S. § 6022-A(1))." },
};

const ANY_TIME = {
  CT: { name: MOVE_FEE, why: "Connecticut bars a move-in or move-out fee (Gen. Stat. § 47a-4d(b))." },
};

const atStartDue = (due) => due === "SIGNING" || due === "MOVE_IN";

// A Fees card fee against these rules: { refuse }, { warn } or null.
function feeUpfrontProblem(fee, state) {
  if (!fee || fee.frequency !== "ONE_TIME" || fee.refundable === true) return null;
  const any = ANY_TIME[state];
  if (any && any.name.test(fee.name || "")) return { refuse: `${any.why} Remove it.` };
  const rule = UPFRONT_FEE_RULES[state];
  if (!rule || !atStartDue(fee.due)) return null;
  if (rule.allowed && rule.allowed.test(fee.name || "")) return null;
  if (fee.refundable === false) return { refuse: `${rule.why} Remove the fee, or make it refundable (it then counts toward the deposit limit).` };
  return { warn: `${rule.why} Say whether it's refundable: a nonrefundable fee can't be due then.` };
}

module.exports = { UPFRONT_FEE_RULES, feeUpfrontProblem };
