import type { Metadata } from "next";
import Support from "@/components/support";
import { FOOTER_CONTACT } from "@/components/v2/content";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brokwise.com";

export const metadata: Metadata = {
    title: "Support",
    description: "Get in touch with the Brokwise support team for verification, subscription, or broker account assistance.",
    alternates: { canonical: "/support" },
    openGraph: {
        title: "Support | Brokwise",
        description: "Get in touch with the Brokwise support team for verification, subscription, or broker account assistance.",
        url: `${SITE_URL}/support`,
    },
    twitter: {
        card: "summary_large_image",
        title: "Support | Brokwise",
        description: "Get in touch with the Brokwise support team for verification, subscription, or broker account assistance.",
    },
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
                    dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
                />
                <Support />
            </main>
        </div>
    );
};

export default SupportPage;
