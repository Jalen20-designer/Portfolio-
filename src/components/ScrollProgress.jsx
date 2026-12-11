import { useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import useScrollFrame from "../useScrollFrame.js";

const RING = 2 * Math.PI * 20; // circumference of the r=20 progress ring

// Thin progress bar at the top + a back-to-top button with a circular progress ring.
export default function ScrollProgress() {
  const barRef = useRef(null);
  const ringRef = useRef(null);
  const [showTop, setShowTop] = useState(false);

  useScrollFrame(() => {
    const max = document.documentElement.scrollHeight - window.innerHeight;
    const p = max > 0 ? Math.min(window.scrollY / max, 1) : 0;
    if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
    if (ringRef.current) ringRef.current.style.strokeDashoffset = `${RING * (1 - p)}`;
    setShowTop(window.scrollY > window.innerHeight * 0.75);
  });

  return (
    <>
      <div className="pointer-events-none fixed inset-x-0 top-0 z-[60] h-[2.5px]" aria-hidden="true">
        <div ref={barRef} className="progress-bar h-full origin-left" style={{ transform: "scaleX(0)" }} />
      </div>

      <a
        href="#top"
        aria-label="Back to top"
        tabIndex={showTop ? 0 : -1}
        className={`back-to-top glass-pill fixed bottom-6 right-6 z-50 grid h-12 w-12 cursor-pointer place-items-center rounded-full shadow-lg ${
          showTop ? "is-visible" : ""
        }`}
      >
        <svg className="absolute inset-0 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
          <circle cx="24" cy="24" r="20" fill="none" stroke="rgba(255,255,255,.08)" strokeWidth="2" />
          <circle
            ref={ringRef}
            cx="24"
            cy="24"
            r="20"
            fill="none"
            stroke="var(--color-accent)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={RING}
            strokeDashoffset={RING}
          />
        </svg>
        <ArrowUp size={18} className="relative text-accent" aria-hidden="true" />
      </a>
    </>
  );
}
