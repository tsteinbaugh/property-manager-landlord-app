import { useEffect, useRef, useState } from "react";
import { Link } from "react-router-dom";
import { useApi } from "../hooks/useApi";

const link = "font-medium text-emerald-800 hover:underline";

// "Needs attention" (docs/notifications.md; Taylor 2026-12-11): one banner,
// the same name and structure for the landlord and the tenant.
//   To do: what's waiting on this person; it stays until it's handled.
//   New: news that needs nothing; shown once (marked seen as it shows), then
//   it's only in the bell.
// Items: { key, text, link, doneable } for To do; notifications { id, title, body, link } for New.
// A reminder no record settles (`doneable`, part 3) offers "Mark done".
export default function NeedsAttention({ todo = [], news = [], seenPath, onDone }) {
  const api = useApi();
  const told = useRef(new Set());
  useEffect(() => {
    const ids = news.map((n) => n.id).filter((id) => !told.current.has(id));
    if (!ids.length || !seenPath) return;
    ids.forEach((id) => told.current.add(id));
    api.post(seenPath, { ids }).catch(() => {});
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [news, seenPath]);

  if (!todo.length && !news.length) return null;
  return (
    <section className="space-y-3 rounded-xl border border-amber-300 bg-amber-50 p-5 text-sm shadow-sm">
      <h2 className="text-base font-semibold text-stone-900">Needs attention</h2>
      {todo.length > 0 && (
        <div className="space-y-1.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-500">To do</h3>
          <ul className="space-y-1.5">
            {todo.map((it) => (
              <li key={it.key} className="text-stone-800">
                {it.text}{" "}
                {it.link && (
                  <Link to={it.link} className={link}>
                    {it.linkLabel || "Open"}
                  </Link>
                )}
                {/* A notice the reminder calls for, opened filled in (formal notices). */}
                {it.send && (
                  <>
                    {" · "}
                    <Link to={it.send.link} className={link}>
                      {it.send.label}
                    </Link>
                  </>
                )}
                {/* What's owed, itemized (a tenant's rent reminder). */}
                {it.details?.length > 0 && (
                  <ul className="mt-1 space-y-0.5 pl-4 text-xs text-stone-700">
                    {it.details.map((d) => (
                      <li key={d} className={d.startsWith("Total due") ? "font-semibold" : ""}>
                        {d}
                      </li>
                    ))}
                  </ul>
                )}
                {it.doneable && onDone && (
                  <>
                    {" · "}
                    <button type="button" onClick={() => onDone(it)} className={link}>
                      Mark done
                    </button>
                  </>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
      {news.length > 0 && (
        <div className="space-y-1.5">
          <h3 className="text-xs font-semibold uppercase tracking-wide text-stone-500">New</h3>
          <ul className="space-y-1.5">
            {news.map((n) => (
              <li key={n.id} className="text-stone-800">
                {n.title}{" "}
                {n.link && (
                  <Link to={n.link} className={link}>
                    Open
                  </Link>
                )}
              </li>
            ))}
          </ul>
        </div>
      )}
    </section>
  );
}

// The landlord's banner for a page: the Dashboard with no scope, or
// { propertyId } / { leaseId } / { tenantId }. Fetched again when the window
// regains focus, so a handled item leaves without a reload.
export function LandlordNeedsAttention({ scope = {} }) {
  const api = useApi();
  const [data, setData] = useState(null);
  const query = new URLSearchParams(Object.entries(scope).filter(([, v]) => v)).toString();
  useEffect(() => {
    let live = true;
    const load = () =>
      api
        .get(`/api/notifications/needs-attention${query ? `?${query}` : ""}`)
        .then((d) => live && setData((old) => ({ todo: d.todo, news: old?.news?.length ? old.news : d.news })))
        .catch(() => {});
    load();
    window.addEventListener("focus", load);
    return () => {
      live = false;
      window.removeEventListener("focus", load);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);
  if (!data) return null;
  const done = async (it) => {
    try {
      await api.post("/api/notifications/reminders/done", { key: it.key });
      setData((d) => ({ ...d, todo: d.todo.filter((x) => x.key !== it.key) }));
    } catch {
      // Left as it was; it shows again on the next load if it still applies.
    }
  };
  return <NeedsAttention todo={data.todo} news={data.news} seenPath="/api/notifications/seen" onDone={done} />;
}
