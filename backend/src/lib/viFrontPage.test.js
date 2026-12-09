const { frontPageFlag, viFrontPage } = require("./viFrontPage");
const { CLAUSE_TEMPLATES } = require("./clauseTemplates");
const { buildLeasePdf } = require("./generateLeasePdf");

// The Virgin Islands "PLEASE READ THIS" statement (12A V.I.C. § 259(c), 2026-12-08).
describe("Virgin Islands plain-language front page", () => {
  it("every Virgin Islands lease clause says whether it is listed", () => {
    const vi = CLAUSE_TEMPLATES.filter((t) => (t.states || []).includes("VI") && !t.id.startsWith("edu-"));
    expect(vi.length).toBeGreaterThan(100);
    expect(vi.filter((t) => !frontPageFlag(t.id)).map((t) => t.id)).toEqual([]);
  });

  it("lists the flagged clauses, the landlord's own and the notes, never the unlisted ones", () => {
    const clauses = [
      { sourceTemplateId: "late-fee", sectionLabel: "2.2", title: "Late Fee" },
      { sourceTemplateId: "severability", sectionLabel: "9.1", title: "Severability" },
      { sourceTemplateId: null, sectionLabel: "4.9", title: "Hot Tub Rules" },
      { sourceTemplateId: null, standsInFor: "notices", sectionLabel: "9.2", title: "Notices" },
    ];
    const s = viFrontPage({ property: { state: "VI" }, lease: { notes: "No grills." }, clauses });
    expect(s.caption).toBe("PLEASE READ THIS");
    expect(s.items).toEqual(["Notes / Special Terms", "2.2 Late Fee", "4.9 Hot Tub Rules"]);
    expect(viFrontPage({ property: { state: "CO" }, lease: {}, clauses })).toBeNull();
  });

  it("prints on the lease's first page", async () => {
    const pdf = await buildLeasePdf({
      lease: { startDate: "2027-01-01", endDate: "2027-12-31", monthlyRent: 1600, rentDueDay: 1, facts: {}, fees: [] },
      property: { address1: "1 Main St", city: "Charlotte Amalie", state: "VI", zip: "00802", facts: {} },
      entity: { legalName: "Owner LLC", entityType: "LLC" },
      tenants: [{ firstName: "Ana", lastName: "Lopez", role: "PRIMARY" }],
      clauses: [{ id: "c", sourceTemplateId: "late-fee", sectionLabel: "1.1", title: "Late Fee", group: "Rent & Payment", resolvedBodyText: "A late fee applies." }],
    });
    expect(pdf.warnings).toEqual([]);
    expect(pdf.length).toBeGreaterThan(1000);
  });
});

// Connecticut's plain-language law (Conn. Gen. Stat. § 42-152(b)(1), (c)(2):
// short sentences, none over 50 words in the objective tests). Every clause a
// Connecticut lease can carry keeps to it (2026-12-08).
describe("Connecticut's clauses use short sentences", () => {
  it("no sentence in a clause tagged Connecticut runs past 50 words", () => {
    const { CLAUSE_TEMPLATES } = require("./clauseTemplates");
    const long = [];
    for (const t of CLAUSE_TEMPLATES.filter((x) => (x.states || []).includes("CT") && !x.id.startsWith("edu-"))) {
      for (const s of t.bodyText.replace(/\{\{[#/][^}]+\}\}/g, " ").split(/(?<=[.;:])\s+|\n+/)) {
        const n = s.replace(/\{\{[^}]+\}\}/g, "X").trim().split(/\s+/).filter(Boolean).length;
        if (n > 50) long.push(`${t.id} (${n} words)`);
      }
    }
    expect(long).toEqual([]);
  });
});

describe("follow-ups 2026-12-08", () => {
  const { buildVariableContext } = require("./clauseVariables");
  const { renewalGuide } = require("./renewal");

  it("Rhode Island lists every fee the lease stores, optional ones marked (R.I. Gen. Laws § 34-18-15(a))", () => {
    const ctx = buildVariableContext({
      lease: { startDate: "2027-01-01", monthlyRent: 1500, rentDueDay: 1, petRentAmount: 25, lateFeeAmount: 50, lateFeeGraceDays: 5, facts: { returnedPaymentFee: 25 }, leaseClauses: [],
        fees: [{ name: "Key replacement", amount: "30.00", frequency: "ONE_TIME", required: true, due: "IF_EVENT", dueNote: "Tenant loses a key" }, { name: "Gym", amount: "20.00", frequency: "MONTHLY", required: false, due: "WITH_RENT" }] },
      property: { state: "RI", facts: {} }, entity: {}, tenants: [] });
    expect(ctx.required_fees_list).toBe("pet rent of $25.00 per month, due with each month's Rent; Key replacement of $30.00, owed only if Tenant loses a key; Gym of $20.00 per month, due with each month's Rent (optional, only if Tenant chooses it); late fee of $50.00, owed only if Monthly Rent is not paid in full within 5 days after it is due; returned-payment fee of $25.00, owed only if a payment is returned unpaid");
    const none = buildVariableContext({ lease: { startDate: "2027-01-01", monthlyRent: 1500, facts: { chargesFees: false }, fees: [], leaseClauses: [] }, property: { state: "RI", facts: {} }, entity: {}, tenants: [] });
    expect(none.required_fees_list).toBe("None");
  });

  it("Minnesota's first page says a utility under the allowance clause is included only up to the allowance", () => {
    const utilities = { electric: { whoPays: "TENANT_DIRECT" }, gas: { whoPays: "TENANT_DIRECT" }, water: { whoPays: "INCLUDED" }, sewer: { whoPays: "INCLUDED" }, trash: { whoPays: "INCLUDED" } };
    const ctx = (clauses) => buildVariableContext({ lease: { startDate: "2027-01-01", monthlyRent: 1500, facts: { utilityAllowance: 60, allowanceUtilities: "water and sewer" }, fees: [], leaseClauses: clauses }, property: { state: "MN", facts: { utilities } }, entity: {}, tenants: [] });
    expect(ctx([{ sourceTemplateId: "utility-allowance-cap-mn" }]).included_utilities).toBe("water, sewer, trash (water and sewer only up to $60.00 a month; Tenant reimburses any cost above that as the Utility Allowance section states, separately and not as part of the Total Monthly Payment)");
    expect(ctx([]).included_utilities).toBe("water, sewer, trash");
  });

  it("Wisconsin: a lease that renews itself lists the won't-store notice when its clause is on the lease (Wis. Stat. § 704.05(5)(bf))", () => {
    const guide = (leaseClauses) => renewalGuide({ state: "WI", lease: { startDate: "2027-01-01", endDate: "2027-12-31", monthlyRent: 1500, facts: { renewalNoticeDays: 30 }, leaseClauses }, autoRenewalClause: "auto-renewal-wi", today: new Date("2027-06-01") });
    expect(guide([{ sourceTemplateId: "abandoned-property-wi" }]).deadlines.find((d) => d.key === "wiWillNotStore")).toMatchObject({ by: "2027-12-31" });
    expect(guide([]).deadlines.find((d) => d.key === "wiWillNotStore")).toBeUndefined();
  });
});
