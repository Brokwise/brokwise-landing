import type { MetadataRoute } from "next";
import { fetchDirectoryLaunch, fetchMarketplaceLaunch } from "@/lib/directory/launch";
import { fetchDirectorySitemap } from "@/lib/directory/api";
import { fetchListingSitemap } from "@/lib/properties/api";
import { SITE_URL } from "@/lib/seo";

const STATIC_LAST_MODIFIED = new Date("2027-01-01T00:00:00.000Z");

export const revalidate = 3600;

function safeDate(value?: string): Date | undefined {
  if (!value) return undefined;
  const parsed = new Date(value);
  return Number.isNaN(parsed.getTime()) ? undefined : parsed;
}

/** Public broker directory & profile pages, once the directory is live. */
async function directoryEntries(): Promise<MetadataRoute.Sitemap> {
  const launch = await fetchDirectoryLaunch(3600);
  if (!launch.live) return [];

  const profiles = await fetchDirectorySitemap();
  return [
    { url: `${SITE_URL}/directory`, changeFrequency: "daily", priority: 0.9 },
    ...profiles
      .filter((p) => Boolean(p.slug))
      .map((p) => ({
        url: `${SITE_URL}/directory/${encodeURIComponent(p.slug)}`,
        lastModified: safeDate(p.updatedAt),
        changeFrequency: "weekly" as const,
        priority: 0.7,
      })),
  ];
}

/** Public listings, only once the marketplace is live. */
async function listingEntries(): Promise<MetadataRoute.Sitemap> {
  const launch = await fetchMarketplaceLaunch(3600);
  if (!launch.live) return [];
  const listings = await fetchListingSitemap();
  return [
    { url: `${SITE_URL}/properties`, changeFrequency: "daily", priority: 0.9 },
    ...listings.map((l) => ({
      url: `${SITE_URL}/properties/${encodeURIComponent(l.propertyId)}`,
      lastModified: safeDate(l.updatedAt),
      changeFrequency: "weekly" as const,
      priority: 0.7,
    })),
  ];
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [directory, listings] = await Promise.all([directoryEntries(), listingEntries()]);

  return [
    {
      url: SITE_URL,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${SITE_URL}/support`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${SITE_URL}/privacy-policy`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/terms-and-conditions`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    {
      url: `${SITE_URL}/platform-terms`,
      lastModified: STATIC_LAST_MODIFIED,
      changeFrequency: "yearly",
      priority: 0.4,
    },
    ...directory,
    ...listings,
  ];
}
