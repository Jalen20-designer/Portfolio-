import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  FileText,
  FolderGit2,
  Github,
  Home,
  Layers,
  Linkedin,
  Mail,
  Menu,
  MessageSquare,
  User,
  X,
} from "lucide-react";
import { profile } from "../data.js";
import { ROUTES, routeHref } from "../useRoute.js";
import ThemeToggle from "./ThemeToggle.jsx";

const navItems = [
  { label: "Home", path: ROUTES.home, icon: Home },
  { label: "Projects", path: ROUTES.projects, icon: FolderGit2 },
  { label: "Services", path: ROUTES.services, icon: Layers },
  { label: "About", path: ROUTES.about, icon: User },
  { label: "Contact", path: ROUTES.contact, icon: MessageSquare },
];

const socials = [
  { label: "GitHub", href: profile.github, icon: Github, external: true },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, external: true },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail, external: false },
  { label: "Resume PDF", href: profile.resume, icon: FileText, download: true },
];

function SidebarAvatar({ size = "lg" }) {
  const [failed, setFailed] = useState(false);
  const initials = (profile.shortName || profile.name)
    .split(" ")
    .map((w) => w[0])
    .join("")
    .slice(0, 2);
  const dims = size === "sm" ? "h-9 w-9 rounded-xl" : "h-28 w-28 rounded-3xl xl:h-32 xl:w-32";

  if (failed || !profile.avatar) {
    return (
      <span
        className={`btn-primary grid shrink-0 place-items-center border border-accent/30 font-display font-bold tracking-tight ${dims} ${
          size === "sm" ? "text-xs" : "text-3xl"
        }`}
        aria-hidden="true"
      >
        {initials}
      </span>
    );
  }

  return (
    <div
      className={`sidebar-avatar-frame relative shrink-0 overflow-hidden border border-accent/30 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.45)] ${dims}`}
    >
      <img
        src={profile.avatar}
        alt={size === "sm" ? "" : `${profile.shortName} avatar`}
        aria-hidden={size === "sm" ? "true" : undefined}
        onError={() => setFailed(true)}
        className="block h-full w-full object-cover [image-rendering:pixelated]"
      />
    </div>
  );
}

