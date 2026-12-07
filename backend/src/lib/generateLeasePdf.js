const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");
const SVGtoPDF = require("svg-to-pdfkit");
const { runsFor } = require("./clauseFormatting");

// The lease's type size, in points, for every word of it (Taylor, 2026-12-07:
// one base at the largest minimum any place sets for lease text, 12 point;
// clauseFormatting.js rules lift a passage above it where a law wants that).
// Headings sit above it; only the page footer and "Generated" line are smaller.
const BODY_SIZE = 12;

// A copy of frontend/src/assets/logo.svg — duplicated rather than read
// cross-package, since backend and frontend are otherwise fully independent
// here. Keep the two in sync if the logo ever changes. Simple flat-fill SVG
// (no gradients/clip-paths), so svg-to-pdfkit renders it directly onto the
// page without needing to rasterize it first.
const LOGO_SVG = fs.readFileSync(path.join(__dirname, "../assets/logo.svg"), "utf8");

// 1 -> "1st", 22 -> "22nd" (the rent due day, Taylor 2026-11-28).
function ordinal(n) {
  const s = ["th", "st", "nd", "rd"];
  const v = n % 100;
  return n + (s[(v - 20) % 10] || s[v] || s[0]);
}

function money(amount) {
  if (amount === null || amount === undefined) return null;
  return `$${Number(amount).toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

// Lease dates are date-only (stored at midnight UTC), so read them in UTC; the
// server's own timezone would show them a day early west of UTC (2026-11-23).
function formatDate(date) {
  if (!date) return null;
  return new Date(date).toLocaleDateString("en-US", { timeZone: "UTC" });
}

// Assembles a lease PDF from the lease's own key-terms fields (dates, rent,
// deposit, late fee, pet policy — always present regardless of whether the
// builder is used) plus the clauses, already ordered/grouped/numbered and
// {{variable}}-resolved by leaseClauseOrdering.js + clauseVariables.js (the
// exact same functions the JSON API response uses, so the PDF can never
// show different numbering or text than what's displayed on screen). Prints
// a group heading whenever a clause's group differs from the previous one.
// Returns a Buffer, collected from pdfkit's stream events rather than
// written to disk, since the caller uploads it straight to R2.
// `copy` says which document this is (Taylor, 2026-11-29): "DRAFT" (a draft's
// preview, watermarked DRAFT) or "FOR_SIGNATURE" (the copy made when
// the lease is locked, labeled so on the first page and on every page's footer).
// The property's Pets card decides (2026-11-29); an older lease without that
// answer keeps its own Yes/No.
function petPolicyLine(lease, property) {
  const allowed = typeof property?.facts?.petsAllowed === "boolean" ? property.facts.petsAllowed : lease.petPolicy;
  if (!allowed) return "Not allowed";
  return `Allowed${Number(lease.petRentAmount) > 0 ? `, pet rent ${money(lease.petRentAmount)}` : ""}`;
}

function buildLeasePdf({ lease, property, entity, tenants, clauses, copy = "DRAFT", generatedAt = new Date(), timeZone = null }) {
  return new Promise((resolve, reject) => {
    // bufferPages keeps every page in memory instead of flushing it to the
    // output stream as soon as the next page starts, so a page already
    // written (the reserved TOC page below) can still be switched back to
    // and have content added after the rest of the document — and therefore
    // its real page numbers — are known. doc.end() flushes everything for
    // real at the very end.
    const doc = new PDFDocument({ margin: 54, bufferPages: true });
    const chunks = [];
    doc.on("data", (chunk) => chunks.push(chunk));
    doc.on("end", () => resolve(Buffer.concat(chunks)));
    doc.on("error", reject);

    // Section headings record themselves here (label + the page they landed
    // on) as the document is written top to bottom; the reserved TOC page
    // is filled in from this list at the very end, once every page number
    // is actually known. Bounded by design: at most Key Terms + one row per
    // CLAUSE_GROUPS entry + Signatures (14 rows today), comfortably one page
    // — this doesn't attempt to handle a TOC long enough to need a second
    // page itself.
    const tocEntries = [];
    function recordTocEntry(label) {
      tocEntries.push({ label, page: doc.bufferedPageRange().count });
    }

    // A draft's preview gets a "DRAFT" watermark on every page (the copy for
    // signature is labeled instead; see `copyLabel`). Drawn before any other content on the
    // page (and re-drawn on every auto-added page via pageAdded) so it sits
    // behind the text, not on top of it. doc.x/y are restored afterward
    // since drawing at an explicit position otherwise leaves the text-flow
    // cursor in the wrong place for what follows. Font family/size are
    // restored too, and not via doc.save()/restore() — those only cover the
    // PDF graphics state (fill color, transforms, etc.), not pdfkit's own
    // font-selection state (this._font/this._fontSize). Without this, a
    // clause body long enough to overflow onto a new page mid-sentence
    // triggers this handler while that text is still being wrapped, and the
    // rest of it silently renders in the watermark's Helvetica-Bold 80pt
    // instead of the clause's actual font — caught by reading a generated
    // multi-page PDF back page-by-page, not by inspection.
    function drawWatermark() {
      const { x: origX, y: origY, _font: origFont, _fontSize: origFontSize } = doc;
      // A paragraph of several styled runs (`continued`) that crosses onto
      // this page keeps its line wrapper in doc._wrapper; drawing the
      // watermark's text would use that wrapper and then drop it, so the
      // next run restarted at the margin on top of the last (2026-12-07).
      const { _wrapper: origWrapper, _textOptions: origTextOptions } = doc;
      doc._wrapper = null;
      doc._textOptions = null;
      doc.save();
      doc.rotate(-45, { origin: [doc.page.width / 2, doc.page.height / 2] });
      doc.font("Helvetica-Bold").fontSize(80).fillColor("#94a3b8", 0.25);
      doc.text("DRAFT", 0, doc.page.height / 2 - 40, { width: doc.page.width, align: "center" });
      doc.restore();
      doc.fillColor("black");
      doc.x = origX;
      doc.y = origY;
      if (origFont) doc._font = origFont;
      doc._fontSize = origFontSize;
      doc._wrapper = origWrapper;
      doc._textOptions = origTextOptions;
    }
    if (copy === "DRAFT") {
      drawWatermark();
      doc.on("pageAdded", drawWatermark);
    }
    // When it was made, in the landlord's time zone, on the first page and in
    // every footer (Taylor, 2026-11-29).
    const when = documentTime(generatedAt, timeZone);
    // Only a draft says what it is; the copy for signature carries no label, since
    // it gets printed and signed and "unsigned" would then be wrong (Taylor, 2026-11-29).
    const copyLabel = copy === "DRAFT" ? "Draft, not for signing" : null;
    // "Generated", never "locked", on the copy for signature too: it gets printed
    // and signed (Taylor, 2026-11-29).
    const madeLabel = `Generated ${when}`;

    const logoWidth = 50;
    const logoHeight = logoWidth * (340 / 320); // matches logo.svg's viewBox aspect ratio
    SVGtoPDF(doc, LOGO_SVG, doc.page.margins.left, doc.page.margins.top, { width: logoWidth, height: logoHeight });
    doc.y = doc.page.margins.top + logoHeight + 10;

    doc.font("Helvetica-Bold").fontSize(18).text("Residential Lease Agreement", { align: "center" });
    if (copyLabel) doc.font("Helvetica-Bold").fontSize(BODY_SIZE).fillColor("#b45309").text(copyLabel.toUpperCase(), { align: "center" });
    doc.font("Helvetica").fontSize(9).fillColor("#64748b").text(madeLabel, { align: "center" });
    doc.fillColor("black");
    doc.moveDown(0.75);

    // Nothing else in this document distinguishes app-generated clause language
    // from a document a licensed attorney reviewed for this specific property's
    // state/city/county — this disclaimer exists to make that distinction explicit,
    // the same reason Zillow includes an equivalent one on its own templates.
    doc
      .font("Helvetica")
      .fontSize(BODY_SIZE)
      .fillColor("#64748b")
      .text(
        "This Lease was generated by Steinoak from clause language selected and edited by the Landlord. It may not reflect every legal requirement specific to this property's state, city, or county. Review this document carefully before use, and consult a licensed attorney where appropriate. Steinoak disclaims all liability for the accuracy, completeness, or legal sufficiency of this document.",
        { align: "center" },
      );
    doc.fillColor("black");
    doc.moveDown(1.5);

    doc.font("Helvetica-Bold").fontSize(BODY_SIZE).text("Landlord");
    doc.font("Helvetica").fontSize(BODY_SIZE).text(entity?.legalName || "—");
    doc.moveDown();

    doc.font("Helvetica-Bold").fontSize(BODY_SIZE).text("Property");
    const addressLine = [property?.address1, property?.address2].filter(Boolean).join(", ");
    const cityLine = [property?.city, property?.state, property?.zip].filter(Boolean).join(", ");
    doc.font("Helvetica").fontSize(BODY_SIZE).text(addressLine || "—");
    if (cityLine) doc.text(cityLine);
    doc.moveDown();

    doc.font("Helvetica-Bold").fontSize(BODY_SIZE).text("Tenant(s)");
    if (tenants.length === 0) {
      doc.font("Helvetica").fontSize(BODY_SIZE).text("—");
    } else {
      for (const t of tenants) {
        doc.font("Helvetica").fontSize(BODY_SIZE).text(`${t.firstName} ${t.lastName} (${t.role.replace("_", " ")})`);
      }
    }
    doc.moveDown(1.5);

    // Reserve a blank page for the table of contents here, right after the
    // cover info and before the content it indexes. Its entries are written
    // back in at the very end (see below) once real page numbers exist.
    doc.addPage();
    const tocPageIndex = doc.bufferedPageRange().count - 1;
    doc.addPage();

    doc.font("Helvetica-Bold").fontSize(BODY_SIZE + 2).text("Key Terms");
    recordTocEntry("Key Terms");
    doc.moveDown(0.5);
    const terms = [
      ["Start date", formatDate(lease.startDate)],
      ["End date", formatDate(lease.endDate) || "Month-to-month / not specified"],
      ["Monthly rent", money(lease.monthlyRent)],
      ["Rent due", `the ${ordinal(lease.rentDueDay || 1)} of each month`],
      ["Security deposit", money(lease.securityDepositAmount)],
      ["Late fee", lease.lateFeeAmount ? `${money(lease.lateFeeAmount)} after ${lease.lateFeeGraceDays ?? 0} day(s)` : null],
      ["Pet policy", petPolicyLine(lease, property)],
      ["Renewal rent increase cap", lease.renewalRentIncreaseCap],
    ].filter(([, value]) => value);
    doc.font("Helvetica").fontSize(BODY_SIZE);
    for (const [label, value] of terms) {
      doc.text(`${label}: ${value}`);
    }
    if (lease.notes) {
      doc.moveDown(0.5);
      doc.font("Helvetica-Bold").fontSize(BODY_SIZE).text("Notes / Special Terms");
      doc.font("Helvetica").fontSize(BODY_SIZE).text(lease.notes);
    }
    doc.moveDown(1.5);

    if (clauses.length > 0) {
      doc.font("Helvetica-Bold").fontSize(BODY_SIZE + 2).text("Clauses");
      doc.moveDown(0.5);

      let currentGroup = null;
      let groupNumber = 0;
      for (const clause of clauses) {
        if (clause.group !== currentGroup) {
          currentGroup = clause.group;
          groupNumber += 1;
          doc.moveDown(0.5);
          doc.font("Helvetica-Bold").fontSize(BODY_SIZE + 1).text(`${groupNumber}. ${currentGroup}`);
          recordTocEntry(`${groupNumber}. ${currentGroup}`);
          doc.moveDown(0.25);
        }
        // The law's type size, bold, underlining, capitals or box for this
        // clause (clauseFormatting.js, 2026-12-07).
        const { runs, box, titleSize } = runsFor(clause, clause.resolvedBodyText || "", { size: BODY_SIZE });
        doc.font("Helvetica-Bold").fontSize(titleSize).text(`${clause.sectionLabel} ${clause.title}`);
        drawRuns(doc, runs, { box });
        doc.font("Helvetica").fontSize(BODY_SIZE);
        doc.moveDown();
      }
    }

    doc.moveDown(2);
    doc.font("Helvetica-Bold").fontSize(BODY_SIZE).text("Signatures");
    recordTocEntry("Signatures");
    doc.moveDown(2);
    doc.font("Helvetica").fontSize(BODY_SIZE).text("Landlord: ___________________________  Date: ___________");
    doc.moveDown(1.5);
    if (tenants.length === 0) {
      doc.text("Tenant: ___________________________  Date: ___________");
    } else {
      for (const t of tenants) {
        doc.text(`${t.firstName} ${t.lastName}: ___________________________  Date: ___________`);
        doc.moveDown(0.75);
      }
    }

    // Every heading has now recorded its real page number. Switch back to
    // the reserved page and write the TOC in for real — this has to be the
    // very last thing before doc.end(), since it's the step that depends on
    // everything above it having already happened.
    doc.switchToPage(tocPageIndex);
    doc.x = doc.page.margins.left;
    doc.y = doc.page.margins.top;
    doc.font("Helvetica-Bold").fontSize(16).text("Table of Contents");
    doc.moveDown(1.25);
    for (const entry of tocEntries) {
      drawTocLine(doc, entry.label, entry.page);
    }

    // The TOC's page references are only useful if a printed page actually
    // says what page it is — added last, after every page (including the
    // TOC page itself) already exists, so the total count is final.
    // `lineBreak: false` is load-bearing here, not optional: pdfkit's
    // _initOptions defaults `width` to the remaining page width on *any*
    // text() call unless lineBreak is explicitly false — so even a call
    // with no width/align option still goes through the line-wrapper,
    // which checks the y position against the page's content area. A
    // footer sits below that boundary by design, so without this flag
    // pdfkit silently treats it as an overflow and appends a spurious
    // blank page per footer instead of drawing on the intended page.
    // Centering the line by hand sidesteps needing `width` at all. Caught
    // by generating a real multi-page PDF and reading it back — the page
    // count quietly doubled — not by inspection.
    const { count: totalPages } = doc.bufferedPageRange();
    for (let i = 0; i < totalPages; i++) {
      doc.switchToPage(i);
      doc.font("Helvetica").fontSize(8).fillColor("#94a3b8");
      const label = [copyLabel, madeLabel, `Page ${i + 1} of ${totalPages}`].filter(Boolean).join(" · ");
      const labelX = doc.page.margins.left + (doc.page.width - doc.page.margins.left - doc.page.margins.right - doc.widthOfString(label)) / 2;
      doc.text(label, labelX, doc.page.height - 40, { lineBreak: false });
      doc.fillColor("black");
    }

    doc.end();
  });
}

// A clause's text as runs of one style each (clauseFormatting.js), written
// as one flowing paragraph with pdfkit's `continued`. A boxed clause is kept
// on one page and framed: its height is measured in its boldest, largest
// style (a little generous), and a new page starts first if it won't fit.
const BOX_PAD = 6;
function drawRuns(doc, runs, { box = false } = {}) {
  const pieces = runs.filter((r) => r.text.length > 0);
  if (pieces.length === 0) return;
  const left = doc.page.margins.left;
  const fullWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const width = box ? fullWidth - 2 * BOX_PAD : fullWidth;
  let top = doc.y;
  if (box) {
    const anyBold = pieces.some((r) => r.bold);
    const maxSize = Math.max(...pieces.map((r) => r.size));
    doc.font(anyBold ? "Helvetica-Bold" : "Helvetica").fontSize(maxSize);
    const height = doc.heightOfString(pieces.map((r) => r.text).join(""), { width }) + 2 * BOX_PAD;
    if (doc.y + height > doc.page.height - doc.page.margins.bottom) doc.addPage();
    top = doc.y;
    doc.y = top + BOX_PAD;
  }
  // One paragraph at a time: pdfkit drops a line break that ends a
  // `continued` run, and a size change is cleanest at a paragraph's start.
  const paragraphs = [[]];
  for (const r of pieces) {
    r.text.split("\n").forEach((line, i) => {
      if (i > 0) paragraphs.push([]);
      if (line.length > 0) paragraphs[paragraphs.length - 1].push({ ...r, text: line });
    });
  }
  const x = box ? left + BOX_PAD : left;
  for (const para of paragraphs) {
    if (para.length === 0) {
      doc.font("Helvetica").fontSize(BODY_SIZE).text(" ", x, doc.y, { width });
      continue;
    }
    para.forEach((r, i) => {
      doc.font(r.bold ? "Helvetica-Bold" : "Helvetica").fontSize(r.size);
      const opts = { align: "justify", underline: r.underline, continued: i < para.length - 1 };
      if (i === 0) doc.text(r.text, x, doc.y, { ...opts, width });
      else doc.text(r.text, opts);
    });
  }
  doc.x = left;
  if (box) {
    const bottom = doc.y + BOX_PAD;
    doc.save().lineWidth(1).strokeColor("black").rect(left, top, fullWidth, bottom - top).stroke().restore();
    doc.y = bottom;
  }
}

// One dot-leader row: "label ........... 4", with the run of dots computed
// to fill the space between the label and the right-aligned page number so
// the eye can track across the page, same convention as a printed TOC.
function drawTocLine(doc, label, page) {
  doc.font("Helvetica").fontSize(BODY_SIZE);
  const usableWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const suffix = ` ${page}`;
  let line = `${label} `;
  while (doc.widthOfString(line + ".") + doc.widthOfString(suffix) < usableWidth) {
    line += ".";
  }
  doc.text(line + suffix);
  doc.moveDown(0.4);
}

// "November 29, 2026, 1:34 PM MST" in the given IANA time zone (the
// landlord's browser sends it), or the server's when none or an unknown one.
function documentTime(date, timeZone) {
  const { day, time } = documentTimeParts(date, timeZone);
  return `${day}, ${time}`;
}

function documentTimeParts(date, timeZone, dayLocale = "en-US") {
  const d = new Date(date);
  const dayOpts = dayLocale === "en-US" ? { year: "numeric", month: "long", day: "numeric" } : {};
  const timeOpts = { hour: "numeric", minute: "2-digit", timeZoneName: "short" };
  try {
    const zone = { timeZone: timeZone || undefined };
    return { day: d.toLocaleDateString(dayLocale, { ...dayOpts, ...zone }), time: d.toLocaleTimeString("en-US", { ...timeOpts, ...zone }) };
  } catch {
    return { day: d.toLocaleDateString(dayLocale, dayOpts), time: d.toLocaleTimeString("en-US", timeOpts) };
  }
}

module.exports = { buildLeasePdf, documentTime, documentTimeParts };
