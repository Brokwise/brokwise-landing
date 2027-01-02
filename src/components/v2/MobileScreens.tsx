"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Building2,
  Check,
  ChevronRight,
  FileText,
  Home,
  KeyRound,
  LayoutGrid,
  Lock,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

// ScrollTrigger measures every start/end position once, at load. Anything that changes the page
// height afterwards (the early-bird pill arriving with the tier config, late fonts or images)
// leaves those positions stale, and a pinned section then jumps as it pins and releases.
// Re-measure whenever the page height actually changes.
if (typeof window !== "undefined" && typeof ResizeObserver !== "undefined") {
  let measured = 0;
  let timer: ReturnType<typeof setTimeout> | undefined;
  new ResizeObserver(() => {
    clearTimeout(timer);
    timer = setTimeout(() => {
      const height = document.documentElement.scrollHeight;
      if (height === measured) return;
      ScrollTrigger.refresh();
      // read again: refreshing settles pin spacers, and that settled height is the baseline
      measured = document.documentElement.scrollHeight;
    }, 150);
  }).observe(document.body);
}

/** A phone pose: x/y/z rotate in degrees; tx/ty/tz move in % of the phone's width (tz < 0 is further away); s scales. */
export type PhoneTilt = {
  x?: number;
  y?: number;
  z?: number;
  tx?: number;
  ty?: number;
  tz?: number;
  s?: number;
};

// Titanium side wall: stacked slices behind the face, brightest mid-depth so the edge reads as rounded.
// The shading is a flat tint layer, not a CSS filter: a filter per slice costs a GPU pass each.
const EDGE_SLICES = Array.from({ length: 10 }, (_, i) => {
  const light = 0.62 + 0.55 * Math.sin((Math.PI * (i + 0.5)) / 10) - 1;
  return {
    i: i + 1,
    shade: light < 0 ? `rgba(0,0,0,${(-light).toFixed(2)})` : `rgba(255,255,255,${light.toFixed(2)})`,
  };
});

const tiltVars = (t: PhoneTilt) =>
  ({
    "--rx": t.x ?? 0,
    "--ry": t.y ?? 0,
    "--rz": t.z ?? 0,
    "--tx": t.tx ?? 0,
    "--ty": t.ty ?? 0,
    "--tz": t.tz ?? 0,
    "--s": t.s ?? 1,
  }) as React.CSSProperties;

/** What every phone screen shares: status bar, the app screen itself, and the home indicator. */
function ScreenChrome({ darkStatus, children }: { darkStatus: boolean; children: React.ReactNode }) {
  return (
    <>
    {/* Status bar: sits either side of the Dynamic Island, which is part of the frame image */}
    <div
      className={cn(
        "v2-phone-status relative z-10 flex shrink-0 items-center justify-between text-[3.24cqw] font-medium tracking-tight",
        darkStatus ? "text-white" : "text-[#0B1420]",
      )}
    >
      <span>9:41</span>
      <svg viewBox="0 0 62 12" className="h-[0.95em] w-auto" fill="currentColor">
        <path d="M0 8.6a.9.9 0 0 1 .9-.9h1.2a.9.9 0 0 1 .9.9v1.5a.9.9 0 0 1-.9.9H.9a.9.9 0 0 1-.9-.9zM4.7 6.4a.9.9 0 0 1 .9-.9h1.2a.9.9 0 0 1 .9.9v3.7a.9.9 0 0 1-.9.9H5.6a.9.9 0 0 1-.9-.9zM9.4 3.8a.9.9 0 0 1 .9-.9h1.2a.9.9 0 0 1 .9.9v6.3a.9.9 0 0 1-.9.9h-1.2a.9.9 0 0 1-.9-.9zM14.1 1.4a.9.9 0 0 1 .9-.9h1.2a.9.9 0 0 1 .9.9v8.7a.9.9 0 0 1-.9.9H15a.9.9 0 0 1-.9-.9z" />
        <g fill="none" stroke="currentColor" strokeWidth="1.7">
          <path d="M21.6 4.3a8.6 8.6 0 0 1 11.8 0M23.9 6.9a5.2 5.2 0 0 1 7.2 0" />
          <rect x="38" y=".8" width="20.4" height="10.4" rx="3.2" strokeWidth="1" opacity=".45" />
        </g>
        <path d="M27.5 8.1c-.8 0-1.5.3-2 .8l2 2.1 2-2.1c-.5-.5-1.2-.8-2-.8z" />
        <rect x="39.6" y="2.4" width="17.2" height="7.2" rx="1.9" />
        <path d="M59.6 4.3v3.4c.8-.3 1.3-.9 1.3-1.7s-.5-1.4-1.3-1.7z" opacity=".5" />
      </svg>
    </div>

    {/* Screen Body */}
    <div className="relative flex flex-1 flex-col justify-between overflow-hidden">
      {children}
    </div>

    {/* Home Indicator */}
    <div className="flex shrink-0 justify-center pb-2 pt-2">
      <div className={cn("h-1 w-28 rounded-full", darkStatus ? "bg-white/25" : "bg-[#0B1420]/25")} />
    </div>
    </>
  );
}

