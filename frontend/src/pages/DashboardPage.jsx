import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useUser } from "@clerk/clerk-react";
import { useApi } from "../hooks/useApi";
import { CardFrame, PageHeader, StatusChip } from "../components/PageSections";
import { rentSeverity, maintenanceSeverity, severityStyle, buildFlags } from "../lib/domainStatus";
import { formatDay } from "../lib/dates";
import { LandlordNeedsAttention } from "../components/NeedsAttention";

const STATEMENT_TONE = { late: "text-red-700", soon: "text-amber-700", due: "text-stone-700", waiting: "text-stone-600" };

export default function DashboardPage() {
  const { user } = useUser();
  const api = useApi();
  const [entities, setEntities] = useState([]);
  const [properties, setProperties] = useState([]);
  const [rentStatuses, setRentStatuses] = useState([]);
  const [maintenanceStatuses, setMaintenanceStatuses] = useState([]);
  const [settlementsOpen, setSettlementsOpen] = useState([]);
  const [ending, setEnding] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      api.get("/api/entities"),
      api.get("/api/properties"),
      api.get("/api/rent-status"),
      api.get("/api/maintenance-status"),
      api.get("/api/rent-status/settlements-open"),
      api.get("/api/leases/ending"),
    ])
      .then(([entityData, propertyData, rentStatusData, maintenanceStatusData, settlementData, endingData]) => {
        setSettlementsOpen(settlementData);
        setEnding(endingData);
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
      const flags = buildFlags({ rent, maintenance, settlementOpen: settlementsOpen.some((x) => x.propertyId === property.id), depositReturns: settlementsOpen.filter((x) => x.propertyId === property.id).map((x) => x.depositReturn) });
      // A deposit statement's flag colors the card too (2026-12-04).
      const severity = Math.max(rentSeverity(rent.status), maintenanceSeverity(maintenance.status), ...flags.filter((f) => f.text.startsWith("Deposit statement")).map((f) => f.severity));
      return { property, severity, flags };
    })
    .sort((a, b) => b.severity - a.severity);

  const attention = propertyCards.filter((c) => c.flags.length > 0).length;
  // Deposit statements not sent yet (Taylor, 2026-12-04), soonest first.
  const dueStatements = settlementsOpen
    .filter((x) => x.depositReturn && x.depositReturn.tone !== "ok")
    .sort((a, b) => (a.depositReturn.dueOn || "9999").localeCompare(b.depositReturn.dueOn || "9999"));

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome${user?.firstName ? `, ${user.firstName}` : ""}`}
        subtitle={loading ? "Your portfolio at a glance." : `${properties.length} propert${properties.length === 1 ? "y" : "ies"} · ${entities.length} owner${entities.length === 1 ? "" : "s"}`}
        actions={!loading && properties.length > 0 && <StatusChip left={attention} leftText={`${attention} need${attention === 1 ? "s" : ""} attention`} doneText="All clear" />}
      />

      {/* Everything waiting on you, across every property (docs/notifications.md, 2026-12-11). */}
      <LandlordNeedsAttention />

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

      {!loading && dueStatements.length > 0 && (
        <CardFrame id="deposit-statements" title="Deposit statements" note="Coming due and overdue, soonest first. Sent ones drop off.">
          <ul className="divide-y divide-stone-100">
            {dueStatements.map((x) => (
              <li key={x.leaseId} className="flex flex-wrap items-baseline justify-between gap-2 py-2">
                <Link to={`/leases/${x.leaseId}#settlement`} className="font-medium text-emerald-700 hover:underline">
                  {x.property}
                  {x.tenants.length ? `: ${x.tenants.join(", ")}` : ""}
                </Link>
                <span className={`text-sm font-medium ${STATEMENT_TONE[x.depositReturn.tone]}`}>{x.depositReturn.text}</span>
              </li>
            ))}
          </ul>
        </CardFrame>
      )}

      {!loading && ending.length > 0 && (
        <CardFrame id="leases-ending" title="Leases ending" note="Renew, go month to month, or plan the move-out. Shown from 90 days before the end (earlier where a notice is due sooner) until a renewal is signed.">
          <ul className="divide-y divide-stone-100">
            {ending.map((x) => (
              <li key={x.leaseId} className="flex flex-wrap items-baseline justify-between gap-2 py-2">
                <Link to={`/leases/${x.leaseId}#lease-end`} className="font-medium text-emerald-700 hover:underline">
                  {x.property}
                  {x.tenants.length ? `: ${x.tenants.join(", ")}` : ""}
                </Link>
                <span className={`text-sm ${x.ended ? "font-medium text-red-700" : "text-stone-700"}`}>
                  {x.ended ? `Ended ${formatDay(x.endsOn)}` : `Ends ${formatDay(x.endsOn)}`}
                  {x.renewalId ? " · renewal started" : x.nextDeadline ? ` · ${x.nextDeadline.label.toLowerCase()} by ${formatDay(x.nextDeadline.by)}` : ""}
                </span>
                {x.passedDeadlines?.length > 0 && (
                  <p className="w-full text-sm text-red-700">
                    {x.passedDeadlines.map((d) => `${d.label} was due by ${formatDay(d.by)}`).join("; ")}, and no renewal is started.
                  </p>
                )}
              </li>
            ))}
          </ul>
        </CardFrame>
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
