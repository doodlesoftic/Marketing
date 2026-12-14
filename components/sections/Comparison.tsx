import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Comparison() {
  return (
    <section className="bg-[var(--ink)] py-14 text-[var(--white)] md:py-20">
      <Reveal className="container-page">
        <div className="mx-auto max-w-[1008px]">
          <div className="mx-auto max-w-[680px] text-center">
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

          <div className="mt-12 grid grid-cols-1 overflow-hidden rounded-[24px] border border-[#2A2A33] shadow-[0_24px_60px_rgba(0,0,0,0.4)] lg:grid-cols-[1fr_1.3fr]">
            {/* Left: Dark muted panel */}
            <div className="bg-[#14141B] p-7 md:p-9">
              <h3 className="text-[20px] font-extrabold text-[#D1D1D9]">
                {homeContent.comparison.leftTitle}
              </h3>
              <ul className="mt-6 flex flex-col gap-4">
                {homeContent.comparison.leftItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 text-[16px] leading-[1.55] text-[#A1A1AA]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#2A2A33] text-[12px] font-bold text-[#A1A1AA]"
                    >
                      ✕
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Right: Elevated white panel */}
            <div className="bg-[var(--white)] p-7 text-[var(--ink)] md:p-9">
              <h3 className="text-[20px] font-extrabold text-[var(--ink)]">
                {homeContent.comparison.rightTitle}
              </h3>
              <ul className="mt-6 flex flex-col gap-4">
                {homeContent.comparison.rightItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3.5 text-[16px] font-semibold leading-[1.55] text-[var(--ink)]"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-0.5 inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[var(--emerald-tint)] text-[12px] font-extrabold text-[var(--emerald-action)]"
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
