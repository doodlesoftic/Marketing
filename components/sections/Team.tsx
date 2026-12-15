import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Team() {
  return (
    <section id="team" className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.5fr] lg:gap-14">
        <div className="flex min-w-0 flex-col items-start">
          <p className="type-eyebrow mb-3 text-[var(--emerald-action)]">
            Our team
          </p>
          <h2 className="type-h2 text-[var(--ink)]">
            {homeContent.team.headline}
          </h2>
          <p className="type-body mt-4 text-[var(--body)]">
            {homeContent.team.description}
          </p>

          <div className="mt-6 flex flex-wrap gap-3">
            <div className="rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-4 py-2.5">
              <p className="text-[18px] font-extrabold text-[var(--ink)]">00+</p>
              <p className="text-[12px] font-medium text-[var(--muted)]">
                Lorem specialists
              </p>
            </div>
            <div className="rounded-[12px] border border-[var(--line)] bg-[var(--white)] px-4 py-2.5">
              <p className="text-[18px] font-extrabold text-[var(--emerald-action)]">
                00%
              </p>
              <p className="text-[12px] font-medium text-[var(--muted)]">
                Client retention
              </p>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-4">
            <a href={homeContent.team.cta.href} className="btn-secondary">
              {homeContent.team.cta.label}
            </a>
            <div className="flex -space-x-2.5" aria-hidden="true">
              {["01", "02", "03", "04"].map((n, i) => (
                <span
                  key={n}
                  className={`inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--white)] text-[12px] font-bold ${
                    i % 2 === 0
                      ? "bg-[var(--emerald-tint)] text-[var(--emerald-action)]"
                      : "bg-[var(--ink)] text-[var(--white)]"
                  }`}
                >
                  {n}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="relative min-w-0 overflow-hidden rounded-[20px] border border-[var(--line)] shadow-[0_24px_60px_rgba(12,12,16,0.08)]">
          <div className="relative aspect-[16/10] w-full">
            <Image
              src="/images/team-photo.jpg"
              alt="Marketing agency team collaborating"
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[#047857]/20"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-4 bg-[var(--ink)] px-6 py-4 text-[var(--white)]">
            <div className="flex items-center gap-3">
              <span className="h-2.5 w-2.5 rounded-full bg-[var(--emerald)]" />
              <p className="text-[14px] font-semibold text-[var(--white)]">
                Lorem ipsum · Dolor sit amet · Consectetur
              </p>
            </div>
            <span className="text-[13px] font-bold text-[var(--emerald)]">
              00+ Lorem Experts
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
