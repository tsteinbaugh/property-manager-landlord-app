const express = require("express");
const prisma = require("../lib/prisma");
const { encrypt, decrypt } = require("../lib/crypto");

// A property's door and keypad codes (Taylor, 2026-11-22; built 2026-12-05).
// Stored encrypted; a list shows each lock's current code masked, and the code
// is read only on "Show". Changing a code adds a row, so the history of when it
// changed (rekeying between tenants) is kept.
const router = express.Router({ mergeParams: true });

async function ownedProperty(req, res) {
  const property = await prisma.property.findUnique({ where: { id: req.params.propertyId } });
  if (!property || property.userId !== req.currentUser.id) {
    res.status(404).json({ error: "Property not found" });
    return null;
  }
  return property;
}

const day = (d) => new Date(d).toISOString().slice(0, 10);

async function listCodes(propertyId) {
  const rows = await prisma.propertyEntryCode.findMany({ where: { propertyId }, orderBy: [{ changedOn: "desc" }, { createdAt: "desc" }] });
  const locks = new Map();
  for (const r of rows) {
    const key = r.label.trim().toLowerCase();
    if (!locks.has(key)) locks.set(key, { label: r.label, shareWithTenant: r.shareWithTenant, current: { id: r.id, changedOn: day(r.changedOn) }, history: [] });
    else locks.get(key).history.push({ id: r.id, changedOn: day(r.changedOn) });
  }
  return [...locks.values()].sort((a, b) => a.label.localeCompare(b.label));
}

router.get("/", async (req, res) => {
  const property = await ownedProperty(req, res);
  if (!property) return;
  res.json(await listCodes(property.id));
});

// Add a lock's code, or a new code for a lock already listed.
router.post("/", async (req, res) => {
  const property = await ownedProperty(req, res);
  if (!property) return;
  const label = String(req.body?.label || "").trim();
  const code = String(req.body?.code ?? "").trim();
  const changedOn = String(req.body?.changedOn || new Date().toISOString()).slice(0, 10);
  if (!label) return res.status(400).json({ error: "Name the lock (Front door, Garage keypad...)." });
  if (!code) return res.status(400).json({ error: "Enter the code." });
  if (label.length > 80 || code.length > 80) return res.status(400).json({ error: "Keep the lock's name and code under 80 characters." });
  if (!/^\d{4}-\d{2}-\d{2}$/.test(changedOn) || Number.isNaN(new Date(changedOn).getTime())) return res.status(400).json({ error: "changedOn must be a date" });
  // A new code for a lock keeps the lock's "share with tenant" answer.
  const last = await prisma.propertyEntryCode.findFirst({ where: { propertyId: property.id, label: { equals: label, mode: "insensitive" } }, orderBy: [{ changedOn: "desc" }, { createdAt: "desc" }] });
  const shareWithTenant = typeof req.body?.shareWithTenant === "boolean" ? req.body.shareWithTenant : Boolean(last?.shareWithTenant);
  await prisma.propertyEntryCode.create({ data: { propertyId: property.id, label, codeEncrypted: encrypt(code), changedOn: new Date(changedOn), shareWithTenant } });
  res.status(201).json(await listCodes(property.id));
});

// Share a lock's code with the tenants in the portal, or stop (2026-12-09).
router.post("/:codeId/share", async (req, res) => {
  const property = await ownedProperty(req, res);
  if (!property) return;
  const row = await prisma.propertyEntryCode.findUnique({ where: { id: req.params.codeId } });
  if (!row || row.propertyId !== property.id) return res.status(404).json({ error: "Code not found" });
  if (typeof req.body?.share !== "boolean") return res.status(400).json({ error: "share must be true or false" });
  await prisma.propertyEntryCode.updateMany({ where: { propertyId: property.id, label: { equals: row.label, mode: "insensitive" } }, data: { shareWithTenant: req.body.share } });
  res.json(await listCodes(property.id));
});

router.get("/:codeId/reveal", async (req, res) => {
  const property = await ownedProperty(req, res);
  if (!property) return;
  const row = await prisma.propertyEntryCode.findUnique({ where: { id: req.params.codeId } });
  if (!row || row.propertyId !== property.id) return res.status(404).json({ error: "Code not found" });
  res.json({ code: decrypt(row.codeEncrypted) });
});

router.delete("/:codeId", async (req, res) => {
  const property = await ownedProperty(req, res);
  if (!property) return;
  const row = await prisma.propertyEntryCode.findUnique({ where: { id: req.params.codeId } });
  if (!row || row.propertyId !== property.id) return res.status(404).json({ error: "Code not found" });
  await prisma.propertyEntryCode.delete({ where: { id: row.id } });
  res.json(await listCodes(property.id));
});

module.exports = router;
