// A tenant's own details in the portal (part 3, docs/tenant-portal.md,
// 2026-12-09). Two kinds (decided 2026-12-08, Taylor's name-change question):
//   saved right away, logged as SAVED with each field's from and to: phone,
//     e-mail, emergency contact, renter's insurance, vehicles, forwarding
//     address and the state they're moving to;
//   sent to the landlord (PENDING): legal name, birth date, adding or removing
//     an occupant or a pet. A name or birth date is who was screened and who
//     signed, and an added occupant or pet may need the landlord's permission,
//     so a tenant's entry never looks like permission. Approving applies it.
// Nothing here reaches a locked or signed lease (its text keeps what was signed).
const prisma = require("./prisma");
const { STATE_CODES } = require("./factCatalog");
const { FORWARDING_PARTS, MAILING_PARTS, applyForwardingParts, partsFor } = require("./address");

const day = (d) => (d ? new Date(d).toISOString().slice(0, 10) : null);
const isDay = (v) => typeof v === "string" && /^\d{4}-\d{2}-\d{2}$/.test(v) && !Number.isNaN(new Date(v).getTime());

// The fields a tenant saves right away, with how each is checked.
const SAVED_FIELDS = {
  phone: "text",
  // Where their mail goes, if not the rental (2026-12-09), in parts.
  ...Object.fromEntries(MAILING_PARTS.map((k) => [k, "text"])),
  phoneTexts: "yesno",
  email: "email",
  emergencyContactName: "text",
  emergencyContactPhone: "text",
  emergencyContactPhoneTexts: "yesno",
  emergencyContactRelation: "text",
  ...Object.fromEntries(partsFor("emergencyContact").map((k) => [k, "text"])),
  rentersInsuranceInsurer: "text",
  rentersInsurancePolicyNumber: "text",
  rentersInsuranceCoverageAmount: "money",
  rentersInsuranceExpirationDate: "date",
  rentersInsuranceLandlordAdditionalInsured: "yesno",
  // Their primary language (Legal Tracker, Taylor, 2026-12-17).
  primaryLanguage: "language",
  primaryLanguageOther: "text",
};
// The new address after moving out, in parts (2026-12-09); its one line and
// the state they live in now follow from them (lib/address.js).
const ADDRESS_FIELDS = Object.fromEntries(FORWARDING_PARTS.map((k) => [k, "text"]));
const VEHICLE_FIELDS = { make: "text", model: "text", year: "year", color: "text", licensePlate: "text", state: "state", vin: "text" };

// A checked value, or { error }. null clears it.
function checkValue(type, v, label) {
  if (v === null || v === "") return { value: null };
  switch (type) {
    case "text":
      if (typeof v !== "string" || v.length > 500) return { error: `${label} must be text under 500 characters` };
      return { value: v.trim() || null };
    case "email":
      if (typeof v !== "string" || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim())) return { error: "Enter a valid e-mail address" };
      return { value: v.trim() };
    case "yesno":
      if (typeof v !== "boolean") return { error: `${label} must be Yes or No` };
      return { value: v };
    case "money":
      if (!(Number.isFinite(Number(v)) && Number(v) >= 0)) return { error: `${label} must be an amount of $0 or more` };
      return { value: Number(v) };
    case "date":
      if (!isDay(v)) return { error: `${label} must be a date` };
      return { value: new Date(v) };
    case "year":
      if (!(Number.isInteger(Number(v)) && Number(v) >= 1900 && Number(v) <= 2100)) return { error: "Year must be a four-digit year" };
      return { value: Number(v) };
    case "language":
      if (!require("./languages").isLanguage(v)) return { error: "Pick a language" };
      return { value: v };
    case "state":
      if (!STATE_CODES.includes(String(v).toUpperCase())) return { error: "Pick a state" };
      return { value: String(v).toUpperCase() };
    default:
      return { error: `${label} can't be changed here` };
  }
}

// Comparable form of a stored or new value, for the log.
const shown = (v) => (v instanceof Date ? day(v) : v && typeof v === "object" && "toNumber" in v ? v.toNumber() : v ?? null);

