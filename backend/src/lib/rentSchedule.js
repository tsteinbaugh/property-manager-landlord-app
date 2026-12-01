// Variable rent (Taylor, 2026-11-29): "Does the rent change during the
// lease?" on the Rent card, and a table of the changes (`rentSchedule` in the
// lease's facts: [{ start: "YYYY-MM-DD", amount }]). The first period is the
// lease's own start date and Monthly Rent; each row is a later change. The
// table prints in the lease, Rent Tracker follows it, and fixed rules here
// check it against each state's limits (only Colorado so far, read from the
// official 2026 C.R.S. on 2026-11-29).

// Where the Rent card asks about rent changes: each place joins once its law
// is read (Taylor, 2026-11-29: one at a time).
// Not here, and why (2026-11-29): Iowa (Iowa Code § 562A.13(5): no increase
// takes effect before the agreement expires) and Washington (RCW
// 59.18.140(3)(a)) and New Mexico (NMSA 1978, § 47-8-15(F) may be the only
// way to raise rent; for the courts, and no wording works under that reading).
const RENT_TABLE_STATES = ["CO", "KY", "WV", "NH", "DE", "MI", "PA", "IN", "GA", "AR", "NY", "MA", "ME", "VT", "MD", "OR", "CA", "DC", "AK", "HI", "MT", "SD", "TN",
  "LA", "MS", "PR", "GU", "VI", "AS", "WY", "KS", "MN", "NE", "TX", "NJ", "AZ", "FL", "SC", "NC", "AL", "UT", "IL", "MO", "OK", "WI",
  "CT", "ID", "NV", "ND", "OH", "RI", "VA", "MP"];
// The last eight were re-read on their official sites 2026-11-30 (Conn. Gen.
// Stat. § 47a-4e and the 2026 Supplement; Idaho Code §§ 55-304 to 55-306; NRS
// 118A.200 and 118A.300; N.D.C.C. §§ 47-16-02.1 and 47-16-07; R.C. 5321.01
// and 5321.02; R.I. Gen. Laws §§ 34-18-15 and 34-18-16.1; Va. Code §§
// 55.1-1204 and 55.1-1204.1; 4 CMC §§ 5142 and 5143). None caps the amount or
// how often a scheduled rent may rise; each place's notice is the clause's
// promise. The Northern Mariana Islands' price freeze needs emergency data the
// app doesn't hold (the clause defers an increase that falls in one).


const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10));
const asDate = (s) => new Date(`${ymd(s)}T00:00:00Z`);
const addMonths = (s, n) => {
  const d = asDate(s);
  return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + n, d.getUTCDate()));
};
const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const ordinal = (n) => `${n}${n % 10 === 1 && n !== 11 ? "st" : n % 10 === 2 && n !== 12 ? "nd" : n % 10 === 3 && n !== 13 ? "rd" : "th"}`;
const longDate = (s) => asDate(s).toLocaleDateString("en-US", { month: "long", day: "numeric", year: "numeric", timeZone: "UTC" });

// The changes the landlord entered, in date order (only when the answer is Yes).
function scheduleRows(lease) {
  const f = lease?.facts || {};
  if (f.rentChanges !== true || !Array.isArray(f.rentSchedule)) return [];
  return f.rentSchedule
    .filter((r) => r && r.start && r.amount != null)
    .map((r) => ({ start: ymd(r.start), amount: Number(r.amount) }))
    .sort((a, b) => a.start.localeCompare(b.start));
}

// Every rent period: the lease's start and Monthly Rent, then each change.
function rentPeriods(lease) {
  if (!lease?.startDate || lease.monthlyRent == null) return [];
  return [{ start: ymd(lease.startDate), amount: Number(lease.monthlyRent) }, ...scheduleRows(lease)];
}

// The Monthly Rent in effect on a date.
function rentOn(lease, date) {
  const day = ymd(date);
  let amount = lease?.monthlyRent == null ? null : Number(lease.monthlyRent);
  for (const p of rentPeriods(lease)) if (p.start <= day) amount = p.amount;
  return amount;
}

