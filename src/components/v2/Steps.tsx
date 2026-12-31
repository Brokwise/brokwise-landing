"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STEPS } from "./content";
import {
  IPhoneFrame,
  RealCreationStartScreen,
  RealProposalShieldScreen,
  RealStartScreen,
  posePhone,
  type PhoneTilt,
} from "./MobileScreens";
import { cn } from "@/lib/utils";
import Aurora from "./Aurora";

gsap.registerPlugin(ScrollTrigger);

// Scroll distance the section stays pinned while it walks through the three steps.
const PIN_DISTANCE = 1100;

// One pose per step: facing right, straight on and a touch closer, facing left.
const POSES: PhoneTilt[] = [
  { x: 6, y: -28, z: 3 },
  { x: 3, y: 0, z: 0, s: 1.04 },
  { x: 6, y: 28, z: -3 },
];

// The app screen shown for each step, in step order.
const SCREENS = [RealStartScreen, RealCreationStartScreen, RealProposalShieldScreen];

export default function Steps() {
  const [activeStep, setActiveStep] = useState(0);
  const pinRef = useRef<HTMLDivElement>(null);
  const trigger = useRef<ScrollTrigger | null>(null);

  // Desktop: pin the section; scroll only picks the step, and the phone then snaps to that
  // step's pose with its own quick move rather than creeping along with the scrollbar.
  // Small screens and reduced motion keep the plain tap-to-switch behaviour.
  useEffect(() => {
    const pin = pinRef.current;
    if (!pin) return;
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 768px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
      () => {
        const phone = pin.querySelector(".v2-phone")!;
        let step = -1;
        const goTo = (i: number) => {
          if (i === step) return;
          // the first call just sets the starting pose; later ones snap with a slight overshoot
          posePhone(phone, POSES[i], step === -1 ? { duration: 0 } : { duration: 0.6, ease: "back.out(1.4)" });
          step = i;
          setActiveStep(i);
        };
        goTo(0);
        trigger.current = ScrollTrigger.create({
          trigger: pin,
          start: "center 53%", // a touch low so the heading clears the floating navbar
          end: `+=${PIN_DISTANCE}`,
          pin: true,
          onUpdate: (self) => goTo(Math.min(STEPS.length - 1, Math.floor(self.progress * STEPS.length))),
        });
        return () => {
          trigger.current = null;
        };
      },
    );
    return () => mm.revert();
  }, []);

  const goToStep = (i: number) => {
    const st = trigger.current;
    if (!st) return setActiveStep(i);
    // While pinned the scroll position owns the step, so move the scroll to it.
    window.scrollTo({
      top: st.start + ((i + 0.5) / STEPS.length) * (st.end - st.start),
      behavior: "smooth",
    });
  };

  return (
    <section
      id="how-it-works"
      className="relative overflow-hidden bg-v2-navy py-20 md:py-28"
    >
      <div ref={pinRef} className="relative mx-auto max-w-6xl px-6 md:px-8">
        {/* Inside the pinned block so the light stays behind the phone while it is pinned */}
        <Aurora variant="beam" className="v2-aurora-bleed" />
        <div className="relative grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          {/* Heading + interactive 3-step selector */}
          <div className="space-y-4">
            <h2 className="pb-4 text-center font-display text-3xl font-normal leading-tight tracking-tight text-v2-gold md:pb-6 md:text-left md:text-5xl md:leading-tight">
              How it Works?
            </h2>
            {STEPS.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <button
                  key={step.title}
                  type="button"
                  onClick={() => goToStep(i)}
                  className={cn(
                    "group flex w-full items-start gap-4 rounded-3xl border p-6 text-left transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-v2-gold/60",
                    isActive
                      ? "border-v2-gold/60 bg-v2-navy-3/95 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.7)]"
                      : "border-white/10 bg-v2-navy/85 hover:border-white/25 hover:bg-v2-navy/75",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-10 w-10 shrink-0 items-center justify-center rounded-full font-display text-base font-normal transition-colors",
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
                        "font-display text-xl font-normal leading-tight transition-colors",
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
            {/* From md the section pins, so the phone shrinks with the viewport height to keep the whole block on screen */}
            <div className="w-[292px] sm:w-[308px] md:w-[clamp(200px,calc((100svh_-_9rem)/2),340px)]">
              <IPhoneFrame
                tilt={POSES[0]}
                darkStatus={activeStep === 2}
                screenClassName={cn(
                  "transition-colors duration-500",
                  activeStep === 2 ? "bg-[#0E1B2C] text-white" : "bg-[#F8F8F7] text-[#0B1420]",
                )}
              >
                {/* All three screens stay mounted and stacked. A step change works like a sheet:
                    the next screen slides up over the current one, which sinks back and dims.
                    The sheets are square-edged and unshadowed so that at rest they blend into the screen.
                    Going back reverses it. Each layer is opaque, so the two never ghost together. */}
                {SCREENS.map((Screen, i) => (
                  <div
                    key={i}
                    aria-hidden={i !== activeStep}
                    className={cn(
                      "absolute inset-0 flex origin-top flex-col justify-between transition-[opacity,transform] duration-500 [transition-timing-function:cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none",
                      i === 2 ? "bg-[#0E1B2C] text-white" : "bg-[#F8F8F7] text-[#0B1420]",
                      i === activeStep && "translate-y-0 scale-100 opacity-100",
                      i < activeStep && "pointer-events-none scale-95 opacity-0",
                      i > activeStep && "pointer-events-none translate-y-full",
                    )}
                  >
                    <Screen />
                  </div>
                ))}
              </IPhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
