"use client";

import { Building2, Check, FileText, Home, Lock, MapPin, ShieldCheck, Store, Zap } from "lucide-react";
import Image from "next/image";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import Aurora from "./Aurora";
import { FEATURES } from "./content";
import { useScene, type Parts } from "./useScene";

/*
 * "Why serious brokers choose Brokwise" as a light bento grid that fits one screen on desktop:
 *
 *   [ inventory          ][ contact ][ network ]
 *   [ requests ][ matching           ][ boost   ]
 *
 * Each card is a white shell holding an inset grey "stage" with a product vignette drawn in
 * HTML, and the feature copy (content.ts, same order) underneath. The vignettes are neutral,
 * tactile pieces (.v2-tile) with gold as the only accent. Each is an in-flow block: its stage
 * centres it when there is room and crops it from the bottom when there is not.
 * Each vignette acts itself out when its card comes into view, and again on hover or tap. Its
 * animation sits beside it (animateX) and ends on the markup as written.
 * Card, stage and tile styles are .v2-bento / .v2-stage / .v2-tile in globals.css.
 */

/** A month of listings on a 30-day ruler, with today marked and one listing due for re-verification. */
function InventoryVisual() {
  const chips = [
    { name: "4 BHK Flat", bar: "bg-emerald-500", grow: "flex-[3]" },
    { name: "Shop", bar: "bg-sky-500", grow: "flex-[2]" },
    { name: "Corner Plot", due: true, grow: "flex-[3]" },
    { name: "Villa", bar: "bg-violet-500", grow: "flex-[2]" },
  ];
  return (
    <div className="relative w-full px-4 pb-4 pt-5">
      {/* two sheets peeking out behind the panel */}
      <div className="v2-tile absolute inset-x-10 top-2 h-6 opacity-50" />
      <div className="v2-tile absolute inset-x-7 top-3.5 h-6 opacity-80" />

      <div className="v2-tile relative p-3">
        <div className="flex items-center justify-between">
          <p className="text-xs text-v2-ink">
            Listings <span className="text-v2-ink/45">14 active</span>
          </p>
          <div className="flex rounded-full bg-v2-ink/5 p-0.5 text-[10px] leading-none">
            <span className="v2-tile !rounded-full px-2 py-1 text-v2-ink">Active</span>
            <span className="px-2 py-1 text-v2-ink/45">Expired</span>
          </div>
        </div>

        {/* 30-day ruler; the gold marker is day 18 and runs down through the chips */}
        <div className="relative mt-3">
          <div className="flex justify-between text-[9px] leading-none text-v2-ink/40">
            {[1, 5, 10, 15, 20, 25, 30].map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>
          <div className="mt-1 flex h-1.5 justify-between">
            {Array.from({ length: 30 }, (_, i) => (
              <span key={i} className={cn("w-px bg-v2-ink/20", i % 5 === 0 ? "h-full" : "h-1/2")} />
            ))}
          </div>
          {/* full-width carrier, so the marker can travel along the ruler by percent */}
          <span data-a="today" className="pointer-events-none absolute inset-x-0 top-3 z-10 h-[52px]">
            <span className="absolute left-[59%] h-full w-px bg-v2-gold-2">
              <span className="absolute -left-[2.5px] -top-0.5 h-1.5 w-1.5 rounded-full bg-v2-gold-2" />
            </span>
          </span>

          <div className="mt-2 flex gap-1 rounded-xl bg-v2-ink/5 p-1">
            {chips.map((c) =>
              c.due ? (
                <span
                  key={c.name}
                  data-a="due"
                  className={cn("v2-gold-chip z-20 -rotate-2 truncate rounded-lg px-2 py-1.5 text-[11px] leading-none", c.grow)}
                >
                  {c.name}
                </span>
              ) : (
                <span
                  key={c.name}
                  data-a="chip"
                  className={cn(
                    "v2-tile flex items-center gap-1.5 truncate !rounded-lg px-2 py-1.5 text-[11px] leading-none text-v2-ink",
                    c.grow,
                  )}
                >
                  <span className={cn("h-3 w-0.5 shrink-0 rounded-full", c.bar)} />
                  {c.name}
                </span>
              ),
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

function animateInventory(q: Parts) {
  return gsap
    .timeline()
    .from(q("chip"), { opacity: 0, y: 12, duration: 0.5, stagger: 0.12, ease: "power2.out" }, 0)
    .from(q("due"), { opacity: 0, y: 12, duration: 0.5, ease: "power2.out" }, 0.24)
    .from(q("today"), { xPercent: -59, duration: 1.6, ease: "power2.inOut" }, 0.3)
    .to(q("due"), { keyframes: { scale: [1, 1.08, 1] }, duration: 0.5 }, 1.8);
}

/** A dial around the lock: your number stays masked until you choose Approve. */
function ContactVisual() {
  const rim = 2 * Math.PI * 49; // tick ring
  const arc = 2 * Math.PI * 37; // solid progress ring
  const ticks = `1 ${rim / 60 - 1}`; // 60 short dashes round the rim
  return (
    <div className="flex w-full flex-col items-center py-3">
      <div className="relative h-[104px] w-[104px]">
        <svg viewBox="0 0 104 104" className="h-full w-full -rotate-90" fill="none">
          <defs>
            {/* reveals the first two thirds of the gold ticks */}
            <mask id="v2-dial-done">
              <circle data-a="rim" cx="52" cy="52" r="49" stroke="#fff" strokeWidth="6" strokeDasharray={`${0.66 * rim} ${rim}`} />
            </mask>
          </defs>
          <circle cx="52" cy="52" r="49" stroke="rgba(11,20,32,0.22)" strokeWidth="5" strokeDasharray={ticks} />
          <circle cx="52" cy="52" r="49" stroke="#C89233" strokeWidth="5" strokeDasharray={ticks} mask="url(#v2-dial-done)" />
          <circle cx="52" cy="52" r="40" fill="#fff" stroke="rgba(11,20,32,0.08)" />
          <circle data-a="arc" cx="52" cy="52" r="37" stroke="#E8B662" strokeWidth="4" strokeLinecap="round" strokeDasharray={`${0.66 * arc} ${arc}`} />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <Lock data-a="lock" className="h-4 w-4 text-v2-ink" />
          <span className="mt-1.5 font-display text-[13px] leading-none tracking-wide text-v2-ink">
            ••• <span className="text-v2-ink/40">522</span>
          </span>
        </div>
      </div>

      <div className="relative -mt-2 grid grid-cols-2 rounded-full bg-v2-ink/5 p-0.5 text-center text-[11px] leading-none">
        <span data-a="thumb" className="v2-tile absolute inset-y-0.5 right-0.5 w-[calc(50%-2px)] !rounded-full" />
        <span className="relative px-3 py-2 text-v2-ink/50">Decline</span>
        <span className="relative flex items-center justify-center gap-1.5 px-3 py-2 text-v2-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-v2-gold-2" />
          Approve
        </span>
      </div>
    </div>
  );
}

function animateContact(q: Parts) {
  return gsap
    .timeline()
    .from(q("thumb"), { xPercent: -100, duration: 0.7, ease: "power3.inOut" }, 0.3)
    .from([...q("rim"), ...q("arc")], { attr: { "stroke-dasharray": "0 999" }, duration: 1.3, ease: "power2.inOut" }, 0.6)
    .to(q("lock"), { keyframes: { scale: [1, 1.3, 1] }, duration: 0.5 }, 1.7);
}

/** Verified brokers fanned out on arcs around the network's shield. */
function NetworkVisual() {
  // generated portraits of fictional brokers, not real members
  const brokers = [
    { photo: "/images/v2/broker-1.webp", pos: "left-[18px] top-[48px] -rotate-12" },
    { photo: "/images/v2/broker-2.webp", pos: "left-[90px] top-[4px] rotate-3" },
    { photo: "/images/v2/broker-3.webp", pos: "left-[162px] top-[48px] rotate-12" },
  ];
  return (
    <div className="relative mx-auto h-[124px] w-[220px] shrink-0 overflow-hidden">
      <div data-a="arc" className="v2-arc absolute left-[6px] top-[18px] h-[208px] w-[208px]" />
      <div data-a="arc" className="v2-arc absolute left-[42px] top-[54px] h-[136px] w-[136px]" />
      {brokers.map((b) => (
        <span key={b.photo} data-a="broker" className={cn("v2-tile absolute h-10 w-10 p-0.5", b.pos)}>
          <Image src={b.photo} alt="" width={72} height={72} className="h-full w-full rounded-[10px] object-cover" />
          <span data-a="check" className="absolute -bottom-1 -right-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-white bg-emerald-500 text-white">
            <Check className="h-2 w-2" strokeWidth={4} />
          </span>
        </span>
      ))}
      <span data-a="shield" className="v2-gold-chip absolute left-[88px] top-[78px] flex h-11 w-11 items-center justify-center rounded-full">
        <ShieldCheck className="h-5 w-5" />
      </span>
    </div>
  );
}

function animateNetwork(q: Parts) {
  // each broker starts at the shield and flies out to their place
  const from = [72, 0, -72];
  return gsap
    .timeline()
    .from(q("shield"), { scale: 0.5, duration: 0.5, ease: "back.out(2)" }, 0)
    .from(q("arc"), { scale: 0.6, opacity: 0, duration: 0.8, stagger: { each: 0.1, from: "end" }, ease: "power2.out" }, 0.1)
    .from(q("broker"), { x: (i) => from[i], y: (i) => (i === 1 ? 74 : 32), scale: 0.4, opacity: 0, duration: 0.8, stagger: 0.12, ease: "back.out(1.3)" }, 0.3)
    .from(q("check"), { scale: 0, duration: 0.4, stagger: 0.12, ease: "back.out(2.5)" }, 1.1);
}

/** Requirements arriving as a loose stack of notifications. */
function RequirementsVisual() {
  const rows = [
    { icon: Home, tone: "bg-v2-gold text-v2-ink", name: "3 BHK · Jaipur", price: "₹1.4 Cr", pose: "-rotate-2 -translate-x-1" },
    { icon: MapPin, tone: "bg-v2-ink text-white", name: "Plot · Gurugram", price: "₹4.9 Cr", pose: "rotate-1 translate-x-2" },
    { icon: Store, tone: "bg-v2-ink/10 text-v2-ink/60", name: "Shop · Noida", price: "₹85 L", pose: "-rotate-1 opacity-50" },
  ];
  return (
    <div className="w-full space-y-1.5 px-5 py-4">
      {rows.map((row) => (
        <div key={row.name} data-a="row" className={cn("v2-tile flex items-center gap-2.5 px-2.5 py-2", row.pose)}>
          <span className={cn("flex h-6 w-6 shrink-0 items-center justify-center rounded-full", row.tone)}>
            <row.icon className="h-3 w-3" />
          </span>
          <span className="min-w-0 flex-1 truncate text-xs text-v2-ink">{row.name}</span>
          <span className="shrink-0 text-xs tabular-nums text-v2-ink/60">{row.price}</span>
        </div>
      ))}
    </div>
  );
}

function animateRequirements(q: Parts) {
  return gsap.timeline().from(q("row"), { opacity: 0, x: 56, y: -10, duration: 0.7, stagger: 0.22, ease: "back.out(1.2)" }, 0);
}

/** A requirement and a listing, bracketed together into one match. */
function MatchingVisual() {
  return (
    <div className="flex w-full flex-col items-center px-5 py-4">
      <div className="flex gap-8">
        {[FileText, Building2].map((Icon, i) => (
          <span key={i} data-a="key" className="v2-tile v2-key flex h-14 w-14 items-center justify-center !rounded-2xl text-v2-ink">
            <Icon className="h-6 w-6" />
          </span>
        ))}
      </div>
      {/* dashed bracket joining the two keys down into the result */}
      <svg
        data-a="bracket"
        viewBox="0 0 90 22"
        className="mt-1 h-[22px] w-[90px] text-v2-gold-2"
        fill="none"
        stroke="currentColor"
        strokeDasharray="2 3"
        strokeLinecap="round"
      >
        <path d="M1 1 V7 Q1 11 5 11 H85 Q89 11 89 7 V1 M45 11 V21" />
      </svg>
      <div data-a="result" className="v2-tile flex w-full max-w-[380px] items-center gap-3 py-2 pl-4 pr-2">
        <p className="min-w-0 flex-1 truncate text-sm text-v2-ink">
          3 BHK · Jaipur <span className="text-v2-ink/45">meets</span> 3 BHK Park Facing
        </p>
        <span data-a="score" className="v2-gold-chip flex shrink-0 items-center gap-1 rounded-full px-3 py-1.5 text-xs leading-none">
          <Zap className="h-3 w-3" />
          <span data-a="percent" className="tabular-nums">96%</span>
        </span>
      </div>
    </div>
  );
}

function animateMatching(q: Parts) {
  const count = { n: 0 };
  return gsap
    .timeline()
    .from(q("key"), { x: (i) => (i ? 90 : -90), opacity: 0, duration: 0.8, ease: "power3.out" }, 0)
    .from(q("bracket"), { clipPath: "inset(0 0 100% 0)", duration: 0.4, ease: "none" }, 0.7)
    .from(q("result"), { opacity: 0, y: 16, duration: 0.5, ease: "power2.out" }, 1)
    .from(q("score"), { scale: 0.6, duration: 0.5, ease: "back.out(2)" }, 1.2)
    .to(
      count,
      { n: 96, duration: 0.9, ease: "power2.out", onUpdate: () => void (q("percent")[0].textContent = `${Math.round(count.n)}%`) },
      1,
    );
}

/** A week of proposal views as sliders, with the boosted day pushed to the top. */
function BoostVisual() {
  const days = [
    { d: "M", h: 38 },
    { d: "T", h: 52 },
    { d: "W", h: 100, boosted: true },
    { d: "T", h: 60 },
    { d: "F", h: 44 },
  ];
  return (
    <div className="w-full px-5 py-3">
      <div className="flex items-end justify-between">
        <span data-a="multiple" className="origin-left font-display text-2xl leading-none text-v2-ink inline-block">3x</span>
        <span data-a="boosted" className="v2-tile flex items-center gap-1.5 !rounded-full px-2 py-1 text-[10px] leading-none text-v2-ink">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
          Boosted
        </span>
      </div>
      <div className="mt-2 flex justify-between gap-2">
        {days.map((day, i) => (
          <div key={i} className="flex flex-1 flex-col items-center gap-1">
            <div className="v2-track relative h-[68px] w-full max-w-9 overflow-hidden rounded-full">
              <span
                data-a={day.boosted ? "peak" : "day"}
                style={{ height: `calc(${day.h}% - 4px)` }}
                className={cn(
                  "absolute inset-x-0.5 bottom-0.5 flex justify-center !rounded-full pt-1.5",
                  day.boosted ? "v2-gold-chip" : "v2-tile",
                )}
              >
                <span className={cn("h-0.5 w-2 rounded-full", day.boosted ? "bg-v2-ink/40" : "bg-v2-ink/15")} />
              </span>
            </div>
            <span className={cn("text-[9px] leading-none", day.boosted ? "text-v2-ink" : "text-v2-ink/40")}>{day.d}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

function animateBoost(q: Parts) {
  return gsap
    .timeline()
    .from(q("day"), { yPercent: 105, duration: 0.7, stagger: 0.08, ease: "power3.out" }, 0)
    .from(q("peak"), { yPercent: 70, duration: 0.9, ease: "back.out(1.2)" }, 0.7)
    .from(q("boosted"), { opacity: 0, scale: 0.7, duration: 0.4, ease: "back.out(2)" }, 1)
    .from(q("multiple"), { opacity: 0, scale: 0.5, duration: 0.5, ease: "back.out(2)" }, 1.1);
}

// One entry per FEATURES item, in the same order as content.ts.
const CELLS = [
  { Visual: InventoryVisual, animate: animateInventory, span: "sm:col-span-2" },
  { Visual: ContactVisual, animate: animateContact, span: "" },
  { Visual: NetworkVisual, animate: animateNetwork, span: "" },
  { Visual: RequirementsVisual, animate: animateRequirements, span: "" },
  { Visual: MatchingVisual, animate: animateMatching, span: "sm:col-span-2" },
  { Visual: BoostVisual, animate: animateBoost, span: "" },
];

function FeatureCard({ title, body, Visual, animate, span }: { title: string; body: string } & (typeof CELLS)[number]) {
  const ref = useScene<HTMLElement>(animate, true);
  return (
    <article ref={ref} className={cn("v2-bento flex min-w-0 flex-col p-2 lg:min-h-0", span)}>
      {/* Centred when there is room; "safe" pins it to the top instead when it would
          overflow, so a short card crops the bottom of the vignette */}
      <div
        aria-hidden
        className="v2-stage relative flex h-44 min-h-0 overflow-hidden [align-items:safe_center] lg:h-auto lg:flex-1"
      >
        <Visual />
      </div>

      <div className="px-4 pb-3 pt-4">
        <h3 className="font-display text-base font-normal leading-snug tracking-tight text-v2-ink">{title}</h3>
        <p className="mt-1 text-sm leading-relaxed text-v2-ink/60 [text-wrap:pretty]">{body}</p>
      </div>
    </article>
  );
}

export default function Features() {
  return (
    <section id="features" className="relative overflow-hidden bg-v2-paper py-20 md:py-28">
      <Aurora variant="light" />

      <div className="relative mx-auto max-w-6xl px-6 md:px-8">
        <h2 className="text-center font-display text-3xl font-normal leading-tight tracking-tight text-v2-ink md:text-5xl">
          Why serious brokers choose Brokwise.
        </h2>

        {/* From lg the grid is two rows sized to the viewport, so all six cards show without scrolling */}
        <div className="mt-10 grid grid-flow-dense gap-4 sm:grid-cols-2 lg:h-[clamp(540px,calc(100svh_-_13rem),660px)] lg:grid-cols-4 lg:grid-rows-2">
          {FEATURES.map((f, i) => (
            <FeatureCard key={f.title} title={f.title} body={f.body} {...CELLS[i]} />
          ))}
        </div>
      </div>
    </section>
  );
}