// The lease text: "from January 1, 2027 (the start of the Term), $1,400.00;
// from July 1, 2028, $1,450.00". Null until at least one change is entered.
function scheduleText(lease) {
  const periods = rentPeriods(lease);
  if (periods.length < 2) return null;
  return periods.map((p, i) => `from ${longDate(p.start)}${i === 0 ? " (the start of the Term)" : ""}, ${money(p.amount)}`).join("; ");
}

// The dates the rent goes up, in this lease and (for a renewal) the earlier
// lease at the same property with the same tenant.
function increaseDates(lease, prior) {
  const out = [];
  if (prior) {
    const pp = rentPeriods(prior);
    for (let i = 1; i < pp.length; i++) if (pp[i].amount > pp[i - 1].amount) out.push(pp[i].start);
    const last = pp.length ? pp[pp.length - 1].amount : null;
    if (last != null && Number(lease.monthlyRent) > last) out.push(ymd(lease.startDate));
  }
  const p = rentPeriods(lease);
  for (let i = 1; i < p.length; i++) if (p[i].amount > p[i - 1].amount) out.push(p[i].start);
  return out.sort();
}

// Oregon's maximum increase for each calendar year, as the Department of
// Administrative Services publishes it by September 30 (ORS 90.324; read on
// oregon.gov/das 2026-11-29). A year not yet published uses the law's own
// ceiling, 10%, which no year can exceed; add each year as it's published.
const OR_MAX_PERCENT = { 2026: 9.5, 2027: 10 };

// ORS 90.323(2) (read on oregonlegislature.gov 2026-11-29): outside a
// week-to-week tenancy, no increase in the first year after the tenancy
// begins, none more than once in any 12-month period, and none above the
// year's maximum unless the first certificate of occupancy is less than 15
// years old (ORS 90.323(5)(a)); the 90-day notice is the clause's promise.
function oregonProblems(lease, prior) {
  const out = [];
  const tenancyStart = ymd(prior?.startDate || lease.startDate);
  const ups = increaseDates(lease, prior);
  for (const d of ups) {
    if (asDate(d) < addMonths(tenancyStart, 12)) {
      out.push(`Oregon doesn't allow a rent increase during the first year after the tenancy begins (ORS 90.323), so the increase on ${longDate(d)} is too early: the first can be on ${longDate(ymd(addMonths(tenancyStart, 12)))}.`);
    }
  }
  for (let i = 1; i < ups.length; i++) {
    if (asDate(ups[i]) < addMonths(ups[i - 1], 12)) {
      out.push(`Oregon allows at most one rent increase in any 12 months (ORS 90.323). The increases on ${longDate(ups[i - 1])} and ${longDate(ups[i])} are less than 12 months apart.`);
    }
  }
  const built = Number(lease.property?.yearBuilt) || null;
  const periods = rentPeriods(lease);
  for (let i = 1; i < periods.length; i++) {
    const { start, amount } = periods[i];
    const before = periods[i - 1].amount;
    const year = asDate(start).getUTCFullYear();
    // Built within the last 14 years: the certificate of occupancy is surely
    // less than 15 years old, so the cap doesn't apply. Otherwise it does.
    if (built && year - built <= 13) continue;
    const max = OR_MAX_PERCENT[year] ?? 10;
    const top = Math.floor(before * (1 + max / 100) * 100) / 100;
    if (amount > top) {
      out.push(`Oregon caps a rent increase at ${max}% for ${year} (ORS 90.323 and 90.324), unless the building's first certificate of occupancy is less than 15 years old. The rent from ${longDate(start)} can be at most ${money(top)}.${OR_MAX_PERCENT[year] == null ? " That's the law's ceiling: the state publishes each year's figure by the September before, and it may be lower." : ""}`);
    }
  }
  return out;
}

