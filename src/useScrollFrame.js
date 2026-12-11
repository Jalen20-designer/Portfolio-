import { useEffect } from "react";

export const prefersReducedMotion = () =>
  typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Calls `callback` at most once per animation frame while the page scrolls or resizes.
// Components write styles straight to the DOM in the callback, so scrolling never re-renders React.
export default function useScrollFrame(callback, deps = []) {
  useEffect(() => {
    let frame = 0;
    const run = () => { frame = 0; callback(); };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(run); };
    run();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, deps);
}
