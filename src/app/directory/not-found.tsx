import Link from "next/link";
import DirectoryHero from "@/components/directory/DirectoryHero";

export default function NotFound() {
  return (
    <div className="landing-v2">
      <main className="directory-scope min-h-screen bg-paper text-ink">
        <DirectoryHero
          eyebrow="404"
          title="We couldn't find that profile."
          subtitle="This directory profile may have been moved or is no longer listed. Search the directory or browse all verified brokers below."
          compact
        />
        <div className="mx-auto flex max-w-[1160px] flex-col items-center px-6 py-20 text-center">
          <p className="max-w-[46ch] text-base text-dmuted">
            Try a different name or area, or head back to the full directory of
            verified brokers, agencies and channel partners.
          </p>
          <Link
            href="/directory"
            className="v2-btn v2-btn-gold mt-8 inline-flex px-8 py-3.5 text-base font-medium"
          >
            Browse all brokers
          </Link>
        </div>
      </main>
    </div>
  );
}
