import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function GeoSpotlight() {
  return (
    <section id="geo" className="bg-[var(--ink)] py-14 text-[var(--white)] md:py-20">
      <Reveal className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <div className="min-w-0">
          <Image
            src={homeContent.geoSpotlight.image}
            alt="Generative Engine Optimisation AI citation dashboard"
            width={560}
            height={480}
            className="h-auto w-full rounded-[24px] border border-[#2A2A33]"
          />
        </div>

        <div className="flex min-w-0 flex-col items-start">
          <p className="type-eyebrow mb-3 text-[var(--emerald-on-ink)]">
            {homeContent.geoSpotlight.eyebrow}
          </p>
          <h2 className="type-h2 text-[var(--white)]">
            {homeContent.geoSpotlight.headlineStart}{" "}
            <span className="text-[var(--emerald)]">
              {homeContent.geoSpotlight.headlineHighlight}
            </span>
          </h2>
          <p className="type-body mt-4 text-[#D1D1D9]">
            {homeContent.geoSpotlight.description}
          </p>

          <div className="mt-8 w-full divide-y divide-[#2A2A33] border-y border-[#2A2A33]">
            {homeContent.geoSpotlight.rows.map((row) => (
              <div key={row.number} className="flex items-start gap-4 py-4">
                <span className="text-[14px] font-bold text-[var(--emerald)]">
                  {row.number}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-bold text-[var(--white)]">
                    {row.title}
                  </h3>
                  <p className="mt-1 text-[16px] leading-[1.65] text-[#A1A1AA]">
                    {row.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <a
            href={homeContent.geoSpotlight.cta.href}
            className="mt-8 inline-flex h-[54px] items-center justify-center rounded-[12px] bg-[var(--emerald)] px-7 text-[16px] font-bold text-[var(--ink)] transition-colors duration-200 hover:bg-[#34D399]"
          >
            {homeContent.geoSpotlight.cta.label}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
