import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Testimonials() {
  const items = homeContent.testimonials.items;
  const loopItems = [...items, ...items];

  return (
    <section className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page">
        <h2 className="type-h2 text-center text-[var(--ink)]">
          {homeContent.testimonials.headline}
        </h2>
      </Reveal>

      {/* Full-bleed continuous left-to-right marquee */}
      <div className="mt-12 w-full overflow-hidden">
        <div className="animate-marquee-ltr gap-6 px-3">
          {loopItems.map((item, idx) =>
            item.type === "video" ? (
              <article
                key={`${item.name}-${idx}`}
                className="flex w-[340px] shrink-0 flex-col justify-between overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--ink)] text-[var(--white)] sm:w-[380px]"
              >
                <div className="relative flex aspect-[16/10] w-full items-center justify-center bg-[#14141B]">
                  <span className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-[var(--emerald)] text-[var(--ink)] shadow-[0_0_24px_rgba(16,185,129,0.4)]">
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
                  <span className="absolute top-3 left-3 rounded-full bg-[#0C0C10]/80 px-2.5 py-1 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--emerald)]">
                    Video
                  </span>
                  <span className="absolute right-3 bottom-3 rounded-[6px] bg-[#0C0C10]/80 px-2 py-0.5 text-[12px] font-semibold text-[var(--white)]">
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
                      0{(idx % items.length) + 1}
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
            ) : (
              <article
                key={`${item.name}-${idx}`}
                className="flex w-[340px] shrink-0 flex-col justify-between rounded-[20px] border border-[var(--line)] bg-[var(--white)] p-8 sm:w-[380px]"
              >
                <div>
                  <div
                    className="flex items-center gap-1 text-[var(--emerald-action)]"
                    aria-label="5 out of 5 stars"
                  >
                    {Array.from({ length: 5 }).map((_, i) => (
                      <svg
                        key={i}
                        width="16"
                        height="16"
                        viewBox="0 0 20 20"
                        fill="currentColor"
                        aria-hidden="true"
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.446a1 1 0 00-1.175 0l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                      </svg>
                    ))}
                  </div>
                  <blockquote className="mt-5 text-[18px] font-semibold leading-[1.6] text-[var(--ink)]">
                    &ldquo;{item.quote}&rdquo;
                  </blockquote>
                </div>

                <div className="mt-8 flex items-center gap-3.5">
                  <span
                    aria-hidden="true"
                    className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--emerald-tint)] text-[14px] font-bold text-[var(--emerald-action)]"
                  >
                    0{(idx % items.length) + 1}
                  </span>
                  <div className="min-w-0">
                    <p className="text-[16px] font-bold text-[var(--ink)]">
                      {item.name}
                    </p>
                    <p className="text-[14px] text-[var(--muted)]">{item.company}</p>
                  </div>
                </div>
              </article>
            )
          )}
        </div>
      </div>
    </section>
  );
}
