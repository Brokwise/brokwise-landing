import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ShieldCheck,
  MapPin,
  Boxes,
  Layers,
  Languages,
  Home,
  Building2,
  Factory,
  Tractor,
  Hotel,
  Warehouse,
} from "lucide-react";
import { fetchProfile, fetchProfiles } from "@/lib/directory/api";
import { fetchDirectoryLaunch } from "@/lib/directory/launch";
import {
  PROFILE_TYPE_LABEL,
  SPEC_LABEL,
  CATEGORY_LABEL,
  type AreaSummary,
  type PropertyCategory,
  type ProfileDetail,
} from "@/lib/directory/types";
import { bhkBand, priceBand } from "@/lib/directory/format";
import DirectoryComingSoon from "@/components/directory/DirectoryComingSoon";
import ServiceAreaMap from "@/components/directory/ServiceAreaMap";
import HeroActions from "@/components/directory/HeroActions";
import EnquiryPanel from "@/components/directory/EnquiryPanel";
import BrokerRailCard, { type RailItem } from "@/components/directory/BrokerRailCard";
import Aurora from "@/components/v2/Aurora";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || "https://brokwise.com";

export const dynamic = "force-dynamic";

export async function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Promise<Metadata> {
  const launch = await fetchDirectoryLaunch();
  if (!launch.live) {
    return { title: "Broker directory - coming soon", robots: { index: false, follow: true } };
  }
  const p = await fetchProfile(params.slug);
  if (!p) return { title: "Profile not found" };
  const areas = p.areas.map((a) => a.label).join(", ");
  const title = `${p.displayName} - ${PROFILE_TYPE_LABEL[p.profileType]}${p.city ? ` in ${p.city}` : ""}`;
  const description =
    p.about ||
    `${p.displayName} works across ${areas || p.city || "multiple areas"} in ${p.specializations
      .map((s) => SPEC_LABEL[s])
      .join("/")} across ${p.propertyCategories.map((c) => CATEGORY_LABEL[c]).join(", ")}.`;
  const canonical = `${SITE_URL}/directory/${p.slug}`;
  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: "profile",
      images: p.avatarImage ? [{ url: p.avatarImage, alt: p.displayName }] : undefined,
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: p.avatarImage ? [p.avatarImage] : undefined,
    },
  };
}

const CATEGORY_ICON: Record<PropertyCategory, typeof Home> = {
  RESIDENTIAL: Home,
  COMMERCIAL: Building2,
  INDUSTRIAL: Factory,
  AGRICULTURAL: Tractor,
  RESORT: Hotel,
  FARM_HOUSE: Warehouse,
};

