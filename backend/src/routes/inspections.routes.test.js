const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { planSync, carryOver, itemLeft } = require("../lib/inspections");
const { responseView } = require("../lib/inspectionResponses");

const mockGetAuth = vi.fn(() => ({ userId: "clerk_test_user_1" }));
const mockR2 = {
  getUploadUrl: vi.fn((key) => Promise.resolve(`https://r2.example.com/upload/${key}`)),
  getDownloadUrl: vi.fn((key) => Promise.resolve(`https://r2.example.com/download/${key}`)),
  deleteObject: vi.fn(() => Promise.resolve()),
  putObject: vi.fn(() => Promise.resolve()),
  // A 1x1 PNG, for the photo in the PDF.
  getObject: vi.fn(() => Promise.resolve(Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==", "base64"))),
};
const app = createApp({
  r2: mockR2,
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: (req) => mockGetAuth(req),
  clerkClient: {
    users: {
      getUser: () =>
        Promise.resolve({ id: "clerk_test_user_1", primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: "landlord@example.com" }], firstName: "Taylor", lastName: null }),
    },
  },
});

async function resetDatabase() {
  await prisma.income.deleteMany();
  await prisma.deposit.deleteMany();
  await prisma.leaseMoveOut.deleteMany();
  await prisma.inspectionReview.deleteMany();
  await prisma.inspection.deleteMany();
  await prisma.leaseSettlement.deleteMany();
  await prisma.maintenanceRequest.deleteMany();
  await prisma.waterFeature.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.paintSpec.deleteMany();
  await prisma.flooringSpec.deleteMany();
  await prisma.fixture.deleteMany();
  await prisma.appliance.deleteMany();
  await prisma.furnitureItem.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("inspection logic", () => {
  const item = (o) => ({ id: o.specId, specType: "fixture", room: "Kitchen", name: "Sink", sortOrder: 0, condition: null, note: null, ...o });

  it("adds new Specs items, renames moved ones, drops retired unrated ones, keeps retired rated ones", () => {
    const existing = [item({ specId: "a" }), item({ specId: "b" }), item({ specId: "c", condition: "GOOD" })];
    const current = [{ specType: "fixture", specId: "a", room: "Bathroom 1", name: "Sink", sortOrder: 0 }, { specType: "fixture", specId: "d", room: "Kitchen", name: "Door", sortOrder: 1 }];
    const plan = planSync(existing, current);
    expect(plan.add.map((a) => a.specId)).toEqual(["d"]);
    expect(plan.update).toEqual([{ id: "a", room: "Bathroom 1", name: "Sink", sortOrder: 0 }]);
    expect(plan.remove).toEqual(["b"]);
  });

  it("carries over the last move-out's rated items only, marked as carried over", () => {
    const items = [{ specType: "fixture", specId: "a" }, { specType: "fixture", specId: "b" }];
    const out = carryOver(items, [{ id: "x", specType: "fixture", specId: "a", condition: "DAMAGED", note: "Chipped" }, { id: "y", specType: "fixture", specId: "b", condition: null, note: null }]);
    expect(out[0]).toMatchObject({ condition: "DAMAGED", note: "Chipped", carriedOver: true, carriedFromItemId: "x" });
    expect(out[1].carriedOver).toBeUndefined();
  });

  it("counts an unrated or unconfirmed carried-over item as left", () => {
    expect(itemLeft({ condition: null })).toBe(true);
    expect(itemLeft({ condition: "GOOD", carriedOver: true })).toBe(true);
    expect(itemLeft({ condition: "GOOD", carriedOver: false })).toBe(false);
  });
  it("sets the response window by place: Massachusetts 15 days from the later of receipt or move-in, Virginia 5, elsewhere 7 (2026-12-05)", () => {
    const base = { kind: "MOVE_IN", givenForReviewOn: new Date("2027-03-01"), items: [], reviews: [] };
    const iso = (d) => d.toISOString().slice(0, 10);
    expect(iso(responseView(base, { startDate: new Date("2027-03-10") }, "MA").responseDue)).toBe("2027-03-25");
    expect(iso(responseView(base, { startDate: new Date("2027-02-01") }, "MA").responseDue)).toBe("2027-03-16");
    expect(iso(responseView(base, {}, "VA").responseDue)).toBe("2027-03-06");
    expect(iso(responseView(base, {}, "CO").responseDue)).toBe("2027-03-08");
    expect(iso(responseView({ ...base, kind: "MOVE_OUT" }, {}, "VA").responseDue)).toBe("2027-03-08");
    const replied = { ...base, responseSubmittedAt: new Date("2027-03-05T15:00:00Z"), items: [{ id: "a", addedBy: "TENANT" }] };
    expect(responseView(replied, {}, "MA")).toMatchObject({ phase: "reply", replyLeft: 1 });
    expect(iso(responseView(replied, {}, "MA").replyDue)).toBe("2027-03-20");
    expect(responseView({ ...base, responseSubmittedAt: new Date("2027-03-12") }, {}, "CO")).toMatchObject({ phase: "done", responseLate: true });
    expect(responseView({ ...base, kind: "RENEWAL" }, {}, "CO").phase).toBe("none");
  });
});

describe("inspections routes", () => {
  let user, entity, property, lease;
  const base = () => `/api/leases/${lease.id}/inspections`;
  const spec = (model, data) => prisma[model].create({ data: { userId: user.id, entityId: entity.id, propertyId: property.id, ...data } });

  // Other test files don't clear the Specs tables this one fills, so leave none behind.
  afterAll(resetDatabase);

  beforeEach(async () => {
    mockGetAuth.mockReturnValue({ userId: "clerk_test_user_1" });
    await resetDatabase();
    user = await prisma.user.create({ data: { clerkId: "clerk_test_user_1", email: "landlord@example.com", name: "Taylor" } });
    entity = await prisma.entity.create({ data: { userId: user.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { entityId: entity.id, userId: user.id, address1: "123 Main St", city: "Frederick", state: "CO", zip: "80530" } });
    lease = await prisma.lease.create({ data: { propertyId: property.id, userId: user.id, startDate: new Date("2026-09-01"), monthlyRent: "1800.00" } });
    await spec("paintSpec", { location: "Bedroom 1", colorName: "Agreeable Gray" });
    await spec("fixture", { location: "Bedroom 1", fixtureType: "DOOR", description: "Closet door" });
    await spec("furnitureItem", { location: "Living room", kind: "couch" });
    await spec("fixture", { location: "Kitchen", fixtureType: "SINK", active: false });
  });

  it("starts a move-in inspection from the property's active Specs items, by room", async () => {
    const res = await request(app).post(base()).send({ kind: "move-in" });
    expect(res.status).toBe(201);
    expect(res.body.kind).toBe("MOVE_IN");
    expect(res.body.items.map((i) => [i.room, i.name])).toEqual([
      ["Bedroom 1", "Walls and ceiling (Agreeable Gray)"],
      ["Bedroom 1", "Door (Closet door)"],
      ["Living room", "Couch or sofa"],
    ]);
    expect(res.body.left).toBe(3);
  });

  it("refuses a second inspection of the same kind, and an unknown kind", async () => {
    await request(app).post(base()).send({ kind: "move-in" });
    expect((await request(app).post(base()).send({ kind: "move-in" })).status).toBe(409);
    expect((await request(app).post(base()).send({ kind: "midway" })).status).toBe(400);
  });

  it("rates and notes an item, and refuses an unknown condition", async () => {
    const created = (await request(app).post(base()).send({ kind: "move-in" })).body;
    const door = created.items.find((i) => i.name.startsWith("Door"));
    const res = await request(app).patch(`${base()}/move-in/items/${door.id}`).send({ condition: "DAMAGED", note: "Hole near the handle" });
    expect(res.status).toBe(200);
    expect(res.body.items.find((i) => i.id === door.id)).toMatchObject({ condition: "DAMAGED", note: "Hole near the handle" });
    expect(res.body.left).toBe(2);
    expect((await request(app).patch(`${base()}/move-in/items/${door.id}`).send({ condition: "BROKEN" })).status).toBe(400);
    // A Damaged move-in item can open a repair request (2026-12-09); an undamaged one can't.
    const couch = created.items.find((i) => i.name === "Couch or sofa");
    expect((await request(app).post(`${base()}/move-in/items/${couch.id}/repair`)).status).toBe(400);
    const opened = await request(app).post(`${base()}/move-in/items/${door.id}/repair`);
    expect(opened.status).toBe(201);
    expect(opened.body.items.find((i) => i.id === door.id).repairs).toEqual([expect.objectContaining({ status: "OPEN" })]);
    expect((await prisma.maintenanceRequest.findFirst({ where: { inspectionItemId: door.id } })).description).toBe("Rated Damaged on the move-in inspection: Hole near the handle");
  });

  it("picks up an item added to Specs after the inspection started", async () => {
    await request(app).post(base()).send({ kind: "move-in" });
    await spec("fixture", { location: "Bedroom 1", fixtureType: "WINDOW" });
    const res = await request(app).get(`${base()}/move-in`);
    expect(res.body.items.map((i) => i.name)).toContain("Window");
  });

  it("carries the last move-out into the next lease's move-in, until confirmed", async () => {
    await request(app).post(base()).send({ kind: "move-out" });
    const out = (await request(app).get(`${base()}/move-out`)).body;
    const couch = out.items.find((i) => i.name === "Couch or sofa");
    await request(app).patch(`${base()}/move-out/items/${couch.id}`).send({ condition: "POOR", note: "Stained cushion" });

    const next = await prisma.lease.create({ data: { propertyId: property.id, userId: user.id, startDate: new Date("2027-09-01"), monthlyRent: "1850.00" } });
    const moveIn = (await request(app).post(`/api/leases/${next.id}/inspections`).send({ kind: "move-in" })).body;
    const carried = moveIn.items.find((i) => i.name === "Couch or sofa");
    expect(carried).toMatchObject({ condition: "POOR", note: "Stained cushion", carriedOver: true });
    expect(moveIn.left).toBe(3);

    const confirmed = await request(app).patch(`/api/leases/${next.id}/inspections/move-in/items/${carried.id}`).send({ confirm: true });
    expect(confirmed.body.items.find((i) => i.id === carried.id).carriedOver).toBe(false);
    expect(confirmed.body.left).toBe(2);
  });

  it("freezes a signed move-in inspection", async () => {
    const created = (await request(app).post(base()).send({ kind: "move-in" })).body;
    await prisma.inspection.update({ where: { id: created.id }, data: { frozenAt: new Date() } });
    expect((await request(app).patch(`${base()}/move-in/items/${created.items[0].id}`).send({ condition: "GOOD" })).status).toBe(409);
    expect((await request(app).delete(`${base()}/move-in`)).status).toBe(409);
  });

  it("freezes the move-out inspection once the settlement is closed", async () => {
    const created = (await request(app).post(base()).send({ kind: "move-out" })).body;
    await prisma.leaseSettlement.create({ data: { leaseId: lease.id, closedAs: "SETTLED", closedAt: new Date() } });
    expect((await request(app).patch(`${base()}/move-out/items/${created.items[0].id}`).send({ condition: "GOOD" })).status).toBe(409);
  });

  it("uploads a photo to an item and a walk-through video to the inspection, with view links and no storage keys", async () => {
    const created = (await request(app).post(base()).send({ kind: "move-in" })).body;
    const door = created.items.find((i) => i.name.startsWith("Door"));
    const photo = (await request(app).post(`${base()}/move-in/media/upload-url`).send({ fileName: "door 1.jpg", contentType: "image/jpeg", itemId: door.id })).body;
    expect(photo.key).toMatch(new RegExp(`^leases/${lease.id}/inspections/move-in/.+-door_1\\.jpg$`));
    let res = await request(app).post(`${base()}/move-in/media`).send({ key: photo.key, fileName: "door 1.jpg", contentType: "image/jpeg", itemId: door.id, sizeBytes: 2048 });
    expect(res.status).toBe(201);
    const onDoor = res.body.items.find((i) => i.id === door.id).media;
    expect(onDoor).toHaveLength(1);
    expect(onDoor[0].url).toBe(`https://r2.example.com/download/${photo.key}`);
    expect(onDoor[0].documentKey).toBeUndefined();

    const video = (await request(app).post(`${base()}/move-in/media/upload-url`).send({ fileName: "walkthrough.mov", contentType: "video/quicktime" })).body;
    res = await request(app).post(`${base()}/move-in/media`).send({ key: video.key, fileName: "walkthrough.mov", contentType: "video/quicktime" });
    expect(res.body.media.map((m) => m.fileName)).toEqual(["walkthrough.mov"]);

    res = await request(app).delete(`${base()}/move-in/media/${onDoor[0].id}`);
    expect(res.status).toBe(200);
    expect(mockR2.deleteObject).toHaveBeenCalledWith(photo.key);
    expect(res.body.items.find((i) => i.id === door.id).media).toHaveLength(0);
  });

  it("refuses a file that isn't a photo or video, and a key from somewhere else", async () => {
    await request(app).post(base()).send({ kind: "move-in" });
    expect((await request(app).post(`${base()}/move-in/media/upload-url`).send({ fileName: "a.pdf", contentType: "application/pdf" })).status).toBe(400);
    expect((await request(app).post(`${base()}/move-in/media`).send({ key: "leases/other/x.jpg", fileName: "x.jpg", contentType: "image/jpeg" })).status).toBe(400);
  });

  it("keeps a photographed item when its Specs record is retired", async () => {
    const created = (await request(app).post(base()).send({ kind: "move-in" })).body;
    const couch = created.items.find((i) => i.name === "Couch or sofa");
    const up = (await request(app).post(`${base()}/move-in/media/upload-url`).send({ fileName: "c.jpg", contentType: "image/jpeg", itemId: couch.id })).body;
    await request(app).post(`${base()}/move-in/media`).send({ key: up.key, fileName: "c.jpg", contentType: "image/jpeg", itemId: couch.id });
    await prisma.furnitureItem.updateMany({ data: { active: false } });
    const res = await request(app).get(`${base()}/move-in`);
    expect(res.body.items.map((i) => i.name)).toContain("Couch or sofa");
  });

  it("shows each move-out item beside its move-in, with the touch-up paint's location", async () => {
    await prisma.paintSpec.updateMany({ data: { touchUpStorageLocation: "Garage shelf" } });
    const mi = (await request(app).post(base()).send({ kind: "move-in" })).body;
    const door = mi.items.find((i) => i.name.startsWith("Door"));
    await request(app).patch(`${base()}/move-in/items/${door.id}`).send({ condition: "GOOD", note: "Like new" });
    const mo = (await request(app).post(base()).send({ kind: "move-out" })).body;
    const outDoor = mo.items.find((i) => i.name.startsWith("Door"));
    expect(outDoor.moveIn).toMatchObject({ condition: "GOOD", note: "Like new", media: [] });
    expect(outDoor.charges).toEqual([]);
    expect(mo.items.find((i) => i.specType === "paint").turnover).toBe("Touch-up paint: Garage shelf");
  });

  it("adds a settlement charge from a Damaged move-out item, and only from one", async () => {
    await prisma.leaseMoveOut.create({ data: { leaseId: lease.id, reason: "TERM_ENDED", movedOutOn: new Date("2027-08-31") } });
    const mo = (await request(app).post(base()).send({ kind: "move-out" })).body;
    const door = mo.items.find((i) => i.name.startsWith("Door"));
    const charge = { description: "Bedroom 1: Door (Closet door), damaged", amount: 150, inspectionItemId: door.id };
    expect((await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send(charge)).status).toBe(400);
    await request(app).patch(`${base()}/move-out/items/${door.id}`).send({ condition: "DAMAGED" });
    expect((await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send(charge)).status).toBe(201);
    const after = (await request(app).get(`${base()}/move-out`)).body;
    expect(after.items.find((i) => i.id === door.id).charges).toEqual([expect.objectContaining({ amount: 150, description: charge.description })]);
 
    // It can open a maintenance request for the repair too (Taylor, 2026-12-04).
    await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send({ ...charge, description: "Door repair", amount: 90, createMaintenanceRequest: true });
    const repair = await prisma.maintenanceRequest.findFirst({ where: { title: "Door repair" } });
    expect(repair).toMatchObject({ propertyId: property.id, reportedBy: "Move-out inspection", fixtureId: door.specId });
    expect(Number(repair.estimatedCost)).toBe(90);
    expect(await prisma.settlementCharge.findFirst({ where: { description: "Door repair" } })).toMatchObject({ maintenanceRequestId: repair.id });
  });

  it("charges damage found at the renewal walk-through to the current tenants, on a maintenance request, and takes what's unpaid into the settlement (2026-12-05)", async () => {
    expect((await request(app).post(base()).send({ kind: "renewal" })).status).toBe(409);
    await prisma.lease.update({ where: { id: lease.id }, data: { stage: "SIGNED", endDate: new Date("2027-08-31") } });
    await spec("waterFeature", { location: "Backyard", kind: "HOT_TUB", name: "Spa" });
    const mi = (await request(app).post(base()).send({ kind: "move-in" })).body;
    const miDoor = mi.items.find((i) => i.name.startsWith("Door"));
    await request(app).patch(`${base()}/move-in/items/${miDoor.id}`).send({ condition: "GOOD" });
    const walk = (await request(app).post(base()).send({ kind: "renewal" })).body;
    expect(walk.kind).toBe("RENEWAL");
    expect(walk.items.map((i) => i.name)).toContain("Hot tub (Spa)");
    const door = walk.items.find((i) => i.name.startsWith("Door"));
    expect(door.moveIn).toMatchObject({ condition: "GOOD" });
    const url = `${base()}/renewal/items/${door.id}/charge`;
    expect((await request(app).post(url).send({ amount: 120 })).status).toBe(400);
    await request(app).patch(`${base()}/renewal/items/${door.id}`).send({ condition: "DAMAGED", note: "Hole in the door" });
    expect((await request(app).post(url).send({ amount: 0 })).status).toBe(400);
    const res = await request(app).post(url).send({ amount: 120, description: "Replace closet door" });
    expect(res.status).toBe(201);
    expect(res.body.items.find((i) => i.id === door.id).charges).toEqual([expect.objectContaining({ description: "Replace closet door", amount: 120, unpaid: 120 })]);
    const repair = await prisma.maintenanceRequest.findFirst({ where: { title: "Replace closet door" } });
    expect(repair).toMatchObject({ chargeLeaseId: lease.id, inspectionItemId: door.id, reportedBy: "Renewal walk-through", fixtureId: door.specId });

    // A payment toward it, from the maintenance request.
    const pay = await request(app).post(`/api/maintenance-requests/${repair.id}/tenant-charge/payments`).send({ paidBy: "CASH", amount: 50, date: "2027-07-01", method: "check" });
    expect(pay.status).toBe(201);
    expect(pay.body.tenantCharge).toMatchObject({ leaseId: lease.id, amount: 120, paid: 50, unpaid: 70, tenants: [] });
    expect((await request(app).delete(`/api/maintenance-requests/${repair.id}/tenant-charge`)).status).toBe(409);

    // The tenancy is renewed; at the renewal's move-out the unpaid $70 is on its settlement.
    const renewal = await prisma.lease.create({ data: { propertyId: property.id, userId: user.id, startDate: new Date("2027-09-01"), endDate: new Date("2028-08-31"), monthlyRent: "1800.00", stage: "SIGNED", renewsLeaseId: lease.id } });
    await prisma.leaseMoveOut.create({ data: { leaseId: renewal.id, reason: "TERM_ENDED", movedOutOn: new Date("2028-08-31") } });
    const settlement = (await request(app).get(`/api/leases/${renewal.id}/settlement`)).body;
    const charges = settlement.figures.charges;
    expect(charges).toEqual([expect.objectContaining({ from: "TENANT_CHARGE", amount: 70, maintenanceRequestId: repair.id })]);
  });

  it("makes Michigan's termination inventory checklist from the move-out inspection, Michigan only (2026-12-05)", async () => {
    await prisma.leaseMoveOut.create({ data: { leaseId: lease.id, reason: "TERM_ENDED", movedOutOn: new Date("2027-08-31") } });
    await request(app).post(base()).send({ kind: "move-out" });
    expect((await request(app).post(`${base()}/move-out/termination-checklist`).send({})).status).toBe(404);
    await prisma.property.update({ where: { id: property.id }, data: { state: "MI" } });
    expect((await request(app).post(`${base()}/move-in/termination-checklist`).send({})).status).toBe(404);
    const door = (await request(app).get(`${base()}/move-out`)).body.items.find((i) => i.name.startsWith("Door"));
    await request(app).patch(`${base()}/move-out/items/${door.id}`).send({ condition: "DAMAGED", note: "Hole near the handle" });
    await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send({ description: "Bedroom 1: closet door, hole", amount: 150, inspectionItemId: door.id });
    const res = await request(app).post(`${base()}/move-out/termination-checklist`).send({});
    expect(res.status).toBe(200);
    expect(res.body.downloadUrl).toMatch(/termination-checklist\.pdf/);
    expect(res.body.unrated).toBe(2);
    expect(mockR2.putObject).toHaveBeenCalledWith(`leases/${lease.id}/inspections/move-out/termination-checklist.pdf`, expect.any(Buffer), "application/pdf");
  });

  it("takes the tenant's response item by item, additions answered by the landlord, nothing overwritten (2026-12-05)", async () => {
    const mi = (await request(app).post(base()).send({ kind: "move-in" })).body;
    expect(mi.response).toMatchObject({ phase: "not-given", filledBy: "LANDLORD", responder: "TENANT", tenantFormNote: null });
    expect((await request(app).post(`${base()}/move-in/review/give`).send({})).status).toBe(400);
    for (const i of mi.items) await request(app).patch(`${base()}/move-in/items/${i.id}`).send({ condition: "GOOD" });
    const given = (await request(app).post(`${base()}/move-in/review/give`).send({ on: "2026-09-01" })).body;
    expect(given.response).toMatchObject({ phase: "response", responseLeft: 3 });
    expect(given.response.responseDue.slice(0, 10)).toBe("2026-09-08");
    const [walls, door, couch] = given.items;
    // The ratings answered stay as they were; it can be taken back while no one has answered.
    expect((await request(app).patch(`${base()}/move-in/items/${walls.id}`).send({ condition: "FAIR" })).status).toBe(409);
    expect((await request(app).delete(`${base()}/move-in/review/give`)).body.response.phase).toBe("not-given");
    await request(app).post(`${base()}/move-in/review/give`).send({ on: "2026-09-01" });

    expect((await request(app).put(`${base()}/move-in/review/items/${door.id}`).send({ verdict: "DISPUTED" })).status).toBe(400);
    await request(app).put(`${base()}/move-in/review/items/${door.id}`).send({ verdict: "DISPUTED", note: "Scratch near the latch" });
    const disputed = (await request(app).get(`${base()}/move-in`)).body.items.find((i) => i.id === door.id);
    expect(disputed).toMatchObject({ condition: "GOOD", reviews: [expect.objectContaining({ party: "TENANT", verdict: "DISPUTED", note: "Scratch near the latch" })] });
    // A photo backing the dispute.
    const reviewId = disputed.reviews[0].id;
    const up = (await request(app).post(`${base()}/move-in/review/media/upload-url`).send({ fileName: "latch.jpg", contentType: "image/jpeg", reviewId })).body;
    const withPhoto = (await request(app).post(`${base()}/move-in/review/media`).send({ key: up.key, fileName: "latch.jpg", contentType: "image/jpeg", reviewId })).body;
    const door2 = withPhoto.items.find((i) => i.id === door.id);
    expect(door2.media).toEqual([]);
    expect(door2.reviews[0].media).toEqual([expect.objectContaining({ fileName: "latch.jpg", url: expect.any(String) })]);

    // Something the tenant thinks was missed; the landlord can't answer it yet.
    const added = (await request(app).post(`${base()}/move-in/review/additions`).send({ room: "Kitchen", name: "Dishwasher", condition: "DAMAGED", note: "Rack is broken" })).body;
    const dish = added.items.find((i) => i.addedBy === "TENANT");
    expect(dish).toMatchObject({ room: "Kitchen", name: "Dishwasher", condition: "DAMAGED" });
    expect(added.left).toBe(0);
    expect((await request(app).put(`${base()}/move-in/review/items/${dish.id}`).send({ verdict: "ACCURATE" })).status).toBe(409);
    expect((await request(app).post(`${base()}/move-in/review/submit`).send({})).status).toBe(400);
    const rest = (await request(app).post(`${base()}/move-in/review/accept-rest`)).body;
    expect(rest.items.find((i) => i.id === walls.id).reviews[0].verdict).toBe("ACCURATE");
    expect(rest.items.find((i) => i.id === door.id).reviews[0].verdict).toBe("DISPUTED");
    const submitted = (await request(app).post(`${base()}/move-in/review/submit`).send({ comments: "Otherwise fine" })).body;
    expect(submitted).toMatchObject({ responseComments: "Otherwise fine", response: { phase: "reply", replyLeft: 2, replyAdditionsLeft: 1, replyDisputesLeft: 1 } });
    expect((await request(app).put(`${base()}/move-in/review/items/${couch.id}`).send({ verdict: "DISPUTED", note: "late" })).status).toBe(409);
    expect((await request(app).delete(`${base()}/move-in/review/give`)).status).toBe(409);

    // The landlord answers the addition and the dispute (2026-12-09): agreeing
    // with a corrected condition leaves the item's own rating as it was.
    await request(app).put(`${base()}/move-in/review/items/${dish.id}`).send({ verdict: "DISPUTED", note: "It worked at the walk-through" });
    expect((await request(app).put(`${base()}/move-in/review/items/${door.id}`).send({ verdict: "ACCURATE", condition: "BROKEN" })).status).toBe(400);
    const agreed = (await request(app).put(`${base()}/move-in/review/items/${door.id}`).send({ verdict: "ACCURATE", condition: "FAIR", note: "Yes, a small scratch" })).body;
    const answeredDoor = agreed.items.find((i) => i.id === door.id);
    expect(answeredDoor.condition).toBe("GOOD");
    expect(answeredDoor.reviews).toEqual(expect.arrayContaining([expect.objectContaining({ party: "LANDLORD", verdict: "ACCURATE", agreedCondition: "FAIR", note: "Yes, a small scratch" })]));
    expect(agreed.response.replyLeft).toBe(0);
    // A repair request from the dispute, linked to the item, once.
    expect((await request(app).post(`${base()}/move-in/items/${walls.id}/repair`)).status).toBe(400);
    const repaired = await request(app).post(`${base()}/move-in/items/${door.id}/repair`);
    expect(repaired.status).toBe(201);
    expect(repaired.body.items.find((i) => i.id === door.id).repairs).toEqual([expect.objectContaining({ title: `${door.name} (${door.room})`, status: "OPEN" })]);
    const req = await prisma.maintenanceRequest.findFirst({ where: { inspectionItemId: door.id } });
    expect(req.description).toBe("From the tenant's dispute on the move-in inspection: Scratch near the latch");
    expect((await request(app).post(`${base()}/move-in/items/${door.id}/repair`)).status).toBe(409);
    const done = (await request(app).post(`${base()}/move-in/review/submit`).send({})).body;
    expect(done.response).toMatchObject({ phase: "done" });
    // The move-out compares against the condition both accepted.
    await prisma.leaseMoveOut.create({ data: { leaseId: lease.id, reason: "TERM_ENDED", movedOutOn: new Date("2027-08-31") } });
    const mo = (await request(app).post(base()).send({ kind: "move-out" })).body;
    expect(mo.items.find((i) => i.name === door.name).moveIn).toMatchObject({ condition: "FAIR" });
    expect(done.items.find((i) => i.id === dish.id).reviews).toEqual([expect.objectContaining({ party: "LANDLORD", verdict: "DISPUTED" })]);
    // The report shows it all; the signed copy still freezes it.
    expect((await request(app).post(`${base()}/move-in/pdf`).send({})).status).toBe(200);
  }, 30000);

  it("adds the tenant's move-in form beside the landlord's inspection only in MI, AZ and WI, blank, and the landlord answers it (2026-12-05)", async () => {
    expect((await request(app).post(base()).send({ kind: "tenant-form" })).status).toBe(400);
    await prisma.property.update({ where: { id: property.id }, data: { state: "UT" } });
    expect((await request(app).post(base()).send({ kind: "tenant-form" })).status).toBe(400);
    await prisma.property.update({ where: { id: property.id }, data: { state: "MI" } });
    // The landlord's own move-in, rated, then the tenant's form starts blank.
    const own = (await request(app).post(base()).send({ kind: "move-in" })).body;
    for (const i of own.items) await request(app).patch(`${base()}/move-in/items/${i.id}`).send({ condition: "FAIR" });
    const form = (await request(app).post(base()).send({ kind: "tenant-form" })).body;
    expect(form).toMatchObject({ kind: "TENANT_FORM", filledBy: "TENANT", response: { filledBy: "TENANT", responder: "LANDLORD", tenantFormNote: expect.stringMatching(/554\.608/), phase: "not-given" } });
    expect(form.items.map((i) => i.condition)).toEqual([null, null, null]);
    expect(form.response.formDue.slice(0, 10)).toBe("2026-09-08");
    for (const i of form.items) await request(app).patch(`${base()}/tenant-form/items/${i.id}`).send({ condition: "GOOD" });
    const returned = (await request(app).post(`${base()}/tenant-form/review/give`).send({ on: "2026-09-10" })).body;
    expect(returned.response).toMatchObject({ phase: "response", formLate: true, responseLeft: 3 });
    // The landlord answers: true and accurate with a photo, dated from the photo.
    const item = returned.items[0];
    const answered = (await request(app).put(`${base()}/tenant-form/review/items/${item.id}`).send({ verdict: "ACCURATE" })).body;
    const reviewId = answered.items[0].reviews[0].id;
    expect(answered.items[0].reviews[0]).toMatchObject({ party: "LANDLORD", verdict: "ACCURATE" });
    const up = (await request(app).post(`${base()}/tenant-form/review/media/upload-url`).send({ fileName: "wall.jpg", contentType: "image/jpeg", reviewId })).body;
    const withPhoto = (await request(app).post(`${base()}/tenant-form/review/media`).send({ key: up.key, fileName: "wall.jpg", contentType: "image/jpeg", reviewId, takenAt: "2026-08-31T10:15:00" })).body;
    expect(withPhoto.items[0].reviews[0].media).toEqual([expect.objectContaining({ fileName: "wall.jpg", takenAt: "2026-08-31T10:15:00" })]);
    const added = (await request(app).post(`${base()}/tenant-form/review/additions`).send({ room: "Bedroom 1", name: "Window screen" })).body;
    expect(added.items.find((i) => i.addedBy)).toMatchObject({ addedBy: "LANDLORD", condition: null });
    // The landlord's own move-in is untouched.
    expect((await request(app).get(`${base()}/move-in`)).body.items.map((i) => i.condition)).toEqual(["FAIR", "FAIR", "FAIR"]);
    expect((await request(app).post(`${base()}/tenant-form/pdf`).send({})).status).toBe(200);
    // A return day that hasn't come yet is refused.
    const later = new Date(Date.now() + 3 * 24 * 60 * 60 * 1000).toISOString().slice(0, 10);
    const fresh = await prisma.inspection.update({ where: { id: form.id }, data: { givenForReviewOn: null } });
    expect((await request(app).post(`${base()}/tenant-form/review/give`).send({ on: later })).status).toBe(400);
    await prisma.inspection.update({ where: { id: fresh.id }, data: { givenForReviewOn: new Date("2026-09-10") } });
    // The landlord's own move-in is a record only: the tenant doesn't answer it.
    expect((await request(app).get(`${base()}/move-in`)).body.response).toMatchObject({ recordsOnly: true, phase: "none" });
    expect((await request(app).post(`${base()}/move-in/review/give`).send({ on: "2026-09-02" })).status).toBe(400);
    expect((await request(app).post(`${base()}/move-in/pdf`).send({})).status).toBe(200);
  }, 30000);

  it("keeps a photo's taken time, and ignores one that isn't a time (2026-12-05)", async () => {
    const mi = (await request(app).post(base()).send({ kind: "move-in" })).body;
    const send = async (takenAt) => {
      const up = (await request(app).post(`${base()}/move-in/media/upload-url`).send({ fileName: "a.jpg", contentType: "image/jpeg", itemId: mi.items[0].id })).body;
      return (await request(app).post(`${base()}/move-in/media`).send({ key: up.key, fileName: "a.jpg", contentType: "image/jpeg", itemId: mi.items[0].id, takenAt })).body;
    };
    await send("2026-08-30T09:00:00");
    const after = await send("yesterday");
    expect(after.items[0].media.map((m) => m.takenAt)).toEqual(["2026-08-30T09:00:00", null]);
  });

  it("shows the tenant's dispute of a charged move-out item on the Settlement card (2026-12-05)", async () => {
    await prisma.leaseMoveOut.create({ data: { leaseId: lease.id, reason: "TERM_ENDED", movedOutOn: new Date("2027-08-31") } });
    const mo = (await request(app).post(base()).send({ kind: "move-out" })).body;
    for (const i of mo.items) await request(app).patch(`${base()}/move-out/items/${i.id}`).send({ condition: i.name.startsWith("Door") ? "DAMAGED" : "GOOD" });
    const door = mo.items.find((i) => i.name.startsWith("Door"));
    await request(app).post(`/api/leases/${lease.id}/settlement/charges`).send({ description: "Closet door", amount: 150, inspectionItemId: door.id });
    await request(app).post(`${base()}/move-out/review/give`).send({});
    await request(app).put(`${base()}/move-out/review/items/${door.id}`).send({ verdict: "DISPUTED", note: "It was cracked at move-in" });
    const charges = (await request(app).get(`/api/leases/${lease.id}/settlement`)).body.figures.charges;
    expect(charges).toEqual([expect.objectContaining({ description: "Closet door", tenantDispute: "It was cracked at move-in" })]);
  });

  it("shows a carried-over move-in item's move-out photos", async () => {
    const mo = (await request(app).post(base()).send({ kind: "move-out" })).body;
    const couch = mo.items.find((i) => i.name === "Couch or sofa");
    await request(app).patch(`${base()}/move-out/items/${couch.id}`).send({ condition: "POOR" });
    const up = (await request(app).post(`${base()}/move-out/media/upload-url`).send({ fileName: "stain.jpg", contentType: "image/jpeg", itemId: couch.id })).body;
    await request(app).post(`${base()}/move-out/media`).send({ key: up.key, fileName: "stain.jpg", contentType: "image/jpeg", itemId: couch.id });
    const next = await prisma.lease.create({ data: { propertyId: property.id, userId: user.id, startDate: new Date("2027-09-01"), monthlyRent: "1850.00" } });
    const mi = (await request(app).post(`/api/leases/${next.id}/inspections`).send({ kind: "move-in" })).body;
    const carried = mi.items.find((i) => i.name === "Couch or sofa");
    expect(carried.carriedFrom.condition).toBe("POOR");
    expect(carried.carriedFrom.media.map((m) => m.fileName)).toEqual(["stain.jpg"]);
  });

  it("makes the report PDF with the photos in it", async () => {
    const mi = (await request(app).post(base()).send({ kind: "move-in" })).body;
    const item = mi.items[0];
    await request(app).patch(`${base()}/move-in/items/${item.id}`).send({ condition: "FAIR", note: "Scuffs by the door" });
    const up = (await request(app).post(`${base()}/move-in/media/upload-url`).send({ fileName: "wall.png", contentType: "image/png", itemId: item.id })).body;
    await request(app).post(`${base()}/move-in/media`).send({ key: up.key, fileName: "wall.png", contentType: "image/png", itemId: item.id, sizeBytes: 70 });
    mockR2.putObject.mockClear();
    const res = await request(app).post(`${base()}/move-in/pdf`).send({ timeZone: "America/Denver" });
    expect(res.status).toBe(200);
    expect(res.body.downloadUrl).toContain(`leases/${lease.id}/inspections/move-in/report.pdf`);
    const [key, pdf, type] = mockR2.putObject.mock.calls[0];
    expect(key).toBe(`leases/${lease.id}/inspections/move-in/report.pdf`);
    expect(type).toBe("application/pdf");
    expect(pdf.subarray(0, 5).toString()).toBe("%PDF-");
    expect(pdf.toString("latin1")).toMatch(/\/Subtype \/Image/);
  });

  it("saves the signed copy only once every item is rated, then freezes the inspection", async () => {
    const mi = (await request(app).post(base()).send({ kind: "move-in" })).body;
    const up = (await request(app).post(`${base()}/move-in/signed/upload-url`).send({ fileName: "signed.pdf", contentType: "application/pdf" })).body;
    expect((await request(app).post(`${base()}/move-in/signed/upload-url`).send({ fileName: "x.docx", contentType: "application/msword" })).status).toBe(400);
    expect((await request(app).post(`${base()}/move-in/signed`).send({ key: up.key, fileName: "signed.pdf" })).status).toBe(400);
    for (const i of mi.items) await request(app).patch(`${base()}/move-in/items/${i.id}`).send({ condition: "GOOD" });
    expect((await request(app).post(`${base()}/move-in/signed`).send({ key: "leases/other/x", fileName: "signed.pdf" })).status).toBe(400);
    const signed = await request(app).post(`${base()}/move-in/signed`).send({ key: up.key, fileName: "signed.pdf" });
    expect(signed.status).toBe(200);
    expect(signed.body).toMatchObject({ signed: true, frozen: true, signedFileName: "signed.pdf" });
    expect(signed.body.signedDocumentKey).toBeUndefined();
    expect((await request(app).patch(`${base()}/move-in/items/${mi.items[0].id}`).send({ condition: "POOR" })).status).toBe(409);
    expect((await request(app).delete(`${base()}/move-in`)).status).toBe(409);
    expect((await request(app).get(`${base()}/move-in/signed-url`)).body.downloadUrl).toContain(up.key);
  });

  it("hides another landlord's lease", async () => {
    const other = await prisma.user.create({ data: { clerkId: "clerk_other", email: "other@example.com" } });
    const otherEntity = await prisma.entity.create({ data: { userId: other.id, legalName: "Other LLC", entityType: "LLC" } });
    const otherProperty = await prisma.property.create({ data: { entityId: otherEntity.id, userId: other.id, address1: "1 Elm", city: "Denver", state: "CO", zip: "80202" } });
    const otherLease = await prisma.lease.create({ data: { propertyId: otherProperty.id, userId: other.id, startDate: new Date("2026-09-01"), monthlyRent: "1500.00" } });
    expect((await request(app).post(`/api/leases/${otherLease.id}/inspections`).send({ kind: "move-in" })).status).toBe(404);
    expect((await request(app).get(`/api/leases/${otherLease.id}/inspections`)).status).toBe(404);
  });
});
