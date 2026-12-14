import Image from "next/image";
import { homeContent } from "@/content/home";

const AVATAR_TONES = [
  "bg-[#E8E8EC] text-[#0C0C10]",
  "bg-[#ECFDF5] text-[#047857]",
  "bg-[#0C0C10] text-[#FFFFFF]",
];

export function Hero() {
  return (
    <section className="bg-[var(--white)] pt-12 pb-10">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2">
        <div className="flex min-w-0 flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 rounded-full bg-[var(--emerald-tint)] px-3.5 py-1.5 text-[14px] font-semibold text-[var(--emerald-action)]">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[var(--emerald)]"
              aria-hidden="true"
            />
            <span>{homeContent.hero.pill}</span>
          </div>

          <h1 className="type-h1 text-[var(--ink)]">
            {homeContent.hero.headlineStart}{" "}
            <span className="text-[var(--emerald-head)]">
              {homeContent.hero.headlineHighlight}
            </span>
          </h1>

          <p className="type-lead max-w-[520px] text-[var(--body)]">
            {homeContent.hero.lead}
          </p>

          <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row sm:items-center sm:gap-4">
            <a
              href={homeContent.hero.primaryCta.href}
              className="btn-primary w-full sm:w-auto"
            >
              {homeContent.hero.primaryCta.label}
            </a>
            <a
              href={homeContent.hero.secondaryCta.href}
              className="btn-secondary w-full sm:w-auto"
            >
              {homeContent.hero.secondaryCta.label}
            </a>
          </div>

          <div className="flex flex-wrap items-center gap-4 pt-1">
            <div className="flex -space-x-3" aria-hidden="true">
              {AVATAR_TONES.map((tone, idx) => (
                <span
                  key={idx}
                  className={`inline-flex h-11 w-11 items-center justify-center rounded-full border-2 border-[var(--white)] text-[13px] font-bold ${tone}`}
                >
                  0{idx + 1}
                </span>
              ))}
            </div>

            <div className="flex flex-col gap-0.5">
              <div
                className="flex items-center gap-1 text-[var(--emerald-action)]"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.446a1 1 0 00-1.175 0l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                  </svg>
                ))}
              </div>
              <p className="text-[14px] font-medium text-[var(--muted)]">
                {homeContent.hero.proof}
              </p>
            </div>
          </div>
        </div>

        <div className="min-w-0">
          <Image
            src="/images/hero-dashboard.svg"
            alt="Marketing performance dashboard showing SEO, PPC, and GEO growth metrics"
            width={576}
            height={460}
            priority
            className="h-auto w-full rounded-[24px] border border-[var(--line)]"
          />
        </div>
      </div>
    </section>
  );
}
