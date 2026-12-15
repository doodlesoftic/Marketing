"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Faq() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const items = homeContent.faq.items;

  function handleKeyDown(e: React.KeyboardEvent, idx: number) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      setOpenIndex((idx + 1) % items.length);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      setOpenIndex((idx - 1 + items.length) % items.length);
    }
  }

  return (
    <section
      id="faq"
      className="relative bg-[var(--white)] py-12 md:py-24"
    >
      {/* Subtle emerald gradient blobs */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-0 h-96 w-96 rounded-full bg-[var(--emerald)] opacity-[0.07] blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-0 h-96 w-96 rounded-full bg-[var(--emerald-action)] opacity-[0.07] blur-3xl"
      />

      <Reveal className="container-page relative z-10">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--emerald-action)]">
            FAQ
          </p>
          <h2 className="text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
            {homeContent.faq.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[17px] leading-[1.6] text-[#4B5563]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Side card: bottom on mobile, horizontal above on tablet, sticky left 4 cols on desktop */}
          <div className="order-2 flex flex-col items-center rounded-[24px] bg-gradient-to-br from-[#0F1112] to-[#1B6B4A] p-8 text-center text-[var(--white)] shadow-[0_24px_60px_rgba(12,12,16,0.14)] md:order-1 md:flex-row md:items-center md:justify-between md:text-left lg:sticky lg:top-24 lg:col-span-4 lg:flex-col lg:items-center lg:text-center">
            <div className="flex flex-col items-center md:flex-row md:items-center md:gap-5 lg:flex-col">
              <span
                aria-hidden="true"
                className="inline-flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-white/15 text-[var(--white)]"
              >
                <svg
                  width="28"
                  height="28"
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

              <div>
                <h3 className="mt-5 text-[24px] font-bold leading-[1.25] text-[var(--white)] md:mt-0 lg:mt-6">
                  Do you have more questions?
                </h3>
                <p className="mt-2.5 text-[15px] leading-[1.6] text-white/80">
                  Lorem ipsum dolor sit amet, consectetur adipiscing elit. Ut enim
                  ad minim veniam, quis nostrud.
                </p>
              </div>
            </div>

            <div className="mt-6 w-full md:mt-0 md:w-auto md:shrink-0 lg:mt-7 lg:w-full">
              <a
                href="#audit"
                className="inline-flex h-[52px] w-full items-center justify-center rounded-[10px] bg-[var(--white)] px-6 text-[15px] font-bold text-[#0F1112] transition-colors duration-200 hover:bg-[#EAF8F0] md:w-auto lg:w-full"
              >
                Get free audit →
              </a>
              <p className="mt-3 text-[14px] text-white/75">
                Or email us at {homeContent.ctaForm.email}
              </p>
            </div>
          </div>

          {/* Accordion: 8 cols on desktop */}
          <div className="order-1 flex min-w-0 flex-col gap-3 md:order-2 lg:col-span-8">
            {items.map((item, idx) => {
              const isOpen = openIndex === idx;
              const panelId = `faq-panel-${idx}`;
              const headingId = `faq-heading-${idx}`;

              return (
                <div
                  key={item.question}
                  className={`rounded-[16px] px-6 py-5 transition-colors duration-200 ${
                    isOpen
                      ? "border border-[rgba(34,163,102,0.45)] border-l-[3px] border-l-[var(--emerald-action)] bg-[#EAF8F0]"
                      : "border border-[#E5E7EB] bg-[var(--white)]"
                  }`}
                >
                  <h3 id={headingId} className="m-0">
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                      onKeyDown={(e) => handleKeyDown(e, idx)}
                      className="flex min-h-[44px] w-full items-center justify-between gap-4 text-left text-[17px] font-semibold text-[#111111] focus-visible:rounded-[8px] focus-visible:shadow-[0_0_0_3px_rgba(34,197,94,0.35)] focus-visible:outline-none"
                    >
                      <span>{item.question}</span>
                      <span
                        aria-hidden="true"
                        className={`inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full text-[16px] font-bold transition-colors duration-200 ${
                          isOpen
                            ? "bg-[#1B6B4A] text-[var(--white)]"
                            : "bg-[#EAF8F0] text-[#1B6B4A]"
                        }`}
                      >
                        {isOpen ? "−" : "+"}
                      </span>
                    </button>
                  </h3>

                  {isOpen && (
                    <div
                      id={panelId}
                      role="region"
                      aria-labelledby={headingId}
                      className="mt-3 max-w-[640px] text-[16px] leading-[1.65] text-[#4B5563]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
