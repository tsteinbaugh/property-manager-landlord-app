const request = require("supertest");
const createApp = require("../app");
const prisma = require("../lib/prisma");
const { dueOn } = require("../lib/moveInBasics");

// The Move-in basics form (Taylor, 2026-12-09): the tenant's own report of
// whether the six basics work, filled in by the tenant (one shared answer per
// household), Arkansas's move-in defect form there, with no agree/disagree round.
const clerkUsers = { clerk_landlord: "landlord@example.com", clerk_ana: "ana@example.com", clerk_ben: "ben@example.com", clerk_cy: "cy@example.com" };
let signedIn = "clerk_landlord";
const put = [];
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
    putObject: async (key) => put.push(key),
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
  await prisma.maintenanceStatusChange.deleteMany();
  await prisma.maintenanceRequest.deleteMany();
  await prisma.moveInBasicsForm.deleteMany();
  await prisma.leaseClause.deleteMany();
  await prisma.lease.deleteMany();
  await prisma.tenant.deleteMany();
  await prisma.property.deleteMany();
  await prisma.entity.deleteMany();
  await prisma.user.deleteMany();
}

describe("the Move-in basics form", () => {
  let property;
  let lease;
  let ana;
  let ben;
  let cy;
  const portal = (a, rest = "") => `/api/portal/rentals/${a.accessId}/leases/${lease.id}/basics${rest}`;
  const mine = (rest = "") => `/api/leases/${lease.id}/basics${rest}`;

  async function connect(who, firstName) {
    const { body } = await as("clerk_landlord").post(`/api/properties/${property.id}/portal-link`);
    const res = await as(who).post(`/api/portal/join/${body.link.token}`).send({ firstName, lastName: "Lopez", consented: true });
    expect(res.status).toBe(201);
    return res.body;
  }

  async function setUp(state) {
    const landlord = await prisma.user.create({ data: { clerkId: "clerk_landlord", email: "landlord@example.com", name: "Taylor" } });
    const entity = await prisma.entity.create({ data: { userId: landlord.id, legalName: "Steinbaugh Estates LLC", entityType: "LLC" } });
    property = await prisma.property.create({ data: { userId: landlord.id, entityId: entity.id, address1: "123 Main St", city: "Town", state, zip: "72201" } });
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

  it("is on by default, can be turned off, and the tenant fills it in once it's given", async () => {
    await setUp("CO");
    let view = (await as("clerk_landlord").get(mine())).body;
    expect(view).toMatchObject({ use: true, required: false, given: false, title: "Move-in basics", left: 6 });
    expect(view.items.map((i) => i.label)).toEqual([
      "Hot and cold running water",
      "Electricity",
      "Drinking water",
      "Sewer and plumbing",
      "No leaks: ceilings, walls and windows keep the weather out",
      "Heating and air conditioning",
    ]);
    expect((await as("clerk_landlord").put(mine("/use")).send({ use: false })).body.use).toBe(false);
    expect((await as("clerk_landlord").post(mine("/give")).send({ on: "2026-12-01" })).status).toBe(409);
    await as("clerk_landlord").put(mine("/use")).send({ use: true });

    // Nothing for the tenant until it's given.
    expect((await as("clerk_ana").get(portal(ana))).body).toBeNull();
    expect((await as("clerk_ana").put(portal(ana, "/answers/water")).send({ status: "WORKING" })).status).toBe(404);
    view = (await as("clerk_landlord").post(mine("/give")).send({ on: "2026-12-01" })).body;
    expect(view.due.slice(0, 10)).toBe("2026-12-08");

    // Ana and Ben share one answer; only heating and air conditioning can be not applicable.
    expect((await as("clerk_ana").put(portal(ana, "/answers/water")).send({ status: "NOT_APPLICABLE" })).status).toBe(400);
    await as("clerk_ana").put(portal(ana, "/answers/water")).send({ status: "NOT_WORKING", note: "No hot water" });
    for (const key of ["electricity", "drinking-water", "plumbing", "leaks"]) await as("clerk_ben").put(portal(ben, `/answers/${key}`)).send({ status: "WORKING" });
    expect((await as("clerk_ben").post(portal(ben, "/return")).send({})).status).toBe(400);
    view = (await as("clerk_ben").put(portal(ben, "/answers/heat-ac")).send({ status: "NOT_APPLICABLE" })).body;
    expect(view.items[0]).toMatchObject({ status: "NOT_WORKING", note: "No hot water", byName: "Ana Lopez" });
    expect(view.items[0].repairs).toBeUndefined();
    expect(view.landlordNote).toBeUndefined();

    // The landlord can't enter the tenant's answers once the tenant has started, and a guarantor sees nothing.
    expect((await as("clerk_landlord").put(mine("/answers/water")).send({ status: "WORKING" })).status).toBe(409);
    expect((await as("clerk_cy").get(portal(cy))).status).toBe(404);

    // Returned: the answers lock. A repair request from the Not working item, once.
    view = (await as("clerk_ben").post(portal(ben, "/return")).send({ on: new Date().toISOString().slice(0, 10), comments: "Otherwise fine" })).body;
    expect(view).toMatchObject({ returnedBy: "Ben Lopez", tenantComments: "Otherwise fine", late: true });
    expect((await as("clerk_ana").put(portal(ana, "/answers/water")).send({ status: "WORKING" })).status).toBe(409);
    expect((await as("clerk_landlord").put(mine("/use")).send({ use: false })).status).toBe(409);
    expect((await as("clerk_landlord").post(mine("/answers/electricity/repair"))).status).toBe(400);
    const repaired = await as("clerk_landlord").post(mine("/answers/water/repair"));
    expect(repaired.status).toBe(201);
    expect(repaired.body.items[0].repairs).toEqual([expect.objectContaining({ title: "Hot and cold running water: not working", status: "OPEN" })]);
    expect((await prisma.maintenanceRequest.findFirst({ where: { propertyId: property.id } })).description).toBe("From the tenant's move-in basics form: No hot water");
    expect((await as("clerk_landlord").post(mine("/answers/water/repair"))).status).toBe(409);
    // The landlord's own routes aren't open in the portal.
    expect((await as("clerk_ana").post(portal(ana, "/answers/water/repair"))).status).toBe(404);
    expect((await as("clerk_ana").put(portal(ana, "/use")).send({ use: false })).status).toBe(404);
  });

  it("is Arkansas's move-in defect form: due in two business days, and kept on by the lease's clause", async () => {
    await setUp("AR");
    await prisma.leaseClause.create({ data: { leaseId: lease.id, sourceTemplateId: "move-in-defect-form-ar", title: "Move-In Defect Form", bodyText: "x", group: "Disclosures", order: 1 } });
    let view = (await as("clerk_landlord").get(mine())).body;
    expect(view).toMatchObject({ use: true, required: true, arkansas: true, title: "Move-in defect form" });
    expect(view.items[4].statute).toBe("A functioning roof and building envelope");
    expect((await as("clerk_landlord").put(mine("/use")).send({ use: false })).status).toBe(409);
    // Given Friday, December 4, 2026: due Tuesday the 8th.
    view = (await as("clerk_landlord").post(mine("/give")).send({ on: "2026-12-04" })).body;
    expect(view.due.slice(0, 10)).toBe("2026-12-08");
    // Given Wednesday, December 23: Christmas is skipped, due Monday the 28th.
    expect(dueOn(new Date("2026-12-23"), "AR").toISOString().slice(0, 10)).toBe("2026-12-28");
    // The landlord enters a paper copy until the tenant starts in the portal, and prints it.
    for (const key of ["water", "electricity", "drinking-water", "plumbing", "leaks"]) await as("clerk_landlord").put(mine(`/answers/${key}`)).send({ status: "WORKING" });
    await as("clerk_landlord").put(mine("/answers/heat-ac")).send({ status: "WORKING" });
    view = (await as("clerk_landlord").post(mine("/return")).send({ on: "2026-12-07" })).body;
    expect(view).toMatchObject({ late: false, returnedBy: null, left: 0 });
    const pdf = await as("clerk_landlord").post(mine("/pdf")).send({});
    expect(pdf.status).toBe(200);
    expect(put).toContain(`leases/${lease.id}/basics/form.pdf`);
  });
});
