const prisma = require("../lib/prisma");

function createRequireAuth({ getAuth }) {
  return function requireAuth(req, res, next) {
    const { userId } = getAuth(req);
    if (!userId) {
      return res.status(401).json({ error: "Unauthorized" });
    }
    next();
  };
}

// Just-in-time provisioning: the first authenticated request from a given
// Clerk user creates the matching local User row, since Clerk owns signup
// and we don't have a reachable webhook endpoint in local dev.
function createResolveCurrentUser({ getAuth, clerkClient }) {
  return async function resolveCurrentUser(req, res, next) {
    const { userId: clerkId } = getAuth(req);

    let user = await prisma.user.findUnique({ where: { clerkId } });

    if (!user) {
      const clerkUser = await clerkClient.users.getUser(clerkId);
      const email = clerkUser.emailAddresses.find(
        (e) => e.id === clerkUser.primaryEmailAddressId,
      )?.emailAddress;

      const name = [clerkUser.firstName, clerkUser.lastName].filter(Boolean).join(" ") || null;

      // Every property needs an Entity, and "Self / Personal" is a valid one
      // for landlords without an LLC — so give every new user a default
      // entity up front instead of blocking property creation on setting
      // one up manually. Marked isDefault so entities.routes.js locks it
      // from direct edit/delete — the invariant "every user always has at
      // least one entity to fall back to" depends on this one being permanent.
      // Someone whose first visit is the tenant portal (a property's link)
      // gets a tenant account: no entity, and only the portal (2026-12-08).
      const portalFirst = (req.originalUrl || "").startsWith("/api/portal");
      user = await prisma.user.create({
        data: portalFirst
          ? { clerkId, email, name, role: "tenant" }
          : {
              clerkId,
              email,
              name,
              entities: {
                create: { legalName: name || "Self / Personal", entityType: "PERSONAL", isDefault: true },
              },
            },
      });
    }

    req.currentUser = user;
    next();
  };
}

// A tenant account opens only the tenant portal (docs/tenant-portal.md): every
// other /api route refuses it, except GET /api/me, which tells the app where
// to send it. Mounted on /api after resolveCurrentUser.
function requireLandlordOutsidePortal(req, res, next) {
  if (req.currentUser?.role !== "tenant") return next();
  if (req.path.startsWith("/portal") || (req.method === "GET" && req.path === "/me")) return next();
  return res.status(403).json({ error: "This account opens the tenant portal only.", portalOnly: true });
}

module.exports = { createRequireAuth, createResolveCurrentUser, requireLandlordOutsidePortal };
