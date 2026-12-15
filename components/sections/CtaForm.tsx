"use client";

import { useState } from "react";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

const NEXT_STEPS = [
  "Submit the form",
  "We audit your site in 24h",
  "You get a clear action plan",
];

export function CtaForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [service, setService] = useState<string>(homeContent.ctaForm.services[0]);
  const [company, setCompany] = useState(""); // honeypot
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [serverError, setServerError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const nextErrors: Record<string, string> = {};

    if (!name.trim()) nextErrors.name = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid work email.";
    }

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
        body: JSON.stringify({
          name,
          email,
          website: "CTA audit request",
          service,
          company,
        }),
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
    <section id="audit" className="bg-[var(--white)] py-16 md:py-24">
      <Reveal className="container-page">
        <div className="relative grid grid-cols-1 items-center gap-12 overflow-hidden rounded-[24px] bg-[#0F1112] p-6 text-[var(--white)] sm:p-7 md:rounded-[32px] lg:grid-cols-12 lg:gap-16 lg:p-16">
          {/* Top-left emerald glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -left-24 h-80 w-80 rounded-full bg-[var(--emerald)] opacity-[0.09] blur-3xl"
          />
          {/* 4% dot grid with edge mask */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage: "radial-gradient(#FFFFFF 1px, transparent 1px)",
              backgroundSize: "24px 24px",
              maskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
              WebkitMaskImage: "radial-gradient(ellipse at center, black 40%, transparent 80%)",
            }}
          />

          {/* Left (desktop) / Bottom (mobile): Next step + Timeline + Contact */}
          <div className="relative z-10 order-2 flex min-w-0 flex-col lg:order-1 lg:col-span-6">
            <h2 className="max-w-[480px] text-[clamp(32px,4vw,48px)] font-extrabold leading-[1.12] tracking-[-0.02em] text-[var(--white)]">
              {homeContent.ctaForm.headlineStart}{" "}
              <span className="text-[#34D399]">
                {homeContent.ctaForm.headlineHighlight}
              </span>
            </h2>
            <p className="mt-4 max-w-[480px] text-[17px] leading-[1.6] text-[#A7B0AB]">
              {homeContent.ctaForm.description}
            </p>

            {/* What happens next 3-step timeline */}
            <div className="mt-7 rounded-[20px] border border-white/[0.10] bg-[#15181A] p-6">
              <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-[#34D399]">
                What happens next
              </p>
              <ol className="mt-4 flex flex-col gap-3.5">
                {NEXT_STEPS.map((step, idx) => (
                  <li key={step} className="flex items-center gap-3.5">
                    <span className="inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-[var(--emerald)] text-[13px] font-bold text-[#0F1112]">
                      {idx + 1}
                    </span>
                    <span className="text-[15px] font-medium text-[var(--white)]">
                      {step}
                    </span>
                  </li>
                ))}
              </ol>
            </div>

            {/* Contact rows */}
            <div className="mt-7 flex flex-col gap-3 text-[15px] text-[#C9CFCB]">
              <a
                href="tel:+10000000000"
                className="inline-flex w-fit items-center gap-3 transition-colors duration-200 hover:text-[var(--white)]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--emerald)]/15 text-[var(--emerald)]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                </span>
                <span>{homeContent.ctaForm.phone}</span>
              </a>

              <a
                href="mailto:hello@example.com"
                className="inline-flex w-fit items-center gap-3 transition-colors duration-200 hover:text-[var(--white)]"
              >
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--emerald)]/15 text-[var(--emerald)]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </span>
                <span>{homeContent.ctaForm.email}</span>
              </a>

              <div className="inline-flex w-fit items-center gap-3">
                <span className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[10px] bg-[var(--emerald)]/15 text-[var(--emerald)]">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </span>
                <span>{homeContent.ctaForm.hours}</span>
              </div>
            </div>
          </div>

          {/* Right (desktop) / Top (mobile): Shorter 3-field form card */}
          <div className="relative z-10 order-1 min-w-0 rounded-[24px] bg-[var(--white)] p-8 text-[var(--ink)] shadow-[0_30px_80px_rgba(0,0,0,0.35)] lg:order-2 lg:col-span-6">
            {status === "success" ? (
              <div className="flex flex-col items-center py-8 text-center">
                <span
                  aria-hidden="true"
                  className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EAF8F0] text-[20px] font-bold text-[#1B6B4A]"
                >
                  ✓
                </span>
                <p className="mt-4 text-[22px] font-bold text-[var(--ink)]">
                  Audit request received
                </p>
                <p className="mt-2 text-[15px] text-[#4B5563]">
                  Thank you. We will review your site and reply within one business day.
                </p>
              </div>
            ) : (
              <>
                <h3 className="text-[22px] font-bold text-[var(--ink)]">
                  Get your free audit
                </h3>
                <p className="mt-1 text-[14px] text-[#4B5563]">
                  Takes about a minute
                </p>

                <form onSubmit={handleSubmit} noValidate className="mt-6 flex flex-col gap-4">
                  {/* Honeypot */}
                  <div className="hidden" aria-hidden="true">
                    <label htmlFor="company-hp">Company</label>
                    <input
                      id="company-hp"
                      name="company"
                      type="text"
                      tabIndex={-1}
                      autoComplete="off"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="lead-name"
                      className="mb-1.5 block text-[14px] font-semibold text-[var(--ink)]"
                    >
                      Full name
                    </label>
                    <input
                      id="lead-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Morgan"
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "lead-name-error" : undefined}
                      className="h-[52px] w-full rounded-[12px] border border-[#E5E7EB] px-3.5 text-[16px] text-[var(--ink)] placeholder:text-[#8A8F8C] focus:border-[var(--emerald)] focus:shadow-[0_0_0_3px_rgba(34,197,94,0.25)] focus:outline-none"
                    />
                    {errors.name && (
                      <p id="lead-name-error" className="mt-1 text-[13px] text-[#DC2626]">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-email"
                      className="mb-1.5 block text-[14px] font-semibold text-[var(--ink)]"
                    >
                      Work email
                    </label>
                    <input
                      id="lead-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="alex@company.com"
                      aria-invalid={Boolean(errors.email)}
                      aria-describedby={errors.email ? "lead-email-error" : undefined}
                      className="h-[52px] w-full rounded-[12px] border border-[#E5E7EB] px-3.5 text-[16px] text-[var(--ink)] placeholder:text-[#8A8F8C] focus:border-[var(--emerald)] focus:shadow-[0_0_0_3px_rgba(34,197,94,0.25)] focus:outline-none"
                    />
                    {errors.email && (
                      <p id="lead-email-error" className="mt-1 text-[13px] text-[#DC2626]">
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="lead-service"
                      className="mb-1.5 block text-[14px] font-semibold text-[var(--ink)]"
                    >
                      Service
                    </label>
                    <div className="relative">
                      <select
                        id="lead-service"
                        value={service}
                        onChange={(e) => setService(e.target.value)}
                        className="h-[52px] w-full appearance-none rounded-[12px] border border-[#E5E7EB] bg-[var(--white)] pr-10 pl-3.5 text-[16px] text-[var(--ink)] focus:border-[var(--emerald)] focus:shadow-[0_0_0_3px_rgba(34,197,94,0.25)] focus:outline-none"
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
                        className="pointer-events-none absolute top-1/2 right-3.5 -translate-y-1/2 text-[#6B7280]"
                        aria-hidden="true"
                      >
                        <polyline points="6 9 12 15 18 9" />
                      </svg>
                    </div>
                  </div>

                  {status === "error" && serverError && (
                    <p role="alert" className="text-[13px] font-medium text-[#DC2626]">
                      {serverError}
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === "loading"}
                    className="mt-1 inline-flex h-[52px] w-full items-center justify-center rounded-[10px] bg-gradient-to-r from-[#1B6B4A] to-[#22A366] px-6 text-[16px] font-bold text-[var(--white)] shadow-[0_4px_14px_rgba(27,107,74,0.28)] transition-[transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_8px_20px_rgba(27,107,74,0.36)] disabled:opacity-60"
                  >
                    {status === "loading" ? "Sending..." : `${homeContent.ctaForm.submitLabel} →`}
                  </button>

                  <p className="flex items-center justify-center gap-1.5 text-[13px] text-[#6B7280]">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                      <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                      <path d="M7 11V7a5 5 0 0110 0v4" />
                    </svg>
                    <span>{homeContent.ctaForm.note}</span>
                  </p>
                </form>
              </>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
