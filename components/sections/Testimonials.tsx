"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";

const FILTER_CAPSULES = [
  "All",
  "Amazing Results",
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
      highlight: string;
      quote: string;
      name: string;
      company: string;
    }
  | {
      type: "video";
      tag: string;
      duration: string;
      thumbnail: string;
      quote: string;
      name: string;
      company: string;
    };

const TESTIMONIALS: TestimonialItem[] = [
  {
    type: "quote",
    tag: "Amazing Results",
    highlight: "0.0x return in 00 months",
    quote:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
    name: "Lorem Ipsum",
    company: "Dolor Sit Amet",
  },
  {
    type: "video",
    tag: "GEO",
    duration: "01:42",
    thumbnail: "/images/testimonial-video-1.jpg",
    quote: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
    name: "Amet Consectetur",
    company: "Adipiscing Co",
  },
  {
    type: "quote",
    tag: "SEO",
    highlight: "+000% organic traffic",
    quote:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    name: "Consectetur Elit",
    company: "Tempor Incididunt",
  },
  {
    type: "video",
    tag: "PPC",
    duration: "02:15",
    thumbnail: "/images/testimonial-video-2.jpg",
    quote: "Duis aute irure dolor in reprehenderit in voluptate velit.",
    name: "Labore Dolore",
    company: "Magna Group",
  },
  {
    type: "quote",
    tag: "Social",
    highlight: "00+ qualified leads monthly",
    quote:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
    name: "Magna Aliqua",
    company: "Exercitation Co",
  },
  {
    type: "video",
    tag: "Web Design",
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
  index,
}: {
  item: TestimonialItem;
  index: number;
}) {
  if (item.type === "video") {
    return (
      <article className="flex w-[296px] shrink-0 flex-col justify-between overflow-hidden rounded-[20px] border border-[#2A2A33] bg-[var(--ink)] text-[var(--white)] sm:w-[360px]">
        <div className="relative flex aspect-[16/9] w-full items-center justify-center overflow-hidden bg-[#14141B]">
          <Image
            src={item.thumbnail}
            alt={`${item.name} video testimonial`}
            fill
            sizes="(max-width: 640px) 296px, 360px"
            className="object-cover object-top"
          />
          <div className="absolute inset-0 bg-[#0C0C10]/35" />
          <span className="relative z-10 inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--emerald)] text-[var(--ink)] shadow-[0_0_24px_rgba(16,185,129,0.45)]">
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
          <span className="absolute top-3 left-3 rounded-full bg-[#0C0C10]/85 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--emerald)]">
            Video · {item.tag}
          </span>
          <span className="absolute right-3 bottom-3 rounded-[6px] bg-[#0C0C10]/85 px-2 py-0.5 text-[12px] font-semibold text-[var(--white)]">
            {item.duration}
          </span>
        </div>

        <div className="flex flex-1 flex-col justify-between p-6">
          <p className="text-[17px] font-semibold leading-[1.5] text-[var(--white)]">
            &ldquo;{item.quote}&rdquo;
          </p>
          <div className="mt-5 flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--emerald)] text-[13px] font-bold text-[var(--ink)]"
            >
              0{index + 1}
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-[var(--white)]">
                {item.name}
              </p>
              <p className="text-[13px] text-[#A1A1AA]">{item.company}</p>
            </div>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="flex w-[296px] shrink-0 flex-col justify-between rounded-[20px] border border-[#2A2A33] bg-[var(--ink)] p-7 text-[var(--white)] sm:w-[360px]">
      <div>
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-3">
            <span
              aria-hidden="true"
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[var(--emerald)]/15 text-[13px] font-bold text-[var(--emerald)]"
            >
              0{index + 1}
            </span>
            <div className="min-w-0">
              <p className="text-[15px] font-bold text-[var(--white)]">
                {item.name}
              </p>
              <p className="text-[13px] text-[#A1A1AA]">{item.company}</p>
            </div>
          </div>

          <div
            className="flex items-center gap-0.5 text-[var(--emerald)]"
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

        <p className="mt-5 text-[18px] font-extrabold text-[var(--emerald)]">
          {item.highlight}
        </p>

        <blockquote className="mt-2.5 text-[15px] leading-[1.6] text-[#D1D1D9]">
          &ldquo;{item.quote}&rdquo;
        </blockquote>
      </div>

      <div className="mt-6 flex items-center justify-between border-t border-[#2A2A33] pt-4">
        <span className="rounded-full bg-[#14141B] px-3 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--emerald-on-ink)]">
          {item.tag}
        </span>
        <span className="text-[12px] font-medium text-[#A1A1AA]">Verified</span>
      </div>
    </article>
  );
}

export function Testimonials() {
  const [activeFilter, setActiveFilter] = useState<string>("All");
  const scrollRef = useRef<HTMLDivElement>(null);

  const isAll = activeFilter === "All";
  const filtered = isAll
    ? TESTIMONIALS
    : TESTIMONIALS.filter((item) => item.tag === activeFilter);

  const loopItems = [...TESTIMONIALS, ...TESTIMONIALS];

  function scrollByCard(direction: "prev" | "next") {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({
      left: direction === "next" ? 404 : -404,
      behavior: "smooth",
    });
  }

  return (
    <section className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page">
        <div className="mx-auto max-w-[680px] text-center">
          <p className="type-eyebrow mb-3 text-[var(--emerald-action)]">
            Testimonials
          </p>
          <h2 className="type-h2 text-[var(--ink)]">
            Lorem ipsum{" "}
            <span className="text-[var(--emerald-head)]">dolor sit amet</span>
          </h2>
          <p className="type-body mt-3 text-[var(--body)]">
            Filter by service or by what matters to you.
          </p>
        </div>

        {/* Filter capsules */}
        <div
          className="mt-8 flex flex-wrap items-center justify-center gap-2.5"
          role="tablist"
          aria-label="Filter testimonials"
        >
          {FILTER_CAPSULES.map((capsule) => {
            const isActive = activeFilter === capsule;
            return (
              <button
                key={capsule}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(capsule)}
                className={`min-h-[40px] rounded-full px-4 py-2 text-[14px] font-semibold transition-colors duration-200 ${
                  isActive
                    ? "bg-[var(--emerald-action)] text-[var(--white)]"
                    : "border border-[var(--line)] bg-[var(--white)] text-[var(--body)] hover:border-[var(--emerald)] hover:text-[var(--ink)]"
                }`}
              >
                {capsule}
              </button>
            );
          })}
        </div>
      </Reveal>

      {isAll ? (
        /* Default "All": Full-bleed continuous left-to-right marquee */
        <div className="relative mt-10 w-full overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-[var(--white)] to-transparent sm:w-24"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-[var(--white)] to-transparent sm:w-24"
          />

          <div className="animate-marquee-ltr gap-6 px-3">
            {loopItems.map((item, idx) => (
              <TestimonialCard
                key={`${item.name}-${idx}`}
                item={item}
                index={idx % TESTIMONIALS.length}
              />
            ))}
          </div>
        </div>
      ) : (
        /* Specific filter: Static showcase (no slider) + bottom arrows if > 3 items */
        <div className="container-page mt-10">
          <div
            ref={scrollRef}
            className="flex snap-x snap-mandatory justify-start gap-6 overflow-x-auto pb-2 lg:justify-center"
          >
            {filtered.map((item, idx) => (
              <div key={`${item.name}-${idx}`} className="snap-start">
                <TestimonialCard item={item} index={idx} />
              </div>
            ))}
          </div>

          {filtered.length > 3 && (
            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => scrollByCard("prev")}
                aria-label="Previous testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--white)] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--emerald)] hover:text-[var(--emerald-action)]"
              >
                ←
              </button>
              <button
                type="button"
                onClick={() => scrollByCard("next")}
                aria-label="Next testimonial"
                className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--line)] bg-[var(--white)] text-[var(--ink)] transition-colors duration-200 hover:border-[var(--emerald)] hover:text-[var(--emerald-action)]"
              >
                →
              </button>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
