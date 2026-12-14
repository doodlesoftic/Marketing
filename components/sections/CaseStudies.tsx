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
    decimals > 0 ? value.toFixed(decimals) : String(value)
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || value === 0) {
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        observer.disconnect();
        const duration = 800;
        const start = performance.now();
        const tick = (now: number) => {
          const progress = Math.min((now - start) / duration, 1);
          const current = value * progress;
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
    <section id="work" className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="type-eyebrow mb-3 text-[var(--emerald-action)]">
            {homeContent.caseStudies.eyebrow}
          </p>
          <h2 className="type-h2 text-[var(--ink)]">
            {homeContent.caseStudies.headline}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-3">
          {homeContent.caseStudies.cards.map((card, idx) => (
            <article
              key={idx}
              className="flex h-full flex-col overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--white)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(12,12,16,0.08)]"
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--line)]">
                <Image
                  src={card.image}
                  alt={card.title}
                  width={400}
                  height={250}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <p className="text-[14px] font-medium text-[var(--muted)]">
                  {card.caption}
                </p>
                <p className="mt-2 text-[48px] font-extrabold leading-none tracking-[-0.02em] text-[var(--emerald-action)]">
                  {card.metric}
                </p>
                <h3 className="mt-3 text-[20px] font-bold leading-[1.4] text-[var(--ink)]">
                  {card.title}
                </h3>
              </div>
            </article>
          ))}
        </div>

        <div className="mt-10 grid grid-cols-1 divide-y divide-[var(--line)] rounded-[20px] border border-[var(--line)] bg-[var(--white)] sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4">
          {homeContent.caseStudies.stats.map((stat) => (
            <div key={stat.label} className="px-6 py-6 text-center">
              <p className="text-[32px] font-extrabold leading-tight text-[var(--ink)]">
                <StatCounter
                  value={stat.value}
                  prefix={"prefix" in stat ? stat.prefix : ""}
                  suffix={stat.suffix}
                  decimals={"decimals" in stat ? stat.decimals : 0}
                />
              </p>
              <p className="mt-1 text-[14px] font-medium text-[var(--muted)]">
                {stat.label}
              </p>
            </div>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
