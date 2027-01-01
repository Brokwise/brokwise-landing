import type { Metadata } from "next";
import { fetchProfiles, ListParams } from "@/lib/directory/api";
import { fetchDirectoryLaunch } from "@/lib/directory/launch";
import Filters from "@/components/directory/Filters";
import ProfileCard from "@/components/directory/ProfileCard";
import DirectoryHero from "@/components/directory/DirectoryHero";
import DirectoryComingSoon from "@/components/directory/DirectoryComingSoon";
import Pagination from "@/components/directory/Pagination";
import BrokerSignupCta from "@/components/directory/BrokerSignupCta";
import Aurora from "@/components/v2/Aurora";

export const dynamic = "force-dynamic";

// Until an admin launches the directory (admin Settings > Feature launches),
// the page shows a coming-soon placeholder and fetches no profiles.
export async function generateMetadata(): Promise<Metadata> {
  const launch = await fetchDirectoryLaunch();
  // Keep the placeholder out of search results; the real listing is indexable.
  return launch.live ? {} : { robots: { index: false, follow: true } };
}

const CITIES = ["Jaipur", "Bengaluru", "Pune", "Hyderabad"];

function pick(v: string | string[] | undefined): string | undefined {
  return Array.isArray(v) ? v[0] : v;
}

export default async function ListingPage({
  searchParams,
}: {
  searchParams: Record<string, string | string[] | undefined>;
}) {
  const launch = await fetchDirectoryLaunch();
  if (!launch.live) {
    return <DirectoryComingSoon liveAt={launch.liveAt} />;
  }

  const params: ListParams = {
    q: pick(searchParams.q),
    city: pick(searchParams.city),
    type: pick(searchParams.type),
    spec: pick(searchParams.spec),
    category: pick(searchParams.category),
    propertyType: pick(searchParams.propertyType),
    page: pick(searchParams.page),
  };

  const { profiles, total, page, totalPages } = await fetchProfiles(params);

  return (
    <div className="landing-v2">
      <main className="directory-scope min-h-screen bg-paper text-ink">
        <DirectoryHero
          title="Find a verified broker who knows your neighbourhood."
          subtitle="Browse brokers, agencies and channel partners by city, area and specialisation, then send an enquiry. Their contact stays private until they reach out to you."
        />

        {/* Sits half on the hero, half on the results. Needs a z-index, because
            the hero section above is `relative` and would otherwise paint over
            the card's top edge. */}
        <div className="relative z-10 -mt-10 md:-mt-14">
          <Filters cities={CITIES} />
        </div>

        <div
          id="directory-results"
          className="directory-results-light relative -mt-16 scroll-mt-24 overflow-hidden bg-paper px-6 pb-20 pt-32 md:pb-28 md:pt-36"
        >
          <Aurora variant="light" />
          <div className="relative mx-auto max-w-[1160px]">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-normal leading-tight tracking-tight text-ink md:text-5xl">
                  Verified partners
                </h2>
                <p className="mt-4 text-base text-dmuted">
                  {total > 0
                    ? `${total} ${total === 1 ? "profile" : "profiles"}. RERA-verified first, then most recently updated.`
                    : "RERA-verified first, then most recently updated."}
                </p>
              </div>
              {params.city && (
                <p className="text-sm text-dmuted">
                  Showing <span className="text-ink">{params.city}</span>
                </p>
              )}
            </div>

            {profiles.length === 0 ? (
              <div className="v2-bento mt-10 px-6 py-20 text-center text-dmuted">
                No profiles match those filters yet. Try widening your search.
              </div>
            ) : (
              <>
                <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {profiles.map((p) => (
                    <ProfileCard key={p.slug} p={p} />
                  ))}
                </div>
                <Pagination
                  page={page}
                  totalPages={totalPages}
                  searchParams={searchParams}
                />
              </>
            )}
          </div>
        </div>

        <BrokerSignupCta />
      </main>
    </div>
  );
}
