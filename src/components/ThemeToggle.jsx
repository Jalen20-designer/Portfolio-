import { Moon, Sun } from "lucide-react";

export default function ThemeToggle({ theme, onToggle, variant = "sidebar" }) {
  const isLight = theme === "light";
  const nextLabel = isLight ? "Switch to dark mode (Dusk)" : "Switch to light mode (Dawn)";

  if (variant === "compact") {
    return (
      <button
        type="button"
        onClick={onToggle}
        aria-label={nextLabel}
        aria-pressed={isLight}
        title={nextLabel}
        className="theme-toggle-btn grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-ink transition hover:border-accent/45 hover:bg-white/[0.08]"
      >
        <span className="theme-celestial-stage" data-mode={theme} aria-hidden="true">
          <span className="theme-celestial-icon theme-sun">
            <Sun size={17} />
          </span>
          <span className="theme-celestial-icon theme-moon">
            <Moon size={16} />
          </span>
        </span>
      </button>
    );
  }

  return (
    <button
      type="button"
      onClick={onToggle}
      aria-label={nextLabel}
      aria-pressed={isLight}
      title={nextLabel}
      className="theme-toggle-pill group flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2 text-left transition hover:border-accent/40 hover:bg-white/[0.07]"
    >
      <span className="flex min-w-0 items-center gap-2.5">
        <span className="theme-celestial-badge" data-mode={theme} aria-hidden="true">
          <span className="theme-celestial-stage" data-mode={theme}>
            <span className="theme-celestial-icon theme-sun">
              <Sun size={14} />
            </span>
            <span className="theme-celestial-icon theme-moon">
              <Moon size={13} />
            </span>
          </span>
        </span>
        <span className="min-w-0">
          <span className="block font-display text-xs font-semibold leading-tight text-ink">
            {isLight ? "Light mode" : "Dark mode"}
          </span>
          <span className="block font-mono text-[10px] leading-tight text-muted">
            {isLight ? "Dawn · Tap for dusk" : "Dusk · Tap for dawn"}
          </span>
        </span>
      </span>

      <span className="theme-switch-track" data-mode={theme} aria-hidden="true">
        <span className="theme-switch-thumb" />
      </span>
    </button>
  );
}
