// Security deposit limits measured in months of rent (Taylor approved building
// them state by state, 2026-11-30; backlog item 9). Each place's limit was read
// from its statute first (docs/history.md, 2026-11-30; copies in
// ~/deposit-caps-2026-11-30/). Money is checked against the lowest base rent
// the lease states (its Monthly Rent and every amount in the Rent card's
// table), the cautious reading when a table lowers the rent.
//
// `refuse` is a limit no lawful exception can lift for this lease: saving more
// is refused with the reason and the PDF waits. `warn` is a limit with an
// exception that may fit an ordinary landlord but that the app can't check
// (a small owner, the tenant's history, a negotiated special condition): the
// lease page shows the warning and the amount saves.
//
// What counts toward a limit: the security deposit, every refundable one-time
// fee on the Fees card (money held as security, however it's named), and the
// pet deposit held where the place counts it (`pet: "in"`). Where the law
// allows a pet deposit beside the limit, `pet` is its own limit ({ months },
// { dollars }, { perPet }, or { dollars, months } for the greater of the two)
// with `petWhy`; `pet: "out"` leaves it out with no limit. Last month's rent
// collected up front counts where lastMonthRent.js says so (2026-12-17).

const { lastMonthAmount, countsTowardLimit } = require("./lastMonthRent");

const DAY = 24 * 60 * 60 * 1000;
const ymd = (d) => (d == null ? null : (d instanceof Date ? d.toISOString() : String(d)).slice(0, 10));
const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const MONTH_WORDS = { 1: "one month's rent", 1.5: "one and a half months' rent", 2: "two months' rent", 3: "three months' rent" };
const cents = (n) => Math.round(n * 100) / 100;

// The lowest base rent the lease states.
function lowestRent(lease) {
  const amounts = [lease?.monthlyRent, ...((lease?.facts?.rentChanges === true && Array.isArray(lease?.facts?.rentSchedule)) ? lease.facts.rentSchedule.map((r) => r?.amount) : [])]
    .filter((a) => a !== null && a !== undefined && a !== "")
    .map(Number)
    .filter(Number.isFinite);
  return amounts.length ? Math.min(...amounts) : null;
}

// Fixed term of a year or more; a month-to-month lease; or neither known.
function termOf(lease) {
  if (lease?.leaseType === "MONTH_TO_MONTH") return "periodic";
  if (lease?.leaseType === "FIXED" || lease?.endDate) {
    if (!lease.startDate || !lease.endDate) return "fixed";
    const days = (new Date(lease.endDate) - new Date(lease.startDate)) / DAY;
    return days >= 364 ? "year" : "short";
  }
  return null;
}

function furnished(property) {
  const f = property?.facts?.furnished;
  if (f === true || f === false) return f;
  if ((property?.furnitureItems || []).length > 0) return true;
  return null;
}

// Ages at the lease's start, null for anyone with no date of birth.
function agesAtStart(lease, tenants) {
  const start = lease?.startDate ? new Date(lease.startDate) : new Date();
  return tenants.map((t) => {
    if (!t?.dateOfBirth) return null;
    const b = new Date(t.dateOfBirth);
    let age = start.getUTCFullYear() - b.getUTCFullYear();
    if (start.getUTCMonth() < b.getUTCMonth() || (start.getUTCMonth() === b.getUTCMonth() && start.getUTCDate() < b.getUTCDate())) age -= 1;
    return age;
  });
}

