// The property page's "Tenant portal" card (docs/tenant-portal.md, 2026-12-08):
// the property's shareable link, turned on or off, or replaced (the old one
// stops working), and how many people came in through it.
const express = require("express");
const prisma = require("../lib/prisma");
const { newToken, currentLink } = require("../lib/portal");

const router = express.Router({ mergeParams: true });

async function ownProperty(req, res) {
  const property = await prisma.property.findUnique({ where: { id: req.params.propertyId } });
  if (!property || property.userId !== req.currentUser.id) {
    res.status(404).json({ error: "Property not found" });
    return null;
  }
  return property;
}

async function cardFor(propertyId) {
  const link = await currentLink(propertyId);
  const joined = await prisma.portalAccess.count({ where: { portalLink: { propertyId } } });
  return { link: link ? { token: link.token, active: link.active, createdAt: link.createdAt } : null, joined };
}

router.get("/", async (req, res) => {
  const property = await ownProperty(req, res);
  if (!property) return;
  res.json(await cardFor(property.id));
});

// Turn on: the current link again, or a first one.
router.post("/", async (req, res) => {
  const property = await ownProperty(req, res);
  if (!property) return;
  if (property.archived) return res.status(400).json({ error: "An archived property can't take people in through the portal." });
  const link = await currentLink(property.id);
  if (link) await prisma.portalLink.update({ where: { id: link.id }, data: { active: true } });
  else await prisma.portalLink.create({ data: { propertyId: property.id, token: newToken() } });
  res.json(await cardFor(property.id));
});

router.post("/off", async (req, res) => {
  const property = await ownProperty(req, res);
  if (!property) return;
  const link = await currentLink(property.id);
  if (link) await prisma.portalLink.update({ where: { id: link.id }, data: { active: false } });
  res.json(await cardFor(property.id));
});

// A new link; the old one stops working for good.
router.post("/replace", async (req, res) => {
  const property = await ownProperty(req, res);
  if (!property) return;
  if (property.archived) return res.status(400).json({ error: "An archived property can't take people in through the portal." });
  const link = await currentLink(property.id);
  await prisma.$transaction([
    ...(link ? [prisma.portalLink.update({ where: { id: link.id }, data: { active: false, replacedAt: new Date() } })] : []),
    prisma.portalLink.create({ data: { propertyId: property.id, token: newToken() } }),
  ]);
  res.json(await cardFor(property.id));
});

module.exports = router;
