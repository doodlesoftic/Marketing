import Link from "next/link";
import { homeContent } from "@/content/home";

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--white)] py-14 md:py-16">
      <div className="container-page">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
          <div className="min-w-0">
            <Link
              href="#"
              className="inline-flex items-center gap-3 rounded-[10px]"
              aria-label="Home"
            >
              <span
                className="inline-flex h-9 w-9 shrink-0 rounded-[10px] bg-[var(--emerald)]"
                aria-hidden="true"
              />
              <span className="text-[18px] font-extrabold tracking-tight text-[var(--ink)]">
                {homeContent.footer.logoText}
              </span>
            </Link>
            <p className="mt-4 max-w-[320px] text-[15px] leading-[1.65] text-[var(--body)]">
              {homeContent.footer.description}
            </p>
            <div className="mt-5 flex flex-col gap-2 text-[13px]">
              <p className="w-fit rounded-[6px] border border-dashed border-[var(--emerald-action)]/40 bg-[var(--emerald-tint)] px-2.5 py-1 font-medium text-[var(--emerald-action)]">
                {homeContent.ctaForm.phone}
              </p>
              <p className="w-fit rounded-[6px] border border-dashed border-[var(--emerald-action)]/40 bg-[var(--emerald-tint)] px-2.5 py-1 font-medium text-[var(--emerald-action)]">
                {homeContent.ctaForm.email}
              </p>
              <p className="w-fit rounded-[6px] border border-dashed border-[var(--emerald-action)]/40 bg-[var(--emerald-tint)] px-2.5 py-1 font-medium text-[var(--emerald-action)]">
                {homeContent.ctaForm.hours}
              </p>
            </div>
          </div>

          {homeContent.footer.columns.map((col) => (
            <div key={col.title} className="min-w-0">
              <h3 className="text-[14px] font-bold uppercase tracking-[0.08em] text-[var(--ink)]">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-[32px] items-center text-[15px] text-[var(--body)] hover:text-[var(--emerald-action)]"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[var(--line)] pt-8 sm:flex-row sm:items-center">
          <p className="text-[14px] text-[var(--muted)]">
            {homeContent.footer.copyright}
          </p>
          <div className="flex items-center gap-6">
            {homeContent.footer.legal.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[14px] text-[var(--muted)] hover:text-[var(--ink)]"
              >
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
