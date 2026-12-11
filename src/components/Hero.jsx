import { useState } from "react";
import { ArrowUpRight, Mail, MessageSquare } from "lucide-react";
import { profile, skillGroups } from "../data.js";
import { TechLogo } from "../techIcons.jsx";
import { ROUTES, routeHref } from "../useRoute.js";

const allTools = skillGroups.flatMap((group) => group.skills);

export function HeroPortraitCard({ onNavigate }) {
  const [imgError, setImgError] = useState(false);

  return (
    <article className="bento-card flex h-full min-h-0 flex-col justify-between gap-3 overflow-hidden p-5 md:flex-row md:items-center xl:flex-col xl:items-stretch">
      <div className="flex min-h-0 flex-col items-start gap-3 md:w-auto md:shrink-0 xl:w-full xl:flex-1">
        <a
          href={routeHref(ROUTES.about)}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(ROUTES.about);
          }}
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-white/15 bg-ink px-3.5 py-1.5 text-xs font-semibold text-canvas transition hover:-translate-y-0.5 hover:bg-accent hover:text-canvas"
        >
          <span>About me</span>
          <ArrowUpRight size={13} aria-hidden="true" />
        </a>

        <div className="portrait-frame relative mx-auto my-auto aspect-square w-full max-w-[12.5rem] overflow-hidden rounded-2xl border border-white/15 shadow-lg md:mx-0 md:w-[12rem] xl:mx-auto xl:w-[74%] xl:max-w-[192px]">
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_18%,rgba(204,218,209,0.2),transparent_65%)]"
            aria-hidden="true"
          />

          {imgError ? (
            <div className="absolute inset-0 grid place-items-center border border-dashed border-accent/25 bg-accent/[0.03] p-6 text-center">
              <div className="grid h-14 w-14 place-items-center rounded-full bg-accent/10 font-display text-2xl font-semibold text-accent">
                <span aria-hidden="true">{profile.name?.charAt(0) || "J"}</span>
              </div>
            </div>
          ) : (
            <img
              src={profile.photo}
              alt={`${profile.name} portrait`}
              fetchPriority="high"
              className="relative block h-full w-full object-cover object-top brightness-[0.95] contrast-[1.03] transition duration-500 hover:scale-[1.03]"
              onError={() => setImgError(true)}
            />
          )}

          <div
            className="portrait-vignette pointer-events-none absolute inset-0"
            aria-hidden="true"
          />
        </div>
      </div>

      <div className="flex shrink-0 flex-col items-center justify-center text-center md:flex-1 md:items-start md:text-left xl:flex-none xl:items-center xl:text-center">
        <p className="font-mono text-[11px] font-medium uppercase tracking-[0.26em] text-accent">
          Hi, I&apos;m
        </p>
        <h2 className="mt-1.5 font-display text-2xl font-bold leading-[1.08] tracking-[-0.025em] text-ink xl:text-[1.9rem]">
          {profile.name}
        </h2>

        <div className="my-3.5 h-px w-full bg-accent/25" aria-hidden="true" />

        <p className="max-w-[24ch] text-xs font-medium leading-relaxed text-muted">
          {profile.tagline}
        </p>

        <span className="mt-2.5 inline-flex items-center gap-2 rounded-full border border-accent/20 bg-accent/[0.08] px-3 py-0.5 font-mono text-[10px] text-accent">
          <span className="relative flex h-1.5 w-1.5" aria-hidden="true">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-65" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-accent" />
          </span>
          Available for opportunities
        </span>
      </div>
    </article>
  );
}

export function DailyDriversStrip({ className = "" }) {
  return (
    <section
      aria-label="Daily drivers — tools I work with"
      className={`shrink-0 ${className}`.trim()}
    >
      <div className="daily-drivers-bar flex flex-col gap-2 overflow-hidden rounded-[1.15rem] border border-white/10 p-2 sm:flex-row sm:items-center sm:gap-3">
        <div className="shrink-0 px-3 py-1 sm:px-4">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
            Daily Drivers
          </p>
          <p className="mt-0.5 font-display text-sm font-semibold text-ink">
            Tools I work with
          </p>
        </div>

        <div
          className="daily-drivers-rail tools-strip-viewport min-w-0 flex-1 rounded-xl border border-white/[0.08] py-2.5"
          aria-label="Tools I work with"
        >
          <div className="tools-strip-track">
            {[0, 1].map((dup) => (
              <ul
                key={dup}
                aria-hidden={dup === 1 ? "true" : undefined}
                className={`flex shrink-0 items-center ${dup === 1 ? "hidden motion-safe:flex" : ""}`}
              >
                {allTools.map((tool) => (
                  <li
                    key={`${dup}-${tool}`}
                    className="flex items-center gap-2.5 border-r border-white/[0.08] px-5 text-xs font-medium text-ink/90 whitespace-nowrap sm:text-[13px]"
                  >
                    <TechLogo name={tool} size={16} />
                    <span>{tool}</span>
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Hero({ onNavigate }) {
  return (
    <section className="shrink-0">
      {/* Top heading row matching screenshot proportions */}
      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div className="min-w-0">
          <h1 className="gradient-text font-display text-3xl font-bold leading-[1.05] tracking-[-0.03em] sm:text-4xl xl:text-[2.45rem]">
            {profile.role}
          </h1>
          <p className="mt-1.5 max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
            {profile.intro}
          </p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2">
          <a
            href={routeHref(ROUTES.contact)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(ROUTES.contact);
            }}
            className="btn-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-5 py-2.5 text-xs font-semibold hover:-translate-y-0.5 sm:px-6 sm:py-3 sm:text-sm"
          >
            <MessageSquare size={15} aria-hidden="true" />
            <span>Get in touch</span>
          </a>
          <a
            href={`mailto:${profile.email}`}
            aria-label="Send email"
            className="btn-secondary inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-full text-muted hover:-translate-y-0.5 hover:text-accent sm:hidden"
          >
            <Mail size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}
