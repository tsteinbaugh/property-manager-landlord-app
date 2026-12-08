// The PDF for a document the app helped the landlord write (writtenDocuments.js,
// 2026-12-05). Same look and pdfkit guards as the inspection report
// (inspectionPdf.js): the footer is drawn with `lineBreak: false` after every
// page exists, so it never adds blank pages.
const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");
const SVGtoPDF = require("svg-to-pdfkit");
const { documentTime } = require("./generateLeasePdf");

const LOGO_SVG = fs.readFileSync(path.join(__dirname, "../assets/logo.svg"), "utf8");
const formatDay = (d) => (d ? new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }) : null);

// `copies`: a form the law has the landlord hand over more than once (Michigan's
// two blank checklists) prints whole, each copy from a new page.
// A paragraph's `size` sets its type size; the body is 12 point, the lease's
// base (Taylor, 2026-12-07; Maine's heat agreement needs at least 12).
function buildWrittenDocumentPdf({ title, paragraphs, property, entity, tenants, lease, copies = 1, generatedAt = new Date(), timeZone = null }) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 54, bufferPages: true });
    const chunks = [];
    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const left = doc.page.margins.left;
    const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
    const room = (h) => {
      if (doc.y + h > doc.page.height - doc.page.margins.bottom) doc.addPage();
    };
    const madeLabel = `Generated ${documentTime(generatedAt, timeZone)}`;

    for (let copy = 1; copy <= copies; copy++) {
      if (copy > 1) doc.addPage();
      const logoWidth = 50;
      const logoHeight = logoWidth * (340 / 320);
      SVGtoPDF(doc, LOGO_SVG, left, doc.page.margins.top, { width: logoWidth, height: logoHeight });
      doc.y = doc.page.margins.top + logoHeight + 10;
      doc.font("Helvetica-Bold").fontSize(18).text(title, { align: "center" });
      doc.font("Helvetica").fontSize(9).fillColor("#64748b").text(copies > 1 ? `${madeLabel} · Copy ${copy} of ${copies}` : madeLabel, { align: "center" }).fillColor("black");
      doc.moveDown(0.75);
      // A notice the law puts at the top of the first page comes before the facts.
      for (const p of paragraphs.filter((x) => x.top)) {
        doc.font(p.bold ? "Helvetica-Bold" : "Helvetica").fontSize(p.size || 12).text(p.text, left, doc.y, { width });
        doc.moveDown(0.5);
      }

      const address = [property.address1, property.address2, `${property.city}, ${property.state} ${property.zip}`].filter(Boolean).join(", ");
      const facts = [
        ["Property", address],
        ["Landlord", entity?.legalName || null],
        ["Tenants", tenants.length ? tenants.join(", ") : null],
        ["Lease", [formatDay(lease.startDate), formatDay(lease.endDate)].filter(Boolean).join(" to ") || null],
      ];
      for (const [label, value] of facts) {
        if (!value) continue;
        doc.font("Helvetica-Bold").fontSize(12).text(`${label}: `, { continued: true }).font("Helvetica").text(value);
      }
      doc.moveDown(0.5);

      for (const p of paragraphs.filter((x) => !x.top)) {
        if (p.heading) {
          room(40);
          doc.moveDown(0.4);
          doc.font("Helvetica-Bold").fontSize(12).text(p.heading, left, doc.y, { width });
          doc.moveDown(0.2);
          continue;
        }
        room(30);
        doc.font(p.bold ? "Helvetica-Bold" : "Helvetica").fontSize(p.size || 12).text(p.text, left, doc.y, { width });
        doc.moveDown(0.4);
      }

      const signers = [entity?.legalName ? `Landlord: ${entity.legalName}` : "Landlord", ...tenants.map((t) => `Tenant: ${t}`)];
      if (!tenants.length) signers.push("Tenant");
      room(40 + signers.length * 46);
      doc.moveDown(1);
      doc.font("Helvetica-Bold").fontSize(12).text("Signatures", left, doc.y, { width });
      for (const s of signers) {
        room(46);
        doc.moveDown(2);
        const y = doc.y;
        doc.moveTo(left, y).lineTo(left + width * 0.62, y).strokeColor("black").stroke();
        doc.moveTo(left + width * 0.7, y).lineTo(left + width, y).stroke();
        doc.font("Helvetica").fontSize(9).text(s, left, y + 3, { width: width * 0.62 });
        doc.text("Date", left + width * 0.7, y + 3, { width: width * 0.3 });
        doc.x = left;
      }
    }

    const { count } = doc.bufferedPageRange();
    for (let i = 0; i < count; i++) {
      doc.switchToPage(i);
      doc.font("Helvetica").fontSize(8).fillColor("#94a3b8");
      const label = [title, madeLabel, `Page ${i + 1} of ${count}`].join(" · ");
      doc.text(label, left + (width - doc.widthOfString(label)) / 2, doc.page.height - 40, { lineBreak: false });
      doc.fillColor("black");
    }
    doc.end();
  });
}

module.exports = { buildWrittenDocumentPdf };
