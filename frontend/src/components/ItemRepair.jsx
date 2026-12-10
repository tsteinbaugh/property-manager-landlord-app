import { Link } from "react-router-dom";

// "Make a repair request" (Taylor, 2026-12-09) on an inspection item that
// needs fixing: one the other party disputed, or, on a move-in or the
// tenant's form, one rated Damaged or Missing. The move-out has "Add charge"
// (which opens one) and the renewal walk-through charges on one, so neither
// shows it. Opening it doesn't settle a dispute.
export default function ItemRepair({ item, kind, propertyId, run }) {
  if (!item.repairs) return null;
  const disputed = (item.reviews || []).some((r) => r.verdict === "DISPUTED");
  const damaged = ["MOVE_IN", "TENANT_FORM"].includes(kind) && ["DAMAGED", "MISSING"].includes(item.condition);
  if (!item.repairs.length && !disputed && !damaged) return null;
  return (
    <div className="flex flex-wrap items-center gap-2 text-sm">
      {item.repairs.map((m) => (
        <span key={m.id} className="text-stone-700">
          Repair request: {m.title} ({m.status.toLowerCase().replace("_", " ")}).{" "}
          <Link to={`/maintenance?propertyId=${propertyId}`} className="text-emerald-800 underline">
            In Maintenance
          </Link>
        </span>
      ))}
      {!item.repairs.length && (
        <button type="button" onClick={() => run("POST", `items/${item.id}/repair`)} className="rounded-lg border border-stone-300 px-3 py-1.5 text-sm font-medium text-stone-700 hover:bg-stone-50">
          Make a repair request
        </button>
      )}
    </div>
  );
}
