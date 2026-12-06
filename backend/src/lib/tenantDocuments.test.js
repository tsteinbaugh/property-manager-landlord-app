const fs = require("fs");
const crypto = require("crypto");
const path = require("path");
const { TENANT_DOCUMENTS } = require("./tenantDocumentsData");
const { tenantDocumentsFor, WHEN, INSPECTION_REPORTS, TENANT_FORMS, TENANT_DOCUMENT_BY_ID } = require("./tenantDocuments");
const { CLAUSE_TEMPLATES } = require("./clauseTemplates");
const { FACT_PATHS, factsIn } = require("./ruleConditions");
const { PROPERTY_DOCUMENT_KINDS } = require("./propertyDocuments");

// "Give the tenant" (2026-11-30): the list's guard, then how a lease's list is
// worked out.
describe("documents to give the tenant", () => {
  it("marks only real documents as ones the signed move-in inspection may be", () => {
    for (const id of INSPECTION_REPORTS) expect(TENANT_DOCUMENT_BY_ID.has(id), id).toBe(true);
  });

  it("marks the tenant-filled forms (AZ, WI) apart from the landlord's report (2026-12-05)", () => {
    for (const id of TENANT_FORMS) {
      expect(TENANT_DOCUMENT_BY_ID.has(id), id).toBe(true);
      expect(INSPECTION_REPORTS.has(id), id).toBe(false);
    }
    expect([...TENANT_FORMS].flatMap((id) => TENANT_DOCUMENT_BY_ID.get(id).states).sort()).toEqual(["AZ", "WI"]);
  });

  const templates = new Map(CLAUSE_TEMPLATES.map((t) => [t.id, t]));
  const educationIds = new Set(
    fs
      .readdirSync(path.join(__dirname, "education"))
      .filter((f) => f.endsWith(".json"))
      .flatMap((f) => JSON.parse(fs.readFileSync(path.join(__dirname, "education", f), "utf8")).map((r) => r.id)),
  );
  const PLACES = new Set(CLAUSE_TEMPLATES.flatMap((t) => t.states));

  it("has well-formed entries: unique ids, real places, clauses and rows, a citation, plain landlord text", () => {
    const ids = new Set();
    for (const d of TENANT_DOCUMENTS) {
      expect(ids.has(d.id), d.id).toBe(false);
      ids.add(d.id);
      expect(d.states.length, d.id).toBeGreaterThan(0);
      for (const s of d.states) expect(PLACES.has(s), `${d.id} ${s}`).toBe(true);
      expect(WHEN, d.id).toContain(d.when);
      expect(d.title && d.what, d.id).toBeTruthy();
      // No citation only where the lease's own clause promises the document.
      expect(Boolean(d.citation) || Boolean(d.clauses?.length), `${d.id}: no citation`).toBe(true);
      expect(d.sourceRows?.length, d.id).toBeGreaterThan(0);
      for (const r of d.sourceRows) expect(templates.has(r) || educationIds.has(r), `${d.id}: ${r}`).toBe(true);
      // A document tied to clauses must be reachable in each of its places.
      for (const c of d.clauses || []) expect(templates.has(c), `${d.id}: ${c}`).toBe(true);
      if (d.clauses?.length) for (const s of d.states) expect(d.clauses.some((c) => templates.get(c).states.includes(s)), `${d.id}: no clause in ${s}`).toBe(true);
      for (const c of [d.condition, d.showIf].filter(Boolean)) for (const f of factsIn(c)) expect(FACT_PATHS, `${d.id}: ${f}`).toContain(f);
      if (d.propertyDoc) expect(PROPERTY_DOCUMENT_KINDS, d.id).toHaveProperty(d.propertyDoc);
      // A download is the app's own copy or an official government site.
      if (d.download) {
        expect(["pdf", "page"], d.id).toContain(d.download.type);
        expect(d.download.label, d.id).toBeTruthy();
        expect(d.download.url, d.id).toMatch(/^(\/tenant-documents\/|https:\/\/)/);
      }
      // A shipped copy is in the app, matches its recorded fingerprint, and
      // names its official source.
      for (const f of d.shipped || []) {
        const local = path.join(__dirname, "../../../frontend/public", f.file);
        expect(fs.existsSync(local), `${d.id}: ${f.file}`).toBe(true);
        expect(crypto.createHash("sha256").update(fs.readFileSync(local)).digest("hex"), `${d.id}: ${f.file}`).toBe(f.sha256);
        expect(f.source, d.id).toMatch(/^https:\/\//);
        expect(f.name, d.id).toBeTruthy();
      }
      const text = [d.title, d.what, d.whenNote, d.onlyIf, d.basisNote, d.download?.label, ...(d.shipped || []).map((f) => f.name)].filter(Boolean).join(" ");
      expect(text, d.id).not.toMatch(/\be\.g\.|for example|\brow\b|\bsync\b|\bSOP\b|\brule \d|edu-|not legal advice/i);
    }
  });

  it("lists a lease's documents from its clauses and answers, in the order they're given", () => {
    const lease = (state, clauses, facts = {}) => ({ property: { state }, leaseClauses: clauses.map((id) => ({ sourceTemplateId: id })), facts });
    const ctx = (l) => ({ property: l.property, lease: l, account: {} });
    const withLead = lease("CO", ["lead-based-paint"]);
    expect(tenantDocumentsFor(withLead, ctx(withLead)).map((d) => d.id)).toContain("lead-pamphlet");
    const without = lease("CO", []);
    expect(tenantDocumentsFor(without, ctx(without)).map((d) => d.id)).not.toContain("lead-pamphlet");
    // Your version of the clause counts as it.
    const yours = { property: { state: "CO" }, leaseClauses: [{ sourceClauseId: "c1", standsInFor: "lead-based-paint" }] };
    expect(tenantDocumentsFor(yours, ctx(yours)).map((d) => d.id)).toContain("lead-pamphlet");
    // What was recorded shows, and a given one is done.
    const got = tenantDocumentsFor(withLead, ctx(withLead), [{ documentId: "lead-pamphlet", givenOn: "2026-12-01", fileName: "x.pdf" }]);
    expect(got.find((d) => d.id === "lead-pamphlet")).toMatchObject({ done: true, fileName: "x.pdf" });
    // "Doesn't apply" counts as done only with its reason.
    const co = lease("CO", []);
    const bedBugs = (r) => tenantDocumentsFor(co, ctx(co), [{ documentId: "bed-bug-disclosure-co", notApplicable: true, ...r }]).find((d) => d.id === "bed-bug-disclosure-co");
    expect(bedBugs({}).done).toBe(false);
    expect(bedBugs({ notApplicableReason: "The applicant didn't ask." })).toMatchObject({ done: true, notApplicableReason: "The applicant didn't ask." });
    // A file kept on the property: uploaded before the lease, it waits for
    // "Up to date?" on the lease; confirmed since, or uploaded after, it's current.
    const assoc = { ...lease("CO", ["hoa-compliance-co"]), createdAt: "2026-06-01" };
    const kept = (uploadedAt, confirmed) =>
      tenantDocumentsFor(assoc, ctx(assoc), confirmed ? [{ documentId: "association-documents", propertyDocConfirmedAt: confirmed }] : [], [{ kind: "ASSOCIATION", fileName: "rules.pdf", uploadedAt }]).find((d) => d.id === "association-documents").propertyDocument;
    expect(kept("2026-03-02")).toMatchObject({ fileName: "rules.pdf", needsCheck: true });
    expect(kept("2026-03-02", "2026-06-02").needsCheck).toBe(false);
    expect(kept("2026-07-01").needsCheck).toBe(false);
    expect(kept("2026-07-01", "2026-06-02").needsCheck).toBe(false);
    expect(tenantDocumentsFor(withLead, ctx(withLead)).find((d) => d.id === "lead-pamphlet").shipped[0].file).toMatch(/^\/tenant-documents\/.*\.pdf$/);
    const order = tenantDocumentsFor(withLead, ctx(withLead)).map((d) => WHEN.indexOf(d.when));
    expect([...order].sort((a, b) => a - b)).toEqual(order);
  });
});
