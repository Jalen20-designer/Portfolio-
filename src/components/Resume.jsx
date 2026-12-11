import { Download, FileText, Sparkles } from "lucide-react";
import { profile } from "../data.js";

export default function Resume() {
  return (
    <section
      id="resume"
      aria-labelledby="resume-heading"
      className="bento-card relative flex h-full flex-col justify-between overflow-hidden p-5 sm:p-6"
    >
      <div
        className="pointer-events-none absolute -right-14 -top-14 h-40 w-40 rounded-full bg-accent/14 blur-3xl"
        aria-hidden="true"
      />

      <div className="relative">
        <div className="flex items-center gap-2.5">
          <span className="bento-badge !h-7 !w-7 !rounded-lg" aria-hidden="true">
            <FileText size={14} />
          </span>
          <div>
            <h2 id="resume-heading" className="font-display text-base font-semibold tracking-tight text-ink">
              Resume
            </h2>
            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-accent">
              PDF Document
            </p>
          </div>
        </div>

        <p className="mt-3 text-xs leading-relaxed text-muted sm:text-sm">
          Want the full picture of my education, projects, and skills? Download my resume as a PDF.
        </p>
      </div>

      <div className="relative mt-4 space-y-2.5 border-t border-white/[0.08] pt-3.5">
        <div className="flex items-center gap-2 text-xs text-muted">
          <Sparkles size={13} className="shrink-0 text-accent" aria-hidden="true" />
          <span>Updated for 2026 opportunities</span>
        </div>

        <a
          href={profile.resume}
          download
          className="btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-xs font-semibold hover:-translate-y-0.5 sm:text-sm"
        >
          <Download size={15} aria-hidden="true" /> Download Resume
        </a>
      </div>
    </section>
  );
}
