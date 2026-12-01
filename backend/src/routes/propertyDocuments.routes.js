// Documents kept on the property for "Give the tenant" (2026-11-30): one file
// per kind (propertyDocuments.js), uploaded with a presigned URL to a key under
// `properties/{id}/documents/{kind}/`. Replacing it deletes the old file.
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
  const where = (property, kind) => ({ propertyId_kind: { propertyId: property.id, kind } });

  router.get("/", async (req, res) => {
    const property = await propertyFor(req, res);
    if (!property) return;
    const docs = await prisma.propertyDocument.findMany({ where: { propertyId: property.id } });
    res.json({ kinds: kindsFor(property.state), documents: docs.map(({ documentKey, ...d }) => d) });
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

  router.post("/:kind/confirm", async (req, res) => {
    const property = await propertyFor(req, res);
    if (!property) return;
    const { kind } = req.params;
    const { key, fileName } = req.body;
    if (!key || !fileName) return res.status(400).json({ error: "Missing required field(s): key, fileName" });
    if (!key.startsWith(`properties/${property.id}/documents/${kind}/`)) return res.status(400).json({ error: "Key does not belong to this document" });
    const before = await prisma.propertyDocument.findUnique({ where: where(property, kind) });
    const data = { fileName, documentKey: key, uploadedAt: new Date() };
    const row = await prisma.propertyDocument.upsert({ where: where(property, kind), create: { propertyId: property.id, kind, ...data }, update: data });
    if (before?.documentKey && before.documentKey !== key) await r2.deleteObject(before.documentKey);
    const { documentKey, ...shown } = row;
    res.status(201).json(shown);
  });

  router.get("/:kind/download-url", async (req, res) => {
    const property = await propertyFor(req, res);
    if (!property) return;
    const row = await prisma.propertyDocument.findUnique({ where: where(property, req.params.kind) });
    if (!row) return res.status(404).json({ error: "No file uploaded" });
    res.json({ downloadUrl: await r2.getDownloadUrl(row.documentKey) });
  });

  router.delete("/:kind", async (req, res) => {
    const property = await propertyFor(req, res);
    if (!property) return;
    const row = await prisma.propertyDocument.findUnique({ where: where(property, req.params.kind) });
    if (!row) return res.status(404).json({ error: "No file uploaded" });
    await r2.deleteObject(row.documentKey);
    await prisma.propertyDocument.delete({ where: { id: row.id } });
    res.status(204).send();
  });

  return router;
}

module.exports = createPropertyDocumentsRoutes;
