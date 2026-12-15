"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

const SERVICE_ICONS: Record<string, string> = {
  seo: "M21 21l-4.35-4.35M11 19a8 8 0 100-16 8 8 0 000 16z",
  ppc: "M13 2L3 14h9l-1 8 10-12h-9l1-8z",
  geo: "M12 2a10 10 0 100 20 10 10 0 000-20zm0 0c2.5 2.7 4 6.2 4 10s-1.5 7.3-4 10m0-20c-2.5 2.7-4 6.2-4 10s1.5 7.3 4 10M2 12h20",
  social: "M18 8a3 3 0 100-6 3 3 0 000 6zM6 15a3 3 0 100-6 3 3 0 000 6zm12 7a3 3 0 100-6 3 3 0 000 6zM8.59 13.51l6.83 3.98m-.01-10.98l-6.82 3.98",
  email: "M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2zm18 2l-10 7L2 6",
  web: "M3 5h18a2 2 0 012 2v10a2 2 0 01-2 2H3a2 2 0 01-2-2V7a2 2 0 012-2zm0 4h20",
};

export function Services() {
  const [activeId, setActiveId] = useState<string>(homeContent.services.items[0].id);
  const activeService =
    homeContent.services.items.find((s) => s.id === activeId) ??
    homeContent.services.items[0];

  return (
    <section id="services" className="bg-[var(--white)] py-16 md:py-24">
      <Reveal className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[660px]">
            <p className="type-eyebrow mb-3 text-[var(--emerald-action)]">
              {homeContent.services.eyebrow}
            </p>
            <h2 className="type-h2 text-[var(--ink)]">
              {homeContent.services.headline}
            </h2>
          </div>
          <p className="type-body max-w-[420px] text-[var(--body)]">
            {homeContent.services.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-[1.15fr_0.85fr]">
          {/* Left: Interactive service list */}
          <div className="flex flex-col gap-3.5">
            {homeContent.services.items.map((service) => {
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  onClick={() => setActiveId(service.id)}
                  className={`group flex w-full items-start justify-between gap-3.5 rounded-[16px] p-4 text-left transition-[transform,box-shadow,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(12,12,16,0.06)] sm:items-center sm:gap-4 sm:p-5 ${
                    isActive
                      ? "border border-[var(--emerald)] border-l-4 border-l-[var(--emerald-action)] bg-[var(--emerald-tint)]/50 shadow-[0_12px_28px_rgba(12,12,16,0.06)]"
                      : "border border-[var(--line)] bg-[var(--white)]"
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-3.5 sm:items-center sm:gap-4">
                    <span
                      className={`inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-[12px] ${
                        isActive
                          ? "bg-[var(--emerald-action)] text-[var(--white)]"
                          : "bg-[var(--ink)] text-[var(--emerald)]"
                      }`}
                      aria-hidden="true"
                    >
                      <svg
                        width="20"
                        height="20"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      >
                        <path d={SERVICE_ICONS[service.id] ?? SERVICE_ICONS.seo} />
                      </svg>
                    </span>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="text-[18px] font-extrabold text-[var(--ink)]">
                          {service.title}
                        </h3>
                        {service.featured && (
                          <span className="rounded-full bg-[var(--emerald-tint)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--emerald-action)]">
                            Featured
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-[15px] leading-[1.55] text-[var(--body)]">
                        {service.description}
                      </p>
                    </div>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full text-[16px] font-bold transition-colors duration-200 ${
                      isActive
                        ? "bg-[var(--emerald)] text-[var(--ink)]"
                        : "bg-[var(--emerald-tint)] text-[var(--emerald-action)] group-hover:bg-[var(--emerald)] group-hover:text-[var(--ink)]"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: Dark spotlight card (sticky on desktop) */}
          <div className="flex flex-col overflow-hidden rounded-[20px] bg-[var(--ink)] text-[var(--white)] lg:sticky lg:top-28">
            <div className="relative aspect-[16/9] w-full overflow-hidden">
              <Image
                src={activeService.image}
                alt={`${activeService.title} performance spotlight`}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#047857]/20"
              />
              <div className="absolute top-4 left-4 rounded-[12px] bg-[var(--emerald)] px-3.5 py-2 text-[var(--ink)]">
                <p className="text-[22px] font-extrabold leading-none">0.0x</p>
                <p className="mt-0.5 text-[11px] font-bold uppercase tracking-[0.06em]">
                  Avg. return
                </p>
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7">
              <div>
                <p className="type-eyebrow text-[var(--emerald-on-ink)]">
                  {activeService.title}
                </p>
                <h3 className="mt-2 text-[22px] font-extrabold leading-[1.35] text-[var(--white)]">
                  Lorem ipsum dolor sit amet consectetur
                </h3>
                <p className="mt-2 text-[15px] leading-[1.6] text-[#A1A1AA]">
                  {activeService.description}
                </p>

                <div className="mt-5 rounded-[14px] border border-[#2A2A33] bg-[#16161D] p-4">
                  <p className="text-[14px] font-semibold text-[var(--white)]">
                    <span className="text-[var(--emerald)]">+000%</span> lorem ipsum
                    metric in 00 months
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#2A2A33] pt-5">
                <span className="text-[14px] text-[#A1A1AA]">
                  00+ lorem case studies
                </span>
                <a
                  href="#work"
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-[15px] font-bold text-[var(--emerald)] hover:underline"
                >
                  See all case studies →
                </a>
              </div>
            </div>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
