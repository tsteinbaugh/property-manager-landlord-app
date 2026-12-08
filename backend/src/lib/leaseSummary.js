// The lease's first page money block (docs/pdf-formatting.md, phase 2;
// Taylor, 2026-11-30 and 2026-12-07, "money first"): what the tenant pays each
// month as a breakdown with a total (for each rent period when the Rent card's
// table changes the rent), the one-time fees, what is billed by use, the
// optional charges kept apart from the total, the deposits and the late fee.
// Built from the same data as the clauses that list fees (clauseVariables.js),
// so the two always match.
//
// Nevada (NRS 118A.200(6)-(7), (9)): every rent amount the lease states is one
// figure with every mandatory fee in it, so the block prints only that total
// as the Monthly Rent and lists the charges it includes; the base rent is
// never printed as its own figure (2026-11-30).

const { feeList, storedMonthlyFees, nevadaMonthlyItems, UTILITY_LABELS } = require("./clauseVariables");
const { rentPeriods } = require("./rentSchedule");

const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const longDate = (ymd) => new Date(`${ymd}T00:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
const BILLED = { SUBMETER: "billed each month from this unit's own meter", SHARED_SPLIT: "this unit's share of the building's bill each month" };

// Every required monthly charge on top of the base rent: pet rent, parking,
// storage, the Fees card's required monthly fees and a utility charged back at
// a flat amount (Nevada's list, which is the general one).
function monthlyCharges(src) {
  return nevadaMonthlyItems(src).map((x) => ({ name: cap(x.name), amount: x.amount == null ? null : Number(x.amount), note: x.amountNote || null }));
}

// The structured block; the PDF lays it out. `context` is the lease's variable
// context (for the deposits as the clauses state them).
function moneyBlock({ lease, property, context = {} }) {
  const src = { lease, property };
  const nevada = property?.state === "NV";
  const charges = monthlyCharges(src);
  const known = charges.filter((c) => c.amount != null);
  const unknown = charges.filter((c) => c.amount == null);
  const sum = known.reduce((n, c) => n + c.amount, 0);
  const periods = rentPeriods(lease).map((p) => ({ start: p.start, startText: longDate(p.start), base: p.amount, total: p.amount + sum }));
  const fees = feeList(src) || [];
  const oneTime = fees.filter((x) => x.required && x.frequency !== "MONTHLY" && x.due !== "IF_EVENT").map((x) => ({ name: cap(x.name), amount: x.amount == null ? null : Number(x.amount), note: x.amountNote || null }));
  const optional = fees.filter((x) => !x.required).map((x) => ({ name: cap(x.name), amount: x.amount == null ? null : Number(x.amount), note: x.amountNote || null, monthly: x.frequency === "MONTHLY" }));
  const billed = Object.entries(property?.facts?.utilities || {})
    .filter(([, u]) => u?.whoPays === "CHARGED_BACK" && BILLED[u.method])
    .map(([k, u]) => `${cap(UTILITY_LABELS[k] || k)}, ${BILLED[u.method]}`);
  return {
    nevada,
    periods,
    charges: known,
    unknownCharges: unknown,
    hasCharges: charges.length > 0,
    oneTime,
    optional,
    billed,
    securityDeposit: lease.securityDepositAmount == null ? null : money(lease.securityDepositAmount),
    petDeposit: context.pet_deposit || null,
    lateFee: lease.lateFeeAmount ? `${money(lease.lateFeeAmount)} if the rent is not paid in full within ${lease.lateFeeGraceDays ?? 0} day(s) after it is due` : null,
  };
}

// The block as lines of text, label and value, for the PDF (and tests):
// [{ label, value, strong?, indent?, heading? }].
function moneyLines(block, { rentMark = "" } = {}) {
  const out = [];
  const BLANK = "____________";
  const amountOf = (c) => (c.amount != null ? money(c.amount) : c.note || "amount as stated in this Lease");
  const changes = block.periods.length > 1;
  if (block.nevada) {
    // One figure: the total is the Monthly Rent.
    if (!block.periods.length) out.push({ label: `Monthly Rent${rentMark}`, value: BLANK, strong: true });
    for (const [i, p] of block.periods.entries()) {
      out.push({ label: changes ? `Monthly Rent from ${p.startText}${i === 0 ? " (the start of the Term)" : ""}${rentMark}` : `Monthly Rent${rentMark}`, value: money(p.total), strong: true });
    }
    if (block.charges.length || block.unknownCharges.length) {
      out.push({ label: "The Monthly Rent includes these required monthly charges", heading: true });
      for (const c of [...block.charges, ...block.unknownCharges]) out.push({ label: c.name, value: amountOf(c), indent: true });
    }
  } else {
    const first = block.periods[0];
    // No rent entered yet: the lines print blank, to fill in.
    out.push({ label: "Base rent", value: first ? money(first.base) : BLANK });
    for (const c of [...block.charges, ...block.unknownCharges]) out.push({ label: c.name, value: amountOf(c) });
    const total = !first ? BLANK : block.unknownCharges.length ? `${money(first.total)} plus the charges figured as stated` : money(first.total);
    out.push({ label: block.hasCharges ? "Total monthly payment" : "Total monthly payment (base rent only)", value: total, strong: true });
    if (changes) {
      out.push({ label: "The rent changes during the Term; the total for each period", heading: true });
      for (const [i, p] of block.periods.entries()) {
        out.push({ label: `From ${p.startText}${i === 0 ? " (the start of the Term)" : ""}`, value: block.hasCharges ? `${money(p.total)} (base rent ${money(p.base)})` : money(p.total), indent: true });
      }
    }
  }
  if (block.billed.length) {
    out.push({ label: "Utilities Landlord bills Tenant for each month, by use (not in the total)", heading: true });
    for (const b of block.billed) out.push({ label: b, indent: true });
  }
  if (block.oneTime.length) {
    out.push({ label: "One-time fees", heading: true });
    for (const c of block.oneTime) out.push({ label: c.name, value: amountOf(c), indent: true });
  }
  if (block.securityDeposit || block.petDeposit || block.lateFee) {
    out.push({ label: "Deposits and late fee", heading: true });
    if (block.securityDeposit) out.push({ label: "Security deposit", value: block.securityDeposit, indent: true });
    if (block.petDeposit) out.push({ label: "Pet deposit", value: block.petDeposit, indent: true });
    if (block.lateFee) out.push({ label: "Late fee", value: block.lateFee, indent: true });
  }
  // Last, so nothing after it reads as optional.
  if (block.optional.length) {
    out.push({ label: "Optional charges, only if Tenant chooses them (not in the total)", heading: true });
    for (const c of block.optional) out.push({ label: c.name, value: `${amountOf(c)}${c.monthly && c.amount != null ? " per month" : ""}`, indent: true });
  }
  return out;
}

module.exports = { moneyBlock, moneyLines };
