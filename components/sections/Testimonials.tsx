import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Testimonials() {
  return (
    <section className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page">
        <h2 className="type-h2 text-center text-[var(--ink)]">
          {homeContent.testimonials.headline}
        </h2>

        <div className="mt-12 flex snap-x snap-mandatory gap-6 overflow-x-auto pb-2 md:grid md:grid-cols-3 md:overflow-visible md:pb-0">
          {homeContent.testimonials.items.map((item, idx) => (
            <article
              key={idx}
              className="flex min-w-[85%] snap-start flex-col justify-between rounded-[20px] border border-[var(--line)] bg-[var(--white)] p-8 md:min-w-0"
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
                <blockquote className="mt-5 text-[19px] font-semibold leading-[1.6] text-[var(--ink)]">
                  &ldquo;{item.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-8 flex items-center gap-3.5">
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[var(--emerald-tint)] text-[14px] font-bold text-[var(--emerald-action)]"
                >
                  0{idx + 1}
                </span>
                <div className="min-w-0">
                  <p className="text-[16px] font-bold text-[var(--ink)]">
                    {item.name}
                  </p>
                  <p className="text-[14px] text-[var(--muted)]">{item.company}</p>
                </div>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
