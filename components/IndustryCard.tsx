import Image from "next/image";

export interface IndustryCardProps {
  title: string;
  description: string;
  tags: readonly [string, string, string];
  href: string;
  image: string;
  alt: string;
  imagePosition: string;
}

export function IndustryCard({
  title,
  description,
  tags,
  href,
  image,
  alt,
  imagePosition,
}: IndustryCardProps) {
  return (
    <a
      href={href}
      aria-label={title}
      className="group flex h-full flex-col overflow-hidden rounded-[16px] border border-black/[0.08] bg-[var(--white)] transition-[transform,border-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--emerald-action)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[var(--emerald-head)] [@media(hover:hover)]:hover:shadow-[0_18px_40px_rgba(12,12,16,0.08)]"
    >
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[22px] font-semibold leading-[1.25] tracking-[-0.015em] text-[var(--ink)]">
            {title}
          </h3>
          <span
            aria-hidden="true"
            className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[var(--emerald-tint)] text-[17px] font-bold text-[var(--emerald-action)] transition-[background-color,color,transform] duration-200 [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:bg-[var(--emerald-action)] [@media(hover:hover)]:group-hover:text-[var(--white)]"
          >
            ↗
          </span>
        </div>

        <p className="mt-2.5 text-[15px] leading-[1.55] text-[#4b5563]">
          {description}
        </p>

        <ul
          className="mt-auto flex flex-wrap gap-1.5 pt-5"
          aria-label="Sub-categories"
        >
          {tags.map((tag) => (
            <li
              key={tag}
              className="inline-flex items-center whitespace-nowrap rounded-full border border-[var(--emerald)]/25 bg-[var(--emerald-tint)] px-2.5 py-1 text-[12.5px] font-semibold leading-none text-[var(--emerald-action)]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-auto aspect-[16/9] w-full overflow-hidden border-t border-black/[0.08] bg-[var(--ink)]">
        <Image
          src={image}
          alt={alt}
          width={640}
          height={360}
          loading="lazy"
          style={{ objectPosition: imagePosition }}
          className="h-full w-full object-cover saturate-[0.9] contrast-[1.05] transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-105"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#047857]/40 via-[#0C0C10]/10 to-transparent"
        />
      </div>
    </a>
  );
}