/**
 * A pose as plain transforms for a phone's body and shadow (a `.v2-phone` element). Animating
 * these is compositor work only; animating the CSS variables instead would restyle the whole
 * live screen every frame. Same maths and transform order as .v2-phone-body / -shadow in globals.css.
 */
function poseVars(el: Element) {
  const unit = () => (el as HTMLElement).offsetWidth / 100; // 1cqw in px
  const body = (t: PhoneTilt) => ({
    x: () => (t.tx ?? 0) * unit(),
    y: () => (t.ty ?? 0) * unit(),
    z: () => (t.tz ?? 0) * unit(),
    rotation: t.z ?? 0,
    rotationY: t.y ?? 0,
    rotationX: t.x ?? 0,
    scale: t.s ?? 1,
  });
  const shadow = (t: PhoneTilt) => ({
    x: () => (5 - (t.y ?? 0) * 0.3 + (t.tx ?? 0)) * unit(),
    y: () => (7 + (t.x ?? 0) * 0.3 + (t.ty ?? 0)) * unit(),
    rotation: t.z ?? 0,
    scale: t.s ?? 1,
  });
  return { body, shadow };
}

/** Add a move to pose `to` to a timeline. `from` is needed on the first move: GSAP cannot read the CSS pose back. */
export function addPose(tl: gsap.core.Timeline, el: Element, to: PhoneTilt, at: number, duration: number, from?: PhoneTilt) {
  const poses = poseVars(el);
  (["body", "shadow"] as const).forEach((part) => {
    const target = el.querySelector(`.v2-phone-${part}`);
    const vars = { ...poses[part](to), duration, ease: "sine.inOut" };
    if (from) tl.fromTo(target, poses[part](from), vars, at);
    else tl.to(target, vars, at);
  });
}

/** Scrub a phone between two poses as the page scrolls. */
export function scrollPhone(
  el: Element,
  from: PhoneTilt,
  to: PhoneTilt,
  scrollTrigger: ScrollTrigger.Vars,
) {
  const { body, shadow } = poseVars(el);
  return gsap
    .timeline({
      defaults: { ease: "none", duration: 1 },
      scrollTrigger: { invalidateOnRefresh: true, ...scrollTrigger },
    })
    .fromTo(el.querySelector(".v2-phone-body"), body(from), body(to), 0)
    .fromTo(el.querySelector(".v2-phone-shadow"), shadow(from), shadow(to), 0);
}

/**
 * Photoreal phone: a generated titanium frame (public/images/v2/phone-frame.webp, screen cut
 * out) over the live app screen, on a CSS 3D body. `tilt` is the resting pose in degrees;
 * with `tiltTo` the phone moves from one to the other as it scrolls through the viewport,
 * finishing when it reaches `scrollEnd` (a ScrollTrigger end position).
 * Geometry lives in globals.css (.v2-phone*), measured from the frame image.
 */
