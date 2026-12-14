import { homeContent } from "@/content/home";

export function TrustStrip() {
  return (
    <section className="border-y border-[var(--line)] bg-[var(--white)] py-7">
      <div className="container-page flex flex-col items-start justify-between gap-4 md:flex-row md:items-center">
        <p className="shrink-0 text-[14px] font-semibold text-[var(--muted)]">
          {homeContent.trustStrip.label}
        </p>
        <div className="flex flex-wrap items-center gap-x-8 gap-y-3">
          {homeContent.trustStrip.logos.map((logo) => (
            <span
              key={logo}
              className="text-[14px] font-extrabold tracking-[0.08em] text-[var(--muted)] opacity-70"
            >
              {logo}
            </span>
          ))}
        </div>
      </div>
    </section>
  );
}
