import { useState } from "react";
import Image from "next/image";
import {
  ArrowLeft,
  BadgeCheck,
  Bath,
  BedDouble,
  Bell,
  Bookmark,
  Building2,
  Camera,
  Check,
  Compass,
  Home,
  KeyRound,
  Layers,
  List,
  LocateFixed,
  Lock,
  Map as MapIcon,
  MapPin,
  Maximize,
  Phone,
  Search,
  Share2,
  SlidersHorizontal,
  Sparkles,
} from "lucide-react";
import gsap from "gsap";
import { cn } from "@/lib/utils";
import { MobileBottomNav } from "./MobileScreens";

/*
 * The five app screens of "How it Works", each acting out its step.
 *
 * A screen is plain markup plus a `build` that returns a GSAP timeline over it. Steps.tsx fits
 * every timeline into its step's share of the scroll, so build timings only matter relative to
 * each other. Parts are found by data-d="name". Each property gets one fromTo (its start state)
 * and then only .to calls, so the timeline also rewinds cleanly.
 *
 * All sizes are in em: one em is set from the phone's width (.v2-demo), so a screen is the same
 * picture on every phone size. It is about 27em wide and 51em tall.
 */

type Q = (name: string) => HTMLElement[];

/** A finger press on `name`: its ring (see Tap) pulses while the element dips. */
function press(tl: gsap.core.Timeline, q: Q, name: string, at: number) {
  tl.to(q(name), { scale: 0.95, duration: 0.25, yoyo: true, repeat: 1, ease: "power1.inOut" }, at).fromTo(
    q(`${name}-tap`),
    { scale: 0.4, opacity: 0 },
    { keyframes: [{ scale: 1, opacity: 1, duration: 0.25 }, { scale: 1.7, opacity: 0, duration: 0.35 }] },
    at,
  );
}

/** Fade and lift something into place. */
const show = (tl: gsap.core.Timeline, els: HTMLElement[], at: number, vars: gsap.TweenVars = {}) =>
  tl.fromTo(els, { opacity: 0, y: "1.4em" }, { opacity: 1, y: 0, duration: 0.5, ease: "power2.out", ...vars }, at);

function Tap({ of }: { of: string }) {
  return (
    <span
      data-d={`${of}-tap`}
      className="pointer-events-none absolute left-1/2 top-1/2 z-10 -ml-[1.6em] -mt-[1.6em] h-[3.2em] w-[3.2em] rounded-full border-[0.2em] border-v2-gold bg-v2-gold/30 opacity-0"
    />
  );
}

/** A listing photo (public/images/v2/listing-*.webp). Size it through className. */
function Photo({ name, className }: { name: string; className?: string }) {
  return (
    <span className={cn("relative block overflow-hidden bg-slate-200", className)}>
      <Image src={`/images/v2/listing-${name}.webp`} alt="" fill sizes="340px" className="object-cover" />
    </span>
  );
}

const Avatar = ({ n, className }: { n: 1 | 2 | 3; className?: string }) => (
  <Image src={`/images/v2/broker-${n}.webp`} alt="" width={96} height={96} className={cn("shrink-0 rounded-full object-cover", className)} />
);

const Title = ({ children }: { children: React.ReactNode }) => (
  <p className="flex items-center gap-[0.5em] font-display text-[1.65em] leading-tight text-v2-ink">
    <ArrowLeft className="h-[0.85em] w-[0.85em]" strokeWidth={1.8} /> {children}
  </p>
);
const Label = ({ children }: { children: React.ReactNode }) => <p className="mb-[0.6em] text-[0.95em] text-slate-500">{children}</p>;

const card = "rounded-[1.4em] border border-slate-200/80 bg-white shadow-[0_0.4em_1.4em_-0.8em_rgba(11,20,32,0.25)]";
const goldBtn = "relative flex items-center justify-center rounded-full bg-v2-gold py-[1em] text-[1.1em] font-medium text-v2-ink";
/** The dark panel that ends a story. */
const sheet = "absolute inset-x-[0.8em] bottom-[0.8em] rounded-[2em] bg-[#101C30] p-[1.6em] text-white shadow-[0_-1em_3em_-1em_rgba(11,20,32,0.5)]";
const roundBtn = "flex h-[2.7em] w-[2.7em] items-center justify-center rounded-full bg-white/95 text-v2-ink shadow-sm";

/** Beds, baths and size with their icons. */
const Specs = ({ specs, className }: { specs: readonly Spec[]; className?: string }) => (
  <span className={cn("flex items-center gap-[1.1em] text-slate-600", className)}>
    {specs.map((s, i) => (
      <span key={i} className="flex items-center gap-[0.35em] whitespace-nowrap">
        <s.icon className="h-[1.2em] w-[1.2em] text-slate-400" /> {s.t}
      </span>
    ))}
  </span>
);
type Spec = { icon: React.ElementType; t: string };

const Verified = ({ className }: { className?: string }) => (
  <span className={cn("inline-flex items-center gap-[0.3em] rounded-full bg-white/95 px-[0.7em] py-[0.35em] text-[0.85em] font-medium text-v2-green", className)}>
    <BadgeCheck className="h-[1.2em] w-[1.2em]" /> Verified
  </span>
);

/* ── 1. Get verified ─────────────────────────────────────────── */

const CHECKS = [
  { icon: Phone, name: "Mobile number", note: "+91 98••• ••210" },
  { icon: BadgeCheck, name: "Aadhaar", note: "Checked through DigiLocker" },
  { icon: Building2, name: "Business details", note: "Mehta Realty, Jaipur" },
];

