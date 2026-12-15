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
      className="group flex h-full flex-col overflow-hidden rounded-[20px] border border-[#E5E7EB] bg-[var(--white)] transition-[transform,border-color,box-shadow] duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--emerald-action)] [@media(hover:hover)]:hover:-translate-y-1 [@media(hover:hover)]:hover:border-[var(--emerald-action)] [@media(hover:hover)]:hover:shadow-[0_20px_50px_rgba(15,17,18,0.08)]"
    >
      <div className="flex flex-1 flex-col p-6">
        <div className="flex items-center justify-between gap-3">
          <h3 className="text-[20px] font-semibold leading-[1.25] text-[var(--ink)]">
            {title}
          </h3>
          <span
            aria-hidden="true"
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#EAF8F0] text-[16px] font-bold text-[#1B6B4A] transition-[background-color,color,transform] duration-200 [@media(hover:hover)]:group-hover:translate-x-0.5 [@media(hover:hover)]:group-hover:-translate-y-0.5 [@media(hover:hover)]:group-hover:bg-[#1B6B4A] [@media(hover:hover)]:group-hover:text-[var(--white)]"
          >
            ↗
          </span>
        </div>

        <p className="mt-2.5 line-clamp-2 text-[15px] leading-[1.5] text-[#4B5563]">
          {description}
        </p>

        <ul
          className="mt-4 flex flex-wrap gap-1.5"
          aria-label="Sub-categories"
        >
          {tags.map((tag) => (
            <li
              key={tag}
              className="inline-flex items-center whitespace-nowrap rounded-full border border-[rgba(34,163,102,0.25)] bg-[#EAF8F0] px-3 py-1.5 text-[12px] font-semibold leading-none text-[#1B6B4A]"
            >
              {tag}
            </li>
          ))}
        </ul>
      </div>

      <div className="relative mt-auto h-[140px] w-full overflow-hidden border-t border-[#E5E7EB] bg-[var(--ink)] sm:h-[160px]">
        <Image
          src={image}
          alt={alt}
          width={640}
          height={360}
          loading="lazy"
          style={{ objectPosition: imagePosition }}
          className="h-full w-full object-cover saturate-[0.9] contrast-[1.05] transition-transform duration-300 [@media(hover:hover)]:group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[rgba(27,107,74,0.40)] mix-blend-multiply"
        />
      </div>
    </a>
  );
}
