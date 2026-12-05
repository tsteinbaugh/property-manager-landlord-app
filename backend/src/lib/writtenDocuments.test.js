const { WRITERS, writerFor, writtenView } = require("./writtenDocuments");
const { TENANT_DOCUMENTS } = require("./tenantDocumentsData");

describe("written documents", () => {
  it("has a writer only for a real 'Give the tenant' item", () => {
    const ids = new Set(TENANT_DOCUMENTS.map((d) => d.id));
    for (const id of Object.keys(WRITERS)) expect(ids.has(id)).toBe(true);
  });
  it("writes Vermont's pending foreclosure notice in the statute's words", () => {
    const v = writtenView(writerFor("pending-foreclosure-notice-vt"), {});
    expect(v.paragraphs.map((p) => p.text).join(" ")).toMatch(/30 days' notice, or upon such other notice as is required by federal law, whichever is longer/);
  });
  it("names each kind of lender's notice in Virginia's and warns when none applies", () => {
    const w = writerFor("foreclosure-notice-va");
    expect(writtenView(w, { kindDefault: true, kindSale: true }).paragraphs[0].text).toMatch(/notice of mortgage default and foreclosure sale/);
    expect(writtenView(w, { kindDefault: false, kindAcceleration: false, kindSale: false }).warnings).toHaveLength(2);
  });
  it("warns in Rhode Island before 120 days' delinquency", () => {
    const w = writerFor("foreclosure-notice-ri");
    expect(writtenView(w, { delinquent: false }).warnings[0]).toMatch(/120 days/);
    expect(writtenView(w, { delinquent: true }).paragraphs[1].text).toMatch(/continue to pay rent to Landlord/);
  });
});
