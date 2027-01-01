import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal-document-page";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brokwise.com";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Read the Brokwise Privacy Policy to learn how we collect, protect, and manage broker and user data across our platform.",
  alternates: { canonical: "/privacy-policy" },
  openGraph: {
    title: "Privacy Policy | Brokwise",
    description:
      "Read the Brokwise Privacy Policy to learn how we collect, protect, and manage broker and user data across our platform.",
    url: `${SITE_URL}/privacy-policy`,
  },
  twitter: {
    card: "summary_large_image",
    title: "Privacy Policy | Brokwise",
    description:
      "Read the Brokwise Privacy Policy to learn how we collect, protect, and manage broker and user data across our platform.",
  },
};

export default function PrivacyPolicyPage() {
  return (
    <LegalDocumentPage
      title="Privacy Policy"
      slug="privacy-policy"
      markdownFile="privacy-policy.md"
    />
  );
}
