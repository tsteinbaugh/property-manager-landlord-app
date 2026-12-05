// Documents kept on the property (Taylor, 2026-11-30): uploaded once on the
// property page and offered by "Give the tenant" on every lease there, so the
// landlord doesn't upload them per lease. One current file per kind; Replace
// overwrites it. `card` is the property-page card that holds the upload.
const PROPERTY_DOCUMENT_KINDS = {
  ASSOCIATION: { label: "Association rules and covenants", card: "association", help: "The association's rules, declaration, covenants and restrictions that apply to residents. Give the tenant offers them on each lease with an association clause." },
  RADON: { label: "Radon test reports", card: "disclosures", help: "Any radon test results or mitigation records you have for the property. Give the tenant offers them where the law has you disclose radon." },
  BED_BUGS: { label: "Bed bug inspection and treatment records", card: "disclosures", help: "Inspection or treatment records for bed bugs. Give the tenant offers them where the law has you disclose bed bug history." },
  ENVIRONMENTAL_COVENANT: { label: "Environmental covenant or land use restriction", card: "disclosures", help: "A recorded environmental covenant, use restriction or activity and use limitation that affects the property. Give the tenant offers it where the law has you give tenants a copy." },
};

// A property document uploaded before the lease was made needs the landlord's
// "still current" on that lease before it's handed over; one uploaded after
// the lease was made, or confirmed since its upload, is current.
function propertyDocumentCheck(doc, lease, confirmedAt) {
  if (!doc) return null;
  const uploaded = new Date(doc.uploadedAt).getTime();
  const needsCheck = uploaded < new Date(lease.createdAt || 0).getTime() && !(confirmedAt && new Date(confirmedAt).getTime() >= uploaded);
  return { kind: doc.kind, fileName: doc.fileName, uploadedAt: doc.uploadedAt, needsCheck };
}

module.exports = { PROPERTY_DOCUMENT_KINDS, propertyDocumentCheck };
