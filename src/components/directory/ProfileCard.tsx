import Link from "next/link";
import { ShieldCheck } from "lucide-react";
import {
  ProfileCardData,
  PROFILE_TYPE_LABEL,
  CATEGORY_LABEL,
} from "@/lib/directory/types";

function initials(name: string): string {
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

/**
 * Public directory card: a white shell with an inset stage for who the broker
 * is and the three facts about them, then the details and actions below.
 *
 * The stats carry only facts the platform can stand behind - RERA status, live
 * listing count, service-area count. It deliberately does NOT show ratings,
 * review counts, online presence or response times: none of those are tracked,
 * and inventing them would put fabricated social proof on a real broker's
 * public page.
 */
export default function ProfileCard({ p }: { p: ProfileCardData }) {
  const chips = [
    ...p.propertyTypes.slice(0, 3),
    ...(p.propertyTypes.length === 0
      ? p.propertyCategories.slice(0, 3).map((c) => CATEGORY_LABEL[c])
      : []),
  ].filter(Boolean);
  const name = displayCase(p.displayName);

  return (
    <article className="v2-bento flex min-w-0 flex-col p-2">
      <div className="v2-stage p-4">
        {/* Identity */}
        <div className="flex items-center gap-4">
          {p.avatarImage ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={p.avatarImage}
              alt=""
              className="v2-tile h-14 w-14 flex-none object-cover"
            />
          ) : (
            <div className="v2-tile grid h-14 w-14 flex-none place-items-center font-display text-lg text-ink">
              {initials(p.displayName)}
            </div>
          )}
          <div className="min-w-0 flex-1">
            {/* Two lines, not truncated: agency names are long and the name is
                the one thing a visitor must be able to read in full. */}
            <h3 className="line-clamp-2 font-display text-lg font-normal leading-snug tracking-tight text-ink">
              {name}
            </h3>
            <p className="mt-0.5 truncate text-sm text-dmuted">
              {[PROFILE_TYPE_LABEL[p.profileType], p.city].filter(Boolean).join(", ")}
            </p>
          </div>
        </div>

        {/* Verifiable stats only */}
        <dl className="mt-4 grid grid-cols-3 gap-2">
          <Stat
            value={
              p.reraVerified ? (
                <span className="inline-flex items-center gap-1 text-good">
                  <ShieldCheck className="h-4 w-4" /> RERA
                </span>
              ) : (
                <span className="text-faint">Pending</span>
              )
            }
            label={p.reraVerified ? "Verified" : "Verification"}
          />
          <Stat value={p.activeListings} label="Listings" />
          <Stat value={p.operatingAreaCount} label="Areas" />
        </dl>
      </div>

      <div className="flex flex-1 flex-col px-4 pb-4 pt-4">
        <dl className="space-y-2">
          {p.reraNumber && <SpecRow label="RERA ID" value={p.reraNumber} />}
          {typeof p.yearsOfExperience === "number" && p.yearsOfExperience > 0 && (
            <SpecRow label="Experience" value={`${p.yearsOfExperience}+ years`} />
          )}
          <SpecRow
            label="Works in"
            value={p.operatingAreas.slice(0, 2).join(", ") || p.city || "Multiple areas"}
          />
          {p.languages.length > 0 && (
            <SpecRow label="Languages" value={p.languages.slice(0, 3).join(", ")} />
          )}
        </dl>

        {chips.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2">
            {chips.map((c) => (
              <li
                key={c}
                className="rounded-full border border-line px-3 py-1 text-xs text-dmuted"
              >
                {c}
              </li>
            ))}
          </ul>
        )}

        {/* Actions. "Contact" routes to the profile, where the enquiry form and
            its consent copy live - the contact detail is never on the card. */}
        <div className="mt-auto grid grid-cols-2 gap-2 pt-6">
          <Link
            href={`/directory/${p.slug}`}
            aria-label={`View profile of ${name}`}
            className="v2-btn v2-btn-light flex h-11 items-center justify-center text-sm font-medium"
          >
            View profile
          </Link>
          <Link
            href={`/directory/${p.slug}#enquire`}
            aria-label={`Contact ${name}`}
            className="v2-btn v2-btn-gold flex h-11 items-center justify-center text-sm font-medium"
          >
            Contact
          </Link>
        </div>
      </div>
    </article>
  );
}

function SpecRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex items-baseline justify-between gap-4 text-sm">
      <dt className="flex-none text-faint">{label}</dt>
      <dd className="truncate text-right text-ink">{value}</dd>
    </div>
  );
}

function Stat({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="v2-tile flex flex-col-reverse px-2 py-2 text-center">
      <dt className="text-xs text-faint">{label}</dt>
      <dd className="text-sm font-medium tabular-nums text-ink">{value}</dd>
    </div>
  );
}
