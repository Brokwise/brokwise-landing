"use client";

import Image from "next/image";
import Link from "next/link";
import { Check } from "lucide-react";
import { metaPixel } from "@/lib/fpixel";
import { CAL, CTA_CHECKLIST, REGISTER_URL } from "./content";
import { IPhoneFrame, RealMatchAlertScreen } from "./MobileScreens";

export default function CtaBand() {
  return (
    <section className="bg-v2-paper px-5 py-6 md:px-8">
      <div className="relative mx-auto max-w-6xl overflow-hidden rounded-3xl border border-v2-gold/20 bg-v2-navy">
        {/* City backdrop, right side */}
        <div className="absolute inset-0">
          <Image
            src="/hero.webp"
            alt=""
            fill
            className="object-cover object-right opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-v2-navy via-v2-navy/92 to-v2-navy/50" />
        </div>

        <div className="relative grid gap-8 px-8 pt-10 pb-10 md:grid-cols-[1.25fr_0.75fr] md:items-center md:px-12 md:pt-12 md:pb-0">
          <div className="md:pb-12">
            <h2 className="max-w-lg font-display text-3xl font-bold leading-tight tracking-tight text-white md:text-[2.4rem]">
              Ready to receive your first high-intent requirement?
            </h2>
            <p className="mt-3.5 max-w-md text-base text-white/65">
              Join 5,000+ verified brokers already closing more deals on Brokwise.
            </p>

            <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2.5">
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

            <div className="mt-7 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                data-cal-namespace={CAL.namespace}
                data-cal-link={CAL.link}
                data-cal-config={CAL.config}
                onClick={() =>
                  metaPixel.trackWithBrokwiseCustom(
                    "Schedule",
                    { content_name: "V2 CTA Band Book a Demo" },
                    "BW_CTA_BookDemo_Click",
                    { placement: "v2_cta_band" },
                  )
                }
                className="inline-flex items-center justify-center rounded-full bg-v2-gold px-6 py-3 text-sm font-semibold text-v2-ink transition-all hover:scale-[1.02] hover:bg-v2-gold-2 active:scale-95"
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
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-6 py-3 text-sm font-semibold text-white transition-all hover:border-white/50 hover:bg-white/5 active:scale-95"
              >
                Join Now
              </Link>
            </div>
          </div>

          {/* Bottom-peeking iPhone showing live incoming requirement alert */}
          <div className="hidden justify-end self-end md:flex">
            <div className="w-[272px] translate-y-28">
              <IPhoneFrame featured aspectClassName="aspect-[9/16]">
                <RealMatchAlertScreen />
              </IPhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
