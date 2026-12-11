import { useEffect, useRef, useState } from "react";

// Animates children in once when they scroll into view.
// variant: "up" | "left" | "right" | "scale" | "blur"
export default function Reveal({ children, delay = 0, variant = "up", className = "" }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const [settled, setSettled] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setShown(true); observer.disconnect(); }
    }, { threshold: 0.15, rootMargin: "0px 0px -8% 0px" });
    observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  // After the entrance finishes, drop the stagger delay so hover effects respond instantly.
  useEffect(() => {
    if (!shown) return;
    const t = setTimeout(() => setSettled(true), delay + 1000);
    return () => clearTimeout(t);
  }, [shown, delay]);

  return (
    <div ref={ref} style={{ "--reveal-delay": settled ? "0ms" : `${delay}ms` }}
         className={`reveal reveal-${variant} ${shown ? "reveal-in" : ""} ${className}`}>
      {children}
    </div>
  );
}
