// The inspection report the tenant signs (Taylor, 2026-12-03; docs/product-spec.md):
// room by room, each item's condition, note and photos, the move-in beside the
// move-out, room for the tenant's comments, and signature lines. Same look and
// pdfkit guards as the lease PDF (generateLeasePdf.js): the footer is drawn with
// `lineBreak: false` after every page exists, so it never adds blank pages.
const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");
const SVGtoPDF = require("svg-to-pdfkit");
const { documentTime } = require("./generateLeasePdf");

const LOGO_SVG = fs.readFileSync(path.join(__dirname, "../assets/logo.svg"), "utf8");
const CONDITION = { GOOD: "Good", FAIR: "Fair", POOR: "Poor", MISSING: "Missing", DAMAGED: "Damaged" };
const TITLE = { MOVE_IN: "Move-in Inspection", MOVE_OUT: "Move-out Inspection", RENEWAL: "Walk-through Before Renewal", TENANT_FORM: "Tenant's Move-in Form" };
// A photo's date (2026-12-05): when it was taken, from its own data, or else when it was uploaded.
function photoDate(m) {
  if (m.takenAt) {
    const [d, t] = m.takenAt.split("T");
    const [y, mo, da] = d.split("-").map(Number);
    const [h, mi] = t.split(":").map(Number);
    const when = new Date(Date.UTC(y, mo - 1, da, h, mi));
    return `Taken ${when.toLocaleString("en-US", { month: "short", day: "numeric", year: "numeric", hour: "numeric", minute: "2-digit", timeZone: "UTC" })}`;
  }
  return m.uploadedAt ? `Uploaded ${new Date(m.uploadedAt).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}` : "";
}
const PARTY = { LANDLORD: "Landlord", TENANT: "Tenant" };
const PHOTO_W = 150;
const PHOTO_H = 112;

function formatDay(date) {
  if (!date) return null;
  const d = new Date(date);
  return d.toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" });
}

