import { useEffect, useState } from "react";
import { Menu, X, ArrowUpRight } from "lucide-react";
import { navLinks, profile } from "../data.js";
import useScrollFrame from "../useScrollFrame.js";

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState("");
  const initials = profile.name.split(" ").map((w) => w[0]).join("").slice(0, 2);

  useScrollFrame(() => {
    const y = window.scrollY;
    setScrolled(y > 24);
    if (y < 160) {
      setActive("");
      return;
    }
    const probe = y + window.innerHeight * 0.38;
    let current = "";
    for (const l of navLinks) {
      const el = document.getElementById(l.href.slice(1));
      if (el && el.offsetTop <= probe) current = l.href;
    }
    setActive(current);
  });

  // Close mobile menu on Escape.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 px-4 pt-3 sm:px-6 sm:pt-4">
      <div
        className={`nav-dock pointer-events-auto mx-auto rounded-2xl border ${
          scrolled
            ? "nav-scrolled max-w-4xl px-3.5 sm:px-4"
            : "max-w-6xl border-transparent bg-transparent px-2 sm:px-4"
        }`}
      >
        <nav
          className={`flex items-center justify-between transition-[height] duration-300 ${
            scrolled ? "h-13" : "h-15"
          }`}
          aria-label="Main"
        >
          <a href="#top" className="group flex items-center gap-2.5 font-display font-semibold tracking-tight">
            <span className="btn-primary grid h-8 w-8 place-items-center rounded-lg font-mono text-xs font-bold tracking-tighter">
              {initials}
            </span>
            <span className="hidden text-sm text-ink transition group-hover:text-accent sm:inline">
              {profile.name}
            </span>
          </a>

          <ul className="hidden items-center gap-1 md:flex">
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  data-active={active === l.href}
                  aria-current={active === l.href ? "location" : undefined}
                  className="nav-link relative rounded-xl px-3 py-1.5 text-sm font-medium text-muted transition hover:bg-white/[0.06] hover:text-ink"
                >
                  {l.label}
                </a>
              </li>
            ))}
          </ul>

          <div className="flex items-center gap-2">
            <a
              href={profile.resume}
              download
              className="hidden items-center gap-1 rounded-xl border border-accent/30 bg-accent/10 px-3 py-1.5 font-mono text-xs font-medium text-accent transition hover:border-accent/60 hover:bg-accent/20 lg:inline-flex"
            >
              Resume <ArrowUpRight size={13} aria-hidden="true" />
            </a>

            <button
              type="button"
              onClick={() => setOpen(!open)}
              className="grid h-10 w-10 cursor-pointer place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-ink transition hover:border-accent/40 hover:bg-white/[0.08] md:hidden"
              aria-label={open ? "Close menu" : "Open menu"}
              aria-expanded={open}
              aria-controls="mobile-nav-menu"
            >
              {open ? <X size={19} aria-hidden="true" /> : <Menu size={19} aria-hidden="true" />}
            </button>
          </div>
        </nav>

        {open && (
          <ul
            id="mobile-nav-menu"
            className="mt-1 space-y-1 border-t border-white/10 bg-surface/95 px-2 py-3 backdrop-blur-xl md:hidden"
          >
            {navLinks.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  aria-current={active === l.href ? "location" : undefined}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition hover:bg-white/[0.06] hover:text-ink ${
                    active === l.href ? "bg-accent/10 text-accent" : "text-muted"
                  }`}
                >
                  <span>{l.label}</span>
                  {active === l.href && <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />}
                </a>
              </li>
            ))}
          </ul>
        )}
      </div>
    </header>
  );
}