// Each place: ({ lease, property, tenants, prior, rent }) => { refuse, warn,
// why, pet, petWhy } (refuse and warn in months of rent), or null for none.
const CAPS = {
  AK: ({ rent }) => (rent > 2000 ? null : { refuse: 2, why: "Alaska allows no more than two months' rent as a security deposit and prepaid rent together, where the rent is $2,000 a month or less.", pet: { months: 1 }, petWhy: "Alaska allows a separate pet deposit of no more than one month's rent." }),
  AL: () => ({ warn: 1, pet: "in", why: "Alabama allows no more than one month's rent as security, except additional security for pets, changes to the premises or increased liability risks. If the extra is for one of those, list it as additional security in the lease." }),
  AR: () => ({ warn: 2, pet: "in", why: "Arkansas allows no more than two months' rent as a security deposit, however it's labeled (pet and other deposits count). The limit doesn't apply to an owner who, with family and their rental entities, owns five or fewer units and manages them without a paid manager." }),
  AZ: () => ({ refuse: 1.5, pet: "in", why: "Arizona allows no more than one and a half months' rent as security, counting prepaid rent and every refundable deposit." }),
  CA: () => ({ warn: 1, refuse: 2.5, pet: "in", why: "California allows no more than one month's rent as security in addition to the first month's rent, however it's labeled. A landlord who is a natural person (or an LLC of natural persons) owning no more than two rental properties with four units in total may take two months, but not from a service member; a waterbed adds up to half a month." }),
  CO: ({ lease }) =>
    ymd(lease?.startDate) >= "2027-01-01"
      ? { warn: 2, why: "Colorado allows no more than two months' rent as a security deposit. From January 1, 2027 the limit doesn't apply only where you bought the home from the tenant and signed a post-closing occupancy agreement under the purchase contract.", pet: { dollars: 300 }, petWhy: "Colorado allows a separate pet deposit of no more than $300, and it must be refundable." }
      : { refuse: 2, why: "Colorado allows no more than two months' rent as a security deposit.", pet: { dollars: 300 }, petWhy: "Colorado allows a separate pet deposit of no more than $300, and it must be refundable." },
  CT: ({ lease, tenants }) => {
    const ages = agesAtStart(lease, tenants);
    if (ages.some((a) => a != null && a >= 62)) return { refuse: 1, pet: "in", why: "Connecticut allows no more than one month's rent as a security deposit from a tenant 62 or older (two months otherwise). Last month's rent and a pet deposit count; the first month's rent and a key deposit don't." };
    if (ages.some((a) => a == null)) return { refuse: 2, warn: 1, pet: "in", why: "Connecticut allows no more than two months' rent as a security deposit, or one month's rent from a tenant 62 or older. Add each tenant's date of birth so the lease can be checked." };
    return { refuse: 2, pet: "in", why: "Connecticut allows no more than two months' rent as a security deposit. Last month's rent and a pet deposit count; the first month's rent and a key deposit don't. A tenant who turns 62 can ask for the part above one month back." };
  },
  DC: ({ lease }) =>
    ymd(lease?.startDate) > "2026-10-01"
      ? { refuse: 1, why: "D.C. allows a security deposit of no more than the first full month's rent, charged only once.", pet: { months: 0.15 }, petWhy: "For a lease beginning after October 1, 2026, D.C. allows a refundable pet deposit of no more than 15% of the monthly rent, beside the security deposit (none for a service or assistance animal)." }
      : { refuse: 1, pet: "in", why: "D.C. allows no more than the first full month's rent as a security deposit and every other payment held as security together (a pet deposit included), charged only once." },
  DE: ({ lease, property }) => {
    const term = termOf(lease);
    const f = furnished(property);
    const pet = { pet: { months: 1 }, petWhy: "Delaware allows a pet deposit of no more than one month's rent, whatever the lease's length." };
    if (f === true) return pet;
    if (term === "year") return f === false ? { refuse: 1, why: "Delaware allows no more than one month's rent as a security deposit on a lease of a year or more (furnished units excepted), counting any surety bond.", ...pet } : { warn: 1, why: "Delaware allows no more than one month's rent as a security deposit on a lease of a year or more, unless the unit is furnished. Answer the property's furnished question so the lease can be checked.", ...pet };
    if (term === "periodic") return { warn: 1, why: "Delaware limits a month-to-month tenancy's deposit to one month's rent once it has lasted a year: then credit the tenant anything above one month's rent.", ...pet };
    return pet;
  },
  GA: () => ({ refuse: 2, pet: "in", why: "Georgia allows no more than the equivalent of two months' rent as a security deposit. Pet and other refundable deposits count." }),
  GU: () => ({ refuse: 1, why: "Guam allows no more than one month's rent as a security deposit.", pet: { perPet: 500 }, petWhy: "Guam allows a separate pet deposit of no more than $500 a pet." }),
  HI: () => ({ refuse: 1, why: "Hawaii allows no more than one month's rent as a security deposit.", pet: { months: 1 }, petWhy: "Hawaii allows an agreed pet deposit of no more than one month's rent beside it, only when a pet lives in the unit." }),
  IA: () => ({ refuse: 2, pet: "in", why: "Iowa allows no more than two months' rent as a security deposit. A pet deposit counts; rent paid in advance only as rent doesn't." }),
  KS: ({ property }) => {
    const pet = { pet: { months: 0.5 }, petWhy: "Kansas allows a separate pet deposit of no more than half a month's rent, when the lease permits pets." };
    const f = furnished(property);
    if (f === true) return { refuse: 1.5, why: "Kansas allows no more than one and a half months' rent as a security deposit when the lease provides your furniture.", ...pet };
    if (f === false) return { refuse: 1, why: "Kansas allows no more than one month's rent as a security deposit for an unfurnished unit.", ...pet };
    return { refuse: 1.5, warn: 1, why: "Kansas allows no more than one month's rent as a security deposit for an unfurnished unit, or one and a half months' with your furniture. Answer the property's furnished question so the lease can be checked.", ...pet };
  },
  MA: () => ({ refuse: 1, pet: "in", why: "Massachusetts allows a security deposit of no more than the first month's rent, with no extra for pets." }),
  MD: () => ({ refuse: 2, warn: 1, pet: "in", why: "Maryland allows no more than one month's rent as a security deposit, counting last month's rent paid in advance and a pet deposit. Up to two months is allowed only if the tenant qualified for utility assistance through the Department of Human Services, the lease has the tenant pay utilities to you, and you both agree to the amount in writing." }),
  ME: () => ({ refuse: 2, pet: "in", why: "Maine allows no more than two months' rent as a security deposit. Pet, cleaning and other deposits count, and so does a surety bond." }),
  MI: () => ({ refuse: 1.5, pet: "in", why: "Michigan allows no more than one and a half months' rent as a security deposit, counting refundable pet deposits and any required prepaid rent other than the first rental period." }),
  MO: () => ({ refuse: 2, pet: "out", why: "Missouri allows no more than two months' rent as a security deposit. A deposit labeled as a pet deposit doesn't count." }),
  NC: ({ lease }) => {
    const term = termOf(lease);
    if (term === "periodic") return { refuse: 1.5, pet: "in", why: "North Carolina allows no more than one and a half months' rent as a security deposit for a month-to-month tenancy (two months for a longer term), counting a refundable pet deposit." };
    if (term === "year" || term === "short" || term === "fixed") return { refuse: 2, pet: "in", why: "North Carolina allows no more than two months' rent as a security deposit for a term longer than month to month, counting a refundable pet deposit." };
    return { refuse: 2, warn: 1.5, pet: "in", why: "North Carolina allows no more than one and a half months' rent as a security deposit for a month-to-month tenancy, and two months for a longer term. Answer the lease type so the lease can be checked." };
  },
  ND: () => ({ refuse: 2, warn: 1, why: "North Dakota allows no more than one month's rent as a security deposit. Up to two months is allowed only from a tenant with a felony conviction, as an incentive to rent, or one with a judgment for breaking a previous rental agreement.", pet: { dollars: 2500, months: 2 }, petWhy: "North Dakota allows a separate pet deposit of no more than $2,500 or two months' rent, whichever is greater (none for a service or assistance animal)." }),
  NE: () => ({ refuse: 1, why: "Nebraska allows no more than one month's rent as security, however labeled.", pet: { months: 0.25 }, petWhy: "Nebraska allows a separate pet deposit of no more than a quarter of a month's rent." }),
  NH: ({ rent }) => ({ warn: rent != null && rent < 100 ? 100 / rent : 1, pet: "in", why: "New Hampshire allows no more than one month's rent or $100, whichever is greater, counting every payment beyond the monthly rent. The limit doesn't apply to someone renting a single-family home who owns no other rental property, or renting in an owner-occupied building of five units or fewer (except a unit with someone 60 or older)." }),
  NJ: () => ({ warn: 1.5, pet: "in", why: "New Jersey allows no more than one and a half months' rent as security, counting a refundable pet deposit. The limit doesn't apply to an owner-occupied building with no more than two rental units, unless the tenant gives 30 days' written notice invoking it." }),
  NM: ({ lease }) => {
    const term = termOf(lease);
    if (term === "periodic" || term === "short") return { refuse: 1, pet: "in", why: "New Mexico allows no more than one month's rent as a deposit on a lease shorter than a year, month-to-month included, counting a refundable pet deposit. Last month's prepaid rent doesn't count." };
    if (term === "year") return { warn: 1, pet: "in", why: "On a New Mexico annual lease a deposit above one month's rent is allowed, but you must pay the tenant interest on it every year, and the deposit must be reasonable." };
    return { warn: 1, pet: "in", why: "New Mexico allows no more than one month's rent as a deposit on a lease shorter than a year. Answer the lease type and end date so the lease can be checked." };
  },
  NV: () => ({ refuse: 3, pet: "in", why: "Nevada allows no more than three months' rent as security in total, counting every deposit, any surety bond and last month's rent." }),
  NY: ({ lease }) => (lease?.facts?.seasonal === true ? { warn: 1, pet: "in", why: "New York allows no more than one month's rent in deposits and advances together; a seasonal unit has its own rules." } : { refuse: 1, pet: "in", why: "New York allows no more than one month's rent in deposits and advances together, counting a pet deposit and last month's rent." }),
  PA: ({ prior }) => (prior ? { refuse: 1, pet: "in", why: "Pennsylvania allows no more than one month's rent as a deposit in the second and later years of a lease and on any renewal (two months only in the first year), counting a pet deposit." } : { refuse: 2, pet: "in", why: "Pennsylvania allows no more than two months' rent as a deposit in the first year of a lease, counting a pet deposit, and one month's after that and on renewal, so return anything above one month's rent when the second year begins." }),
  RI: () => ({ refuse: 1, pet: "in", why: "Rhode Island allows no more than one month's rent as a security deposit, counting every deposit together. A furniture deposit is separate where the furniture is worth $5,000 or more." }),
  SD: () => ({ warn: 1, pet: "in", why: "South Dakota allows no more than one month's rent as a security deposit, however labeled, unless you and the tenant agree to more because special conditions pose a danger to the premises (a pet, for example). Put that agreement in writing." }),
  VA: () => ({ refuse: 2, pet: "in", why: "Virginia allows no more than two months' rent as a security deposit, counting a pet deposit, and any damage or renter's insurance premiums the tenant pays before the tenancy begins." }),
};