function SidebarBody({ route, onSelect, theme, onToggleTheme }) {
  const handleLinkClick = (e, path) => {
    e.preventDefault();
    onSelect(path);
  };

  return (
    <div className="flex min-h-full flex-col justify-between gap-6 p-6 xl:p-8">
      <div>
        {/* Profile header */}
        <div className="mt-2 flex flex-col items-center text-center xl:mt-4">
          <a
            href={routeHref(ROUTES.home)}
            onClick={(e) => handleLinkClick(e, ROUTES.home)}
            className="group block focus-visible:rounded-3xl"
          >
            <SidebarAvatar size="lg" />
          </a>

          <div className="mt-4 flex items-center justify-center gap-1.5">
            <p className="font-display text-base font-bold tracking-tight text-ink xl:text-[17px]">
              {profile.shortName}
            </p>
            <BadgeCheck size={17} className="shrink-0 text-accent" aria-hidden="true" />
          </div>

          <p className="mt-1 font-mono text-xs text-muted">{profile.handle}</p>

          {/* Social icon row */}
          <div className="mt-5 flex flex-wrap items-center justify-center gap-2.5 xl:gap-3">
            {socials.map(({ label, href, icon: Icon, external, download }) => (
              <a
                key={label}
                href={href}
                aria-label={label}
                title={label}
                {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                {...(download ? { download: true } : {})}
                className="grid h-10 w-10 cursor-pointer place-items-center rounded-full border border-white/10 bg-white/[0.05] text-muted transition hover:-translate-y-0.5 hover:border-accent/45 hover:bg-accent/10 hover:text-accent"
              >
                <Icon size={17} aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        {/* Navigation links */}
        <nav aria-label="Main" className="mt-8 xl:mt-9">
          <ul className="space-y-1.5">
            {navItems.map(({ label, path, icon: Icon }) => {
              const isActive = route === path;
              return (
                <li key={path}>
                  <a
                    href={routeHref(path)}
                    onClick={(e) => handleLinkClick(e, path)}
                    data-active={isActive}
                    aria-current={isActive ? "page" : undefined}
                    className="sidebar-link flex items-center gap-3.5 rounded-xl px-4 py-3 text-sm font-medium xl:text-[15px]"
                  >
                    <Icon
                      size={18}
                      aria-hidden="true"
                      className="sidebar-link-icon shrink-0 text-muted/80 transition"
                    />
                    <span>{label}</span>
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>

      {/* Theme toggle + Footer note */}
      <div className="space-y-3.5 border-t border-white/[0.08] pt-4 text-left">
        <ThemeToggle theme={theme} onToggle={onToggleTheme} variant="sidebar" />

        <p className="text-xs leading-relaxed text-muted/75">
          © 2026 {profile.name}.<br />All rights reserved.
        </p>
      </div>
    </div>
  );
}

export default function Sidebar({ route, onNavigate, theme, onToggleTheme }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const dialogRef = useRef(null);
  const sheetRef = useRef(null);
  const triggerRef = useRef(null);

  const openDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog || dialog.open) return;
    dialog.showModal();
    setDrawerOpen(true);
  };

  const closeDrawer = () => {
    const dialog = dialogRef.current;
    if (!dialog || !dialog.open) return;
    dialog.close();
    setDrawerOpen(false);
    triggerRef.current?.focus();
  };

  const handleSelect = (path) => {
    if (dialogRef.current?.open) {
      dialogRef.current.close();
      setDrawerOpen(false);
    }
    onNavigate(path);
  };

  // Sync state if closed natively via Escape key.
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    const onClose = () => setDrawerOpen(false);
    dialog.addEventListener("close", onClose);
    return () => dialog.removeEventListener("close", onClose);
  }, []);

  // Close mobile drawer automatically if viewport grows to desktop sidebar size.
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const onChange = (e) => {
      if (e.matches && dialogRef.current?.open) {
        dialogRef.current.close();
        setDrawerOpen(false);
      }
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  return (
    <>
      {/* Desktop fixed left sidebar */}
      <aside
        aria-label="Profile and navigation"
        className="sidebar-panel fixed inset-y-0 left-0 z-40 hidden w-[280px] overflow-y-auto lg:block xl:w-[320px]"
      >
        <SidebarBody route={route} onSelect={handleSelect} theme={theme} onToggleTheme={onToggleTheme} />
      </aside>

      {/* Mobile / tablet top bar */}
      <header className="mobile-topbar sticky top-0 z-40 border-b border-white/10 backdrop-blur-xl lg:hidden">
        <div className="flex h-16 items-center justify-between gap-3 px-4 sm:px-6">
          <a
            href={routeHref(ROUTES.home)}
            onClick={(e) => {
              e.preventDefault();
              handleSelect(ROUTES.home);
            }}
            className="flex min-w-0 items-center gap-3"
          >
            <SidebarAvatar size="sm" />
            <div className="min-w-0">
              <p className="truncate font-display text-sm font-semibold text-ink">
                {profile.shortName}
              </p>
              <p className="truncate font-mono text-[11px] text-muted">{profile.handle}</p>
            </div>
          </a>

          <div className="flex shrink-0 items-center gap-2">
            <ThemeToggle theme={theme} onToggle={onToggleTheme} variant="compact" />
            <button
              ref={triggerRef}
              type="button"
              onClick={openDrawer}
              aria-label="Open navigation menu"
              aria-expanded={drawerOpen}
              aria-controls="mobile-sidebar-drawer"
              className="grid h-10 w-10 shrink-0 cursor-pointer place-items-center rounded-xl border border-white/10 bg-white/[0.04] text-ink transition hover:border-accent/40 hover:bg-white/[0.08]"
            >
              <Menu size={19} aria-hidden="true" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile native modal <dialog> drawer */}
      <dialog
        ref={dialogRef}
        id="mobile-sidebar-drawer"
        aria-label="Navigation menu"
        className="mobile-drawer lg:hidden"
        onClick={(e) => {
          if (sheetRef.current && !sheetRef.current.contains(e.target)) {
            closeDrawer();
          }
        }}
      >
        <div ref={sheetRef} className="mobile-drawer-sheet sidebar-panel relative">
          <button
            type="button"
            onClick={closeDrawer}
            autoFocus
            aria-label="Close navigation menu"
            className="absolute right-3.5 top-3.5 z-10 grid h-9 w-9 cursor-pointer place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-muted transition hover:border-accent/40 hover:text-ink"
          >
            <X size={18} aria-hidden="true" />
          </button>
          <SidebarBody route={route} onSelect={handleSelect} theme={theme} onToggleTheme={onToggleTheme} />
        </div>
      </dialog>
    </>
  );
}
