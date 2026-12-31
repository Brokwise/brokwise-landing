"use client";

import React, { useState } from "react";
import { STEPS } from "./content";
import {
  IPhoneFrame,
  RealCreationStartScreen,
  RealProposalShieldScreen,
  RealStartScreen,
} from "./MobileScreens";
import { cn } from "@/lib/utils";

export default function Steps() {
  const [activeStep, setActiveStep] = useState(1);

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-v2-navy pb-20 pt-24 md:pb-28 md:pt-28"
    >
      <div className="v2-dotgrid absolute inset-0 opacity-30" />

      {/* Subtle gold ambient glow behind the phone */}
      <div className="pointer-events-none absolute right-[12%] top-1/2 hidden h-[460px] w-[460px] -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(232,182,98,0.18)_0%,rgba(232,182,98,0)_70%)] md:block" />

      <div className="relative mx-auto max-w-6xl px-5 md:px-8">
        <h2 className="text-center font-display text-3xl font-bold leading-tight tracking-tight text-v2-gold md:text-5xl md:leading-tight">
          How it Works?
        </h2>

        <div className="mt-14 grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Interactive 3-Step Selector */}
          <div className="space-y-4">
            {STEPS.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => setActiveStep(i)}
                  className={cn(
                    "group flex w-full items-start gap-4 rounded-3xl border p-6 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-v2-gold/60",
                    isActive
                      ? "border-v2-gold/60 bg-v2-navy-3/90 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.7)]"
                      : "border-white/10 bg-white/[0.03] hover:border-white/25 hover:bg-white/[0.05]",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-base font-bold transition-colors",
                      isActive
                        ? "bg-v2-gold text-v2-ink"
                        : "bg-white/10 text-v2-gold group-hover:bg-v2-gold/20",
                    )}
                  >
                    {i + 1}
                  </span>
                  <div className="min-w-0 flex-1">
                    <h3
                      className={cn(
                        "font-display text-xl font-bold leading-tight transition-colors",
                        isActive ? "text-v2-gold" : "text-white",
                      )}
                    >
                      {step.title}
                    </h3>
                    <p
                      className={cn(
                        "mt-2 text-sm leading-relaxed",
                        isActive ? "text-white/85" : "text-white/55",
                      )}
                    >
                      {step.body}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Live Real brokwise-app iPhone Preview */}
          <div className="flex justify-center">
            <div className="w-[292px] sm:w-[308px]">
              {activeStep === 0 && (
                <IPhoneFrame featured>
                  <RealStartScreen />
                </IPhoneFrame>
              )}
              {activeStep === 1 && (
                <IPhoneFrame featured>
                  <RealCreationStartScreen />
                </IPhoneFrame>
              )}
              {activeStep === 2 && (
                <IPhoneFrame
                  featured
                  darkStatus
                  screenClassName="bg-[#0E1B2C] text-white"
                >
                  <RealProposalShieldScreen />
                </IPhoneFrame>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