export function IPhoneFrame({
  children,
  className,
  screenClassName = "bg-[#F8F8F7] text-[#0B1420]",
  darkStatus = false,
  tilt = {},
  tiltTo,
  scrollEnd = "bottom top",
}: {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
  darkStatus?: boolean;
  tilt?: PhoneTilt;
  tiltTo?: PhoneTilt;
  scrollEnd?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const from = JSON.stringify(tilt);
  const to = tiltTo ? JSON.stringify(tiltTo) : null;

  useEffect(() => {
    if (!to || !ref.current) return;
    const el = ref.current;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      scrollPhone(el, JSON.parse(from), JSON.parse(to), {
        trigger: el,
        // clamp: a phone already on screen at load starts from its resting pose
        start: "clamp(top bottom)",
        end: scrollEnd,
        scrub: 0.6,
      });
    });
    return () => mm.revert();
  }, [from, to, scrollEnd]);

  return (
    <div ref={ref} className={cn("v2-phone select-none", className)} style={tiltVars(tilt)}>
      <div aria-hidden className="v2-phone-shadow" />
      <div className="v2-phone-body">
        {EDGE_SLICES.map((s) => (
          <span
            key={s.i}
            aria-hidden
            className="v2-phone-edge"
            style={{ "--i": s.i, "--shade": s.shade } as React.CSSProperties}
          />
        ))}

        <div className={cn("v2-phone-screen flex flex-col justify-between text-left", screenClassName)}>
          <ScreenChrome darkStatus={darkStatus}>{children}</ScreenChrome>
        </div>

        <Image
          src="/images/v2/phone-frame.webp"
          alt=""
          fill
          sizes="340px"
          loading="eager"
          draggable={false}
          className="v2-phone-face"
        />
        <div aria-hidden className="v2-phone-glare" />
      </div>
    </div>
  );
}

/**
 * A hand holding the phone: a generated photo (public/images/v2/hand-phone-held.webp, screen cut out)
 * over the live app screen, which is warped onto the tilted phone. It is a fixed 620px-wide
 * stage (geometry in globals.css, .v2-hand*), so size it by scaling a wrapper.
 */
export function HandPhone({
  children,
  className,
  screenClassName = "bg-[#F8F8F7] text-[#0B1420]",
  darkStatus = false,
}: {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
  darkStatus?: boolean;
}) {
  return (
    <div className={cn("v2-hand select-none", className)}>
      <div className={cn("v2-hand-screen flex flex-col justify-between text-left", screenClassName)}>
        <ScreenChrome darkStatus={darkStatus}>{children}</ScreenChrome>
      </div>
      <Image
        src="/images/v2/hand-phone-held.webp"
        alt=""
        fill
        sizes="620px"
        draggable={false}
        className="pointer-events-none"
      />
    </div>
  );
}

/** The app's phone tab bar (brokwise-app src/components/ui/bottom-nav.tsx). The marketplace sits under Home. */
export function MobileBottomNav({ active = "Home", dark = false }: { active?: "Home" | "Menu"; dark?: boolean }) {
  const tab = ({ label, icon: Icon }: { label: string; icon: React.ElementType }) => {
    const isAct = label === active;
    return (
      <div
        className={cn(
          "flex flex-col items-center gap-[0.2em] font-medium",
          isAct ? (dark ? "text-v2-gold" : "text-[#8A611A]") : dark ? "text-slate-400" : "text-slate-500",
        )}
      >
        <span className={cn("flex h-[2.1em] w-[3.4em] items-center justify-center rounded-[0.9em]", isAct && (dark ? "bg-v2-gold/15" : "bg-v2-gold/20"))}>
          <Icon className="h-[1.5em] w-[1.5em]" strokeWidth={isAct ? 2.1 : 1.7} />
        </span>
        <span className="text-[0.82em] leading-none">{label}</span>
      </div>
    );
  };

  return (
    // em tied to the phone's width, like .v2-demo
    <div
      className={cn(
        "mt-auto grid w-full shrink-0 grid-cols-[1fr_1fr_auto_1fr_1fr] items-center border-t px-[0.4em] pb-[0.2em] pt-[0.6em] text-[3.33cqw] leading-[1.35]",
        dark ? "border-white/10 bg-[#0B1522]/95" : "border-slate-200/80 bg-[#F8F8F7]",
      )}
    >
      {tab({ label: "Home", icon: Home })}
      {tab({ label: "Menu", icon: LayoutGrid })}
      <span className="flex h-[3.5em] w-[3.5em] items-center justify-center rounded-[1.1em] bg-v2-gold text-v2-ink">
        <Plus className="h-[1.8em] w-[1.8em]" strokeWidth={1.7} />
      </span>
      {tab({ label: "Network", icon: Users })}
      {tab({ label: "Assistant", icon: Sparkles })}
    </div>
  );
}