const limitText = (m, rent) => `${MONTH_WORDS[m] || money(m * rent)}${MONTH_WORDS[m] ? ` (${money(m * rent)})` : ""}`;
const list = (parts) => (parts.length <= 2 ? parts.join(" and ") : `${parts.slice(0, -1).join(", ")} and ${parts[parts.length - 1]}`);

// { refuse, warn } messages for this lease's deposits, or nulls.
// `petDeposit` is the pet deposit held; `fees` the lease's Fees card rows;
// `petCount` the tenants' pets (Guam's limit is per pet).
function depositCapProblem({ lease, property, tenants = [], prior = null, petDeposit = null, fees = [], petCount = 0 }) {
  const none = { refuse: null, warn: null };
  const rule = CAPS[property?.state];
  const rent = lowestRent(lease);
  const lastMonth = lastMonthAmount(lease);
  // G.L. c. 186, § 15B(1)(b)(ii): the last month at the same rate as the first (read 2026-12-17).
  if (property?.state === "MA" && lastMonth != null && lease.monthlyRent != null && lastMonth > Number(lease.monthlyRent) + 0.004) {
    return { refuse: `Massachusetts allows last month's rent collected up front to be no more than the first month's rent, ${money(lease.monthlyRent)}.`, warn: null };
  }
  if (!rule || rent == null || rent <= 0) return none;
  const cap = rule({ lease, property, tenants, prior, rent });
  if (!cap) return none;
  const deposit = lease?.securityDepositTaken === false || lease?.securityDepositAmount == null ? 0 : Number(lease.securityDepositAmount);
  const held = (fees || []).filter((f) => f.refundable === true && f.frequency === "ONE_TIME" && f.amount != null && Number(f.amount) > 0);
  const pet = petDeposit == null ? 0 : Number(petDeposit);
  const parts = [];
  if (deposit > 0) parts.push(`security deposit of ${money(deposit)}`);
  for (const f of held) parts.push(`refundable ${f.name} of ${money(f.amount)}`);
  if (cap.pet === "in" && pet > 0) parts.push(`pet deposit of ${money(pet)}`);
  const prepaid = countsTowardLimit(property.state) && lastMonth != null ? lastMonth : 0;
  if (prepaid > 0) parts.push(`last month's rent of ${money(prepaid)}`);
  const total = cents(deposit + held.reduce((n, f) => n + Number(f.amount), 0) + (cap.pet === "in" ? pet : 0) + prepaid);
  const measured = rent !== Number(lease.monthlyRent) ? ` Measured on the lowest rent this lease states, ${money(rent)}.` : "";
  const what = parts.length === 1 ? `This lease's ${parts[0]} is` : `This lease's ${list(parts)} come to ${money(total)},`;
  const over = (m) => m != null && total > cents(m * rent) + 0.004;
  const messages = { refuse: [], warn: [] };
  if (over(cap.refuse)) messages.refuse.push(`${cap.why} ${what} more than ${limitText(cap.refuse, rent)}.${measured}`);
  else if (over(cap.warn)) messages.warn.push(`${cap.why} ${what} more than ${limitText(cap.warn, rent)}.${measured}`);
  // A pet deposit beside the limit has its own, with no exception.
  if (cap.pet && typeof cap.pet === "object" && pet > 0) {
    const p = cap.pet;
    const petLimit = cents(p.perPet != null ? p.perPet * Math.max(1, petCount) : Math.max(p.dollars ?? 0, (p.months ?? 0) * rent));
    if (pet > petLimit + 0.004) messages.refuse.push(`${cap.petWhy} This lease's pet deposit of ${money(pet)} is more than ${money(petLimit)}.`);
  }
  return { refuse: messages.refuse.join(" ") || null, warn: messages.warn.join(" ") || null };
}

module.exports = { depositCapProblem, lowestRent, DEPOSIT_CAP_STATES: Object.keys(CAPS) };
