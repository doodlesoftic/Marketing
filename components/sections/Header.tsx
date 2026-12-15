"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { homeContent } from "@/content/home";

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!drawerOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setDrawerOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [drawerOpen]);

  return (
    <header
      className={`sticky top-0 z-50 h-20 w-full transition-[background-color,border-color,backdrop-filter] duration-200 ${
        scrolled
          ? "border-b border-[var(--line)] bg-[var(--white)]/90 backdrop-blur-md"
          : "border-b border-transparent bg-[var(--white)]"
      }`}
    >
      <div className="container-page flex h-full items-center justify-between gap-6">
        <Link
          href="#"
          className="inline-flex shrink-0 items-center gap-3 rounded-[10px]"
          aria-label="Home"
        >
          <span
            className="inline-flex h-9 w-9 shrink-0 rounded-[10px] bg-[var(--emerald)]"
            aria-hidden="true"
          />
          <span className="text-[18px] font-extrabold tracking-tight text-[var(--ink)]">
            {homeContent.header.logoText}
          </span>
        </Link>

        <nav
          aria-label="Primary"
          className="hidden min-[1000px]:flex items-center gap-[36px]"
        >
          {homeContent.header.navLinks.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-full px-3 py-1.5 text-[16px] font-semibold text-[var(--ink)] transition-colors duration-200 hover:bg-[var(--emerald-tint)] hover:text-[var(--emerald-action)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden min-[1000px]:flex shrink-0 items-center">
          <a href={homeContent.header.cta.href} className="btn-primary">
            {homeContent.header.cta.label}
          </a>
        </div>

        <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={drawerOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[12px] border border-[var(--line)] text-[var(--ink)] min-[1000px]:hidden"
        >
          {drawerOpen ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M5 5L15 15M15 5L5 15"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
              <path
                d="M3 5.5H17M3 10H17M3 14.5H17"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
              />
            </svg>
          )}
        </button>
      </div>

      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-20 bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-[var(--white)] px-6 py-8 min-[1000px]:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {homeContent.header.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="flex min-h-[44px] items-center rounded-[12px] px-3 text-[18px] font-semibold text-[var(--ink)] hover:bg-[var(--mist)]"
              >
                {item.label}
              </a>
            ))}
          </nav>

          <div className="pt-6">
            <a
              href={homeContent.header.cta.href}
              onClick={() => setDrawerOpen(false)}
              className="btn-primary w-full"
            >
              {homeContent.header.cta.label}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
