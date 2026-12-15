"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const FILTER_CAPSULES = [
  "All",
  "Top results",
  "SEO",
  "PPC",
  "GEO",
  "Social",
  "Web Design",
] as const;

type TestimonialItem =
  | {
      type: "quote";
      tag: string;
      initials: string;
      highlight: string;
      quote: string;
      name: string;
      company: string;
    }
  | {
      type: "video";
      tag: string;
      initials: string;
      duration: string;
      thumbnail: string;
      quote: string;
      name: string;
      company: string;
    };

const TESTIMONIALS: TestimonialItem[] = [
  {
    type: "quote",
    tag: "Top results",
    initials: "LI",
    highlight: "0.0x return in 00 months",
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Lorem Ipsum",
    company: "Dolor Sit Amet",
  },
  {
    type: "video",
    tag: "GEO",
    initials: "AC",
    duration: "01:42",
    thumbnail: "/images/testimonial-video-1.jpg",
    quote: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    name: "Amet Consectetur",
    company: "Adipiscing Co",
  },
  {
    type: "quote",
    tag: "SEO",
    initials: "CE",
    highlight: "+000% organic traffic",
    quote:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Consectetur Elit",
    company: "Tempor Incididunt",
  },
  {
    type: "video",
    tag: "PPC",
    initials: "LD",
    duration: "02:15",
    thumbnail: "/images/testimonial-video-2.jpg",
    quote: "Duis aute irure dolor in reprehenderit in voluptate velit.",
    name: "Labore Dolore",
    company: "Magna Group",
  },
  {
    type: "quote",
    tag: "Social",
    initials: "MA",
    highlight: "00+ qualified leads monthly",
    quote:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    name: "Magna Aliqua",
    company: "Exercitation Co",
  },
  {
    type: "video",
    tag: "Web Design",
    initials: "VQ",
    duration: "01:58",
    thumbnail: "/images/testimonial-video-3.jpg",
    quote:
      "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
    name: "Veniam Quis",
    company: "Ullamco Labs",
  },
];

function TestimonialCard({
  item,
  onPlayVideo,
}: {
  item: TestimonialItem;
  onPlayVideo: (item: Extract<TestimonialItem, { type: "video" }>) => void;
}) {
  if (item.type === "video") {
    return (
      <article className="flex h-[390px] w-[310px] shrink-0 snap-start flex-col justify-between overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#15181A] text-[var(--white)] sm:w-[360px]">
        <button
          type="button"
          onClick={() => onPlayVideo(item)}
          aria-label={`Play video testimonial from ${item.name}`}
          className="group relative flex aspect-[16/10] w-full shrink-0 items-center justify-center overflow-hidden bg-[#0F1112]"
        >
          <Image
            src={item.thumbnail}
            alt={`${item.name} video testimonial`}
            fill
            sizes="(max-width: 640px) 310px, 360px"
            className="object-cover object-top transition-transform duration-300 group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-[#047857]/25" />
          <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--emerald)] text-[var(--ink)] shadow-[0_0_24px_rgba(16,185,129,0.45)] transition-transform duration-200 group-hover:scale-105">
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </span>
          <span className="absolute top-3 left-3 z-10 rounded-full bg-[#0F1112]/85 px-2.5 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--emerald)]">
            Video · {item.tag}
          </span>
          <span className="absolute right-3 bottom-3 z-10 rounded-[6px] bg-[#0F1112]/85 px-2 py-0.5 text-[12px] font-semibold text-[var(--white)]">
            {item.duration}
          </span>
        </button>

        <div className="flex flex-1 flex-col justify-between p-6">
          <p className="line-clamp-2 text-[16px] font-semibold leading-[1.45] text-[var(--white)]">
            &ldquo;{item.quote}&rdquo;
          </p>
          <div className="flex h-16 items-center gap-3 border-t border-white/[0.08] pt-3">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--emerald)]/15 text-[13px] font-bold text-[var(--emerald)]"
            >
              {item.initials}
            </span>
            <div className="min-w-0">
              <p className="truncate text-[16px] font-semibold text-[var(--white)]">
                {item.name}
              </p>
              <p className="truncate text-[14px] text-[#A7B0AB]">
                {item.company}
              </p>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex h-[390px] w-[310px] shrink-0 snap-start flex-col justify-between rounded-[20px] border border-white/[0.08] bg-[#15181A] p-6 text-[var(--white)] sm:w-[360px]">
      <div className="flex items-center justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--emerald)]/15 text-[13px] font-bold text-[var(--emerald)]"
          >
            {item.initials}
          </span>
          <div className="min-w-0">
            <p className="truncate text-[16px] font-semibold text-[var(--white)]">
              {item.name}
            </p>
            <p className="truncate text-[14px] text-[#A7B0AB]">
              {item.company}
            </p>
          </div>
        </div>

        <div
          className="flex shrink-0 items-center gap-0.5 text-[var(--emerald)]"
          aria-label="5 out of 5 stars"
        >
          {Array.from({ length: 5 }).map((_, i) => (
            <svg
              key={i}
              width="14"
              height="14"
              viewBox="0 0 20 20"
              fill="currentColor"
              aria-hidden="true"
            >
              <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.446a1 1 0 00-1.175 0l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
            </svg>
          ))}
        </div>
      </div>

      <div className="my-auto py-3">
        <p className="text-[22px] font-bold leading-[1.25] text-[#34D399]">
          {item.highlight}
        </p>
        <blockquote className="mt-2.5 line-clamp-4 text-[15px] leading-[1.6] text-[#C9CFCB]">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <div className="flex h-16 items-center justify-between border-t border-white/[0.08] pt-3">
        <span className="rounded-full bg-[#0F1112] px-3 py-1 text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--emerald-on-ink)]">
          {item.tag}
        </span>
        <span className="inline-flex items-center gap-1.5 text-[13px] font-medium text-[#A7B0AB]">
          <span className="text-[var(--emerald)]" aria-hidden="true">
            ✓
          </span>
          Verified
        </span>
      </div>
    </article>
  );
}

