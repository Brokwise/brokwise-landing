import type { Metadata } from "next";

/**
 * Single source of truth for the canonical origin.
 * https://brokwise.com currently redirects to https://www.brokwise.com, so
 * default to www unless NEXT_PUBLIC_SITE_URL overrides it in deployment.
 */
export const SITE_URL = (
  process.env.NEXT_PUBLIC_SITE_URL || "https://www.brokwise.com"
).replace(/\/+$/, "");

export const SITE_NAME = "Brokwise";
export const SITE_LOCALE = "en_IN";
export const DEFAULT_TITLE = "Brokwise — India's Verified Real Estate Broker Network";
export const DEFAULT_DESCRIPTION =
  "Connect with Aadhaar & RERA-verified real estate brokers across India. Post live property requirements, access validated inventory, and close deals with 100% contact privacy.";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/opengraph-image`;

/**
 * Safely serialize JSON-LD for dangerouslySetInnerHTML.
 * Escapes `<` so untrusted query strings or stored text can never close
 * the `<script>` tag and inject HTML markup.
 */
export const jsonLdHtml = (data: unknown): { __html: string } => ({
  __html: JSON.stringify(data).replace(/</g, "\\u003c"),
});

/**
 * Build OpenGraph + Twitter metadata for subpages without dropping the root
 * siteName, locale, or default share image (Next.js replaces rather than merges
 * openGraph/twitter objects across layouts and pages).
 */
export function buildSocialMetadata({
  title,
  description,
  url,
  type = "website",
  image,
  imageAlt,
}: {
  title: string;
  description: string;
  url: string;
  type?: "website" | "profile" | "article";
  image?: string | null;
  imageAlt?: string;
}): Pick<Metadata, "openGraph" | "twitter"> {
  const ogImages = image
    ? [{ url: image, alt: imageAlt || title }]
    : [{ url: DEFAULT_OG_IMAGE, width: 1200, height: 630, alt: DEFAULT_TITLE }];

  const twitterImages = image ? [image] : [DEFAULT_OG_IMAGE];

  return {
    openGraph: {
      type,
      locale: SITE_LOCALE,
      siteName: SITE_NAME,
      url,
      title,
      description,
      images: ogImages,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: twitterImages,
    },
  };
}
