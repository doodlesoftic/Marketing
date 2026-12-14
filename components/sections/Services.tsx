import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function Services() {
  return (
    <section id="services" className="bg-[var(--mist)] py-14 md:py-20">
      <Reveal className="container-page">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-[660px]">
            <p className="type-eyebrow mb-3 text-[var(--emerald-action)]">
              {homeContent.services.eyebrow}
            </p>
            <h2 className="type-h2 text-[var(--ink)]">
              {homeContent.services.headline}
            </h2>
          </div>
          <p className="type-body max-w-[420px] text-[var(--body)]">
            {homeContent.services.description}
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {homeContent.services.items.map((service) => (
            <article
              key={service.id}
              className={`flex h-full flex-col overflow-hidden rounded-[20px] bg-[var(--white)] transition-[transform,box-shadow] duration-200 hover:-translate-y-1 hover:shadow-[0_18px_40px_rgba(12,12,16,0.08)] ${
                service.featured
                  ? "border-2 border-[var(--emerald)]"
                  : "border border-[var(--line)]"
              }`}
            >
              <div className="aspect-[16/10] w-full overflow-hidden border-b border-[var(--line)]">
                <Image
                  src={service.image}
                  alt={`${service.title} service illustration`}
                  width={400}
                  height={250}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col p-7">
                <h3 className="type-h3 text-[var(--ink)]">{service.title}</h3>
                <p className="mt-2.5 flex-1 text-[16px] leading-[1.65] text-[var(--body)]">
                  {service.description}
                </p>
                <a
                  href="#audit"
                  className="mt-5 inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[var(--emerald-action)] hover:underline"
                >
                  {service.linkLabel}
                </a>
              </div>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
