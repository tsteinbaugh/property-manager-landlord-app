import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { useApi } from "../hooks/useApi";
import { CardFrame, PageHeader, StatusChip } from "../components/PageSections";
import { rentSeverity, maintenanceSeverity, severityStyle, buildFlags } from "../lib/domainStatus";

export default function DashboardPage() {
  const { user } = useUser();
  const api = useApi();
  const [entities, setEntities] = useState([]);
  const [properties, setProperties] = useState([]);
  const [rentStatuses, setRentStatuses] = useState([]);
  const [maintenanceStatuses, setMaintenanceStatuses] = useState([]);
  const [settlementsOpen, setSettlementsOpen] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/api/entities"),
      api.get("/api/properties"),
      api.get("/api/rent-status"),
      api.get("/api/maintenance-status"),
      api.get("/api/rent-status/settlements-open"),
    ])
      .then(([entityData, propertyData, rentStatusData, maintenanceStatusData, settlementData]) => {
        setSettlementsOpen(settlementData);
        setEntities(entityData);
        setProperties(propertyData);
        setRentStatuses(rentStatusData);
        setMaintenanceStatuses(maintenanceStatusData);
      })
      .finally(() => setLoading(false));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // One card per property, worst-domain-wins color + a terse line per real
  // issue — the per-property Finances/Maintenance snapshot cards on the
  // property page show the same underlying data with more detail; this is
  // the same idea compressed to fit next to every other property at once.
  const propertyCards = properties
    .map((property) => {
      const rent = rentStatuses.find((r) => r.propertyId === property.id) || { status: "NONE" };
      const maintenance = maintenanceStatuses.find((m) => m.propertyId === property.id) || {
        status: "OK",
        openRequestsCount: 0,
        overdueSchedulesCount: 0,
      };
      const severity = Math.max(rentSeverity(rent.status), maintenanceSeverity(maintenance.status));
      const flags = buildFlags({ rent, maintenance, settlementOpen: settlementsOpen.some((x) => x.propertyId === property.id) });
      return { property, severity, flags };
    })
    .sort((a, b) => b.severity - a.severity);

  const attention = propertyCards.filter((c) => c.flags.length > 0).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome${user?.firstName ? `, ${user.firstName}` : ""}`}
        subtitle={loading ? "Your portfolio at a glance." : `${properties.length} propert${properties.length === 1 ? "y" : "ies"} · ${entities.length} owner${entities.length === 1 ? "" : "s"}`}
        actions={!loading && properties.length > 0 && <StatusChip left={attention} leftText={`${attention} need${attention === 1 ? "s" : ""} attention`} doneText="All clear" />}
      />

      {loading ? (
        <p className="text-sm text-stone-500">Loading...</p>
      ) : (
        propertyCards.length > 0 && (
          <CardFrame
            id="your-properties"
            title="Your properties"
            note="Worst first. Each shows rent and maintenance that need you."
            action={
              <Link to="/properties" className="text-sm text-emerald-700 hover:underline">
                All properties →
              </Link>
            }
          >
            <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
              {propertyCards.map(({ property, severity, flags }) => {
                const style = severityStyle(severity);
                return (
                  <Link key={property.id} to={`/properties/${property.id}`} className={`block space-y-1 rounded-lg border p-3 hover:opacity-90 ${style.card}`}>
                    <p className="font-medium text-stone-900">{property.name || property.address1}</p>
                    {flags.length === 0 ? (
                      <p className="text-xs text-stone-500">All clear</p>
                    ) : (
                      <ul className="space-y-0.5">
                        {flags.map((flag) => (
                          <li key={flag.text} className={`text-xs font-medium ${severityStyle(flag.severity).flag}`}>
                            {flag.text}
                          </li>
                        ))}
                      </ul>
                    )}
                  </Link>
                );
              })}
            </div>
          </CardFrame>
        )
      )}

      {!loading && entities.length === 0 && (
        <CardFrame id="get-started" title="Get started">
          <p className="text-stone-600">
            Start by adding an{" "}
            <Link to="/entities" className="text-emerald-700 hover:underline">
              owner
            </Link>{" "}
            (you personally, or the LLC or other business that owns your properties).
          </p>
        </CardFrame>
      )}
    </div>
  );
}
