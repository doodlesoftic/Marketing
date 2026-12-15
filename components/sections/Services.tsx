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

const SERVICE_METRICS: Record<string, { badge: string; stat: string }> = {
  seo: { badge: "0.0x", stat: "+000% organic traffic in 00 months" },
  ppc: { badge: "0.0x", stat: "+000% ROAS across paid channels" },
  geo: { badge: "00%", stat: "+000% AI citation share in 00 months" },
  social: { badge: "000K+", stat: "+000% engagement & qualified reach" },
  email: { badge: "00%", stat: "+000% lifecycle retention revenue" },
  web: { badge: "0.0x", stat: "+000% conversion rate lift" },
};

export function Services() {
  const [activeId, setActiveId] = useState<string>("geo");
  const items = homeContent.services.items;
  const activeService = items.find((s) => s.id === activeId) ?? items[2];
  const metric = SERVICE_METRICS[activeService.id] ?? SERVICE_METRICS.geo;

  function handleKeyDown(e: React.KeyboardEvent, idx: number) {
    if (e.key === "ArrowDown") {
      e.preventDefault();
      const next = items[(idx + 1) % items.length];
      setActiveId(next.id);
    } else if (e.key === "ArrowUp") {
      e.preventDefault();
      const prev = items[(idx - 1 + items.length) % items.length];
      setActiveId(prev.id);
    }
  }

  return (
    <section id="services" className="bg-[var(--white)] py-16 md:py-24">
      <Reveal className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[660px]">
            <p className="type-eyebrow mb-3 text-[var(--emerald-action)]">
              {homeContent.services.eyebrow}
            </p>
            <h2 className="text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
              {homeContent.services.headline}
            </h2>
          </div>
          <p className="max-w-[420px] text-[17px] leading-[1.6] text-[#4B5563]">
            {homeContent.services.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
          {/* Left: 7-column interactive service list */}
          <div className="flex flex-col gap-3 lg:col-span-7" role="tablist" aria-label="Services">
            {items.map((service, idx) => {
              const isActive = service.id === activeId;
              return (
                <button
                  key={service.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveId(service.id)}
                  onKeyDown={(e) => handleKeyDown(e, idx)}
                  className={`group flex w-full items-center justify-between gap-3 rounded-[16px] px-6 py-5 text-left transition-[transform,box-shadow,border-color,background-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--emerald-action)] ${
                    isActive
                      ? "border border-[var(--emerald-action)] border-l-[3px] border-l-[var(--emerald-action)] bg-[#EAF8F0] shadow-[0_12px_28px_rgba(12,12,16,0.06)]"
                      : "border border-[#E5E7EB] bg-[var(--white)]"
                  }`}
                >
                  <div className="flex min-w-0 items-start gap-3 sm:items-center">
                    <span
                      className={`inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] transition-colors duration-200 ${
                        isActive
                          ? "bg-[var(--emerald-action)] text-[var(--white)]"
                          : "bg-[var(--emerald-tint)] text-[var(--emerald-action)]"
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
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="text-[18px] font-extrabold text-[var(--ink)]">
                          {service.title}
                        </h3>
                        {service.featured && (
                          <span className="inline-flex items-center gap-1 rounded-full border border-[var(--emerald)]/30 bg-[var(--white)] px-2.5 py-0.5 text-[12px] font-semibold text-[var(--emerald-action)]">
                            <span aria-hidden="true">★</span> Featured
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
                    className={`inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-[16px] font-bold transition-[background-color,color,opacity] duration-200 ${
                      isActive
                        ? "bg-[var(--emerald)] text-[var(--ink)] opacity-100"
                        : "text-[var(--ink)] opacity-40 group-hover:bg-[var(--emerald)] group-hover:text-[var(--ink)] group-hover:opacity-100"
                    }`}
                  >
                    →
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right: 5-column sticky dark spotlight card */}
          <div className="flex flex-col overflow-hidden rounded-[20px] bg-[var(--ink)] text-[var(--white)] transition-opacity duration-250 lg:sticky lg:top-24 lg:col-span-5">
            <div className="relative aspect-[16/10] w-full overflow-hidden">
              <Image
                key={activeService.image}
                src={activeService.image}
                alt={`${activeService.title} performance spotlight`}
                fill
                sizes="(max-width: 1024px) 100vw, 480px"
                className="object-cover transition-opacity duration-250"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[#047857]/25"
              />
              <div className="absolute top-4 left-4 rounded-[12px] bg-[var(--emerald)] px-3.5 py-2 text-[var(--ink)]">
                <p className="text-[22px] font-extrabold leading-none">
                  {metric.badge}
                </p>
                <p className="mt-0.5 text-[12px] font-bold uppercase tracking-[0.06em]">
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
                <p className="mt-2 text-[15px] leading-[1.6] text-white/75">
                  {activeService.description}
                </p>

                <div className="mt-5 rounded-[12px] border border-white/[0.12] bg-[#16181d] p-4">
                  <p className="text-[14px] font-semibold text-[var(--white)]">
                    <span className="text-[var(--emerald)]">
                      {metric.stat.split(" ")[0]}
                    </span>{" "}
                    {metric.stat.split(" ").slice(1).join(" ")}
                  </p>
                </div>
              </div>

              <div className="mt-6 flex items-center justify-between gap-4 border-t border-white/[0.12] pt-5">
                <span className="text-[14px] text-white/70">
                  00+ lorem case studies
                </span>
                <a
                  href="#work"
                  className="inline-flex min-h-[44px] shrink-0 items-center whitespace-nowrap text-[14px] font-bold text-[var(--emerald)] hover:underline"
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