/**
 * Real brokwise-app StartScreenView (src/app/(protected)/_components/startScreenView.tsx)
 */
export function RealStartScreen() {
  const workspaceItems = [
    { icon: Building2, title: "My Listings", desc: "14 active · 30-day verified" },
    { icon: FileText, title: "My Enquiries", desc: "6 active buyer briefs" },
    { icon: Users, title: "Broker Network", desc: "3,200+ Aadhaar verified" },
    { icon: Bookmark, title: "Saved Bookmarks", desc: "9 shortlisted units" },
  ];

  return (
    <>
      <div className="min-h-0 overflow-hidden space-y-3.5 px-4 pb-3 pt-2">
        <div className="flex items-center justify-between">
          <div>
            <p className="font-display text-[18px] font-normal leading-tight text-[#0B1420]">
              Good morning, Amit
            </p>
            <p className="mt-0.5 text-[11px] text-slate-500">
              What would you like to do?
            </p>
          </div>
          <Image src="/images/v2/broker-3.webp" alt="" width={96} height={96} className="h-9 w-9 rounded-full object-cover" />
        </div>

        {/* Real StartScreenView Navy Photo Hero Card */}
        <div className="relative overflow-hidden rounded-2xl p-4 text-white">
          <Image src="/images/v2/listing-tower.webp" alt="" fill sizes="340px" className="object-cover" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0B1420]/90 via-[#0B1420]/45 to-[#0B1420]/10" />
          <div className="relative flex items-end justify-between gap-2 pt-9">
            <div>
              <p className="font-display text-[16px] font-normal leading-tight">
                Marketplace
              </p>
              <p className="mt-1 text-[10.5px] leading-snug text-slate-300">
                Browse verified listings &amp; active broker requirements
              </p>
            </div>
            <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-[#10192E]">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
        </div>

        {/* Dual Action Buttons */}
        <div className="grid grid-cols-2 gap-2.5">
          <div className="flex items-center gap-1.5 rounded-xl bg-[#C89233] px-3 py-3 text-white">
            <Plus className="h-3.5 w-3.5 shrink-0" />
            <span className="text-[11px] font-normal leading-tight">
              List a<br />Property
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-xl border border-[#C89233]/45 bg-white px-3 py-3 text-[#B88228]">
            <Plus className="h-3.5 w-3.5 shrink-0" />
            <span className="text-[11px] font-normal leading-tight">
              Post a<br />Requirement
            </span>
          </div>
        </div>

        {/* Your Workspace Menu */}
        <div>
          <p className="mb-2 text-[9px] font-normal uppercase tracking-[0.12em] text-slate-400">
            Your Workspace
          </p>
          <div className="divide-y divide-slate-100 overflow-hidden rounded-2xl border border-slate-200/80 bg-white">
            {workspaceItems.map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="flex items-center justify-between px-3 py-2.5"
              >
                <div className="flex items-center gap-2.5">
                  <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FAF3E3] text-[#B88228]">
                    <Icon className="h-3.5 w-3.5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-medium text-[#0B1420]">
                      {title}
                    </p>
                    <p className="text-[9px] text-slate-500">{desc}</p>
                  </div>
                </div>
                <ChevronRight className="h-3.5 w-3.5 text-slate-400" />
              </div>
            ))}
          </div>
        </div>
      </div>
      <MobileBottomNav />
    </>
  );
}

/**
 * Real brokwise-app Marketplace Feed (MarketplaceHeader + PropertyCard)
 */
