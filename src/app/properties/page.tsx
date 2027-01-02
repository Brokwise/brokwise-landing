import type { Metadata } from "next";
import Link from "next/link";
import { EyeOff, MapPin, ShieldCheck } from "lucide-react";
import { fetchMarketplaceLaunch } from "@/lib/directory/launch";
import { fetchListings, portalSignupUrl } from "@/lib/properties/api";
import { CATEGORY_LABEL, type PropertyCategory } from "@/lib/directory/types";
import type { ListingQuery } from "@/lib/properties/types";
import DirectoryHero from "@/components/directory/DirectoryHero";
import Pagination from "@/components/directory/Pagination";
import ListingFilters from "@/components/properties/ListingFilters";
import ListingCard from "@/components/properties/ListingCard";
import MarketplaceComingSoon from "@/components/properties/MarketplaceComingSoon";
import { buildSocialMetadata, jsonLdHtml, SITE_URL } from "@/lib/seo";

export const dynamic = "force-dynamic";

const KNOWN_CITIES = [
  "Jaipur",
  "Bengaluru",
  "Pune",
  "Hyderabad",
  "Gurugram",
  "Noida",
  "Mumbai",
  "Delhi",
  "Dubai",
];
const KNOWN_PURPOSES = new Set(["SALE", "RENT"]);
const KNOWN_CATEGORIES = new Set(Object.keys(CATEGORY_LABEL));

function matchKnownCity(raw?: string): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim().toLowerCase();
  return KNOWN_CITIES.find((c) => c.toLowerCase() === trimmed);
}

function sanitizeIndexableQuery(q: ListingQuery): {
  safe: Pick<ListingQuery, "city" | "listingPurpose" | "propertyCategory">;
  hasUnknownFilter: boolean;
} {
  const validCity = matchKnownCity(q.city);
  const validPurpose =
    q.listingPurpose && KNOWN_PURPOSES.has(q.listingPurpose) ? q.listingPurpose : undefined;
  const validCategory =
    q.propertyCategory && KNOWN_CATEGORIES.has(q.propertyCategory)
      ? q.propertyCategory
      : undefined;

  const hasUnknownFilter =
    Boolean(q.city && !validCity) ||
    Boolean(q.listingPurpose && !validPurpose) ||
    Boolean(q.propertyCategory && !validCategory);

  return {
    safe: {
      city: validCity,
      listingPurpose: validPurpose,
      propertyCategory: validCategory,
    },
    hasUnknownFilter,
  };
}

type SearchParams = Record<string, string | string[] | undefined>;

const pick = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v)?.trim() || undefined;

const readQuery = (sp: SearchParams): ListingQuery => ({
  city: pick(sp.city),
  listingPurpose: pick(sp.listingPurpose),
  propertyCategory: pick(sp.propertyCategory),
  bhk: pick(sp.bhk),
  page: pick(sp.page),
});

/** "Residential properties for rent in Jaipur" from whichever filters are set. */
function heading(q: ListingQuery): string {
  const what = q.propertyCategory
    ? `${CATEGORY_LABEL[q.propertyCategory as PropertyCategory] ?? "All"} properties`
    : q.listingPurpose || q.city
      ? "Properties"
      : "All properties";
  const purpose = q.listingPurpose === "RENT" ? " for rent" : q.listingPurpose === "SALE" ? " for sale" : "";
  return `${what}${purpose}${q.city ? ` in ${q.city}` : ""}`;
}

function buildCanonical(q: Pick<ListingQuery, "city" | "listingPurpose" | "propertyCategory">): string {
  const qs = new URLSearchParams();
  if (q.city) qs.set("city", q.city);
  if (q.listingPurpose) qs.set("listingPurpose", q.listingPurpose);
  if (q.propertyCategory) qs.set("propertyCategory", q.propertyCategory);
  const queryStr = qs.toString();
  return queryStr ? `${SITE_URL}/properties?${queryStr}` : `${SITE_URL}/properties`;
}

