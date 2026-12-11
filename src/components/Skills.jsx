import { Code2, Cpu, Database, Layout, Server, Wrench } from "lucide-react";
import { skillGroups } from "../data.js";
import { TechLogo } from "../techIcons.jsx";

const groupIcons = {
  Frontend: Layout,
  Backend: Server,
  Database: Database,
  Tools: Wrench,
};

export default function Skills() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="bento-card flex h-full min-h-0 flex-col p-3.5 sm:p-5"
    >
      <div className="flex shrink-0 items-center gap-2.5">
        <span className="bento-badge !h-7 !w-7 !rounded-lg" aria-hidden="true">
          <Cpu size={14} />
        </span>
        <div>
          <h2 id="skills-heading" className="font-display text-base font-semibold tracking-tight text-ink">
            Tech Stack
          </h2>
          <p className="text-xs text-muted">
            The tools, frameworks, and platforms I use to design, build, and ship projects.
          </p>
        </div>
      </div>

      <div className="skills-grid-shell mt-3.5 flex flex-1 flex-col">
        <div className="skills-grid">
          {skillGroups.map(({ title, skills }) => {
            const GroupIcon = groupIcons[title] || Code2;
            return (
              <div
                key={title}
                className="skills-group-card flex flex-col rounded-2xl border border-white/[0.07] bg-white/[0.025] transition hover:border-accent/30"
              >
                <div className="skills-group-header flex items-center gap-2 border-b border-white/[0.07] pb-2">
                  <span className="skills-group-icon grid h-6 w-6 shrink-0 place-items-center rounded-lg border border-accent/25 bg-accent/10 text-accent">
                    <GroupIcon size={13} aria-hidden="true" />
                  </span>
                  <h3 className="skills-group-title font-display text-xs font-semibold tracking-tight text-ink sm:text-sm">
                    {title}
                  </h3>
                </div>

                <ul className="skills-chip-list chip-wrap mt-2.5 gap-1.5">
                  {skills.map((name) => (
                    <li
                      key={name}
                      className="skills-chip tech-chip inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-white/[0.035] px-2.5 py-1 text-xs font-medium text-ink/90"
                    >
                      <TechLogo name={name} size={14} />
                      <span>{name}</span>
                    </li>
                  ))}
                </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