// Civ. Code § 1947.12(a) (read on leginfo.legislature.ca.gov in Chrome
// 2026-11-29): over any 12 months, no increase of more than 5% plus the
// regional cost of living, or 10%, whichever is lower, of the lowest rent in
// the 12 months before it, and no more than two increments for the same
// tenant. Exempt (§ 1947.12(d)): a certificate of occupancy within the last
// 15 years (a building built within the last 14 years here), or a lease
// carrying the exemption notice.
//
// The cost of living (§ 1947.12(g)(1) and (3), read 2026-11-30): the CPI-U for
// the property's metro area as BLS publishes it (Los Angeles and Orange
// counties; Riverside and San Bernardino; San Diego; Alameda, Contra Costa,
// Marin, San Francisco and San Mateo), elsewhere the California CPI from the
// Department of Industrial Relations. An increase taking effect on or after
// August 1 uses the change from April of the year before to April of that
// year; before August 1, the year before's change. March is used where no
// April figure is published (Riverside and San Diego), rounded to a tenth of a
// percent. Read 2026-11-30 from the BLS API (CUURS49ASA0, S49BSA0, S49CSA0,
// S49ESA0) and DIR's EntireCCPI.PDF. Each year, add the new April figure (BLS
// publishes it in May): CA_COST_OF_LIVING[year] covers increases from August 1
// of that year to July 31 of the next. A year not yet published uses 10%.
const CA_COST_OF_LIVING = {
  2023: { LA: 3.8, SF: 4.2, RIVERSIDE: 4.6, SAN_DIEGO: 5.3, STATE: 4.2 },
  2024: { LA: 3.9, SF: 3.8, RIVERSIDE: 4.3, SAN_DIEGO: 3.6, STATE: 3.8 },
  2025: { LA: 3.0, SF: 1.3, RIVERSIDE: 2.5, SAN_DIEGO: 3.8, STATE: 2.7 },
  2026: { LA: 3.7, SF: 3.8, RIVERSIDE: 3.1, SAN_DIEGO: 3.2, STATE: 3.6 },
};
const CA_REGION_COUNTIES = {
  LA: ["los angeles", "orange"],
  RIVERSIDE: ["riverside", "san bernardino"],
  SAN_DIEGO: ["san diego"],
  SF: ["alameda", "contra costa", "marin", "san francisco", "san mateo"],
};
const CA_REGION_NAME = { LA: "Los Angeles-Long Beach-Anaheim", RIVERSIDE: "Riverside-San Bernardino-Ontario", SAN_DIEGO: "San Diego-Carlsbad", SF: "San Francisco-Oakland-Hayward", STATE: "California" };

function californiaRegion(county) {
  if (!county) return null;
  const c = String(county).trim().toLowerCase().replace(/\s+county$/, "");
  return Object.keys(CA_REGION_COUNTIES).find((r) => CA_REGION_COUNTIES[r].includes(c)) || "STATE";
}

// The cap for an increase taking effect on `d`: { percent, cpi, region, year }, cpi null when not yet published.
function californiaCap(d, county) {
  const date = asDate(d);
  const year = date.getUTCMonth() >= 7 ? date.getUTCFullYear() : date.getUTCFullYear() - 1;
  const region = californiaRegion(county);
  const cpi = region ? CA_COST_OF_LIVING[year]?.[region] ?? null : null;
  return { percent: cpi == null ? 10 : Math.min(5 + cpi, 10), cpi, region, year };
}

