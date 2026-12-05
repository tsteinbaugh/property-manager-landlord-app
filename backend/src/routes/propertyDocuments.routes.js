// Documents kept on the property for "Give the tenant" (2026-11-30): one
// current file per kind (propertyDocuments.js), uploaded with a presigned URL
// to a key under `properties/{id}/documents/{kind}/`. Replacing it keeps the
// old version (2026-12-05), so a lease's record still shows and opens the file
// that was handed over.
const express = require("express");
const crypto = require("crypto");
const prisma = require("../lib/prisma");
const defaultR2 = require("../lib/r2");
const { PROPERTY_DOCUMENT_KINDS } = require("../lib/propertyDocuments");
const { TENANT_DOCUMENTS } = require("../lib/tenantDocumentsData");

// The kinds a property in this state can use: those a document to give the
// tenant there draws on.
const kindsFor = (state) => Object.fromEntries(Object.entries(PROPERTY_DOCUMENT_KINDS).filter(([k]) => TENANT_DOCUMENTS.some((d) => d.propertyDoc === k && d.states.includes(state))));

const FILE_TYPES = ["application/pdf", "image/jpeg", "image/png"];
const sanitizeFileName = (name) => String(name).replace(/[^A-Za-z0-9._-]+/g, "_").slice(0, 120);

function createPropertyDocumentsRoutes({ r2 = defaultR2 } = {}) {
  const router = express.Router({ mergeParams: true });

  async function propertyFor(req, res) {
    const property = await prisma.property.findUnique({ where: { id: req.params.propertyId } });
    if (!property || property.userId !== req.currentUser.id) {
      res.status(404).json({ error: "Property not found" });
      return null;
    }
    if (req.params.kind && !PROPERTY_DOCUMENT_KINDS[req.params.kind]) {
      res.status(404).json({ error: "No such kind of property document" });
      return null;
    }
    return property;
  }
  const current = (propertyId, kind) => prisma.propertyDocument.findFirst({ where: { propertyId, kind, replacedAt: null }, orderBy: { uploadedAt: "desc" } });
  const shown = ({ documentKey, ...d }) => d;

  router.get("/", async (req, res) => {
    const property = await propertyFor(req, res);
    if (!property) return;
    const docs = await prisma.propertyDocument.findMany({ where: { propertyId: property.id }, orderBy: { uploadedAt: "desc" } });
    const documents = docs
      .filter((d) => !d.replacedAt)
      .map((d) => ({ ...shown(d), earlier: docs.filter((e) => e.kind === d.kind && e.replacedAt).map(({ id, fileName, uploadedAt, replacedAt }) => ({ id, fileName, uploadedAt, replacedAt })) }));
    res.json({ kinds: kindsFor(property.state), documents });
  });

  router.post("/:kind/upload-url", async (req, res) => {
    const property = await propertyFor(req, res);
    if (!property) return;
    const { fileName, contentType } = req.body;
    if (!fileName || !contentType) return res.status(400).json({ error: "Missing required field(s): fileName, contentType" });
    if (!FILE_TYPES.includes(contentType)) return res.status(400).json({ error: `contentType must be one of: ${FILE_TYPES.join(", ")}` });
    const key = `properties/${property.id}/documents/${req.params.kind}/${crypto.randomUUID()}-${sanitizeFileName(fileName)}`;
    res.json({ uploadUrl: await r2.getUploadUrl(key, contentType), key });
  });

  // A new file becomes the current one; the one it replaces is kept.
  router.post("/:kind/confirm", async (req, res) => {
    const property = await propertyFor(req, res);
    if (!property) return;
    const { kind } = req.params;
    const { key, fileName } = req.body;
    if (!key || !fileName) return res.status(400).json({ error: "Missing required field(s): key, fileName" });
    if (!key.startsWith(`properties/${property.id}/documents/${kind}/`)) return res.status(400).json({ error: "Key does not belong to this document" });
    const now = new Date();
    const [, row] = await prisma.$transaction([
      prisma.propertyDocument.updateMany({ where: { propertyId: property.id, kind, replacedAt: null }, data: { replacedAt: now } }),
      prisma.propertyDocument.create({ data: { propertyId: property.id, kind, fileName, documentKey: key, uploadedAt: now } }),
    ]);
    res.status(201).json(shown(row));
  });

  router.get("/:kind/download-url", async (req, res) => {
    const property = await propertyFor(req, res);
    if (!property) return;
    const row = await current(property.id, req.params.kind);
    if (!row) return res.status(404).json({ error: "No file uploaded" });
    res.json({ downloadUrl: await r2.getDownloadUrl(row.documentKey) });
  });

  router.get("/:kind/versions/:versionId/download-url", async (req, res) => {
    const property = await propertyFor(req, res);
    if (!property) return;
    const row = await prisma.propertyDocument.findUnique({ where: { id: req.params.versionId } });
    if (!row || row.propertyId !== property.id || row.kind !== req.params.kind) return res.status(404).json({ error: "No such version" });
    res.json({ downloadUrl: await r2.getDownloadUrl(row.documentKey) });
  });

  // Uploaded by mistake: removes the current file and puts the one before it
  // back. A file already handed to a tenant stays (upload a newer one instead).
  router.delete("/:kind", async (req, res) => {
    const property = await propertyFor(req, res);
    if (!property) return;
    const row = await current(property.id, req.params.kind);
    if (!row) return res.status(404).json({ error: "No file uploaded" });
    if (await prisma.leaseTenantDocument.count({ where: { propertyDocumentId: row.id } })) {
      return res.status(409).json({ error: "This file is recorded as given to a tenant, so it's kept. Upload a newer one to replace it." });
    }
    const before = await prisma.propertyDocument.findFirst({ where: { propertyId: property.id, kind: req.params.kind, replacedAt: { not: null } }, orderBy: { uploadedAt: "desc" } });
    await prisma.$transaction([
      prisma.propertyDocument.delete({ where: { id: row.id } }),
      ...(before ? [prisma.propertyDocument.update({ where: { id: before.id }, data: { replacedAt: null } })] : []),
    ]);
    await r2.deleteObject(row.documentKey);
    res.status(204).send();
  });

  return router;
}

module.exports = createPropertyDocumentsRoutes;
