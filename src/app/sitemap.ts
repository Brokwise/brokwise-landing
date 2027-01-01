import type { MetadataRoute } from "next";
import { fetchDirectoryLaunch, fetchMarketplaceLaunch } from "@/lib/directory/launch";
import { fetchProfiles } from "@/lib/directory/api";
import { fetchListingSitemap } from "@/lib/properties/api";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brokwise.com";
const STATIC_LAST_MODIFIED = new Date("2027-01-01T00:00:00.000Z");
const MAX_DIRECTORY_PAGES = 50;

export const revalidate = 3600;

/** Public broker directory & profile pages, once the directory is live. */
async function directoryEntries(): Promise<MetadataRoute.Sitemap> {
  const launch = await fetchDirectoryLaunch();
  if (!launch.live) return [];

  const entries: MetadataRoute.Sitemap = [
    { url: `${SITE_URL}/directory`, changeFrequency: "daily", priority: 0.9 },
  ];

  const first = await fetchProfiles({ page: "1" });
  const pages = Math.min(first.totalPages || 1, MAX_DIRECTORY_PAGES);
  const allProfiles = [...first.profiles];

  if (pages > 1) {
    const rest = await Promise.all(
      Array.from({ length: pages - 1 }, (_, i) => fetchProfiles({ page: String(i + 2) }))
    );
    for (const r of rest) allProfiles.push(...r.profiles);
  }

  for (const p of allProfiles) {
    if (!p.slug) continue;
    entries.push({
      url: `${SITE_URL}/directory/${encodeURIComponent(p.slug)}`,
      changeFrequency: "weekly",
      priority: 0.7,
    });
  }

  return entries;
}

/** Public listings, only once the marketplace is live. */
async function listingEntries(): Promise<MetadataRoute.Sitemap> {
  const launch = await fetchMarketplaceLaunch();
  if (!launch.live) return [];
  const listings = await fetchListingSitemap();
  return [
    { url: `${SITE_URL}/properties`, changeFrequency: "daily", priority: 0.9 },
    ...listings.map((l) => {
      const parsedDate = l.updatedAt ? new Date(l.updatedAt) : undefined;
      return {
        url: `${SITE_URL}/properties/${encodeURIComponent(l.propertyId)}`,
        lastModified: parsedDate && !Number.isNaN(parsedDate.getTime()) ? parsedDate : undefined,
        changeFrequency: "weekly" as const,
        priority: 0.7,
      };
    }),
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
