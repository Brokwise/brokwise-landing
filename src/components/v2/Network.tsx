"use client";

import Link from "next/link";
import { Zap } from "lucide-react";
import { metaPixel } from "@/lib/fpixel";
import { openCalOnEarlyClick, preloadCal } from "@/lib/cal";
import { CAL, REGISTER_URL } from "./content";
import { IPhoneFrame, RealProposalShieldScreen } from "./MobileScreens";
import Aurora from "./Aurora";

export default function Network() {
  return (
    <section className="relative overflow-hidden bg-v2-navy py-20 md:py-28">
      <Aurora variant="beam" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <div className="grid items-center gap-12 md:grid-cols-[1.05fr_0.95fr]">
          {/* Existing v2 Network Copy */}
          <div className="max-w-xl">
            <p className="mb-4 text-xs font-medium uppercase tracking-[0.2em] text-v2-gold">
              Preview
            </p>
            <h2 className="font-display text-3xl font-normal leading-[1.1] tracking-tight text-white md:text-5xl">
              Take a look inside the{" "}
              <span className="text-v2-gold">Network.</span>
            </h2>
            <p className="mt-6 max-w-md text-base leading-relaxed text-white/65">
              A live feed of verified requirements, validated inventory, and
              AI-matched opportunities - updated in real time. Full details unlock
              the moment you join.
            </p>
            <div className="mt-8 flex gap-4">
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
                className="v2-btn v2-btn-gold inline-flex items-center justify-center px-8 py-3 text-sm font-medium"
              >
                Register
              </Link>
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
                    { content_name: "V2 Network Demo" },
                    "BW_Network_BookDemo_Click",
                    { placement: "v2_network" },
                  );
                }}
                className="v2-btn v2-btn-ghost inline-flex items-center justify-center px-8 py-3 text-sm font-medium text-white"
              >
                Demo
              </button>
            </div>
          </div>

          {/* Mobile App Showcase replacing the old desktop screenshot */}
          <div className="relative flex justify-center md:justify-end">
            <div className="relative w-[292px] sm:w-[308px]">
              <IPhoneFrame
                tilt={{ x: 5, y: -24, z: 3 }}
                tiltTo={{ x: 0, y: 16, z: -2 }}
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
                  <p className="font-display text-xs font-normal text-[#0B1420]">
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
