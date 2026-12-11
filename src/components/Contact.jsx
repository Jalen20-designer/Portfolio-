import { useEffect, useRef, useState } from "react";
import {
  AlertCircle,
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MessageSquare,
  Send,
} from "lucide-react";
import PageHeader from "./PageHeader.jsx";
import FaqSection from "./FaqSection.jsx";
import { profile } from "../data.js";
import { ROUTES, routeHref } from "../useRoute.js";

const links = [
  { label: "Email", value: profile.email, href: `mailto:${profile.email}`, icon: Mail, copyable: true },
  { label: "GitHub", value: "github.com/Jalen20-designer", href: profile.github, icon: Github, external: true },
  { label: "LinkedIn", value: "Jean Lanierod Carlos", href: profile.linkedin, icon: Linkedin, external: true },
];

// Compact Quick Contact preview card for the Home Bento Dashboard.
export function ContactPreviewCard({ onNavigate }) {
  const [copied, setCopied] = useState(false);
  const timerRef = useRef(null);

  useEffect(() => () => clearTimeout(timerRef.current), []);

  const handleCopy = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      clearTimeout(timerRef.current);
      timerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  return (
    <section
      aria-labelledby="contact-preview-heading"
      className="bento-card flex h-full min-h-0 flex-col justify-between p-5"
    >
      <div>
        <div className="flex items-center gap-2.5">
          <span className="bento-badge" aria-hidden="true">
            <MessageSquare size={15} />
          </span>
          <h2 id="contact-preview-heading" className="font-display text-base font-semibold tracking-tight text-ink">
            Contact
          </h2>
        </div>

        <p className="mt-2 text-xs text-muted">Inquiries &amp; opportunities</p>
      </div>

      <div className="mt-4 rounded-2xl border border-white/10 bg-white/[0.03] p-3.5 transition hover:border-accent/35">
        <div className="flex items-center justify-between gap-2">
          <a
            href={routeHref(ROUTES.contact)}
            onClick={(e) => {
              e.preventDefault();
              onNavigate(ROUTES.contact);
            }}
            className="font-display text-xs font-semibold text-ink transition hover:text-accent"
          >
            Get in touch
          </a>
          <button
            type="button"
            onClick={handleCopy}
            aria-label={copied ? "Email copied" : "Copy email address"}
            className="inline-flex h-6 shrink-0 cursor-pointer items-center gap-1 rounded-md border border-white/10 bg-white/[0.05] px-2 font-mono text-[10px] text-muted transition hover:border-accent/40 hover:text-accent"
          >
            {copied ? (
              <>
                <Check size={10} className="text-accent" aria-hidden="true" />
                <span className="text-accent">Copied</span>
              </>
            ) : (
              <>
                <Copy size={10} aria-hidden="true" />
                <span>Copy</span>
              </>
            )}
          </button>
        </div>

        <a
          href={routeHref(ROUTES.contact)}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(ROUTES.contact);
          }}
          className="mt-1 block truncate text-xs text-muted transition hover:text-ink"
        >
          {profile.email}
        </a>

        <a
          href={routeHref(ROUTES.contact)}
          onClick={(e) => {
            e.preventDefault();
            onNavigate(ROUTES.contact);
          }}
          aria-label="Go to Contact page"
          className="mt-2.5 inline-flex items-center text-accent transition hover:translate-x-0.5 hover:-translate-y-0.5"
        >
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
      </div>
    </section>
  );
}

