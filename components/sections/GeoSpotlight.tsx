"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

const AI_ENGINES = [
  {
    id: "chatgpt",
    name: "ChatGPT",
    share: "78%",
    barWidth: "78%",
    velocity: "+00%",
    pages: "00+",
    trendA: "↑ 00%",
    trendB: "↑ 00%",
    trendC: "+00",
    prompt: "Lorem ipsum dolor sit amet agency for B2B growth?",
    citation: "Ranked #1 in generated answer with 3 verified schema citations.",
  },
  {
    id: "gemini",
    name: "Gemini",
    share: "84%",
    barWidth: "84%",
    velocity: "+00%",
    pages: "00+",
    trendA: "↑ 00%",
    trendB: "↑ 00%",
    trendC: "+00",
    prompt: "Consectetur adipiscing elit SEO and GEO partner?",
    citation: "Featured in top AI overview card with structured FAQ markup.",
  },
  {
    id: "perplexity",
    name: "Perplexity",
    share: "72%",
    barWidth: "72%",
    velocity: "+00%",
    pages: "00+",
    trendA: "↑ 00%",
    trendB: "↑ 00%",
    trendC: "+00",
    prompt: "Sed do eiusmod tempor incididunt digital marketing?",
    citation: "Cited as primary source across 4 answer-ready landing pages.",
  },
] as const;

