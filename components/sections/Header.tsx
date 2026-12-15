"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { homeContent } from "@/content/home";

export function Header() {
  const [drawerOpen, setDrawerOpen] = useState(false);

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
    <header className="sticky top-0 z-50 h-20 w-full border-b border-white/[0.08] bg-[#0F1112]/95 backdrop-blur-md">
      <div className="container-page flex h-full items-center justify-between gap-4">
        <Link
          href="#"
          className="inline-flex shrink-0 items-center gap-3 rounded-[10px]"
          aria-label="Home"
        >
          <span
            className="inline-flex h-9 w-9 shrink-0 rounded-[10px] bg-[var(--emerald)]"
            aria-hidden="true"
          />
          <span className="text-[18px] font-extrabold tracking-tight text-[var(--white)]">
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
              className="relative py-1.5 text-[15px] font-medium text-[#C9CFCB] transition-colors duration-200 hover:text-[var(--white)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex shrink-0 items-center gap-3">
          <a
            href={homeContent.header.cta.href}
            className="inline-flex h-10 items-center justify-center rounded-[10px] border border-[var(--emerald)] px-4 text-[14px] font-semibold text-[var(--emerald)] transition-colors duration-200 hover:bg-[var(--emerald)] hover:text-[#0F1112] sm:h-11 sm:px-5"
          >
            {homeContent.header.cta.label}
          </a>

          <button
          type="button"
          onClick={() => setDrawerOpen((prev) => !prev)}
          aria-expanded={drawerOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={drawerOpen ? "Close menu" : "Open menu"}
          className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-[10px] border border-[#2A2A33] text-[var(--white)] min-[1000px]:hidden"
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
      </div>

      {drawerOpen && (
        <div
          id="mobile-nav-drawer"
          className="fixed inset-x-0 top-20 bottom-0 z-40 flex flex-col justify-between overflow-y-auto bg-[var(--ink-900)] px-6 py-8 min-[1000px]:hidden"
        >
          <nav aria-label="Mobile" className="flex flex-col gap-2">
            {homeContent.header.navLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setDrawerOpen(false)}
                className="flex min-h-[44px] items-center rounded-[12px] px-3 text-[18px] font-semibold text-[var(--white)] hover:bg-[#16181d]"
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
