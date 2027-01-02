import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal-document-page";
import { buildSocialMetadata, SITE_URL } from "@/lib/seo";

const DESCRIPTION =
  "Learn how to permanently delete your Brokwise account and associated data.";

export const metadata: Metadata = {
  title: "Delete Your Account",
  description: DESCRIPTION,
  alternates: { canonical: "/delete-account" },
  ...buildSocialMetadata({
    title: "Delete Your Account | Brokwise",
    description: DESCRIPTION,
    url: `${SITE_URL}/delete-account`,
  }),
};

export default function DeleteAccountPage() {
  return (
    <LegalDocumentPage
      title="Delete your account"
      slug="delete-account"
      markdownFile="delete-account.md"
    />
  );
}