export default async function ProfilePage({
  params,
}: {
  params: { slug: string };
}) {
  // A profile link shared before launch lands on the placeholder, not a 404.
  const launch = await fetchDirectoryLaunch();
  if (!launch.live) {
    return <DirectoryComingSoon liveAt={launch.liveAt} />;
  }

  const p = await fetchProfile(params.slug);
  if (!p) notFound();

  const isCompany = p.profileType !== "BROKER";
  const totalActive = p.areas.reduce((s, a) => s + (a.summary?.totalCount || 0), 0);
  const maxAreaCount = Math.max(0, ...p.areas.map((a) => a.summary?.totalCount || 0));
  const firstName = displayCase(p.displayName).split(" ")[0] || p.displayName;

  // Verifiable facts only for the hero strip - always four, filling from the
  // strongest facts the profile actually carries.
  const heroStats: { label: string; value: string; live?: boolean }[] = [
    p.yearsOfExperience
      ? { label: "Experience", value: `${p.yearsOfExperience} years` }
      : { label: "Service areas", value: String(p.areas.length) },
    {
      label: "Specialization",
      value: p.specializations.map((s) => SPEC_LABEL[s]).join(" · ") ||
        (p.propertyCategories[0] ? CATEGORY_LABEL[p.propertyCategories[0]] : "-"),
    },
    p.reraNumber
      ? { label: "RERA ID", value: p.reraNumber }
      : { label: "Active listings", value: String(totalActive) },
    { label: "Availability", value: "Active", live: true },
  ];

  const aboutStats = [
    { icon: Boxes, value: totalActive, label: "Active listings", show: true },
    { icon: MapPin, value: p.areas.length, label: "Service areas", show: p.areas.length > 0 },
    { icon: Layers, value: p.propertyCategories.length, label: "Categories", show: p.propertyCategories.length > 0 },
    { icon: Languages, value: p.languages.length, label: "Languages", show: p.languages.length > 0 },
    {
      icon: ShieldCheck,
      value: p.reraVerified ? "RERA" : "Pending",
      label: p.reraVerified ? "Verified" : "Verification",
      show: true,
      good: p.reraVerified,
    },
  ].filter((s) => s.show);

  const rail = await buildRail(p, isCompany);

  const profileUrl = `${SITE_URL}/directory/${p.slug}`;
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "RealEstateAgent",
      name: p.displayName,
      url: profileUrl,
      image: p.avatarImage || undefined,
      description: p.about || undefined,
      identifier: p.reraNumber || undefined,
      areaServed: p.areas.length > 0 ? p.areas.map((a) => a.label) : undefined,
      address: p.city
        ? {
            "@type": "PostalAddress",
            addressLocality: p.city,
            addressCountry: "IN",
          }
        : undefined,
      knowsAbout:
        p.propertyCategories.length > 0
          ? p.propertyCategories.map((c) => CATEGORY_LABEL[c])
          : undefined,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        { "@type": "ListItem", position: 2, name: "Directory", item: `${SITE_URL}/directory` },
        { "@type": "ListItem", position: 3, name: displayCase(p.displayName), item: profileUrl },
      ],
    },
  ];

  return (
    <div className="landing-v2 bg-v2-navy font-sans">
      <main className="directory-scope">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />

        {/* ── Hero band ─────────────────────────────────────────────── */}
        <section className="bg-v2-navy px-6 pb-10 pt-28 md:px-8 md:pb-16 md:pt-32">
          <div className="mx-auto max-w-[1160px]">
            <Link
              href="/directory"
              className="inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" /> All brokers
            </Link>

            <div className="relative mt-6 overflow-hidden rounded-[28px] border border-white/10 bg-v2-navy-2 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]">
              <Aurora variant="beam" />

              <div className="relative grid gap-8 p-6 md:grid-cols-[minmax(0,1fr)_auto] md:items-center md:gap-10 md:p-10">
                <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
                  {p.avatarImage ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={p.avatarImage}
                      alt={p.displayName}
                      className="h-24 w-24 flex-none rounded-3xl border border-white/15 object-cover md:h-28 md:w-28"
                    />
                  ) : (
                    <div className="grid h-24 w-24 flex-none place-items-center rounded-3xl border border-white/15 bg-white/[0.06] font-display text-3xl text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.1)] md:h-28 md:w-28">
                      {profileInitials(p.displayName)}
                    </div>
                  )}

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs text-white/90">
                        {PROFILE_TYPE_LABEL[p.profileType]}
                      </span>
                      {p.reraVerified && (
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/15 px-3 py-1 text-xs text-emerald-300">
                          <ShieldCheck className="h-3.5 w-3.5" /> RERA verified
                        </span>
                      )}
                    </div>

                    <h1 className="mt-4 font-display text-3xl font-normal leading-[1.1] tracking-tight text-white md:text-5xl">
                      {displayCase(p.displayName)}
                    </h1>

                    <p className="mt-3 flex flex-wrap items-center gap-x-2 text-sm text-white/60">
                      {p.city && (
                        <span className="inline-flex items-center gap-1 text-white/90">
                          <MapPin className="h-4 w-4 text-v2-gold" /> {p.city}
                        </span>
                      )}
                      {p.city && p.propertyCategories.length > 0 && <span className="text-white/30">•</span>}
                      {p.propertyCategories.length > 0 && (
                        <span>
                          {p.propertyCategories.slice(0, 2).map((c) => CATEGORY_LABEL[c]).join(" and ")}{" "}
                          properties
                        </span>
                      )}
                    </p>

                    <dl className="mt-8 flex flex-wrap gap-x-10 gap-y-4 border-t border-white/10 pt-6">
                      {heroStats.map((s) => (
                        <div key={s.label}>
                          <dt className="text-xs text-white/50">{s.label}</dt>
                          <dd className="mt-1 flex items-center gap-1.5 text-sm font-medium text-white">
                            {s.live && (
                              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_0_3px_rgba(52,211,153,0.25)]" />
                            )}
                            <span>{s.value}</span>
                          </dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <HeroActions profile={p} />
              </div>
            </div>
          </div>
        </section>

        {/* ── About band (light) ───────────────────────────────────── */}
        <section className="relative overflow-hidden bg-v2-paper px-6 py-16 md:px-8 md:py-24">
          <Aurora variant="light" />
          <div className="relative mx-auto grid max-w-[1160px] items-start gap-6 lg:grid-cols-[minmax(0,1fr)_400px]">
            <div className="v2-bento p-6 md:p-8">
              <h2 className="font-display text-2xl font-normal tracking-tight text-v2-ink md:text-[2rem]">
                About {firstName}
              </h2>
              {p.about && (
                <p className="mt-4 max-w-[64ch] text-base leading-relaxed text-v2-ink/70">
                  {p.about}
                </p>
              )}

              {/* Wraps and stretches, so any number of facts fills its rows */}
              <dl className="v2-stage mt-8 flex flex-wrap gap-2 p-2">
                {aboutStats.map((s) => (
                  <div key={s.label} className="v2-tile flex min-w-[7.5rem] flex-1 flex-col px-3 py-4 text-center">
                    <s.icon
                      className={`mx-auto h-5 w-5 ${s.good ? "text-emerald-600" : "text-v2-ink/40"}`}
                      strokeWidth={1.75}
                    />
                    <dd
                      className={`mt-2 font-display text-xl tabular-nums ${s.good ? "text-emerald-600" : "text-v2-ink"}`}
                    >
                      {s.value}
                    </dd>
                    <dt className="text-xs text-v2-ink/55">{s.label}</dt>
                  </div>
                ))}
              </dl>
            </div>

            <EnquiryPanel profile={p} />
          </div>
        </section>

        {/* ── Where they operate (dark) ────────────────────────────── */}
        <section className="bg-v2-navy px-6 py-16 md:px-8 md:py-24">
          <div className="mx-auto grid max-w-[1160px] items-start gap-8 lg:grid-cols-[minmax(0,340px)_minmax(0,1fr)_minmax(0,280px)]">
            {/* Areas */}
            <div>
              <h2 className="font-display text-2xl font-normal tracking-tight text-white">
                Where they work
              </h2>
              {p.areas.length === 0 ? (
                <p className="mt-4 text-sm text-white/60">
                  No mapped service areas yet - send an enquiry and they&apos;ll get in touch.
                </p>
              ) : (
                <div className="mt-6 flex flex-col gap-4">
                  {p.areas.map((a) => (
                    <OperateAreaCard
                      key={a.label}
                      area={a}
                      major={(a.summary?.totalCount || 0) >= maxAreaCount && maxAreaCount > 0}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Map */}
            <div className="relative overflow-hidden rounded-[28px] border border-white/10 bg-v2-navy-2">
              <ServiceAreaMap areas={p.areas} />
              {p.city && (
                <div className="pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-v2-navy/80 px-3 py-1">
                  <span className="text-xs text-white">
                    {p.city}
                  </span>
                </div>
              )}
            </div>

            {/* Expertise */}
            <div>
              <h2 className="font-display text-2xl font-normal tracking-tight text-white">
                Expertise
              </h2>
              <div className="mt-6 flex flex-col gap-2">
                {p.propertyCategories.map((c) => {
                  const Icon = CATEGORY_ICON[c];
                  return (
                    <div
                      key={c}
                      className="flex items-center gap-3 rounded-2xl border border-white/10 bg-v2-navy-2 px-4 py-3"
                    >
                      <Icon className="h-4 w-4 flex-none text-v2-gold" />
                      <span className="text-[15px] text-white">
                        {CATEGORY_LABEL[c]}
                      </span>
                    </div>
                  );
                })}
              </div>
              {p.specializations.length > 0 && (
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.specializations.map((s) => (
                    <span
                      key={s}
                      className="rounded-full border border-white/15 px-3 py-1 text-xs text-white/70"
                    >
                      {SPEC_LABEL[s]}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        </section>



        {/* ── Recommended / our brokers (light) ────────────────────── */}
        {rail.items.length > 0 && (
          <section className="bg-v2-paper px-6 py-16 md:px-8 md:py-24">
            <div className="mx-auto max-w-[1160px]">
              <h2 className="font-display text-3xl font-normal tracking-tight text-v2-ink md:text-5xl">
                {rail.title}
              </h2>
              <div className="-mx-6 mt-10 flex snap-x scroll-px-6 gap-6 overflow-x-auto px-6 pb-8 [scrollbar-width:thin] md:-mx-8 md:scroll-px-8 md:px-8">
                {rail.items.map((item, i) => (
                  <div key={i} className="flex snap-start">
                    <BrokerRailCard item={item} />
                  </div>
                ))}
              </div>
            </div>
          </section>
        )}
      </main>
    </div>
  );
}

/**
 * Compact service-area card for the dark band: name + hub weight, live count,
 * and anonymised configuration / price bands merged across categories.
 */
function OperateAreaCard({ area, major }: { area: AreaSummary; major: boolean }) {
  const cats = area.summary?.categories ?? [];
  const bhk = mergeRange(cats.map((c) => c.bhkRange));
  const price = mergeRange(cats.map((c) => c.priceRange));
  const count = area.summary?.totalCount || 0;

  return (
    <div className="rounded-3xl border border-white/10 bg-v2-navy-2 p-5 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]">
      <div className="flex items-start justify-between gap-3">
        <div>
          <h3 className="font-display text-lg font-normal text-white">{area.label}</h3>
          <p className="mt-0.5 text-xs text-v2-gold">{major ? "Main area" : "Also covers"}</p>
        </div>
        <span className="flex-none rounded-full bg-white/10 px-3 py-1 text-xs text-white/80">
          {count} active {count === 1 ? "listing" : "listings"}
        </span>
      </div>

      <dl className="mt-4 space-y-2 border-t border-white/10 pt-4 text-sm">
        <div className="flex items-center justify-between gap-3">
          <dt className="text-white/50">Configuration</dt>
          <dd className="tabular-nums text-white">{bhkBand(bhk) || "-"}</dd>
        </div>
        <div className="flex items-center justify-between gap-3">
          <dt className="text-white/50">Price range</dt>
          <dd className="tabular-nums text-white">{priceBand(price) || "-"}</dd>
        </div>
      </dl>
    </div>
  );
}

function mergeRange(
  ranges: ({ min: number; max: number } | null)[]
): { min: number; max: number } | null {
  const present = ranges.filter((r): r is { min: number; max: number } => !!r);
  if (present.length === 0) return null;
  return {
    min: Math.min(...present.map((r) => r.min)),
    max: Math.max(...present.map((r) => r.max)),
  };
}

/** For a company with brokers, surface those; otherwise recommend other profiles. */
async function buildRail(
  p: ProfileDetail,
  isCompany: boolean
): Promise<{ title: string; items: RailItem[] }> {
  if (isCompany && p.brokers && p.brokers.length > 0) {
    return {
      title: "Our brokers",
      items: p.brokers.map((b) => ({
        name: displayCase(b.fullName),
        initials: profileInitials(b.fullName),
        avatar: b.profilePhoto,
        reraNumber: b.reraNumber,
        typeLabel: "Individual broker",
        experience: b.yearsOfExperience,
        location: b.city,
      })),
    };
  }

  const list = await fetchProfiles({});
  const others = list.profiles.filter((o) => o.slug !== p.slug).slice(0, 8);
  return {
    title: "More brokers on Brokwise",
    items: others.map((o) => ({
      name: displayCase(o.displayName),
      href: `/directory/${o.slug}`,
      initials: profileInitials(o.displayName),
      avatar: o.avatarImage,
      reraNumber: o.reraNumber,
      typeLabel: PROFILE_TYPE_LABEL[o.profileType],
      experience: o.yearsOfExperience,
      location: o.city || o.operatingAreas.slice(0, 1).join(""),
      listings: o.activeListings,
      areas: o.operatingAreaCount,
    })),
  };
}

function profileInitials(name: string): string {
  const parts = name.trim().split(/\s+/).slice(0, 2);
  return parts.map((p) => p[0]?.toUpperCase() || "").join("") || "B";
}

/** Render ALL-CAPS source names in normal title case; leave mixed-case as-is. */
function displayCase(s: string): string {
  if (s === s.toUpperCase()) {
    return s.toLowerCase().replace(/\b\w/g, (c) => c.toUpperCase());
  }
  return s;
}
