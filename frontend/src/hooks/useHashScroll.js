import { useEffect } from "react";
import { useLocation } from "react-router-dom";

// Scrolls to the #section a link opened (a notification or a Needs attention
// item, 2026-12-11), once the page has loaded it: pages load their cards
// after the first render, so it looks for the element for a few seconds.
export function useHashScroll() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) return;
    const id = decodeURIComponent(hash.slice(1));
    let tries = 0;
    const timer = setInterval(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
        clearInterval(timer);
      } else if (++tries > 40) clearInterval(timer);
    }, 150);
    return () => clearInterval(timer);
  }, [pathname, hash]);
}
