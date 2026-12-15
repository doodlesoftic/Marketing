import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

const INDUSTRY_IMAGES: Record<string, string> = {
  Automotive: "/images/ind-automotive.jpg",
  "B2B & SaaS": "/images/ind-b2b.jpg",
  Education: "/images/ind-education.jpg",
  "Home Services": "/images/ind-home-services.jpg",
  Healthcare: "/images/ind-healthcare.jpg",
  Legal: "/images/ind-legal.jpg",
  "Real Estate": "/images/ind-real-estate.jpg",
  "Retail & D2C": "/images/ind-retail.jpg",
};

export function Industries() {
  return (
    <section id="industries" className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="type-eyebrow mb-3 text-[var(--emerald-action)]">
            Industries
          </p>
          <h2 className="type-h2 text-[var(--ink)]">
            {homeContent.industries.headline}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {homeContent.industries.items.map((item) => {
            const imgSrc =
              INDUSTRY_IMAGES[item.name] ?? "/images/services-spotlight.jpg";
            return (
              <a
                key={item.name}
                href="#audit"
                className="group flex h-full flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--white)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(12,12,16,0.08)]"
              >
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="text-[22px] font-extrabold leading-[1.3] text-[var(--ink)]">
                      {item.name}
                    </h3>
                    <p className="mt-2 text-[14px] leading-[1.55] text-[var(--body)]">
                      Lorem ipsum dolor sit amet consectetur
                    </p>
                    <p className="mt-2 text-[13px] font-medium text-[var(--muted)]">
                      {item.sub}
                    </p>
                  </div>

                  <div className="mt-5 flex justify-end">
                    <span
                      aria-hidden="true"
                      className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--emerald-tint)] text-[16px] font-bold text-[var(--emerald-action)] transition-colors duration-200 group-hover:bg-[var(--emerald-action)] group-hover:text-[var(--white)]"
                    >
                      ↗
                    </span>
                  </div>
                </div>

                <div className="relative h-28 w-full overflow-hidden border-t border-[var(--line)] bg-[var(--ink)]">
                  <Image
                    src={imgSrc}
                    alt={`${item.name} industry`}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 280px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0C0C10]/40 to-transparent" />
                </div>
              </a>
            );
          })}
        </div>
      </Reveal>
    </section>
  );
}
