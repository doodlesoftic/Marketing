"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

function StatCounter({
  value,
  prefix = "",
  suffix = "",
  decimals = 0,
}: {
  value: number;
  prefix?: string;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(
    decimals > 0 ? (0).toFixed(decimals) : "0"
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || value === 0) {
      requestAnimationFrame(() =>
        setDisplay(decimals > 0 ? value.toFixed(decimals) : String(value))
      );
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const duration = 900;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const eased = 1 - Math.pow(1 - progress, 3);
          const current = value * eased;
          setDisplay(
            decimals > 0 ? current.toFixed(decimals) : String(Math.round(current))
          );
          if (progress < 1) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [value, decimals]);

  return (
    <span ref={ref}>
      {prefix}
      {display}
      {suffix}
    </span>
  );
}

export function CaseStudies() {
  return (
    <section id="work" className="bg-[var(--white)] py-16 md:py-24">
      <Reveal className="container-page">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--emerald-action)]">
            {homeContent.caseStudies.eyebrow}
          </p>
          <h2 className="text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
            {homeContent.caseStudies.headline}
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[17px] leading-[1.6] text-[#4B5563]">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit.
          </p>
        </div>

        {/* Mobile snap carousel with peek; Tablet 2 cols; Desktop 3 cols */}
        <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible md:pb-0 lg:grid-cols-3">
          {homeContent.caseStudies.cards.map((card, idx) => {
            const [servicePart, industryPart] = card.caption.split(" · ");
            return (
              <article
                key={idx}
                className="group flex w-[84%] shrink-0 snap-start flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-[var(--white)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(15,17,18,0.08)] md:w-auto"
              >
                <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[#E5E7EB] bg-[var(--ink)]">
                  <Image
                    src={card.image}
                    alt={card.title}
                    fill
                    sizes="(max-width: 768px) 84vw, (max-width: 1024px) 50vw, 380px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-[rgba(27,107,74,0.35)] mix-blend-multiply"
                  />
                  <span className="absolute top-3 left-3 z-10 rounded-full bg-[#0F1112]/85 px-3 py-1 text-[12px] font-bold uppercase tracking-[0.08em] text-[var(--white)]">
                    CASE 0{idx + 1}
                  </span>
                </div>

                <div className="flex flex-1 flex-col px-7 py-6">
                  <p className="text-[13px] font-medium text-[#4B5563]">
                    <span className="font-semibold text-[var(--emerald-action)]">
                      {servicePart}
                    </span>
                    {industryPart ? ` · ${industryPart}` : ""}
                  </p>
                  <p className="mt-2 text-[56px] font-bold leading-none tracking-[-0.02em] text-[#1B6B4A]">
                    {card.metric}
                  </p>
                  <h3 className="mt-3 line-clamp-2 text-[16px] font-semibold leading-[1.45] text-[#111111]">
                    {card.title}
                  </h3>
                  <a
                    href="#audit"
                    className="mt-auto inline-flex items-center pt-5 text-[14px] font-bold text-[var(--emerald-action)]"
                  >
                    <span>Read case study</span>
                    <span
                      aria-hidden="true"
                      className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* Mobile carousel dots */}
        <div className="mt-3 flex items-center justify-center gap-2 md:hidden" aria-hidden="true">
          {homeContent.caseStudies.cards.map((_, idx) => (
            <span
              key={idx}
              className={`h-2 rounded-full ${
                idx === 0 ? "w-5 bg-[var(--emerald-action)]" : "w-2 bg-[#E5E7EB]"
              }`}
            />
          ))}
        </div>

        {/* Stats strip */}
        <div className="mt-8 grid grid-cols-1 divide-y divide-[#E5E7EB] rounded-[20px] border border-[#E5E7EB] bg-[var(--white)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {homeContent.caseStudies.stats.map((stat) => (
            <div key={stat.label} className="px-6 py-6 text-center">
              <p className="text-[32px] font-bold leading-tight text-[var(--ink)]">
                <StatCounter
                  value={stat.value}
                  prefix={"prefix" in stat ? stat.prefix : ""}
                  suffix={stat.suffix}
                  decimals={"decimals" in stat ? stat.decimals : 0}
                />
              </p>
              <p className="mt-1 text-[14px] font-medium text-[#4B5563]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-8 flex justify-center">
          <a href="#audit" className="btn-secondary">
            View all case studies
          </a>
        </div>
      </Reveal>
    </section>
  );
}
