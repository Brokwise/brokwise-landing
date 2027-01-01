import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="landing-v2 bg-v2-navy font-sans">
      <main className="mx-auto flex min-h-[75vh] max-w-3xl flex-col items-center justify-center px-6 py-32 text-center text-white">
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-v2-gold">
          404 · Page not found
        </p>
        <h1 className="mt-4 font-display text-4xl font-normal tracking-tight text-white md:text-5xl">
          We couldn&apos;t find that page.
        </h1>
        <p className="mt-4 max-w-md text-base text-white/65">
          The link may have moved or expired. Head back to the homepage or reach out to our support team.
        </p>
        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/"
            className="v2-btn v2-btn-gold inline-flex items-center gap-2 px-6 py-3 text-sm font-medium"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Home
          </Link>
          <Link
            href="/support"
            className="v2-btn v2-btn-ghost inline-flex items-center px-6 py-3 text-sm font-medium text-white"
          >
            Contact Support
          </Link>
        </div>
      </main>
    </div>
  );
}
