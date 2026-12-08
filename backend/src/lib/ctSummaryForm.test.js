const { PDFDocument } = require("pdf-lib");
const { ctSummaryValues } = require("./ctSummaryForm");
const { buildLeasePdf } = require("./generateLeasePdf");
const { moneyBlock } = require("./leaseSummary");

// Connecticut's Rental Terms Summary Form as page one (Conn. Gen. Stat. § 47a-7d(d), 2026-12-08).
const lease = { startDate: "2027-01-01", endDate: "2027-12-31", leaseType: "FIXED", monthlyRent: 1600, rentDueDay: 1, facts: {}, fees: [{ name: "Trash", amount: "30.00", frequency: "MONTHLY", required: true, due: "WITH_RENT" }, { name: "Storage locker", amount: "40.00", frequency: "MONTHLY", required: false }] };
const property = { address1: "12 Elm St", address2: "Unit 3", city: "Hartford", state: "CT", zip: "06103", facts: {} };
const tenants = [{ firstName: "Ana", lastName: "Lopez", role: "PRIMARY" }, { firstName: "Gia", lastName: "G", role: "GUARANTOR" }];

describe("Connecticut's Rental Terms Summary Form", () => {
  it("fills each box from the lease, with the lease's own monthly total", () => {
    const v = ctSummaryValues({ lease, property, entity: { legalName: "Owner LLC", entityType: "LLC", contactPhone: "860-555-0100" }, tenants, summary: moneyBlock({ lease, property }) });
    expect(v.premises).toBe("12 Elm St, Unit 3\nHartford, CT 06103");
    expect(v.tenants).toBe("Ana Lopez");
    expect(v.landlord).toMatch(/^Owner LLC\nSigning for the Landlord: _+$/);
    expect(v.contact).toBe("Owner LLC\n860-555-0100");
    expect(v.term).toBe("January 1, 2027 to December 31, 2027");
    expect(v.rent).toBe("$1,630.00 per month");
    expect(v.other).toMatch(/^Included in the total rent: base rent \$1,600\.00; trash \$30\.00\.\nOnly if Tenant chooses them \(not in the total\): storage locker \$40\.00 per month\.$/);
    // A person signs for themself; a manager is the point of contact.
    const p = ctSummaryValues({ lease: { ...lease, leaseType: "MONTH_TO_MONTH", endDate: null }, property: { ...property, facts: { managerCompany: "Oak Co.", managerPhone: "1" } }, entity: { legalName: "Pat Owner", entityType: "PERSONAL" }, tenants, summary: moneyBlock({ lease, property }) });
    expect([p.landlord, p.contact, p.term]).toEqual(["Pat Owner", "Oak Co.\n1", "Starts January 1, 2027; month to month"]);
  });

  it("is page one of a Connecticut lease, and only Connecticut's", async () => {
    const args = { lease, property, entity: { legalName: "Owner LLC", entityType: "LLC" }, tenants, clauses: [] };
    const ct = await buildLeasePdf(args);
    const co = await buildLeasePdf({ ...args, property: { ...property, state: "CO" } });
    expect(ct.warnings).toEqual([]);
    const [ctDoc, coDoc] = [await PDFDocument.load(ct), await PDFDocument.load(co)];
    expect(ctDoc.getPageCount()).toBe(coDoc.getPageCount() + 1);
    // Flattened: nothing left to type into.
    expect(ctDoc.getForm().getFields()).toHaveLength(0);
  });
});
