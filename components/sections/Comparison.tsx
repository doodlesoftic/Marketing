import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Comparison() {
  return (
    <section className="relative overflow-hidden bg-[var(--ink)] py-16 text-[var(--white)] md:py-24">
      {/* Subtle emerald corner accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -left-28 h-80 w-80 rounded-full bg-[var(--emerald)] opacity-10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-28 -bottom-28 h-80 w-80 rounded-full bg-[var(--emerald)] opacity-10 blur-3xl"
      />

      <Reveal className="container-page relative z-10">
        <div className="mx-auto max-w-[1008px]">
          <div className="mx-auto flex max-w-[680px] flex-col items-center text-center">
            <span className="mb-4 inline-flex items-center gap-2 rounded-full border border-[var(--emerald)]/50 bg-[var(--emerald)]/10 px-4 py-1.5 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--emerald)]">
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

            <h2 className="type-h2 text-[var(--white)]">
              <span className="block">{homeContent.comparison.headlineLine1}</span>
              <span className="block text-[var(--emerald)]">
                {homeContent.comparison.headlineLine2}
              </span>
            </h2>

            <p className="type-body mt-4 text-[#D1D1D9]">
              Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
              eiusmod tempor incididunt ut labore et dolore magna aliqua.
            </p>
          </div>

          <div className="relative mt-12 grid grid-cols-1 gap-6 lg:grid-cols-2 lg:gap-8">
            {/* Centred VS badge */}
            <div
              aria-hidden="true"
              className="pointer-events-none hidden lg:flex absolute top-1/2 left-1/2 z-20 h-12 w-12 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border-2 border-[var(--emerald)] bg-[var(--ink)] text-[13px] font-extrabold tracking-[0.06em] text-[var(--white)] shadow-[0_0_24px_rgba(16,185,129,0.35)]"
            >
              VS
            </div>

            {/* Left: Typical agency (dark) */}
            <div className="rounded-[20px] border border-[#2A2A33] bg-[#14141B] p-7 md:p-8">
              <div className="flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[#2A2A33] text-[#D1D1D9]"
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

              <ul className="mt-6 divide-y divide-[#2A2A33]">
                {homeContent.comparison.leftItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3.5 py-3.5 text-[15px] text-[#D1D1D9]"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2A2A33] text-[11px] font-bold text-[#A1A1AA]"
                    >
                      ✕
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Our approach (white + emerald border) */}
            <div className="rounded-[20px] border-2 border-[var(--emerald)] bg-[var(--white)] p-7 text-[var(--ink)] shadow-[0_0_40px_rgba(16,185,129,0.18)] md:p-8">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-[10px] bg-[var(--emerald-tint)] text-[var(--emerald-action)]"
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
                  <h3 className="text-[20px] font-extrabold text-[var(--ink)]">
                    {homeContent.comparison.rightTitle}
                  </h3>
                </div>

                <span className="rounded-full bg-[var(--emerald-action)] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--white)]">
                  Revenue Focused
                </span>
              </div>

              <ul className="mt-6 divide-y divide-[var(--line)]">
                {homeContent.comparison.rightItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3.5 py-3.5 text-[15px] font-semibold text-[var(--ink)]"
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--emerald-tint)] text-[11px] font-extrabold text-[var(--emerald-action)]"
                    >
                      ✓
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
