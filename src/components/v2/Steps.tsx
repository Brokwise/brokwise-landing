"use client";

import React, { memo, useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { STEPS } from "./content";
import { IPhoneFrame, addPose, type PhoneTilt } from "./MobileScreens";
import { DEMOS } from "./StepDemos";
import { cn } from "@/lib/utils";
import Aurora from "./Aurora";

gsap.registerPlugin(ScrollTrigger);

const COUNT = STEPS.length;

// Scroll distance the section stays pinned.
const PIN_DISTANCE = 2400;

// How much of step 1 has played by the time the section pins. It starts as the section scrolls
// into view, so something is always moving.
const LEAD = 0.5;

// Without pinning, a step plays by itself and takes this many seconds.
const STEP_SECONDS = 4.5;

// Where in its slot a step has finished playing: just before 0.9, when the next screen and highlight take over.
const DONE = 0.89;

// The phone arrives turned away, straightens during step 1, then only sways so the screen stays readable.
const START_POSE: PhoneTilt = { x: 6, y: -28, z: 3 };
const POSES: PhoneTilt[] = [
  { x: 2, y: 0, z: 0, s: 1.02 },
  { x: 2, y: 7, z: -1, s: 1.02 },
  { x: 2, y: -7, z: 1, s: 1.02 },
  { x: 2, y: 7, z: -1, s: 1.02 },
  { x: 2, y: 0, z: 0, s: 1.02 },
];

/** One timeline for the whole section: step i plays from time i to i + 1. */
function buildTimeline(root: HTMLElement) {
  const tl = gsap.timeline({ paused: true });
  const phone = root.querySelector(".v2-phone")!;
  const screens = gsap.utils.toArray<HTMLElement>(".v2-demo", root);
  screens.forEach((screen, i) => {
    if (i > 0) {
      // like a sheet: the next screen slides up over the last one, which sinks back
      tl.fromTo(screen, { y: 0, yPercent: 101 }, { y: 0, yPercent: 0, duration: 0.15, ease: "power2.inOut" }, i - 0.1);
      tl.to(screens[i - 1], { scale: 0.94, duration: 0.15, ease: "power2.inOut" }, i - 0.1);
    }
    const q = (name: string) => gsap.utils.toArray<HTMLElement>(`[data-d="${name}"]`, screen);
    tl.add(DEMOS[i].build(q).duration(DONE - 0.07), i + 0.05);
  });
  addPose(tl, phone, POSES[0], 0, 0.6, START_POSE);
  for (let i = 1; i < COUNT; i++) addPose(tl, phone, POSES[i], i - 0.15, 0.5);
  tl.set({}, {}, COUNT); // the last step gets a full slot too
  return tl;
}

/** The five screens, stacked. Memoised: GSAP owns their styles, so they never need to re-render. */
const Screens = memo(function Screens() {
  return (
    <>
      {DEMOS.map(({ Screen }, i) => (
        <div key={i} aria-hidden className={cn("v2-demo absolute inset-0 origin-top overflow-hidden bg-[#F8F8F7]", i > 0 && "translate-y-[101%]")}>
          <Screen />
        </div>
      ))}
    </>
  );
});

export default function Steps() {
  const [activeStep, setActiveStep] = useState(0);
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const goToStep = useRef<(i: number) => void>(() => {});

  useEffect(() => {
    const section = sectionRef.current;
    const pin = pinRef.current;
    if (!section || !pin) return;
    const mm = gsap.matchMedia();
    mm.add(
      {
        pinned: "(min-width: 768px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)",
        still: "(prefers-reduced-motion: reduce)",
        any: "all",
      },
      (context) => {
        const { pinned, still } = context.conditions as { pinned: boolean; still: boolean };
        const tl = buildTimeline(pin);
        // stacked layouts put the phone below the list, so a tap has to bring it into view
        const phone = pin.querySelector(".v2-phone")!;
        // 0.1: the next screen starts sliding in that much early
        tl.eventCallback("onUpdate", () => setActiveStep(Math.min(COUNT - 1, Math.floor(tl.time() + 0.101))));

        if (still) {
          // no movement: a step shows its finished screen
          tl.time(DONE);
          goToStep.current = (i) => {
            tl.time(i + DONE);
            phone.scrollIntoView({ block: "nearest" });
          };
          return;
        }

        if (pinned) {
          // The scroll position owns the timeline, from the moment the section appears to the end of the pin.
          const hold = ScrollTrigger.create({
            trigger: pin,
            start: "center 53%", // a touch low so the heading clears the floating navbar
            end: `+=${PIN_DISTANCE}`,
            pin: true,
          });
          const follow = (self: ScrollTrigger) => {
            const y = self.scroll();
            const time =
              y < hold.start
                ? gsap.utils.mapRange(self.start, hold.start, 0, LEAD, Math.max(y, self.start))
                : gsap.utils.mapRange(hold.start, hold.end, LEAD, COUNT, Math.min(y, hold.end));
            gsap.to(tl, { time, duration: 0.5, ease: "power2.out", overwrite: true });
          };
          ScrollTrigger.create({
            trigger: section,
            start: "top 85%",
            end: () => hold.end,
            onUpdate: follow,
            onRefresh: follow,
          });
          goToStep.current = (i) =>
            window.scrollTo({
              top: gsap.utils.mapRange(LEAD, COUNT, hold.start, hold.end, i + DONE),
              behavior: "smooth",
            });
          return;
        }

        // Small screens: the steps play one after another while the phone is on screen,
        // until the visitor taps a step; then that one plays and stays.
        let tapped = false;
        tl.timeScale(1 / STEP_SECONDS);
        ScrollTrigger.create({
          trigger: phone,
          start: "top 80%",
          end: "bottom 15%",
          onToggle: (self) => {
            if (!tapped) tl.paused(!self.isActive);
          },
        });
        goToStep.current = (i) => {
          tapped = true;
          phone.scrollIntoView({ block: "nearest", behavior: "smooth" });
          tl.pause(Math.max(0, i - 0.1));
          gsap.to(tl, { time: i + DONE, duration: STEP_SECONDS, ease: "none", overwrite: true });
        };
      },
    );
    return () => mm.revert();
  }, []);

  return (
    <section ref={sectionRef} id="how-it-works" className="relative overflow-hidden bg-v2-navy py-20 md:py-28">
      <div ref={pinRef} className="relative mx-auto max-w-6xl px-6 md:px-8">
        {/* Inside the pinned block so the light stays behind the phone while it is pinned */}
        <Aurora variant="beam" className="v2-aurora-bleed" />
        <div className="relative grid items-center gap-10 md:grid-cols-[1.15fr_0.85fr] lg:gap-14">
          <div className="space-y-3">
            <h2 className="pb-4 text-center font-display text-3xl font-normal leading-tight tracking-tight text-v2-gold md:text-left md:text-5xl md:leading-tight">
              How it Works?
            </h2>
            {STEPS.map((step, i) => {
              const isActive = activeStep === i;
              return (
                <button
                  key={step.title}
                  type="button"
                  aria-pressed={isActive}
                  onClick={() => goToStep.current(i)}
                  className={cn(
                    "group flex w-full items-start gap-4 rounded-3xl border p-4 text-left transition-colors duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-v2-gold/60",
                    isActive
                      ? "border-v2-gold/60 bg-v2-navy-3/95 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.7)]"
                      : "border-white/10 bg-v2-navy/85 hover:border-white/25 hover:bg-v2-navy/75",
                  )}
                >
                  <span
                    className={cn(
                      "flex h-9 w-9 shrink-0 items-center justify-center rounded-full font-display text-base font-normal transition-colors",
                      isActive ? "bg-v2-gold text-v2-ink" : "bg-white/10 text-v2-gold group-hover:bg-v2-gold/20",
                    )}
                  >
                    {i + 1}
                  </span>
                  <span className="min-w-0 flex-1 pt-1.5">
                    <span
                      className={cn(
                        "block font-display text-lg font-normal leading-tight transition-colors",
                        isActive ? "text-v2-gold" : "text-white",
                      )}
                    >
                      {step.title}
                    </span>
                    {/* From md only the active step shows its line, so all five fit beside the phone.
                        Smaller screens keep them open: the page would shift under the phone otherwise. */}
                    <span
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-300 motion-reduce:transition-none",
                        !isActive && "md:grid-rows-[0fr] md:opacity-0",
                        isActive && "md:grid-rows-[1fr]",
                      )}
                    >
                      <span className={cn("overflow-hidden text-sm leading-relaxed", isActive ? "text-white/85" : "text-white/55")}>
                        <span className="block pt-1.5">{step.body}</span>
                      </span>
                    </span>
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex justify-center">
            {/* From md the section pins, so the phone shrinks with the viewport height to keep the whole block on screen */}
            <div className="w-[292px] sm:w-[308px] md:w-[clamp(200px,calc((100svh_-_9rem)/2),340px)]">
              <IPhoneFrame tilt={START_POSE}>
                <Screens />
              </IPhoneFrame>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
