import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal-document-page";
import { buildSocialMetadata, SITE_URL } from "@/lib/seo";

const DESCRIPTION =
  "Read the Brokwise Privacy Policy to learn how we collect, protect, and manage broker and user data across our platform.";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: DESCRIPTION,
  alternates: { canonical: "/privacy-policy" },
  ...buildSocialMetadata({
    title: "Privacy Policy | Brokwise",
    description: DESCRIPTION,
    url: `${SITE_URL}/privacy-policy`,
  }),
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
