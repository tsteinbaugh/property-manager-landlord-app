const { depositCapProblem, lowestRent, DEPOSIT_CAP_STATES } = require("./depositCaps");

// Security deposit limits, each read from its statute (2026-11-30).
describe("security deposit limits in months of rent", () => {
  const check = (state, amount, lease = {}, property = {}, tenants = [], prior = null, more = {}) =>
    depositCapProblem({ lease: { monthlyRent: "1000.00", startDate: "2026-06-01", endDate: "2027-05-31", leaseType: "FIXED", securityDepositTaken: true, securityDepositAmount: amount, facts: {}, ...lease }, property: { state, facts: {}, ...property }, tenants, prior, ...more });

  it("covers the places read", () => {
    expect(DEPOSIT_CAP_STATES).toEqual(expect.arrayContaining(["CO", "GA", "NV", "MA", "PA", "NY", "NC", "DC"]));
    expect(DEPOSIT_CAP_STATES).toHaveLength(31);
    expect(DEPOSIT_CAP_STATES).not.toContain("TX");
  });

  it("counts refundable fees and, where the place counts it, the pet deposit", () => {
    const fees = [{ name: "cleaning deposit", amount: "300.00", frequency: "ONE_TIME", refundable: true }, { name: "admin fee", amount: "200.00", frequency: "ONE_TIME", refundable: false }];
    const ga = check("GA", 1800, {}, {}, [], null, { fees, petDeposit: 1 });
    expect(ga.refuse).toMatch(/security deposit of \$1,800\.00, refundable cleaning deposit of \$300\.00 and pet deposit of \$1\.00 come to \$2,101\.00, more than two months' rent/);
    expect(check("GA", 1700, {}, {}, [], null, { fees }).refuse).toBeNull();
    // Missouri leaves a pet deposit out.
    expect(check("MO", 2000, {}, {}, [], null, { petDeposit: 500 })).toEqual({ refuse: null, warn: null });
    // A fee alone, with no security deposit.
    expect(check("MA", null, {}, {}, [], null, { fees: [{ name: "key deposit", amount: "1500.00", frequency: "ONE_TIME", refundable: true }] }).refuse).toMatch(/refundable key deposit of \$1,500\.00 is more than one month's rent/);
  });

  it("holds a pet deposit beside the limit to its own", () => {
    expect(check("CO", 2000, {}, {}, [], null, { petDeposit: 300 })).toEqual({ refuse: null, warn: null });
    expect(check("CO", 2000, {}, {}, [], null, { petDeposit: 301 }).refuse).toMatch(/no more than \$300/);
    expect(check("KS", 1000, {}, { facts: { furnished: false } }, [], null, { petDeposit: 501 }).refuse).toMatch(/half a month's rent/);
    expect(check("GU", 1000, {}, {}, [], null, { petDeposit: 1000, petCount: 2 })).toEqual({ refuse: null, warn: null });
    expect(check("GU", 1000, {}, {}, [], null, { petDeposit: 1000, petCount: 1 }).refuse).toMatch(/\$500 a pet/);
    expect(check("ND", 1000, {}, {}, [], null, { petDeposit: 2500 })).toEqual({ refuse: null, warn: null });
    // Delaware's pet limit holds even where its deposit limit doesn't.
    expect(check("DE", 5000, {}, { facts: { furnished: true } }, [], null, { petDeposit: 1001 }).refuse).toMatch(/pet deposit of no more than one month's rent/);
  });

  it("in D.C., one month's rent; a pet deposit counts until a lease begins after October 1, 2026", () => {
    expect(check("DC", 1000.01).refuse).toMatch(/first full month's rent/);
    expect(check("DC", 900, {}, {}, [], null, { petDeposit: 200 }).refuse).toMatch(/come to \$1,100\.00/);
    expect(check("DC", 1000, { startDate: "2026-11-01", endDate: "2027-10-31" }, {}, [], null, { petDeposit: 150 })).toEqual({ refuse: null, warn: null });
    expect(check("DC", 1000, { startDate: "2026-11-01", endDate: "2027-10-31" }, {}, [], null, { petDeposit: 151 }).refuse).toMatch(/15% of the monthly rent/);
  });

  it("refuses above a plain limit and passes at it", () => {
    expect(check("CO", 2000).refuse).toBeNull();
    expect(check("CO", 2000.01).refuse).toMatch(/^Colorado allows no more than two months' rent/);
    expect(check("MA", 1000.01).refuse).toMatch(/first month's rent/);
    expect(check("NV", 3000).refuse).toBeNull();
    expect(check("TX", 99999)).toEqual({ refuse: null, warn: null });
  });

  it("uses the lowest rent in the Rent card's table", () => {
    expect(lowestRent({ monthlyRent: "1000.00", facts: { rentChanges: true, rentSchedule: [{ start: "2027-01-01", amount: 900 }] } })).toBe(900);
    expect(lowestRent({ monthlyRent: "1000.00", facts: { rentChanges: false, rentSchedule: [{ start: "2027-01-01", amount: 900 }] } })).toBe(1000);
    expect(check("GA", 2000, { facts: { rentChanges: true, rentSchedule: [{ start: "2027-01-01", amount: 900 }] } }).refuse).toMatch(/\$900\.00/);
  });

  it("follows the facts a limit turns on", () => {
    // Kansas: furnished or not.
    expect(check("KS", 1400, {}, { facts: { furnished: false } }).refuse).toMatch(/unfurnished/);
    expect(check("KS", 1400, {}, { facts: { furnished: true } }).refuse).toBeNull();
    expect(check("KS", 1400).warn).toMatch(/furnished question/);
    // Connecticut: a tenant 62 or older.
    expect(check("CT", 1500, {}, {}, [{ dateOfBirth: "1960-01-01" }]).refuse).toMatch(/62 or older/);
    expect(check("CT", 1500, {}, {}, [{ dateOfBirth: "1990-01-01" }])).toEqual({ refuse: null, warn: null });
    // North Carolina and New Mexico: the kind of tenancy.
    expect(check("NC", 1600, { leaseType: "MONTH_TO_MONTH", endDate: null }).refuse).toMatch(/month-to-month/);
    expect(check("NC", 1600).refuse).toBeNull();
    expect(check("NM", 1500, { endDate: "2026-11-30" }).refuse).toMatch(/shorter than a year/);
    expect(check("NM", 1500).warn).toMatch(/interest/);
    // Pennsylvania: a renewal.
    expect(check("PA", 1500).refuse).toBeNull();
    expect(check("PA", 1500, {}, {}, [], { id: "earlier" }).refuse).toMatch(/renewal/);
    // Alaska: no limit above $2,000 a month.
    expect(check("AK", 9000, { monthlyRent: "2500.00" })).toEqual({ refuse: null, warn: null });
    // Delaware: furnished units and short terms have none.
    expect(check("DE", 5000, {}, { facts: { furnished: true } })).toEqual({ refuse: null, warn: null });
    expect(check("DE", 1500, {}, { facts: { furnished: false } }).refuse).toMatch(/a year or more/);
  });

  it("warns, between a limit and its exception's", () => {
    expect(check("ND", 1500)).toMatchObject({ refuse: null, warn: expect.stringMatching(/felony/) });
    expect(check("ND", 2500).refuse).toMatch(/North Dakota/);
    expect(check("SD", 5000).refuse).toBeNull();
  });

  it("checks nothing with no deposit", () => {
    expect(check("GA", null)).toEqual({ refuse: null, warn: null });
    expect(check("GA", 5000, { securityDepositTaken: false })).toEqual({ refuse: null, warn: null });
  });
});
