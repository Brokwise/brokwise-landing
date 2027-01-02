import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal-document-page";
import { buildSocialMetadata, SITE_URL } from "@/lib/seo";

const DESCRIPTION =
  "Read the Brokwise Platform Terms of Use governing access to our website, broker directory, and property marketplace.";

export const metadata: Metadata = {
  title: "Platform Terms of Use",
  description: DESCRIPTION,
  alternates: { canonical: "/platform-terms" },
  ...buildSocialMetadata({
    title: "Platform Terms of Use | Brokwise",
    description: DESCRIPTION,
    url: `${SITE_URL}/platform-terms`,
  }),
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
