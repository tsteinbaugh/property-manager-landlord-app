import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";
import YesNo from "./YesNo";

const TIMING_LABEL = { IMMEDIATE: "Right away", SUMMARY: "In the daily summary", OFF: "Off" };

// E-mail settings (docs/notifications.md, "Settings"; 2026-12-11). The
// landlord picks, for each kind, an e-mail right away, the daily summary or
// none, and turns phone alerts for "Right away" on or off (part 2); the
// tenant turns e-mail on or off for updates and for reminders.
// Everything still lists in the bell either way.
export default function NotificationSettings({ audience = "LANDLORD" }) {
  const api = useApi();
  const base = audience === "TENANT" ? "/api/portal/notifications/settings" : "/api/notifications/settings";
  const [settings, setSettings] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    api.get(base).then((d) => setSettings(d.settings)).catch((e) => setError(e.message));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base]);

  async function save(body) {
    setError(null);
    try {
      setSettings((await api.put(base, body)).settings);
    } catch (e) {
      setError(e.message);
    }
  }

  if (!settings) return error ? <p className="text-sm text-red-700">{error}</p> : null;
  return (
    <div className="space-y-3 text-sm">
      {error && <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-red-700">{error}</p>}
      <p className="text-stone-600">
        {audience === "TENANT"
          ? "Everything also shows under the bell at the top of the page. Notices from your landlord are sent whatever you choose here."
          : "Everything also shows under the bell at the top of the page. A daily summary is one e-mail a day, sent only when there's something in it."}
      </p>
      {settings.length === 0 && <p className="text-stone-500">Nothing to set yet.</p>}
      <ul className="divide-y divide-stone-100">
        {settings.map((s) => (
          <li key={s.kind} className="flex flex-col gap-1.5 py-2.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4">
            <span className="text-stone-800">{s.label}</span>
            {audience === "TENANT" || s.on !== undefined ? (
              <div className="flex items-center gap-2">
                {audience === "TENANT" && <span className="text-stone-500">E-mail me</span>}
                <YesNo value={s.on} onChange={(v) => v !== null && save({ kind: s.kind, on: v })} />
              </div>
            ) : (
              <label className="flex items-center gap-2">
                <span className="sr-only">E-mail for {s.label}</span>
                <select value={s.email} onChange={(e) => save({ kind: s.kind, email: e.target.value })} className="rounded-lg border border-stone-300 px-2 py-1.5 text-sm">
                  {Object.entries(TIMING_LABEL).map(([v, label]) => (
                    <option key={v} value={v}>
                      {label}
                      {v === s.default ? " (default)" : ""}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </li>
        ))}
      </ul>
      {import.meta.env.DEV && audience === "LANDLORD" && (
        <p className="text-xs text-stone-500">
          Development: every e-mail and phone alert is kept in the <Link to="/dev/outbox" className="font-medium text-emerald-800 hover:underline">outbox</Link> and never sent to the person it's for.
        </p>
      )}
    </div>
  );
}
