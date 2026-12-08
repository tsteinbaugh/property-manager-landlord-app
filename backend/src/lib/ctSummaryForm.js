// Connecticut's Standardized Rental Terms Summary Form as page one of every
// lease (Conn. Gen. Stat. § 47a-7d(c)-(d), 2026 Supplement, read 2026-12-08;
// a lease provided without it costs one month's rent, § 47a-7d(f)). The
// Department of Housing's own fillable form, as the app ships it
// (tenantDocumentsData.js, watched monthly by checkShippedDocuments.js), is
// filled in from the lease and flattened.
//
// "Total periodic rent" is the lease's own Total monthly payment (the first
// page's money block, leaseSummary.js): the base rent plus every charge the
// tenant must pay each month, which is subsection (a)'s figure (subsection (b)
// lets some fees stay out of an advertised rent but never requires leaving
// them out). "Other charges" says what that total holds and lists what is
// billed by use or only if the tenant chooses it.

const fs = require("fs");
const path = require("path");
const { PDFDocument, rgb, StandardFonts } = require("pdf-lib");

const CT_SUMMARY_FORM = path.join(__dirname, "../../../frontend/public/tenant-documents/rental-terms-summary-form-ct-1.pdf");

// The form's fields, by what they hold (names as the Department's file has them).
const FIELD_PREFIX = {
  premises: "Premises",
  tenants: "Name of Tenants",
  landlord: "fill_3",
  contact: "Point of Contact",
  term: "fill_5",
  rent: "Total periodic rent",
  other: "Other Charges",
};

const money = (n) => `$${Number(n).toLocaleString("en-US", { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
const day = (d) => (d ? new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric", timeZone: "UTC" }) : null);
const BLANK = "____________";

// What goes in each box, as plain text.
function ctSummaryValues({ lease, property, entity, tenants = [], summary }) {
  const f = property?.facts || {};
  const premises = [[property?.address1, property?.address2].filter(Boolean).join(", "), [property?.city, [property?.state, property?.zip].filter(Boolean).join(" ")].filter(Boolean).join(", ")].filter(Boolean).join("\n");
  const names = tenants.filter((t) => t.role !== "GUARANTOR").map((t) => [t.firstName, t.lastName].filter(Boolean).join(" ")).filter(Boolean);
  // The owner, and the person signing for it: a person signs for themself; a
  // company's signer isn't stored, so it's filled in by hand.
  const owner = entity?.legalName || BLANK;
  const landlord = entity?.entityType === "PERSONAL" ? owner : `${owner}\nSigning for the Landlord: ${BLANK}`;
  const managed = f.managerCompany || f.managerName;
  const contact = managed
    ? [[f.managerCompany, f.managerName].filter(Boolean).join(", "), f.managerAddress, f.managerPhone, f.managerEmail].filter(Boolean).join("\n")
    : [owner, entity?.mailingAddress, entity?.contactPhone, entity?.contactEmail].filter(Boolean).join("\n");
  const monthToMonth = lease.leaseType === "MONTH_TO_MONTH" || !lease.endDate;
  const term = monthToMonth ? `Starts ${day(lease.startDate) || BLANK}; month to month` : `${day(lease.startDate)} to ${day(lease.endDate)}`;

  const periods = summary?.periods || [];
  const unknown = summary?.unknownCharges || [];
  const plus = unknown.length ? `, plus ${unknown.map((c) => `${c.name.toLowerCase()} (${c.note || "as the lease states"})`).join(", ")}` : "";
  let rent = BLANK;
  if (periods.length === 1) rent = `${money(periods[0].total)} per month${plus}`;
  else if (periods.length > 1) rent = `Per month${plus}:\n${periods.map((p, i) => `from ${p.startText}${i === 0 ? " (start)" : ""}, ${money(p.total)}`).join("\n")}`;

  const other = [];
  const inTotal = [...(summary?.charges || [])];
  if (inTotal.length) other.push(`Included in the total rent: base rent${periods.length === 1 ? ` ${money(periods[0].base)}` : ""}; ${inTotal.map((c) => `${c.name.toLowerCase()} ${money(c.amount)}`).join("; ")}.`);
  for (const b of summary?.billed || []) other.push(`${b} (not in the total).`);
  const optionalMonthly = (summary?.optional || []).filter((c) => c.monthly);
  if (optionalMonthly.length) other.push(`Only if Tenant chooses them (not in the total): ${optionalMonthly.map((c) => `${c.name.toLowerCase()} ${c.amount != null ? `${money(c.amount)} per month` : c.note || ""}`.trim()).join("; ")}.`);
  return { premises: premises || BLANK, tenants: names.join("\n") || BLANK, landlord, contact: contact || BLANK, term, rent, other: other.join("\n") || "None" };
}

// The completed form as PDF bytes, or null when the shipped file is missing.
async function ctSummaryFormPdf(args, { draft = false } = {}) {
  if (!fs.existsSync(CT_SUMMARY_FORM)) return null;
  const doc = await PDFDocument.load(fs.readFileSync(CT_SUMMARY_FORM));
  const form = doc.getForm();
  const values = ctSummaryValues(args);
  const fields = form.getFields();
  for (const [key, prefix] of Object.entries(FIELD_PREFIX)) {
    const field = fields.find((x) => x.getName().startsWith(prefix));
    if (!field) throw new Error(`Connecticut's summary form has no "${prefix}" field; the Department may have changed it.`);
    const text = form.getTextField(field.getName());
    text.enableMultiline();
    text.setFontSize(key === "other" && values.other.length > 300 ? 7 : 9);
    text.setText(values[key]);
  }
  form.updateFieldAppearances(await doc.embedFont(StandardFonts.Helvetica));
  form.flatten();
  if (draft) {
    const page = doc.getPage(0);
    const font = await doc.embedFont(StandardFonts.Helvetica);
    page.drawText("Draft, not for signing", { x: 36, y: 14, size: 8, font, color: rgb(0.45, 0.45, 0.45) });
  }
  return Buffer.from(await doc.save());
}

module.exports = { CT_SUMMARY_FORM, ctSummaryValues, ctSummaryFormPdf };
