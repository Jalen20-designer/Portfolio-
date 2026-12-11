import { Code2, Github, Globe } from "lucide-react";

const DEVICON = "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons";

// Brand logos via Devicon CDN; dark monochrome icons get `invert: true`.
export const techIcons = {
  JavaScript: { src: `${DEVICON}/javascript/javascript-original.svg` },
  TypeScript: { src: `${DEVICON}/typescript/typescript-original.svg` },
  React: { src: `${DEVICON}/react/react-original.svg` },
  Vite: { src: `${DEVICON}/vitejs/vitejs-original.svg` },
  Svelte: { src: `${DEVICON}/svelte/svelte-original.svg` },
  "Node.js": { src: `${DEVICON}/nodejs/nodejs-original.svg` },
  "Express.js": { src: `${DEVICON}/express/express-original.svg`, invert: true },
  PHP: { src: `${DEVICON}/php/php-original.svg` },
  Python: { src: `${DEVICON}/python/python-original.svg` },
  "REST APIs": { Icon: Globe },
  MySQL: { src: `${DEVICON}/mysql/mysql-original.svg` },
  PostgreSQL: { src: `${DEVICON}/postgresql/postgresql-original.svg` },
  Supabase: { src: `${DEVICON}/supabase/supabase-original.svg` },
  Git: { src: `${DEVICON}/git/git-original.svg` },
  GitHub: { Icon: Github },
  "VS Code": { src: `${DEVICON}/vscode/vscode-original.svg` },
  Figma: { src: `${DEVICON}/figma/figma-original.svg` },
  Trello: { src: `${DEVICON}/trello/trello-original.svg` },
  Jira: { src: `${DEVICON}/jira/jira-original.svg` },
};

export function TechLogo({ name, size = 18 }) {
  const entry = techIcons[name];
  if (entry?.src) {
    return (
      <img
        src={entry.src}
        alt=""
        aria-hidden="true"
        loading="lazy"
        width={size}
        height={size}
        style={{ "--logo-size": `${size}px` }}
        className={`tech-logo block shrink-0 object-contain ${entry.invert ? "tech-logo-invert" : ""}`}
      />
    );
  }
  const Icon = entry?.Icon || Code2;
  const fallbackSize = Math.max(size - 1, 14);
  return (
    <Icon
      size={fallbackSize}
      style={{ "--logo-size": `${fallbackSize}px` }}
      className="tech-logo shrink-0 text-accent"
      aria-hidden="true"
    />
  );
}
