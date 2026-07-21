import { useEffect } from "react";
import { useLocation } from "react-router-dom";

/**
 * Manages scroll position on client-side route changes.
 *
 * - If the new URL has a hash (e.g. "/#projects"), scrolls smoothly to
 *   the element with that id.
 * - Otherwise, scrolls back to the top of the page.
 *
 * Renders nothing — it only runs a side effect on every route change.
 */
const ScrollManager = () => {
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const targetId = location.hash.slice(1);
      const target = document.getElementById(targetId);

      if (target) {
        target.scrollIntoView({ behavior: "smooth" });
        return;
      }
    }

    window.scrollTo({ top: 0, left: 0 });
  }, [location.pathname, location.hash]);

  return null;
};

export default ScrollManager;
