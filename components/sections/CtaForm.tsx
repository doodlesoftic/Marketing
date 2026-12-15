"use client";

import { useState } from "react";
import Image from "next/image";
import { Reveal } from "@/components/Reveal";
import { homeContent } from "@/content/home";

export function CtaForm() {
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

    if (!name.trim()) nextErrors.name = "Please enter your full name.";
    if (!email.trim() || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      nextErrors.email = "Please enter a valid work email.";
    }
    if (!website.trim()) nextErrors.website = "Please enter your website URL.";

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
    <section id="audit" className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page">
        <div className="relative grid grid-cols-1 items-stretch gap-10 overflow-hidden rounded-[24px] bg-[var(--ink)] p-6 text-[var(--white)] sm:p-10 lg:grid-cols-2 lg:gap-12 lg:p-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-[var(--emerald)] opacity-15 blur-3xl"
          />
          <div className="flex h-full min-w-0 flex-col justify-between">
            <div>
              <h2 className="type-h2 text-[var(--white)]">
                {homeContent.ctaForm.headlineStart}{" "}
                <span className="text-[var(--emerald)]">
                  {homeContent.ctaForm.headlineHighlight}
                </span>
              </h2>
              <p className="type-body mt-4 text-[#D1D1D9]">
                {homeContent.ctaForm.description}
              </p>
              <div className="mt-6 flex flex-col gap-3 text-[15px] text-white/80">
                <p className="inline-flex items-center gap-3">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-[var(--emerald)]" aria-hidden="true">
                    <path d="M22 16.92v3a2 2 0 01-2.18 2 19.79 19.79 0 01-8.63-3.07 19.5 19.5 0 01-6-6 19.79 19.79 0 01-3.07-8.67A2 2 0 014.11 2h3a2 2 0 012 1.72c.127.96.361 1.903.7 2.81a2 2 0 01-.45 2.11L8.09 9.91a16 16 0 006 6l1.27-1.27a2 2 0 012.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0122 16.92z" />
                  </svg>
                  <span>{homeContent.ctaForm.phone}</span>
                </p>
                <p className="inline-flex items-center gap-3">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-[var(--emerald)]" aria-hidden="true">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                  <span>{homeContent.ctaForm.email}</span>
                </p>
                <p className="inline-flex items-center gap-3">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className="shrink-0 text-[var(--emerald)]" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{homeContent.ctaForm.hours}</span>
                </p>
              </div>
            </div>

            <div className="group relative mt-6 h-[180px] w-full overflow-hidden rounded-[16px] border border-[#10B981]/30 shadow-[0_16px_40px_rgba(16,185,129,0.18)] sm:h-[200px]">
              <Image
                src="/images/cta-actions.jpg"
                alt="Clear actions growth roadmap"
                fill
                sizes="(max-width: 1024px) 100vw, 520px"
                loading="lazy"
                className="object-cover object-center hue-rotate-[35deg] saturate-[1.1] transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 animate-pulse bg-gradient-to-tr from-[#10B981]/10 via-transparent to-[#10B981]/10"
              />
            </div>
          </div>

          <div className="min-w-0 rounded-[20px] bg-[var(--white)] p-6 text-[var(--ink)] sm:p-8">
            {status === "success" ? (
              <div className="py-8 text-center">
                <p className="text-[20px] font-extrabold text-[var(--ink)]">
                  Audit request received
                </p>
                <p className="mt-2 text-[16px] text-[var(--body)]">
                  Thank you. We will review your site and reply within one business day.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-4">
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
                    className="h-12 w-full rounded-[10px] border border-[var(--line)] px-3.5 text-[16px] text-[var(--ink)]"
                  />
                  {errors.name && (
                    <p className="mt-1 text-[13px] text-[#B91C1C]">{errors.name}</p>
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
                    className="h-12 w-full rounded-[10px] border border-[var(--line)] px-3.5 text-[16px] text-[var(--ink)]"
                  />
                  {errors.email && (
                    <p className="mt-1 text-[13px] text-[#B91C1C]">{errors.email}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="lead-website"
                    className="mb-1.5 block text-[14px] font-semibold text-[var(--ink)]"
                  >
                    Website
                  </label>
                  <input
                    id="lead-website"
                    type="url"
                    value={website}
                    onChange={(e) => setWebsite(e.target.value)}
                    placeholder="https://company.com"
                    className="h-12 w-full rounded-[10px] border border-[var(--line)] px-3.5 text-[16px] text-[var(--ink)]"
                  />
                  {errors.website && (
                    <p className="mt-1 text-[13px] text-[#B91C1C]">{errors.website}</p>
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

                {status === "error" && serverError && (
                  <p role="alert" className="text-[14px] font-medium text-[#B91C1C]">
                    {serverError}
                  </p>
                )}

                <button
                  type="submit"
                  disabled={status === "loading"}
                  className="btn-primary mt-2 w-full disabled:opacity-60"
                >
                  {status === "loading" ? "Sending..." : homeContent.ctaForm.submitLabel}
                </button>

                <p className="text-center text-[13px] text-[var(--muted)]">
                  {homeContent.ctaForm.note}
                </p>
              </form>
            )}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