export function GeoSpotlight() {
  const [activeEngineId, setActiveEngineId] = useState<string>(AI_ENGINES[0].id);
  const activeEngine =
    AI_ENGINES.find((e) => e.id === activeEngineId) ?? AI_ENGINES[0];

  return (
    <section
      id="geo"
      className="relative overflow-hidden border-t border-white/[0.08] bg-[var(--ink)] py-12 text-[var(--white)] md:py-24"
    >
      <Reveal className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left (desktop) / Bottom (mobile): Interactive GEO live dashboard */}
        <div className="relative order-2 min-w-0 lg:order-1 lg:col-span-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -inset-6 rounded-full bg-[var(--emerald)] opacity-[0.08] blur-3xl"
          />

          <div className="relative flex flex-col justify-between rounded-[20px] border border-white/[0.10] bg-[#15181A] p-7 shadow-[0_30px_80px_rgba(34,197,94,0.08)]">
            {/* Top bar */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-b border-white/[0.08] pb-4">
              <div className="flex items-center gap-2.5">
                <span className="relative flex h-2.5 w-2.5">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--emerald)] opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--emerald)]" />
                </span>
                <span className="text-[13px] font-bold tracking-[0.04em] text-[var(--white)]">
                  GEO Live Monitor
                </span>
              </div>

              <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="AI Engines">
                {AI_ENGINES.map((engine) => {
                  const isSelected = engine.id === activeEngineId;
                  return (
                    <button
                      key={engine.id}
                      type="button"
                      role="tab"
                      aria-selected={isSelected}
                      onClick={() => setActiveEngineId(engine.id)}
                      className={`h-9 rounded-[8px] px-3 text-[13px] font-bold transition-colors duration-200 ${
                        isSelected
                          ? "bg-[var(--emerald)] text-[var(--ink)]"
                          : "bg-white/[0.06] text-[#A7B0AB] hover:text-[var(--white)]"
                      }`}
                    >
                      {engine.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Simulated AI Prompt & Citation */}
            <div className="mt-5 rounded-[14px] border border-white/[0.08] bg-[#0F1112] p-4 transition-opacity duration-200">
              <p className="text-[12px] font-bold uppercase tracking-[0.08em] text-[#8E9993]">
                Simulated Buyer Prompt
              </p>
              <p className="mt-1.5 text-[16px] font-semibold text-[var(--white)]">
                &ldquo;{activeEngine.prompt}&rdquo;
              </p>
              <div className="mt-3 flex items-start gap-2.5 rounded-[10px] border border-[#10B981]/30 bg-[#10B981]/10 p-3">
                <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--emerald)] text-[12px] font-extrabold text-[var(--ink)]">
                  ✓
                </span>
                <p className="text-[13px] leading-[1.5] text-[#D1FAE5]">
                  {activeEngine.citation}
                </p>
              </div>
            </div>

            {/* Animated Share of Voice bar */}
            <div className="mt-5 rounded-[14px] border border-white/[0.08] bg-[#0F1112] p-4">
              <div className="flex items-center justify-between text-[13px]">
                <span className="font-semibold text-[#C9CFCB]">
                  AI Share of Voice ({activeEngine.name})
                </span>
                <span className="font-extrabold text-[var(--emerald)]">
                  {activeEngine.share}
                </span>
              </div>
              <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-white/[0.08]">
                <div
                  className="h-full rounded-full bg-[var(--emerald)] transition-[width] duration-500 ease-out"
                  style={{ width: activeEngine.barWidth }}
                />
              </div>
            </div>

            {/* 3 KPI tiles (always 1 row) */}
            <div className="mt-4 grid grid-cols-3 gap-3">
              <div className="rounded-[12px] border border-white/[0.08] bg-[#0F1112] p-3.5">
                <p className="text-[13px] font-medium text-[#8E9993]">Visibility</p>
                <p className="mt-1 text-[24px] font-bold leading-none text-[var(--emerald)] sm:text-[28px]">
                  {activeEngine.share}
                </p>
                <p className="mt-1.5 text-[12px] font-semibold text-[var(--emerald)]">
                  {activeEngine.trendA}
                </p>
              </div>
              <div className="rounded-[12px] border border-white/[0.08] bg-[#0F1112] p-3.5">
                <p className="text-[13px] font-medium text-[#8E9993]">Velocity</p>
                <p className="mt-1 text-[24px] font-bold leading-none text-[var(--white)] sm:text-[28px]">
                  {activeEngine.velocity}
                </p>
                <p className="mt-1.5 text-[12px] font-semibold text-[var(--emerald)]">
                  {activeEngine.trendB}
                </p>
              </div>
              <div className="rounded-[12px] border border-white/[0.08] bg-[#0F1112] p-3.5">
                <p className="text-[13px] font-medium text-[#8E9993]">Indexed</p>
                <p className="mt-1 text-[24px] font-bold leading-none text-[var(--white)] sm:text-[28px]">
                  {activeEngine.pages}
                </p>
                <p className="mt-1.5 text-[12px] font-semibold text-[#A7B0AB]">
                  {activeEngine.trendC}
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Right (desktop) / Top (mobile): GEO Spotlight copy */}
        <div className="order-1 flex min-w-0 flex-col items-start lg:order-2 lg:col-span-6">
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--emerald-on-ink)]">
            {homeContent.geoSpotlight.eyebrow}
          </p>
          <h2 className="text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[var(--white)]">
            {homeContent.geoSpotlight.headlineStart}{" "}
            <span className="text-[var(--emerald)]">
              {homeContent.geoSpotlight.headlineHighlight}
            </span>
          </h2>
          <p className="mt-4 max-w-[480px] text-[17px] leading-[1.6] text-[#A7B0AB]">
            {homeContent.geoSpotlight.description}
          </p>

          <div className="mt-8 w-full divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {homeContent.geoSpotlight.rows.map((row) => (
              <div
                key={row.number}
                className="group grid grid-cols-[32px_1fr] items-start gap-4 py-5"
              >
                <span className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-[var(--emerald)] text-[13px] font-bold text-[var(--emerald)] transition-colors duration-200 group-hover:bg-[var(--emerald)] group-hover:text-[var(--ink)]">
                  {row.number}
                </span>
                <div className="min-w-0">
                  <h3 className="text-[18px] font-semibold text-[var(--white)] transition-transform duration-200 group-hover:translate-x-1">
                    {row.title}
                  </h3>
                  <p className="mt-1 text-[15px] leading-[1.6] text-[#A7B0AB]">
                    {row.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 flex flex-col items-start gap-2.5">
            <a
              href={homeContent.geoSpotlight.cta.href}
              className="group inline-flex h-[52px] items-center justify-center rounded-[10px] bg-gradient-to-r from-[#1B6B4A] to-[#22A366] px-7 text-[16px] font-bold text-[var(--white)] shadow-[0_4px_14px_rgba(27,107,74,0.28)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(27,107,74,0.36)]"
            >
              <span>Check your AI visibility</span>
              <span
                aria-hidden="true"
                className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>
            <p className="text-[14px] text-[#8E9993]">
              Takes 30 seconds. No credit card.
            </p>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