function checkFields(body, fields) {
  const data = {};
  for (const [key, v] of Object.entries(body || {})) {
    if (!(key in fields)) return { error: `${key} can't be changed here` };
    const r = checkValue(fields[key], v, key);
    if (r.error) return r;
    data[key] = r.value;
  }
  return { data };
}

// The from/to of each field that actually changes.
function diff(before, data) {
  const out = {};
  for (const [k, v] of Object.entries(data)) {
    const from = shown(before?.[k]);
    const to = shown(v);
    if (from !== to) out[k] = { from, to };
  }
  return out;
}

const PERSON_SELECT = { id: true, name: true, dateOfBirth: true };
const PET_SELECT = { id: true, type: true, breed: true, name: true };

async function detailsView(access) {
  const t = await prisma.tenant.findUnique({
    where: { id: access.tenantId },
    include: {
      occupants: { select: PERSON_SELECT, orderBy: { createdAt: "asc" } },
      pets: { select: PET_SELECT, orderBy: { createdAt: "asc" } },
      vehicles: { orderBy: { createdAt: "asc" } },
      portalChanges: { where: { OR: [{ status: "PENDING" }, { kind: "MOVE_OUT_PLAN" }] }, orderBy: { createdAt: "desc" } },
    },
  });
  const fields = {};
  for (const k of [...Object.keys(SAVED_FIELDS), ...FORWARDING_PARTS, "forwardingAddress", "mailingAddress", "emergencyContactAddress", "currentState"]) fields[k] = shown(t[k]);
  const plan = t.portalChanges.find((c) => c.kind === "MOVE_OUT_PLAN");
  return {
    firstName: t.firstName,
    lastName: t.lastName,
    dateOfBirth: day(t.dateOfBirth),
    fields,
    occupants: t.occupants.map((o) => ({ id: o.id, name: o.name, dateOfBirth: day(o.dateOfBirth) })),
    pets: t.pets,
    vehicles: t.vehicles.map((v) => ({ id: v.id, ...Object.fromEntries(Object.keys(VEHICLE_FIELDS).map((k) => [k, v[k] ?? null])) })),
    requests: t.portalChanges.filter((c) => c.status === "PENDING").map((c) => ({ id: c.id, kind: c.kind, changes: c.changes, at: c.createdAt })),
    plannedMoveOut: plan ? { on: plan.changes.plannedOn || null, at: plan.createdAt } : null,
    rentRemindersOff: t.rentRemindersOff,
  };
}

const log = (access, kind, changes, status = "SAVED") => prisma.portalChange.create({ data: { accessId: access.id, tenantId: access.tenantId, kind, changes, status } });

async function saveFields(access, body, fields = SAVED_FIELDS) {
  const { data, error } = checkFields(body, fields);
  if (error) return { error };
  const before = await prisma.tenant.findUnique({ where: { id: access.tenantId } });
  const addressError = applyForwardingParts(data, before);
  if (addressError) return { error: addressError };
  const changes = diff(before, data);
  if (Object.keys(changes).length === 0) return {};
  await prisma.$transaction([prisma.tenant.update({ where: { id: access.tenantId }, data }), log(access, "DETAILS", changes)]);
  return {};
}

async function saveVehicle(access, vehicleId, body) {
  const { data, error } = checkFields(body, VEHICLE_FIELDS);
  if (error) return { error };
  if (!vehicleId) {
    if (!Object.values(data).some((v) => v != null)) return { error: "Enter the vehicle's make, plate or another detail" };
    const v = await prisma.vehicle.create({ data: { tenantId: access.tenantId, ...data } });
    await log(access, "VEHICLE_ADD", { vehicleId: v.id, ...diff({}, data) });
    return {};
  }
  const v = await prisma.vehicle.findUnique({ where: { id: vehicleId } });
  if (!v || v.tenantId !== access.tenantId) return { status: 404, error: "Vehicle not found" };
  const changes = diff(v, data);
  if (Object.keys(changes).length) {
    await prisma.$transaction([prisma.vehicle.update({ where: { id: v.id }, data }), log(access, "VEHICLE_EDIT", { vehicleId: v.id, ...changes })]);
  }
  return {};
}

