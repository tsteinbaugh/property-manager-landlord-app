import { useEffect, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { useApi } from "../hooks/useApi";

const when = (d) => new Date(d).toLocaleString("en-US", { month: "short", day: "numeric", hour: "numeric", minute: "2-digit" });

// The bell beside the avatar (docs/notifications.md, 2026-12-11), in the
// landlord app (base "/api/notifications") and the tenant portal
// ("/api/portal/notifications"): the unread count, and a list, newest first,
// each opening its page. Checked again every minute and when the window
// regains focus.
export default function NotificationBell({ base = "/api/notifications" }) {
  const api = useApi();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const [bell, setBell] = useState({ unread: 0, items: [] });
  const box = useRef(null);

  useEffect(() => {
    let live = true;
    const load = () => api.get(base).then((b) => live && setBell(b)).catch(() => {});
    load();
    const timer = setInterval(load, 60000);
    window.addEventListener("focus", load);
    return () => {
      live = false;
      clearInterval(timer);
      window.removeEventListener("focus", load);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [base]);

  useEffect(() => {
    if (!open) return;
    const close = (e) => box.current && !box.current.contains(e.target) && setOpen(false);
    const esc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("mousedown", close);
    document.addEventListener("keydown", esc);
    return () => {
      document.removeEventListener("mousedown", close);
      document.removeEventListener("keydown", esc);
    };
  }, [open]);

  async function openOne(n) {
    setOpen(false);
    if (!n.read) api.post(`${base}/read`, { ids: [n.id] }).then(setBell).catch(() => {});
    if (n.link) navigate(n.link);
  }

  async function readAll() {
    setBell(await api.post(`${base}/read`, { all: true }));
  }

  return (
    <div ref={box} className="relative">
      <button
        type="button"
        onClick={() => setOpen((o) => !o)}
        aria-label={bell.unread ? `Notifications, ${bell.unread} unread` : "Notifications"}
        aria-expanded={open}
        className="relative rounded-full p-1.5 text-stone-600 hover:bg-stone-100 hover:text-stone-900"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" className="h-6 w-6" aria-hidden="true">
          <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.94 1.94 0 0 0 3.4 0" />
        </svg>
        {bell.unread > 0 && (
          <span className="absolute -right-0.5 -top-0.5 min-w-[1.15rem] rounded-full bg-red-600 px-1 text-center text-[11px] font-semibold leading-[1.15rem] text-white">
            {bell.unread > 99 ? "99+" : bell.unread}
          </span>
        )}
      </button>
      {open && (
        <div className="fixed inset-x-3 top-16 z-30 rounded-xl sm:absolute sm:inset-x-auto sm:right-0 sm:top-auto sm:mt-2 sm:w-[22rem] border border-stone-200 bg-white text-sm shadow-lg">
          <div className="flex items-center justify-between border-b border-stone-100 px-4 py-2.5">
            <span className="font-semibold text-stone-900">Notifications</span>
            {bell.unread > 0 && (
              <button type="button" onClick={readAll} className="text-xs font-medium text-emerald-800 hover:underline">
                Mark all read
              </button>
            )}
          </div>
          {bell.items.length === 0 ? (
            <p className="px-4 py-4 text-stone-500">Nothing yet.</p>
          ) : (
            <ul className="max-h-[60vh] divide-y divide-stone-100 overflow-y-auto">
              {bell.items.map((n) => (
                <li key={n.id}>
                  <button type="button" onClick={() => openOne(n)} className={`block w-full px-4 py-2.5 text-left hover:bg-stone-50 ${n.read ? "" : "bg-emerald-50/60"}`}>
                    <span className="flex items-start gap-2">
                      {!n.read && <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-emerald-600" aria-label="Unread" />}
                      <span className="min-w-0">
                        <span className={`block ${n.read ? "text-stone-700" : "font-medium text-stone-900"}`}>{n.title}</span>
                        {n.body && <span className="mt-0.5 block truncate text-xs text-stone-500">{n.body}</span>}
                        <span className="mt-0.5 block text-xs text-stone-400">{when(n.createdAt)}</span>
                      </span>
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </div>
      )}
    </div>
  );
}
