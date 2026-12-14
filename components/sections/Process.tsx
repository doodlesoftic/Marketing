import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Process() {
  return (
    <section className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page">
        <h2 className="type-h2 text-[var(--ink)]">
          {homeContent.process.headline}
        </h2>

        <ol className="mt-12 grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-4">
          {homeContent.process.steps.map((item, idx) => (
            <li
              key={item.step}
              className={`border-t-[3px] pt-6 ${
                idx === 0
                  ? "border-t-[var(--emerald)]"
                  : "border-t-[var(--line)]"
              }`}
            >
              <p className="text-[13px] font-bold tracking-[0.08em] text-[var(--emerald-action)]">
                {item.step}
              </p>
              <h3 className="type-h3 mt-2 text-[var(--ink)]">{item.title}</h3>
              <p className="mt-2 text-[16px] leading-[1.65] text-[var(--body)]">
                {item.description}
              </p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