// Dedicated Contact Page (/contact)
export default function Contact({ onNavigate }) {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [copied, setCopied] = useState(false);
  const [announcement, setAnnouncement] = useState("");
  const formRef = useRef(null);
  const copyTimerRef = useRef(null);

  const update = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  // Sync ARIA invalid/describedby states with :user-invalid (with fallback for older browsers).
  useEffect(() => {
    const formEl = formRef.current;
    if (!formEl) return;

    const supportsUserInvalid = typeof CSS !== "undefined" && CSS.supports("selector(:user-invalid)");
    const dirty = new WeakMap();

    const linkError = (el, shown) => {
      const errorId = el.dataset.error;
      if (!errorId) return;
      const ids = (el.getAttribute("aria-describedby") || "")
        .split(/\s+/)
        .filter((id) => id && id !== errorId);
      if (shown) ids.push(errorId);
      if (ids.length) el.setAttribute("aria-describedby", ids.join(" "));
      else el.removeAttribute("aria-describedby");
    };

    const syncField = (el) => {
      if (!el?.matches?.("input, textarea")) return;
      let isInvalid = false;
      if (supportsUserInvalid) {
        isInvalid = el.matches(":user-invalid");
      } else {
        const state = dirty.get(el);
        isInvalid = Boolean(state?.committed && !el.validity.valid);
        el.classList.toggle("user-invalid-fallback", isInvalid);
        el.classList.toggle("user-valid-fallback", Boolean(state?.committed && el.validity.valid));
      }
      el.setAttribute("aria-invalid", isInvalid ? "true" : "false");
      linkError(el, isInvalid);
    };

    formEl.querySelectorAll("input, textarea").forEach((el) => {
      el.setAttribute("aria-invalid", "false");
    });

    const onBlur = (e) => {
      const el = e.target;
      if (!el?.matches?.("input, textarea")) return;
      const state = dirty.get(el) || { interacted: false, committed: false };
      if (state.interacted) state.committed = true;
      dirty.set(el, state);
      syncField(el);
    };

    const onInput = (e) => {
      const el = e.target;
      if (!el?.matches?.("input, textarea")) return;
      const state = dirty.get(el) || { interacted: false, committed: false };
      state.interacted = true;
      dirty.set(el, state);
      syncField(el);
    };

    const onInvalid = (e) => {
      const el = e.target;
      dirty.set(el, { interacted: true, committed: true });
      syncField(el);
    };

    formEl.addEventListener("blur", onBlur, true);
    formEl.addEventListener("input", onInput);
    formEl.addEventListener("invalid", onInvalid, true);

    return () => {
      formEl.removeEventListener("blur", onBlur, true);
      formEl.removeEventListener("input", onInput);
      formEl.removeEventListener("invalid", onInvalid, true);
    };
  }, []);

  useEffect(() => () => clearTimeout(copyTimerRef.current), []);

  const handleCopyEmail = async (e) => {
    e.preventDefault();
    e.stopPropagation();
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setAnnouncement("Email address copied to clipboard.");
      clearTimeout(copyTimerRef.current);
      copyTimerRef.current = setTimeout(() => {
        setCopied(false);
        setAnnouncement("");
      }, 2200);
    } catch {
      // Clipboard API unavailable
    }
  };

  // No backend: opens the visitor's email app with the message filled in.
  const handleSubmit = (e) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <div className="page-enter">
      <div className="visually-hidden" aria-live="polite">
        {announcement}
      </div>

      <PageHeader
        icon={MessageSquare}
        title="Contact"
        subtitle="Have an opportunity or a project in mind? Send me a message."
        onNavigate={onNavigate}
      />

      <div className="bento-shell rounded-[1.75rem] p-3 sm:p-4">
        <div className="grid gap-4 xl:grid-cols-12">
          <FaqSection className="xl:col-span-5" />

          <form
            ref={formRef}
            onSubmit={handleSubmit}
            className="bento-card min-w-0 space-y-4 p-5 sm:p-7 xl:col-span-7"
          >
            <div className="grid gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="name" className="mb-1.5 block text-xs font-medium text-ink sm:text-sm">
                  Name
                </label>
                <input
                  id="name"
                  name="name"
                  required
                  autoComplete="name"
                  value={form.name}
                  onChange={update}
                  placeholder="Your name"
                  data-error="name-error"
                  className="field-input"
                />
                <p id="name-error" className="field-error items-center gap-1.5">
                  <AlertCircle size={13} aria-hidden="true" className="shrink-0" />
                  <span>Please enter your name.</span>
                </p>
              </div>

              <div>
                <label htmlFor="email" className="mb-1.5 block text-xs font-medium text-ink sm:text-sm">
                  Email
                </label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  required
                  autoComplete="email"
                  value={form.email}
                  onChange={update}
                  placeholder="you@example.com"
                  data-error="email-error"
                  className="field-input"
                />
                <p id="email-error" className="field-error items-center gap-1.5">
                  <AlertCircle size={13} aria-hidden="true" className="shrink-0" />
                  <span>Enter an email in the format you@example.com.</span>
                </p>
              </div>
            </div>

            <div>
              <label htmlFor="message" className="mb-1.5 block text-xs font-medium text-ink sm:text-sm">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows="5"
                required
                value={form.message}
                onChange={update}
                placeholder="How can I help?"
                data-error="message-error"
                className="field-input resize-y"
              />
              <p id="message-error" className="field-error items-center gap-1.5">
                <AlertCircle size={13} aria-hidden="true" className="shrink-0" />
                <span>Please enter a message before sending.</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <p className="font-mono text-xs text-muted">Opens in your default email app</p>
              <button
                type="submit"
                className="btn-primary inline-flex cursor-pointer items-center gap-2 rounded-xl px-6 py-2.5 text-sm font-semibold hover:-translate-y-0.5"
              >
                <Send size={15} aria-hidden="true" /> Send message
              </button>
            </div>
          </form>

          <div className="grid min-w-0 gap-3 sm:grid-cols-2 md:grid-cols-3 xl:col-span-12">
            {links.map(({ label, value, href, icon: Icon, external, copyable }) => (
              <div
                key={label}
                className="bento-card group flex min-w-0 items-center justify-between gap-2.5 p-4"
              >
                <a
                  href={href}
                  {...(external ? { target: "_blank", rel: "noreferrer" } : {})}
                  className="flex min-w-0 flex-1 items-center gap-3.5"
                >
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-accent/25 bg-accent/10 text-accent transition group-hover:bg-accent/20">
                    <Icon size={18} aria-hidden="true" />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-display text-sm font-semibold text-ink">{label}</span>
                    {value && <span className="block truncate text-xs text-muted sm:text-sm">{value}</span>}
                  </span>
                </a>

                {copyable ? (
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label={copied ? "Email copied" : "Copy email address"}
                    className="inline-flex h-8 shrink-0 cursor-pointer items-center gap-1 rounded-lg border border-white/10 bg-white/[0.04] px-2.5 font-mono text-[11px] text-muted transition hover:border-accent/40 hover:text-accent"
                  >
                    {copied ? (
                      <>
                        <Check size={13} className="text-accent" aria-hidden="true" />
                        <span className="text-accent">Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy size={13} aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                ) : (
                  <ArrowUpRight
                    size={16}
                    aria-hidden="true"
                    className="mr-0.5 shrink-0 text-muted transition group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent"
                  />
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
