import type { Metadata } from "next";
import LegalDocumentPage from "@/components/legal-document-page";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brokwise.com";

export const metadata: Metadata = {
  title: "Delete Your Account",
  description:
    "Learn how to permanently delete your Brokwise account and associated data.",
  alternates: { canonical: "/delete-account" },
  openGraph: {
    title: "Delete Your Account | Brokwise",
    description:
      "Learn how to permanently delete your Brokwise account and associated data.",
    url: `${SITE_URL}/delete-account`,
  },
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
