import { ArrowUpRight, Compass, Layers, MessageSquare } from "lucide-react";
import PageHeader from "./PageHeader.jsx";
import Skills from "./Skills.jsx";
import { services } from "../data.js";
import { ROUTES, routeHref } from "../useRoute.js";

const focus = [
  "Backend development",
  "Frontend development",
  "Web development",
  "Mobile development",
  "Database",
  "Problem solving",
  "UI/UX",
  "Continuous learning",
];

// Compact Services preview card for the Home Bento Dashboard.
export function ServicesPreviewCard({ onNavigate }) {
  return (
    <section
      aria-labelledby="services-preview-heading"
      className="bento-card flex h-full min-h-0 flex-col justify-between p-5"
    >
      <div className="flex shrink-0 items-center justify-between gap-2">
        <div className="flex items-center gap-2.5">
          <span className="bento-badge" aria-hidden="true">
            <Layers size={15} />
          </span>
          <h2 id="services-preview-heading" className="font-display text-base font-semibold tracking-tight text-ink">
            Services
          </h2>
        </div>

        <a
          href={routeHref(ROUTES.services)}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(ROUTES.services);
          }}
          aria-label="Explore services"
          className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-muted transition hover:border-accent/40 hover:text-accent"
        >
          <ArrowUpRight size={12} aria-hidden="true" />
        </a>
      </div>

      <ul className="mt-3.5 flex flex-1 flex-col justify-between gap-2">
        {services.map(({ title, icon: Icon }) => (
          <li key={title} className="flex items-center gap-2.5">
            <Icon size={14} className="shrink-0 text-accent" aria-hidden="true" />
            <span className="truncate font-display text-xs font-semibold text-ink">
              {title}
            </span>
          </li>
        ))}
      </ul>
    </section>
  );
}

// Dedicated Services & Tech Stack Page (/services)
export default function Services({ onNavigate }) {
  return (
    <div className="page-enter desktop-fit-page flex flex-1 flex-col">
      <PageHeader
        icon={Layers}
        title="Services & Stack"
        subtitle="What I build and the tools, frameworks, and platforms I use to ship projects."
        onNavigate={onNavigate}
        action={
          <a
            href={routeHref(ROUTES.contact)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(ROUTES.contact);
            }}
            className="btn-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <MessageSquare size={14} aria-hidden="true" />
            <span>Start a project</span>
          </a>
        }
      />

      <div className="bento-shell desktop-fit-grid flex flex-1 flex-col gap-3 rounded-[1.75rem] p-3">
        <div className="services-grid-shell shrink-0">
          <div className="services-grid">
            {services.map(({ title, icon: Icon, text }) => (
              <article
                key={title}
                className="service-card bento-card group flex flex-col"
              >
                <span className="service-icon grid place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent">
                  <Icon size={17} aria-hidden="true" />
                </span>

                <div className="service-card-body">
                  <h2 className="service-card-title font-display font-semibold tracking-tight text-ink transition group-hover:text-accent">
                    {title}
                  </h2>
                  <p className="service-card-text text-muted">{text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="desktop-fit-grid grid flex-1 gap-3 xl:grid-cols-12">
          <div className="min-h-0 xl:col-span-8">
            <Skills />
          </div>

          <article className="bento-card flex min-h-0 flex-col justify-between p-4 sm:p-5 xl:col-span-4">
            <div>
              <div className="mb-3.5 flex items-center gap-2.5">
                <span className="bento-badge !h-7 !w-7 !rounded-lg" aria-hidden="true">
                  <Compass size={14} />
                </span>
                <div>
                  <h2 className="font-display text-base font-semibold tracking-tight text-ink">
                    What I also do
                  </h2>
                  <p className="text-xs text-muted">Core areas of focus</p>
                </div>
              </div>

              <ul className="chip-wrap gap-2">
                {focus.map((item) => (
                  <li
                    key={item}
                    className="tech-chip inline-flex items-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.035] px-3 py-1.5 text-xs font-medium text-ink/90"
                  >
                    <span className="h-1.5 w-1.5 rounded-full bg-accent/80" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </article>
        </div>
      </div>
    </div>
  );
}
