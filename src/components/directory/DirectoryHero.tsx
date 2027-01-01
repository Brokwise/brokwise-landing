import React from "react";
import Link from "next/link";
import { ArrowLeft, ShieldCheck, MapPin, Mail } from "lucide-react";
import Aurora from "@/components/v2/Aurora";

/**
 * Shared navy band for directory hero sections, on the landing page's aurora:
 * dark behind the headline, light rising from the floor.
 */
export function DirectoryHeroShell({
  children,
  compact = false,
}: {
  children: React.ReactNode;
  compact?: boolean;
}) {
  return (
    <section className="relative overflow-hidden bg-paper text-white">
      {/* Dimmer than on the landing hero: here the headline sits on the light itself */}
      <div aria-hidden className="absolute inset-0 opacity-60">
        <Aurora variant="curtain" />
      </div>
      <div
        className={`relative z-10 mx-auto max-w-[1160px] px-6 ${
          compact ? "pb-12 pt-28 md:pb-16 md:pt-32" : "pb-16 pt-28 md:pb-24 md:pt-36"
        }`}
      >
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-1.5 text-sm text-white/60 transition-colors hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" /> Back
        </Link>
        <div>{children}</div>
      </div>
    </section>
  );
}

/** The glass capsule above a hero headline, as on the landing page. */
export function HeroPill({ children }: { children: React.ReactNode }) {
  return (
    <span className="inline-flex items-center gap-2.5 rounded-full border border-white/15 bg-white/10 px-4 py-1.5 text-sm text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]">
      <span aria-hidden className="h-2 w-2 rounded-full bg-brand" />
      {children}
    </span>
  );
}

type Highlight = { icon: typeof ShieldCheck; label: string };

const DIRECTORY_HIGHLIGHTS: Highlight[] = [
  { icon: ShieldCheck, label: "RERA-verified agencies" },
  { icon: MapPin, label: "Service areas" },
  { icon: Mail, label: "Enquiries delivered" },
];

type Props = {
  title: React.ReactNode;
  subtitle?: string;
  eyebrow?: string;
  compact?: boolean;
  highlights?: Highlight[];
};

export default function DirectoryHero({
  title,
  subtitle,
  eyebrow = "Public broker directory",
  compact = false,
  highlights = DIRECTORY_HIGHLIGHTS,
}: Props) {
  return (
    <DirectoryHeroShell compact={compact}>
      <HeroPill>{eyebrow}</HeroPill>

      <h1 className="mt-6 max-w-[18ch] font-display text-[2.5rem] font-normal leading-[1.06] tracking-tight text-white md:text-6xl">
        {title}
      </h1>

      {subtitle && (
        <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-white/60 md:text-lg">
          {subtitle}
        </p>
      )}

      {!compact && (
        <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">
          {highlights.map(({ icon: Icon, label }) => (
            <li key={label} className="flex items-center gap-2">
              <Icon className="h-4 w-4 text-brand" />
              {label}
            </li>
          ))}
        </ul>
      )}
    </DirectoryHeroShell>
  );
}
