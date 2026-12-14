import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Industries() {
  return (
    <section id="industries" className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page">
        <h2 className="type-h2 text-center text-[var(--ink)]">
          {homeContent.industries.headline}
        </h2>

        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {homeContent.industries.items.map((item) => (
            <a
              key={item.name}
              href="#audit"
              className="group flex min-h-[112px] flex-col justify-between rounded-[16px] border border-[var(--line)] bg-[var(--white)] p-6 transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(12,12,16,0.08)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="text-[18px] font-bold text-[var(--ink)]">
                  {item.name}
                </span>
                <span
                  aria-hidden="true"
                  className="text-[18px] font-bold text-[var(--emerald-action)] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </div>
              <p className="mt-3 text-[14px] text-[var(--muted)]">{item.sub}</p>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
