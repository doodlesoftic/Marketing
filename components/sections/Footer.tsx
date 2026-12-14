import Link from "next/link";
import { homeContent } from "@/content/home";

const PLAYBOOKS = [
  {
    tag: "GEO",
    readTime: "3 min read",
    title: "Lorem ipsum dolor sit amet consectetur adipiscing elit",
  },
  {
    tag: "SEO",
    readTime: "4 min read",
    title: "Sed do eiusmod tempor incididunt ut labore et dolore",
  },
  {
    tag: "PPC",
    readTime: "2 min read",
    title: "Ut enim ad minim veniam quis nostrud exercitation",
  },
];

export function Footer() {
  return (
    <footer className="border-t border-[var(--line)] bg-[var(--white)] py-14 md:py-16">
      <div className="container-page">
        {/* Top: Growth Playbooks + Newsletter */}
        <div className="grid grid-cols-1 items-center gap-8 border-b border-[var(--line)] pb-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="type-eyebrow text-[var(--emerald-action)]">
              Growth Playbooks
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {PLAYBOOKS.map((post) => (
                <a
                  key={post.title}
                  href="#work"
                  className="group flex flex-col justify-between rounded-[16px] border border-[var(--line)] bg-[var(--white)] p-5 transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_28px_rgba(12,12,16,0.06)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--emerald-tint)] px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--emerald-action)]">
                        {post.tag}
                      </span>
                      <span className="text-[12px] font-medium text-[var(--muted)]">
                        {post.readTime}
                      </span>
                    </div>
                    <p className="mt-3 text-[15px] font-bold leading-[1.45] text-[var(--ink)] transition-colors duration-200 group-hover:text-[var(--emerald-action)]">
                      {post.title}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center text-[13px] font-bold text-[var(--emerald-action)]">
                    Read playbook ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] border border-[var(--line)] bg-[var(--white)] p-6 shadow-[0_12px_32px_rgba(12,12,16,0.05)]">
            <h3 className="text-[18px] font-extrabold text-[var(--ink)]">
              Lorem ipsum dolor sit amet
            </h3>
            <p className="mt-1 text-[14px] text-[var(--body)]">
              Sed do eiusmod tempor incididunt ut labore et dolore.
            </p>
            <form
              action="#audit"
              className="mt-4 flex flex-col gap-2.5 sm:flex-row"
            >
              <label htmlFor="footer-email" className="sr-only">
                Email address
              </label>
              <input
                id="footer-email"
                type="email"
                placeholder="Email address"
                className="h-11 flex-1 rounded-[10px] border border-[var(--line)] px-3.5 text-[14px] text-[var(--ink)]"
              />
              <button
                type="submit"
                className="inline-flex h-11 shrink-0 items-center justify-center rounded-[10px] bg-[var(--emerald-action)] px-5 text-[14px] font-bold text-[var(--white)] transition-colors duration-200 hover:bg-[var(--emerald-action-hover)]"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        {/* Middle: Brand + Link Columns */}
        <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-[2fr_1fr_1fr_1fr]">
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

        {/* Bottom bar */}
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
