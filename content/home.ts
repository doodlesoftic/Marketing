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
      label: "Get my free audit",
      href: "#audit",
    },
  },
  hero: {
    pill: "Lorem ipsum · Dolor sit amet",
    headlineStart: "Lorem ipsum dolor sit amet",
    headlineHighlight: "consectetur elit",
    lead: "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip.",
    primaryCta: {
      label: "Get my free audit",
      href: "#audit",
    },
    secondaryCta: {
      label: "View case studies",
      href: "#work",
    },
    proof: "00+ lorem teams growing with 0.0x average return",
  },
  trustStrip: {
    label: "Trusted by lorem teams",
    logos: ["LOREM 01", "IPSUM 02", "DOLOR 03", "AMET 04", "ELIT 05", "TEMPOR 06"],
  },
  services: {
    eyebrow: "Services",
    headline: "Lorem ipsum dolor sit amet consectetur",
    description:
      "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
    items: [
      {
        id: "seo",
        title: "SEO",
        description:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
        linkLabel: "Explore SEO →",
        image: "/images/services-spotlight.jpg",
        featured: false,
      },
      {
        id: "ppc",
        title: "PPC",
        description:
          "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea.",
        linkLabel: "Explore PPC →",
        image: "/images/service-ppc.svg",
        featured: false,
      },
      {
        id: "geo",
        title: "GEO",
        description:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla.",
        linkLabel: "Explore GEO →",
        image: "/images/service-geo.jpg",
        featured: true,
      },
      {
        id: "social",
        title: "Social",
        description:
          "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit.",
        linkLabel: "Explore Social →",
        image: "/images/service-social.svg",
        featured: false,
      },
      {
        id: "email",
        title: "Email & SMS",
        description:
          "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque.",
        linkLabel: "Explore Email & SMS →",
        image: "/images/service-email.jpg",
        featured: false,
      },
      {
        id: "web",
        title: "Web Design & Development",
        description:
          "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit sed quia.",
        linkLabel: "Explore Web Design →",
        image: "/images/service-web.svg",
        featured: false,
      },
    ],
  },
  geoSpotlight: {
    eyebrow: "Generative Engine Optimization",
    headlineStart: "Lorem ipsum dolor when buyers",
    headlineHighlight: "ask AI",
    description:
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation.",
    image: "/images/geo-spotlight.svg",
    rows: [
      {
        number: "01",
        title: "Schema setup",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      },
      {
        number: "02",
        title: "Answer-ready content",
        description: "Sed do eiusmod tempor incididunt ut labore et dolore.",
      },
      {
        number: "03",
        title: "Citation tracking",
        description: "Ut enim ad minim veniam, quis nostrud exercitation.",
      },
    ],
    cta: {
      label: "Check your AI visibility →",
      href: "#audit",
    },
  },
  caseStudies: {
    eyebrow: "Work",
    headline: "Lorem ipsum dolor sit amet",
    cards: [
      {
        image: "/images/services-spotlight.jpg",
        caption: "SEO · B2B & SaaS",
        metric: "+000%",
        title: "Lorem ipsum dolor sit amet consectetur adipiscing elit",
      },
      {
        image: "/images/service-geo.jpg",
        caption: "PPC · Retail & D2C",
        metric: "0.0x",
        title: "Sed do eiusmod tempor incididunt ut labore et dolore",
      },
      {
        image: "/images/service-email.jpg",
        caption: "GEO · Healthcare",
        metric: "00+",
        title: "Ut enim ad minim veniam quis nostrud exercitation",
      },
    ],
    stats: [
      { value: 10, suffix: "+", label: "Years in business" },
      { value: 120, suffix: "+", label: "Projects delivered" },
      { value: 15, prefix: "$", suffix: "M+", label: "Client revenue" },
      { value: 4.9, decimals: 1, suffix: "/5", label: "Average rating" },
    ],
  },
  comparison: {
    headlineLine1: "Others report clicks.",
    headlineLine2: "We report revenue.",
    leftTitle: "Typical agency",
    leftItems: [
      "Lorem ipsum dolor sit amet",
      "Consectetur adipiscing elit",
      "Sed do eiusmod tempor",
      "Incididunt ut labore et dolore",
      "Magna aliqua ut enim ad minim",
    ],
    rightTitle: "Our approach",
    rightItems: [
      "Lorem ipsum dolor sit amet",
      "Consectetur adipiscing elit",
      "Sed do eiusmod tempor",
      "Incididunt ut labore et dolore",
      "Magna aliqua ut enim ad minim",
    ],
  },
  process: {
    headline: "Lorem ipsum dolor sit amet",
    steps: [
      {
        step: "STEP 01",
        title: "Audit",
        description: "Lorem ipsum dolor sit amet, consectetur adipiscing elit.",
      },
      {
        step: "STEP 02",
        title: "Strategy",
        description: "Sed do eiusmod tempor incididunt ut labore et dolore.",
      },
      {
        step: "STEP 03",
        title: "Launch",
        description: "Ut enim ad minim veniam, quis nostrud exercitation.",
      },
      {
        step: "STEP 04",
        title: "Scale",
        description: "Duis aute irure dolor in reprehenderit in voluptate.",
      },
    ],
  },
  industries: {
    headline: "Lorem ipsum dolor sit amet",
    items: [
      { name: "Automotive", sub: "Lorem · Ipsum · Dolor" },
      { name: "B2B & SaaS", sub: "Lorem · Ipsum · Dolor" },
      { name: "Education", sub: "Lorem · Ipsum · Dolor" },
      { name: "Home Services", sub: "Lorem · Ipsum · Dolor" },
      { name: "Healthcare", sub: "Lorem · Ipsum · Dolor" },
      { name: "Legal", sub: "Lorem · Ipsum · Dolor" },
      { name: "Real Estate", sub: "Lorem · Ipsum · Dolor" },
      { name: "Retail & D2C", sub: "Lorem · Ipsum · Dolor" },
    ],
  },
  testimonials: {
    headline: "Lorem ipsum dolor sit amet",
    items: [
      {
        type: "quote" as const,
        quote:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
        name: "Lorem Ipsum",
        company: "Dolor Sit Amet",
      },
      {
        type: "video" as const,
        duration: "01:42",
        quote: "Ut enim ad minim veniam, quis nostrud exercitation ullamco.",
        name: "Amet Consectetur",
        company: "Adipiscing Co",
      },
      {
        type: "quote" as const,
        quote:
          "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
        name: "Consectetur Elit",
        company: "Tempor Incididunt",
      },
      {
        type: "video" as const,
        duration: "02:15",
        quote: "Duis aute irure dolor in reprehenderit in voluptate velit.",
        name: "Labore Dolore",
        company: "Magna Group",
      },
      {
        type: "quote" as const,
        quote:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
        name: "Magna Aliqua",
        company: "Exercitation Co",
      },
      {
        type: "quote" as const,
        quote:
          "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
        name: "Veniam Quis",
        company: "Ullamco Labs",
      },
    ],
  },
  team: {
    headline: "Lorem ipsum dolor sit amet",
    description:
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
    cta: {
      label: "Meet the team",
      href: "#audit",
    },
    image: "/images/team.svg",
  },
  faq: {
    headline: "Lorem ipsum dolor sit amet",
    items: [
      {
        question: "What is the difference between GEO and SEO?",
        answer:
          "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.",
      },
      {
        question: "How long does it take to see results?",
        answer:
          "Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat.",
      },
      {
        question: "What is included in the free audit?",
        answer:
          "Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.",
      },
      {
        question: "Do you work with small businesses?",
        answer:
          "Excepteur sint occaecat cupidatat non proident, sunt in culpa qui officia deserunt mollit anim id est laborum.",
      },
      {
        question: "How do you handle reporting and attribution?",
        answer:
          "Sed ut perspiciatis unde omnis iste natus error sit voluptatem accusantium doloremque laudantium.",
      },
      {
        question: "Can we pause or adjust our plan month to month?",
        answer:
          "Nemo enim ipsam voluptatem quia voluptas sit aspernatur aut odit aut fugit, sed quia consequuntur magni dolores.",
      },
    ],
  },
  ctaForm: {
    headlineStart: "Ready to grow?",
    headlineHighlight: "Lorem ipsum dolor.",
    description:
      "Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam.",
    phone: "[Phone number – to be supplied]",
    email: "[Email address – to be supplied]",
    hours: "[Opening hours – to be supplied]",
    services: ["SEO", "PPC", "GEO", "Social media", "Web design"],
    submitLabel: "Get my free audit",
    note: "We reply within one business day.",
  },
  footer: {
    logoText: "LOGO",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt.",
    columns: [
      {
        title: "Services",
        links: [
          { label: "SEO", href: "#services" },
          { label: "PPC", href: "#services" },
          { label: "GEO", href: "#geo" },
          { label: "Social", href: "#services" },
          { label: "Email & SMS", href: "#services" },
          { label: "Web Design", href: "#services" },
        ],
      },
      {
        title: "Company",
        links: [
          { label: "Work", href: "#work" },
          { label: "Industries", href: "#industries" },
          { label: "Team", href: "#team" },
          { label: "Get free audit", href: "#audit" },
        ],
      },
      {
        title: "Resources",
        links: [
          { label: "GEO Guide", href: "#geo" },
          { label: "FAQ", href: "#faq" },
          { label: "Case Studies", href: "#work" },
        ],
      },
    ],
    copyright: "© 2026 LOGO. All rights reserved.",
    legal: [
      { label: "Privacy", href: "#privacy" },
      { label: "Terms", href: "#terms" },
    ],
  },
} as const;
