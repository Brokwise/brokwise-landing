"use client";

import Image from "next/image";
import Link from "next/link";
import { Bell, Check } from "lucide-react";
import { metaPixel } from "@/lib/fpixel";
import { openCalOnEarlyClick, preloadCal } from "@/lib/cal";
import { CAL, CTA_CHECKLIST, REGISTER_URL } from "./content";
import gsap from "gsap";
import { useScene, type Parts } from "./useScene";
import { HandPhone, RealMarketplaceScreen } from "./MobileScreens";

// The alert slides in once and its bell rings.
function alertArrives(q: Parts) {
  return gsap
    .timeline()
    .fromTo(q("alert"), { opacity: 0, y: 48, scale: 0.92 }, { opacity: 1, y: 0, scale: 1, duration: 0.8, ease: "back.out(1.4)" }, 0.3)
    .to(q("bell"), { keyframes: { rotation: [0, 18, -16, 12, -8, 0] }, duration: 0.7, repeat: 1, ease: "none" }, 1);
}

export default function CtaBand() {
  const scene = useScene<HTMLDivElement>(alertArrives);
  return (
    <section className="bg-v2-paper px-6 py-6 md:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-v2-gold/20 bg-v2-navy">
        {/* City backdrop, right side */}
        <div className="absolute inset-0">
          <Image
            src="/hero.webp"
            alt=""
            fill
            sizes="(max-width: 768px) 100vw, 1152px"
            quality={65}
            className="object-cover object-right opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-v2-navy via-v2-navy/92 to-v2-navy/50" />
          {/* Gold glow behind the hand */}
          <div className="absolute inset-y-0 right-0 w-[62%] bg-[radial-gradient(ellipse_at_68%_30%,rgba(232,182,98,0.3),rgba(232,182,98,0)_62%)]" />
        </div>

        <div className="relative grid gap-8 px-8 pt-10 pb-10 md:grid-cols-[1.25fr_0.75fr] md:items-center md:px-12 md:pt-12 md:pb-0">
          <div className="md:pb-12">
            <h2 className="max-w-lg font-display text-3xl font-normal leading-tight tracking-tight text-white md:text-[2.4rem]">
              Ready to receive your first high-intent requirement?
            </h2>
            <p className="mt-4 max-w-md text-base text-white/65">
              Join 5,000+ verified brokers already closing more deals on Brokwise.
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2">
              {CTA_CHECKLIST.map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2 text-sm text-white/85"
                >
                  <span className="flex h-5 w-5 items-center justify-center rounded-full border border-v2-gold/50 text-v2-gold">
                    <Check className="h-3 w-3" />
                  </span>
                  {item}
                </li>
              ))}
            </ul>

            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                data-cal-namespace={CAL.namespace}
                data-cal-link={CAL.link}
                data-cal-config={CAL.config}
                onMouseEnter={() => {
                  preloadCal().catch(() => {});
                }}
                onFocus={() => {
                  preloadCal().catch(() => {});
                }}
                onClick={() => {
                  openCalOnEarlyClick();
                  metaPixel.trackWithBrokwiseCustom(
                    "Schedule",
                    { content_name: "V2 CTA Band Book a Demo" },
                    "BW_CTA_BookDemo_Click",
                    { placement: "v2_cta_band" },
                  );
                }}
                className="v2-btn v2-btn-gold inline-flex items-center justify-center px-6 py-3 text-sm font-medium"
              >
                Request a Live Demo
              </button>
              <Link
                href={REGISTER_URL}
                onClick={() =>
                  metaPixel.trackWithBrokwiseCustom(
                    "Lead",
                    { content_name: "V2 CTA Band Join Now" },
                    "BW_CTA_AppSignup_Click",
                    { placement: "v2_cta_band" },
                  )
                }
                className="v2-btn v2-btn-ghost inline-flex items-center justify-center px-6 py-3 text-sm font-medium text-white"
              >
                Join Now
              </Link>
            </div>
          </div>

          {/* A hand holding the phone, rising from the bottom of the card, showing a live requirement alert */}
          <div className="hidden justify-end self-end md:flex">
            {/* Window onto a fixed-size stage: the hand runs off the bottom and left, and the stage scales as one piece */}
            <div ref={scene} className="relative h-[350px] w-[300px] lg:h-[560px] lg:w-[440px]">
              <div className="absolute right-0 top-0 origin-top-right scale-[0.62] lg:scale-100">
                <HandPhone>
                  <RealMarketplaceScreen />
                </HandPhone>

                {/* The requirement arriving: a notification floating off the phone's lower right */}
                <div data-a="alert" className="absolute left-[344px] top-[396px] flex w-[304px] items-center gap-3 whitespace-nowrap rounded-2xl bg-white p-4 text-v2-ink shadow-[0_24px_48px_-12px_rgba(0,0,0,0.55)]">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-v2-gold/20 text-v2-gold-2">
                    <Bell data-a="bell" className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="font-display text-sm leading-tight">New requirement</p>
                    <p className="mt-1 text-xs text-v2-ink/55">4 BHK · Vaishali Nagar</p>
                  </div>
                  <div className="ml-auto text-right">
                    <p className="text-sm font-medium leading-tight text-emerald-600">₹ 2.1 Cr</p>
                    <p className="mt-1 text-[11px] text-v2-ink/45">Just now</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
