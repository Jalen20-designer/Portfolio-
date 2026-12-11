import { useEffect, useRef } from "react";
import { prefersReducedMotion } from "../useScrollFrame.js";

// Curated UI/UX & web development tokens for the floating code backdrop.
const TOKENS = [
  "<section />",
  "display: grid",
  "const ui =",
  "=> {}",
  "useState()",
  "border-radius",
  "gap: 1rem",
  "backdrop-filter",
  "#CCDAD1",
  "flex: 1",
  "aspect-ratio",
  "aria-label",
  "grid-cols-3",
  "rgba()",
  "0.3s ease",
  "export default",
  "</main>",
  "@theme {}",
  "minmax(0, 1fr)",
  "scroll-snap",
  "transition",
  "clamp()",
  "overflow: clip",
  "z-index",
];

function createParticle(width, height, randomizeY = true) {
  const depth = Math.random(); // 0 = far/subtle, 1 = nearer/crisper
  const fontSize = Math.round(11 + depth * 4);
  return {
    text: TOKENS[Math.floor(Math.random() * TOKENS.length)],
    x: Math.random() * width,
    y: randomizeY ? Math.random() * height : height + 24 + Math.random() * 60,
    vx: (Math.random() - 0.5) * (0.08 + depth * 0.1),
    vy: -(0.12 + depth * 0.24),
    swayAmp: 6 + depth * 12,
    swaySpeed: 0.0004 + Math.random() * 0.0005,
    phase: Math.random() * Math.PI * 2,
    depth,
    fontSize,
    baseAlpha: 0.09 + depth * 0.14,
  };
}

export default function CodeBackground({ theme = "dark" }) {
  const canvasRef = useRef(null);
  const themeRef = useRef(theme);
  const redrawRef = useRef(null);

  themeRef.current = theme;

  useEffect(() => {
    redrawRef.current?.();
  }, [theme]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let particles = [];
    let rafId = 0;
    let lastTime = 0;
    let paused = document.hidden;
    const pointer = { x: -9999, y: -9999, active: false };
    const reduced = prefersReducedMotion();

    const setup = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Density scales gracefully with viewport area (clean on mobile, rich on desktop).
      const count = Math.min(Math.max(Math.floor((width * height) / 36000), 18), 46);
      particles = Array.from({ length: count }, () => createParticle(width, height, true));
    };

    const drawFrame = (now, dt) => {
      ctx.clearRect(0, 0, width, height);
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";

      const step = Math.min(dt / 16.667, 2.5);

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i];

        if (!reduced) {
          p.y += p.vy * step;
          p.x += p.vx * step;

          if (p.y < -32) {
            particles[i] = createParticle(width, height, false);
            continue;
          }
          if (p.x < -120) p.x = width + 100;
          if (p.x > width + 120) p.x = -100;
        }

        const drawX = p.x + (reduced ? 0 : Math.sin(now * p.swaySpeed + p.phase) * p.swayAmp);
        const drawY = p.y;

        // Smooth edge fade near top and bottom of viewport.
        const edgeFade = Math.min(
          1,
          Math.max(0, Math.min(drawY / 90, (height - drawY) / 90)),
        );

        // Subtle cursor proximity brightening.
        let boost = 0;
        if (pointer.active) {
          const dist = Math.hypot(drawX - pointer.x, drawY - pointer.y);
          if (dist < 220) {
            boost = Math.pow(1 - dist / 220, 1.4) * 0.32;
          }
        }

        const alpha = Math.min((p.baseAlpha + boost) * edgeFade, 0.56);
        if (alpha <= 0.01) continue;

        ctx.font = `500 ${p.fontSize}px "JetBrains Mono", ui-monospace, SFMono-Regular, Menlo, monospace`;

        const isLight = themeRef.current === "light";
        if (isLight) {
          const lightAlpha = Math.min(alpha * 1.15, 0.52);
          if (boost > 0.08) {
            ctx.fillStyle = `rgba(58, 56, 54, ${lightAlpha.toFixed(3)})`;
          } else if (p.depth > 0.55) {
            ctx.fillStyle = `rgba(92, 89, 85, ${lightAlpha.toFixed(3)})`;
          } else {
            ctx.fillStyle = `rgba(128, 124, 118, ${lightAlpha.toFixed(3)})`;
          }
        } else if (boost > 0.08) {
          // Soft #CCDAD1 highlight near pointer
          ctx.fillStyle = `rgba(204, 218, 209, ${alpha.toFixed(3)})`;
        } else if (p.depth > 0.55) {
          // Mid-ground #9CAEA9 sage grey
          ctx.fillStyle = `rgba(156, 174, 169, ${alpha.toFixed(3)})`;
        } else {
          // Distant #788585 grey olive
          ctx.fillStyle = `rgba(120, 133, 133, ${alpha.toFixed(3)})`;
        }

        ctx.fillText(p.text, drawX, drawY);
      }
    };

    const tick = (now) => {
      if (paused) return;
      const dt = lastTime ? now - lastTime : 16.667;
      lastTime = now;
      drawFrame(now, dt);
      rafId = requestAnimationFrame(tick);
    };

    const onVisibility = () => {
      paused = document.hidden;
      if (!paused && !reduced) {
        lastTime = 0;
        rafId = requestAnimationFrame(tick);
      } else {
        cancelAnimationFrame(rafId);
      }
    };

    const onPointerMove = (e) => {
      if (e.pointerType !== "mouse") return;
      pointer.x = e.clientX;
      pointer.y = e.clientY;
      pointer.active = true;
    };

    const onPointerLeave = () => {
      pointer.active = false;
    };

    let resizeTimer = 0;
    const onResize = () => {
      clearTimeout(resizeTimer);
      resizeTimer = setTimeout(() => {
        setup();
        if (reduced) drawFrame(performance.now(), 16.667);
      }, 120);
    };

    setup();
    drawFrame(performance.now(), 16.667);
    redrawRef.current = () => drawFrame(performance.now(), 16.667);
    if (!reduced && !paused) {
      rafId = requestAnimationFrame(tick);
    }

    document.addEventListener("visibilitychange", onVisibility);
    window.addEventListener("resize", onResize, { passive: true });
    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("pointerleave", onPointerLeave);

    return () => {
      redrawRef.current = null;
      cancelAnimationFrame(rafId);
      clearTimeout(resizeTimer);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("resize", onResize);
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerleave", onPointerLeave);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="code-bg-canvas pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  );
}
