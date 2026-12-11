import Reveal from "./Reveal.jsx";

// Shared wrapper: consistent spacing, id for nav links, monospace index, and animated heading.
export default function Section({ id, index, title, subtitle, children }) {
  return (
    <section id={id} className="relative mx-auto max-w-6xl px-5 py-20 sm:px-8 sm:py-24">
      <Reveal>
        {index && (
          <p className="mb-3 inline-flex items-center gap-2 font-mono text-xs font-medium uppercase tracking-[0.22em] text-accent">
            <span>{index}</span>
            <span className="h-px w-6 bg-accent/40" aria-hidden="true" />
          </p>
        )}
        <h2 className="font-display text-3xl font-bold tracking-[-0.025em] text-ink sm:text-4xl lg:text-[2.65rem]">
          {title.split(" ").map((word, i) => (
            <span key={i} className="word-mask mr-[0.25em]">
              <span className="word" style={{ "--i": i }}>
                {word}
              </span>
            </span>
          ))}
        </h2>
        <span className="heading-bar" aria-hidden="true" />
        {subtitle && (
          <p className="subtitle-in mt-4 max-w-2xl text-base leading-relaxed text-muted">
            {subtitle}
          </p>
        )}
      </Reveal>
      <div className="mt-11">{children}</div>
    </section>
  );
}
