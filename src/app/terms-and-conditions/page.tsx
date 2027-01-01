import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal-document-page";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brokwise.com";

export const metadata: Metadata = {
  title: "Terms of Use for Brokers",
  description:
    "Read the Terms of Use for real estate brokers, brokerage firms, and agencies using the Brokwise platform.",
  alternates: { canonical: "/terms-and-conditions" },
  openGraph: {
    title: "Terms of Use for Brokers | Brokwise",
    description:
      "Read the Terms of Use for real estate brokers, brokerage firms, and agencies using the Brokwise platform.",
    url: `${SITE_URL}/terms-and-conditions`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Terms of Use for Brokers | Brokwise",
    description:
      "Read the Terms of Use for real estate brokers, brokerage firms, and agencies using the Brokwise platform.",
  },
};

export default function TermsAndConditionsPage() {
  return (
    <LegalDocumentPage
      title="Terms of Use for Brokers"
      slug="terms-and-conditions"
      markdownFile="terms-and-conditions.md"
    />
  );
}
