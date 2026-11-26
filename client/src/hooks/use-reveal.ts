import { useEffect, type RefObject } from "react";

/**
 * Fades `[data-reveal]` elements in as they scroll into view.
 * Content stays visible if JS or IntersectionObserver is unavailable, and
 * the CSS disables the motion for visitors who prefer reduced motion.
 */
export function useReveal(rootRef: RefObject<HTMLElement>, deps: unknown[] = []) {
  useEffect(() => {
    const root = rootRef.current;
    if (!root || typeof IntersectionObserver === "undefined") return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const targets = Array.from(root.querySelectorAll<HTMLElement>("[data-reveal]:not(.is-visible)"));
    root.classList.add("kx-reveal-ready");
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: "0px 0px -8% 0px", threshold: 0.08 });
    targets.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
