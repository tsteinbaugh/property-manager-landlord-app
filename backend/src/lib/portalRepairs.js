// Repair requests from the tenant portal (part 4, docs/tenant-portal.md,
// 2026-12-09). A tenant on a current lease sends what's wrong, where, how
// urgent it is, photos, and whether someone may come in to fix it and when.
// It arrives as an ordinary maintenance request on the landlord's
// Maintenance page, marked as from the tenant; the landlord's work on it
// (vendor, costs, notes, charges, receipts) stays the landlord's. The tenant
// sees only their own requests: what they sent, their photos and the status
// with its dates. Permission to enter never replaces a notice the law
// requires before entry, and the portal is never the only way to ask.
const crypto = require("crypto");
const prisma = require("./prisma");
const { tenantLeases, isCurrent } = require("./portalView");

const URGENCIES = ["EMERGENCY", "URGENT", "ROUTINE"];
const PHOTO_TYPES = ["image/jpeg", "image/png", "image/webp"];
const MAX_PHOTOS = 10;
const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);
const clean = (v, max) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);

// Only someone on a current lease asks for repairs here.
async function canAsk(access) {
  const leases = await tenantLeases(access.tenantId);
  return leases.some((l) => isCurrent(l));
}

function repairView(r) {
  return {
    id: r.id,
    title: r.title,
    description: r.description,
    location: r.location,
    urgency: r.urgency,
    entryAllowed: r.entryAllowed,
    entryTimes: r.entryTimes,
    sentOn: day(r.reportedDate),
    status: r.status,
    // Dates only: a status change's note is the landlord's.
    history: r.statusChanges.map((c) => ({ status: c.toStatus, on: c.changedAt })),
    photos: r.documents.filter((d) => d.fromTenant).map((d) => ({ id: d.id, fileName: d.fileName, createdAt: d.createdAt })),
  };
}

const INCLUDE = { statusChanges: { orderBy: { changedAt: "asc" } }, documents: { orderBy: { createdAt: "asc" } } };

async function repairsView(access) {
  const rows = await prisma.maintenanceRequest.findMany({
    where: { portalAccessId: access.id, deleted: false },
    include: INCLUDE,
    orderBy: { reportedDate: "desc" },
  });
  // Who to call, for an emergency and for repairs, as the landlord set them.
  const property = await prisma.property.findUnique({ where: { id: access.tenant.propertyId }, select: { facts: true } });
  const f = property?.facts || {};
  const phone = (v) => (typeof v === "string" && v.trim() ? v.trim() : null);
  return {
    canAsk: await canAsk(access),
    emergencyPhone: phone(f.emergencyPhone),
    repairContact: phone(f.repairContact),
    repairs: rows.map(repairView),
  };
}

// Checks a new request; { data } or { error }.
function checkRequest(body = {}) {
  const title = clean(body.title, 200);
  if (!title) return { error: "Say what needs fixing." };
  if (!URGENCIES.includes(body.urgency)) return { error: "Pick how urgent it is." };
  if (body.entryAllowed != null && typeof body.entryAllowed !== "boolean") return { error: "Answer Yes or No about coming in." };
  // The day it was sent, as the tenant's own calendar has it (the server's
  // clock is UTC, a day ahead in the evening); within a day of the server's.
  const now = Date.now();
  const today = typeof body.today === "string" && /^\d{4}-\d{2}-\d{2}$/.test(body.today) && Math.abs(new Date(body.today).getTime() - now) < 2 * 86400000 ? body.today : new Date(now).toISOString().slice(0, 10);
  return {
    data: {
      reportedDate: new Date(today),
      title,
      description: clean(body.description, 4000),
      location: clean(body.location, 200),
      urgency: body.urgency,
      entryAllowed: body.entryAllowed ?? null,
      entryTimes: body.entryAllowed === true ? clean(body.entryTimes, 1000) : null,
    },
  };
}

async function createRepair(access, body) {
  if (!(await canAsk(access))) return { status: 403, error: "Repair requests are for a current lease. Contact your landlord directly." };
  const { data, error } = checkRequest(body);
  if (error) return { status: 400, error };
  const tenant = access.tenant;
  const property = await prisma.property.findUnique({ where: { id: tenant.propertyId } });
  const r = await prisma.maintenanceRequest.create({
    data: {
      ...data,
      userId: property.userId,
      entityId: property.entityId,
      propertyId: property.id,
      tenantId: tenant.id,
      portalAccessId: access.id,
      reportedBy: `${tenant.firstName} ${tenant.lastName}`.trim() + " (tenant portal)",
      statusChanges: { create: { toStatus: "OPEN" } },
    },
    include: INCLUDE,
  });
  return { repair: repairView(r) };
}

async function ownRepair(access, id) {
  const r = await prisma.maintenanceRequest.findUnique({ where: { id }, include: INCLUDE });
  return r && r.portalAccessId === access.id && !r.deleted ? r : null;
}

// A photo's upload link; photos are added while the request is open.
async function photoUploadUrl(access, id, body, r2) {
  const r = await ownRepair(access, id);
  if (!r) return { status: 404, error: "Request not found" };
  if (r.status === "CLOSED") return { status: 400, error: "This request is closed." };
  if (r.documents.filter((d) => d.fromTenant).length >= MAX_PHOTOS) return { status: 400, error: `Up to ${MAX_PHOTOS} photos a request.` };
  const { fileName, contentType } = body || {};
  if (!fileName || !PHOTO_TYPES.includes(contentType)) return { status: 400, error: "Send a photo (JPEG, PNG or WebP)." };
  const key = `maintenance-requests/${r.id}/tenant-${crypto.randomUUID()}-${String(fileName).replace(/[^a-zA-Z0-9.\-_]/g, "_")}`;
  return { uploadUrl: await r2.getUploadUrl(key, contentType), key };
}

async function confirmPhoto(access, id, body) {
  const r = await ownRepair(access, id);
  if (!r) return { status: 404, error: "Request not found" };
  const { key, fileName } = body || {};
  if (!key || !fileName || !key.startsWith(`maintenance-requests/${r.id}/tenant-`)) return { status: 400, error: "That photo doesn't belong to this request." };
  await prisma.maintenanceRequestDocument.create({ data: { maintenanceRequestId: r.id, fileName: String(fileName).slice(0, 200), documentKey: key, fromTenant: true } });
  return { repair: repairView(await ownRepair(access, id)) };
}

// One of their own photos, for a download link.
async function photoFile(access, id, photoId) {
  const r = await ownRepair(access, id);
  const d = r?.documents.find((x) => x.id === photoId && x.fromTenant);
  return d ? { key: d.documentKey, name: d.fileName } : null;
}

module.exports = { URGENCIES, repairsView, createRepair, photoUploadUrl, confirmPhoto, photoFile, canAsk };
