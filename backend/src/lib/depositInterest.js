// Deposit interest (2026-12-05; research in ~/deposit-interest-research/
// reads.json, each place read from its official text that day). Where the law
// sets interest by a formula, the app works it out from the deposits held and
// the settlement's `interestInputs`; where it depends on the landlord's own
// account, the landlord enters what the bank credited. The figure is offered
// on the Settlement card ("Use this amount"), never applied on its own: the
// landlord's depositInterest is what the settlement counts.
//
// interestInputs: { alreadyPaid, rate (IL), lateMonths: ["YYYY-MM"] (CT) }

const { countsTowardLimit } = require("./lastMonthRent");

const DAY = 86400000;
const toDay = (d) => (d ? new Date(new Date(d).toISOString().slice(0, 10) + "T00:00:00Z") : null);
const cents = (n) => Math.round(Number(n || 0) * 100) / 100;
const daysBetween = (a, b) => Math.max(0, Math.round((b - a) / DAY));
const ym = (d) => d.toISOString().slice(0, 7);

// Md. Code, Real Prop. § 8-203(e): the greater of 1.5% or the 1-year Treasury
// yield on each year's first business day (Treasury's yield-curve data); 3%
// for leases before 2015 (DHCD).
const MD_RATES = { 2015: 1.5, 2016: 1.5, 2017: 1.5, 2018: 1.83, 2019: 2.6, 2020: 1.56, 2021: 1.5, 2022: 1.5, 2023: 4.72, 2024: 4.8, 2025: 4.17, 2026: 3.47 };
// Conn. Gen. Stat. § 47a-21(i): the Banking Commissioner's deposit index for
// each calendar year (portal.ct.gov/dob, updated 12/2025).
const CT_RATES = { 2015: 0.08, 2016: 0.08, 2017: 0.08, 2018: 0.09, 2019: 0.15, 2020: 0.15, 2021: 0.08, 2022: 0.06, 2023: 0.27, 2024: 0.55, 2025: 0.52, 2026: 0.49 };

function yearRate(table, year) {
  if (table[year] != null) return { rate: table[year], known: true };
  const years = Object.keys(table).map(Number);
  const last = Math.max(...years);
  return { rate: table[year > last ? last : Math.min(...years)], known: false };
}

// Each month (first of the month) from `from` up to `to`, as full months only.
function fullMonths(from, to) {
  const out = [];
  let d = new Date(from);
  for (;;) {
    const next = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate()));
    if (next > to) break;
    out.push(d);
    d = next;
  }
  return out;
}

// Places where the interest is the account's own (the landlord enters it).
const ACCOUNT = {
  MA: { text: "Massachusetts: 5% a year, or the lower amount the bank actually paid, from the day the deposit was received. Enter what's owed from your bank's figures.", cite: "G.L. c. 186, § 15B(3)(b)", ceiling: 5 },
  ND: { text: "North Dakota: what the insured account earned. Nothing is owed if the tenant stayed under 9 months.", cite: "N.D.C.C. § 47-16-07.1" },
  NH: { text: "New Hampshire: the bank's regular savings rate, owed only on a deposit held a year or more. Not owed by an owner of only a single-family rental, or of units in an owner-occupied building of 5 units or fewer (unless a tenant is 60 or older).", cite: "RSA 540-A:6" },
  NJ: { text: "New Jersey: whatever the account earned, all of it the tenant's, less what you paid or credited each year. Enter the account's figures.", cite: "N.J.S.A. 46:8-19" },
  NY: { text: "New York: what the bank paid, less a 1%-a-year administrative fee you may keep. An interest-bearing account is required for buildings of 6 or more units.", cite: "Gen. Oblig. Law § 7-103(2-a)" },
  PA: { text: "Pennsylvania: on a deposit over $100, from the second anniversary of the deposit: the bank's interest less a 1%-a-year fee, paid yearly. Enter what's still owed.", cite: "68 P.S. § 250.511b" },
  NM: { text: "New Mexico: owed yearly only under an annual rental agreement with a deposit of more than one month's rent, at the passbook interest the Federal Home Loan Bank Board permitted savings and loan associations in New Mexico. The app has no current figure for that rate; enter what's owed.", cite: "NMSA 1978, § 47-8-18(A)(1)" },
  DC: { text: "D.C.: at least the holding bank's statement savings rate on each January 1 and July 1, owed only when the tenancy lasted 12 months or more. Enter the figure from those rates (the statement lists them).", cite: "14 DCMR §§ 308.7, 311" },
};