async function removeVehicle(access, vehicleId) {
  const v = await prisma.vehicle.findUnique({ where: { id: vehicleId } });
  if (!v || v.tenantId !== access.tenantId) return { status: 404, error: "Vehicle not found" };
  const was = Object.fromEntries(Object.keys(VEHICLE_FIELDS).map((k) => [k, v[k] ?? null]));
  await prisma.$transaction([prisma.vehicle.delete({ where: { id: v.id } }), log(access, "VEHICLE_REMOVE", { vehicle: was })]);
  return {};
}

// Moving out: forwarding address and state saved right away; the planned
// date is information for the landlord, never a notice to move out.
async function saveMoveOut(access, body) {
  const { plannedOn, ...address } = body || {};
  if (plannedOn != null && plannedOn !== "" && !isDay(plannedOn)) return { error: "The move-out date must be a date" };
  const r = await saveFields(access, address, ADDRESS_FIELDS);
  if (r.error) return r;
  if (plannedOn !== undefined) {
    const last = await prisma.portalChange.findFirst({ where: { tenantId: access.tenantId, kind: "MOVE_OUT_PLAN" }, orderBy: { createdAt: "desc" } });
    const on = plannedOn || null;
    if ((last?.changes?.plannedOn || null) !== on) await log(access, "MOVE_OUT_PLAN", { plannedOn: on });
  }
  return {};
}

// A request for the landlord: its details, checked, or { error }.
async function checkRequest(access, body) {
  const kind = body?.kind;
  const name = (v) => typeof v === "string" && v.trim() && v.length <= 100;
  switch (kind) {
    case "NAME":
      if (!name(body.firstName) || !name(body.lastName)) return { error: "Enter the first and last name" };
      return { changes: { firstName: body.firstName.trim(), lastName: body.lastName.trim(), reason: typeof body.reason === "string" ? body.reason.slice(0, 500) : null } };
    case "BIRTH_DATE":
      if (!isDay(body.dateOfBirth)) return { error: "Enter the date of birth" };
      return { changes: { dateOfBirth: body.dateOfBirth } };
    case "OCCUPANT_ADD":
      if (!name(body.name)) return { error: "Enter the person's name" };
      if (body.dateOfBirth && !isDay(body.dateOfBirth)) return { error: "Their date of birth must be a date" };
      return { changes: { name: body.name.trim(), dateOfBirth: body.dateOfBirth || null } };
    case "PET_ADD":
      if (!name(body.type)) return { error: "Enter what kind of animal it is" };
      return { changes: { type: body.type.trim(), breed: typeof body.breed === "string" ? body.breed.trim() || null : null, name: typeof body.name === "string" ? body.name.trim() || null : null } };
    case "OCCUPANT_REMOVE": {
      const o = await prisma.occupant.findUnique({ where: { id: String(body.occupantId || "") } });
      if (!o || o.tenantId !== access.tenantId) return { error: "Occupant not found" };
      return { changes: { occupantId: o.id, name: o.name } };
    }
    case "PET_REMOVE": {
      const p = await prisma.pet.findUnique({ where: { id: String(body.petId || "") } });
      if (!p || p.tenantId !== access.tenantId) return { error: "Pet not found" };
      return { changes: { petId: p.id, type: p.type, name: p.name } };
    }
    // A paper copy of a lease, addendum or document (2026-12-10): the landlord marks it sent.
    case "PAPER_COPY":
      if (typeof body.what !== "string" || !body.what.trim() || body.what.length > 300) return { error: "Say which document" };
      return { changes: { what: body.what.trim() } };
    // A receipt for one payment (2026-12-16): making it answers the request.
    case "RECEIPT": {
      const { tenantLeases, signedOrOlder } = require("./portalView");
      return require("./receiptRequests").checkReceiptRequest(access.tenantId, (await tenantLeases(access.tenantId)).filter(signedOrOlder).map((l) => l.id), body);
    }
    // Stop rent reminders (Taylor, 2026-12-10): the landlord decides.
    case "RENT_REMINDERS_STOP": {
      const t = await prisma.tenant.findUnique({ where: { id: access.tenantId } });
      if (t.rentRemindersOff) return { error: "Rent reminders are already off" };
      const open = await prisma.portalChange.count({ where: { tenantId: access.tenantId, kind: "RENT_REMINDERS_STOP", status: "PENDING" } });
      if (open) return { error: "You've already asked" };
      return { changes: {} };
    }
    default:
      return { error: "kind must be NAME, BIRTH_DATE, OCCUPANT_ADD, OCCUPANT_REMOVE, PET_ADD, PET_REMOVE, PAPER_COPY, RECEIPT or RENT_REMINDERS_STOP" };
  }
}

