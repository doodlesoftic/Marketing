import type { Metadata } from "next";
import { Plus_Jakarta_Sans } from "next/font/google";
import { ScrollProgress } from "@/components/ScrollProgress";
import "./globals.css";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
  variable: "--font-jakarta",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Digital Marketing Agency | SEO, PPC, GEO, Social & Web Design",
  description:
    "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Request a free digital marketing audit for SEO, PPC, GEO, social media, email/SMS, and web design.",
  robots: {
    index: false,
    follow: false,
  },
  openGraph: {
    title: "Digital Marketing Agency | Free Growth Audit",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Request a free digital marketing audit.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={plusJakartaSans.variable}>
      <body>
        <ScrollProgress />
        {children}
      </body>
    </html>
  );
}
