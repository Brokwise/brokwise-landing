"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { CalendarDays, UserPlus, ShieldCheck, Star, StarHalf } from "lucide-react";
import { getCalApi } from "@calcom/embed-react";
import { metaPixel } from "@/lib/fpixel";
import { CAL, HERO_BULLETS, REGISTER_URL, STATS } from "./content";
import {
  IPhoneFrame,
  RealCreationStartScreen,
  RealMarketplaceScreen,
  RealStartScreen,
} from "./MobileScreens";
import Aurora from "./Aurora";
import SplitText from "@/components/SplitText";
import ShinyText from "@/components/ShinyText";
import { cn } from "@/lib/utils";

const DEFAULT_PROMO = {
  enabled: true,
  label: "Free early bird offer is on",
};

// The entrance, in milliseconds after the fonts are ready. The first heading line starts at 0.
const ENTRANCE: [stage: number, at: number][] = [
  [1, 450], // second heading line
  [2, 1100], // bullets, buttons, rating
  [3, 1600], // phones rise in
];

export default function Hero() {
  const [promo, setPromo] = useState(DEFAULT_PROMO);
  // How far the entrance has got (see ENTRANCE). Everything after the heading waits for its stage.
  const [stage, setStage] = useState(0);

  useEffect(() => {
    let alive = true;
    const timers: number[] = [];
    (document.fonts?.ready ?? Promise.resolve()).then(() => {
      if (!alive) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return setStage(3);
      ENTRANCE.forEach(([next, at]) => timers.push(window.setTimeout(() => setStage(next), at)));
    });
    return () => {
      alive = false;
      timers.forEach(clearTimeout);
    };
  }, []);

  // Fades and lifts an element in once the entrance reaches `at`.
  const reveal = (at: number) =>
    cn(
      "transition-[opacity,transform] duration-700 ease-out motion-reduce:transition-none",
      stage >= at ? "translate-y-0 opacity-100" : "translate-y-3 opacity-0",
    );

  useEffect(() => {
    (async () => {
      const cal = await getCalApi({ namespace: CAL.namespace });
      cal("ui", { hideEventTypeDetails: false, layout: "month_view" });
    })();
  }, []);

  useEffect(() => {
    const base = process.env.NEXT_PUBLIC_API_BASE_URL;
    if (!base) return;
    const controller = new AbortController();
    fetch(`${base}/admin/tier-config`, { signal: controller.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((json) => {
        const b = json?.data?.publicPromoBanner;
        if (!b || typeof b.enabled !== "boolean") return;
        const label =
          typeof b.label === "string" && b.label.trim().length > 0
            ? b.label.trim()
            : DEFAULT_PROMO.label;
        setPromo({ enabled: b.enabled, label });
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  return (
    <section className="relative z-10 bg-gradient-to-b from-[#020408] via-[#04070D] to-v2-navy text-white">
      {/* Present from the first frame; it is not part of the entrance */}
      <Aurora variant="curtain" />

      <div className="relative z-10 mx-auto max-w-6xl px-6 pb-10 pt-28 md:px-8 md:pb-20 md:pt-36">
        {/* Centered vertical symmetry header stack */}
        <div className="mx-auto flex max-w-5xl flex-col items-center text-center">
          {promo.enabled && (
            <div className="mb-6 inline-flex items-center gap-3 rounded-full border border-white/15 bg-white/10 py-1 pl-1 pr-4 text-xs text-white/90 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] backdrop-blur-md sm:text-sm">
              <span className="rounded-full bg-v2-gold px-3 py-1 font-medium leading-tight text-v2-ink">
                New
              </span>
              <ShinyText text={promo.label} color="rgba(255,255,255,0.8)" shineColor="#F3CD86" speed={2.5} delay={1.5} />
            </div>
          )}

          <h1 className="font-display text-[2.5rem] font-normal leading-[1.04] tracking-tight sm:text-5xl md:text-6xl lg:text-[4.25rem]">
            {/* Letters rise in one after another; the second line follows the first.
                Until its turn the second line is an invisible copy, so nothing shifts. */}
            <SplitText
              tag="span"
              text="India's Verified Network for"
              className="text-v2-mist"
              trigger="load"
              delay={22}
              duration={0.7}
            />
            <br />
            {stage >= 1 ? (
              <SplitText
                tag="span"
                text="Real Estate Brokers."
                className="text-v2-gold"
                trigger="load"
                delay={22}
                duration={0.7}
              />
            ) : (
              <span className="invisible inline-block">Real Estate Brokers.</span>
            )}
          </h1>

          {/* Compact horizontal trust bullets */}
          <ul className={cn("mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-sm text-white/85", reveal(2))}>
            {HERO_BULLETS.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-v2-gold" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {/* Dual CTAs */}
          <div className={cn("mt-8 flex flex-col gap-4 delay-100 sm:flex-row", reveal(2))}>
            <button
              type="button"
              data-cal-namespace={CAL.namespace}
              data-cal-link={CAL.link}
              data-cal-config={CAL.config}
              onClick={() =>
                metaPixel.trackWithBrokwiseCustom(
                  "Schedule",
                  { content_name: "V2 Hero Book a Demo" },
                  "BW_Hero_BookDemo_Click",
                  { placement: "v2_hero" },
                )
              }
              className="v2-btn v2-btn-gold group inline-flex items-center justify-center gap-2 px-8 py-3 text-base font-medium"
            >
              <CalendarDays className="h-5 w-5" />
              Request a Live Demo
            </button>
            <Link
              href={REGISTER_URL}
              onClick={() =>
                metaPixel.trackWithBrokwiseCustom(
                  "Lead",
                  { content_name: "V2 Hero Register" },
                  "BW_Hero_AppSignup_Click",
                  { placement: "v2_hero" },
                )
              }
              className="v2-btn v2-btn-ghost group inline-flex items-center justify-center gap-2 px-8 py-3 text-base font-medium text-v2-gold"
            >
              <UserPlus className="h-5 w-5" />
              Join Now
            </Link>
          </div>

          {/* Social proof */}
          <div className={cn("mt-6 flex items-center justify-center gap-2 delay-200", reveal(2))}>
            <div className="flex gap-1">
              {Array.from({ length: 4 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-v2-gold text-v2-gold" />
              ))}
              <StarHalf className="h-4 w-4 fill-v2-gold text-v2-gold" />
            </div>
            <span className="text-xs font-medium text-white/75 sm:text-sm">
              Trusted by top brokers across India
            </span>
          </div>
        </div>

        {/* Non-overlapping 3-Phone Centered Podium (Thrive App-inspired symmetry) */}
        {/* Phones are solid and sit above the aurora (no fade or clip, so the light never shows through them) */}
        {/* The top padding leaves room for the phones to grow and lift towards the rating on scroll */}
        <div className="relative z-10 mx-auto max-w-5xl pb-4 pt-20">
          <div className="flex items-end justify-center gap-6 lg:gap-10">
            {/* Left Recessed Phone — Real Marketplace Feed */}
            <div
              className={cn("hidden w-[268px] shrink-0 translate-y-10 lg:block", stage >= 3 ? "v2-phone-rise" : "opacity-0")}
              style={{ "--d": "0.25s" } as React.CSSProperties}
            >
              {/* Starts tucked behind the centre phone, then fans out and rises on scroll */}
              <IPhoneFrame
                tilt={{ x: 8, y: 40, z: -7, tx: 24, ty: 12, tz: -45, s: 0.9 }}
                tiltTo={{ x: 0, y: 6, z: 0, tx: -6, ty: -12, tz: 0, s: 1 }}
                scrollEnd="bottom bottom"
              >
                <RealMarketplaceScreen />
              </IPhoneFrame>
            </div>

            {/* Center Elevated Pedestal Phone — Real StartScreenView */}
            <div className={cn("relative z-10 w-[290px] shrink-0 sm:w-[318px]", stage >= 3 ? "v2-phone-rise" : "opacity-0")}>
              <IPhoneFrame
                tilt={{ x: 16, s: 0.96 }}
                tiltTo={{ x: -6, ty: -8, s: 1.06 }}
                scrollEnd="bottom bottom"
              >
                <RealStartScreen />
              </IPhoneFrame>
            </div>

            {/* Right Recessed Phone — Real CreationStart (Post a Requirement) */}
            <div
              className={cn("hidden w-[268px] shrink-0 translate-y-10 lg:block", stage >= 3 ? "v2-phone-rise" : "opacity-0")}
              style={{ "--d": "0.25s" } as React.CSSProperties}
            >
              <IPhoneFrame
                tilt={{ x: 8, y: -40, z: 7, tx: -24, ty: 12, tz: -45, s: 0.9 }}
                tiltTo={{ x: 0, y: -6, z: 0, tx: 6, ty: -12, tz: 0, s: 1 }}
                scrollEnd="bottom bottom"
              >
                <RealCreationStartScreen />
              </IPhoneFrame>
            </div>
          </div>
        </div>

        {/*
          Marker at the end of the hero copy. The scroll-triggered Early Bird
          popup (EarlyBirdPopup) watches this element and opens once it scrolls
          above the top of the viewport, i.e. the visitor has read past the hero.
        */}
        <div id="hero-copy-end" aria-hidden className="h-px w-full" />
      </div>

      {/* Stats bar */}
      <div className="relative z-20 px-6 pb-6 md:absolute md:inset-x-0 md:bottom-0 md:translate-y-1/2 md:px-0 md:pb-0">
        <div className="mx-auto max-w-6xl md:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md md:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center gap-2 bg-v2-navy-2/85 px-4 py-6 text-center lg:flex-row lg:gap-4 lg:px-6 lg:py-6 lg:text-left"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/[0.06] lg:h-12 lg:w-12">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.icon} alt="" className="h-5 w-5 lg:h-6 lg:w-6" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-display text-xl font-normal leading-tight text-v2-gold sm:text-2xl lg:text-3xl">
                    {s.value}
                  </span>
                  <span className="text-xs leading-snug text-white/60 sm:text-sm">
                    {s.label}
                  </span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
