import { Routes, Route, Navigate } from "react-router-dom";
import RequireAuth from "./components/RequireAuth";
import AppLayout from "./components/AppLayout";
import SignInPage from "./pages/SignInPage";
import SignUpPage from "./pages/SignUpPage";
import DashboardPage from "./pages/DashboardPage";
import AccountPage from "./pages/AccountPage";
import EntitiesPage from "./pages/EntitiesPage";
import EntityDetailPage from "./pages/EntityDetailPage";
import PropertiesPage from "./pages/PropertiesPage";
import PropertyDetailPage from "./pages/PropertyDetailPage";
import PropertySpecsPage from "./pages/PropertySpecsPage";
import TenantDetailPage from "./pages/TenantDetailPage";
import LeaseDetailPage from "./pages/LeaseDetailPage";
import DevOutboxPage from "./pages/DevOutboxPage";
import VendorDetailPage from "./pages/VendorDetailPage";
import TenantsPage from "./pages/TenantsPage";
import LeasesPage from "./pages/LeasesPage";
import FinancesPage from "./pages/FinancesPage";
import PropertyLedgerPage from "./pages/PropertyLedgerPage";
import MaintenancePage from "./pages/MaintenancePage";
import ClauseLibraryPage from "./pages/ClauseLibraryPage";
import EducationGuidePage from "./pages/EducationGuidePage";
import LegalPage from "./pages/LegalPage";
import LegalIssuePage from "./pages/LegalIssuePage";
import JoinPage from "./portal/JoinPage";
import PortalHomePage from "./portal/PortalHomePage";
import RentalPage from "./portal/RentalPage";
import MyDetailsPage from "./portal/MyDetailsPage";
import RepairsPage from "./portal/RepairsPage";
import InspectionsPage from "./portal/InspectionsPage";
import NoticePrintPage from "./portal/NoticePrintPage";

export default function App() {
  return (
    <Routes>
      <Route path="/sign-in/*" element={<SignInPage />} />
      <Route path="/sign-up/*" element={<SignUpPage />} />
      {/* Tenant portal (2026-12-08): a property's link opens before signing in. */}
      <Route path="/join/:token" element={<JoinPage />} />
      <Route
        path="/portal"
        element={
          <RequireAuth>
            <PortalHomePage />
          </RequireAuth>
        }
      />
      <Route
        path="/portal/rentals/:accessId"
        element={
          <RequireAuth>
            <RentalPage />
          </RequireAuth>
        }
      />
      <Route
        path="/portal/rentals/:accessId/inspections"
        element={
          <RequireAuth>
            <InspectionsPage />
          </RequireAuth>
        }
      />
      <Route
        path="/portal/rentals/:accessId/repairs"
        element={
          <RequireAuth>
            <RepairsPage />
          </RequireAuth>
        }
      />
      <Route
        path="/portal/rentals/:accessId/notices/:noticeId/print"
        element={
          <RequireAuth>
            <NoticePrintPage />
          </RequireAuth>
        }
      />
      <Route
        path="/portal/rentals/:accessId/details"
        element={
          <RequireAuth>
            <MyDetailsPage />
          </RequireAuth>
        }
      />

      <Route
        path="/"
        element={
          <RequireAuth>
            <AppLayout />
          </RequireAuth>
        }
      >
        <Route index element={<Navigate to="/dashboard" replace />} />
        <Route path="dashboard" element={<DashboardPage />} />
        <Route path="account" element={<AccountPage />} />
        <Route path="entities" element={<EntitiesPage />} />
        <Route path="entities/:id" element={<EntityDetailPage />} />
        <Route path="properties" element={<PropertiesPage />} />
        <Route path="properties/:id" element={<PropertyDetailPage />} />
        <Route path="properties/:id/specs" element={<PropertySpecsPage />} />
        <Route path="tenants" element={<TenantsPage />} />
        <Route path="tenants/:id" element={<TenantDetailPage />} />
        <Route path="leases" element={<LeasesPage />} />
        <Route path="leases/:id" element={<LeaseDetailPage />} />
        <Route path="clauses" element={<ClauseLibraryPage />} />
        <Route path="knowledge" element={<EducationGuidePage />} />
        <Route path="finances" element={<FinancesPage />} />
        <Route path="finances/:id" element={<PropertyLedgerPage />} />
        <Route path="maintenance" element={<MaintenancePage />} />
        <Route path="legal" element={<LegalPage />} />
        <Route path="legal/:id" element={<LegalIssuePage />} />
        <Route path="vendors/:id" element={<VendorDetailPage />} />
        {/* The notifications outbox, development only (2026-12-11). */}
        {import.meta.env.DEV && <Route path="dev/outbox" element={<DevOutboxPage />} />}
      </Route>

      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  );
}
