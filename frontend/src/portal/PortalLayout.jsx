import { Link, Outlet } from "react-router-dom";
import { UserButton } from "@clerk/clerk-react";
import logo from "../assets/logo.svg";
import NotificationBell from "../components/NotificationBell";
import { useHashScroll } from "../hooks/useHashScroll";

// The tenant portal's own frame (docs/tenant-portal.md, 2026-12-08): no
// landlord menu, phone first. `isLandlord` adds the way back to the landlord app.
export default function PortalLayout({ isLandlord, children }) {
  useHashScroll();
  return (
    <div className="min-h-screen bg-stone-50 print:bg-white">
      <header className="flex items-center justify-between gap-2 border-b border-stone-200 bg-white px-3 py-3 md:px-6 print:hidden">
        <Link to="/portal" className="flex items-center gap-2">
          <img src={logo} alt="Steinoak" className="h-8 w-8" />
          <span className="text-lg font-semibold tracking-tight text-stone-900">My rentals</span>
        </Link>
        <div className="flex items-center gap-3">
          {isLandlord && (
            <Link to="/dashboard" className="text-sm font-medium text-emerald-800 hover:underline">
              Landlord app
            </Link>
          )}
          <NotificationBell base="/api/portal/notifications" />
          <UserButton afterSignOutUrl="/sign-in" />
        </div>
      </header>
      <main className="mx-auto max-w-3xl space-y-4 px-3 py-4 md:px-6 md:py-6">{children || <Outlet />}</main>
    </div>
  );
}
