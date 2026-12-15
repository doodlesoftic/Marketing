"use client";

import { useState } from "react";
import { homeContent } from "@/content/home";

export function Hero() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [website, setWebsite] = useState("");
  const [service, setService] = useState<string>(homeContent.ctaForm.services[0]);
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = "Required";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Valid email required";
    }
    if (!website.trim()) nextErrors.website = "Required";

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    setServerError("");
    setStatus("loading");

    try {
      const res = await fetch("/api/lead", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name, email, website, service, company }),
      });

      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Something went wrong. Please try again.");
      }

      setStatus("success");
    } catch (err) {
      setStatus("error");
      setServerError(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  }

  return (
    <section className="relative overflow-hidden bg-[#0F1112] py-14 text-[var(--white)] md:py-24">
      {/* Subtle architectural dot grid (5% opacity) with radial mask */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.05]"
        style={{
          backgroundImage: "radial-gradient(#FFFFFF 1px, transparent 1px)",
          backgroundSize: "24px 24px",
          maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
        }}
      />
      {/* Soft green glow behind form card */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 right-12 h-[420px] w-[420px] -translate-y-1/2 rounded-full bg-[var(--emerald)] opacity-15 blur-3xl"
      />

      <div className="container-page relative z-10 grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.12fr_0.88fr] lg:gap-14">
        {/* Left: Dark-theme value proposition */}
        <div className="flex min-w-0 flex-col items-start">
          <div className="mb-5 inline-flex items-center gap-2.5 rounded-full border border-[rgba(34,197,94,0.35)] bg-[#14141B] px-4 py-1.5 text-[13px] font-semibold text-[var(--emerald-on-ink)]">
            <span className="relative flex h-2 w-2">
              <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[var(--emerald)] opacity-75" />
              <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--emerald)]" />
            </span>
            <span>{homeContent.hero.pill}</span>
          </div>

          <h1 className="max-w-[620px] text-[clamp(40px,5vw,64px)] font-bold leading-[1.08] tracking-[-0.02em] text-[var(--white)]">
            {homeContent.hero.headlineStart}{" "}
            <span className="text-[var(--emerald)]">
              {homeContent.hero.headlineHighlight}
            </span>
          </h1>

          <p className="mt-5 max-w-[520px] text-[18px] leading-[1.6] text-[#A7B0AB]">
            {homeContent.hero.lead}
          </p>

          {/* 3-metric bar with 1px dividers */}
          <div className="mt-7 grid w-full max-w-[540px] grid-cols-3 divide-x divide-white/10 rounded-[16px] border border-white/10 bg-[#14141B]/90">
            <div className="px-4 py-4 sm:px-6 sm:py-5">
              <p className="text-[26px] font-bold leading-none text-[var(--white)] sm:text-[32px]">
                0.0x
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-[#8E9993]">
                Avg. return
              </p>
            </div>
            <div className="px-4 py-4 sm:px-6 sm:py-5">
              <p className="text-[26px] font-bold leading-none text-[var(--white)] sm:text-[32px]">
                00+
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-[#8E9993]">
                Lorem teams
              </p>
            </div>
            <div className="px-4 py-4 sm:px-6 sm:py-5">
              <p className="text-[26px] font-bold leading-none text-[var(--white)] sm:text-[32px]">
                00%
              </p>
              <p className="mt-1.5 text-[13px] font-medium text-[#8E9993]">
                Retention
              </p>
            </div>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-6">
            <a
              href={homeContent.hero.secondaryCta.href}
              className="inline-flex h-12 items-center rounded-[12px] border border-white/[0.18] px-5 text-[15px] font-semibold text-[var(--white)] transition-colors duration-200 hover:border-[var(--emerald)] hover:text-[var(--emerald)]"
            >
              {homeContent.hero.secondaryCta.label} →
            </a>

            <div className="flex items-center gap-2.5">
              <div
                className="flex items-center gap-0.5 text-[var(--emerald)]"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    width="16"
                    height="16"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.446a1 1 0 00-1.175 0l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                  </svg>
                ))}
              </div>
              <span className="text-[14px] font-medium text-[#C9CFCB]">
                00+ verified reviews
              </span>
            </div>
          </div>
        </div>

        {/* Right: Elevated white audit form card */}
        <div className="relative min-w-0">
          <div className="overflow-hidden rounded-[20px] border border-[var(--line)] bg-[var(--white)] text-[var(--ink)] shadow-[0_28px_70px_rgba(0,0,0,0.45)]">
            <div className="h-1.5 w-full bg-[var(--emerald)]" />
            <div className="p-8">
              <div className="flex items-center justify-between gap-4">
                <span className="rounded-full bg-[var(--emerald-tint)] px-3.5 py-1 text-[13px] font-bold text-[var(--emerald-action)]">
                  Free Audit
                </span>
                <span className="text-[13px] font-medium text-[var(--ink-500)]">
                  1-minute request
                </span>
              </div>

              <h2 className="mt-4 text-[24px] font-extrabold leading-[1.25] tracking-[-0.02em] text-[var(--ink)]">
                Ready to outperform?
              </h2>
              <p className="mt-1.5 text-[14px] text-[var(--ink-700)]">
                Lorem ipsum dolor sit amet, consectetur adipiscing elit.
              </p>

              {status === "success" ? (
                <div className="mt-6 rounded-[16px] bg-[var(--emerald-tint)] p-6 text-center">
                  <p className="text-[18px] font-extrabold text-[var(--ink)]">
                    Audit request received
                  </p>
                  <p className="mt-1.5 text-[15px] text-[var(--body)]">
                    We will review your site and reply within one business day.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
                  {/* Honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="hero-company-hp">Company</label>
                    <input
                      id="hero-company-hp"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="hero-name"
                        className="mb-1.5 block text-[13px] font-semibold text-[var(--ink)]"
                      >
                        Full name
                      </label>
                      <input
                        id="hero-name"
                        type="text"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Alex Morgan"
                        className="h-[52px] w-full rounded-[12px] border border-[var(--line)] px-3.5 text-[16px] text-[var(--ink)] placeholder:text-[#8A8F8C] focus:border-[var(--emerald)] focus:shadow-[0_0_0_3px_rgba(34,197,94,0.25)] focus:outline-none"
                      />
                      {errors.name && (
                        <p className="mt-1 text-[12px] text-[#B91C1C]">{errors.name}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="hero-email"
                        className="mb-1.5 block text-[13px] font-semibold text-[var(--ink)]"
                      >
                        Work email
                      </label>
                      <input
                        id="hero-email"
                        type="email"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="alex@company.com"
                        className="h-[52px] w-full rounded-[12px] border border-[var(--line)] px-3.5 text-[16px] text-[var(--ink)] placeholder:text-[#8A8F8C] focus:border-[var(--emerald)] focus:shadow-[0_0_0_3px_rgba(34,197,94,0.25)] focus:outline-none"
                      />
                      {errors.email && (
                        <p className="mt-1 text-[12px] text-[#B91C1C]">{errors.email}</p>
                      )}
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="hero-website"
                        className="mb-1.5 block text-[13px] font-semibold text-[var(--ink)]"
                      >
                        Website
                      </label>
                      <input
                        id="hero-website"
                        type="url"
                        value={website}
                        onChange={(e) => setWebsite(e.target.value)}
                        placeholder="https://company.com"
                        className="h-[52px] w-full rounded-[12px] border border-[var(--line)] px-3.5 text-[16px] text-[var(--ink)] placeholder:text-[#8A8F8C] focus:border-[var(--emerald)] focus:shadow-[0_0_0_3px_rgba(34,197,94,0.25)] focus:outline-none"
                      />
                      {errors.website && (
                        <p className="mt-1 text-[12px] text-[#B91C1C]">{errors.website}</p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="hero-service"
                        className="mb-1.5 block text-[13px] font-semibold text-[var(--ink)]"
                      >
                        Primary goal
                      </label>
                      <div className="relative">
                        <select
                          id="hero-service"
                          value={service}
                          onChange={(e) => setService(e.target.value)}
                          className="h-12 w-full appearance-none rounded-[12px] border border-[var(--line)] bg-[var(--white)] pr-10 pl-3.5 text-[16px] text-[var(--ink)]"
                        >
                          {homeContent.ctaForm.services.map((item) => (
                            <option key={item} value={item}>
                              {item}
                            </option>
                          ))}
                        </select>
                        <svg
                          width="16"
                          height="16"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="2.5"
                          className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[var(--ink-500)]"
                          aria-hidden="true"
                        >
                          <polyline points="6 9 12 15 18 9" />
                        </svg>
                      </div>
                    </div>
                  </div>

                  {status === "error" && serverError && (
                    <p role="alert" className="text-[13px] font-medium text-[#B91C1C]">
                      {serverError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="mt-1 inline-flex h-[52px] w-full items-center justify-center rounded-[10px] bg-gradient-to-r from-[#1B6B4A] to-[#22A366] px-6 text-[16px] font-bold text-[var(--white)] shadow-[0_4px_14px_rgba(27,107,74,0.28)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(27,107,74,0.36)] disabled:opacity-60"
                  >
                    {status === "loading" ? "Sending..." : `${homeContent.hero.primaryCta.label} →`}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[13px] text-[var(--muted)]">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                    <span>{homeContent.ctaForm.note}</span>
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
