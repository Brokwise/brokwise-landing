import Link from "next/link";
import { ShieldCheck, MapPin } from "lucide-react";

export interface RailItem {
  name: string;
  /** Deep link to a profile, or undefined for a non-navigable broker entry. */
  href?: string;
  avatar?: string;
  initials: string;
  reraNumber?: string;
  typeLabel: string;
  experience?: number;
  location?: string;
  listings?: number;
  areas?: number;
}

/**
 * Card used in the "recommended / our brokers" rail at the foot of a profile.
 *
 * Mirrors the marketing mock's layout but carries only verifiable facts (RERA,
 * experience, live listing count, area count) - no ratings, review counts or
 * online-status, which the platform does not track.
 */
export default function BrokerRailCard({ item }: { item: RailItem }) {
  return (
    <div className="v2-bento flex h-full w-[300px] flex-none flex-col p-6">
      <div className="flex items-start gap-3.5">
        {item.avatar ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={item.avatar}
            alt={item.name}
            className="v2-tile h-14 w-14 flex-none object-cover"
          />
        ) : (
          <div className="v2-tile grid h-14 w-14 flex-none place-items-center font-display text-lg text-v2-ink">
            {item.initials}
          </div>
        )}
        <div className="min-w-0 flex-1 pt-0.5">
          <h4 className="flex items-center gap-1.5 truncate font-display text-base font-normal tracking-tight text-v2-ink">
            <span className="truncate">{item.name}</span>
            {item.reraNumber && (
              <ShieldCheck className="h-4 w-4 flex-none text-emerald-600" aria-label="RERA verified" />
            )}
          </h4>
          <p className="mt-1 truncate text-xs text-v2-ink/55">
            {item.reraNumber ? `RERA ${item.reraNumber}` : item.typeLabel}
          </p>
        </div>
      </div>

      <dl className="mb-6 mt-4 space-y-2 text-sm">
        {typeof item.experience === "number" && item.experience > 0 && (
          <Row label="Experience" value={`${item.experience}+ years`} />
        )}
        {item.location && (
          <Row
            label="Location"
            value={
              <span className="inline-flex items-center gap-1">
                <MapPin className="h-3 w-3 text-v2-ink/40" /> {item.location}
              </span>
            }
          />
        )}
      </dl>

      {(item.listings != null || item.areas != null) && (
        <div className="v2-stage -mt-2 mb-6 grid grid-cols-2 divide-x divide-black/[0.06] py-3">
          <Mini value={item.listings ?? 0} label="Listings" />
          <Mini value={item.areas ?? 0} label="Areas" />
        </div>
      )}

      {item.href ? (
        <Link
          href={item.href}
          className="v2-btn v2-btn-light mt-auto flex h-11 items-center justify-center text-sm font-medium"
        >
          View profile
        </Link>
      ) : (
        <span className="mt-auto flex h-11 items-center justify-center rounded-[14px] border border-black/10 text-sm text-v2-ink/55">
          {item.typeLabel}
        </span>
      )}
    </div>
  );
}

function Row({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-baseline justify-between gap-3">
      <dt className="flex-none text-v2-ink/55">{label}</dt>
      <dd className="truncate text-right text-v2-ink">{value}</dd>
    </div>
  );
}

function Mini({ value, label }: { value: React.ReactNode; label: string }) {
  return (
    <div className="px-2 text-center">
      <div className="text-base font-medium tabular-nums text-v2-ink">{value}</div>
      <div className="text-xs text-v2-ink/55">{label}</div>
    </div>
  );
}
