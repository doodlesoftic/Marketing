import { homeContent } from "@/content/home";

const COUNTRIES = [
  { flag: "🇺🇸", label: "Lorem US" },
  { flag: "🇬🇧", label: "Ipsum UK" },
  { flag: "🇨🇦", label: "Dolor CA" },
  { flag: "🇦🇺", label: "Amet AU" },
  { flag: "🇩🇪", label: "Elit DE" },
  { flag: "🇫🇷", label: "Tempor FR" },
  { flag: "🇯🇵", label: "Magna JP" },
  { flag: "🇸🇬", label: "Aliqua SG" },
  { flag: "🇳🇱", label: "Veniam NL" },
  { flag: "🇦🇪", label: "Quis AE" },
  { flag: "🇮🇳", label: "Laboris IN" },
  { flag: "🇧🇷", label: "Consectetur BR" },
];

export function TrustStrip() {
  const loopCountries = [...COUNTRIES, ...COUNTRIES, ...COUNTRIES, ...COUNTRIES];

  return (
    <section className="border-y border-[var(--line)] bg-[var(--white)]">
      {/* Row 1: Trusted by lorem teams with dummy logo marks */}
      <div className="container-page flex flex-col items-start justify-between gap-5 py-7 md:flex-row md:items-center">
        <p className="shrink-0 text-[13px] font-bold uppercase tracking-[0.1em] text-[var(--muted)]">
          {homeContent.trustStrip.label}
        </p>

        <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
          {homeContent.trustStrip.logos.map((logo, idx) => (
            <div
              key={logo}
              className="inline-flex items-center gap-2.5 text-[var(--muted)] opacity-80 transition-opacity duration-200 hover:opacity-100"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-6 w-6 items-center justify-center rounded-[6px] border border-[var(--line)] bg-[var(--mist)] text-[var(--ink)]"
              >
                <svg
                  width="12"
                  height="12"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                >
                  {idx % 3 === 0 ? (
                    <rect x="2" y="2" width="12" height="12" rx="2" />
                  ) : idx % 3 === 1 ? (
                    <circle cx="8" cy="8" r="6" />
                  ) : (
                    <path d="M8 2L14 14H2L8 2Z" />
                  )}
                </svg>
              </span>
              <span className="text-[14px] font-extrabold tracking-[0.08em] text-[var(--ink)]">
                {logo}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Clients we serve — infinite loop slider with square stroke capsules & circular flags */}
      <div className="border-t border-[var(--line)] py-4">
        <div className="container-page mb-3 flex items-center gap-3">
          <span className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--emerald-action)]">
            Clients we serve
          </span>
          <span className="h-px flex-1 bg-[var(--line)]" aria-hidden="true" />
        </div>

        <div className="relative w-full overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--white)] to-transparent sm:w-20"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--white)] to-transparent sm:w-20"
          />

          <div className="animate-marquee-ltr gap-3 px-3">
            {loopCountries.map((country, idx) => (
              <div
                key={`${country.label}-${idx}`}
                className="inline-flex shrink-0 items-center gap-2.5 rounded-none border border-[var(--line)] bg-[var(--white)] px-4 py-2 text-[14px] font-semibold text-[var(--ink)]"
              >
                <span
                  aria-hidden="true"
                  className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--mist)] text-[13px] leading-none"
                >
                  {country.flag}
                </span>
                <span>{country.label}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
