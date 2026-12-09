// Tenant portal (docs/tenant-portal.md, 2026-12-08): the shared pieces of the
// landlord's link card and the tenant's side.
const crypto = require("crypto");
const prisma = require("./prisma");

// A link token: long and random, so a link can't be guessed from another.
function newToken() {
  return crypto.randomBytes(18).toString("base64url");
}

// The property's current link: the newest one not replaced (on or off), or null.
function currentLink(propertyId) {
  return prisma.portalLink.findFirst({ where: { propertyId, replacedAt: null }, orderBy: { createdAt: "desc" } });
}

// A link that still opens: on, not replaced, its property not archived.
async function openLink(token) {
  if (typeof token !== "string" || token.length < 10) return null;
  const link = await prisma.portalLink.findUnique({ where: { token }, include: { property: true } });
  if (!link || !link.active || link.replacedAt || link.property.archived) return null;
  return link;
}

// What anyone holding the link may see: where the home is, nothing about who owns it.
function publicProperty(p) {
  return { address1: p.address1, address2: p.address2 || null, city: p.city, state: p.state, zip: p.zip };
}

// The person's verified primary e-mail from the sign-in service, or null.
async function verifiedEmail(clerkClient, clerkId) {
  const u = await clerkClient.users.getUser(clerkId);
  const e = (u.emailAddresses || []).find((x) => x.id === u.primaryEmailAddressId);
  if (!e?.emailAddress) return { email: null, verified: false };
  return { email: e.emailAddress, verified: e.verification?.status === "verified" };
}

function latestConsent(consents) {
  const c = [...(consents || [])].sort((a, b) => new Date(b.at) - new Date(a.at))[0];
  return c ? { consented: c.consented, at: c.at } : null;
}

module.exports = { newToken, currentLink, openLink, publicProperty, verifiedEmail, latestConsent };
