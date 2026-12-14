import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Comparison() {
  return (
    <section className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page">
        <div className="mx-auto max-w-[1008px]">
          <h2 className="type-h2 text-center text-[var(--ink)]">
            <span className="block">{homeContent.comparison.headlineLine1}</span>
            <span className="block text-[var(--emerald-head)]">
              {homeContent.comparison.headlineLine2}
            </span>
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-6 lg:grid-cols-[1fr_1.3fr]">
            <div className="rounded-[20px] border border-[var(--line)] bg-[var(--white)] p-7 md:p-8">
              <h3 className="type-h3 text-[var(--muted)]">
                {homeContent.comparison.leftTitle}
              </h3>
              <ul className="mt-6 divide-y divide-[var(--line)]">
                {homeContent.comparison.leftItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 py-3.5 text-[16px] text-[var(--muted)]"
                  >
                    <span aria-hidden="true" className="font-bold text-[var(--muted)]">
                      ✕
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-[20px] bg-[var(--ink)] p-7 text-[var(--white)] md:p-8">
              <h3 className="type-h3 text-[var(--white)]">
                {homeContent.comparison.rightTitle}
              </h3>
              <ul className="mt-6 divide-y divide-[#2A2A33]">
                {homeContent.comparison.rightItems.map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-3 py-3.5 text-[16px] font-medium text-[var(--white)]"
                  >
                    <span aria-hidden="true" className="font-bold text-[var(--emerald)]">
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