function VerifyScreen() {
  return (
    <div className="h-full overflow-hidden px-[1.4em] pt-[0.8em]">
      <Title>Verify your account</Title>
      <p className="mt-[0.3em] text-[1.05em] text-slate-500">Only verified brokers can join.</p>

      <div className={cn(card, "mt-[1.3em] p-[1.2em]")}>
        <div className="flex items-center gap-[1em]">
          <span className="relative">
            <Avatar n={3} className="h-[4.6em] w-[4.6em]" />
            <span data-d="badge" className="absolute -bottom-[0.2em] -right-[0.2em] flex h-[1.9em] w-[1.9em] items-center justify-center rounded-full border-[0.2em] border-white bg-v2-green text-white">
              <Check className="h-[1em] w-[1em]" strokeWidth={3.5} />
            </span>
          </span>
          <div>
            <p className="font-display text-[1.35em] leading-tight text-v2-ink">Amit Mehta</p>
            <p className="mt-[0.2em] text-[1em] text-slate-500">Real estate broker, Jaipur</p>
          </div>
        </div>
        <div className="mt-[1.2em] h-[0.5em] overflow-hidden rounded-full bg-slate-100">
          <div data-d="bar" className="h-full origin-left rounded-full bg-v2-gold" />
        </div>
      </div>

      <div className={cn(card, "mt-[1em] divide-y divide-slate-100 px-[1.2em]")}>
        {CHECKS.map((c) => (
          <div key={c.name} className="flex items-center gap-[1em] py-[1.15em]">
            <span className="flex h-[3em] w-[3em] shrink-0 items-center justify-center rounded-[0.9em] bg-[#FAF3E3] text-[#B88228]">
              <c.icon className="h-[1.5em] w-[1.5em]" />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[1.12em] font-medium text-v2-ink">{c.name}</span>
              <span className="block text-[0.95em] text-slate-500">{c.note}</span>
            </span>
            <span className="relative h-[1.9em] w-[1.9em] shrink-0 rounded-full border-[0.15em] border-slate-200">
              <span data-d="tick" className="absolute -inset-[0.15em] flex items-center justify-center rounded-full bg-v2-green text-white">
                <Check className="h-[1.1em] w-[1.1em]" strokeWidth={3} />
              </span>
            </span>
          </div>
        ))}
      </div>

      <div data-d="done" className={cn(sheet, "text-center")}>
        <span data-d="seal" className="mx-auto flex h-[4.4em] w-[4.4em] items-center justify-center rounded-full bg-v2-gold text-v2-ink">
          <BadgeCheck className="h-[2.4em] w-[2.4em]" />
        </span>
        <p className="mt-[0.6em] font-display text-[1.5em]">You are verified</p>
        <p className="mt-[0.2em] text-[1.05em] text-white/65">Welcome to the network, Amit.</p>
        <div className={cn(goldBtn, "mt-[1.1em]")}>Open the marketplace</div>
      </div>
    </div>
  );
}

