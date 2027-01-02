import type { Metadata } from "next";
import Support from "@/components/support";
import { FOOTER_CONTACT } from "@/components/v2/content";
import { buildSocialMetadata, jsonLdHtml, SITE_URL } from "@/lib/seo";

const DESCRIPTION =
  "Get in touch with the Brokwise support team for verification, subscription, or broker account assistance.";

export const metadata: Metadata = {
  title: "Support",
  description: DESCRIPTION,
  alternates: { canonical: "/support" },
  ...buildSocialMetadata({
    title: "Support | Brokwise",
    description: DESCRIPTION,
    url: `${SITE_URL}/support`,
  }),
};

const SupportPage = () => {
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ContactPage",
      name: "Brokwise Support",
      url: `${SITE_URL}/support`,
      mainEntity: {
        "@type": "Organization",
        name: "Brokwise",
        url: SITE_URL,
        email: FOOTER_CONTACT.email,
        telephone: FOOTER_CONTACT.phone,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Support", item: `${SITE_URL}/support` },
      ],
    },
  ];

  return (
    <div className="landing-v2 bg-v2-navy font-sans">
      <main>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdHtml(jsonLd)}
        />
        <Support />
      </main>
    </div>
  );
};

export default SupportPage;
