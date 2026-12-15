"use client";

import { useState } from "react";
import Link from "next/link";
import { homeContent } from "@/content/home";

const PLAYBOOKS = [
  {
    tag: "GEO",
    readTime: "3 min read",
    title: "Lorem ipsum dolor sit amet consectetur adipiscing elit",
    description:
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
  },
  {
    tag: "SEO",
    readTime: "4 min read",
    title: "Sed do eiusmod tempor incididunt ut labore et dolore",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
  {
    tag: "PPC",
    readTime: "2 min read",
    title: "Ut enim ad minim veniam quis nostrud exercitation",
    description:
      "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum.",
  },
];

export function Footer() {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  function handleSubscribe(e: React.FormEvent) {
    e.preventDefault();
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return;
    }
    setError("");
    setSubscribed(true);
    setEmail("");
  }

  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[#0F1112] text-[var(--white)]">
      {/* Block 1: Growth Playbooks + Newsletter strip */}
      <div className="container-page pt-16 pb-16 md:pt-24">
        <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[var(--emerald)]">
              Growth Playbooks
            </p>
            <h2 className="mt-2 text-[clamp(28px,3.5vw,40px)] font-extrabold leading-[1.15] tracking-[-0.02em] text-[var(--white)]">
              Lorem ipsum dolor sit amet
            </h2>
          </div>
          <a
            href="#work"
            className="inline-flex items-center text-[15px] font-semibold text-[var(--emerald)] hover:underline"
          >
            View all playbooks →
          </a>
        </div>

        <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {PLAYBOOKS.map((post) => (
            <a
              key={post.title}
              href="#work"
              className="group flex h-full flex-col rounded-[20px] border border-white/[0.08] bg-[#15181A] p-6 transition-[transform,border-color] duration-200 hover:-translate-y-1 hover:border-[var(--emerald)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--emerald)]"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-[var(--emerald)]/15 px-2.5 py-0.5 text-[12px] font-bold uppercase tracking-[0.06em] text-[var(--emerald)]">
                  {post.tag}
                </span>
                <span className="text-[13px] font-medium text-[#A7B0AB]">
                  {post.readTime}
                </span>
              </div>
              <h3 className="mt-3 line-clamp-3 text-[18px] font-semibold leading-[1.4] text-[var(--white)] transition-colors duration-200 group-hover:text-[var(--emerald)]">
                {post.title}
              </h3>
              <p className="mt-2 line-clamp-2 text-[14px] leading-[1.55] text-[#A7B0AB]">
                {post.description}
              </p>
              <span className="mt-auto inline-flex items-center pt-5 text-[14px] font-bold text-[var(--emerald)]">
                <span>Read playbook</span>
                <span
                  aria-hidden="true"
                  className="ml-1.5 inline-block transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                >
                  ↗
                </span>
              </span>
            </a>
          ))}
        </div>

        {/* Full-width Newsletter strip */}
        <div className="relative mt-8 overflow-hidden rounded-[24px] border border-white/[0.08] bg-gradient-to-r from-[#15181A] to-[rgba(27,107,74,0.25)] p-8">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -bottom-16 h-56 w-56 rounded-full bg-[var(--emerald)] opacity-15 blur-3xl"
          />
          <div className="relative z-10 grid grid-cols-1 items-center gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6">
              <h3 className="text-[20px] font-extrabold text-[var(--white)]">
                Lorem ipsum dolor sit amet
              </h3>
              <p className="mt-1.5 text-[15px] text-[#A7B0AB]">
                Sed do eiusmod tempor incididunt ut labore et dolore.
              </p>
            </div>

            <div className="lg:col-span-6">
              {subscribed ? (
                <p className="rounded-[12px] border border-[var(--emerald)]/40 bg-[var(--emerald)]/10 px-4 py-3.5 text-[14px] font-semibold text-[#D1FAE5]">
                  Subscribed. Thank you for joining.
                </p>
              ) : (
                <form
                  onSubmit={handleSubscribe}
                  noValidate
                  className="flex flex-col gap-3 sm:flex-row"
                >
                  <input
                    id="footer-email"
                    type="email"
                    aria-label="Email address"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email address"
                    className="h-[52px] flex-1 rounded-[12px] border border-white/[0.12] bg-[#0F1112] px-4 text-[15px] text-[var(--white)] placeholder:text-[#8A8F8C] focus:border-[var(--emerald)] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex h-[52px] shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-r from-[#1B6B4A] to-[#22A366] px-6 text-[15px] font-bold text-[var(--white)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5"
                  >
                    Subscribe
                  </button>
                </form>
              )}
              {error ? (
                <p className="mt-2 text-[13px] text-[#FCA5A5]">{error}</p>
              ) : (
                <p className="mt-2 text-[13px] text-[#8E9993]">
                  No spam. Unsubscribe anytime.
                </p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Block 2: Footer links & brand */}
      <div className="border-t border-white/[0.08] pt-16">
        <div className="container-page">
          <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-11 lg:gap-16">
            {/* Brand: 5 cols */}
            <div className="min-w-0 lg:col-span-5">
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
              <p className="mt-4 max-w-[320px] text-[15px] leading-[1.65] text-[#A7B0AB]">
                {homeContent.footer.description}
              </p>

              {/* Social icon buttons */}
              <div className="mt-5 flex items-center gap-2.5">
                {["X", "in", "IG"].map((label) => (
                  <a
                    key={label}
                    href="#audit"
                    aria-label={label}
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-white/[0.12] text-[13px] font-bold text-[#C9CFCB] transition-colors duration-200 hover:border-[var(--emerald)] hover:text-[var(--emerald)]"
                  >
                    {label}
                  </a>
                ))}
              </div>

              {/* TODO: Replace placeholder contact details before launch */}
              <div className="mt-6 flex flex-col gap-2.5 text-[14px] text-[#C9CFCB]">
                <a
                  href="tel:+10000000000"
                  className="inline-flex w-fit items-center gap-2.5 hover:text-[var(--white)]"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[var(--emerald)]/15 text-[var(--emerald)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                    </svg>
                  </span>
                  <span>{homeContent.ctaForm.phone}</span>
                </a>
                <a
                  href="mailto:hello@example.com"
                  className="inline-flex w-fit items-center gap-2.5 hover:text-[var(--white)]"
                >
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[var(--emerald)]/15 text-[var(--emerald)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                      <polyline points="22,6 12,13 2,6" />
                    </svg>
                  </span>
                  <span>{homeContent.ctaForm.email}</span>
                </a>
                <div className="inline-flex w-fit items-center gap-2.5">
                  <span className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-[8px] bg-[var(--emerald)]/15 text-[var(--emerald)]">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                  </span>
                  <span>{homeContent.ctaForm.hours}</span>
                </div>
              </div>
            </div>

            {homeContent.footer.columns.map((col) => (
              <nav
                key={col.title}
                aria-label={`Footer ${col.title}`}
                className="min-w-0 lg:col-span-2"
              >
                <h3 className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#E5E7EB]">
                  {col.title}
                </h3>
                <ul className="mt-4 flex flex-col gap-3">
                  {col.links.map((link) => (
                    <li key={link.label}>
                      <a
                        href={link.href}
                        className="inline-flex items-center text-[15px] text-[#A7B0AB] transition-colors duration-200 hover:text-[var(--white)] hover:underline hover:decoration-[var(--emerald)] hover:decoration-2 hover:underline-offset-4"
                      >
                        {link.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </nav>
            ))}
          </div>

          {/* Bottom bar */}
          <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/[0.08] py-6 sm:flex-row sm:items-center">
            <p className="text-[14px] text-[#8E9993]">
              © {currentYear} LOGO. All rights reserved.
            </p>
            <div className="flex items-center gap-6">
              {homeContent.footer.legal.map((item) => (
                <a
                  key={item.label}
                  href={item.href}
                  className="text-[14px] text-[#8E9993] transition-colors duration-200 hover:text-[var(--white)] hover:underline"
                >
                  {item.label}
                </a>
              ))}
              <a
                href="#"
                aria-label="Back to top"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/[0.12] text-[16px] font-bold text-[var(--emerald)] transition-colors duration-200 hover:border-[var(--emerald)] hover:bg-[var(--emerald)] hover:text-[#0F1112]"
              >
                ↑
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
