import { CalendarClock, EyeOff, ShieldCheck } from "lucide-react";
import { DirectoryHeroShell, HeroPill } from "@/components/directory/DirectoryHero";
import BrokerSignupCta from "@/components/directory/BrokerSignupCta";

function formatLaunchDate(iso: string): string {
  return new Intl.DateTimeFormat("en-IN", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "Asia/Kolkata",
  }).format(new Date(iso));
}

/**
 * Shown at /properties until an admin opens the customer marketplace (admin
 * Settings > Feature launches). Brokers can already choose listings to make
 * public behind it.
 */
export default function MarketplaceComingSoon({ liveAt }: { liveAt: string | null }) {
  const launchDate = liveAt ? formatLaunchDate(liveAt) : null;
  return (
    <div className="landing-v2">
      <main className="directory-scope min-h-screen bg-paper text-ink">
        <DirectoryHeroShell>
          <HeroPill>{launchDate ? `Launching ${launchDate}` : "Launching soon"}</HeroPill>
          <h1 className="mt-6 max-w-[18ch] font-display text-[2.5rem] font-normal leading-[1.06] tracking-tight text-white md:text-6xl">
            Properties from verified brokers, almost here.
          </h1>
          <p className="mt-6 max-w-[56ch] text-base leading-relaxed text-white/60 md:text-lg">
            Soon you can browse homes, offices and land listed by verified brokers, and
            reach them without your number being passed around.{" "}
            {launchDate ? `We open on ${launchDate}.` : "Check back shortly."}
          </p>
        </DirectoryHeroShell>

        <div className="px-6 py-20">
          <div className="mx-auto max-w-[720px] rounded-2xl border border-line bg-surface px-8 py-14 text-center">
            <CalendarClock className="mx-auto h-9 w-9 text-brand-ink" aria-hidden />
            <h2 className="mt-5 font-display text-[24px] font-bold leading-tight tracking-tight text-ink">
              Coming soon
            </h2>
            <p className="mx-auto mt-2 max-w-[46ch] text-[14.5px] text-dmuted">
              Brokers are choosing which of their listings to show you right now.
            </p>
            <div className="mt-7 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[14px] font-medium text-brand-ink">
              <span className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4" /> Verified brokers only
              </span>
              <span className="flex items-center gap-2">
                <EyeOff className="h-4 w-4" /> Your number stays private
              </span>
            </div>
          </div>
        </div>

        <BrokerSignupCta />
      </main>
    </div>
  );
}
