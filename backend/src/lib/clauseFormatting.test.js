const { CLAUSE_TEMPLATES } = require("./clauseTemplates");
const { CLAUSE_FORMATTING, runsFor } = require("./clauseFormatting");
const { buildLeasePdf } = require("./generateLeasePdf");

const byId = new Map(CLAUSE_TEMPLATES.map((t) => [t.id, t]));
const count = (text, part) => text.split(part).length - 1;

// The guard (docs/pdf-formatting.md, scope 4): every rule names a provided
// clause, cites its statute, and every passage it marks is still in the text.
describe("clause formatting rules", () => {
  it("every rule names a provided clause and cites its statute", () => {
    for (const [id, rule] of Object.entries(CLAUSE_FORMATTING)) {
      expect(byId.has(id), `${id} is not a provided clause`).toBe(true);
      expect(typeof rule.cite === "string" && rule.cite.length > 5, `${id} has no citation`).toBe(true);
      expect(rule.whole || rule.parts, `${id} sets no format`).toBeTruthy();
    }
  });

  it("every marked passage is in the clause exactly once, with no {{variable}} in it", () => {
    for (const [id, rule] of Object.entries(CLAUSE_FORMATTING)) {
      const body = byId.get(id).bodyText;
      for (const part of rule.parts || []) {
        for (const piece of [part.from, part.to].filter(Boolean)) {
          expect(piece.includes("{{"), `${id}: "${piece}" holds a variable`).toBe(false);
          expect(count(body, piece), `${id}: "${piece}" should appear once`).toBe(1);
        }
        if (part.to) expect(body.indexOf(part.to) > body.indexOf(part.from), `${id}: "to" comes before "from"`).toBe(true);
      }
    }
  });

  it("no provided clause carries ** bold markers (the rules file does that)", () => {
    // Washington's fee-in-lieu form uses ** as its own footnote mark (RCW 59.18.670).
    const offenders = CLAUSE_TEMPLATES.filter((t) => /\*\*[^*]+\*\*/.test(t.bodyText || "")).map((t) => t.id);
    expect(offenders).toEqual([]);
  });
});

describe("runsFor", () => {
  it("formats a whole clause: Colorado's statements in 12-point bold", () => {
    const { runs, titleSize } = runsFor({ sourceTemplateId: "habitability-rights-statement-co" }, "Every tenant is entitled.");
    expect(runs).toEqual([{ text: "Every tenant is entitled.", size: 12, bold: true, underline: false, caps: false }]);
    expect(titleSize).toBe(12);
  });

  it("formats one passage and leaves the rest plain", () => {
    const text = byId.get("keys-tx").bodyText;
    const { runs, missing } = runsFor({ sourceTemplateId: "keys-tx" }, text);
    expect(missing).toEqual([]);
    expect(runs.map((r) => r.text).join("")).toBe(text);
    const marked = runs.filter((r) => r.bold);
    expect(marked).toHaveLength(2);
    expect(marked[0].text.startsWith("If Tenant vacates the property in breach")).toBe(true);
    expect(marked.every((r) => r.underline)).toBe(true);
  });

  it("a copy follows its provided clause's rule, and a rewritten passage is reported", () => {
    const { runs, missing } = runsFor({ sourceClauseId: "c1", standsInFor: "early-termination-ct" }, "Tenant may end this Lease early. I ACKNOWLEDGE THAT THIS CONTRACT CONTAINS A LIQUIDATED DAMAGES PROVISION. Tenant's initials: ____");
    expect(missing).toEqual([]);
    expect(runs[1]).toMatchObject({ text: "I ACKNOWLEDGE THAT THIS CONTRACT CONTAINS A LIQUIDATED DAMAGES PROVISION.", size: 12, bold: true });
    const rewritten = runsFor({ standsInFor: "early-termination-ct" }, "Tenant may end this Lease early for a fee.");
    expect(rewritten.missing).toHaveLength(1);
    expect(rewritten.runs).toHaveLength(1);
  });

  it("a type floor at or below the 12-point body leaves the body size", () => {
    expect(runsFor({ sourceTemplateId: "flood-disclosure-ca" }, "x").runs[0].size).toBe(12);
    expect(runsFor({ sourceTemplateId: "tpa-notice-ca" }, "x").runs[0].size).toBe(12);
  });

  it("text the law wants larger than the rest is above the 12-point body", () => {
    expect(runsFor({ sourceTemplateId: "special-district-disclosure-ms" }, "x").runs[0].size).toBe(13);
    const nj = byId.get("default-by-tenant-nj").bodyText;
    const big = runsFor({ sourceTemplateId: "default-by-tenant-nj" }, nj).runs.find((r) => r.bold);
    expect(big.size).toBe(13);
  });

  it("capitals and a box", () => {
    const out = runsFor({ sourceTemplateId: "high-rise-sprinkler-notice-md" }, "Notice: not protected.");
    expect(out.box).toBe(true);
    expect(out.runs[0].text).toBe("NOTICE: NOT PROTECTED.");
  });

  it("a clause without a rule prints plain", () => {
    expect(runsFor({ sourceTemplateId: "no-such-clause" }, "Plain.").runs).toEqual([{ text: "Plain.", size: 12, bold: false, underline: false, caps: false }]);
  });
});

describe("lease PDF with formatted clauses", () => {
  it("builds with whole, passage and boxed rules", async () => {
    const clauses = ["habitability-notice-co", "keys-tx", "high-rise-sprinkler-notice-md", "early-termination-ct"].map((id, i) => ({
      id: `lc${i}`,
      sourceTemplateId: id,
      title: byId.get(id).title,
      group: "General",
      sectionLabel: `1.${i + 1}`,
      resolvedBodyText: byId.get(id).bodyText.replace(/\{\{[^}]*\}\}/g, "____"),
    }));
    const buf = await buildLeasePdf({
      lease: { startDate: "2027-01-01", monthlyRent: 1500, rentDueDay: 1 },
      property: { address1: "1 Main St", city: "Denver", state: "CO", zip: "80202" },
      entity: { legalName: "Owner LLC" },
      tenants: [{ firstName: "A", lastName: "B", role: "PRIMARY" }],
      clauses,
    });
    expect(buf.subarray(0, 4).toString()).toBe("%PDF");
  });
});
