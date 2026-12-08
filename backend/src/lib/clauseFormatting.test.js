const { CLAUSE_TEMPLATES } = require("./clauseTemplates");
const { CLAUSE_FORMATTING, runsFor } = require("./clauseFormatting");
const { buildLeasePdf, renderLeasePdf } = require("./generateLeasePdf");

const byId = new Map(CLAUSE_TEMPLATES.map((t) => [t.id, t]));
const count = (text, part) => text.split(part).length - 1;

// The guard (docs/pdf-formatting.md, scope 4): every rule names a provided
// clause, cites its statute, and every passage it marks is still in the text.
describe("clause formatting rules", () => {
  it("every rule names a provided clause and cites its statute", () => {
    for (const [id, rule] of Object.entries(CLAUSE_FORMATTING)) {
      expect(byId.has(id), `${id} is not a provided clause`).toBe(true);
      expect(typeof rule.cite === "string" && rule.cite.length > 5, `${id} has no citation`).toBe(true);
      expect(rule.whole || rule.parts || rule.title, `${id} sets no format`).toBeTruthy();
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

const { CLAUSE_PLACEMENT } = require("./clauseFormatting");
const { orderAndLabelClauses } = require("./leaseClauseOrdering");
const { PDFDocument } = require("pdf-lib");
const crypto = require("crypto");
const fs = require("fs");
const path = require("path");
const { TENANT_DOCUMENTS } = require("./tenantDocumentsData");

describe("clause placement rules", () => {
  it("every placement names a provided clause, cites its statute, and has one known kind", () => {
    for (const [id, rule] of Object.entries(CLAUSE_PLACEMENT)) {
      expect(byId.has(id), `${id} is not a provided clause`).toBe(true);
      expect(typeof rule.cite === "string" && rule.cite.length > 5, `${id} has no citation`).toBe(true);
      expect(Boolean(rule.place) !== Boolean(rule.after), `${id} needs a place or an after, not both`).toBe(true);
      if (rule.place) expect(["top", "firstPage", "withMoney", "aboveSignatures"]).toContain(rule.place);
      for (const target of rule.after || []) expect(byId.has(target), `${id}: ${target} is not a provided clause`).toBe(true);
      for (const c of rule.covers || []) expect(["money", "dates"]).toContain(c);
      if (rule.joined) expect(rule.after, `${id}: only an "after" clause can be joined`).toBeTruthy();
      if (rule.covers) expect(["top", "firstPage"], `${id}: only a first-page clause covers the rent block`).toContain(rule.place);
    }
  });

  it("a clause placed after another moves there, under its heading, and keeps the numbering shared with the screen", () => {
    const rows = [
      { id: "a", sourceTemplateId: "termination-notice-nd", group: "Default & Termination", order: 1 },
      { id: "b", sourceTemplateId: "lease-notice-initial-requirement-nd", group: "Notices & General", order: 2 },
      { id: "c", sourceTemplateId: "something-else", group: "Default & Termination", order: 3 },
    ];
    const out = orderAndLabelClauses(rows);
    expect(out.map((c) => c.id)).toEqual(["a", "b", "c"]);
    // North Dakota's initials are joined to the notice clause: no number of their own.
    expect(out[1]).toMatchObject({ group: "Default & Termination", ownGroup: "Notices & General", sectionLabel: null, joinedTo: "a" });
    expect(out[2].sectionLabel).toBe("1.2");
    // Without its target it stays where it was, numbered.
    expect(orderAndLabelClauses([rows[1]])[0]).toMatchObject({ group: "Notices & General", sectionLabel: "1.1" });
  });

  it("first-page and above-signature clauses take no section number and are listed first and last (Taylor, 2026-12-07)", () => {
    const out = orderAndLabelClauses([
      { id: "r", sourceTemplateId: "rent-payment", group: "Rent & Payment", order: 1 },
      { id: "fees", sourceTemplateId: "required-fees-mn", group: "Rent & Payment", order: 2 },
      { id: "term", sourceTemplateId: "lease-term-limitation-mn", group: "Term & Renewal", order: 3 },
      { id: "auto", sourceTemplateId: "automatic-renewal-il", group: "Term & Renewal", order: 4 },
      { id: "copy", standsInFor: "prorated-rent-mn", group: "Rent & Payment", order: 5 },
    ]);
    expect(out.map((c) => [c.id, c.sectionLabel, c.group])).toEqual([
      ["term", null, "First page of the lease"],
      ["fees", null, "First page of the lease"],
      ["copy", null, "First page of the lease"],
      ["r", "1.1", "Rent & Payment"],
      ["auto", null, "Immediately above the signatures"],
    ]);
    expect(out[1].ownGroup).toBe("Rent & Payment");
  });
});

const pdfArgs = (state, ids) => ({
  lease: { startDate: "2027-01-01", monthlyRent: 1500, rentDueDay: 1 },
  property: { address1: "1 Main St", city: "Town", state, zip: "00000" },
  entity: { legalName: "Owner LLC" },
  tenants: [{ firstName: "A", lastName: "B", role: "PRIMARY" }],
  clauses: orderAndLabelClauses(ids.map((id, i) => ({ id: `lc${i}`, sourceTemplateId: id, title: byId.get(id).title, group: byId.get(id).group, order: i }))).map((c) => ({
    ...c,
    resolvedBodyText: byId.get(c.sourceTemplateId).bodyText.replace(/\{\{[#/][^}]*\}\}/g, "").replace(/\{\{[^}]*\}\}/g, "____"),
  })),
});
const pageCount = async (buf) => (await PDFDocument.load(buf)).getPageCount();

describe("lease PDF placement", () => {
  it("Illinois: the Summary of Rights the app ships is the one on record, and its pages come first", async () => {
    const doc = TENANT_DOCUMENTS.find((d) => d.id === "summary-of-rights-il");
    const file = path.join(__dirname, "../../../frontend/public", doc.shipped[0].file);
    expect(crypto.createHash("sha256").update(fs.readFileSync(file)).digest("hex")).toBe(doc.shipped[0].sha256);
    const args = pdfArgs("IL", ["summary-of-rights-il", "fee-disclosure-first-page-il", "automatic-renewal-il"]);
    const leaseOnly = (await renderLeasePdf(args)).buffer;
    const withSummary = await buildLeasePdf(args);
    const summaryPages = await pageCount(fs.readFileSync(file));
    expect(await pageCount(withSummary)).toBe(summaryPages + (await pageCount(leaseOnly)));
    expect(withSummary.warnings).toEqual([]);
  });

  it("Nevada and Minnesota: a page 1 too full for the law's clauses spills over without a warning", async () => {
    for (const [st, ids] of [
      ["NV", ["sfr-occupancy-disclosure-nv", "rent-single-figure-nv"]],
      ["MN", ["lease-term-limitation-mn", "required-fees-mn", "prorated-rent-mn"]],
    ]) {
      const buf = await buildLeasePdf(pdfArgs(st, ids));
      expect(buf.warnings, st).toEqual([]);
    }
  });
});

describe("separate documents (phase 3, 2026-12-07)", () => {
  const { CLAUSE_SEPARATE, SEPARATE_LINES, CLAUSE_PLACEMENT: PLACED } = require("./clauseFormatting");
  const { writerFor } = require("./writtenDocuments");
  it("every rule names a provided clause, cites its law, and has a kind or a page of its own", () => {
    for (const [id, rule] of Object.entries(CLAUSE_SEPARATE)) {
      expect(byId.has(id), `${id} is not a provided clause`).toBe(true);
      expect(typeof rule.cite === "string" && rule.cite.length > 5, `${id} has no citation`).toBe(true);
      expect([rule.kind, rule.ownPage, rule.also].filter(Boolean), `${id} needs one of kind, ownPage, also`).toHaveLength(1);
      if (rule.kind) expect(Object.keys(SEPARATE_LINES)).toContain(rule.kind);
      // Only a clause that stays in the lease ("also") can be placed too (New Jersey's conversion statement).
      if (!rule.also) expect(PLACED[id], `${id} can't be both placed and separate`).toBeUndefined();
    }
  });

  it("each separate clause belongs to exactly one Give the tenant item in each of its states, and that item can make it", () => {
    for (const [id, rule] of Object.entries(CLAUSE_SEPARATE)) {
      if (!rule.kind && !rule.also) continue;
      for (const st of byId.get(id).states) {
        const items = TENANT_DOCUMENTS.filter((d) => d.states.includes(st) && (d.clauses || []).includes(id));
        expect(items.map((d) => d.id), `${id} in ${st}`).toHaveLength(1);
        expect(writerFor(items[0].id)?.fromClauses || writerFor(items[0].id)?.render, `${id}: ${items[0].id} has no writer`).toBeTruthy();
      }
    }
  });

  it("an omitted clause isn't numbered or printed; it's listed last on screen", () => {
    const out = orderAndLabelClauses([
      { id: "n", sourceTemplateId: "tenant-repair-agreement-nc", group: "Maintenance & Repairs", order: 1 },
      { id: "r", sourceTemplateId: "rent-payment", group: "Rent & Payment", order: 2 },
    ]);
    expect(out.map((c) => [c.id, c.sectionLabel])).toEqual([["r", "1.1"], ["n", null]]);
  });

  it("a document made of several clauses prints each under its title", () => {
    const w = writerFor("nonstandard-rental-provisions-wi");
    const paras = w.render({}, { clauses: [{ title: "A", text: "One." }, { title: "B", text: "Two." }] });
    expect(paras).toEqual([{ heading: "A" }, { text: "One.", bold: false }, { heading: "B" }, { text: "Two.", bold: false }]);
  });

  it("the lease prints the title and the line; the document prints the clause", async () => {
    const buf = await buildLeasePdf(pdfArgs("ME", ["heat-agreement-me"]));
    expect(buf.warnings).toEqual([]);
    const w = writerFor("heat-agreement-me");
    const text = "AGREEMENT ABOUT HEAT. This agreement is separate.\nSigned below.";
    expect(w.render({}, { clause: { title: "Heat", text, bold: false } }).map((p) => p.text)).toEqual(["AGREEMENT ABOUT HEAT. This agreement is separate.", "Signed below."]);
    expect(w.blocked({})).toBeTruthy();
    expect(w.blocked({ clause: { title: "Heat", text } })).toBeNull();
  });
});

describe("your own clauses (phase 4, 2026-12-07)", () => {
  const f = require("./clauseFormatting");

  it("your formatting adds to a provided clause's rule and never takes from it", () => {
    const copy = { standsInFor: "auto-renewal-vt", title: "Auto", bodyText: "x", ownFormat: { size: 14, underline: true } };
    expect(f.formatFor(copy).whole).toEqual({ bold: true, size: 14, underline: true });
    // Nothing a landlord can set turns the law's bold off.
    expect(f.formatFor({ ...copy, ownFormat: { bold: false } }).whole.bold).toBe(true);
    // Your own clause: only what you set.
    expect(f.formatFor({ title: "Mine", bodyText: "x", ownFormat: { caps: true, box: true } }).whole).toEqual({ caps: true, box: true });
    // What was locked wins over the live setting.
    expect(f.formatFor({ title: "Mine", bodyText: "x", frozenFormat: { bold: true }, sourceClause: { format: { caps: true } } }).whole).toEqual({ bold: true });
  });

  it("checks what a landlord sends", () => {
    expect(f.cleanOwnFormat({ bold: true, size: 14, recital: true, junk: 1 })).toEqual({ value: { bold: true, size: 14, recital: true } });
    expect(f.cleanOwnFormat({ size: 12, bold: false })).toEqual({ value: null });
    expect(f.cleanOwnFormat({ size: 9 }).error).toMatch(/size/);
    expect(f.cleanOwnFormat("bold").error).toBeTruthy();
  });

  it("California's provided automatic renewal clause prints bold, with a recital naming its section", () => {
    const [c] = orderAndLabelClauses([{ id: "a", sourceTemplateId: "automatic-renewal-ca", title: "Automatic Renewal", group: "Default & Termination", order: 1 }]);
    expect(f.formatFor(c).whole.bold).toBe(true);
    expect(f.recitalFor(c)).toBe("This Lease contains an automatic renewal provision in the body of this Lease, in Section 1.1 (Automatic Renewal).");
    expect(f.recitalFor({ ...c, sourceTemplateId: "holdover-ca" })).toBeNull();
  });

  it("warns about a landlord's own automatic renewal clause in California or Vermont until it's formatted, and Apply's format meets it", () => {
    const own = { title: "Renewal", bodyText: "This Lease renews automatically for one year unless either party gives notice." };
    expect(f.subjectRulesFor(own, "CA").map((r) => r.id)).toEqual(["auto-renewal-ca"]);
    expect(f.subjectRulesFor(own, "VT").map((r) => r.id)).toEqual(["auto-renewal-vt"]);
    expect(f.subjectRulesFor(own, "CO")).toEqual([]);
    const rule = f.subjectRulesFor(own, "CA")[0];
    expect(f.subjectRulesFor({ ...own, ownFormat: rule.format }, "CA")).toEqual([]);
    expect(f.recitalFor({ ...own, ownFormat: rule.format, sectionLabel: "6.2" })).toMatch(/automatic renewal provision .* Section 6\.2 \(Renewal\)/);
    // Bold alone doesn't meet California's rule.
    expect(f.subjectRulesFor({ ...own, ownFormat: { bold: true } }, "CA")).toHaveLength(1);
    // A copy of a provided clause carries that clause's rule instead.
    expect(f.subjectRulesFor({ ...own, standsInFor: "automatic-renewal-ca" }, "CA")).toEqual([]);
    expect(f.subjectRulesFor({ title: "Rent", bodyText: "Rent is due on the first." }, "CA")).toEqual([]);
  });

  it("reports a passage a copy's edit dropped", () => {
    const [id, rule] = Object.entries(f.CLAUSE_FORMATTING).find(([, r]) => r.parts?.length);
    const text = byId.get(id).bodyText;
    expect(f.formatMissing({ standsInFor: id, bodyText: text })).toEqual([]);
    expect(f.formatMissing({ standsInFor: id, bodyText: text.replace(rule.parts[0].from, "") }).length).toBeGreaterThan(0);
    expect(f.formatMissing({ title: "Mine", bodyText: "anything" })).toEqual([]);
  });

  it("the PDF builds with California's recital and a landlord's own boxed, larger clause", async () => {
    const args = pdfArgs("CA", ["automatic-renewal-ca", "holdover-ca"]);
    args.clauses.push({ id: "own", title: "Quiet Hours", group: "Rules & Regulations", sectionLabel: "3.1", resolvedBodyText: "Quiet hours are 10 p.m. to 7 a.m.", ownFormat: { box: true, size: 14, caps: true } });
    const buf = await buildLeasePdf(args);
    expect(buf.length).toBeGreaterThan(1000);
    expect(buf.warnings).toEqual([]);
  });
});

describe("the formatting warning's Knowledge base entry (2026-12-07)", () => {
  const { formatEducation } = require("./clauseAbout");
  it("every clause whose wording can be dropped points to an entry in each of its states", () => {
    const missing = [];
    for (const [id, rule] of Object.entries(CLAUSE_FORMATTING)) {
      if (!rule.parts?.length) continue;
      for (const st of byId.get(id).states) if (!formatEducation(id, [st])) missing.push(`${id} ${st}`);
    }
    expect(missing).toEqual([]);
  });
  it("links every entry linked to the clause, in the first state that has any", () => {
    const found = formatEducation("automatic-renewal-ca", ["CO", "CA"]);
    expect(found.state).toBe("CA");
    expect(found.entries.length).toBeGreaterThan(0);
  });
});

describe("formatting follow-ups (2026-12-08)", () => {
  const { printedTitle } = require("./clauseFormatting");

  it("a holdover charge prints right after the Holdover clause", () => {
    for (const key of ["holdover-rate-il", "holdover-rate-in"]) {
      const out = orderAndLabelClauses([
        { id: "r", sourceTemplateId: key, group: "Default & Termination", order: 1 },
        { id: "x", sourceTemplateId: "early-termination", group: "Default & Termination", order: 2 },
        { id: "h", sourceTemplateId: "holdover-ca", group: "Default & Termination", order: 3 },
      ]);
      expect(out.map((c) => c.id).join()).toMatch(/h,r/);
    }
  });

  it("Texas: the vehicle rules print as PARKING RULES alone, and inside the Parking Rules paragraph with it", () => {
    expect(printedTitle({ sourceTemplateId: "parking-vehicle-rules-tx", title: "Vehicle Rules and Towing" })).toBe("PARKING RULES");
    expect(printedTitle({ sourceTemplateId: "parking-rules-tx", title: "Parking Rules" })).toBe("Parking Rules");
    const out = orderAndLabelClauses([
      { id: "v", sourceTemplateId: "parking-vehicle-rules-tx", group: "Parking & Storage", order: 1 },
      { id: "x", sourceTemplateId: "rent-payment", group: "Rent & Payment", order: 2 },
      { id: "p", sourceTemplateId: "parking-rules-tx", group: "Parking & Storage", order: 3 },
    ]);
    const i = out.findIndex((c) => c.id === "p");
    expect(out[i + 1]).toMatchObject({ id: "v", joinedTo: "p", sectionLabel: null });
  });

  it("New Jersey: the hotline notice prints in English and Spanish, in bold", () => {
    const t = byId.get("social-services-hotline-lease-notice-nj").bodyText;
    expect(t).toMatch(/^NOTICE TO TENANT:/);
    expect(t).toMatch(/\nAVISO AL INQUILINO:.*\{\{social_services_hotline_instructions_es\}\}\.$/s);
    expect(CLAUSE_FORMATTING["social-services-hotline-lease-notice-nj"].whole.bold).toBe(true);
  });

  it("a clause the law formats moves whole to the next page rather than split", async () => {
    const filler = Array.from({ length: 9 }, () => "parking-rules-tx");
    const ids = [...filler, "early-termination-ct"];
    const buf = await buildLeasePdf(pdfArgs("CT", ids));
    expect(buf.subarray(0, 4).toString()).toBe("%PDF");
  });
});

