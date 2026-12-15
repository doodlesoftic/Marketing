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
    prompt: "Sed do eiusmod tempor incididunt digital marketing?",
    citation: "Cited as primary source across 4 answer-ready landing pages.",
  },
] as const;

export function GeoSpotlight() {
  const [activeEngineId, setActiveEngineId] = useState<string>(AI_ENGINES[0].id);
  const activeEngine =
    AI_ENGINES.find((e) => e.id === activeEngineId) ?? AI_ENGINES[0];

  return (
    <section id="geo" className="bg-[var(--ink)] py-16 text-[var(--white)] md:py-24">
      <Reveal className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-2 lg:gap-16">
        {/* Left: Interactive, animated GEO live dashboard */}
        <div className="flex min-h-[420px] min-w-0 flex-col justify-between rounded-[20px] border border-[#2A2A33] bg-[#14141B] p-5 shadow-[0_24px_60px_rgba(0,0,0,0.4)] sm:p-6">
          {/* Top bar */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#2A2A33] pb-4">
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
                    className={`rounded-[8px] px-3 py-1.5 text-[12px] font-bold transition-colors duration-200 ${
                      isSelected
                        ? "bg-[var(--emerald)] text-[var(--ink)]"
                        : "bg-[#1E1E26] text-[#A1A1AA] hover:text-[var(--white)]"
                    }`}
                  >
                    {engine.name}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Simulated AI Prompt & Citation */}
          <div className="mt-5 rounded-[16px] border border-[#2A2A33] bg-[#0C0C10] p-4">
            <p className="text-[11px] font-bold uppercase tracking-[0.08em] text-[#A1A1AA]">
              Simulated Buyer Prompt
            </p>
            <p className="mt-1.5 text-[15px] font-semibold text-[var(--white)]">
              &ldquo;{activeEngine.prompt}&rdquo;
            </p>
            <div className="mt-3 flex items-start gap-2.5 rounded-[12px] border border-[#10B981]/30 bg-[#10B981]/10 p-3">
              <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--emerald)] text-[11px] font-extrabold text-[var(--ink)]">
                ✓
              </span>
              <p className="text-[13px] leading-[1.5] text-[#D1FAE5]">
                {activeEngine.citation}
              </p>
            </div>
          </div>

          {/* Animated Share of Voice bar */}
          <div className="mt-5 rounded-[16px] border border-[#2A2A33] bg-[#0C0C10] p-4">
            <div className="flex items-center justify-between text-[13px]">
              <span className="font-semibold text-[#D1D1D9]">
                AI Share of Voice ({activeEngine.name})
              </span>
              <span className="font-extrabold text-[var(--emerald)]">
                {activeEngine.share}
              </span>
            </div>
            <div className="mt-2.5 h-2.5 w-full overflow-hidden rounded-full bg-[#1E1E26]">
              <div
                className="h-full rounded-full bg-[var(--emerald)] transition-[width] duration-500 ease-out"
                style={{ width: activeEngine.barWidth }}
              />
            </div>
          </div>

          {/* 3 KPI tiles */}
          <div className="mt-4 grid grid-cols-3 gap-3">
            <div className="rounded-[14px] border border-[#2A2A33] bg-[#0C0C10] p-3.5">
              <p className="text-[11px] font-semibold text-[#A1A1AA]">Visibility</p>
              <p className="mt-1 text-[22px] font-extrabold text-[var(--emerald)]">
                {activeEngine.share}
              </p>
            </div>
            <div className="rounded-[14px] border border-[#2A2A33] bg-[#0C0C10] p-3.5">
              <p className="text-[11px] font-semibold text-[#A1A1AA]">Velocity</p>
              <p className="mt-1 text-[22px] font-extrabold text-[var(--white)]">
                {activeEngine.velocity}
              </p>
            </div>
            <div className="rounded-[14px] border border-[#2A2A33] bg-[#0C0C10] p-3.5">
              <p className="text-[11px] font-semibold text-[#A1A1AA]">Indexed</p>
              <p className="mt-1 text-[22px] font-extrabold text-[var(--white)]">
                {activeEngine.pages}
              </p>
            </div>
          </div>
        </div>

        {/* Right: GEO Spotlight copy */}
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
              <div key={row.number} className="grid grid-cols-[32px_1fr] items-baseline gap-3 py-4">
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
            className="mt-8 inline-flex h-[54px] items-center justify-center rounded-[10px] bg-[var(--emerald)] px-7 text-[16px] font-bold text-[var(--ink)] transition-colors duration-200 hover:bg-[#34D399]"
          >
            {homeContent.geoSpotlight.cta.label}
          </a>
        </div>
      </Reveal>
    </section>
  );
}