function californiaProblems(lease, prior) {
  const out = [];
  const built = Number(lease.property?.yearBuilt) || null;
  const exemptNotice = (lease.leaseClauses || []).some((c) => c.sourceTemplateId === "tpa-exemption-notice-ca");
  const periods = [...(prior ? rentPeriods(prior) : []), ...rentPeriods(lease)].sort((a, b) => a.start.localeCompare(b.start));
  const ups = increaseDates(lease, prior);
  for (let i = 2; i < ups.length; i++) {
    if (asDate(ups[i]) < addMonths(ups[i - 2], 12)) {
      out.push(`California allows at most two rent increases in any 12 months for the same tenant (Civ. Code § 1947.12). The increases on ${longDate(ups[i - 2])}, ${longDate(ups[i - 1])} and ${longDate(ups[i])} are three within 12 months.`);
    }
  }
  if (exemptNotice) return out;
  for (const d of ups) {
    if (built && asDate(d).getUTCFullYear() - built <= 13) continue;
    const from = ymd(addMonths(d, -12));
    const inWindow = periods.filter((p, i) => p.start < d && (periods[i + 1]?.start ?? "9999") > from).map((p) => p.amount);
    if (!inWindow.length) continue;
    const cap = californiaCap(d, lease.property?.facts?.county);
    const top = Math.floor(Math.min(...inWindow) * (1 + cap.percent / 100) * 100) / 100;
    const amount = periods.filter((p) => p.start <= d).pop().amount;
    if (amount > top) {
      const lead = "California caps rent increases over any 12 months at 5% plus the regional cost of living, or 10%, whichever is lower, of the lowest rent in the 12 months before (Civ. Code § 1947.12), unless the property is exempt.";
      if (cap.cpi != null) {
        out.push(`${lead} For an increase on ${longDate(d)}, the ${CA_REGION_NAME[cap.region]} cost of living rose ${cap.cpi.toFixed(1)}%, so the cap is ${Number(cap.percent.toFixed(1))}%: the rent from ${longDate(d)} can be at most ${money(top)}.`);
      } else if (!cap.region) {
        out.push(`${lead} Even at 10%, the rent from ${longDate(d)} can be at most ${money(top)}. Enter the property's county to check its regional figure, which may allow less.`);
      } else {
        out.push(`${lead} The cost of living for an increase on ${longDate(d)} isn't published yet (it's the change to April ${cap.year}), so this checks the 10% ceiling: the rent from ${longDate(d)} can be at most ${money(top)}, and the year's figure may allow less.`);
      }
    }
  }
  return out;
}

// Emergency price rules that limit, or may limit, a rent increase while a
// declared emergency lasts (Variable rent, what's left (6), 2026-11-30). They
// turn on events the app doesn't know about, so the Rent card shows a reminder
// with the place's education row instead of checking the table. Each row was
// read for the rule; whether a step a signed lease set counts is for the courts.
const EMERGENCY_RENT_EDUCATION = {
  AL: "edu-disaster-duties-al", AR: "edu-rent-control-ar", AS: "edu-rent-control-as", CA: "edu-disaster-rent-limits-ca", CO: "edu-disaster-duties-co", CT: "edu-disaster-casualty-ct",
  DC: "edu-no-disaster-tenancy-rule-dc", FL: "edu-disaster-duties-fl", GU: "edu-rent-control-gu", HI: "edu-emergency-rent-freeze-hi", KS: "edu-disaster-duties-ks",
  KY: "edu-no-disaster-tenancy-rule-ky", LA: "edu-disaster-tenancy-la", ME: "edu-rent-increase-notice-me", MP: "edu-rent-control-mp", MS: "edu-no-rent-control-ms",
  NC: "edu-disaster-duties-nc", NJ: "edu-disaster-duties-nj", NY: "edu-no-disaster-tenancy-rule-ny", OK: "edu-disaster-duties-ok", PR: "edu-no-rent-control-pr",
  RI: "edu-no-rent-control-ri", SC: "edu-disaster-duties-sc", TX: "edu-disaster-duties-tx", UT: "edu-disaster-duties-ut", VA: "edu-disaster-duties-va",
  VI: "edu-emergency-rent-pricing-vi", WI: "edu-rent-control-wi", WV: "edu-disaster-rent-limits-wv",
};

// Reminders for the Rent card (never a problem: they don't hold the PDF).
function scheduleNotes(lease, state) {
  if (scheduleRows(lease).length === 0 || !EMERGENCY_RENT_EDUCATION[state]) return [];
  const row = require("./clauseAbout").educationRow(state, EMERGENCY_RENT_EDUCATION[state]);
  return [
    {
      text: "If an emergency or disaster is declared where the property is, emergency price rules may limit a rent increase that takes effect while it lasts, and whether a change written into a signed lease counts is for the courts. Check before charging a change in this table during one.",
      education: row,
    },
  ];
}

