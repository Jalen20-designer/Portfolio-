import { ArrowLeft } from "lucide-react";
import { ROUTES, routeHref } from "../useRoute.js";

export default function PageHeader({ icon: Icon, title, subtitle, onNavigate, action }) {
  return (
    <header className="mb-4 space-y-2.5">
      <a
        href={routeHref(ROUTES.home)}
        onClick={(e) => {
          e.preventDefault();
          onNavigate(ROUTES.home);
        }}
        className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-xs font-medium text-muted transition hover:-translate-x-0.5 hover:border-accent/40 hover:text-ink"
      >
        <ArrowLeft size={13} aria-hidden="true" />
        <span>Back to Home</span>
      </a>

      <div className="flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <div className="flex items-start gap-3">
          {Icon && (
            <span className="bento-badge mt-0.5 !h-9 !w-9 !rounded-xl" aria-hidden="true">
              <Icon size={17} />
            </span>
          )}
          <div>
            <h1 className="gradient-text font-display text-2xl font-bold leading-tight tracking-[-0.03em] sm:text-3xl">
              {title}
            </h1>
            {subtitle && (
              <p className="mt-1 max-w-2xl text-xs leading-relaxed text-muted sm:text-sm">
                {subtitle}
              </p>
            )}
          </div>
        </div>

        {action && <div className="shrink-0">{action}</div>}
      </div>
    </header>
  );
}
