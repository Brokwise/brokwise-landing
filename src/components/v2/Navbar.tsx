"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { Menu, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { metaPixel } from "@/lib/fpixel";
import { LOGIN_URL, REGISTER_URL } from "./content";

// `wide`: shown in the desktop bar only from xl. Eight links do not fit on
// one line at lg beside Log in and Join Now, and these two are the least needed to get around.
const LINKS: { name: string; href: string; wide?: boolean }[] = [
  { name: "Testimonials", href: "/#testimonials", wide: true },
  { name: "How It Works", href: "/#how-it-works" },
  { name: "Why Brokwise", href: "/#features", wide: true },
  { name: "Pricing", href: "/#pricing" },
  { name: "FAQs", href: "/#faq" },
  { name: "Properties", href: "/properties" },
  { name: "Find a Broker", href: "/directory" },
  { name: "Support", href: "/support" },
];

const Navbar = ({ showProperties, showDirectory }: { showProperties: boolean; showDirectory: boolean }) => {
  const links = LINKS.filter(
    (l) => (l.href !== "/properties" || showProperties) && (l.href !== "/directory" || showDirectory)
  );
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const trackSignup = (placement: string) =>
    metaPixel.trackWithBrokwiseCustom(
      "Lead",
      { content_name: "V2 Nav Sign Up" },
      "BW_Nav_AppSignup_Click",
      { placement },
    );

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-50 flex justify-center px-4">
      <nav
        className={cn(
          "pointer-events-auto relative z-50 mt-3 flex w-full max-w-6xl items-center justify-between rounded-full border px-4 py-2.5 transition-all duration-300 md:mt-6 md:px-6",
          scrolled
            ? // no backdrop blur once the page is moving under the bar: a blur behind a fixed element
              // is recomputed on every scroll frame, and at this opacity it would barely show
              "border-white/10 bg-v2-navy/95 shadow-[0_10px_40px_-12px_rgba(0,0,0,0.6)]"
            : "border-white/10 bg-v2-navy/50 backdrop-blur-md",
        )}
      >
        <Link href="/" className="flex items-center gap-2">
          <Image
            src="/brokwise-logo.webp"
            alt="Brokwise Logo"
            width={32}
            height={32}
            className="h-8 w-8 rounded-full"
          />
          <span className="font-display text-xl font-normal tracking-tight text-v2-gold md:text-2xl">
            Brokwise
          </span>
        </Link>

        <div className="hidden items-center gap-6 lg:flex xl:gap-8">
          {links.map((l) => (
            <Link
              key={l.name}
              href={l.href}
              className={cn(
                "whitespace-nowrap text-sm font-medium text-white/70 transition-colors hover:text-v2-gold",
                l.wide && "hidden xl:inline",
              )}
            >
              {l.name}
            </Link>
          ))}
        </div>

        <div className="flex items-center gap-3">
          <Link
            href={LOGIN_URL}
            className="v2-btn v2-btn-ghost v2-btn-sm hidden whitespace-nowrap px-5 py-2 text-sm font-medium text-white lg:inline-flex"
          >
            Log in
          </Link>
          <Link
            href={REGISTER_URL}
            onClick={() => trackSignup("v2_nav_desktop")}
            className="v2-btn v2-btn-gold v2-btn-sm hidden whitespace-nowrap px-6 py-2 text-sm font-medium lg:inline-flex"
          >
            Join Now
          </Link>
          <button
            onClick={() => setOpen((v) => !v)}
            aria-label="Toggle menu"
            className="rounded-full p-2 text-v2-gold transition-colors hover:bg-white/5 lg:hidden"
          >
            {open ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </nav>

      {/* Mobile overlay */}
      <div
        className={cn(
          "pointer-events-auto fixed inset-0 z-40 flex flex-col items-center gap-5 overflow-y-auto bg-v2-navy/95 pb-6 pt-24 [justify-content:safe_center] transition-opacity duration-300 lg:hidden",
          open ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        {links.map((l) => (
          <Link
            key={l.name}
            href={l.href}
            onClick={() => setOpen(false)}
            className="font-display text-2xl font-medium text-white/80 transition-colors hover:text-v2-gold"
          >
            {l.name}
          </Link>
        ))}
        <Link
          href={REGISTER_URL}
          onClick={() => {
            trackSignup("v2_nav_mobile");
            setOpen(false);
          }}
          className="v2-btn v2-btn-gold mt-2 px-8 py-3 text-lg font-medium"
        >
          Join Now
        </Link>
        <Link
          href={LOGIN_URL}
          onClick={() => setOpen(false)}
          className="v2-btn v2-btn-ghost px-8 py-3 text-lg font-medium text-white"
        >
          Log in
        </Link>
      </div>
    </header>
  );
};

export default Navbar;
