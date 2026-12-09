const fs = require("fs");
const path = require("path");
const PDFDocument = require("pdfkit");
const SVGtoPDF = require("svg-to-pdfkit");
const { PDFDocument: PdfLibDocument } = require("pdf-lib");
const { CLAUSE_FORMATTING, runsFor, printedTitle, placementFor, separateFor, separateLine, ruleKeyFor, recitalFor, PLACEMENT_ORDER } = require("./clauseFormatting");
const { moneyBlock, moneyLines } = require("./leaseSummary");
const { ctSummaryFormPdf } = require("./ctSummaryForm");
const { viFrontPage } = require("./viFrontPage");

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
// One line for page 1 (Taylor, 2026-12-07): allowed or not, how many pets
// and what kind the tenants have at signing, and the pet rent; the Pets
// clause has the details.
function petPolicyLine(lease, property, tenants = []) {
  const allowed = typeof property?.facts?.petsAllowed === "boolean" ? property.facts.petsAllowed : lease.petPolicy;
  if (!allowed) return "Not allowed";
  const pets = tenants.filter((t) => t.role !== "GUARANTOR").flatMap((t) => t.pets || []);
  const kinds = [...new Set(pets.map((p) => String(p.type || "").trim().toLowerCase()).filter(Boolean))];
  const approved = pets.length ? `${pets.length} approved${kinds.length ? ` (${kinds.join(", ")})` : ""}` : "none approved at signing";
  return `Allowed: ${approved}${Number(lease.petRentAmount) > 0 ? `; pet rent ${money(lease.petRentAmount)}` : ""}`;
}

