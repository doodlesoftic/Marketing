"use client";

import { useState } from "react";
import { homeContent } from "@/content/home";

const AVATAR_TONES = [
  "bg-[#1E1E26] text-[#FFFFFF]",
  "bg-[#10B981] text-[#0C0C10]",
  "bg-[#ECFDF5] text-[#047857]",
];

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
    <section className="bg-[var(--ink)] pt-12 pb-14 text-[var(--white)] md:pt-16 md:pb-20">
      <div className="container-page grid grid-cols-1 items-center gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        {/* Left: Dark-theme value proposition */}
        <div className="flex min-w-0 flex-col items-start gap-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#2A2A33] bg-[#16161D] px-3.5 py-1.5 text-[14px] font-semibold text-[var(--emerald-on-ink)]">
            <span
              className="h-2 w-2 shrink-0 rounded-full bg-[var(--emerald)]"
              aria-hidden="true"
            />
            <span>{homeContent.hero.pill}</span>
          </div>

          <h1 className="type-h1 text-[var(--white)]">
            {homeContent.hero.headlineStart}{" "}
            <span className="text-[var(--emerald)]">
              {homeContent.hero.headlineHighlight}
            </span>
          </h1>

          <p className="type-lead max-w-[540px] text-[#D1D1D9]">
            {homeContent.hero.lead}
          </p>

          {/* Proof pills */}
          <div className="grid w-full max-w-[540px] grid-cols-1 gap-3 sm:grid-cols-2">
            <div className="flex items-center gap-3 rounded-[14px] border border-[#2A2A33] bg-[#16161D] px-4 py-3">
              <div
                className="flex items-center gap-0.5 text-[var(--emerald)]"
                aria-label="5 out of 5 stars"
              >
                {Array.from({ length: 5 }).map((_, i) => (
                  <svg
                    key={i}
                    width="14"
                    height="14"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.957a1 1 0 00.95.69h4.162c.969 0 1.371 1.24.588 1.81l-3.367 2.446a1 1 0 00-.364 1.118l1.287 3.957c.3.921-.755 1.688-1.54 1.118l-3.367-2.446a1 1 0 00-1.175 0l-3.367 2.446c-.784.57-1.838-.197-1.539-1.118l1.287-3.957a1 1 0 00-.364-1.118L2.063 9.384c-.783-.57-.38-1.81.588-1.81h4.162a1 1 0 00.95-.69l1.286-3.957z" />
                  </svg>
                ))}
              </div>
              <span className="text-[14px] font-semibold text-[var(--white)]">
                00+ lorem reviews
              </span>
            </div>

            <div className="flex items-center gap-3 rounded-[14px] border border-[#2A2A33] bg-[#16161D] px-4 py-3">
              <span className="text-[18px] font-extrabold text-[var(--emerald)]">
                0.0x
              </span>
              <span className="text-[14px] font-semibold text-[#D1D1D9]">
                Average client return
              </span>
            </div>
          </div>

          <div className="pt-1">
            <a
              href={homeContent.hero.secondaryCta.href}
              className="inline-flex min-h-[44px] items-center text-[16px] font-semibold text-[var(--emerald-on-ink)] hover:underline"
            >
              {homeContent.hero.secondaryCta.label} →
            </a>
          </div>
        </div>

        {/* Right: Elevated white audit form card */}
        <div className="relative mt-4 min-w-0 lg:mt-0">
          <div className="rounded-[24px] border border-[var(--line)] bg-[var(--white)] p-6 text-[var(--ink)] shadow-[0_24px_60px_rgba(0,0,0,0.35)] sm:p-8">
            {/* Overlapping avatars */}
            <div className="flex items-center justify-between gap-4">
              <div className="flex -space-x-2.5" aria-hidden="true">
                {AVATAR_TONES.map((tone, idx) => (
                  <span
                    key={idx}
                    className={`inline-flex h-10 w-10 items-center justify-center rounded-full border-2 border-[var(--white)] text-[12px] font-bold ${tone}`}
                  >
                    0{idx + 1}
                  </span>
                ))}
              </div>
              <span className="rounded-full bg-[var(--emerald-tint)] px-3 py-1 text-[12px] font-bold text-[var(--emerald-action)]">
                Free Audit
              </span>
            </div>

            <h2 className="mt-4 text-[24px] font-extrabold leading-[1.25] tracking-[-0.02em] text-[var(--ink)]">
              Ready to outperform?
            </h2>
            <p className="mt-1.5 text-[15px] text-[var(--body)]">
              {homeContent.hero.proof}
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
                      className="h-11 w-full rounded-[10px] border border-[var(--line)] px-3 text-[15px] text-[var(--ink)]"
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
                      className="h-11 w-full rounded-[10px] border border-[var(--line)] px-3 text-[15px] text-[var(--ink)]"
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
                      className="h-11 w-full rounded-[10px] border border-[var(--line)] px-3 text-[15px] text-[var(--ink)]"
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
                    <select
                      id="hero-service"
                      value={service}
                      onChange={(e) => setService(e.target.value)}
                      className="h-11 w-full rounded-[10px] border border-[var(--line)] bg-[var(--white)] px-3 text-[15px] text-[var(--ink)]"
                    >
                      {homeContent.ctaForm.services.map((item) => (
                        <option key={item} value={item}>
                          {item}
                        </option>
                      ))}
                    </select>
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
                  className="btn-primary mt-1 w-full disabled:opacity-60"
                >
                  {status === "loading" ? "Sending..." : homeContent.hero.primaryCta.label}
                </button>

                <p className="text-center text-[13px] text-[var(--muted)]">
                  {homeContent.ctaForm.note}
                </p>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
