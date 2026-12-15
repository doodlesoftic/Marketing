import { Reveal } from "@/components/Reveal";
import { IndustryCard, type IndustryCardProps } from "@/components/IndustryCard";
import { homeContent } from "@/content/home";

const INDUSTRIES_DATA: IndustryCardProps[] = [
  {
    title: "Automotive",
    description: "Lorem ipsum dolor sit amet consectetur",
    tags: ["Dealers", "Local SEO", "Paid Search"],
    href: "#audit",
    image: "/images/ind-automotive.jpg",
    alt: "Automotive industry",
    imagePosition: "center center",
  },
  {
    title: "B2B & SaaS",
    description: "Lorem ipsum dolor sit amet consectetur",
    tags: ["Pipeline", "GEO", "ABM"],
    href: "#audit",
    image: "/images/ind-b2b.jpg",
    alt: "B2B & SaaS industry",
    imagePosition: "center center",
  },
  {
    title: "Education",
    description: "Lorem ipsum dolor sit amet consectetur",
    tags: ["Enrollment", "Content", "Social"],
    href: "#audit",
    image: "/images/ind-education.jpg",
    alt: "Education industry",
    imagePosition: "center center",
  },
  {
    title: "Home Services",
    description: "Lorem ipsum dolor sit amet consectetur",
    tags: ["Leads", "Maps", "PPC"],
    href: "#audit",
    image: "/images/ind-home-services.jpg",
    alt: "Home Services industry",
    imagePosition: "center 20%",
  },
  {
    title: "Healthcare",
    description: "Lorem ipsum dolor sit amet consectetur",
    tags: ["Patients", "Trust", "GEO"],
    href: "#audit",
    image: "/images/ind-healthcare.jpg",
    alt: "Healthcare industry",
    imagePosition: "center 20%",
  },
  {
    title: "Legal",
    description: "Lorem ipsum dolor sit amet consectetur",
    tags: ["Authority", "SEO", "Intake"],
    href: "#audit",
    image: "/images/ind-legal.jpg",
    alt: "Legal industry",
    imagePosition: "center center",
  },
  {
    title: "Real Estate",
    description: "Lorem ipsum dolor sit amet consectetur",
    tags: ["Listings", "Retargeting", "Web"],
    href: "#audit",
    image: "/images/ind-real-estate.jpg",
    alt: "Real Estate industry",
    imagePosition: "center center",
  },
  {
    title: "Retail & D2C",
    description: "Lorem ipsum dolor sit amet consectetur",
    tags: ["ROAS", "Email & SMS", "CRO"],
    href: "#audit",
    image: "/images/ind-retail.jpg",
    alt: "Retail & D2C industry",
    imagePosition: "center center",
  },
];

export function IndustriesSection() {
  return (
    <section id="industries" className="bg-[var(--white)] py-14 md:py-20">
      <Reveal className="container-page">
        <div className="mx-auto max-w-[660px] text-center">
          <p className="type-eyebrow mb-3 text-[var(--emerald-action)]">
            Industries
          </p>
          <h2 className="type-h2 text-[var(--ink)]">
            {homeContent.industries.headline}
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {INDUSTRIES_DATA.map((industry) => (
            <IndustryCard key={industry.title} {...industry} />
          ))}
        </div>
      </Reveal>
    </section>
  );
}

export { IndustriesSection as Industries };
