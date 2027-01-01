import Link from "next/link";
import Image from "next/image";
import { fetchDirectoryLaunch } from "@/lib/directory/launch";
import { APP_URL, FOOTER_CONTACT, REGISTER_URL } from "./content";

// The footer is on every route, so section links are absolute.
const EXPLORE = [
  { name: "How It Works", href: "/#how-it-works" },
  { name: "Why Brokwise", href: "/#features" },
  { name: "Pricing", href: "/#pricing" },
  { name: "FAQs", href: "/#faq" },
];

const PLATFORM = [
  { name: "For Brokers & Firms", href: APP_URL },
  { name: "Find a Broker", href: "/directory" },
  { name: "Support", href: "/support" },
];

const LEGAL = [
  { name: "Platform Terms", href: "/platform-terms" },
  { name: "Terms of Use for Brokers", href: "/terms-and-conditions" },
  { name: "Privacy Policy", href: "/privacy-policy" },
];

const heading = "mb-4 text-sm text-white";
const link = "transition-colors hover:text-v2-gold";

export default async function Footer() {
  const directory = await fetchDirectoryLaunch();
  const platform = PLATFORM.filter((l) => l.href !== "/directory" || directory.live);
  return (
    <footer className="relative overflow-hidden bg-v2-navy pt-16">
      {/* a hairline of gold where the footer begins, since the section above is the same navy */}
      <div aria-hidden className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-v2-gold/40 to-transparent" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid gap-12 md:grid-cols-12">
          {/* Brand */}
          <div className="md:col-span-5">
            <div className="flex items-center gap-2">
              <Image src="/brokwise-logo.webp" alt="" width={36} height={36} className="h-9 w-9 rounded-full" />
              <p className="font-display text-3xl font-normal text-v2-gold">Brokwise</p>
            </div>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-white/55">
              India&apos;s verified network for real estate brokers.
            </p>
            <Link href={REGISTER_URL} className="v2-btn v2-btn-gold mt-6 inline-flex px-6 py-3 text-sm font-medium">
              Join Now
            </Link>
          </div>

          <nav aria-label="Explore" className="md:col-span-2">
            <h3 className={heading}>Explore</h3>
            <ul className="space-y-3 text-sm text-white/55">
              {EXPLORE.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <nav aria-label="Platform" className="md:col-span-2">
            <h3 className={heading}>Platform</h3>
            <ul className="space-y-3 text-sm text-white/55">
              {platform.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className={link}>
                    {l.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-3">
            <h3 className={heading}>Contact</h3>
            <ul className="space-y-3 text-sm text-white/55">
              <li>
                <address className="not-italic">{FOOTER_CONTACT.address.join(", ")}</address>
              </li>
              <li>
                <a href={FOOTER_CONTACT.phoneHref} className={link}>
                  {FOOTER_CONTACT.phone}
                </a>
              </li>
              <li>
                <a href={`mailto:${FOOTER_CONTACT.email}`} className={link}>
                  {FOOTER_CONTACT.email}
                </a>
              </li>
              <li>
                <a href={FOOTER_CONTACT.instagram} target="_blank" rel="noopener noreferrer" className={link}>
                  Instagram
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-white/40 md:flex-row">
          <p>&copy; {new Date().getFullYear()} Brokwise. All rights reserved.</p>
          <div className="flex flex-wrap justify-center gap-x-6 gap-y-2">
            {LEGAL.map((l) => (
              <Link key={l.href} href={l.href} className={link}>
                {l.name}
              </Link>
            ))}
          </div>
        </div>
      </div>

      {/* The name, large and faint. The line box must cover the whole glyphs: the gradient is clipped to it */}
      <p
        aria-hidden
        className="pointer-events-none mt-8 select-none whitespace-nowrap bg-gradient-to-b from-v2-gold/20 to-v2-gold/5 bg-clip-text text-center font-display text-[clamp(5rem,19vw,17rem)] leading-[1.15] tracking-tight text-transparent"
      >
        Brokwise
      </p>
    </footer>
  );
}