// The worked-out interest: { state, amount, explain, warnings, needs, cite } or null.
// deposits: the lease's Deposit rows; settlement: interestInputs; asOf: the end.
function depositInterestEstimate({ state, lease, deposits = [], moveOut, settlement, property, asOf }) {
  const inputs = settlement?.interestInputs || {};
  const paid = cents(inputs.alreadyPaid);
  // Last month's rent earns it only where the law treats it as a deposit (lastMonthRent.js).
  const held = deposits.filter((d) => d.status !== "TRANSFERRED" && (d.type !== "LAST_MONTH" || countsTowardLimit(state)));
  const principal = cents(held.reduce((s, d) => s + Number(d.amountHeld || 0), 0));
  const received = held.map((d) => toDay(d.dateReceived)).filter(Boolean).sort((a, b) => a - b)[0] || null;
  const end = toDay(settlement?.refundPaidOn) || toDay(asOf) || toDay(new Date());
  const out = { state, amount: null, explain: null, warnings: [], needs: [], cite: null, account: false };

  if (ACCOUNT[state]) return { ...out, account: true, explain: ACCOUNT[state].text, cite: ACCOUNT[state].cite, ceilingRate: ACCOUNT[state].ceiling || null };
  if (!["MN", "OH", "MD", "CT", "IL"].includes(state)) return null;
  if (!principal || !received) return { ...out, needs: ["deposit"], explain: "Record the deposits held, with the dates received, to work out the interest." };
  const days = daysBetween(received, end);
  const owed = (gross) => cents(Math.max(0, gross - paid));

  if (state === "MN") {
    // Minn. Stat. § 504B.178 subd. 2: 1% simple, from the first day of the month
    // after the deposit is paid in full to the last day of the month it's returned.
    const from = new Date(Date.UTC(received.getUTCFullYear(), received.getUTCMonth() + 1, 1));
    const to = new Date(Date.UTC(end.getUTCFullYear(), end.getUTCMonth() + 1, 0));
    const gross = (principal * 0.01 * daysBetween(from, to)) / 365;
    const amount = gross < 1 ? 0 : owed(gross);
    return { ...out, cite: "Minn. Stat. § 504B.178, subd. 2", amount, explain: `1% simple interest a year on $${principal.toFixed(2)}, from ${from.toISOString().slice(0, 10)} through ${to.toISOString().slice(0, 10)}${gross < 1 ? "; under $1 isn't owed" : ""}${paid ? `, less $${paid.toFixed(2)} already paid` : ""}.` };
  }

  if (state === "OH") {
    // R.C. 5321.16(A): 5% a year on the part above $50 or one month's rent,
    // whichever is greater, if the tenant stays 6 months or more; paid yearly.
    const rent = Number(lease?.monthlyRent || 0);
    const base = cents(Math.max(0, principal - Math.max(50, rent)));
    const start = toDay(lease?.startDate);
    const left = toDay(moveOut?.movedOutOn) || end;
    if (start && fullMonths(start, left).length < 6) return { ...out, cite: "R.C. 5321.16(A)", amount: 0, explain: "None: Ohio's interest is owed only when the tenant stays 6 months or more." };
    const gross = (base * 0.05 * days) / 365;
    return { ...out, cite: "R.C. 5321.16(A)", amount: owed(gross), explain: `5% a year on $${base.toFixed(2)} (the deposit above $50 or one month's rent, whichever is greater) for ${days} days${paid ? `, less $${paid.toFixed(2)} already paid` : ""}. Ohio has it paid every year.` };
  }

  if (state === "MD") {
    // § 8-203(e): simple, at monthly intervals, none for a partial month; only on
    // a deposit of $50 or more held at least 6 months.
    if (principal < 50) return { ...out, cite: "Md. Code, Real Prop. § 8-203(e)", amount: 0, explain: "None: Maryland's interest is owed only on a deposit of $50 or more." };
    const months = fullMonths(received, end);
    if (months.length < 6) return { ...out, cite: "Md. Code, Real Prop. § 8-203(e)", amount: 0, explain: "None: Maryland's interest is owed only on a deposit held at least 6 months." };
    const pre2015 = toDay(lease?.startDate) && toDay(lease.startDate) < new Date("2015-01-01T00:00:00Z");
    let gross = 0;
    const unknown = new Set();
    for (const m of months) {
      const y = m.getUTCFullYear();
      let rate = 3;
      if (!pre2015) {
        const r = yearRate(MD_RATES, y);
        if (!r.known) unknown.add(y);
        rate = r.rate;
      }
      gross += (principal * rate) / 100 / 12;
    }
    const warnings = unknown.size ? [`No Maryland rate is stored for ${[...unknown].join(", ")}; the nearest year's was used. Check DHCD's calculator.`] : [];
    return { ...out, cite: "Md. Code, Real Prop. § 8-203(e)", amount: owed(gross), warnings, explain: `Simple interest on $${principal.toFixed(2)} for ${months.length} full months, at ${pre2015 ? "3% (a lease from before 2015)" : "each year's rate (the greater of 1.5% or that year's 1-year Treasury yield)"}${paid ? `, less $${paid.toFixed(2)} already paid` : ""}.` };
  }

  if (state === "CT") {
    // § 47a-21(i): at least each calendar year's deposit index, compounded once a
    // year; no interest for a month the rent was more than 10 days late with no
    // late charge imposed.
    const late = new Set(inputs.lateMonths || []);
    let balance = principal;
    let yearInterest = 0;
    let gross = 0;
    const unknown = new Set();
    const months = fullMonths(received, end);
    months.forEach((m, i) => {
      const r = yearRate(CT_RATES, m.getUTCFullYear());
      if (!r.known) unknown.add(m.getUTCFullYear());
      if (!late.has(ym(m))) yearInterest += (balance * r.rate) / 100 / 12;
      if ((i + 1) % 12 === 0) {
        balance += yearInterest;
        gross += yearInterest;
        yearInterest = 0;
      }
    });
    gross += yearInterest;
    const warnings = unknown.size ? [`No Connecticut deposit index is stored for ${[...unknown].join(", ")}; the nearest year's was used. Check the Department of Banking's rates.`] : [];
    return { ...out, cite: "Conn. Gen. Stat. § 47a-21(i)", amount: owed(gross), warnings, explain: `At least the Banking Commissioner's deposit index for each year on $${principal.toFixed(2)}, compounded each anniversary, for ${months.length} full months${late.size ? `, without the ${late.size} month(s) rent was more than 10 days late with no late charge` : ""}${paid ? `, less $${paid.toFixed(2)} already paid or credited` : ""}. Connecticut has it paid or credited on each anniversary.` };
  }

  // IL: 765 ILCS 715/2: 25 or more units, a deposit held more than 6 months, at
  // the rate the largest Illinois commercial bank paid on passbook savings on
  // December 31 before the lease began (no agency publishes it).
  const units = property?.facts?.propertyType === "SINGLE_FAMILY" ? 1 : property?.facts?.unitsInBuilding;
  if (typeof units === "number" && units < 25) return { ...out, cite: "765 ILCS 715/2", amount: 0, explain: "None under state law: Illinois' interest rule covers buildings or complexes of 25 or more units. A city ordinance may still require it." };
  if (fullMonths(received, end).length < 6) return { ...out, cite: "765 ILCS 715/2", amount: 0, explain: "None: Illinois' interest is owed only on a deposit held more than 6 months." };
  const rate = Number(inputs.rate);
  if (!(rate >= 0) || inputs.rate == null || inputs.rate === "") return { ...out, cite: "765 ILCS 715/2", needs: ["rate"], explain: "Enter the rate the largest commercial bank with its main office in Illinois paid on minimum-deposit passbook savings on December 31 before the lease began; no state agency publishes it." };
  const gross = (principal * rate) / 100 * (days / 365);
  return { ...out, cite: "765 ILCS 715/2", amount: owed(gross), explain: `${rate}% a year on $${principal.toFixed(2)} for ${days} days${paid ? `, less $${paid.toFixed(2)} already paid` : ""}. Interest of $5 or more is paid within 30 days after each 12 months.` };
}

// Clean a save of interestInputs; returns { inputs } or { error }.
function normalizeInterestInputs(body = {}, current = {}) {
  const inputs = { ...current };
  if (body.alreadyPaid !== undefined) {
    if (body.alreadyPaid === null || body.alreadyPaid === "") delete inputs.alreadyPaid;
    else if (!(Number(body.alreadyPaid) >= 0)) return { error: "Interest already paid must be $0 or more." };
    else inputs.alreadyPaid = cents(body.alreadyPaid);
  }
  if (body.rate !== undefined) {
    if (body.rate === null || body.rate === "") delete inputs.rate;
    else if (!(Number(body.rate) >= 0 && Number(body.rate) < 100)) return { error: "The rate must be a percentage from 0 to 100." };
    else inputs.rate = Number(body.rate);
  }
  if (body.lateMonths !== undefined) {
    const list = Array.isArray(body.lateMonths) ? body.lateMonths : [];
    if (list.some((m) => !/^\d{4}-(0[1-9]|1[0-2])$/.test(m))) return { error: "Late months are written YYYY-MM." };
    inputs.lateMonths = [...new Set(list)].sort();
  }
  return { inputs };
}

module.exports = { depositInterestEstimate, normalizeInterestInputs, MD_RATES, CT_RATES };