async function requestChange(access, body) {
  const r = await checkRequest(access, body);
  if (r.error) return r;
  await log(access, body.kind, r.changes, "PENDING");
  return {};
}

// Rent reminders back on, the tenant's own choice (no approval needed to hear more).
async function restartRentReminders(access) {
  const t = await prisma.tenant.findUnique({ where: { id: access.tenantId } });
  if (!t.rentRemindersOff) return {};
  await prisma.tenant.update({ where: { id: t.id }, data: { rentRemindersOff: false } });
  await log(access, "RENT_REMINDERS_START", {});
  return {};
}

async function withdrawRequest(access, changeId) {
  const c = await prisma.portalChange.findUnique({ where: { id: changeId } });
  if (!c || c.accessId !== access.id || c.status !== "PENDING") return { status: 404, error: "Request not found" };
  await prisma.portalChange.update({ where: { id: c.id }, data: { status: "WITHDRAWN", decidedAt: new Date() } });
  return {};
}

// The landlord's answer. Approving applies the request to the Tenant record.
async function decideRequest(tenant, changeId, approve) {
  const c = await prisma.portalChange.findUnique({ where: { id: changeId } });
  if (!c || c.tenantId !== tenant.id || c.status !== "PENDING") return { status: 404, error: "Request not found" };
  const ops = [prisma.portalChange.update({ where: { id: c.id }, data: { status: approve ? "APPROVED" : "DECLINED", decidedAt: new Date() } })];
  if (approve) {
    const x = c.changes;
    if (c.kind === "NAME") ops.push(prisma.tenant.update({ where: { id: tenant.id }, data: { firstName: x.firstName, lastName: x.lastName } }));
    if (c.kind === "BIRTH_DATE") ops.push(prisma.tenant.update({ where: { id: tenant.id }, data: { dateOfBirth: new Date(x.dateOfBirth) } }));
    if (c.kind === "OCCUPANT_ADD") ops.push(prisma.occupant.create({ data: { tenantId: tenant.id, name: x.name, dateOfBirth: x.dateOfBirth ? new Date(x.dateOfBirth) : null } }));
    if (c.kind === "PET_ADD") ops.push(prisma.pet.create({ data: { tenantId: tenant.id, type: x.type, breed: x.breed, name: x.name } }), prisma.tenant.update({ where: { id: tenant.id }, data: { hasPets: true } }));
    if (c.kind === "OCCUPANT_REMOVE") ops.push(prisma.occupant.deleteMany({ where: { id: x.occupantId, tenantId: tenant.id } }));
    if (c.kind === "PET_REMOVE") ops.push(prisma.pet.deleteMany({ where: { id: x.petId, tenantId: tenant.id } }));
    if (c.kind === "RENT_REMINDERS_STOP") ops.push(prisma.tenant.update({ where: { id: tenant.id }, data: { rentRemindersOff: true } }));
  }
  await prisma.$transaction(ops);
  return {};
}

module.exports = { SAVED_FIELDS, VEHICLE_FIELDS, detailsView, saveFields, saveVehicle, removeVehicle, saveMoveOut, requestChange, withdrawRequest, decideRequest, restartRentReminders };
