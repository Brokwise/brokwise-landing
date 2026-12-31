"use client";

import Link from "next/link";
import { Zap } from "lucide-react";
import { metaPixel } from "@/lib/fpixel";
import { CAL, REGISTER_URL } from "./content";
import { IPhoneFrame, RealProposalShieldScreen } from "./MobileScreens";

export default function Network() {
  return (
    <section className="relative overflow-hidden bg-v2-navy py-20 md:py-28">
      <div className="v2-dotgrid absolute inset-0 opacity-30" />

      {/* Subtle ambient glow behind the mobile showcase */}
      <div className="pointer-events-none absolute right-[10%] top-1/2 hidden h-[500px] w-[500px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,182,98,0.2)_0%,rgba(232,182,98,0)_70%)] md:block" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <div className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
          {/* Existing v2 Network Copy */}
          <div className="max-w-xl">
            <p className="mb-3.5 text-xs font-semibold uppercase tracking-[0.2em] text-v2-gold">
              Preview
            </p>
            <h2 className="font-display text-4xl font-bold leading-[1.1] tracking-tight text-white md:text-[3.5rem]">
              Take a look inside the{" "}
              <span className="text-v2-gold">Network.</span>
            </h2>
            <p className="mt-5 max-w-md text-base leading-relaxed text-white/65">
              A live feed of verified requirements, validated inventory, and
              AI-matched opportunities - updated in real time. Full details unlock
              the moment you join.
            </p>
            <div className="mt-8 flex gap-3.5">
              <Link
                href={REGISTER_URL}
                onClick={() =>
                  metaPixel.trackWithBrokwiseCustom(
                    "Lead",
                    { content_name: "V2 Network Register" },
                    "BW_Network_AppSignup_Click",
                    { placement: "v2_network" },
                  )
                }
                className="inline-flex items-center justify-center rounded-full bg-v2-gold px-8 py-3 text-sm font-semibold text-v2-ink transition-all hover:scale-[1.02] hover:bg-v2-gold-2 active:scale-95"
              >
                Register
              </Link>
              <button
                type="button"
                data-cal-namespace={CAL.namespace}
                data-cal-link={CAL.link}
                data-cal-config={CAL.config}
                onClick={() =>
                  metaPixel.trackWithBrokwiseCustom(
                    "Schedule",
                    { content_name: "V2 Network Demo" },
                    "BW_Network_BookDemo_Click",
                    { placement: "v2_network" },
                  )
                }
                className="inline-flex items-center justify-center rounded-full border border-white/25 px-8 py-3 text-sm font-semibold text-white transition-all hover:border-white/50 hover:bg-white/5 active:scale-95"
              >
                Demo
              </button>
            </div>
          </div>

          {/* Mobile App Showcase replacing the old desktop screenshot */}
          <div className="relative flex justify-center md:justify-end">
            <div className="relative w-[292px] sm:w-[308px]">
              <IPhoneFrame
                featured
                darkStatus
                screenClassName="bg-[#0E1B2C] text-white"
              >
                <RealProposalShieldScreen />
              </IPhoneFrame>

              {/* Copilot-style Breakout Live Match Card */}
              <div className="mt-4 flex items-center gap-3 rounded-2xl bg-white px-4 py-3 text-[#0B1420] shadow-[0_20px_45px_-12px_rgba(0,0,0,0.55)] sm:absolute sm:-left-14 sm:bottom-16 sm:mt-0 sm:w-[250px]">
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-emerald-700">
                  <Zap className="h-4 w-4" />
                </span>
                <div>
                  <p className="font-display text-xs font-bold text-[#0B1420]">
                    96% Match · Just now
                  </p>
                  <p className="text-[11px] text-slate-600">
                    12 proposals on your Jaipur brief
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
