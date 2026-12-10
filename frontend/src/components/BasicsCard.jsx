import { useState } from "react";
import { useApi } from "../hooks/useApi";
import { CardFrame } from "./PageSections";
import BasicsForm from "./BasicsForm";

// The lease page's Move-in basics card (Taylor, 2026-12-09): "Move-in defect
// form" in Arkansas. One "left" until it's given, while it's in use.
export default function BasicsCard({ lease, view, onChange }) {
  const api = useApi();
  const [error, setError] = useState(null);
  const base = `/api/leases/${lease.id}/basics`;
  async function call(method, path, body) {
    setError(null);
    try {
      const url = `${base}/${path}`;
      const next = method === "PATCH" ? await api.patch(url, body) : method === "PUT" ? await api.put(url, body) : method === "DELETE" ? await api.del(url) : await api.post(url, body);
      onChange(next);
      return next;
    } catch (err) {
      setError(err.message);
      return null;
    }
  }
  async function print() {
    setError(null);
    try {
      const { downloadUrl } = await api.post(`${base}/pdf`, { timeZone: Intl.DateTimeFormat().resolvedOptions().timeZone });
      window.open(downloadUrl, "_blank", "noopener,noreferrer");
    } catch (err) {
      setError(err.message);
    }
  }
  return (
    <CardFrame id="move-in-basics" title={view.title} left={view.use && !view.given ? 1 : 0} alwaysEditable>
      <BasicsForm view={view} viewer="LANDLORD" call={call} propertyId={lease.propertyId} onPrint={print} />
      {error && <p className="text-red-700">{error}</p>}
    </CardFrame>
  );
}
