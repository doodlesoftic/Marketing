import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

const STEP_BULLETS: Record<string, string[]> = {
  "STEP 01": [
    "Technical SEO & GEO crawl",
    "Ad account & funnel audit",
    "Competitor citation benchmark",
  ],
  "STEP 02": [
    "90-day growth roadmap",
    "Channel & budget allocation",
    "Schema & content architecture",
  ],
  "STEP 03": [
    "Campaigns & tracking live",
    "Answer-ready pages shipped",
    "Conversion rate optimization",
  ],
  "STEP 04": [
    "Weekly revenue attribution",
    "AI visibility expansion",
    "Continuous A/B testing",
  ],
};

export function Process() {
  return (
    <section className="bg-[var(--white)] py-12 md:py-24">
      <Reveal className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[660px]">
            <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--emerald-action)]">
              How we work
            </p>
            <h2 className="text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
              {homeContent.process.headline}
            </h2>
          </div>
          <p className="max-w-[420px] text-[17px] leading-[1.6] text-[#4B5563]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do
            eiusmod tempor incididunt ut labore.
          </p>
        </div>

        <ol className="mt-12 grid grid-cols-1 items-stretch overflow-hidden rounded-[24px] border border-[#E5E7EB] sm:grid-cols-2 lg:grid-cols-4">
          {homeContent.process.steps.map((item, idx) => {
            const isTint = idx === 1;
            const isGreen = idx === 2;
            const isDark = idx === 3;
            const bullets = STEP_BULLETS[item.step] ?? [];

            return (
              <li
                key={item.step}
                className={`group relative flex flex-col p-8 transition-transform duration-200 lg:min-h-[400px] ${
                  isTint
                    ? "bg-[#EAF8F0] text-[var(--ink)]"
                    : isGreen
                    ? "bg-[#1B6B4A] text-[var(--white)]"
                    : isDark
                    ? "bg-[#0F1112] text-[var(--white)]"
                    : "bg-[#FFFFFF] text-[var(--ink)]"
                } ${
                  idx > 0
                    ? "border-t border-[#E5E7EB] sm:border-t-0 lg:border-l"
                    : ""
                } ${isDark || isGreen ? "border-white/10" : ""}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`inline-flex rounded-full px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] ${
                      isGreen
                        ? "bg-white/15 text-[var(--white)]"
                        : isDark
                        ? "bg-[var(--emerald)]/15 text-[var(--emerald)]"
                        : "bg-[var(--emerald-tint)] text-[var(--emerald-action)]"
                    }`}
                  >
                    {item.step}
                  </span>
                  <span
                    aria-hidden="true"
                    className={`text-[20px] font-bold ${
                      isGreen
                        ? "text-[#6EE7A8]"
                        : isDark
                        ? "text-[var(--emerald)]"
                        : "text-[var(--emerald-action)]"
                    }`}
                  >
                    {idx < 3 ? "→" : "✓"}
                  </span>
                </div>

                <h3
                  className={`mt-5 text-[24px] font-bold leading-[1.25] transition-transform duration-200 group-hover:-translate-y-0.5 ${
                    isGreen || isDark ? "text-[var(--white)]" : "text-[var(--ink)]"
                  }`}
                >
                  {item.title}
                </h3>

                <p
                  className={`mt-2 min-h-[72px] text-[15px] leading-[1.6] ${
                    isGreen
                      ? "text-white/85"
                      : isDark
                      ? "text-[#A7B0AB]"
                      : "text-[var(--body)]"
                  }`}
                >
                  {item.description}
                </p>

                <ul className="mt-auto flex flex-col gap-3 border-t border-current/15 pt-5">
                  {bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className={`flex items-start gap-2.5 text-[14px] font-medium leading-[1.5] ${
                        isGreen
                          ? "text-[var(--white)]"
                          : isDark
                          ? "text-[#E5E7EB]"
                          : "text-[var(--body)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`mt-2 h-1.5 w-1.5 shrink-0 rounded-full ${
                          isGreen
                            ? "bg-[#6EE7A8]"
                            : isDark
                            ? "bg-[var(--emerald)]"
                            : "bg-[var(--emerald-action)]"
                        }`}
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ol>

        <div className="mt-10 flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <p className="text-[16px] font-medium text-[#4B5563]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
          <a
            href="#audit"
            className="group inline-flex h-[52px] shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-r from-[#1B6B4A] to-[#22A366] px-7 text-[16px] font-bold text-[var(--white)] shadow-[0_4px_14px_rgba(27,107,74,0.28)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(27,107,74,0.36)]"
          >
            <span>Start with a free audit</span>
            <span
              aria-hidden="true"
              className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1"
            >
              →
            </span>
          </a>
        </div>
      </Reveal>
    </section>
  );
}