function renderLeasePdf({ lease, property, entity, tenants, clauses, copy = "DRAFT", generatedAt = new Date(), timeZone = null, summary = null }, { moneyFirst = true } = {}) {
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
    doc.on("end", () => resolve({ buffer: Buffer.concat(chunks), warnings }));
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

    // Where the law places clauses (clauseFormatting.js, phase 2, 2026-12-07).
    const order = (c) => PLACEMENT_ORDER.indexOf(ruleKeyFor(c));
    const placed = (kind) => clauses.filter((c) => placementFor(c)?.place === kind).sort((a, b) => order(a) - order(b));
    const topClauses = placed("top");
    const firstPageClauses = placed("firstPage");
    const aboveSignatureClauses = placed("aboveSignatures");
    const withMoneyClauses = placed("withMoney");
    // Nevada's single-family notice is twice any other type in the lease
    // (NRS 118A.200(4)): on such a lease nothing else is larger than the body.
    const doubled = topClauses.some((c) => placementFor(c).doubleSize);
    const H = (size) => (doubled ? BODY_SIZE : size);
    const warnings = [];
    // A Nevada utility exception marks the Monthly Rent figure (NRS 118A.200(8)).
    // What the law's own first-page clauses already state, which the rent
    // block then leaves out (Taylor, 2026-12-07: no repeats).
    const covered = new Set([...topClauses, ...firstPageClauses].flatMap((c) => placementFor(c).covers || []));
    const nvRent = withMoneyClauses.find((c) => ruleKeyFor(c) === "rent-single-figure-nv");
    const rentMark = nvRent && (nvRent.resolvedBodyText || "").includes("*") ? "*" : "";

    function drawClause(clause, { double = false } = {}) {
      const { runs, box, titleSize } = runsFor(clause, clause.resolvedBodyText || "", { size: BODY_SIZE });
      const sized = runs.map((r) => ({ ...r, size: double ? 2 * BODY_SIZE : doubled ? Math.min(r.size, BODY_SIZE) : r.size }));
      // A joined clause prints as the last lines of the one before it, with
      // no title (North Dakota's initials, 2026-12-07).
      if (clause.joinedTo) {
        drawRuns(doc, sized, { box });
        doc.font("Helvetica").fontSize(BODY_SIZE);
        doc.moveDown(0.75);
        return;
      }
      doc.font("Helvetica-Bold").fontSize(double ? 2 * BODY_SIZE : doubled ? BODY_SIZE : titleSize).text(clause.sectionLabel ? `${clause.sectionLabel} ${printedTitle(clause)}` : printedTitle(clause));
      drawRuns(doc, sized, { box });
      doc.font("Helvetica").fontSize(BODY_SIZE);
      doc.moveDown(0.75);
    }
    // About how tall a clause prints: its title, its text and the gap after.
    function clauseHeight(clause) {
      const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
      const { runs } = runsFor(clause, clause.resolvedBodyText || "", { size: BODY_SIZE });
      const size = Math.max(BODY_SIZE, ...runs.map((r) => r.size));
      const line = doc.font("Helvetica-Bold").fontSize(BODY_SIZE).currentLineHeight(true);
      doc.font(runs.some((r) => r.bold) ? "Helvetica-Bold" : "Helvetica").fontSize(size);
      const text = doc.heightOfString(runs.map((r) => r.text).join(""), { width });
      doc.font("Helvetica").fontSize(BODY_SIZE);
      return text + (clause.joinedTo ? 0 : line) + 1.25 * line;
    }
    const onFirstPage = () => doc.bufferedPageRange().count === 1;

    const logoWidth = 50;
    const logoHeight = logoWidth * (340 / 320); // matches logo.svg's viewBox aspect ratio
    SVGtoPDF(doc, LOGO_SVG, doc.page.margins.left, doc.page.margins.top, { width: logoWidth, height: logoHeight });
    doc.y = doc.page.margins.top + logoHeight + 6;

    // Page 1 is the lease's first page (Taylor, 2026-12-07, "money first"):
    // the title, any clause the law puts at the very top, the parties, the
    // money and the dates, then the clauses the law wants on the first page.
    doc.font("Helvetica-Bold").fontSize(H(18)).text("Residential Lease Agreement", { align: "center" });
    if (copyLabel) doc.font("Helvetica-Bold").fontSize(BODY_SIZE).fillColor("#b45309").text(copyLabel.toUpperCase(), { align: "center" });
    doc.font("Helvetica").fontSize(9).fillColor("#64748b").text(madeLabel, { align: "center" });
    doc.fillColor("black");
    doc.moveDown(0.75);

    for (const clause of topClauses) drawClause(clause, { double: Boolean(placementFor(clause).doubleSize) });

    // The Virgin Islands front-page statement (12A V.I.C. § 259(c);
    // viFrontPage.js): the caption in 12-point bold capitals, the statement in
    // 10-point bold, not all capitals.
    const viStatement = viFrontPage({ property, lease, clauses });
    if (viStatement) {
      doc.font("Helvetica-Bold").fontSize(12).text(viStatement.caption, doc.page.margins.left);
      doc.moveDown(0.2);
      doc.font("Helvetica-Bold").fontSize(10).text(viStatement.items.length ? `${viStatement.intro} ${viStatement.items.join("; ")}.` : viStatement.intro);
      doc.font("Helvetica").fontSize(BODY_SIZE);
      doc.moveDown(0.75);
      if (!moneyFirst && !onFirstPage()) warnings.push({ text: "The Virgin Islands \"PLEASE READ THIS\" statement runs past the lease's first page, where the law puts it (12A V.I.C. § 259(c)); fewer or shorter clause titles would let it fit." });
    }

    const addressLine = [property?.address1, property?.address2].filter(Boolean).join(", ");
    const cityLine = [property?.city, property?.state, property?.zip].filter(Boolean).join(", ");
    // Each tenant on a row of their own (Taylor, 2026-12-07).
    const tenantRows = tenants.length
      ? tenants.map((t) => ({ label: "Tenant", value: `${t.firstName} ${t.lastName} (${t.role.replace("_", " ").toLowerCase()})` }))
      : [{ label: "Tenant", value: "—" }];
    const tableHeading = (text) => {
      doc.font("Helvetica-Bold").fontSize(H(BODY_SIZE + 2)).text(text, doc.page.margins.left);
      recordTocEntry(text);
      doc.moveDown(0.25);
    };
    tableHeading("Parties and Property");
    drawTable(doc, [
      { label: "Landlord", value: entity?.legalName || "—" },
      { label: "Property", value: [addressLine, cityLine].filter(Boolean).join(", ") || "—" },
      ...tenantRows,
      { label: "Pets", value: petPolicyLine(lease, property, tenants) },
    ]);
    doc.moveDown(0.75);

    // The rent and fees, then the clauses that go with them (Nevada's rent
    // statement on the Monthly Rent's page). First on page 1; when the law's
    // own first-page clauses can't share the page with it, buildLeasePdf
    // draws it again with `moneyFirst` off, at the top of the content pages.
    function drawMoney() {
      const block = summary || moneyBlock({ lease, property });
      if (!covered.has("money")) {
        tableHeading("Rent and Fees");
        drawTable(doc, moneyLines(block, { rentMark }));
        doc.moveDown(0.75);
      }
      tableHeading("Key Dates");
      drawTable(doc, [
        ...(covered.has("dates")
          ? []
          : [
              { label: "Start date", value: formatDate(lease.startDate) },
              { label: "End date", value: formatDate(lease.endDate) || "Month-to-month / not specified" },
            ]),
        { label: "Rent due", value: `the ${ordinal(lease.rentDueDay || 1)} of each month` },
        ...(lease.renewalRentIncreaseCap ? [{ label: "Renewal rent increase cap", value: lease.renewalRentIncreaseCap }] : []),
      ]);
      doc.moveDown(0.75);
      for (const clause of withMoneyClauses) drawClause(clause);
    }
    if (moneyFirst) drawMoney();

    for (const clause of firstPageClauses) drawClause(clause);
    // Not a warning: when the law's first-page items can't all fit on one
    // page, spilling onto page 2 keeps their intent (Taylor, 2026-12-07); it
    // only tells buildLeasePdf to move the rent block off page 1.
    if ((topClauses.length + firstPageClauses.length > 0 || viStatement) && !onFirstPage()) warnings.push({ code: "FIRST_PAGE" });

    // Nothing else in this document distinguishes app-generated clause language
    // from a document a licensed attorney reviewed for this specific property's
    // state/city/county — this disclaimer exists to make that distinction explicit,
    // the same reason Zillow includes an equivalent one on its own templates.
    // Left-aligned at the foot of the first page (Taylor, 2026-12-07), or
    // right after the content when the first page's items ran past it.
    const disclaimer =
      "This Lease was generated by Steinoak from clause language selected and edited by the Landlord. It may not reflect every legal requirement specific to this property's state, city, or county. Review this document carefully before use, and consult a licensed attorney where appropriate. Steinoak disclaims all liability for the accuracy, completeness, or legal sufficiency of this document.";
    const fullWidth = doc.page.width - doc.page.margins.left - doc.page.margins.right;
    doc.font("Helvetica").fontSize(BODY_SIZE);
    const disclaimerTop = doc.page.height - doc.page.margins.bottom - doc.heightOfString(disclaimer, { width: fullWidth });
    // When the first page is full, it goes at the foot of the contents page
    // that follows (drawn there below), never split across a page break.
    const disclaimerOnFirstPage = onFirstPage() && doc.y <= disclaimerTop;
    const drawDisclaimer = () => {
      doc.font("Helvetica").fontSize(BODY_SIZE).fillColor("#64748b").text(disclaimer, doc.page.margins.left, disclaimerTop, { width: fullWidth, align: "left" });
      doc.fillColor("black");
    };
    if (disclaimerOnFirstPage) drawDisclaimer();

    // Reserve a blank page for the table of contents here, right after the
    // first page and before the content it indexes. Its entries are written
    // back in at the very end (see below) once real page numbers exist.
    doc.addPage();
    const tocPageIndex = doc.bufferedPageRange().count - 1;
    doc.addPage();
    if (!moneyFirst) {
      drawMoney();
      doc.moveDown(0.75);
    }

    if (lease.notes) {
      doc.font("Helvetica-Bold").fontSize(H(BODY_SIZE + 2)).text("Notes / Special Terms");
      recordTocEntry("Notes / Special Terms");
      doc.font("Helvetica").fontSize(BODY_SIZE).text(lease.notes);
      doc.moveDown(1.5);
    }

    // The numbered clauses; the placed ones print only where the law puts them.
    // A clause the law keeps out of the lease entirely ("omit") isn't printed.
    const bodyClauses = clauses.filter((c) => !placementFor(c)?.place && separateFor(c)?.kind !== "omit");
    if (bodyClauses.length > 0) {
      doc.font("Helvetica-Bold").fontSize(H(BODY_SIZE + 2)).text("Clauses");
      doc.moveDown(0.5);

      let currentGroup = null;
      let groupNumber = 0;
      for (const clause of bodyClauses) {
        // A clause on a page of its own starts one, before any heading.
        if (separateFor(clause)?.ownPage && doc.y > doc.page.margins.top + 1) doc.addPage();
        // Kept on one page when it would split and fits on one (2026-12-08): a
        // clause with the one the law puts right after it (Texas' parking
        // rules), and a clause the law formats (Connecticut's acknowledgment,
        // which must follow its fee provision in the same clause).
        const follower = bodyClauses[bodyClauses.indexOf(clause) + 1];
        const keepPair = follower && placementFor(follower)?.after && !separateFor(follower)?.kind;
        const lawFormatted = Boolean(CLAUSE_FORMATTING[ruleKeyFor(clause)]);
        if ((keepPair || lawFormatted) && !separateFor(clause)?.kind) {
          const pair = clauseHeight(clause) + (keepPair ? clauseHeight(follower) : 0) + (clause.group !== currentGroup ? 3 : 0) * doc.font("Helvetica").fontSize(BODY_SIZE).currentLineHeight(true);
          const room = doc.page.height - doc.page.margins.top - doc.page.margins.bottom;
          if (pair <= room && doc.y + pair > doc.page.height - doc.page.margins.bottom && doc.y > doc.page.margins.top + 1) doc.addPage();
        }
        if (clause.group !== currentGroup) {
          currentGroup = clause.group;
          groupNumber += 1;
          doc.moveDown(0.5);
          doc.font("Helvetica-Bold").fontSize(H(BODY_SIZE + 1)).text(`${groupNumber}. ${currentGroup}`);
          recordTocEntry(`${groupNumber}. ${currentGroup}`);
          doc.moveDown(0.25);
        }
        // The law's type size, bold, underlining, capitals or box for this
        // clause (clauseFormatting.js, 2026-12-07). A clause followed by a
        // joined one leaves no gap before it.
        const next = bodyClauses[bodyClauses.indexOf(clause) + 1];
        const separate = separateFor(clause);
        if (separate?.kind) {
          // Its own document (phase 3): the title and one line here; the
          // text prints from its "Give the tenant" item.
          doc.font("Helvetica-Bold").fontSize(BODY_SIZE).text(`${clause.sectionLabel} ${printedTitle(clause)}`, doc.page.margins.left);
          doc.font("Helvetica").fontSize(BODY_SIZE).text(separateLine(separate), { align: "justify" });
          doc.moveDown(1);
          continue;
        }
        if (separate?.ownPage) {
          // A page of its own, where the law allows that instead.
          drawClause(clause);
          if (next) doc.addPage();
          continue;
        }
        drawClause(clause);
        if (next?.joinedTo) doc.y -= doc.currentLineHeight(true) * 0.5;
        else doc.moveDown(0.25);
      }
    }

    // The clauses the law puts immediately above the signatures.
    doc.moveDown(1.5);
    const lineHeight = doc.font("Helvetica").fontSize(BODY_SIZE).currentLineHeight(true);
    const signatureHeight = lineHeight * (6 + 2.5 * Math.max(1, tenants.length));
    const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
    const aboveHeight = aboveSignatureClauses.reduce((n, c) => {
      const { runs } = runsFor(c, c.resolvedBodyText || "", { size: BODY_SIZE });
      const size = Math.max(...runs.map((r) => r.size));
      doc.font(runs.some((r) => r.bold) ? "Helvetica-Bold" : "Helvetica").fontSize(size);
      return n + doc.heightOfString(runs.map((r) => r.text).join(""), { width }) + 3 * lineHeight;
    }, 0);
    // Immediately above them is what the law asks; the same page isn't
    // required (Taylor, 2026-12-07), so a new page starts only when the two
    // fit together on one.
    const pageRoom = doc.page.height - doc.page.margins.top - doc.page.margins.bottom;
    if (aboveSignatureClauses.length && aboveHeight + signatureHeight <= pageRoom && doc.y + aboveHeight + signatureHeight > doc.page.height - doc.page.margins.bottom) doc.addPage();
    for (const clause of aboveSignatureClauses) drawClause(clause);
    // A recital the law has just above the tenant's signature (California's
    // automatic renewal, Civ. Code § 1945.5), in bold (phase 4).
    const recitals = clauses.map(recitalFor).filter(Boolean);
    if (recitals.length) {
      doc.moveDown(1);
      for (const line of recitals) doc.font("Helvetica-Bold").fontSize(BODY_SIZE).text(line, { align: "left" });
      doc.font("Helvetica").fontSize(BODY_SIZE);
    }

    doc.moveDown(1);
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
    if (!disclaimerOnFirstPage) drawDisclaimer();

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

// Label and value rows: the label on the left, the value beside it (wrapping
// in its own column). A heading row is a bold label across the page; an
// indented row sits under it. Kept to a row at a time so a page break never
// splits a label from its value.
// Label and value rows as a bordered table (Taylor, 2026-12-07): a heading
// row spans both columns on a shaded band, a row without a value spans both
// columns, `strong` is bold, `indent` sits under its heading.
function drawTable(doc, rows) {
  const left = doc.page.margins.left;
  const width = doc.page.width - doc.page.margins.left - doc.page.margins.right;
  const labelWidth = width * 0.45;
  const PAD = 2.5;
  for (const row of rows) {
    const spans = row.heading || row.value == null || row.value === "";
    const indent = row.indent ? 10 : 0;
    doc.font(row.heading || row.strong ? "Helvetica-Bold" : "Helvetica").fontSize(BODY_SIZE);
    const labelW = (spans ? width : labelWidth) - 2 * PAD - indent;
    const valueW = width - labelWidth - 2 * PAD;
    const height = Math.max(doc.heightOfString(row.label, { width: labelW }), spans ? 0 : doc.heightOfString(String(row.value), { width: valueW })) + 2 * PAD;
    if (doc.y + height > doc.page.height - doc.page.margins.bottom) doc.addPage();
    const y = doc.y;
    if (row.heading) doc.save().rect(left, y, width, height).fill("#f1f5f9").restore();
    doc.save().lineWidth(0.5).strokeColor("#94a3b8");
    doc.rect(left, y, width, height).stroke();
    if (!spans) doc.moveTo(left + labelWidth, y).lineTo(left + labelWidth, y + height).stroke();
    doc.restore();
    doc.fillColor("black").font(row.heading || row.strong ? "Helvetica-Bold" : "Helvetica").fontSize(BODY_SIZE);
    doc.text(row.label, left + PAD + indent, y + PAD, { width: labelW });
    if (!spans) doc.text(String(row.value), left + labelWidth + PAD, y + PAD, { width: valueW });
    doc.x = left;
    doc.y = y + height;
  }
}

// Illinois' Summary of Rights for Safer Homes goes in front of the lease as
// its first pages (765 ILCS 752/20), the Department's file as the app ships it
// (tenantDocumentsData.js, watched monthly by checkShippedDocuments.js).
const SUMMARY_OF_RIGHTS_IL = path.join(__dirname, "../../../frontend/public/tenant-documents/summary-of-rights-il-1.pdf");

// The lease PDF: a Buffer, with `warnings` (a placement the page couldn't
// hold; the Illinois summary missing) for the route to pass on.
async function buildLeasePdf(args) {
  // Money first on page 1 (Taylor, 2026-12-07); when that pushes the law's
  // first-page clauses off the page (Nevada's double-size notice,
  // Minnesota's three), the rent and fees move to the content pages instead.
  let { buffer, warnings } = await renderLeasePdf(args);
  if (warnings.some((w) => w.code === "FIRST_PAGE")) ({ buffer, warnings } = await renderLeasePdf(args, { moneyFirst: false }));
  warnings = warnings.filter((w) => w.text).map((w) => w.text);
  let out = buffer;
  if ((args.clauses || []).some((c) => ruleKeyFor(c) === "summary-of-rights-il")) {
    if (fs.existsSync(SUMMARY_OF_RIGHTS_IL)) {
      const merged = await PdfLibDocument.create();
      for (const bytes of [fs.readFileSync(SUMMARY_OF_RIGHTS_IL), buffer]) {
        const part = await PdfLibDocument.load(bytes);
        for (const page of await merged.copyPages(part, part.getPageIndices())) merged.addPage(page);
      }
      out = Buffer.from(await merged.save());
    } else {
      warnings.push("The Illinois Summary of Rights couldn't be attached; print the current one from \"Give the tenant\" and put it in front of the lease.");
    }
  }
  // Connecticut: the completed Rental Terms Summary Form is page one of every
  // lease (Conn. Gen. Stat. § 47a-7d(d), 2026-12-08; ctSummaryForm.js).
  if (args.property?.state === "CT") {
    // A form the Department has changed (its fields renamed) is left out with
    // the same warning, never a failed lease.
    const form = await ctSummaryFormPdf({ ...args, summary: args.summary || moneyBlock({ lease: args.lease, property: args.property }) }, { draft: (args.copy || "DRAFT") === "DRAFT" }).catch(() => null);
    if (form) {
      const merged = await PdfLibDocument.create();
      for (const bytes of [form, out]) {
        const part = await PdfLibDocument.load(bytes);
        for (const page of await merged.copyPages(part, part.getPageIndices())) merged.addPage(page);
      }
      out = Buffer.from(await merged.save());
    } else {
      warnings.push("Connecticut's Rental Terms Summary Form couldn't be added; fill in the current one from \"Give the tenant\" and put it in front of the lease as its first page.");
    }
  }
  out.warnings = warnings;
  return out;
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
    // A bullet line hangs its text from an indent (2026-12-07).
    const bullet = para[0].text.startsWith("• ");
    const indent = bullet ? 12 : 0;
    const lineY = doc.y;
    if (bullet) {
      doc.font(para[0].bold ? "Helvetica-Bold" : "Helvetica").fontSize(para[0].size);
      doc.text("•", x, lineY, { lineBreak: false });
      para[0] = { ...para[0], text: para[0].text.slice(2) };
    }
    // pdfkit drops the space a continued run starts with ("PARKING RULES.Landlord"),
    // so it goes at the end of the run before (2026-12-08).
    for (let i = 1; i < para.length; i++) {
      const lead = para[i].text.match(/^\s+/);
      if (lead) {
        para[i - 1] = { ...para[i - 1], text: para[i - 1].text + lead[0] };
        para[i] = { ...para[i], text: para[i].text.slice(lead[0].length) };
      }
    }
    para.forEach((r, i) => {
      doc.font(r.bold ? "Helvetica-Bold" : "Helvetica").fontSize(r.size);
      const opts = { align: bullet ? "left" : "justify", underline: r.underline, continued: i < para.length - 1 };
      if (i === 0) doc.text(r.text, x + indent, lineY, { ...opts, width: width - indent });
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

// renderLeasePdf is the lease alone, without front pages (for tests).
module.exports = { buildLeasePdf, renderLeasePdf, documentTime, documentTimeParts };
