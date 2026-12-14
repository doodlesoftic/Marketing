export const homeContent = {
  header: {
    logoText: "LOGO",
    navLinks: [
      { label: "Services", href: "#services" },
      { label: "GEO", href: "#geo" },
      { label: "Work", href: "#work" },
      { label: "Industries", href: "#industries" },
      { label: "FAQ", href: "#faq" },
    ],
    cta: {
      label: "Get free audit",
      href: "#audit",
    },
  },
  hero: {
    pill: "SEO · PPC · GEO · Social · Web",
    headlineStart: "Lorem ipsum dolor sit amet",
    headlineHighlight: "consectetur elit",
    lead: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    primaryCta: {
      label: "Get your free audit →",
      href: "#audit",
    },
    secondaryCta: {
      label: "View case studies",
      href: "#work",
    },
    proof: "00+ lorem teams growing with 0.0x average return",
  },
} as const;
