import { useEffect, useState } from "react";
import { NavLink, Outlet, useLocation, useNavigate } from "react-router-dom";
import { UserButton } from "@clerk/clerk-react";
import logo from "../assets/logo.svg";
import { useApi } from "../hooks/useApi";
import GlobalSearch from "./GlobalSearch";
import NotificationBell from "./NotificationBell";
import { useHashScroll } from "../hooks/useHashScroll";

const NAV_ITEMS = [
  { to: "/dashboard", label: "Dashboard" },
  { to: "/entities", label: "Owners" },
  { to: "/properties", label: "Properties" },
  { to: "/tenants", label: "Tenants" },
  { to: "/leases", label: "Leases" },
  { to: "/finances", label: "Finances" },
  { to: "/maintenance", label: "Maintenance" },
  { to: "/legal", label: "Legal" },
  { to: "/knowledge", label: "Knowledge base" },
  { to: "/account", label: "Your account" },
];

function navLinkClass({ isActive }) {
  return [
    "block rounded-lg px-3 py-2 text-sm font-medium transition-colors",
    isActive ? "bg-emerald-100 text-emerald-900" : "text-stone-600 hover:bg-stone-100 hover:text-stone-900",
  ].join(" ");
}

export default function AppLayout() {
  const api = useApi();
  // On a phone the menu folds into a button (2026-12-03); it closes on each page change.
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();
  useEffect(() => setMenuOpen(false), [location.pathname]);
  const navigate = useNavigate();
  useHashScroll();
  // A tenant account opens only the tenant portal; a landlord who also rents
  // through it gets "My rentals" in the menu (2026-12-08).
  const [hasPortal, setHasPortal] = useState(false);
  const navItems = hasPortal ? [...NAV_ITEMS, { to: "/portal", label: "My rentals" }] : NAV_ITEMS;

  // Keeps the default Self / Personal entity's name in sync with your Clerk
  // account name (edited via the account menu below) — runs once per app
  // load rather than on every request, since it's a one-way pull from Clerk.
  useEffect(() => {
    api
      .get("/api/me")
      .then((me) => {
        if (me.role === "tenant") return navigate("/portal", { replace: true });
        setHasPortal(Boolean(me.hasPortal));
        api.post("/api/me/sync-profile").catch(() => {});
      })
      .catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div className="min-h-screen bg-stone-50">
      <header className="flex items-center justify-between gap-2 border-b border-stone-200 bg-white px-3 py-3 md:px-6">
        <div className="flex shrink-0 items-center gap-2">
          <button
            type="button"
            onClick={() => setMenuOpen((o) => !o)}
            aria-expanded={menuOpen}
            className="rounded-lg border border-stone-300 px-2.5 py-1.5 text-sm font-medium text-stone-700 md:hidden"
          >
            {menuOpen ? "Close" : "Menu"}
          </button>
          <img src={logo} alt="Steinoak" className="h-8 w-8" />
          <span className="hidden text-lg font-semibold tracking-tight text-stone-900 sm:inline">Steinoak</span>
        </div>
        <GlobalSearch />
        <div className="flex shrink-0 items-center gap-2">
          <NotificationBell base="/api/notifications" />
          <UserButton afterSignOutUrl="/sign-in" />
        </div>
      </header>

      {menuOpen && (
        <nav className="space-y-1 border-b border-stone-200 bg-white px-3 py-2 md:hidden">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>
      )}

      <div className="mx-auto flex max-w-7xl gap-6 px-3 py-4 md:px-6 md:py-6">
        <nav className="hidden w-48 shrink-0 space-y-1 md:block">
          {navItems.map((item) => (
            <NavLink key={item.to} to={item.to} className={navLinkClass}>
              {item.label}
            </NavLink>
          ))}
        </nav>

        <main className="min-w-0 flex-1">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
