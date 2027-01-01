import type { Metadata } from "next";
import Hero from "@/components/v2/Hero";
import Testimonials from "@/components/v2/Testimonials";
import Comparison from "@/components/v2/Comparison";
import Steps from "@/components/v2/Steps";
import CtaBand from "@/components/v2/CtaBand";
import Features from "@/components/v2/Features";
import Network from "@/components/v2/Network";
import Pricing from "@/components/v2/Pricing";
import Faq from "@/components/v2/Faq";
import FindBrokerWidget from "@/components/v2/FindBrokerWidget";
import EarlyBirdPopup from "@/components/v2/EarlyBirdPopup";
import { fetchDirectoryLaunch } from "@/lib/directory/launch";
import MetaPixelPageEvents from "@/components/meta-pixel-page-events";
import { APP_URL, FAQS, FOOTER_CONTACT } from "@/components/v2/content";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brokwise.com";

export const metadata: Metadata = {
  alternates: {
    canonical: "/",
  },
};

export default async function Home() {
  const directory = await fetchDirectoryLaunch();

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Brokwise",
      url: SITE_URL,
      logo: `${SITE_URL}/brokwise-logo.webp`,
      description:
        "India's verified broker-to-broker real estate network for sharing live requirements, validated inventory, and closing deals with 100% contact privacy.",
      email: FOOTER_CONTACT.email,
      telephone: FOOTER_CONTACT.phone,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Jaipur",
        addressRegion: "Rajasthan",
        addressCountry: "IN",
      },
      contactPoint: {
        "@type": "ContactPoint",
        telephone: FOOTER_CONTACT.phone,
        email: FOOTER_CONTACT.email,
        contactType: "customer support",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
      sameAs: [FOOTER_CONTACT.instagram],
    },
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Brokwise",
      url: SITE_URL,
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Brokwise",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web, Android, iOS",
      url: APP_URL,
      description:
        "Verified real estate broker network for posting live requirements, accessing 30-day validated inventory, and collaborating with Aadhaar & RERA-verified brokers across India.",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "INR",
        description: "Limited-time 3-month Early Bird subscription for eligible new brokers.",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: FAQS.map((item) => ({
        "@type": "Question",
        name: item.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.answer,
        },
      })),
    },
  ];

  return (
    <div className="landing-v2 bg-v2-navy font-sans">
      <MetaPixelPageEvents />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <main>
        <Hero />
        <Testimonials />
        <Comparison />
        <Steps />
        <CtaBand />
        <Features />
        <Network />
        <Pricing />
        <Faq />
      </main>
      {directory.live && <FindBrokerWidget />}
      <EarlyBirdPopup />
    </div>
  );
}
