// Move-in and move-out inspections on a lease (Taylor, 2026-12-03; lib/inspections.js).
// Mounted at /api/leases/:leaseId/inspections; `:kind` is move-in or move-out.
// Reading a draft inspection syncs it with Property Specs first, so the two
// lists stay the same: an item added in Specs (or while inspecting, through
// the Specs routes) shows up here.
const express = require("express");
const prisma = require("../lib/prisma");
const { settlementClosed } = require("../lib/settlement");
const { CONDITIONS, KINDS, specItemsFor, planSync, carryOver, inspectionView } = require("../lib/inspections");

const include = { items: { orderBy: { sortOrder: "asc" } } };

function createInspectionsRoutes() {
  const router = express.Router({ mergeParams: true });

  async function leaseFor(req, res) {
    const lease = await prisma.lease.findUnique({ where: { id: req.params.leaseId } });
    if (!lease || lease.userId !== req.currentUser.id || lease.deleted) {
      res.status(404).json({ error: "Lease not found" });
      return null;
    }
    return lease;
  }

  // The inspection for :kind, refused for changes once it's frozen. A move-out
  // inspection freezes with the settlement.
  async function inspectionFor(req, res, { write = false } = {}) {
    const lease = await leaseFor(req, res);
    if (!lease) return null;
    const kind = KINDS[req.params.kind];
    if (!kind) {
      res.status(404).json({ error: "Inspections are move-in or move-out" });
      return null;
    }
    const inspection = await prisma.inspection.findUnique({ where: { leaseId_kind: { leaseId: lease.id, kind } }, include });
    if (!inspection) {
      res.status(404).json({ error: "This lease has no inspection of that kind yet" });
      return null;
    }
    if (write && (inspection.frozenAt || (kind === "MOVE_OUT" && (await settlementClosed(lease.id))))) {
      res.status(409).json({ error: kind === "MOVE_IN" ? "The tenant signed this inspection, so it can't be changed." : "This lease's move-out settlement is closed: the inspection can't be changed." });
      return null;
    }
    return { lease, inspection };
  }

  async function sync(lease, inspection) {
    if (inspection.frozenAt) return inspection;
    if (inspection.kind === "MOVE_OUT" && (await settlementClosed(lease.id))) return inspection;
    const { add, update, remove } = planSync(inspection.items, await specItemsFor(prisma, lease.propertyId));
    if (!add.length && !update.length && !remove.length) return inspection;
    await prisma.$transaction([
      ...(remove.length ? [prisma.inspectionItem.deleteMany({ where: { id: { in: remove } } })] : []),
      ...update.map(({ id, ...data }) => prisma.inspectionItem.update({ where: { id }, data })),
      ...(add.length ? [prisma.inspectionItem.createMany({ data: add.map((a) => ({ ...a, inspectionId: inspection.id })) })] : []),
    ]);
    return prisma.inspection.findUnique({ where: { id: inspection.id }, include });
  }

  router.get("/", async (req, res) => {
    const lease = await leaseFor(req, res);
    if (!lease) return;
    const found = await prisma.inspection.findMany({ where: { leaseId: lease.id }, include, orderBy: { kind: "asc" } });
    const synced = [];
    for (const i of found) synced.push(inspectionView(await sync(lease, i)));
    res.json(synced);
  });

  router.post("/", async (req, res) => {
    const lease = await leaseFor(req, res);
    if (!lease) return;
    const kind = KINDS[req.body?.kind];
    if (!kind) return res.status(400).json({ error: "kind must be move-in or move-out" });
    if (await prisma.inspection.findUnique({ where: { leaseId_kind: { leaseId: lease.id, kind } } })) {
      return res.status(409).json({ error: "This lease already has that inspection" });
    }
    if (kind === "MOVE_OUT" && (await settlementClosed(lease.id))) {
      return res.status(409).json({ error: "This lease's move-out settlement is closed." });
    }
    let items = await specItemsFor(prisma, lease.propertyId);
    let carriedFromId = null;
    if (kind === "MOVE_IN") {
      // The property's last move-out, from an earlier lease.
      const last = await prisma.inspection.findFirst({
        where: { kind: "MOVE_OUT", leaseId: { not: lease.id }, lease: { propertyId: lease.propertyId, deleted: false } },
        orderBy: [{ inspectedOn: { sort: "desc", nulls: "last" } }, { createdAt: "desc" }],
        include,
      });
      if (last) {
        items = carryOver(items, last.items);
        carriedFromId = last.id;
      }
    }
    const created = await prisma.inspection.create({ data: { leaseId: lease.id, kind, carriedFromId, items: { create: items } }, include });
    res.status(201).json(inspectionView(created));
  });

  router.get("/:kind", async (req, res) => {
    const found = await inspectionFor(req, res);
    if (!found) return;
    res.json(inspectionView(await sync(found.lease, found.inspection)));
  });

  router.patch("/:kind", async (req, res) => {
    const found = await inspectionFor(req, res, { write: true });
    if (!found) return;
    const data = {};
    const body = req.body || {};
    if (body.inspectedOn !== undefined) {
      const v = body.inspectedOn || null;
      if (v !== null && (!/^\d{4}-\d{2}-\d{2}/.test(String(v)) || Number.isNaN(new Date(v).getTime()))) return res.status(400).json({ error: "inspectedOn must be a date" });
      data.inspectedOn = v === null ? null : new Date(String(v).slice(0, 10));
    }
    if (body.notes !== undefined) data.notes = String(body.notes || "").trim() || null;
    const updated = await prisma.inspection.update({ where: { id: found.inspection.id }, data, include });
    res.json(inspectionView(updated));
  });

  // Rate an item, note it, or confirm a carried-over one as it is.
  router.patch("/:kind/items/:itemId", async (req, res) => {
    const found = await inspectionFor(req, res, { write: true });
    if (!found) return;
    const item = found.inspection.items.find((i) => i.id === req.params.itemId);
    if (!item) return res.status(404).json({ error: "Item not found on this inspection" });
    const body = req.body || {};
    const data = {};
    if (body.condition !== undefined) {
      if (body.condition !== null && body.condition !== "" && !CONDITIONS.includes(body.condition)) {
        return res.status(400).json({ error: `condition must be one of: ${CONDITIONS.join(", ")}` });
      }
      data.condition = body.condition || null;
    }
    if (body.note !== undefined) data.note = String(body.note || "").trim() || null;
    if (body.confirm === true) {
      if (!(data.condition ?? item.condition)) return res.status(400).json({ error: "Pick a condition before confirming" });
    }
    // Changing or confirming a carried-over item makes it this inspection's own.
    if (item.carriedOver && (body.confirm === true || data.condition !== undefined || data.note !== undefined)) data.carriedOver = false;
    await prisma.inspectionItem.update({ where: { id: item.id }, data });
    res.json(inspectionView(await prisma.inspection.findUnique({ where: { id: found.inspection.id }, include })));
  });

  // Started by mistake: only while it can still change.
  router.delete("/:kind", async (req, res) => {
    const found = await inspectionFor(req, res, { write: true });
    if (!found) return;
    await prisma.inspection.delete({ where: { id: found.inspection.id } });
    res.status(204).send();
  });

  return router;
}

module.exports = createInspectionsRoutes;
