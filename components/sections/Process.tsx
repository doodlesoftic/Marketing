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
    "Conversion rate optimisation",
  ],
  "STEP 04": [
    "Weekly revenue attribution",
    "AI visibility expansion",
    "Continuous A/B testing",
  ],
};

export function Process() {
  return (
    <section className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page">
        <div className="max-w-[660px]">
          <p className="type-eyebrow mb-3 text-[var(--emerald-action)]">
            How we work
          </p>
          <h2 className="type-h2 text-[var(--ink)]">
            {homeContent.process.headline}
          </h2>
        </div>

        <ol className="mt-12 grid grid-cols-1 overflow-hidden rounded-[24px] border border-[var(--line)] sm:grid-cols-2 lg:grid-cols-4">
          {homeContent.process.steps.map((item, idx) => {
            const isEmerald = idx === 1;
            const isDark = idx === 2;
            const bullets = STEP_BULLETS[item.step] ?? [];

            return (
              <li
                key={item.step}
                className={`relative flex flex-col justify-between p-7 md:p-8 ${
                  isEmerald
                    ? "bg-[var(--emerald-action)] text-[var(--white)]"
                    : isDark
                    ? "bg-[var(--ink)] text-[var(--white)]"
                    : "bg-[var(--white)] text-[var(--ink)]"
                } ${
                  idx > 0
                    ? "border-t border-[var(--line)] lg:border-t-0 lg:border-l"
                    : ""
                } ${isDark || isEmerald ? "border-[#2A2A33]/30" : ""}`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-[11px] font-bold tracking-[0.08em] ${
                        isEmerald
                          ? "bg-[var(--white)]/15 text-[var(--white)]"
                          : isDark
                          ? "bg-[var(--emerald)]/15 text-[var(--emerald)]"
                          : "bg-[var(--emerald-tint)] text-[var(--emerald-action)]"
                      }`}
                    >
                      {item.step}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`h-2.5 w-2.5 rounded-full ${
                        isEmerald
                          ? "bg-[var(--white)]"
                          : isDark
                          ? "bg-[var(--emerald)]"
                          : "bg-[var(--emerald-action)]"
                      }`}
                    />
                  </div>

                  <h3
                    className={`type-h3 mt-5 ${
                      isEmerald || isDark
                        ? "text-[var(--white)]"
                        : "text-[var(--ink)]"
                    }`}
                  >
                    {item.title}
                  </h3>

                  <p
                    className={`mt-2 text-[15px] leading-[1.6] ${
                      isEmerald
                        ? "text-[#ECFDF5]"
                        : isDark
                        ? "text-[#D1D1D9]"
                        : "text-[var(--body)]"
                    }`}
                  >
                    {item.description}
                  </p>
                </div>

                <ul className="mt-6 flex flex-col gap-2.5 border-t border-current/15 pt-5">
                  {bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className={`flex items-center gap-2.5 text-[14px] font-medium ${
                        isEmerald
                          ? "text-[var(--white)]"
                          : isDark
                          ? "text-[#D1D1D9]"
                          : "text-[var(--body)]"
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`h-1.5 w-1.5 shrink-0 rounded-full ${
                          isEmerald
                            ? "bg-[var(--white)]"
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
      </Reveal>
    </section>
  );
}
