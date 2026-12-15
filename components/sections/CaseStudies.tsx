"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

const CHART_PATHS = [
  "M24 136 L78 112 L132 118 L186 78 L240 56 L296 34",
  "M24 140 L78 126 L132 98 L186 104 L240 62 L296 30",
  "M24 132 L78 118 L132 90 L186 72 L240 52 L296 26",
];

function AnimatedAnalyticsLine({ path }: { path: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const [drawn, setDrawn] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      requestAnimationFrame(() => setDrawn(true));
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setDrawn(true);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <svg
      ref={ref}
      viewBox="0 0 320 160"
      fill="none"
      className="relative z-10 h-full w-full"
      aria-hidden="true"
    >
      <line x1="24" y1="142" x2="296" y2="142" stroke="#FFFFFF" strokeOpacity="0.2" />
      <path
        d={path}
        stroke="#10B981"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
        style={{
          strokeDasharray: 400,
          strokeDashoffset: drawn ? 0 : 400,
          transition: "stroke-dashoffset 1100ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      />
      <circle
        cx="296"
        cy={path.split(" ").pop()?.split(",")[0] ? 30 : 30}
        r="6"
        fill="#34D399"
        className={drawn ? "opacity-100 transition-opacity duration-500 delay-700" : "opacity-0"}
      />
    </svg>
  );
}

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
              className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-[var(--line)] bg-[var(--white)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(12,12,16,0.08)]"
            >
              <div className="relative aspect-[16/10] w-full overflow-hidden border-b border-[var(--line)] bg-[var(--ink)]">
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 380px"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[#047857]/25"
                />
                <div className="absolute inset-0 flex items-center justify-center p-4">
                  <AnimatedAnalyticsLine
                    path={CHART_PATHS[idx % CHART_PATHS.length]}
                  />
                </div>
                <span className="absolute top-3 left-3 z-20 rounded-full bg-[#0C0C10]/80 px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--emerald)]">
                  CASE 0{idx + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col p-7">
                <p className="text-[14px] font-medium text-[var(--muted)]">
                  {card.caption}
                </p>
                <p className="mt-2 text-[56px] font-extrabold leading-none tracking-[-0.03em] text-[var(--emerald-action)] sm:text-[72px]">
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
