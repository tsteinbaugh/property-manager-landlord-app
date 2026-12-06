const { WRITERS, writerFor, writtenView, answersLeft, michiganTerminationChecklist } = require("./writtenDocuments");
const { tenantDocumentsFor } = require("./tenantDocuments");
const { buildWrittenDocumentPdf } = require("./writtenDocumentPdf");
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
  it("never counts an optional question as left", () => {
    expect(answersLeft(writerFor("pending-foreclosure-notice-vt"), { servedOn: "May 1" })).toEqual([]);
  });
  it("writes Montana's notice: not remediated, or the contractor's documentation submitted", () => {
    const w = writerFor("meth-fentanyl-notice-mt");
    const text = (a) => writtenView(w, a).paragraphs.map((p) => p.text).join(" ");
    expect(text({ lab: true, use: false, submitted: false })).toMatch(/knows the Property was used as a clandestine methamphetamine or fentanyl drug lab\..*has not been remediated to Montana's decontamination standards by a certified contractor/);
    expect(text({ lab: false, use: true, submitted: true, remediated: true })).toMatch(/contaminated from consumption.*submitted documentation to the Montana Department of Environmental Quality by a certified contractor that the Property has been remediated/);
    expect(text({ lab: true, submitted: true, remediated: false })).toMatch(/meets Montana's decontamination standards without decontamination/);
    expect(writtenView(w, { lab: false, use: false }).warnings.join(" ")).toMatch(/only when you know/);
    expect(answersLeft(w, { lab: true, use: false, submitted: false })).toEqual([]);
  });
  it("keeps Michigan's e-mail consent open until the reply, and again once withdrawn", () => {
    const w = writerFor("electronic-service-confirmation-mi");
    expect(writtenView(w, { replied: false }).pending).toMatch(/isn't in effect/);
    expect(writtenView(w, { replied: true, withdrawn: false }).pending).toBeNull();
    expect(writtenView(w, { replied: true, withdrawn: true }).pending).toMatch(/withdrawn/);
    const p = writtenView(w, { tenantAddress: "t@example.com", landlordSends: true }, { property: { address1: "1 Main St", city: "Lansing", state: "MI", zip: "48933" } }).paragraphs;
    expect(p.map((x) => x.text).join(" ")).toMatch(/In our lease for 1 Main St, Lansing, MI 48933, you consented in writing .* at t@example.com\. Please reply/);
    const lease = { property: { state: "MI" }, leaseClauses: [{ sourceTemplateId: "electronic-service-consent-mi" }] };
    const item = (rec) => tenantDocumentsFor(lease, {}, rec ? [{ documentId: "electronic-service-confirmation-mi", ...rec }] : []).find((d) => d.id === "electronic-service-confirmation-mi");
    expect(item(null).pending).toMatch(/isn't in effect/);
    expect(item({ givenOn: new Date(), writtenAnswers: { replied: false } }).done).toBe(false);
    expect(item({ givenOn: new Date(), writtenAnswers: { replied: true, withdrawn: false } }).done).toBe(true);
    expect(item({ notApplicable: true, notApplicableReason: "No consent given" })).toMatchObject({ done: true, pending: null });
  });
  it("lists Michigan's checklist items by room under the statute's notice, in two copies", async () => {
    const w = writerFor("move-in-inventory-checklist-mi");
    const ctx = { specItems: [{ room: "Kitchen", name: "Refrigerator" }, { room: "Kitchen", name: "Floor (tile)" }] };
    const v = writtenView(w, { shorter: false, extra: "Patio table\n" }, ctx);
    expect(v.paragraphs[0]).toMatchObject({ bold: true, size: 12, top: true });
    expect(v.paragraphs[0].text).toMatch(/^You should complete this checklist, noting the condition of the rental property, and return it to the landlord within 7 days/);
    const text = v.paragraphs.map((p) => p.heading || p.text).join("\n");
    expect(text).toMatch(/Kitchen\nRefrigerator: _+\nFloor \(tile\): _+/);
    expect(text).toMatch(/Other items owned by Landlord\nPatio table: _+/);
    expect(text).toMatch(/Draperies and window coverings: _+/);
    expect(v.left).toEqual([]);
    expect(v.copies).toBe(2);
    expect(writtenView(w, { shorter: true, days: "3" }, ctx).paragraphs[1].text).toMatch(/within 3 days/);
    const pdf = await buildWrittenDocumentPdf({ title: v.title, paragraphs: v.paragraphs, copies: v.copies, property: { address1: "1 Main St", city: "Lansing", state: "MI", zip: "48933" }, entity: { legalName: "Owner LLC" }, tenants: ["Pat Doe"], lease: {} });
    expect((pdf.toString("latin1").match(/\/Type \/Page\b/g) || []).length).toBeGreaterThanOrEqual(2);
  });
  it("writes New York's inspection offer with the tenant's answer", () => {
    const v = writtenView(writerFor("move-in-inspection-agreement-ny"), { contact: "555-0100" });
    const text = v.paragraphs.map((p) => p.text).join(" ");
    expect(text).toMatch(/opportunity to inspect the premises with Landlord or Landlord's agent, before Tenant begins occupancy/);
    expect(text).toMatch(/may not keep any part of the deposit for a condition, defect or damage noted/);
    expect(text).toMatch(/I request the inspection/);
    expect(v.left).toEqual([]);
  });
  it("sets Wisconsin's check-in deadline 7 days after the start, and warns on an earlier one", () => {
    const w = writerFor("check-in-notice-wi");
    const lease = { startDate: new Date("2027-03-01T00:00:00Z") };
    expect(writtenView(w, { inWriting: true }, { lease }).paragraphs[0].text).toMatch(/by March 8, 2027/);
    expect(writtenView(w, { inWriting: true }, { lease }).paragraphs[2].text).toMatch(/must be made in writing/);
    expect(writtenView(w, { deadline: "March 5, 2027", inWriting: false }, { lease }).warnings.join(" ")).toMatch(/March 8, 2027 or later/);
    expect(writtenView(w, { deadline: "March 10, 2027", inWriting: false }, { lease }).warnings).toHaveLength(1);
    expect(writtenView(w, {}, {}).warnings.join(" ")).toMatch(/no start date/);
  });
  it("makes Michigan's termination checklist on the move-in checklist's form, with move-out conditions and the damages claimed", () => {
    const moveIn = writtenView(writerFor("move-in-inventory-checklist-mi"), { extra: "Patio table" }, { specItems: [{ specType: "appliance", specId: "a1", room: "Kitchen", name: "Refrigerator" }] });
    const doc = michiganTerminationChecklist({
      moveInAnswers: { extra: "Patio table", _items: [{ specType: "appliance", specId: "a1", room: "Kitchen", name: "Refrigerator" }] },
      specItems: [],
      inspection: { inspectedOn: new Date("2027-08-31T00:00:00Z"), items: [{ specType: "appliance", specId: "a1", room: "Kitchen", name: "Refrigerator", condition: "DAMAGED", note: "Dented door" }, { specType: "fixture", specId: "f9", room: "Bath", name: "Toilet", condition: "GOOD" }] },
      claims: ["Kitchen: refrigerator, dented door"],
    });
    const text = doc.paragraphs.map((p) => p.heading || p.text).join("\n");
    expect(doc.paragraphs[0]).toEqual(moveIn.paragraphs[0]);
    expect(text).toMatch(/Kitchen\nRefrigerator: Damaged: Dented door/);
    expect(text).toMatch(/Bath\nToilet: Good/);
    expect(text).toMatch(/Other items owned by Landlord\nPatio table: _+/);
    expect(text).toMatch(/Damages Landlord claims were caused by Tenant\n- Kitchen: refrigerator, dented door/);
    expect(text).toMatch(/move-out inspection on August 31, 2027/);
    expect(doc.unrated).toBe(0);
  });
});
