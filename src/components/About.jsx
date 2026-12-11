import { Download, Sparkles, User } from "lucide-react";
import PageHeader from "./PageHeader.jsx";
import Education from "./Education.jsx";
import Resume from "./Resume.jsx";
import { profile } from "../data.js";

export default function About({ onNavigate }) {
  return (
    <div className="page-enter">
      <PageHeader
        icon={User}
        title="About me"
        subtitle={profile.intro}
        onNavigate={onNavigate}
        action={
          <a
            href={profile.resume}
            download
            className="btn-primary inline-flex cursor-pointer items-center gap-2 rounded-full px-4 py-2 text-xs font-semibold hover:-translate-y-0.5 sm:px-5 sm:py-2.5 sm:text-sm"
          >
            <Download size={14} aria-hidden="true" />
            <span>Download Resume</span>
          </a>
        }
      />

      <div className="bento-shell rounded-[1.75rem] p-3 sm:p-4">
        <div className="grid gap-4 md:grid-cols-12">
          {/* Background bio */}
          <article className="bento-card flex flex-col justify-center p-5 sm:p-6 md:col-span-12">
            <div className="mb-3 inline-flex w-fit items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 font-mono text-[11px] text-muted">
              <Sparkles size={12} className="text-accent" aria-hidden="true" />
              <span>Background</span>
            </div>

            <div className="max-w-4xl space-y-2.5 text-xs leading-relaxed text-muted sm:text-sm">
              <p>
                I&apos;m a Computer Science student who enjoys turning ideas into working software. I&apos;m most drawn
                to mobile development and, but I also enjoy working on web applications and learning new technologies.
              </p>
              <p>
                I also care about how things look and feel, so I pair my knowledge with clean web interfaces and good
                UI/UX. Breaking a hard problem into small steps is my favorite part of programming.
              </p>
              <p>
                I&apos;m always picking up new technologies, and I&apos;m looking for opportunities to learn from real
                teams and real projects.
              </p>
            </div>
          </article>

          {/* Education */}
          <div className="md:col-span-7">
            <Education />
          </div>

          {/* Resume PDF */}
          <div className="md:col-span-5">
            <Resume />
          </div>
        </div>
      </div>
    </div>
  );
}
