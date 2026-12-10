const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");

// Tenant portal, part 5 (docs/tenant-portal.md, 2026-12-09): the tenant's part
// of an inspection, one shared answer per household (Taylor), each answer with
// the tenant who gave it; the landlord stops entering the tenant's part once
// the tenant starts in the portal.
const clerkUsers = { clerk_landlord: "landlord@example.com", clerk_ana: "ana@example.com", clerk_ben: "ben@example.com", clerk_cy: "cy@example.com" };
let signedIn = "clerk_landlord";
const app = createApp({
  clerkMiddleware: () => (req, res, next) => next(),
  getAuth: () => ({ userId: signedIn }),
  clerkClient: {
    users: {
      getUser: async (id) => ({ id, primaryEmailAddressId: "e1", emailAddresses: [{ id: "e1", emailAddress: clerkUsers[id], verification: { status: "verified" } }], firstName: null, lastName: null }),
    },
  },
  r2: {
    getUploadUrl: async (key) => `https://upload.example/${key}`,
    getDownloadUrl: async (key) => `https://files.example/${key}`,
    deleteObject: async () => {},
  },
});
const as = (who) => {
  signedIn = who;
  return request(app);
};

async function resetDatabase() {
  await prisma.portalConsent.deleteMany();
  await prisma.portalAccess.deleteMany();
  await prisma.portalLink.deleteMany();
  await prisma.inspectionReview.deleteMany();
  await prisma.inspection.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.appliance.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("tenant portal, part 5: inspections", () => {
  let landlord;
  let property;
  let lease;
  let ana;
  let ben;
  let cy;
  const insp = (a, rest = "") => `/api/portal/rentals/${a.accessId}/leases/${lease.id}/inspections${rest}`;
  const mine = (rest = "") => `/api/leases/${lease.id}/inspections${rest}`;

  async function connect(who, firstName) {
    const { body } = await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link`);
    const res = await as(who).post(`/api/portal/join/${body.link.token}`).send({ firstName, lastName: "Lopez", consented: true });
    expect(res.status).toBe(201);
    return res.body;
  }

  async function setUp(state) {
    landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Town", state, zip: "80530" } });
    for (const [kind, location] of [["refrigerator", "Kitchen"], ["dishwasher", "Kitchen"]]) {
      await prisma.appliance.create({ data: { userId: landlord.id, entityId: entity.id, propertyId: property.id, kind, location } });
    }
    ana = await connect("clerk_ana", "Ana");
    ben = await connect("clerk_ben", "Ben");
    cy = await connect("clerk_cy", "Cy");
    lease = await prisma.lease.create({
      data: { userId: landlord.id, propertyId: property.id, startDate: new Date("2026-01-01"), endDate: new Date("2099-12-31"), monthlyRent: 1500, rentDueDay: 1, stage: "SIGNED", status: "ACTIVE", documentKey: "leases/x/signed.pdf" },
    });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ana.tenantId, role: "PRIMARY" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: ben.tenantId, role: "CO_TENANT" } });
    await prisma.leaseTenant.create({ data: { leaseId: lease.id, tenantId: cy.tenantId, role: "GUARANTOR" } });
  }

  beforeEach(resetDatabase);
  afterAll(resetDatabase);

  it("shows a move-in only once it's given for review, and takes one shared answer from the household", async () => {
    await setUp("CO");
    let created = (await as("clerk_landlord").post(mine()).send({ kind: "move-in" })).body;
    for (const i of created.items) await as("clerk_landlord").patch(mine(`/move-in/items/${i.id}`)).send({ condition: "GOOD", note: "Landlord note" });
    expect((await as("clerk_ana").get(insp(ana))).body).toEqual([]);
    expect((await as("clerk_ana").get(insp(ana, "/move-in"))).status).toBe(404);
    await as("clerk_landlord").post(mine("/move-in/review/give")).send({});

    const shown = (await as("clerk_ana").get(insp(ana, "/move-in"))).body;
    expect(shown.items).toHaveLength(2);
    expect(shown.response).toMatchObject({ phase: "response", responder: "TENANT" });
    const [fridge, dish] = shown.items;

    // Ana disputes one; Ben sees it with her name and marks the rest.
    let res = await as("clerk_ana").put(insp(ana, `/move-in/review/items/${fridge.id}`)).send({ verdict: "DISPUTED", note: "Dent on the door" });
    expect(res.status).toBe(200);
    res = await as("clerk_ben").get(insp(ben, "/move-in"));
    expect(res.body.items.find((i) => i.id === fridge.id).reviews[0]).toMatchObject({ party: "TENANT", verdict: "DISPUTED", byName: "Ana Lopez" });
    res = await as("clerk_ben").post(insp(ben, "/move-in/review/additions")).send({ room: "Bathroom", name: "Towel bar", condition: "DAMAGED", note: "Loose" });
    expect(res.body.items.find((i) => i.addedBy).byName).toBe("Ben Lopez");
    // The landlord no longer enters the tenant's part.
    expect((await as("clerk_landlord").put(mine(`/move-in/review/items/${dish.id}`)).send({ verdict: "ACCURATE" })).status).toBe(409);
    await as("clerk_ben").post(insp(ben, "/move-in/review/accept-rest"));
    res = await as("clerk_ben").post(insp(ben, "/move-in/review/submit")).send({ comments: "Thanks" });
    expect(res.body.response).toMatchObject({ phase: "reply", responseBy: "Ben Lopez", inPortal: true });

    // Now the landlord answers the addition; the tenant can't.
    const added = res.body.items.find((i) => i.addedBy);
    expect((await as("clerk_ana").put(insp(ana, `/move-in/review/items/${added.id}`)).send({ verdict: "ACCURATE" })).status).toBe(403);
    expect((await as("clerk_landlord").put(mine(`/move-in/review/items/${added.id}`)).send({ verdict: "ACCURATE" })).status).toBe(200);
    // Landlord's own controls are closed to the tenant.
    expect((await as("clerk_ana").post(insp(ana, "/move-in/review/give")).send({})).status).toBe(404);
    expect((await as("clerk_ana").patch(insp(ana, `/move-in/items/${fridge.id}`)).send({ condition: "POOR" })).status).toBe(404);
    expect((await as("clerk_ana").post(insp(ana, "/move-in/pdf"))).status).toBe(404);
  });

  it("keeps a guarantor, another tenant's access and another lease out", async () => {
    await setUp("CO");
    await as("clerk_landlord").post(mine()).send({ kind: "move-in" });
    expect((await as("clerk_cy").get(insp(cy))).status).toBe(404);
    expect((await as("clerk_ben").get(insp(ana))).status).toBe(404);
    const other = await prisma.lease.create({ data: { userId: landlord.id, propertyId: property.id, startDate: new Date("2025-01-01"), monthlyRent: 1000, rentDueDay: 1, stage: "SIGNED" } });
    expect((await as("clerk_ana").get(`/api/portal/rentals/${ana.accessId}/leases/${other.id}/inspections`)).status).toBe(404);
  });

  it("lets the tenant fill in and return their own move-in form where the law has them (Michigan)", async () => {
    await setUp("MI");
    await as("clerk_landlord").post(mine()).send({ kind: "tenant-form" });
    let form = (await as("clerk_ana").get(insp(ana, "/tenant-form"))).body;
    expect(form.items.every((i) => i.condition === null)).toBe(true);
    for (const i of form.items) {
      const res = await as("clerk_ana").patch(insp(ana, `/tenant-form/items/${i.id}`)).send({ condition: "FAIR", note: "Scratched" });
      expect(res.status).toBe(200);
    }
    const { key } = (await as("clerk_ana").post(insp(ana, "/tenant-form/media/upload-url")).send({ fileName: "f.jpg", contentType: "image/jpeg", itemId: form.items[0].id })).body;
    expect((await as("clerk_ana").post(insp(ana, "/tenant-form/media")).send({ key, fileName: "f.jpg", contentType: "image/jpeg", itemId: form.items[0].id })).status).toBe(201);
    // The landlord can't change the tenant's ratings now.
    expect((await as("clerk_landlord").patch(mine(`/tenant-form/items/${form.items[0].id}`)).send({ condition: "GOOD" })).status).toBe(409);
    form = (await as("clerk_ana").post(insp(ana, "/tenant-form/review/give")).send({ on: new Date().toISOString().slice(0, 10) })).body;
    expect(form.response).toMatchObject({ phase: "response", returnedBy: "Ana Lopez" });
    expect(form.items[0].byName).toBe("Ana Lopez");
    // Returned: the ratings are fixed, and the landlord answers them.
    expect((await as("clerk_ana").patch(insp(ana, `/tenant-form/items/${form.items[0].id}`)).send({ condition: "GOOD" })).status).toBe(409);
    expect((await as("clerk_ana").put(insp(ana, `/tenant-form/review/items/${form.items[0].id}`)).send({ verdict: "ACCURATE" })).status).toBe(403);
    expect((await as("clerk_landlord").put(mine(`/tenant-form/review/items/${form.items[0].id}`)).send({ verdict: "ACCURATE" })).status).toBe(200);
    // The landlord's own move-in here is their record only: never shown to the tenant.
    const own = (await as("clerk_landlord").post(mine()).send({ kind: "move-in" })).body;
    expect(own.kind).toBe("MOVE_IN");
    expect((await as("clerk_ana").get(insp(ana))).body.map((i) => i.kind)).toEqual(["TENANT_FORM"]);
  });
});
