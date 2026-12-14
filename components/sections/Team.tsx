import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Team() {
  return (
    <section id="team" className="bg-[var(--white)] pb-14 md:pb-20">
      <Reveal className="container-page grid grid-cols-1 items-center gap-10 lg:grid-cols-[1fr_1.6fr] lg:gap-12">
        <div className="flex min-w-0 flex-col items-start">
          <h2 className="type-h2 text-[var(--ink)]">
            {homeContent.team.headline}
          </h2>
          <p className="type-body mt-4 text-[var(--body)]">
            {homeContent.team.description}
          </p>
          <a
            href={homeContent.team.cta.href}
            className="mt-6 inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[var(--emerald-action)] hover:underline"
          >
            {homeContent.team.cta.label}
          </a>
        </div>

        <div className="min-w-0">
          <Image
            src={homeContent.team.image}
            alt="Marketing agency team illustration"
            width={640}
            height={420}
            className="h-auto w-full rounded-[24px] border border-[var(--line)]"
          />
        </div>
      </Reveal>
    </section>
  );
}
