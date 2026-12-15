import Image from "next/image";
import { homeContent } from "@/content/home";

const TRUST_LOGOS = [
  { src: "/images/trust-logo-1.png", alt: "Partner logo 1" },
  { src: "/images/trust-logo-2.png", alt: "Partner logo 2" },
  { src: "/images/trust-logo-3.png", alt: "Partner logo 3" },
  { src: "/images/trust-logo-4.png", alt: "Partner logo 4" },
  { src: "/images/trust-logo-5.png", alt: "Partner logo 5" },
  { src: "/images/trust-logo-6.png", alt: "Partner logo 6" },
];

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
  const loopLogos = [...TRUST_LOGOS, ...TRUST_LOGOS];
  const loopCountries = [...COUNTRIES, ...COUNTRIES, ...COUNTRIES, ...COUNTRIES];

  return (
    <section className="relative z-20 -mt-6 rounded-t-[32px] border-b border-[var(--line)] bg-[var(--white)]">
      {/* Row 1: Trusted by lorem teams */}
      <div className="py-7">
        <div className="container-page flex flex-col items-start justify-between gap-5 md:flex-row md:items-center">
          <p className="shrink-0 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--muted)]">
            {homeContent.trustStrip.label}
          </p>

          {/* Desktop / tablet row */}
          <div className="hidden flex-wrap items-center justify-between gap-x-8 gap-y-4 md:flex md:flex-1 md:justify-end">
            {TRUST_LOGOS.map((logo) => (
              <div
                key={logo.src}
                className="opacity-60 grayscale transition-[opacity,filter] duration-200 hover:opacity-100 hover:grayscale-0"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={120}
                  height={24}
                  className="h-6 w-auto object-contain"
                />
              </div>
            ))}
          </div>
        </div>

        {/* Mobile slider */}
        <div className="relative mt-4 w-full overflow-hidden md:hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-[var(--white)] to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-[var(--white)] to-transparent"
          />
          <div className="animate-marquee-ltr items-center gap-8 px-4">
            {loopLogos.map((logo, idx) => (
              <div
                key={`${logo.src}-${idx}`}
                className="shrink-0 opacity-75 grayscale"
              >
                <Image
                  src={logo.src}
                  alt={logo.alt}
                  width={120}
                  height={32}
                  className="h-7 w-auto object-contain"
                />
              </div>
            ))}
          </div>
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
                  className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--mist)] text-[18px] leading-none"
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
