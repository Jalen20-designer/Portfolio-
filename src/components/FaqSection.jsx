import { useId, useState } from "react";
import { ChevronRight, HelpCircle } from "lucide-react";

// Edit your Contact page FAQ questions and answers here.
const faqs = [
  {
    question: "What's the fastest way to reach you?",
    answer:
      "Email is the fastest. You can also message me on LinkedIn, or use the form above, which opens your email app with the message filled in.",
  },
  {
    question: "Are you currently open to opportunities?",
    answer:
      "Yes. I'm open to internships, junior roles, freelance projects, and collaborations in web and mobile development.",
  },
  {
    question: "What kinds of projects do you work on?",
    answer:
      "Fullstack web apps, mobile apps, and UI/UX design. Recent work includes Mylestone, a mobile progress tracker built with Supabase and a REST API.",
  },
  {
    question: "What should I include in my message?",
    answer:
      "Who you are, what you're building or hiring for, your timeline, and any links. A short, specific message helps me reply faster.",
  },
];

export default function FaqSection({ className = "" }) {
  // All items start collapsed by default; only one item can be open at a time.
  const [openIndex, setOpenIndex] = useState(null);
  const baseId = useId();

  const handleToggle = (index) => {
    setOpenIndex((prev) => (prev === index ? null : index));
  };

  return (
    <section
      aria-labelledby={`${baseId}-heading`}
      className={`bento-card flex min-w-0 flex-col p-4 sm:p-6 ${className}`.trim()}
    >
      {/* Section Header */}
      <div className="mb-4 flex items-center gap-2.5">
        <span className="bento-badge !h-8 !w-8 !rounded-xl" aria-hidden="true">
          <HelpCircle size={15} />
        </span>
        <div>
          <h2
            id={`${baseId}-heading`}
            className="font-display text-base font-semibold tracking-tight text-ink"
          >
            Frequently Asked Questions
          </h2>
          <p className="text-xs text-muted">Quick answers before you reach out</p>
        </div>
      </div>

      {/* 1-column on mobile and inside xl left column, 2-column on md-lg */}
      <div className="grid grid-cols-1 items-start gap-2.5 md:grid-cols-2 xl:grid-cols-1">
        {faqs.map(({ question, answer }, index) => {
          const isOpen = openIndex === index;
          const buttonId = `${baseId}-btn-${index}`;
          const panelId = `${baseId}-panel-${index}`;

          return (
            <div
              key={question}
              data-open={isOpen ? "true" : "false"}
              className="faq-item overflow-hidden rounded-2xl"
            >
              <h3>
                <button
                  id={buttonId}
                  type="button"
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  onClick={() => handleToggle(index)}
                  className="flex w-full cursor-pointer items-center gap-2.5 px-4 py-3.5 text-left font-display text-sm font-semibold leading-snug text-ink motion-safe:transition-colors motion-safe:duration-200 motion-reduce:transition-none hover:text-accent focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-accent"
                >
                  <ChevronRight
                    size={16}
                    aria-hidden="true"
                    className={`shrink-0 text-accent motion-safe:transition-transform motion-safe:duration-200 motion-reduce:transition-none ${
                      isOpen ? "rotate-90" : "rotate-0"
                    }`}
                  />
                  <span className="min-w-0 flex-1">{question}</span>
                </button>
              </h3>

              {/* Smooth grid-row height transition (instant under prefers-reduced-motion) */}
              <div
                id={panelId}
                role="region"
                aria-labelledby={buttonId}
                aria-hidden={!isOpen}
                className={`grid motion-safe:transition-[grid-template-rows,opacity] motion-safe:duration-300 motion-safe:ease-out motion-reduce:transition-none ${
                  isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                }`}
              >
                <div className="overflow-hidden">
                  <p className="px-4 pb-4 pl-[2.625rem] text-xs leading-relaxed text-muted sm:text-[13px]">
                    {answer}
                  </p>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