function buildVerify(q: Q) {
  const tl = gsap.timeline();
  tl.fromTo(q("bar"), { scaleX: 0.05 }, { scaleX: 1, duration: 2.1, ease: "none" }, 0);
  tl.fromTo(q("tick"), { scale: 0 }, { scale: 1, duration: 0.45, stagger: 0.7, ease: "back.out(2)" }, 0.25);
  tl.fromTo(q("badge"), { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(2.5)" }, 2.1);
  tl.fromTo(q("done"), { yPercent: 115 }, { yPercent: 0, duration: 0.6, ease: "power3.out" }, 2.4);
  tl.fromTo(q("seal"), { scale: 0.3, rotation: -40 }, { scale: 1, rotation: 0, duration: 0.7, ease: "back.out(1.8)" }, 2.6);
  return tl;
}

/* ── 2. Search the Marketplace ───────────────────────────────── */

const LISTINGS = [
  {
    photo: "tower", price: "₹2.85 Cr", rate: "₹10.7K/sq.ft", name: "4 BHK Flat", place: "Vaishali Nagar, Jaipur", n: 2, broker: "Priya Verma",
    specs: [{ icon: BedDouble, t: "4" }, { icon: Bath, t: "4" }, { icon: Maximize, t: "2,650 sq.ft" }],
  },
  {
    photo: "parkside", price: "₹1.45 Cr", rate: "₹8.8K/sq.ft", name: "3 BHK Park Facing", place: "Malviya Nagar, Jaipur", n: 1, broker: "Sandeep Yadav",
    specs: [{ icon: BedDouble, t: "3" }, { icon: Bath, t: "3" }, { icon: Maximize, t: "1,650 sq.ft" }],
  },
  {
    photo: "plot", price: "₹4.90 Cr", rate: "₹98K/sq.yd", name: "Corner Plot", place: "C-Scheme, Jaipur", n: 3, broker: "Mehul Patel",
    specs: [{ icon: Maximize, t: "500 sq.yd" }, { icon: Compass, t: "East facing" }],
  },
] as const;

/** Where each pin's tip touches the map. */
const PINS = [
  { price: "₹2.8 Cr", at: "left-[26%] top-[32%]" },
  { price: "₹95 L", at: "left-[66%] top-[27%]" },
  { price: "₹4.9 Cr", at: "left-[68%] top-[50%]" },
  { price: "₹1.1 Cr", at: "left-[24%] top-[48%]" },
];
const CLUSTERS = [
  { count: 6, at: "left-[45%] top-[21%]" },
  { count: 4, at: "left-[35%] top-[57%]" },
];

const MAPBOX_TOKEN = process.env.NEXT_PUBLIC_MAPBOX_ACCESS_TOKEN;
/** Malviya Nagar, Jaipur, with its park where the 3 BHK pin stands. Same Mapbox style as the app's own map. */
const MAP_URL = `https://api.mapbox.com/styles/v1/mapbox/streets-v12/static/75.818,26.8511,14.2/400x560@2x?logo=false&attribution=false&access_token=${MAPBOX_TOKEN}`;

/** A still Mapbox map: a live one per phone would cost a WebGL canvas. Drawn streets stand in when it cannot load. */
function RealMap() {
  const [failed, setFailed] = useState(!MAPBOX_TOKEN);
  if (failed) return <StreetMap />;
  return <Image src={MAP_URL} alt="" fill unoptimized onError={() => setFailed(true)} className="bg-[#EBE5E3] object-cover" />;
}

/** Mapbox requires its logo and credits on the map; the image leaves them out because zooming would crop them. */
const MapCredit = ({ className }: { className?: string }) => (
  <span className={cn("absolute inset-x-[0.8em] flex items-end justify-between", className)}>
    <Image src="/images/v2/mapbox-logo.svg" alt="" width={88} height={23} unoptimized className="h-[1.5em] w-auto" />
    <span className="rounded-[0.3em] bg-white/70 px-[0.4em] text-[0.68em] text-slate-700">© Mapbox © OpenStreetMap</span>
  </span>
);

/** A price bubble whose tip sits on its point of the map, like the app's pins. */
function Pin({ d, at, picked, children }: { d: string; at: string; picked?: boolean; children: React.ReactNode }) {
  return (
    <span className={cn("absolute -translate-x-1/2 -translate-y-full", picked && "z-10", at)}>
      <span data-d={d} className="relative flex origin-bottom flex-col items-center">
        <span
          className={cn(
            "whitespace-nowrap rounded-full border-[0.15em] px-[0.75em] py-[0.35em] font-medium shadow-[0_0.3em_0.9em_rgba(11,20,32,0.3)]",
            picked ? "border-v2-gold bg-v2-ink text-[1.4em] text-white" : "border-white bg-white text-[1.2em] text-v2-ink",
          )}
        >
          {children}
        </span>
        <span className={cn("-mt-[0.1em] border-x-[0.5em] border-t-[0.55em] border-x-transparent", picked ? "border-t-v2-gold" : "border-t-white")} />
        {picked && <Tap of={d} />}
      </span>
    </span>
  );
}

/** A made-up neighbourhood in the colours of a street map. */
function StreetMap() {
  const roads = "M-10 92 280 138M-10 222l290 30M70-10l-20 420M172-10l20 420";
  const lanes = "M-10 42l290 30M-10 156l290 38M-10 286l290 26M-10 340l290 20M120-10v420M228 110l10 300M22-10l-10 420M96-10l-14 420M150-10l6 420";
  return (
    <svg viewBox="0 0 270 400" preserveAspectRatio="xMidYMid slice" className="h-full w-full" fill="none">
      <rect width="270" height="400" fill="#F2EFE9" />
      <path d="M76 100 116 106 115 150 74 145zM198 150 224 154 228 186 200 182zM124 262 152 265 155 298 124 295zM30 20l34 4-2 50-34-6z" fill="#E7E1D6" />
      <path d="M-10 250 56 258 50 335-10 330z" fill="#CBE6C4" />
      <path d="M124 166 150 170 152 214 124 210z" fill="#CBE6C4" />
      <path d="M192-10h90v84q-62 8-88-34z" fill="#AAD3EA" />
      <path d={lanes} stroke="#E3DCCF" strokeWidth="5" />
      <path d={lanes} stroke="#fff" strokeWidth="3.6" />
      <path d={roads} stroke="#EBCB8B" strokeWidth="10" />
      <path d={roads} stroke="#FCE9B8" strokeWidth="7.5" />
      <g fill="#8A8578" fontSize="7" fontFamily="inherit">
        <text x="6" y="300" fill="#5C8A55">City Park</text>
        <text x="100" y="246">Malviya Nagar</text>
        <text x="212" y="30" fill="#4F88A6">Lake</text>
      </g>
    </svg>
  );
}

function MarketplaceScreen() {
  return (
    <div className="flex h-full flex-col">
      <div className="relative z-10 space-y-[0.9em] bg-[#F8F8F7] px-[1.4em] pb-[1em] pt-[0.5em]">
        <div className={cn(card, "flex items-center gap-[0.8em] !rounded-full py-[0.7em] pl-[1.2em] pr-[0.7em]")}>
          <Search className="h-[1.4em] w-[1.4em] text-v2-ink" />
          <span className="flex-1">
            <span className="block text-[1.08em] font-medium leading-tight text-v2-ink">Jaipur</span>
            <span className="block text-[0.9em] text-slate-500">Residential, for sale</span>
          </span>
          <span className="flex h-[2.5em] w-[2.5em] items-center justify-center rounded-full border border-slate-200 text-v2-ink">
            <SlidersHorizontal className="h-[1.2em] w-[1.2em]" />
          </span>
        </div>
        <div className="relative grid grid-cols-2 rounded-full bg-slate-200/70 p-[0.3em] text-center text-[1.02em]">
          <span data-d="thumb" className="absolute inset-y-[0.3em] left-[0.3em] w-[calc(50%-0.3em)] rounded-full bg-white shadow-sm" />
          <span className="relative flex items-center justify-center gap-[0.4em] py-[0.6em] text-v2-ink">
            <List className="h-[1.1em] w-[1.1em]" /> List View
          </span>
          <span data-d="mapbtn" className="relative flex items-center justify-center gap-[0.4em] py-[0.6em] text-v2-ink">
            <MapIcon className="h-[1.1em] w-[1.1em]" /> Map View
            <Tap of="mapbtn" />
          </span>
        </div>
      </div>

      <div className="relative min-h-0 flex-1 overflow-hidden">
        <div data-d="list" className="space-y-[1.1em] px-[1.4em]">
          {LISTINGS.map((l) => (
            <div key={l.name} className={cn(card, "overflow-hidden")}>
              <div className="relative">
                <Photo name={l.photo} className="h-[14em] w-full" />
                <Verified className="absolute left-[0.9em] top-[0.9em]" />
                <span className={cn(roundBtn, "absolute right-[0.8em] top-[0.8em]")}>
                  <Bookmark className="h-[1.2em] w-[1.2em]" />
                </span>
                <span className="absolute inset-x-0 bottom-[0.8em] flex justify-center gap-[0.35em]">
                  {[0, 1, 2, 3].map((i) => (
                    <span key={i} className={cn("h-[0.45em] w-[0.45em] rounded-full", i ? "bg-white/55" : "bg-white")} />
                  ))}
                </span>
              </div>
              <div className="p-[1.1em]">
                <div className="flex items-baseline justify-between">
                  <span className="font-display text-[1.45em] leading-none text-v2-ink">{l.price}</span>
                  <span className="text-[0.9em] text-slate-500">{l.rate}</span>
                </div>
                <p className="mt-[0.5em] text-[1.1em] font-medium text-v2-ink">{l.name}</p>
                <p className="text-[0.98em] text-slate-500">{l.place}</p>
                <Specs specs={l.specs} className="mt-[0.6em] text-[0.95em]" />
                <p className="mt-[0.8em] flex items-center gap-[0.5em] border-t border-slate-100 pt-[0.8em] text-[0.95em] text-slate-600">
                  <Avatar n={l.n} className="h-[1.9em] w-[1.9em]" /> {l.broker}
                  <BadgeCheck className="h-[1.1em] w-[1.1em] text-v2-green" />
                </p>
              </div>
            </div>
          ))}
        </div>

        <div data-d="map" className="absolute inset-0 overflow-hidden">
          <div data-d="zoom" className="absolute inset-0 origin-[46%_40%]">
            <RealMap />
            {CLUSTERS.map((c) => (
              <span key={c.count} className={cn("absolute -translate-x-1/2 -translate-y-1/2", c.at)}>
                <span data-d="pin" className="flex h-[2.8em] w-[2.8em] items-center justify-center rounded-full border-[0.25em] border-white bg-v2-gold font-medium text-v2-ink shadow-[0_0.3em_0.9em_rgba(11,20,32,0.3)]">
                  {c.count}
                </span>
              </span>
            ))}
            {PINS.map((p) => (
              <Pin key={p.price} d="pin" at={p.at}>{p.price}</Pin>
            ))}
            <Pin d="pick" at="left-[46%] top-[40%]" picked>₹1.45 Cr</Pin>
          </div>
          <span className="absolute left-[1em] top-[1em] rounded-full bg-white px-[1em] py-[0.5em] text-[0.95em] font-medium text-v2-ink shadow-md">15 homes here</span>
          <div className="absolute right-[1em] top-[1em] divide-y divide-slate-200 rounded-[1em] bg-white text-v2-ink shadow-md">
            {[Layers, LocateFixed].map((Icon, i) => (
              <span key={i} className="flex h-[2.9em] w-[2.9em] items-center justify-center">
                <Icon className="h-[1.4em] w-[1.4em]" strokeWidth={1.8} />
              </span>
            ))}
          </div>
          <MapCredit className="bottom-[11.3em]" />
          <div data-d="sheet" className={cn(card, "absolute inset-x-[0.8em] bottom-[0.8em] flex gap-[1em] !rounded-[1.6em] p-[0.7em]")}>
            <div className="relative shrink-0">
              <Photo name="parkside" className="h-[8.6em] w-[9em] rounded-[1.1em]" />
              <span className="absolute bottom-[0.5em] left-[0.5em] rounded-full bg-v2-ink/75 px-[0.6em] py-[0.15em] text-[0.8em] text-white">1 / 8</span>
            </div>
            <div className="min-w-0 flex-1 py-[0.2em] pr-[0.3em]">
              <div className="flex items-start justify-between">
                <span className="font-display text-[1.4em] leading-tight text-v2-ink">₹1.45 Cr</span>
                <Bookmark className="h-[1.4em] w-[1.4em] fill-v2-gold text-v2-gold" />
              </div>
              <p className="mt-[0.1em] text-[1.05em] font-medium text-v2-ink">3 BHK Park Facing</p>
              <Specs specs={LISTINGS[1].specs} className="mt-[0.3em] !gap-[0.8em] text-[0.88em]" />
              <p className="mt-[0.6em] flex items-center gap-[0.4em] border-t border-slate-100 pt-[0.5em] text-[0.9em] text-slate-600">
                <Avatar n={1} className="h-[1.7em] w-[1.7em]" /> Sandeep Yadav
                <BadgeCheck className="h-[1.1em] w-[1.1em] text-v2-green" />
              </p>
            </div>
          </div>
        </div>
      </div>
      <MobileBottomNav />
    </div>
  );
}

function buildMarketplace(q: Q) {
  const tl = gsap.timeline();
  tl.fromTo(q("list"), { y: 0 }, { y: "-27em", duration: 1.6, ease: "sine.inOut" }, 0);
  press(tl, q, "mapbtn", 1.6);
  tl.fromTo(q("thumb"), { xPercent: 0 }, { xPercent: 100, duration: 0.4, ease: "power2.inOut" }, 1.9);
  tl.fromTo(q("map"), { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.4 }, 1.9);
  tl.fromTo([...q("pin"), ...q("pick")], { scale: 0 }, { scale: 1, duration: 0.35, stagger: 0.05, ease: "back.out(2)" }, 2.1);
  tl.fromTo(q("zoom"), { scale: 1 }, { scale: 1.35, duration: 1, ease: "sine.inOut" }, 2.8);
  // pins keep their size while the map under them grows, as on a real map
  tl.to([...q("pin"), ...q("pick")], { scale: 1 / 1.35, duration: 1, ease: "sine.inOut" }, 2.8);
  tl.to(q("pick"), { scale: 0.84, duration: 0.25, ease: "power2.out" }, 3.85);
  tl.fromTo(q("pick-tap"), { scale: 0.4, opacity: 0 }, { keyframes: [{ scale: 1, opacity: 1, duration: 0.25 }, { scale: 1.7, opacity: 0, duration: 0.35 }] }, 3.8);
  tl.fromTo(q("sheet"), { yPercent: 130 }, { yPercent: 0, duration: 0.5, ease: "power3.out" }, 4);
  return tl;
}

/* ── 3. Post a Requirement ───────────────────────────────────── */

const PROPOSALS = [
  { n: 1, photo: "parkside", name: "Sandeep Yadav", title: "3 BHK Park Facing", price: "₹1.45 Cr", match: "96%" },
  { n: 2, photo: "living", name: "Priya Verma", title: "3 BHK Ready Flat", price: "₹1.38 Cr", match: "91%" },
  { n: 3, photo: "tower", name: "Mehul Patel", title: "3 BHK High Floor", price: "₹1.52 Cr", match: "88%" },
] as const;

function RequirementScreen() {
  return (
    <div className="h-full overflow-hidden px-[1.4em] pt-[0.8em]">
      <Title>Post a Requirement</Title>
      <p className="mt-[0.3em] text-[1.05em] text-slate-500">What does your client need?</p>
      <div className="mt-[1.2em] grid grid-cols-2 gap-[0.8em]">
        {[
          { id: "buy", icon: Home, name: "To buy" },
          { id: "rent", icon: KeyRound, name: "To rent" },
        ].map((o) => (
          <div key={o.id} data-d={o.id} className={cn(card, "relative p-[1.1em]")}>
            {o.id === "buy" && <span data-d="buy-on" className="absolute -inset-px rounded-[1.4em] border-[0.15em] border-v2-gold bg-v2-gold/10" />}
            <o.icon className="relative h-[1.7em] w-[1.7em] text-[#B88228]" />
            <p className="relative mt-[0.5em] text-[1.12em] font-medium text-v2-ink">{o.name}</p>
            {o.id === "buy" && <Tap of="buy" />}
          </div>
        ))}
      </div>

      <div className={cn(card, "mt-[1em] space-y-[1.4em] p-[1.2em]")}>
        <div>
          <Label>Where</Label>
          <div className="flex h-[3.2em] items-center gap-[0.6em] rounded-[1em] bg-slate-100/80 px-[1em] text-v2-ink">
            <MapPin className="h-[1.3em] w-[1.3em] shrink-0 text-[#B88228]" />
            <span data-d="typed" className="text-[1.08em]">Malviya Nagar, Jaipur</span>
          </div>
        </div>
        <div>
          <Label>Size</Label>
          <div className="grid grid-cols-3 gap-[0.6em] text-center text-[1.02em] text-v2-ink">
            {["2 BHK", "3 BHK", "4 BHK"].map((s) => (
              <span key={s} className="relative overflow-hidden rounded-full border border-slate-200 py-[0.65em]">
                {s}
                {s === "3 BHK" && <span data-d="size-on" className="absolute -inset-px flex items-center justify-center rounded-full bg-v2-ink text-white">{s}</span>}
              </span>
            ))}
          </div>
        </div>
        <div>
          <div className="flex items-baseline justify-between">
            <Label>Budget</Label>
            <p data-d="budget-text" className="text-[1.08em] font-medium text-v2-ink">₹1.2 Cr to ₹1.6 Cr</p>
          </div>
          <div className="mb-[0.5em] h-[0.5em] overflow-hidden rounded-full bg-slate-200">
            <div data-d="budget" className="h-full w-[72%] origin-left rounded-full bg-v2-gold" />
          </div>
        </div>
        <div>
          <Label>Must have</Label>
          <div className="flex gap-[0.6em] text-[1em] text-[#8A611A]">
            {["Park facing", "Ready to move"].map((s) => (
              <span key={s} data-d="need" className="rounded-full bg-[#FAF3E3] px-[1em] py-[0.55em]">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div data-d="post" className={cn(goldBtn, "mt-[1.3em]")}>
        Post Requirement
        <Tap of="post" />
      </div>
      <p className="mt-[1.1em] flex items-center justify-center gap-[0.5em] text-[1em] text-slate-500">
        <Bell className="h-[1.2em] w-[1.2em] text-[#B88228]" /> Matching brokers are notified
      </p>

      <div data-d="live" className="absolute inset-0 bg-[#F8F8F7] px-[1.4em] pt-[0.8em]">
        <div className="rounded-[1.6em] bg-[#101C30] p-[1.3em] text-white">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-[0.4em] rounded-full bg-emerald-500/20 px-[0.8em] py-[0.3em] text-[0.92em] text-emerald-300">
              <span className="h-[0.5em] w-[0.5em] rounded-full bg-emerald-400" /> Live
            </span>
            <Bell className="h-[1.4em] w-[1.4em] text-v2-gold" />
          </div>
          <p className="mt-[0.6em] font-display text-[1.4em]">3 BHK in Malviya Nagar</p>
          <p className="mt-[0.1em] text-[1.05em] text-v2-gold">₹1.2 Cr to ₹1.6 Cr</p>
          <div className="mt-[0.9em] flex gap-[0.5em] text-[0.9em] text-white/80">
            {["Park facing", "Ready to move"].map((t) => (
              <span key={t} className="rounded-full bg-white/10 px-[0.9em] py-[0.35em]">{t}</span>
            ))}
          </div>
        </div>
        <p className="mb-[0.8em] mt-[1.1em] flex items-center gap-[0.5em] text-[1.1em] font-medium text-v2-ink">
          Proposals from brokers
          <span className="flex h-[1.6em] w-[1.6em] items-center justify-center rounded-full bg-v2-gold text-[0.85em]">{PROPOSALS.length}</span>
        </p>
        <div className="space-y-[0.8em]">
          {PROPOSALS.map((p, i) => (
            <div key={p.name} data-d="proposal" className={cn(card, "p-[0.7em]", i === 0 && "border-v2-gold")}>
              <div className="flex gap-[1em]">
                <Photo name={p.photo} className="h-[6.6em] w-[7em] shrink-0 rounded-[1em]" />
                <div className="min-w-0 flex-1 py-[0.2em]">
                  <div className="flex items-center justify-between">
                    <span className="font-display text-[1.25em] leading-tight text-v2-ink">{p.price}</span>
                    <span className="flex items-center gap-[0.25em] rounded-full bg-v2-green/10 px-[0.6em] py-[0.2em] text-[0.85em] font-medium text-v2-green">
                      <Sparkles className="h-[1em] w-[1em]" /> {p.match}
                    </span>
                  </div>
                  <p className="mt-[0.15em] text-[1em] text-v2-ink">{p.title}</p>
                  <p className="mt-[0.5em] flex items-center gap-[0.5em] text-[0.92em] text-slate-500">
                    <Avatar n={p.n} className="h-[1.7em] w-[1.7em]" /> {p.name}
                    <BadgeCheck className="-ml-[0.2em] h-[1.1em] w-[1.1em] text-v2-green" />
                  </p>
                </div>
              </div>
              {i === 0 && (
                <div className="mt-[0.7em] grid grid-cols-2 gap-[0.6em] text-center text-[1em] font-medium text-v2-ink">
                  <span className="rounded-full border border-slate-200 py-[0.6em]">View details</span>
                  <span className="rounded-full bg-v2-gold py-[0.6em]">Accept</span>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
      <div className="absolute inset-x-0 bottom-0">
        <MobileBottomNav active="Menu" />
      </div>
    </div>
  );
}

function buildRequirement(q: Q) {
  const tl = gsap.timeline();
  press(tl, q, "buy", 0.1);
  tl.fromTo(q("buy-on"), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 0.35);
  tl.fromTo(q("typed"), { clipPath: "inset(0 100% 0 0)" }, { clipPath: "inset(0 0% 0 0)", duration: 0.7, ease: "steps(21)" }, 0.7);
  tl.fromTo(q("size-on"), { opacity: 0 }, { opacity: 1, duration: 0.25 }, 1.5);
  tl.fromTo(q("budget"), { scaleX: 0.08 }, { scaleX: 1, duration: 0.6, ease: "power2.inOut" }, 1.8);
  tl.fromTo(q("budget-text"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2.2);
  tl.fromTo(q("need"), { opacity: 0, scale: 0.7 }, { opacity: 1, scale: 1, duration: 0.3, stagger: 0.12, ease: "back.out(2)" }, 2.25);
  press(tl, q, "post", 2.7);
  tl.fromTo(q("live"), { yPercent: 102 }, { yPercent: 0, duration: 0.5, ease: "power3.out" }, 3);
  show(tl, q("proposal"), 3.4, { stagger: 0.25 });
  return tl;
}

/* ── 4. Post a Property ──────────────────────────────────────── */

const DETAILS = [
  ["Type", "4 BHK Flat"],
  ["Area", "2,650 sq.ft"],
  ["Location", "Vaishali Nagar"],
  ["Price", "₹2.85 Cr"],
];

function PropertyScreen() {
  return (
    <div className="h-full overflow-hidden px-[1.4em] pt-[0.8em]">
      <div data-d="scroll">
        <Title>Post a Property</Title>
        <div data-d="drop" className="relative mt-[1.1em] h-[15em] overflow-hidden rounded-[1.5em] border-[0.15em] border-dashed border-slate-300 bg-white">
          <div className="flex h-full flex-col items-center justify-center gap-[0.5em] text-slate-500">
            <Camera className="h-[2.2em] w-[2.2em]" />
            <span className="text-[1.05em]">Add photos</span>
          </div>
          <div data-d="photo" className="absolute inset-0">
            <Photo name="living" className="h-full w-full" />
            <span className="absolute bottom-[0.9em] left-[0.9em] rounded-full bg-v2-ink/75 px-[0.8em] py-[0.35em] text-[0.88em] text-white">Cover photo</span>
          </div>
          <Tap of="drop" />
        </div>
        <div className="mt-[0.7em] grid grid-cols-3 gap-[0.7em]">
          {["bedroom", "kitchen", "tower"].map((s) => (
            <div key={s} data-d="thumb">
              <Photo name={s} className="h-[5.6em] w-full rounded-[1em]" />
            </div>
          ))}
        </div>
        <div className={cn(card, "mt-[1.1em] divide-y divide-slate-100 px-[1.2em]")}>
          {DETAILS.map(([k, v]) => (
            <div key={k} className="flex justify-between py-[0.95em] text-[1.08em]">
              <span className="text-slate-500">{k}</span>
              <span data-d="value" className="font-medium text-v2-ink">{v}</span>
            </div>
          ))}
        </div>
        <div className="mt-[1em] flex items-center gap-[0.8em] rounded-[1.4em] bg-[#FAF3E3] p-[1.1em]">
          <Lock className="h-[1.5em] w-[1.5em] shrink-0 text-[#B88228]" />
          <p className="text-[1em] leading-snug text-v2-ink/75">Your number stays hidden.</p>
        </div>
        <div data-d="publish" className={cn(goldBtn, "mt-[1.1em]")}>
          Post Property
          <Tap of="publish" />
        </div>
      </div>

      <div data-d="done" className={sheet}>
        <div className="flex items-center gap-[0.9em]">
          <span data-d="seal" className="flex h-[3.2em] w-[3.2em] shrink-0 items-center justify-center rounded-full bg-v2-green">
            <Check className="h-[1.7em] w-[1.7em]" strokeWidth={3} />
          </span>
          <div>
            <p className="font-display text-[1.4em] leading-tight">Your property is live</p>
            <p className="mt-[0.1em] text-[1em] text-white/65">Brokers can now find it</p>
          </div>
        </div>
        <div className="mt-[1.2em] overflow-hidden rounded-[1.3em] bg-white text-v2-ink">
          <div className="relative">
            <Photo name="living" className="h-[11em] w-full" />
            <Verified className="absolute left-[0.8em] top-[0.8em]" />
          </div>
          <div className="flex items-end justify-between p-[1em]">
            <div>
              <p className="font-display text-[1.35em] leading-tight">₹2.85 Cr</p>
              <p className="text-[1em] text-slate-500">4 BHK Flat, Vaishali Nagar</p>
            </div>
          </div>
        </div>
        <div className="mt-[1.1em] flex items-center gap-[0.8em]">
          <span className="flex">
            <Avatar n={1} className="h-[2.4em] w-[2.4em] border-[0.15em] border-[#101C30]" />
            <Avatar n={2} className="-ml-[0.7em] h-[2.4em] w-[2.4em] border-[0.15em] border-[#101C30]" />
          </span>
          <p className="text-[1.05em] text-v2-gold">Matches 4 open requirements</p>
        </div>
      </div>
    </div>
  );
}

function buildProperty(q: Q) {
  const tl = gsap.timeline();
  press(tl, q, "drop", 0.1);
  tl.fromTo(q("photo"), { opacity: 0, scale: 1.12 }, { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }, 0.5);
  tl.fromTo(q("thumb"), { opacity: 0, scale: 0.6 }, { opacity: 1, scale: 1, duration: 0.35, stagger: 0.12, ease: "back.out(1.6)" }, 0.8);
  tl.fromTo(q("value"), { opacity: 0, x: "1em" }, { opacity: 1, x: 0, duration: 0.35, stagger: 0.2, ease: "power2.out" }, 1.3);
  tl.fromTo(q("scroll"), { y: 0 }, { y: "-11em", duration: 1, ease: "sine.inOut" }, 1.8);
  press(tl, q, "publish", 2.9);
  tl.fromTo(q("done"), { yPercent: 110 }, { yPercent: 0, duration: 0.6, ease: "power3.out" }, 3.4);
  tl.fromTo(q("seal"), { scale: 0 }, { scale: 1, duration: 0.5, ease: "back.out(2)" }, 3.7);
  return tl;
}

/* ── 5. Connect & Close ──────────────────────────────────────── */

function ConnectScreen() {
  return (
    <div className="h-full overflow-hidden">
      <div data-d="page">
        <div className="relative">
          <Photo name="parkside" className="h-[19em] w-full" />
          <span className={cn(roundBtn, "absolute left-[1em] top-[1em]")}>
            <ArrowLeft className="h-[1.3em] w-[1.3em]" />
          </span>
          <span className="absolute right-[1em] top-[1em] flex gap-[0.6em]">
            <span className={roundBtn}>
              <Share2 className="h-[1.2em] w-[1.2em]" />
            </span>
            <span className={roundBtn}>
              <Bookmark className="h-[1.2em] w-[1.2em] fill-v2-gold text-v2-gold" />
            </span>
          </span>
          <span className="absolute bottom-[2.6em] right-[1em] rounded-full bg-v2-ink/75 px-[0.8em] py-[0.3em] text-[0.9em] text-white">1 / 8</span>
        </div>
        <div className="relative -mt-[1.6em] space-y-[1.2em] rounded-t-[1.8em] bg-[#F8F8F7] px-[1.4em] pt-[1.5em]">
          <div>
            <div className="flex items-center justify-between">
              <p className="font-display text-[1.9em] leading-tight text-v2-ink">₹1.45 Cr</p>
              <Verified className="bg-v2-green/10" />
            </div>
            <p className="mt-[0.3em] text-[1.2em] font-medium text-v2-ink">3 BHK Park Facing</p>
            <p className="text-[1.02em] text-slate-500">Malviya Nagar, Jaipur</p>
          </div>
          <div className={cn(card, "grid grid-cols-3 divide-x divide-slate-100 text-center text-[0.98em] text-v2-ink")}>
            {[
              { icon: BedDouble, t: "3 beds" },
              { icon: Bath, t: "3 baths" },
              { icon: Maximize, t: "1,650 sq.ft" },
            ].map((s) => (
              <span key={s.t} className="flex flex-col items-center gap-[0.4em] py-[0.9em]">
                <s.icon className="h-[1.5em] w-[1.5em] text-[#B88228]" />
                {s.t}
              </span>
            ))}
          </div>

          <div className={cn(card, "p-[1.2em]")}>
            <div className="flex items-center gap-[1em]">
              <Avatar n={1} className="h-[3.8em] w-[3.8em]" />
              <div>
                <p className="flex items-center gap-[0.3em] text-[1.18em] font-medium text-v2-ink">
                  Sandeep Yadav <BadgeCheck className="h-[1.1em] w-[1.1em] text-v2-green" />
                </p>
                <p className="text-[0.98em] text-slate-500">Verified broker, Jaipur</p>
              </div>
            </div>
            <div className="relative mt-[1em] h-[2.6em] overflow-hidden rounded-[0.8em] bg-slate-100 text-center font-display text-[1.2em] leading-[2.6em] text-v2-ink">
              <span data-d="masked" className="absolute inset-0">+91 ••••• ••522</span>
              <span data-d="number" className="absolute inset-0">+91 98••• 41522</span>
            </div>
            <div data-d="connect" className={cn(goldBtn, "mt-[1em]")}>
              Share Contact
              <span data-d="connect-on" className="absolute inset-0 flex items-center justify-center gap-[0.4em] rounded-full bg-v2-green text-white">
                <Check className="h-[1.2em] w-[1.2em]" strokeWidth={3} /> Connected
              </span>
              <Tap of="connect" />
            </div>
          </div>

          <div className={cn(card, "relative h-[14em] overflow-hidden")}>
            <span className="absolute inset-x-0 -top-[7.5em] h-[38em]">
              <RealMap />
              <Pin d="here" at="left-[46%] top-[40%]" picked>₹1.45 Cr</Pin>
            </span>
            <MapCredit className="top-[0.7em]" />
          </div>
        </div>
      </div>

      <div data-d="closed" className={cn(sheet, "text-center")}>
        <div className="flex items-center justify-center">
          <span data-d="left">
            <Avatar n={3} className="h-[4.4em] w-[4.4em] border-[0.2em] border-[#101C30]" />
          </span>
          <span data-d="seal" className="z-10 -mx-[0.9em] flex h-[3.6em] w-[3.6em] items-center justify-center rounded-full border-[0.25em] border-[#101C30] bg-v2-gold text-v2-ink">
            <KeyRound className="h-[1.6em] w-[1.6em]" />
          </span>
          <span data-d="right">
            <Avatar n={1} className="h-[4.4em] w-[4.4em] border-[0.2em] border-[#101C30]" />
          </span>
        </div>
        <p className="mt-[0.5em] font-display text-[1.7em]">Deal closed</p>
        <p className="mt-[0.2em] text-[1.05em] text-white/65">3 BHK Park Facing · ₹1.45 Cr</p>
      </div>
    </div>
  );
}

function buildConnect(q: Q) {
  const tl = gsap.timeline();
  tl.fromTo(q("page"), { y: 0 }, { y: "-15em", duration: 1.5, ease: "sine.inOut" }, 0);
  press(tl, q, "connect", 1.6);
  tl.fromTo(q("connect-on"), { opacity: 0 }, { opacity: 1, duration: 0.3 }, 2);
  tl.fromTo(q("masked"), { y: 0, opacity: 1 }, { y: "-1.5em", opacity: 0, duration: 0.35 }, 2.1);
  tl.fromTo(q("number"), { y: "1.5em", opacity: 0 }, { y: 0, opacity: 1, duration: 0.35 }, 2.1);
  tl.fromTo(q("closed"), { yPercent: 115 }, { yPercent: 0, duration: 0.6, ease: "power3.out" }, 3);
  tl.fromTo(q("left"), { x: "-3em", opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 3.2);
  tl.fromTo(q("right"), { x: "3em", opacity: 0 }, { x: 0, opacity: 1, duration: 0.6, ease: "power3.out" }, 3.2);
  tl.fromTo(q("seal"), { scale: 0, rotation: -60 }, { scale: 1, rotation: 0, duration: 0.6, ease: "back.out(1.8)" }, 3.5);
  return tl;
}

/** In STEPS order (content.ts). */
export const DEMOS: { Screen: () => JSX.Element; build: (q: Q) => gsap.core.Timeline }[] = [
  { Screen: VerifyScreen, build: buildVerify },
  { Screen: MarketplaceScreen, build: buildMarketplace },
  { Screen: RequirementScreen, build: buildRequirement },
  { Screen: PropertyScreen, build: buildProperty },
  { Screen: ConnectScreen, build: buildConnect },
];
