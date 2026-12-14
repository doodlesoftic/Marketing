import { Header } from "@/components/sections/Header";
import { Hero } from "@/components/sections/Hero";
import { TrustStrip } from "@/components/sections/TrustStrip";
import { Services } from "@/components/sections/Services";
import { GeoSpotlight } from "@/components/sections/GeoSpotlight";
import { CaseStudies } from "@/components/sections/CaseStudies";
import { Comparison } from "@/components/sections/Comparison";
import { Process } from "@/components/sections/Process";
import { Industries } from "@/components/sections/Industries";
import { Testimonials } from "@/components/sections/Testimonials";
import { Team } from "@/components/sections/Team";
import { Faq } from "@/components/sections/Faq";
import { CtaForm } from "@/components/sections/CtaForm";
import { Footer } from "@/components/sections/Footer";
import { homeContent } from "@/content/home";

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "LOGO",
      url: "https://marketing-black.vercel.app",
    },
    ...homeContent.services.items.map((service) => ({
      "@type": "Service",
      name: service.title,
      description: service.description,
    })),
    {
      "@type": "FAQPage",
      mainEntity: homeContent.faq.items.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ],
};

export default function HomePage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <Header />
      <main>
        <Hero />
        <TrustStrip />
        <Services />
        <GeoSpotlight />
        <CaseStudies />
        <Comparison />
        <Process />
        <Industries />
        <Testimonials />
        <Team />
        <Faq />
        <CtaForm />
      </main>
      <Footer />
    </>
  );
}
