import { useEffect } from "react";
import { useLocation } from "react-router-dom";

export function ScrollToTop() {
  const location = useLocation();

  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
      ).matches;

      if (location.hash) {
        const id = location.hash.slice(1);

        const target = document.getElementById(id);

        if (target) {
          target.scrollIntoView({
            behavior: reducedMotion ? "instant" : "smooth",
            block: "start",
          });

          return;
        }
      }

      window.scrollTo({
        top: 0,
        left: 0,
        behavior: "instant",
      });
    });

    return () => {
      cancelAnimationFrame(frame);
    };
  }, [location.pathname, location.hash, location.key]);

  return null;
}
