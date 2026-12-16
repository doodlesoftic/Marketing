import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

const TEAM_AVATARS = [
  { initials: "AM", tone: "bg-[#EAF8F0] text-[#1B6B4A]" },
  { initials: "KL", tone: "bg-[#0F1112] text-[#FFFFFF]" },
  { initials: "SR", tone: "bg-[#1B6B4A] text-[#FFFFFF]" },
  { initials: "JD", tone: "bg-[#EAF8F0] text-[#1B6B4A]" },
];

export function Team() {
  return (
    <section id="team" className="bg-[var(--white)] py-10 md:py-14">
      <Reveal className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left (desktop) / Bottom (mobile): Text */}
        <div className="order-2 flex min-w-0 flex-col items-start lg:order-1 lg:col-span-5">
          <p className="mb-3 text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--emerald-action)]">
            Our team
          </p>
          <h2 className="max-w-[460px] text-balance text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[var(--ink)]">
            {homeContent.team.headline}
          </h2>
          <p className="mt-4 max-w-[460px] text-[17px] leading-[1.6] text-[#4B5563]">
            {homeContent.team.description}
          </p>

          <div className="mt-6 grid w-full max-w-[360px] grid-cols-2 gap-4">
            <div className="flex min-h-[88px] min-w-[140px] flex-col justify-center rounded-[16px] border border-[#E5E7EB] bg-[var(--white)] px-5 py-4">
              <p className="text-[28px] font-bold leading-none text-[var(--ink)]">
                00+
              </p>
              <p className="mt-1.5 text-[14px] font-medium text-[#4B5563]">
                Lorem specialists
              </p>
            </div>
            <div className="flex min-h-[88px] min-w-[140px] flex-col justify-center rounded-[16px] border border-[#E5E7EB] bg-[var(--white)] px-5 py-4">
              <p className="text-[28px] font-bold leading-none text-[var(--ink)]">
                00%
              </p>
              <p className="mt-1.5 text-[14px] font-medium text-[#4B5563]">
                Client retention
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href={homeContent.team.cta.href}
              className="group inline-flex h-12 items-center justify-center rounded-[12px] bg-gradient-to-r from-[#1B6B4A] to-[#22A366] px-6 text-[15px] font-bold text-[var(--white)] shadow-[0_4px_14px_rgba(27,107,74,0.28)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(27,107,74,0.36)]"
            >
              <span>{homeContent.team.cta.label}</span>
              <span
                aria-hidden="true"
                className="ml-2 inline-block transition-transform duration-200 group-hover:translate-x-1"
              >
                →
              </span>
            </a>

            <div className="flex items-center gap-3">
              <div className="flex -space-x-2.5" aria-hidden="true">
                {TEAM_AVATARS.map((av) => (
                  <span
                    key={av.initials}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-[12px] font-bold ring-2 ring-[var(--white)] ${av.tone}`}
                  >
                    {av.initials}
                  </span>
                ))}
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EAF8F0] text-[12px] font-bold text-[#1B6B4A] ring-2 ring-[var(--white)]">
                  +00
                </span>
              </div>
              <span className="text-[14px] font-medium text-[#4B5563]">
                Meet 00+ specialists
              </span>
            </div>
          </div>
        </div>

        {/* Right (desktop) / Top (mobile): Image card */}
        <div className="order-1 min-w-0 overflow-hidden rounded-[24px] border border-[#E5E7EB] shadow-[0_30px_80px_rgba(15,17,18,0.10)] lg:order-2 lg:col-span-7">
          <div className="relative aspect-[16/10] max-h-[380px] w-full">
            <Image
              src="/images/team-photo.jpg"
              alt="Marketing agency team collaborating"
              fill
              sizes="(max-width: 1024px) 100vw, 720px"
              className="object-cover object-[center_30%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[rgba(27,107,74,0.12)]"
            />
            <span className="absolute top-4 left-4 rounded-full bg-[#0F1112]/85 px-3 py-1 text-[12px] font-semibold text-[var(--white)]">
              Remote-first
            </span>
          </div>

          <div className="flex h-14 items-center justify-between gap-4 bg-[#15181A] px-6 text-[var(--white)]">
            <div className="flex min-w-0 items-center gap-3">
              <span className="relative flex h-2.5 w-2.5 shrink-0">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--emerald)] opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-[var(--emerald)]" />
              </span>
              <p className="truncate text-[14px] font-medium text-[var(--white)]">
                Lorem ipsum · Dolor sit amet · Consectetur
              </p>
            </div>
            <span className="shrink-0 text-[14px] font-semibold text-[var(--emerald)]">
              00+ Lorem Experts
            </span>
          </div>
        </div>
      </Reveal>
    </section>
  );
}
