import { useCallback, useEffect, useRef, useState } from "react";
import {
  AlertTriangle,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FolderGit2,
  Github,
  ImagePlus,
  MapPin,
  Package,
  Pause,
  PhoneCall,
  Play,
  ShieldCheck,
  X,
} from "lucide-react";
import PageHeader from "./PageHeader.jsx";
import { prefersReducedMotion } from "../useScrollFrame.js";
import { profile, projects } from "../data.js";
import { ROUTES, routeHref } from "../useRoute.js";

const AUTO_SWIPE_MS = 4500;

const getGithubHref = (url) => (url && url !== "#" ? url : profile.github);
const hasLiveUrl = (url) => Boolean(url && url !== "#");
const getProjectImages = (project) => {
  if (!project) return [];
  if (Array.isArray(project.images) && project.images.length > 0) {
    return project.images.filter(Boolean);
  }
  return project.image ? [project.image] : [];
};

// Native modal <dialog> preview for a selected project (ready for single or multiple screenshots).
function ProjectPreviewModal({ project, onClose }) {
  const dialogRef = useRef(null);
  const closeBtnRef = useRef(null);
  const onCloseRef = useRef(onClose);
  const [activeImage, setActiveImage] = useState(0);

  onCloseRef.current = onClose;

  const gallery = getProjectImages(project);
  const currentSrc = gallery[activeImage] || "";

  useEffect(() => {
    setActiveImage(0);
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (project && !dialog.open) {
      dialog.showModal();
      closeBtnRef.current?.focus();
    } else if (!project && dialog.open) {
      dialog.close();
    }
  }, [project]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      onCloseRef.current?.();
    };
    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback for browsers without native closedby="any" (e.g., Safari).
    const supportsClosedBy = typeof HTMLDialogElement !== "undefined" && "closedBy" in HTMLDialogElement.prototype;
    let pressedOutside = false;

    const isOutside = (e) => {
      const r = dialog.getBoundingClientRect();
      return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
    };

    const onPointerDown = (e) => {
      pressedOutside = isOutside(e);
    };

    const onPointerUp = (e) => {
      if (pressedOutside && isOutside(e) && dialog.open) {
        dialog.close();
      }
      pressedOutside = false;
    };

    if (!supportsClosedBy) {
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      if (!supportsClosedBy) {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      }
    };
  }, []);

  const handleCloseClick = () => {
    dialogRef.current?.close();
  };

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      aria-labelledby="project-modal-title"
      className="project-modal"
    >
      {project && (
        <div className="flex flex-col">
          {/* Header */}
          <div className="flex items-start justify-between gap-3 border-b border-white/10 px-5 py-4 sm:px-6">
            <div className="min-w-0">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.2em] text-accent">
                Project Preview
              </p>
              <h1
                id="project-modal-title"
                className="mt-1 font-display text-lg font-bold leading-snug tracking-tight text-ink sm:text-xl"
              >
                {project.title}
              </h1>
            </div>

            <button
              ref={closeBtnRef}
              type="button"
              onClick={handleCloseClick}
              aria-label="Close project preview"
              className="grid h-9 w-9 shrink-0 cursor-pointer place-items-center rounded-xl border border-white/10 bg-white/[0.05] text-muted transition hover:border-accent/40 hover:bg-accent/10 hover:text-accent"
            >
              <X size={17} aria-hidden="true" />
            </button>
          </div>

          {/* Body */}
          <div className="space-y-4 p-5 sm:p-6">
            {/* 16:9 Screenshot / Empty Showcase Area */}
            <div className="project-modal-stage relative aspect-video w-full overflow-hidden rounded-2xl border border-white/10">
              {currentSrc ? (
                <img
                  src={currentSrc}
                  alt={`${project.title} screenshot ${activeImage + 1}`}
                  className="block h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full w-full flex-col items-center justify-center gap-2.5 bg-[radial-gradient(ellipse_at_center,rgba(156,174,169,0.12),transparent_68%)] p-6 text-center">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl border border-dashed border-accent/35 bg-accent/[0.08] text-accent">
                    <ImagePlus size={22} aria-hidden="true" />
                  </span>
                  <div className="max-w-xs space-y-1">
                    <p className="font-display text-sm font-semibold text-ink">
                      Project preview coming soon
                    </p>
                    <p className="text-xs leading-relaxed text-muted">
                      Screenshots for {project.title} are being prepared and will be added here soon.
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Optional thumbnail switcher when multiple images are provided */}
            {gallery.length > 1 && (
              <div className="flex flex-wrap items-center gap-2">
                {gallery.map((src, idx) => (
                  <button
                    key={`${src}-${idx}`}
                    type="button"
                    onClick={() => setActiveImage(idx)}
                    aria-label={`View screenshot ${idx + 1}`}
                    aria-pressed={activeImage === idx}
                    className={`h-12 w-20 cursor-pointer overflow-hidden rounded-lg border transition ${
                      activeImage === idx
                        ? "border-accent ring-1 ring-accent/50"
                        : "border-white/10 opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img src={src} alt="" className="block h-full w-full object-cover" />
                  </button>
                ))}
              </div>
            )}

            {/* Description & Tech Tags */}
            <div className="space-y-3">
              <p className="text-sm leading-relaxed text-muted">{project.description}</p>

              <ul className="chip-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <li
                    key={tag}
                    className="rounded-lg border border-accent/20 bg-accent/[0.08] px-2.5 py-1 font-mono text-[11px] font-medium text-accent"
                  >
                    {tag}
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Footer Actions */}
          <div className="project-modal-footer flex flex-wrap items-center justify-between gap-2.5 border-t border-white/10 px-5 py-3.5 sm:px-6">
            <div className="flex flex-wrap items-center gap-2">
              <a
                href={getGithubHref(project.github)}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold hover:-translate-y-0.5 sm:text-sm"
              >
                <Github size={14} aria-hidden="true" />
                <span>View on GitHub</span>
                <ArrowUpRight size={13} aria-hidden="true" />
              </a>

              {hasLiveUrl(project.live) && (
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary inline-flex cursor-pointer items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-semibold hover:-translate-y-0.5 sm:text-sm"
                >
                  <ExternalLink size={14} aria-hidden="true" />
                  <span>Live Demo</span>
                </a>
              )}
            </div>

            <button
              type="button"
              onClick={handleCloseClick}
              className="btn-secondary inline-flex cursor-pointer items-center rounded-xl px-3.5 py-2 text-xs font-medium text-muted hover:text-ink"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}

// Bespoke architectural UI preview mockups used when project.image is empty.
function ProjectPreview({ index }) {
  if (index === 0) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top_left,rgba(204,218,209,0.2),transparent_60%),linear-gradient(155deg,#3f3634_0%,#25201f_100%)] p-3">
        <div className="w-full max-w-[215px] rounded-xl border border-white/12 bg-[#322b29]/95 p-2.5 shadow-2xl transition duration-500 group-hover:scale-[1.03]">
          <div className="flex items-center justify-between border-b border-white/[0.08] pb-2">
            <div className="flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
              <span className="h-1.5 w-1.5 rounded-full bg-white/20" />
            </div>
            <span className="rounded bg-accent/15 px-1.5 py-0.5 font-mono text-[8px] text-accent">
              ROLE: ADMIN
            </span>
          </div>
          <div className="mt-2 space-y-1.5">
            {["w-20", "w-16", "w-24"].map((w, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between rounded-md border border-white/[0.07] bg-white/[0.03] px-2 py-1"
              >
                <div className="flex items-center gap-1.5">
                  <CheckCircle2 size={10} className="text-accent" />
                  <span className={`block h-1 rounded-full bg-white/30 ${w}`} />
                </div>
                <span className="font-mono text-[8px] text-accent">PRESENT</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (index === 1) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_top_right,rgba(156,174,169,0.22),transparent_60%),linear-gradient(155deg,#3d3533_0%,#25201f_100%)] p-3">
        <div className="w-[132px] rounded-[1.1rem] border border-white/15 bg-[#312a28]/95 p-2.5 shadow-2xl transition duration-500 group-hover:scale-[1.04]">
          <div className="mx-auto mb-1.5 h-1 w-7 rounded-full bg-white/20" />
          <div className="flex items-center justify-between rounded-md bg-accent/15 px-2 py-1 text-[9px] font-medium text-accent">
            <span className="inline-flex items-center gap-1">
              <MapPin size={9} /> Local
            </span>
            <ShieldCheck size={10} />
          </div>
          <div className="mt-1.5 space-y-1">
            {[0, 1].map((item) => (
              <div
                key={item}
                className="flex items-center justify-between rounded-md border border-white/[0.08] bg-white/[0.035] px-2 py-1"
              >
                <div className="space-y-1">
                  <span className="block h-1 w-12 rounded-full bg-white/40" />
                  <span className="block h-1 w-8 rounded-full bg-white/15" />
                </div>
                <span className="grid h-4 w-4 place-items-center rounded-full bg-accent-2/25 text-accent">
                  <PhoneCall size={8} />
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (index === 2) {
    return (
      <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_bottom_left,rgba(204,218,209,0.2),transparent_60%),linear-gradient(155deg,#3d3533_0%,#25201f_100%)] p-3">
        <div className="w-[138px] rounded-[1.1rem] border border-white/15 bg-[#312a28]/95 p-2.5 shadow-2xl transition duration-500 group-hover:scale-[1.04]">
          <div className="mx-auto mb-2 h-1 w-7 rounded-full bg-white/20" />
          <div className="flex items-center gap-1.5 rounded-lg border border-accent/25 bg-accent/10 p-1.5">
            <span className="grid h-5 w-5 shrink-0 place-items-center rounded-md bg-accent/20 text-accent">
              <BookOpen size={10} />
            </span>
            <div className="min-w-0 flex-1 space-y-1">
              <span className="block h-1 w-12 rounded-full bg-white/50" />
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/10">
                <div className="h-full w-3/4 rounded-full bg-accent" />
              </div>
            </div>
          </div>
          <div className="mt-2 grid grid-cols-2 gap-1.5">
            {["75%", "QUIZ"].map((badge) => (
              <div
                key={badge}
                className="rounded-md border border-white/[0.08] bg-white/[0.035] px-1.5 py-1.5 text-center font-mono text-[8px] text-accent"
              >
                {badge}
              </div>
            ))}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[radial-gradient(ellipse_at_bottom_right,rgba(120,133,133,0.24),transparent_60%),linear-gradient(155deg,#3f3634_0%,#25201f_100%)] p-3">
      <div className="w-full max-w-[215px] rounded-xl border border-white/12 bg-[#322b29]/95 p-2.5 shadow-2xl transition duration-500 group-hover:scale-[1.03]">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-1.5">
          <span className="inline-flex items-center gap-1 font-mono text-[9px] text-ink/80">
            <Package size={10} className="text-accent" /> STOCK MONITOR
          </span>
          <span className="inline-flex items-center gap-0.5 rounded bg-accent-2/20 px-1.5 py-0.5 font-mono text-[8px] text-accent">
            <AlertTriangle size={8} /> LOW
          </span>
        </div>
        <div className="mt-2 space-y-2">
          {[
            { pct: "84%", tone: "bg-accent" },
            { pct: "62%", tone: "bg-accent-3" },
            { pct: "22%", tone: "bg-accent-2" },
          ].map((bar, idx) => (
            <div key={idx} className="space-y-1">
              <div className="flex items-center justify-between">
                <span className="h-1 w-16 rounded-full bg-white/25" />
                <span className="font-mono text-[8px] text-muted">{bar.pct}</span>
              </div>
              <div className="h-1 w-full overflow-hidden rounded-full bg-white/[0.07]">
                <div className={`h-full rounded-full ${bar.tone}`} style={{ width: bar.pct }} />
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

// Single-card auto-swiping carousel for the Home Bento Dashboard (non-scrollable).
export function ProjectsShowcase({ onNavigate }) {
  const total = projects.length;

  const [active, setActive] = useState(0);
  const [userPaused, setUserPaused] = useState(() => prefersReducedMotion());
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [pageHidden, setPageHidden] = useState(false);
  const [selectedProject, setSelectedProject] = useState(null);
  const [announcement, setAnnouncement] = useState("");

  const isPlaying = !userPaused && !hovered && !focused && !pageHidden && !selectedProject && total > 1;

  const goToSlide = useCallback(
    (targetIndex, { userInitiated = false } = {}) => {
      const wrapped = ((targetIndex % total) + total) % total;
      setActive(wrapped);
      if (userInitiated) {
        setAnnouncement(`Slide ${wrapped + 1} of ${total}: ${projects[wrapped].title}`);
      }
    },
    [total],
  );

  const handleStep = useCallback(
    (delta) => {
      setActive((prev) => {
        const next = ((prev + delta) % total + total) % total;
        setAnnouncement(`Slide ${next + 1} of ${total}: ${projects[next].title}`);
        return next;
      });
    },
    [total],
  );

  useEffect(() => {
    const onVisibility = () => setPageHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  useEffect(() => {
    if (!isPlaying) return;
    const id = setInterval(() => {
      setActive((prev) => (prev + 1) % total);
    }, AUTO_SWIPE_MS);
    return () => clearInterval(id);
  }, [isPlaying, total]);

  return (
    <section
      aria-roledescription="carousel"
      aria-labelledby="projects-showcase-heading"
      onPointerEnter={() => setHovered(true)}
      onPointerLeave={() => setHovered(false)}
      onFocusCapture={() => setFocused(true)}
      onBlurCapture={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) setFocused(false);
      }}
      className="bento-card flex h-full min-h-0 flex-col justify-between overflow-hidden p-4 sm:p-5"
    >
      {/* Header + controls */}
      <div className="flex shrink-0 items-center justify-between gap-2">
        <div className="flex min-w-0 items-center gap-2.5">
          <span className="bento-badge shrink-0" aria-hidden="true">
            <FolderGit2 size={15} />
          </span>
          <h2
            id="projects-showcase-heading"
            className="truncate font-display text-base font-semibold tracking-tight text-ink"
          >
            Projects
          </h2>
        </div>

        <div className="flex shrink-0 items-center gap-1">
          {onNavigate && (
            <a
              href={routeHref(ROUTES.projects)}
              onClick={(e) => {
                e.preventDefault();
                onNavigate(ROUTES.projects);
              }}
              className="mr-0.5 inline-flex items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2 py-1 text-[11px] font-medium text-muted transition hover:border-accent/40 hover:text-accent"
            >
              <span>All</span>
              <ArrowUpRight size={11} aria-hidden="true" />
            </a>
          )}

          <button
            type="button"
            onClick={() => setUserPaused((p) => !p)}
            aria-label={userPaused ? "Resume auto-swipe" : "Pause auto-swipe"}
            aria-pressed={userPaused}
            title={userPaused ? "Resume auto-swipe" : "Pause auto-swipe"}
            className="carousel-control-btn grid h-7 w-7 cursor-pointer place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-muted transition hover:border-accent/40 hover:text-accent"
          >
            {userPaused ? <Play size={12} aria-hidden="true" /> : <Pause size={12} aria-hidden="true" />}
          </button>

          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous project"
            className="carousel-control-btn grid h-7 w-7 cursor-pointer place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-ink transition hover:border-accent/40 hover:text-accent"
          >
            <ChevronLeft size={14} aria-hidden="true" />
          </button>

          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next project"
            className="carousel-control-btn grid h-7 w-7 cursor-pointer place-items-center rounded-lg border border-white/10 bg-white/[0.04] text-ink transition hover:border-accent/40 hover:text-accent"
          >
            <ChevronRight size={14} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Non-scrollable, non-draggable smooth sliding track */}
      <div
        onDragStart={(e) => e.preventDefault()}
        className="projects-carousel-shell mt-3 min-h-0 flex-1 rounded-2xl border border-white/[0.08] bg-white/[0.02]"
      >
        <div
          role="group"
          aria-label="Project slides"
          style={{ transform: `translate3d(-${active * 100}%, 0, 0)` }}
          className="projects-carousel-track"
        >
          {projects.map((project, index) => (
            <article
              key={project.title}
              role="group"
              aria-roledescription="slide"
              aria-label={`${index + 1} of ${total}`}
              aria-hidden={active !== index}
              className="projects-carousel-slide projects-slide-layout group"
            >
              <div className="projects-slide-media relative overflow-hidden">
                {getProjectImages(project)[0] ? (
                  <img
                    src={getProjectImages(project)[0]}
                    alt={`${project.title} screenshot`}
                    draggable={false}
                    loading={index === 0 ? "eager" : "lazy"}
                    className="block h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                ) : (
                  <div className="project-preview-mockup h-full w-full" aria-hidden="true">
                    <ProjectPreview index={index} />
                  </div>
                )}
              </div>

              <div className="flex min-w-0 flex-col justify-between gap-2 p-3.5 sm:p-4">
                <div className="min-w-0">
                  <h3 className="line-clamp-1 font-display text-sm font-semibold leading-snug tracking-tight text-ink sm:text-base">
                    {project.title}
                  </h3>
                  <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted">
                    {project.description}
                  </p>

                  <ul className="chip-wrap mt-2.5 gap-1.5">
                    {project.tags.map((tag) => (
                      <li
                        key={tag}
                        className="rounded-md border border-accent/20 bg-accent/[0.08] px-2 py-0.5 font-mono text-[10px] font-medium text-accent"
                      >
                        {tag}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="flex flex-wrap gap-2 border-t border-white/[0.07] pt-2.5">
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    tabIndex={active === index ? 0 : -1}
                    className="btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold hover:-translate-y-0.5"
                  >
                    <ExternalLink size={12} aria-hidden="true" /> View Project
                  </button>
                  <a
                    href={getGithubHref(project.github)}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={active === index ? 0 : -1}
                    className="btn-secondary inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold hover:-translate-y-0.5"
                  >
                    <Github size={12} aria-hidden="true" /> GitHub
                  </a>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Bottom markers + progress bar */}
      <div className="mt-2.5 flex shrink-0 flex-wrap items-center justify-between gap-2">
        <nav aria-label="Choose a project" className="flex items-center gap-1">
          {projects.map((project, index) => (
            <button
              key={project.title}
              type="button"
              onClick={() => goToSlide(index, { userInitiated: true })}
              aria-current={active === index ? "true" : undefined}
              aria-label={`Go to project ${index + 1}: ${project.title}`}
              className="carousel-marker-btn"
            >
              <span className="carousel-marker-dot" aria-hidden="true" />
            </button>
          ))}
        </nav>

        <div className="h-1 w-16 overflow-hidden rounded-full bg-white/10" aria-hidden="true">
          {isPlaying && (
            <div key={active} className="carousel-progress-fill h-full w-full rounded-full bg-accent" />
          )}
        </div>
      </div>

      <p className="visually-hidden" role="status" aria-live="polite">
        {announcement}
      </p>

      <ProjectPreviewModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  );
}

function FullProjectCard({ project, index, onView }) {
  const { title, description, tags, github } = project;
  const coverImage = getProjectImages(project)[0] || "";
  const cardRef = useRef(null);

  const handleMove = (e) => {
    const el = cardRef.current;
    if (!el || e.pointerType !== "mouse" || prefersReducedMotion()) return;
    const r = el.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    el.style.setProperty("--rx", `${(0.5 - y) * 4}deg`);
    el.style.setProperty("--ry", `${(x - 0.5) * 5}deg`);
    el.style.setProperty("--gx", `${x * 100}%`);
    el.style.setProperty("--gy", `${y * 100}%`);
  };

  const handleLeave = () => {
    const el = cardRef.current;
    if (!el) return;
    el.style.setProperty("--rx", "0deg");
    el.style.setProperty("--ry", "0deg");
  };

  return (
    <article
      ref={cardRef}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      className="tilt-card bento-card group flex flex-col overflow-hidden sm:flex-row md:flex-col xl:flex-row"
    >
      <div className="relative h-32 shrink-0 overflow-hidden border-b border-white/[0.08] sm:h-auto sm:w-[38%] sm:border-b-0 sm:border-r md:h-32 md:w-full md:border-b md:border-r-0 xl:h-auto xl:w-[38%] xl:min-h-[168px] xl:border-b-0 xl:border-r">
        {coverImage ? (
          <img
            src={coverImage}
            alt={`${title} screenshot`}
            loading="lazy"
            className="block h-full w-full object-cover transition duration-500 group-hover:scale-105"
          />
        ) : (
          <div className="project-preview-mockup h-full w-full" aria-hidden="true">
            <ProjectPreview index={index} />
          </div>
        )}
      </div>

      <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 p-4">
        <div className="min-w-0">
          <h2 className="font-display text-sm font-semibold leading-snug tracking-tight text-ink transition group-hover:text-accent sm:text-base">
            {title}
          </h2>
          <p className="mt-1 text-xs leading-relaxed text-muted">{description}</p>

          <ul className="chip-wrap mt-2.5 gap-1.5">
            {tags.map((t) => (
              <li
                key={t}
                className="rounded-md border border-accent/20 bg-accent/[0.08] px-2 py-0.5 font-mono text-[10px] font-medium text-accent"
              >
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-wrap gap-2 border-t border-white/[0.08] pt-2.5">
          <button
            type="button"
            onClick={() => onView(project)}
            className="btn-primary inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold hover:-translate-y-0.5"
          >
            <ExternalLink size={12} aria-hidden="true" /> View Project
          </button>
          <a
            href={getGithubHref(github)}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-secondary inline-flex cursor-pointer items-center gap-1.5 rounded-lg px-3 py-1.5 text-xs font-semibold hover:-translate-y-0.5"
          >
            <Github size={12} aria-hidden="true" /> GitHub
          </a>
        </div>
      </div>
    </article>
  );
}

// Dedicated Projects Page (/projects)
export default function Projects({ onNavigate }) {
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <div className="page-enter">
      <PageHeader
        icon={FolderGit2}
        title="Projects"
        subtitle="Selected work from coursework and personal learning."
        onNavigate={onNavigate}
      />

      <div className="bento-shell rounded-[1.75rem] p-3">
        <div className="grid gap-3 md:grid-cols-2">
          {projects.map((project, index) => (
            <FullProjectCard
              key={project.title}
              project={project}
              index={index}
              onView={setSelectedProject}
            />
          ))}
        </div>
      </div>

      <ProjectPreviewModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  );
}
