// The PDF of a formal notice (Notifications part 4, 2026-12-12; lib/formalNotices.js):
// the frozen text as sent, at 12 point, on the deposit statement's page frame.
const { pdf } = require("./settlementPdf");

function buildNoticePdf(text, { generatedAt = new Date(), timeZone = null } = {}) {
  return pdf((doc) => {
    doc.font("Helvetica-Bold").fontSize(16).text(text.title, { align: "center" });
    doc.moveDown(1);
    doc.font("Helvetica").fontSize(12);
    // A notice dated at the top (visit notices, Taylor 2026-12-12).
    if (text.dateLine) {
      doc.text(text.dateLine);
      doc.moveDown(0.5);
    }
    doc.text(text.to);
    doc.moveDown(0.5);
    doc.text(text.leaseLine);
    doc.moveDown(1);
    const [first, ...rest] = text.paragraphs;
    if (first) {
      doc.text(first);
      doc.moveDown(0.6);
    }
    for (const line of text.lines || []) {
      const bold = /^Total due:/.test(line);
      doc.font(bold ? "Helvetica-Bold" : "Helvetica").text(line, { indent: 18 });
    }
    if ((text.lines || []).length) doc.moveDown(0.6);
    doc.font("Helvetica");
    for (const p of rest) {
      doc.text(p);
      doc.moveDown(0.6);
    }
    doc.moveDown(1);
    for (const s of text.signoff || []) doc.text(s);
  }, { generatedAt, timeZone });
}

module.exports = { buildNoticePdf };
