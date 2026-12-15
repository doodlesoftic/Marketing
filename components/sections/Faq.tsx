import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Faq() {
  return (
    <section
      id="faq"
      className="relative overflow-hidden bg-[var(--white)] py-14 md:py-20"
    >
      {/* Subtle emerald gradient blobs in background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-96 w-96 rounded-full bg-[var(--emerald)] opacity-10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-96 w-96 rounded-full bg-[var(--emerald-action)] opacity-10 blur-3xl"
      />

      <Reveal className="container-page relative z-10">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="type-eyebrow mb-3 text-[var(--emerald-action)]">FAQ</p>
          <h2 className="type-h2 text-[var(--ink)]">
            {homeContent.faq.headline}
          </h2>
          <p className="type-body mt-3 text-[var(--body)]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[0.85fr_1.5fr]">
          {/* Left: Gradient support card (sticky on desktop) */}
          <div className="flex flex-col items-center rounded-[16px] bg-gradient-to-br from-[var(--ink)] via-[#064E3B] to-[var(--emerald-action)] p-8 text-center text-[var(--white)] shadow-[0_24px_60px_rgba(12,12,16,0.14)] lg:sticky lg:top-28">
            <span
              aria-hidden="true"
              className="inline-flex h-16 w-16 items-center justify-center rounded-full bg-[var(--white)]/15 text-[var(--white)]"
            >
              <svg
                width="30"
                height="30"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M21 15a2 2 0 01-2 2H7l-4 4V5a2 2 0 012-2h14a2 2 0 012 2z" />
                <path d="M9.09 9a3 3 0 015.83 1c0 2-3 3-3 3" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </span>

            <h3 className="mt-6 text-[24px] font-extrabold leading-[1.3] text-[var(--white)]">
              Do you have more questions?
            </h3>
            <p className="mt-3 text-[15px] leading-[1.6] text-[#ECFDF5]/90">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim ad
              minim veniam, quis nostrud.
            </p>

            <a
              href="#audit"
              className="mt-7 inline-flex h-12 w-full items-center justify-center rounded-[10px] bg-[var(--white)] px-6 text-[15px] font-bold text-[var(--ink)] transition-colors duration-200 hover:bg-[var(--emerald-tint)]"
            >
              Get free audit →
            </a>
          </div>

          {/* Right: Accordions */}
          <div className="flex min-w-0 flex-col gap-3">
            {homeContent.faq.items.map((item, idx) => (
              <details
                key={item.question}
                open={idx === 0}
                className="group rounded-[16px] border border-[var(--line)] bg-[var(--white)] p-6 transition-colors duration-200 open:border-[var(--emerald)]/40 open:bg-[var(--emerald-tint)]"
              >
                <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-bold text-[var(--ink)] [&::-webkit-details-marker]:hidden">
                  <span>{item.question}</span>
                  <span
                    aria-hidden="true"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[22px] font-medium text-[var(--emerald-action)] transition-transform duration-200 group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="mt-3 text-[15px] leading-[1.65] text-[var(--body)]">
                  {item.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
