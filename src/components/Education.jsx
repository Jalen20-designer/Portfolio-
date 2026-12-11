import { GraduationCap } from "lucide-react";
import { timeline } from "../data.js";

export default function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-heading"
      className="bento-card flex h-full flex-col justify-between p-5 sm:p-6"
    >
      <div className="flex items-center gap-2.5">
        <span className="bento-badge !h-7 !w-7 !rounded-lg" aria-hidden="true">
          <GraduationCap size={14} />
        </span>
        <div>
          <h2 id="education-heading" className="font-display text-base font-semibold tracking-tight text-ink">
            Education
          </h2>
          <p className="text-xs text-muted">Academic background</p>
        </div>
      </div>

      <div className="mt-3.5 flex-1">
        {timeline.map((item) => (
          <article
            key={item.title}
            className="flex h-full flex-col justify-between rounded-2xl border border-white/[0.08] bg-white/[0.025] p-4 transition hover:border-accent/35"
          >
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 rounded-lg border border-accent/25 bg-accent/10 px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                  <GraduationCap size={12} aria-hidden="true" />
                  {item.period}
                </span>
                <span className="rounded-lg border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-muted">
                  {item.place}
                </span>
              </div>

              <h3 className="mt-3 font-display text-base font-semibold leading-snug text-ink">
                {item.title}
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted sm:text-sm">{item.text}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
