const fs = require("fs");
const path = require("path");
const crypto = require("crypto");
const { NOTICE_DOCUMENTS, noticeDocumentsFor } = require("./noticeDocuments");

// "Give with this notice" (Taylor, 2026-12-18): each city's paper is shipped
// as the city's own file, matches its fingerprint, and applies only in its city.
describe("notice documents", () => {
  it("ships each city's file as recorded, with its official source and page", () => {
    for (const d of NOTICE_DOCUMENTS) {
      expect(["ALL", "RENT"], d.id).toContain(d.requiredFor);
      expect(d.citation, d.id).toBeTruthy();
      expect(d.download.url, d.id).toMatch(/^https:\/\//);
      if (d.requiredFor !== "ALL") expect(d.offeredWhy, d.id).toBeTruthy();
      expect(d.shipped.some((f) => f.language === "ENGLISH"), d.id).toBe(true);
      for (const f of d.shipped) {
        const local = path.join(__dirname, "../../../frontend/public", f.file);
        expect(fs.existsSync(local), f.file).toBe(true);
        expect(crypto.createHash("sha256").update(fs.readFileSync(local)).digest("hex"), f.file).toBe(f.sha256);
        expect(f.source, f.file).toMatch(/^https:\/\//);
      }
    }
  });

  it("matches the address's city in its state only, and never a property outside the city's limits", () => {
    const lease = (city, state = "CO", facts = {}) => ({ property: { city, state, facts }, leaseTenants: [] });
    expect(noticeDocumentsFor(lease("boulder"))).toHaveLength(1);
    expect(noticeDocumentsFor(lease("Boulder", "MT"))).toHaveLength(0);
    expect(noticeDocumentsFor(lease("Boulder", "CO", { insideCityLimits: false }))).toHaveLength(0);
    expect(noticeDocumentsFor(lease("Brighton"))).toHaveLength(0);
    // The Spanish copy is for a tenant whose language it is.
    const files = noticeDocumentsFor(lease("Denver"), [{ kind: "RENT" }])[0].files;
    expect(files.map((f) => f.forTenant)).toEqual([true, false]);
  });
});
