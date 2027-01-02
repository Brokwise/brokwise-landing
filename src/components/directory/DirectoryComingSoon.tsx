import { ShieldCheck, Users } from "lucide-react";
import { DirectoryHeroShell, HeroPill } from "@/components/directory/DirectoryHero";
import BrokerSignupCta from "@/components/directory/BrokerSignupCta";

/**
 * The launch date as a visitor reads it. Rendered on the server, whose clock is
 * UTC, so the zone is pinned to the home market's rather than left implicit.
 */
function formatLaunchDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
}

/**
 * Full-page placeholder shown while the public directory is not yet open,
 * even though profiles already exist behind the scenes. An admin opens it, now
 * or on a schedule, from admin Settings > Feature launches.
 */
export default function DirectoryComingSoon({ liveAt }: { liveAt: string | null }) {
  const launchDate = liveAt ? formatLaunchDate(liveAt) : null;
  return (
    <div className="landing-v2">
      <main className="directory-scope min-h-screen bg-paper text-ink">
        <DirectoryHeroShell>
          <HeroPill>{launchDate ? `Launching ${launchDate}` : "Launching soon"}</HeroPill>

          <h1 className="mt-6 max-w-[18ch] font-display text-[2.5rem] font-normal leading-[1.06] tracking-tight text-white md:text-6xl">
            The broker directory is almost ready.
          </h1>

          <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-white/60 md:text-lg">
            A public directory of verified property brokers, agencies and
            channel partners. Profiles, service areas and enquiry delivery are
            ready behind the scenes.{" "}
            {launchDate
              ? `It opens on ${launchDate}.`
              : "It opens soon, so check back shortly."}
          </p>

          <ul className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-sm text-white/80">
            <li className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-brand" />
              RERA-verified agencies
            </li>
            <li className="flex items-center gap-2">
              <Users className="h-4 w-4 text-brand" />
              Brokers already onboarding
            </li>
          </ul>
        </DirectoryHeroShell>

        <BrokerSignupCta />
      </main>
    </div>
  );
}
