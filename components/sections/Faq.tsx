import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Faq() {
  return (
    <section id="faq" className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page grid grid-cols-1 items-start gap-10 lg:grid-cols-[1fr_2fr] lg:gap-12">
        <div className="min-w-0">
          <h2 className="type-h2 text-[var(--ink)]">
            {homeContent.faq.headline}
          </h2>
        </div>

        <div className="flex min-w-0 flex-col gap-3">
          {homeContent.faq.items.map((item, idx) => (
            <details
              key={item.question}
              open={idx === 0}
              className="group rounded-[16px] border border-[var(--line)] bg-[var(--white)] p-6"
            >
              <summary className="flex min-h-[44px] cursor-pointer list-none items-center justify-between gap-4 text-[18px] font-bold text-[var(--ink)] [&::-webkit-details-marker]:hidden">
                <span>{item.question}</span>
                <span
                  aria-hidden="true"
                  className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-[22px] font-medium text-[var(--emerald-action)] transition-transform duration-200 group-open:rotate-45"
                >
                  +
                </span>
              </summary>
              <p className="mt-3 text-[16px] leading-[1.65] text-[var(--body)]">
                {item.answer}
              </p>
            </details>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