export function RealMarketplaceScreen() {
  return (
    <>
      <div className="min-h-0 overflow-hidden space-y-2.5 px-3.5 pb-2.5 pt-1.5">
        {/* Airbnb-style search pill */}
        <div className="flex items-center justify-between rounded-full border border-slate-200 bg-white px-3.5 py-2.5 shadow-xs">
          <div className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5 text-[#0B1420]" />
            <span className="text-[10.5px] font-medium text-[#0B1420]">
              Jaipur · Residential
            </span>
          </div>
          <SlidersHorizontal className="h-3.5 w-3.5 text-slate-500" />
        </div>

        {/* Properties / Enquiries Segmented Switcher */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-200/80 p-1 text-center text-[10px]">
          <div className="rounded-lg bg-white py-1.5 font-normal text-[#0B1420] shadow-xs">
            Properties (5.8k)
          </div>
          <div className="py-1.5 font-medium text-slate-500">
            Enquiries (2.4k)
          </div>
        </div>

        {/* Real PropertyCard 1 */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2.5">
          <div className="relative h-[90px] overflow-hidden rounded-xl p-3 text-white">
            <Image src="/images/v2/listing-living.webp" alt="" fill sizes="340px" className="object-cover" />
            <div className="absolute inset-0 bg-gradient-to-t from-[#0B1420]/75 via-transparent to-transparent" />
            <span className="relative inline-block rounded-full bg-v2-gold px-2 py-0.5 text-[8px] font-normal text-[#0B1420]">
              SALE · 30-DAY VERIFIED
            </span>
            <p className="absolute bottom-2.5 left-3 font-display text-[16px] font-normal">
              ₹ 2.85 Cr
            </p>
          </div>
          <div className="mt-2.5 space-y-0.5">
            <p className="font-display text-[12px] font-normal text-[#0B1420]">
              4 BHK Flat · Vaishali Nagar
            </p>
            <p className="text-[10px] text-slate-500">
              2,650 sq.ft · ₹10.7K/sq.ft · Jaipur
            </p>
          </div>
        </div>

        {/* Compact rows, as the app shows them in list view */}
        {[
          { photo: "plot", price: "₹ 4.90 Cr", title: "Corner Plot", place: "C-Scheme, Jaipur" },
          { photo: "bedroom", price: "₹ 1.95 Cr", title: "3 BHK Ready Floor", place: "Mansarovar, Jaipur" },
        ].map((l) => (
          <div key={l.title} className="flex gap-3 rounded-2xl border border-slate-200/80 bg-white p-2">
            <div className="relative h-[48px] w-[62px] shrink-0 overflow-hidden rounded-xl">
              <Image src={`/images/v2/listing-${l.photo}.webp`} alt="" fill sizes="160px" className="object-cover" />
            </div>
            <div className="min-w-0 flex-1 py-0.5">
              <p className="font-display text-[12.5px] leading-tight text-[#0B1420]">{l.price}</p>
              <p className="mt-0.5 text-[10.5px] font-medium text-[#0B1420]">{l.title}</p>
              <p className="truncate text-[9.5px] text-slate-500">{l.place}</p>
            </div>
            <Bookmark className="mr-1 mt-1 h-3.5 w-3.5 shrink-0 text-slate-400" />
          </div>
        ))}
      </div>
      <MobileBottomNav />
    </>
  );
}

/**
 * Real brokwise-app CreationStart screen with updated 5-item "What you'll need" checklist
 */
export function RealCreationStartScreen() {
  const checklist = [
    "Preferred city and localities",
    "Property category, type and size",
    "Minimum and maximum budget",
    "Facing, road width or society",
    "Additional client notes or urgency",
  ];

  return (
    <>
      <div className="min-h-0 overflow-hidden space-y-3 px-3.5 pb-2 pt-1">
        <div className="flex items-center gap-2">
          <ArrowLeft className="h-3.5 w-3.5 text-[#0B1420]" />
          <span className="font-display text-[14px] font-normal text-[#0B1420]">
            Post a Requirement
          </span>
        </div>

        <p className="font-display text-[12px] font-medium text-[#0B1420]">
          What does your client want to do?
        </p>

        {/* To buy & To rent options */}
        <div className="space-y-2.5">
          {[
            {
              icon: Home,
              title: "To buy",
              hint: "Set a purchase budget and preferred locations.",
            },
            {
              icon: KeyRound,
              title: "To rent",
              hint: "Set a monthly budget and rental preferences.",
            },
          ].map(({ icon: Icon, title, hint }) => (
            <div
              key={title}
              className="flex items-center gap-2.5 rounded-xl border border-slate-200 bg-white p-3"
            >
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#FAF3E3] text-[#B88228]">
                <Icon className="h-4 w-4" />
              </span>
              <div className="min-w-0 flex-1">
                <p className="font-display text-[11.5px] font-medium text-[#0B1420]">
                  {title}
                </p>
                <p className="text-[9px] leading-snug text-slate-500">{hint}</p>
              </div>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            </div>
          ))}
        </div>

        <p className="text-[10px] font-medium text-[#B88228]">
          View existing requirements →
        </p>

        {/* Updated dark navy "What you'll need" card */}
        <div className="rounded-2xl bg-[#101C30] p-3.5 text-white">
          <p className="font-display text-[12px] font-medium">
            What you&apos;ll need
          </p>
          <ul className="mt-2.5 space-y-2">
            {checklist.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-[9.5px] leading-snug text-slate-200"
              >
                <Check className="mt-0.5 h-3 w-3 shrink-0 text-amber-300" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
      <MobileBottomNav active="Menu" />
    </>
  );
}

/**
 * Real brokwise-app Proposal & Contact Protection Gate screen
 */
export function RealProposalShieldScreen() {
  return (
    <>
      <div className="min-h-0 overflow-hidden space-y-3.5 px-4 pb-3 pt-2 text-white">
        <div className="flex items-center justify-between">
          <span className="font-display text-[13.5px] font-normal">
            Requirement #BW-2491
          </span>
          <span className="rounded-full bg-v2-gold/20 px-2.5 py-0.5 text-[8.5px] font-normal text-v2-gold">
            URGENT
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#15263C] p-3.5">
          <p className="font-display text-[12.5px] font-normal">
            3 BHK Flat · Malviya Nagar, Jaipur
          </p>
          <p className="mt-1 text-[10.5px] text-v2-gold">
            Budget: ₹1.2 Cr – ₹1.6 Cr · Direct Buyer
          </p>
          <p className="mt-1 text-[9.5px] text-slate-400">
            Posted 14 mins ago · 8 Verified Proposals
          </p>
        </div>

        {/* Contact Shield */}
        <div className="rounded-2xl border border-v2-gold/45 bg-v2-gold/10 p-3.5 text-center">
          <div className="inline-flex items-center gap-1 text-[9px] font-normal uppercase tracking-wider text-v2-gold">
            <Lock className="h-3 w-3" />
            Contact Protected
          </div>
          <p className="mt-1.5 font-display text-[17px] font-normal tracking-wider">
            +91 ••••• ••522
          </p>
          <p className="mt-0.5 text-[9.5px] text-slate-300">
            Shared only when you tap Approve
          </p>
        </div>

        {/* Incoming Proposal 1 */}
        <div className="space-y-2.5 rounded-2xl border border-emerald-400/35 bg-[#15263C] p-3.5">
          <div>
            <p className="font-display text-[12px] font-medium">
              Sandeep Yadav · Aadhaar Verified ✓
            </p>
            <p className="mt-0.5 text-[10px] text-slate-300">
              Matched 3 BHK Park Facing · ₹1.45 Cr
            </p>
          </div>
          <div className="flex gap-2">
            <div className="rounded-full bg-[#0B1522] px-3.5 py-2 text-[10px] font-medium text-slate-400">
              Decline
            </div>
            <div className="flex-1 rounded-full bg-v2-gold py-2 text-center text-[10px] font-normal text-[#0B1420]">
              Approve Contact
            </div>
          </div>
        </div>

        {/* Incoming Proposal 2 preview */}
        <div className="rounded-2xl border border-white/10 bg-[#112034] p-3">
          <p className="font-display text-[11px] font-medium text-white/90">
            Priya Verma · Aadhaar Verified ✓
          </p>
          <p className="mt-0.5 text-[9.5px] text-slate-400">
            3 BHK Ready Flat · ₹1.38 Cr · View proposal →
          </p>
        </div>
      </div>
      <MobileBottomNav active="Menu" dark />
    </>
  );
}

