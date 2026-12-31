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

const DEFAULT_PROMO = {
  enabled: true,
  label: "Free early bird offer is on",
};

export default function Hero() {
  const [promo, setPromo] = useState(DEFAULT_PROMO);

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
    <section className="relative z-10 bg-gradient-to-b from-[#040B14] via-[#081220] to-v2-navy text-white">
      {/* Subtle architectural sweeping dashed Bezier arc (Thrive-inspired restraint) */}
      <div className="pointer-events-none absolute inset-0 z-0 overflow-hidden">
        <svg
          className="absolute left-1/2 top-10 w-[1440px] max-w-none -translate-x-1/2 opacity-90"
          viewBox="0 0 1440 720"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M -60 440 C 180 410, 260 120, 520 150 C 710 172, 690 360, 860 320 C 1060 272, 1180 110, 1500 180"
            stroke="#E8B662"
            strokeOpacity="0.22"
            strokeWidth="1.5"
            strokeDasharray="6 8"
            strokeLinecap="round"
          />
          <path
            d="M -40 580 C 260 520, 460 660, 720 620 C 980 580, 1180 480, 1500 540"
            stroke="#D7E3F4"
            strokeOpacity="0.09"
            strokeWidth="1"
            strokeDasharray="4 7"
          />
        </svg>

        {/* Soft radial spotlight behind the center pedestal phone */}
        <div className="absolute left-1/2 top-[440px] h-[520px] w-[520px] -translate-x-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,182,98,0.18)_0%,rgba(232,182,98,0)_70%)]" />
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-5 pb-10 pt-28 md:px-8 md:pb-20 md:pt-36">
        {/* Centered vertical symmetry header stack */}
        <div className="mx-auto flex max-w-4xl flex-col items-center text-center">
          {promo.enabled && (
            <div className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-v2-gold/40 bg-v2-gold/10 px-4 py-1.5 text-xs font-semibold text-v2-gold sm:text-sm">
              <span className="relative flex h-2 w-2">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-v2-gold opacity-60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-v2-gold" />
              </span>
              {promo.label}
            </div>
          )}

          <h1 className="font-display text-[2.4rem] font-bold leading-[1.06] tracking-tight sm:text-5xl md:text-[3.75rem]">
            <span className="text-v2-mist">India&apos;s Verified Network for</span>
            <br />
            <span className="text-v2-gold">Real Estate Brokers.</span>
          </h1>

          {/* Compact horizontal trust bullets */}
          <ul className="mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5 text-sm text-white/85">
            {HERO_BULLETS.map((b) => (
              <li key={b} className="flex items-center gap-2">
                <ShieldCheck className="h-4 w-4 shrink-0 text-v2-gold" />
                <span>{b}</span>
              </li>
            ))}
          </ul>

          {/* Dual CTAs */}
          <div className="mt-8 flex flex-col gap-3.5 sm:flex-row">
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
              className="group inline-flex items-center justify-center gap-2 rounded-full bg-v2-gold px-7 py-3.5 text-base font-semibold text-v2-ink transition-all hover:scale-[1.02] hover:bg-v2-gold-2 active:scale-95"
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
              className="group inline-flex items-center justify-center gap-2 rounded-full border border-v2-gold/40 bg-white/5 px-7 py-3.5 text-base font-semibold text-v2-gold transition-all hover:border-v2-gold/70 hover:bg-v2-gold/10 active:scale-95"
            >
              <UserPlus className="h-5 w-5" />
              Join Now
            </Link>
          </div>

          {/* Social proof */}
          <div className="mt-6 flex items-center justify-center gap-2.5">
            <div className="flex gap-0.5">
              {Array.from({ length: 4 }).map((_, i) => (
                <Star key={i} className="h-4 w-4 fill-v2-gold text-v2-gold" />
              ))}
              <StarHalf className="h-4 w-4 fill-v2-gold text-v2-gold" />
            </div>
            <span className="text-xs font-semibold text-white/75 sm:text-sm">
              Trusted by top brokers across India
            </span>
          </div>
        </div>

        {/* Non-overlapping 3-Phone Centered Podium (Thrive App-inspired symmetry) */}
        <div className="relative mx-auto mt-12 max-w-5xl overflow-hidden pb-4">
          <div className="flex items-end justify-center gap-6 lg:gap-9">
            {/* Left Recessed Phone — Real Marketplace Feed */}
            <div className="hidden w-[268px] shrink-0 translate-y-10 lg:block">
              <IPhoneFrame>
                <RealMarketplaceScreen />
              </IPhoneFrame>
            </div>

            {/* Center Elevated Pedestal Phone — Real StartScreenView */}
            <div className="w-[290px] shrink-0 sm:w-[318px]">
              <IPhoneFrame featured>
                <RealStartScreen />
              </IPhoneFrame>
            </div>

            {/* Right Recessed Phone — Real CreationStart (Post a Requirement) */}
            <div className="hidden w-[268px] shrink-0 translate-y-10 lg:block">
              <IPhoneFrame>
                <RealCreationStartScreen />
              </IPhoneFrame>
            </div>
          </div>

          {/* Subtle bottom fade into navy so the podium blends cleanly above the Stats Bar */}
          <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-v2-navy via-v2-navy/70 to-transparent" />
        </div>

        {/*
          Marker at the end of the hero copy. The scroll-triggered Early Bird
          popup (EarlyBirdPopup) watches this element and opens once it scrolls
          above the top of the viewport, i.e. the visitor has read past the hero.
        */}
        <div id="hero-copy-end" aria-hidden className="h-px w-full" />
      </div>

      {/* Stats bar */}
      <div className="relative z-20 px-5 pb-6 md:absolute md:inset-x-0 md:bottom-0 md:translate-y-1/2 md:px-0 md:pb-0">
        <div className="mx-auto max-w-6xl md:px-8">
          <div className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/[0.04] shadow-[0_30px_80px_-30px_rgba(0,0,0,0.9)] backdrop-blur-md md:grid-cols-4">
            {STATS.map((s) => (
              <div
                key={s.label}
                className="flex flex-col items-center gap-2.5 bg-v2-navy-2/85 px-4 py-5 text-center lg:flex-row lg:gap-3.5 lg:px-6 lg:py-6 lg:text-left"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/[0.06] lg:h-12 lg:w-12">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={s.icon} alt="" className="h-5 w-5 lg:h-6 lg:w-6" />
                </span>
                <span className="flex min-w-0 flex-col">
                  <span className="font-display text-xl font-bold leading-tight text-v2-gold sm:text-2xl lg:text-3xl">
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
