import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal-document-page";
import { buildSocialMetadata, SITE_URL } from "@/lib/seo";

const DESCRIPTION =
  "Read the Terms of Use for real estate brokers, brokerage firms, and agencies using the Brokwise platform.";

export const metadata: Metadata = {
  title: "Terms of Use for Brokers",
  description: DESCRIPTION,
  alternates: { canonical: "/terms-and-conditions" },
  ...buildSocialMetadata({
    title: "Terms of Use for Brokers | Brokwise",
    description: DESCRIPTION,
    url: `${SITE_URL}/terms-and-conditions`,
  }),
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
