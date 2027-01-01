import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal-document-page";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brokwise.com";

export const metadata: Metadata = {
  title: "Platform Terms of Use",
  description:
    "Read the Brokwise Platform Terms of Use governing access to our website, broker directory, and property marketplace.",
  alternates: { canonical: "/platform-terms" },
  openGraph: {
    title: "Platform Terms of Use | Brokwise",
    description:
      "Read the Brokwise Platform Terms of Use governing access to our website, broker directory, and property marketplace.",
    url: `${SITE_URL}/platform-terms`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Platform Terms of Use | Brokwise",
    description:
      "Read the Brokwise Platform Terms of Use governing access to our website, broker directory, and property marketplace.",
  },
};

export default function PlatformTermsPage() {
  return (
    <LegalDocumentPage
      title="Platform Terms of Use"
      slug="platform-terms"
      markdownFile="platform-terms.md"
    />
  );
}