// What's wrong with the table, in plain words; empty when it's fine.
function scheduleProblems(lease, state, prior = null) {
  const rows = scheduleRows(lease);
  if (rows.length === 0) return [];
  const problems = [];
  const start = ymd(lease.startDate);
  const end = ymd(lease.endDate);
  const seen = new Set();
  for (const r of rows) {
    if (r.start <= start) problems.push(`The change on ${longDate(r.start)} must come after the lease's start date, ${longDate(start)}.`);
    if (end && r.start > end) problems.push(`The change on ${longDate(r.start)} is after the lease ends, ${longDate(end)}.`);
    if (seen.has(r.start)) problems.push(`There are two changes on ${longDate(r.start)}.`);
    if (!(r.amount > 0)) problems.push(`The rent from ${longDate(r.start)} must be more than $0.`);
    // 9 V.S.A. § 4455(b): an increase takes effect on the first day of a
    // rental period, which starts on the rent due day.
    const dueDay = lease.rentDueDay || 1;
    // D.C. Code § 42-3509.04(b): an increase takes effect on a day rent is
    // normally paid.
    if (state === "DC" && asDate(r.start).getUTCDate() !== dueDay) {
      problems.push(`In D.C. a rent increase takes effect on a day rent is normally paid (D.C. Code § 42-3509.04), so the change on ${longDate(r.start)} needs to be on the ${ordinal(dueDay)}, the day rent is due.`);
    }
    if (state === "VT" && asDate(r.start).getUTCDate() !== dueDay) {
      problems.push(`In Vermont a rent change takes effect on the first day of a rental period (9 V.S.A. § 4455), so the change on ${longDate(r.start)} needs to be on the ${ordinal(dueDay)}, the day rent is due.`);
    }
    seen.add(r.start);
  }
  if (state === "CO") {
    // C.R.S. § 38-12-702(1): no more than one increase in any twelve-month
    // period of consecutive occupancy, for any kind of tenancy.
    const ups = increaseDates(lease, prior);
    for (let i = 1; i < ups.length; i++) {
      if (asDate(ups[i]) < addMonths(ups[i - 1], 12)) {
        problems.push(`Colorado allows at most one rent increase in any 12 months of a tenant's stay (C.R.S. § 38-12-702). The increases on ${longDate(ups[i - 1])} and ${longDate(ups[i])} are less than 12 months apart.`);
      }
    }
    // C.R.S. § 6-1-737(4)(b): no required amount may rise more than 2% over a
    // rental agreement of one year or less. Whether rent counts as an
    // "amount" there is for the courts; the app keeps to the cautious reading.
    // An open-ended lease is treated as one year or less.
    const oneYearOrLess = !end || asDate(end) <= addMonths(start, 12);
    const top = Math.max(...rows.map((r) => r.amount));
    const cap = Math.floor(Number(lease.monthlyRent) * 1.02 * 100) / 100;
    if (oneYearOrLess && top > cap) {
      problems.push(`In a Colorado lease of one year or less, an amount the tenant must pay can't go up more than 2% over the lease (C.R.S. § 6-1-737(4)(b)). Whether that includes rent is for the courts, so the app keeps to it: the most this lease's rent can reach is ${money(cap)}.`);
    }
  }
  if (state === "OR") problems.push(...oregonProblems(lease, prior));
  // D.C. Code § 42-3502.08(e): no rent adjustment in a rent-stabilized unit
  // during a written lease that sets the rent for its term. Whether steps the
  // lease itself sets are allowed is for the courts, so a stabilized unit
  // can't use the table; the answer has to be known first.
  if (state === "DC") {
    const programs = lease.property?.facts?.programHousing;
    if (!Array.isArray(programs) || programs.length === 0) {
      problems.push(`In D.C., answer the property's "Is this unit in any of these programs?" first: a rent-stabilized unit can't list rent changes here (D.C. Code § 42-3502.08).`);
    } else if (programs.includes("RENT_CONTROLLED")) {
      problems.push(`This is a rent-stabilized D.C. unit. D.C. law allows no rent adjustment during a written lease that sets the rent for its term (D.C. Code § 42-3502.08), and whether steps written into the lease are allowed is for the courts, so a stabilized unit can't list rent changes here. Raise the rent at renewal under the Rent Stabilization Program's rules instead.`);
    }
  }
  if (state === "CA") problems.push(...californiaProblems(lease, prior));
  return [...new Set(problems)];
}

module.exports = { RENT_TABLE_STATES, EMERGENCY_RENT_EDUCATION, scheduleNotes, californiaCap, scheduleRows, rentPeriods, rentOn, scheduleText, scheduleProblems, increaseDates };
