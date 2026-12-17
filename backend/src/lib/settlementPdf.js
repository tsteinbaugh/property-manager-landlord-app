// The deposit return's documents (Taylor, 2026-12-04): the itemized statement
// (with the place's required wording, a signature line, and the receipts and
// move-out photos behind the charges), Florida's notice of intention in the
// statute's form, and the receipt a tenant signs when the statement or refund
// is handed over. Laid out like the addendum PDF (addendumPdf.js). The route
// gathers the data and images; these only draw.
const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");
const SVGtoPDF = require("svg-to-pdfkit");
const { documentTime } = require("./generateLeasePdf");

const LOGO_SVG = fs.readFileSync(path.join(__dirname, "../assets/logo.svg"), "utf8");
const money = (n) => `${Number(n) < 0 ? "-" : ""}$${Math.abs(Number(n || 0)).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const longDay = (d) => (d ? new Date(`${String(d instanceof Date ? d.toISOString() : d).slice(0, 10)}T12:00:00Z`).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }) : "");

function pdf(build, { generatedAt = new Date(), timeZone = null } = {}) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 54, bufferPages: true });
    const chunks = [];
    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);
    const logoWidth = 50;
    SVGtoPDF(doc, LOGO_SVG, doc.page.margins.left, doc.page.margins.top, { width: logoWidth, height: logoWidth * (340 / 320) });
    doc.y = doc.page.margins.top + logoWidth * (340 / 320) + 10;
    build(doc);
    const madeLabel = `Generated ${documentTime(generatedAt, timeZone)}`;
    const { count } = doc.bufferedPageRange();
    for (let i = 0; i < count; i++) {
      doc.switchToPage(i);
      doc.font("Helvetica").fontSize(8).fillColor("#94a3b8");
      const label = `${madeLabel} · Page ${i + 1} of ${count}`;
      const x = doc.page.margins.left + (doc.page.width - doc.page.margins.left - doc.page.margins.right - doc.widthOfString(label)) / 2;
      doc.text(label, x, doc.page.height - 40, { lineBreak: false });
      doc.fillColor("black");
    }
    doc.end();
  });
}

function header(doc, title, d) {
  doc.font("Helvetica-Bold").fontSize(16).text(title, { align: "center" });
  doc.moveDown(1);
  doc.font("Helvetica").fontSize(10);
  const line = (label, value) => {
    if (!value) return;
    doc.font("Helvetica-Bold").text(`${label}: `, { continued: true }).font("Helvetica").text(value);
  };
  line("Date", d.dateText || longDay(d.date));
  line("From (Landlord)", [d.landlord, d.landlordAddress].filter(Boolean).join(", "));
  line("To (Tenant)", d.tenants.join(", "));
  line("Property", d.property);
  line("Tenancy ended", longDay(d.tenancyEnded));
  line("Moved out", longDay(d.movedOut));
  doc.moveDown(1);
}

function row(doc, label, amount, { bold = false, note = null } = {}) {
  const left = doc.page.margins.left;
  const width = doc.page.width - left - doc.page.margins.right;
  if (doc.y > doc.page.height - 100) doc.addPage();
  const y = doc.y;
  doc.font(bold ? "Helvetica-Bold" : "Helvetica").fontSize(10);
  doc.text(label, left, y, { width: width - 110 });
  const after = doc.y;
  doc.text(money(amount), left + width - 100, y, { width: 100, align: "right" });
  doc.y = Math.max(after, doc.y);
  if (note) doc.font("Helvetica").fontSize(8).fillColor("#64748b").text(note, left + 12, doc.y, { width: width - 130 }).fillColor("black");
  doc.x = left;
  doc.moveDown(0.3);
}

function signature(doc, who, { sworn = false } = {}) {
  doc.moveDown(2);
  if (doc.y > doc.page.height - 140) doc.addPage();
  doc.font("Helvetica").fontSize(10);
  if (sworn) {
    doc.text("Signed under the pains and penalties of perjury.");
    doc.moveDown(1);
  }
  doc.text(`${who}: _________________________________   Date: ______________`);
}

// d: { date, landlord, landlordAddress, tenants[], property, tenancyEnded,
// movedOut, figures, payableTo, refundMethod, requiredText, sworn,
// images: [{ caption, buffer }], enclosures: [names] }
function buildStatementPdf(d, opts) {
  return pdf((doc) => {
    header(doc, "Itemized Statement of Security Deposit", d);
    const f = d.figures;
    doc.font("Helvetica-Bold").fontSize(11).text("Deposits held");
    doc.moveDown(0.3);
    if (!f.deposits.length) row(doc, "No deposit held", 0);
    for (const dep of f.deposits) row(doc, dep.type === "PET" ? "Pet deposit" : dep.type === "LAST_MONTH" ? "Last month's rent paid in advance, left over" : "Security deposit", dep.amountHeld);
    if (f.interest) row(doc, "Interest on the deposit", f.interest);
    doc.moveDown(0.6);
    doc.font("Helvetica-Bold").fontSize(11).text("Deductions");
    doc.moveDown(0.3);
    if (f.rentOwed) row(doc, "Unpaid rent", f.rentOwed);
    if (f.lateFeesOwed) row(doc, "Unpaid late fees", f.lateFeesOwed);
    for (const c of f.charges) {
      const notes = [];
      if (c.repair) {
        const n = (c.repair.files?.length || 0) + (c.repair.receipts?.length || 0);
        const done = c.repair.status === "CLOSED" && c.repair.actualCost != null;
        notes.push(`Repair: ${c.repair.title}${done ? "" : c.repair.estimatedCost != null ? " (estimate; the repair isn't finished)" : ""}${n ? `; ${n === 1 ? "invoice or receipt" : "invoices and receipts"} attached` : ""}`);
      }
      if (c.inspectionItemId) notes.push("Recorded on the move-out inspection; photos attached where taken");
      row(doc, c.description, c.amount, { note: notes.join(". ") || null });
    }
    if (!f.rentOwed && !f.lateFeesOwed && !f.charges.length) row(doc, "No deductions", 0);
    row(doc, "Total deductions", f.totalOwed, { bold: true });
    if (f.paymentsTotal) row(doc, "Paid by the tenant since move-out", f.paymentsTotal);
    doc.moveDown(0.6);
    if (f.refundDue > 0) {
      row(doc, "Refund due to the tenant", f.refundDue, { bold: true });
      if (d.split) {
        doc.font("Helvetica").fontSize(10).text(`As every tenant agreed in Addendum ${d.split.number}, the refund is paid to each tenant separately${d.refundMethod ? `, ${d.refundMethod}` : ""}:`);
        for (const s of d.split.shares) doc.text(`• ${s.name}: ${money(s.amount)} (${s.percent}%)`, { indent: 12 });
      } else {
        doc.font("Helvetica").fontSize(10).text(`The refund of ${money(f.refundDue)}${d.refundMethod ? ` is sent ${d.refundMethod}` : " is enclosed"}${d.payableTo ? `, payable to ${d.payableTo}` : ""}.`);
      }
    } else if (f.balanceOwed > 0) {
      row(doc, "Balance the tenant owes", f.balanceOwed, { bold: true });
      doc.font("Helvetica").fontSize(10).text(`The deductions are more than the deposit held. Please pay the balance of ${money(f.balanceOwed)} to ${d.landlord}${d.landlordAddress ? `, ${d.landlordAddress}` : ""}.`);
    } else {
      row(doc, "Nothing is due either way", 0, { bold: true });
    }
    if (d.requiredText) {
      doc.moveDown(1);
      // Michigan: 12-point bold at least 4 points larger than the body (10).
      doc.font("Helvetica-Bold").fontSize(14).text(d.requiredText);
      doc.font("Helvetica").fontSize(10);
    }
    signature(doc, `Landlord (${d.landlord})`, { sworn: d.sworn });
    if (d.enclosures?.length) {
      doc.moveDown(1.5);
      doc.font("Helvetica-Bold").fontSize(10).text("Also enclosed");
      doc.font("Helvetica").fontSize(10);
      for (const e of d.enclosures) doc.text(`• ${e}`);
    }
    for (const img of d.images || []) {
      doc.addPage();
      doc.font("Helvetica-Bold").fontSize(10).text(img.caption);
      doc.moveDown(0.5);
      try {
        doc.image(img.buffer, { fit: [doc.page.width - 108, doc.page.height - 200], align: "center" });
      } catch {
        doc.font("Helvetica").text("(This image couldn't be drawn; it's enclosed separately.)");
      }
    }
  }, opts);
}

// Florida's notice of intention, in the form of Fla. Stat. § 83.49(3)(a).
function buildFloridaNoticePdf(d, opts) {
  return pdf((doc) => {
    header(doc, "Notice of Intention to Impose Claim on Security Deposit", d);
    const f = d.figures;
    const reasons = [f.rentOwed ? "unpaid rent" : null, f.lateFeesOwed ? "unpaid late fees" : null, ...f.charges.map((c) => c.description)].filter(Boolean).join("; ");
    doc.font("Helvetica").fontSize(11);
    doc.text(
      `This is a notice of my intention to impose a claim for damages in the amount of ${money(Math.min(f.totalOwed, f.depositsHeld + (f.interest || 0)))} upon your security deposit, due to ${reasons || "_______________"}. It is sent to you as required by s. 83.49(3), Florida Statutes. You are hereby notified that you must object in writing to this deduction from your security deposit within 15 days after the time you receive this notice or I will be authorized to deduct my claim from your security deposit. Your objection must be sent to ${d.landlordAddress || "_______________"}.`,
      { align: "justify" },
    );
    doc.moveDown(1);
    doc.font("Helvetica-Bold").fontSize(10).text("The claim, itemized");
    doc.moveDown(0.3);
    if (f.rentOwed) row(doc, "Unpaid rent", f.rentOwed);
    if (f.lateFeesOwed) row(doc, "Unpaid late fees", f.lateFeesOwed);
    for (const c of f.charges) row(doc, c.description, c.amount);
    row(doc, "Total", f.totalOwed, { bold: true });
    signature(doc, `Landlord (${d.landlord})`);
  }, opts);
}

// The day in the landlord's own time zone (the server's clock is UTC).
function localDay(date, timeZone) {
  const opts = { year: "numeric", month: "long", day: "numeric" };
  try {
    return new Date(date).toLocaleDateString("en-US", { ...opts, timeZone: timeZone || undefined });
  } catch {
    return new Date(date).toLocaleDateString("en-US", opts);
  }
}

// d: { date, landlord, property, recipient, handedOn, what: [lines] }
function buildDeliveryReceiptPdf(d, opts) {
  return pdf((doc) => {
    doc.font("Helvetica-Bold").fontSize(16).text("Receipt", { align: "center" });
    doc.moveDown(1);
    doc.font("Helvetica").fontSize(11);
    doc.text(`Property: ${d.property}`);
    doc.text(`Landlord: ${d.landlord}`);
    doc.moveDown(1);
    doc.text(`I, ${d.recipient}, received the following from the Landlord by hand on ${d.handedOn ? longDay(d.handedOn) : "____________________"}:`);
    doc.moveDown(0.5);
    for (const w of d.what) doc.text(`• ${w}`, { indent: 12 });
    doc.moveDown(2);
    doc.text(`Received by (${d.recipient}): _________________________________   Date: ______________`);
    doc.moveDown(1.5);
    doc.text(`Delivered by (${d.landlord}): ____________________________   Date: ______________`);
  }, opts);
}

module.exports = { pdf, localDay, buildStatementPdf, buildFloridaNoticePdf, buildDeliveryReceiptPdf, money, longDay };
