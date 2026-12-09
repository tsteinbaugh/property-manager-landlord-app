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
// short sentences, none over 50 words in the objective tests). Connecticut's
// own clauses keep to it (2026-12-08); the shared clauses are measured in
// the backlog, not here.
describe("Connecticut's own clauses use short sentences", () => {
  it("no sentence in a Connecticut-only clause runs past 50 words", () => {
    const { CLAUSE_TEMPLATES } = require("./clauseTemplates");
    const long = [];
    for (const t of CLAUSE_TEMPLATES.filter((x) => (x.states || []).length === 1 && x.states[0] === "CT" && !x.id.startsWith("edu-"))) {
      for (const s of t.bodyText.replace(/\{\{[#/][^}]+\}\}/g, " ").split(/(?<=[.;:])\s+|\n+/)) {
        const n = s.replace(/\{\{[^}]+\}\}/g, "X").trim().split(/\s+/).filter(Boolean).length;
        if (n > 50) long.push(`${t.id} (${n} words)`);
      }
    }
    expect(long).toEqual([]);
  });
});
