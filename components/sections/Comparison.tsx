import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Comparison() {
  return (
    <section className="relative overflow-hidden bg-[#0F1112] py-12 text-[var(--white)] md:py-24">
      {/* Left and bottom-right ambient emerald glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[var(--emerald)] opacity-10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -bottom-24 h-80 w-80 rounded-full bg-[var(--emerald)] opacity-10 blur-3xl"
      />

      <Reveal className="container-page relative z-10">
        <div className="mx-auto max-w-[1000px]">
          <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
            <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[var(--emerald)]/50 bg-[var(--emerald)]/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--emerald)]">
              <svg
                width="14"
                height="14"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M18 20V10M12 20V4M6 20v-6" />
              </svg>
              Comparison
            </span>

            <h2 className="text-[clamp(36px,4.5vw,56px)] font-extrabold leading-[1.1] tracking-[-0.02em] text-[var(--white)]">
              <span className="block">{homeContent.comparison.headlineLine1}</span>
              <span className="block text-[var(--emerald)]">
                {homeContent.comparison.headlineLine2}
              </span>
            </h2>

            <p className="mt-4 max-w-[560px] text-[17px] leading-[1.6] text-[#A7B0AB]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div className="relative mt-14 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2 lg:gap-12">
            {/* Desktop centred VS badge */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:flex absolute top-1/2 left-1/2 z-20 h-14 w-14 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[#22A366] bg-[#0F1112] text-[14px] font-bold tracking-[0.06em] text-[var(--white)] shadow-[0_0_0_8px_rgba(34,197,94,0.12)]"
            >
              VS
            </div>

            {/* Left: Typical agency (dark) */}
            <div className="flex flex-col rounded-[24px] border border-white/[0.08] bg-[#15181A] p-8">
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-white/[0.08] text-[#B4BCB7]"
                >
                  <svg
                    width="18"
                    height="18"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M3 21h18M5 21V7l8-4v18M19 21V11l-6-4M9 9v.01M9 12v.01M9 15v.01M9 18v.01" />
                  </svg>
                </span>
                <h3 className="text-[20px] font-extrabold text-[var(--white)]">
                  {homeContent.comparison.leftTitle}
                </h3>
              </div>

              <ul className="mt-6 divide-y divide-white/[0.07]">
                {homeContent.comparison.leftItems.map((item) => (
                  <li
                    key={item}
                    className="flex min-h-[54px] items-center gap-3.5 py-3 text-[16px] text-[#B4BCB7]"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[rgba(239,68,68,0.15)] text-[11px] font-bold text-[#F87171]"
                    >
                      ✕
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Mobile horizontal VS divider */}
            <div className="flex items-center gap-4 lg:hidden" aria-hidden="true">
              <span className="h-px flex-1 bg-white/10" />
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[#22A366] bg-[#0F1112] text-[13px] font-bold text-[var(--white)]">
                VS
              </span>
              <span className="h-px flex-1 bg-white/10" />
            </div>

            {/* Right: Our approach (white + emerald border) */}
            <div className="flex flex-col rounded-[24px] border-2 border-[#22A366] bg-[var(--white)] p-8 text-[#111111] shadow-[0_24px_60px_rgba(34,197,94,0.18)] lg:scale-[1.02]">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--emerald-tint)] text-[#1B6B4A]"
                  >
                    <svg
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
                    </svg>
                  </span>
                  <h3 className="text-[20px] font-extrabold text-[#111111]">
                    {homeContent.comparison.rightTitle}
                  </h3>
                </div>

                <span className="rounded-full bg-[#1B6B4A] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--white)]">
                  REVENUE FOCUSED
                </span>
              </div>

              <ul className="mt-6 divide-y divide-[var(--line)]">
                {homeContent.comparison.rightItems.map((item) => (
                  <li
                    key={item}
                    className="flex min-h-[54px] items-center gap-3.5 py-3 text-[16px] font-medium text-[#111111]"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-[22px] w-[22px] shrink-0 items-center justify-center rounded-full bg-[#1B6B4A] text-[11px] font-extrabold text-[var(--white)]"
                    >
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-12 flex flex-col items-center gap-4 text-center">
            <p className="text-[16px] font-medium text-[#C9CFCB]">
              Average client revenue lift:{" "}
              <span className="font-bold text-[var(--emerald)]">0.0x</span>
            </p>
            <a
              href="#audit"
              className="group inline-flex h-[52px] items-center justify-center rounded-[10px] bg-gradient-to-r from-[#1B6B4A] to-[#22A366] px-7 text-[16px] font-bold text-[var(--white)] shadow-[0_4px_14px_rgba(27,107,74,0.28)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(27,107,74,0.36)]"
            >
              <span>Get your free audit</span>
              <span
                aria-hidden="true"
                className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