export async function generateMetadata({ searchParams }: { searchParams: SearchParams }): Promise<Metadata> {
  const launch = await fetchMarketplaceLaunch();
  if (!launch.live) return { title: "Properties - coming soon", robots: { index: false, follow: true } };
  const q = readQuery(searchParams);
  const { safe, hasUnknownFilter } = sanitizeIndexableQuery(q);
  // Page 2+, BHK filters, and unknown filter values are thin/invalid variants.
  const thin = Boolean(q.page && q.page !== "1") || Boolean(q.bhk) || hasUnknownFilter;
  const hasFilters = Boolean(safe.city || safe.listingPurpose || safe.propertyCategory);

  let emptyFiltered = false;
  if (!thin && hasFilters) {
    const res = await fetchListings(q);
    emptyFiltered = res.total === 0;
  }

  const noindex = thin || emptyFiltered;
  const metaQuery: ListingQuery = noindex ? {} : safe;
  const title = `${heading(metaQuery)} from verified brokers`;
  const description = `Browse ${heading(metaQuery).toLowerCase()} listed by verified brokers on Brokwise. Your number stays private until you choose to share it.`;
  const canonical = noindex ? `${SITE_URL}/properties` : buildCanonical(safe);

  return {
    title,
    description,
    alternates: { canonical },
    robots: noindex ? { index: false, follow: true } : undefined,
    ...buildSocialMetadata({
      title: `${title} | Brokwise`,
      description,
      url: canonical,
    }),
  };
}

export default async function PropertiesPage({ searchParams }: { searchParams: SearchParams }) {
  const launch = await fetchMarketplaceLaunch();
  if (!launch.live) return <MarketplaceComingSoon liveAt={launch.liveAt} />;

  const query = readQuery(searchParams);
  const { properties, total, page, totalPages } = await fetchListings(query);
  const { safe, hasUnknownFilter } = sanitizeIndexableQuery(query);
  const canonical = hasUnknownFilter || total === 0 ? `${SITE_URL}/properties` : buildCanonical(safe);
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: heading(hasUnknownFilter ? {} : safe),
      url: canonical,
      mainEntity: {
        "@type": "ItemList",
        numberOfItems: total,
        itemListElement: properties.map((p, idx) => ({
          "@type": "ListItem",
          position: idx + 1,
          name: p.propertyTitle || `${p.propertyType} in ${p.city ?? "India"}`,
          url: `${SITE_URL}/properties/${p.propertyId ?? p.id}`,
        })),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Properties", item: `${SITE_URL}/properties` },
      ],
    },
  ];

  return (
    <div className="landing-v2">
      <main className="directory-scope min-h-screen bg-paper text-ink">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={jsonLdHtml(jsonLd)}
        />
        <DirectoryHero
          eyebrow="Public listings"
          highlights={[
            { icon: ShieldCheck, label: "Verified brokers only" },
            { icon: MapPin, label: "Area and price upfront" },
            { icon: EyeOff, label: "Your number stays private" },
          ]}
          title="Properties listed by Verified Brokers."
          subtitle="Homes, offices, land and more from verified brokers. Browse freely; sign up to see full details and reach the broker. Your number stays private until you choose to share it."
        />

        <div className="relative z-10 -mt-4 pb-2">
          <ListingFilters query={query} />
        </div>

        <div id="listing-results" className="directory-results-light scroll-mt-24 bg-paper px-6 pb-24 pt-12">
          <div className="mx-auto max-w-[1160px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-[34px] font-bold leading-tight tracking-tight text-brand-ink md:text-[38px]">
                  {heading(query)}
                </h2>
                <p className="mt-1.5 text-[14.5px] text-dmuted">
                  {total > 0
                    ? `${total} ${total === 1 ? "listing" : "listings"}, newest first.`
                    : "Newest first."}
                </p>
              </div>
              <Link
                href={portalSignupUrl()}
                className="inline-flex h-10 items-center rounded-full border border-line-strong px-5 text-[13.5px] font-semibold text-ink transition hover:border-brand hover:text-brand-ink"
              >
                Sign up free
              </Link>
            </div>

            {properties.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-line bg-surface px-6 py-20 text-center text-dmuted">
                No listings match those filters yet. Try another city or widen your search.
              </div>
            ) : (
              <>
                <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {properties.map((p) => (
                    <ListingCard key={p.id} p={p} />
                  ))}
                </div>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  searchParams={searchParams}
                  basePath="/properties"
                  anchor="listing-results"
                />
              </>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}