// inspection: with items (each with media and, on a move-out, moveIn) and its
// own media; images: Map of media id to a JPEG Buffer, already shrunk (the
// ones that could be read); tenants: names of the tenants on the lease.
function buildInspectionPdf({ inspection, property, entity, tenants, lease, images = new Map(), generatedAt = new Date(), timeZone = null }) {
  return new Promise((resolve, reject) => {
    const doc = new PDFDocument({ margin: 54, bufferPages: true });
    const chunks = [];
    doc.on("data", (c) => chunks.push(c));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    const left = doc.page.margins.left;
    const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
    const bottom = () => doc.page.height - doc.page.margins.bottom;
    const room = (h) => {
      if (doc.y + h > bottom()) doc.addPage();
    };
    const moveOut = inspection.kind === "MOVE_OUT";
    // Move-out and the renewal walk-through show each item's move-in beside it.
    const besideMoveIn = moveOut || inspection.kind === "RENEWAL";
    const madeLabel = `Generated ${documentTime(generatedAt, timeZone)}`;

    const logoWidth = 50;
    const logoHeight = logoWidth * (340 / 320);
    SVGtoPDF(doc, LOGO_SVG, left, doc.page.margins.top, { width: logoWidth, height: logoHeight });
    doc.y = doc.page.margins.top + logoHeight + 10;
    doc.font("Helvetica-Bold").fontSize(18).text(TITLE[inspection.kind], { align: "center" });
    doc.font("Helvetica").fontSize(9).fillColor("#64748b").text(madeLabel, { align: "center" }).fillColor("black");
    doc.moveDown(0.75);

    const address = [property.address1, property.address2, `${property.city}, ${property.state} ${property.zip}`].filter(Boolean).join(", ");
    const facts = [
      ["Property", address],
      ["Landlord", entity?.legalName || null],
      ["Tenants", tenants.length ? tenants.join(", ") : null],
      ["Lease", [formatDay(lease.startDate), formatDay(lease.endDate)].filter(Boolean).join(" to ") || null],
      [inspection.kind === "TENANT_FORM" ? "Date the tenant completed it" : "Date inspected", formatDay(inspection.inspectedOn) || "________________"],
      // Responses (2026-12-05): who filled it in, and when it went for review.
      [inspection.kind === "TENANT_FORM" ? "Returned to the landlord" : "Given for review", inspection.response?.givenForReviewOn ? formatDay(inspection.response.givenForReviewOn) : null],
    ];
    for (const [label, value] of facts) {
      if (!value) continue;
      doc.font("Helvetica-Bold").fontSize(10).text(`${label}: `, { continued: true }).font("Helvetica").text(value);
    }
    doc.moveDown(0.5);
    doc.font("Helvetica").fontSize(10).text(
      moveOut
        ? "This report records the condition of the home and the items listed, room by room, on the date inspected after the tenancy ended, beside their condition at move-in."
        : inspection.kind === "RENEWAL"
          ? "This report records the condition of the home and the items listed, room by room, on the date inspected during the tenancy, before the lease is renewed, beside their condition at move-in."
          : inspection.response?.recordsOnly
            ? "The landlord's own record of the condition of the home and the items listed, room by room, on the date inspected before the tenancy began. The tenant's own record is the tenant's move-in form."
            : inspection.kind === "TENANT_FORM"
            ? "The tenant's record of the condition of the home and the items listed, room by room, at the start of the tenancy, with the landlord's answer to each."
            : "This report records the condition of the home and the items listed, room by room, on the date inspected before the tenancy began.",
    );
    doc.moveDown(0.75);

    function media(list) {
      const pictures = list.filter((m) => images.has(m.id));
      const others = list.filter((m) => !images.has(m.id));
      for (let i = 0; i < pictures.length; i += 3) {
        room(PHOTO_H + 20);
        const y = doc.y;
        pictures.slice(i, i + 3).forEach((m, j) => {
          try {
            doc.image(images.get(m.id), left + j * (PHOTO_W + 10), y, { fit: [PHOTO_W, PHOTO_H] });
            doc.font("Helvetica").fontSize(7.5).fillColor("#475569").text(photoDate(m), left + j * (PHOTO_W + 10), y + PHOTO_H + 2, { width: PHOTO_W, lineBreak: false }).fillColor("black");
          } catch {
            // An unreadable image is listed by name below instead.
            others.push(m);
          }
        });
        doc.x = left;
        doc.y = y + PHOTO_H + 16;
      }
      if (others.length) {
        doc.font("Helvetica").fontSize(9).fillColor("#475569");
        doc.text(`${others.length === 1 ? "On file" : `${others.length} on file`}: ${others.map((m) => `${m.contentType.startsWith("video/") ? "video" : "photo"} ${m.fileName}${photoDate(m) ? ` (${photoDate(m).toLowerCase()})` : ""}`).join("; ")}`, left, doc.y, { width });
        doc.fillColor("black");
      }
    }

    if (inspection.media?.length) {
      room(40);
      doc.font("Helvetica-Bold").fontSize(12).text("Whole home", left, doc.y, { width });
      doc.moveDown(0.25);
      media(inspection.media);
      doc.moveDown(0.5);
    }

    // Each party's answer under an item: true and accurate, or disputed with
    // its note and photos; on an original item, the answer of the party who
    // filled it in is its answer to the other's dispute (2026-12-09).
    const filledBy = inspection.response?.filledBy || (inspection.kind === "TENANT_FORM" ? "TENANT" : "LANDLORD");
    function reviews(item) {
      const order = [...(item.reviews || [])].sort((a, b) => (a.party === filledBy) - (b.party === filledBy));
      for (const r of order) {
        const answer = !item.addedBy && r.party === filledBy;
        const head = answer ? (r.verdict === "DISPUTED" ? `${PARTY[r.party]} disagrees with the dispute: ` : `${PARTY[r.party]} agrees with the dispute`) : r.verdict === "DISPUTED" ? `${PARTY[r.party]} disputes: ` : `${PARTY[r.party]}: `;
        const body = answer
          ? r.verdict === "DISPUTED"
            ? r.note || ""
            : `${r.agreedCondition ? `; the condition is now ${CONDITION[r.agreedCondition]}` : ""}${r.note ? `: ${r.note}` : ""}` || "."
          : r.verdict === "DISPUTED"
            ? r.note || ""
            : "True and accurate";
        doc.font("Helvetica-Bold").fontSize(9.5).fillColor(r.verdict === "DISPUTED" ? "#b91c1c" : "#047857").text(head, left, doc.y, { width, continued: true });
        doc.font("Helvetica").fillColor("black").text(body);
        if (r.media?.length) media(r.media);
      }
    }

    const original = inspection.items.filter((i) => !i.addedBy);
    const additions = inspection.items.filter((i) => i.addedBy);
    let currentRoom = null;
    for (const item of original) {
      if (item.room !== currentRoom) {
        currentRoom = item.room;
        room(60);
        doc.moveDown(0.4);
        doc.font("Helvetica-Bold").fontSize(13).text(item.room, left, doc.y, { width });
        doc.moveTo(left, doc.y + 2).lineTo(left + width, doc.y + 2).strokeColor("#cbd5e1").stroke().strokeColor("black");
        doc.moveDown(0.4);
      }
      room(36);
      doc.font("Helvetica-Bold").fontSize(10).text(`${item.name}: `, left, doc.y, { width, continued: true });
      doc.font("Helvetica").text(CONDITION[item.condition] || "Not rated");
      if (besideMoveIn) {
        const before = item.moveIn ? `${CONDITION[item.moveIn.condition] || "Not rated"}${item.moveIn.note ? ` (${item.moveIn.note})` : ""}` : "not on the move-in inspection";
        doc.font("Helvetica").fontSize(9).fillColor("#475569").text(`At move-in: ${before}`, { width }).fillColor("black");
      }
      if (item.note) doc.font("Helvetica").fontSize(10).text(`Note: ${item.note}`, { width });
      if (item.media?.length) media(item.media);
      reviews(item);
      doc.moveDown(0.4);
    }

    if (additions.length) {
      room(60);
      doc.moveDown(0.4);
      doc.font("Helvetica-Bold").fontSize(13).text(`Added by the ${PARTY[additions[0].addedBy].toLowerCase()} in the response`, left, doc.y, { width });
      doc.moveTo(left, doc.y + 2).lineTo(left + width, doc.y + 2).strokeColor("#cbd5e1").stroke().strokeColor("black");
      doc.moveDown(0.4);
      for (const item of additions) {
        room(36);
        doc.font("Helvetica-Bold").fontSize(10).text(`${item.room}, ${item.name}: `, left, doc.y, { width, continued: true });
        doc.font("Helvetica").text(CONDITION[item.condition] || "No condition given");
        if (item.note) doc.font("Helvetica").fontSize(10).text(`Note: ${item.note}`, { width });
        if (item.media?.length) media(item.media);
        reviews(item);
        doc.moveDown(0.4);
      }
    }

    if (inspection.notes) {
      room(50);
      doc.moveDown(0.4);
      doc.font("Helvetica-Bold").fontSize(12).text("Notes", left, doc.y, { width });
      doc.font("Helvetica").fontSize(10).text(inspection.notes, { width });
    }

    // The response's comments and dates once there is one; until then, room for
    // the other party to disagree or add, then signatures.
    const r = inspection.response;
    const answerer = PARTY[r?.responder || "TENANT"];
    if (r?.recordsOnly) {
      // The landlord's own record (MI, AZ, WI): no tenant comments or signatures.
    } else if (r?.responseSubmittedAt || inspection.responseSubmittedAt) {
      const line = (label, at, due, late, comments) => {
        room(50);
        doc.moveDown(0.6);
        doc.font("Helvetica-Bold").fontSize(12).text(label, left, doc.y, { width });
        doc.font("Helvetica").fontSize(9).fillColor("#475569").text(`Submitted ${formatDay(at)}${due ? `; due ${formatDay(due)}` : ""}${late ? " (late)" : ""}.`, { width }).fillColor("black");
        if (comments) doc.font("Helvetica").fontSize(10).text(comments, { width });
      };
      line(`${answerer}'s response`, inspection.responseSubmittedAt, r?.responseDue, r?.responseLate, inspection.responseComments);
      if (inspection.replySubmittedAt) line(`${PARTY[r?.filledBy || "LANDLORD"]}'s reply`, inspection.replySubmittedAt, r?.replyDue, r?.replyLate, inspection.replyComments);
    } else {
      room(150);
      doc.moveDown(0.8);
      doc.font("Helvetica-Bold").fontSize(12).text(`${answerer}'s comments`, left, doc.y, { width });
      doc.font("Helvetica").fontSize(9).fillColor("#475569").text(`Anything the ${answerer.toLowerCase()} disagrees with or wants to add:`, { width }).fillColor("black");
      for (let i = 0; i < 5; i++) {
        doc.moveDown(1.2);
        doc.moveTo(left, doc.y).lineTo(left + width, doc.y).strokeColor("#94a3b8").stroke().strokeColor("black");
      }
    }

    const signers = [entity?.legalName ? `Landlord: ${entity.legalName}` : "Landlord", ...(r?.recordsOnly ? [] : tenants.map((t) => `Tenant: ${t}`))];
    if (!tenants.length && !r?.recordsOnly) signers.push("Tenant");
    room(40 + signers.length * 46);
    doc.moveDown(1.2);
    doc.font("Helvetica-Bold").fontSize(12).text("Signatures", left, doc.y, { width });
    doc.font("Helvetica").fontSize(9).fillColor("#475569").text(r?.recordsOnly ? "The landlord's record." : "Signing confirms the report was received and reviewed; it isn't agreement with anything disputed, and the comments and responses above are part of it.", { width }).fillColor("black");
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

    const { count } = doc.bufferedPageRange();
    for (let i = 0; i < count; i++) {
      doc.switchToPage(i);
      doc.font("Helvetica").fontSize(8).fillColor("#94a3b8");
      const label = [TITLE[inspection.kind], madeLabel, `Page ${i + 1} of ${count}`].join(" · ");
      doc.text(label, left + (width - doc.widthOfString(label)) / 2, doc.page.height - 40, { lineBreak: false });
      doc.fillColor("black");
    }
    doc.end();
  });
}

module.exports = { buildInspectionPdf };
