"use client";

import { useState } from "react";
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
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  }

  return (
    <footer className="border-t border-[#2A2A33] bg-[var(--ink)] py-14 text-[var(--white)] md:py-16">
      <div className="container-page">
        {/* Top: Growth Playbooks + Newsletter */}
        <div className="grid grid-cols-1 items-start gap-8 border-b border-[#2A2A33] pb-12 lg:grid-cols-[1.6fr_1fr]">
          <div>
            <p className="type-eyebrow text-[var(--emerald-on-ink)]">
              Growth Playbooks
            </p>
            <div className="mt-5 grid grid-cols-1 gap-5 sm:grid-cols-3">
              {PLAYBOOKS.map((post) => (
                <a
                  key={post.title}
                  href="#work"
                  className="group flex flex-col justify-between rounded-[16px] border border-[#2A2A33] bg-[#14141B] p-5 transition-[transform,border-color] duration-200 hover:-translate-y-0.5 hover:border-[var(--emerald)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-full bg-[var(--emerald)]/15 px-2.5 py-0.5 text-[11px] font-bold uppercase tracking-[0.06em] text-[var(--emerald)]">
                        {post.tag}
                      </span>
                      <span className="text-[12px] font-medium text-[#A1A1AA]">
                        {post.readTime}
                      </span>
                    </div>
                    <p className="mt-3 text-[15px] font-bold leading-[1.45] text-[var(--white)] transition-colors duration-200 group-hover:text-[var(--emerald)]">
                      {post.title}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center text-[13px] font-bold text-[var(--emerald)]">
                    Read playbook ↗
                  </span>
                </a>
              ))}
            </div>
          </div>

          <div className="rounded-[20px] border border-[#2A2A33] bg-[#14141B] p-6">
            <h3 className="text-[18px] font-extrabold text-[var(--white)]">
              Lorem ipsum dolor sit amet
            </h3>
            <p className="mt-1 text-[14px] text-[#A1A1AA]">
              Sed do eiusmod tempor incididunt ut labore et dolore.
            </p>

            {subscribed ? (
              <p className="mt-4 rounded-[10px] border border-[var(--emerald)]/40 bg-[var(--emerald)]/10 px-4 py-3 text-[14px] font-semibold text-[#D1FAE5]">
                Subscribed. Thank you for joining.
              </p>
            ) : (
              <form
                onSubmit={handleSubscribe}
                noValidate
                className="mt-4 flex flex-col gap-2.5 sm:flex-row"
              >
                <label htmlFor="footer-email" className="sr-only">
                  Email address
                </label>
                <input
                  id="footer-email"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Email address"
                  className="h-11 flex-1 rounded-[10px] border border-[#2A2A33] bg-[#0C0C10] px-3.5 text-[14px] text-[var(--white)] placeholder:text-[#6B6B76]"
                />
                <button
                  type="submit"
                  className="inline-flex h-11 shrink-0 items-center justify-center rounded-[10px] bg-[var(--emerald)] px-5 text-[14px] font-bold text-[var(--ink)] transition-colors duration-200 hover:bg-[#34D399]"
                >
                  Subscribe
                </button>
              </form>
            )}
            {error && (
              <p className="mt-2 text-[12px] text-[#FCA5A5]">{error}</p>
            )}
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
              <span className="text-[18px] font-extrabold tracking-tight text-[var(--white)]">
                {homeContent.footer.logoText}
              </span>
            </Link>
            <p className="mt-4 max-w-[320px] text-[15px] leading-[1.65] text-[#A1A1AA]">
              {homeContent.footer.description}
            </p>
            <div className="mt-5 flex flex-col gap-2.5 text-[14px] text-white/75">
              <p className="inline-flex items-center gap-2.5">
                <span className="text-[var(--emerald)]" aria-hidden="true">☎</span>
                <span>{homeContent.ctaForm.phone}</span>
              </p>
              <p className="inline-flex items-center gap-2.5">
                <span className="text-[var(--emerald)]" aria-hidden="true">✉</span>
                <span>{homeContent.ctaForm.email}</span>
              </p>
              <p className="inline-flex items-center gap-2.5">
                <span className="text-[var(--emerald)]" aria-hidden="true">◷</span>
                <span>{homeContent.ctaForm.hours}</span>
              </p>
            </div>
          </div>

          {homeContent.footer.columns.map((col) => (
            <div key={col.title} className="min-w-0">
              <h3 className="text-[14px] font-bold uppercase tracking-[0.08em] text-[var(--white)]">
                {col.title}
              </h3>
              <ul className="mt-4 flex flex-col gap-2.5">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a
                      href={link.href}
                      className="inline-flex min-h-[32px] items-center text-[15px] text-white/75 transition-colors duration-200 hover:text-[var(--emerald)] hover:underline"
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
        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-[#2A2A33] pt-8 sm:flex-row sm:items-center">
          <p className="text-[14px] text-[#A1A1AA]">
            {homeContent.footer.copyright}
          </p>
          <div className="flex items-center gap-6">
            {homeContent.footer.legal.map((item) => (
              <a
                key={item.label}
                href={item.href}
                className="text-[14px] text-white/70 transition-colors duration-200 hover:text-[var(--white)] hover:underline"
              >
                {item.label}
              </a>
            ))}
            <a
              href="#"
              className="text-[14px] font-semibold text-[var(--emerald)] transition-colors duration-200 hover:underline"
            >
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