export function Testimonials() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const [activeVideo, setActiveVideo] = useState<
    Extract<TestimonialItem, { type: "video" }> | null
  >(null);
  const scrollRef = useRef<HTMLDivElement>(null);

  const filtered =
    activeFilter === "All"
      ? TESTIMONIALS
      : TESTIMONIALS.filter((item) => item.tag === activeFilter);

  useEffect(() => {
    if (!activeVideo) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveVideo(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [activeVideo]);

  function scrollByCard(direction: "prev" | "next") {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === "next" ? 384 : -384,
      behavior: "smooth",
    });
  }

  return (
    <section className="bg-[var(--white)] pt-8 pb-10 md:pt-12 md:pb-14">
      <Reveal className="container-page">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--emerald-action)]">
            Testimonials
          </p>
          <h2 className="text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
            Lorem ipsum{" "}
            <span className="text-[var(--emerald-head)]">dolor sit amet</span>
          </h2>
          <p className="mx-auto mt-3 max-w-[560px] text-[17px] leading-[1.6] text-[#4B5563]">
            Filter by service or by what matters to you.
          </p>
        </div>

        {/* Filter chips */}
        <div className="mt-8 flex items-center justify-start gap-2 overflow-x-auto pb-2 sm:justify-center sm:flex-wrap sm:overflow-visible sm:pb-0">
          {FILTER_CAPSULES.map((capsule) => {
            const isActive = activeFilter === capsule;
            return (
              <button
                key={capsule}
                type="button"
                aria-pressed={isActive}
                onClick={() => setActiveFilter(capsule)}
                className={`h-10 shrink-0 rounded-full px-4 text-[14px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? "bg-[#1B6B4A] text-[var(--white)]"
                    : "border border-[#E5E7EB] bg-[var(--white)] text-[#4B5563] hover:border-[var(--emerald)] hover:text-[var(--ink)]"
                }`}
              >
                {capsule}
              </button>
            );
          })}
        </div>
      </Reveal>

      {/* Full-bleed infinite left-to-right marquee with edge fades */}
      <div className="relative mt-10 w-full overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--white)] to-transparent sm:w-24"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--white)] to-transparent sm:w-24"
        />
        <div
          ref={scrollRef}
          className="flex w-max gap-6 animate-marquee-ltr transition-opacity duration-250"
        >
          {[...filtered, ...filtered].map((item, idx) => (
            <TestimonialCard
              key={`${item.name}-${idx}`}
              item={item}
              onPlayVideo={setActiveVideo}
            />
          ))}
        </div>
      </div>

      <Reveal className="container-page">
        <div className="mt-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-2" aria-hidden="true">
            {filtered.map((_, idx) => (
              <span
                key={idx}
                className={`h-2 rounded-full ${
                  idx === 0 ? "w-5 bg-[#1B6B4A]" : "w-2 bg-[#E5E7EB]"
                }`}
              />
            ))}
          </div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard("prev")}
              aria-label="Previous testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] bg-[var(--white)] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--emerald-action)] hover:text-[var(--emerald-action)]"
            >
              ←
            </button>
            <button
              type="button"
              onClick={() => scrollByCard("next")}
              aria-label="Next testimonial"
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[#E5E7EB] bg-[var(--white)] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--emerald-action)] hover:text-[var(--emerald-action)]"
            >
              →
            </button>
          </div>
        </div>

        {/* 3-column stats strip */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[#E5E7EB] rounded-[20px] border border-[#E5E7EB] bg-[var(--white)] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
          <div className="px-6 py-5 text-center">
            <p className="text-[28px] font-bold text-[var(--ink)]">4.9/5</p>
            <p className="mt-1 text-[14px] text-[#4B5563]">Average rating</p>
          </div>
          <div className="px-6 py-5 text-center">
            <p className="text-[28px] font-bold text-[var(--ink)]">00+</p>
            <p className="mt-1 text-[14px] text-[#4B5563]">Verified reviews</p>
          </div>
          <div className="px-6 py-5 text-center">
            <p className="text-[28px] font-bold text-[var(--ink)]">00%</p>
            <p className="mt-1 text-[14px] text-[#4B5563]">Client retention</p>
          </div>
        </div>

        <div className="mt-8 flex justify-center">
          <a href="#audit" className="btn-secondary">
            Read all reviews
          </a>
        </div>
      </Reveal>

      {/* Video modal */}
      {activeVideo && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`Video testimonial from ${activeVideo.name}`}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4"
          onClick={() => setActiveVideo(null)}
        >
          <div
            className="w-full max-w-[640px] overflow-hidden rounded-[20px] border border-white/10 bg-[#15181A] p-6 text-[var(--white)]"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-[16px] font-bold text-[var(--white)]">
                  {activeVideo.name}
                </p>
                <p className="text-[13px] text-[#A7B0AB]">
                  {activeVideo.company} · {activeVideo.duration}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveVideo(null)}
                aria-label="Close video modal"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/15 text-[var(--white)] hover:border-[var(--emerald)]"
              >
                ✕
              </button>
            </div>
            <div className="relative mt-4 aspect-video w-full overflow-hidden rounded-[12px] bg-[#0F1112]">
              <Image
                src={activeVideo.thumbnail}
                alt={activeVideo.name}
                fill
                className="object-cover object-top"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/40">
                <p className="rounded-full bg-[#0F1112]/90 px-4 py-2 text-[14px] font-semibold text-[var(--emerald)]">
                  Video preview placeholder ({activeVideo.duration})
                </p>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
