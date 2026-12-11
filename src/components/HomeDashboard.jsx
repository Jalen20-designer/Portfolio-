import { ArrowUpRight, Award, GraduationCap } from "lucide-react";
import Hero, { DailyDriversStrip, HeroPortraitCard } from "./Hero.jsx";
import { ProjectsShowcase } from "./Projects.jsx";
import { ServicesPreviewCard } from "./Services.jsx";
import { ContactPreviewCard } from "./Contact.jsx";
import { timeline } from "../data.js";
import { ROUTES, routeHref } from "../useRoute.js";

function EducationPreviewCard({ onNavigate }) {
  return (
    <article className="bento-card flex h-full min-h-0 flex-col justify-between p-5">
      <div>
        <div className="flex items-center justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="bento-badge" aria-hidden="true">
              <Award size={15} />
            </span>
            <h2 className="font-display text-base font-semibold tracking-tight text-ink">
              Education
            </h2>
          </div>

          <a
            href={routeHref(ROUTES.about)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(ROUTES.about);
            }}
            aria-label="View education details"
            className="inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-muted transition hover:border-accent/40 hover:text-accent"
          >
            <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>

        <div className="mt-5 space-y-3">
          {timeline.map((item) => (
            <div key={item.title} className="flex items-start gap-2.5">
              <GraduationCap size={16} className="mt-0.5 shrink-0 text-accent" aria-hidden="true" />
              <div className="min-w-0">
                <p className="font-display text-sm font-semibold leading-snug text-ink">
                  {item.title}
                </p>
                <p className="mt-1 text-xs text-muted">{item.place}</p>
                <p className="mt-1 font-mono text-[11px] text-accent">{item.period}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
}

export default function HomeDashboard({ onNavigate }) {
  return (
    <div className="page-enter desktop-fit-page flex flex-1 flex-col">
      <Hero onNavigate={onNavigate} />

      <DailyDriversStrip className="order-3 mt-4 md:order-2 md:mt-3.5" />

      <div className="bento-shell desktop-fit-grid order-2 mt-4 flex flex-1 flex-col rounded-[1.75rem] p-3.5 sm:p-4 md:order-3">
        <div className="desktop-fit-grid desktop-fit-home-grid grid flex-1 grid-cols-1 gap-4 xl:grid-cols-[minmax(0,33.5%)_minmax(0,1fr)]">
          {/* Left Column (33.5%): Tall Portrait Intro */}
          <HeroPortraitCard onNavigate={onNavigate} />

          {/* Right Column (66.5%): 2 rows */}
          <div className="desktop-fit-grid desktop-fit-home-right grid min-h-0 flex-1 grid-cols-1 gap-4">
            {/* Top Row: Full-width Projects Auto-Swipe Showcase */}
            <ProjectsShowcase onNavigate={onNavigate} />

            {/* Bottom Row: 3 equal cards (Services, Education, Contact) */}
            <div className="grid min-h-0 grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3">
              <ServicesPreviewCard onNavigate={onNavigate} />
              <EducationPreviewCard onNavigate={onNavigate} />
              <ContactPreviewCard onNavigate={onNavigate} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
