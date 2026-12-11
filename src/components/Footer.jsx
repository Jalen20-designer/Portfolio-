import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data.js";
import { ROUTES, routeHref } from "../useRoute.js";

const footerLinks = [
  { label: "Home", path: ROUTES.home },
  { label: "Projects", path: ROUTES.projects },
  { label: "Services", path: ROUTES.services },
  { label: "About", path: ROUTES.about },
  { label: "Contact", path: ROUTES.contact },
];

const socials = [
  { label: "GitHub", href: profile.github, icon: Github, external: true },
  { label: "LinkedIn", href: profile.linkedin, icon: Linkedin, external: true },
  { label: "Email", href: `mailto:${profile.email}`, icon: Mail, external: false },
];

export default function Footer({ route, onNavigate }) {
  return (
    <footer className="mt-8 border-t border-white/[0.08] pt-5 pb-3">
      <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
        <p className="text-xs text-muted">
          © 2026 {profile.name}. All rights reserved.
        </p>

        <nav aria-label="Footer" className="flex flex-wrap justify-center gap-x-4 gap-y-1.5">
          {footerLinks.map((l) => (
            <a
              key={l.path}
              href={routeHref(l.path)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(l.path);
              }}
              aria-current={route === l.path ? "page" : undefined}
              className={`text-xs font-medium transition hover:text-accent ${
                route === l.path ? "text-accent" : "text-muted"
              }`}
            >
              {l.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          {socials.map(({ label, href, icon: Icon, external }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
              className="grid h-8 w-8 cursor-pointer place-items-center rounded-lg border border-white/10 bg-white/[0.03] text-muted transition hover:border-accent/40 hover:text-accent"
            >
              <Icon size={14} aria-hidden="true" />
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
