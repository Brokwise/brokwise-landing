"use client";

import React from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Bookmark,
  Building2,
  Check,
  ChevronRight,
  FileText,
  Home,
  KeyRound,
  Lock,
  MapPin,
  MessageSquare,
  Plus,
  Search,
  SlidersHorizontal,
  User,
  Users,
} from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * Authentic 9:19.5 Titanium iPhone 16 Pro hardware frame with Dynamic Island,
 * status bar, full-height flex screen, subtle specular rim, and elevation shadow.
 */
export function IPhoneFrame({
  children,
  className,
  screenClassName = "bg-[#F8F8F7] text-[#0B1420]",
  darkStatus = false,
  featured = false,
  aspectClassName = "aspect-[9/19.5]",
}: {
  children: React.ReactNode;
  className?: string;
  screenClassName?: string;
  darkStatus?: boolean;
  featured?: boolean;
  aspectClassName?: string;
}) {
  return (
    <div
      className={cn(
        "relative select-none rounded-[48px] p-[9px] transition-transform duration-300",
        "bg-gradient-to-br from-[#2E3746] via-[#0E1219] to-[#1D2430]",
        featured
          ? "ring-[1.5px] ring-v2-gold/65 shadow-[0_36px_80px_-18px_rgba(0,0,0,0.8),0_0_50px_-12px_rgba(232,182,98,0.22)]"
          : "ring-1 ring-white/20 shadow-[0_28px_60px_-16px_rgba(0,0,0,0.65)]",
        className,
      )}
    >
      {/* Screen with true tall iPhone 16 Pro 9:19.5 aspect ratio */}
      <div
        className={cn(
          "relative flex w-full flex-col justify-between overflow-hidden rounded-[39px] text-left",
          aspectClassName,
          screenClassName,
        )}
      >
        {/* Status bar + Dynamic Island */}
        <div className="relative z-10 flex shrink-0 items-center justify-between px-5 pb-2 pt-3.5">
          <span
            className={cn(
              "text-[11px] font-semibold tracking-tight",
              darkStatus ? "text-white" : "text-[#0B1420]",
            )}
          >
            9:41
          </span>
          <div className="h-[20px] w-[82px] rounded-full bg-[#05070A]" />
          <div className="flex items-center gap-1">
            <span
              className={cn(
                "h-2.5 w-4.5 rounded-[3px] border",
                darkStatus
                  ? "border-white/70 bg-white/80"
                  : "border-[#0B1420]/70 bg-[#0B1420]/80",
              )}
            />
          </div>
        </div>

        {/* Screen Body */}
        <div className="relative flex flex-1 flex-col justify-between overflow-hidden">
          {children}
        </div>

        {/* Home Indicator */}
        <div className="flex shrink-0 justify-center pb-2.5 pt-2">
          <div
            className={cn(
              "h-1 w-28 rounded-full",
              darkStatus ? "bg-white/25" : "bg-[#0B1420]/25",
            )}
          />
        </div>
      </div>
    </div>
  );
}

function MobileBottomNav({
  active = "Home",
  dark = false,
}: {
  active?: "Home" | "Market" | "Enquiries" | "Profile";
  dark?: boolean;
}) {
  const tabs = [
    { label: "Home", icon: Home },
    { label: "Market", icon: Building2 },
    { label: "Enquiries", icon: MessageSquare },
    { label: "Profile", icon: User },
  ] as const;

  return (
    <div
      className={cn(
        "mt-auto flex items-center justify-around border-t px-2 pb-1 pt-2.5",
        dark
          ? "border-white/10 bg-[#0B1522]/95"
          : "border-slate-200/80 bg-white/95",
      )}
    >
      {tabs.map(({ label, icon: Icon }) => {
        const isAct = label === active;
        return (
          <div key={label} className="flex flex-col items-center gap-0.5">
            <Icon
              className={cn(
                "h-3.5 w-3.5",
                isAct
                  ? dark
                    ? "text-v2-gold"
                    : "text-[#B88228]"
                  : dark
                    ? "text-slate-500"
                    : "text-slate-400",
              )}
            />
            <span
              className={cn(
                "text-[8.5px] font-medium",
                isAct
                  ? dark
                    ? "text-v2-gold font-semibold"
                    : "text-[#B88228] font-semibold"
                  : dark
                    ? "text-slate-500"
                    : "text-slate-400",
              )}
            >
              {label}
            </span>
          </div>
        );
      })}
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
    { icon: MapPin, title: "Broker Directory", desc: "Public profile active" },
  ];

  return (
    <>
      <div className="space-y-3.5 px-4 pb-3 pt-2">
        <div>
          <p className="font-display text-[18px] font-bold leading-tight text-[#0B1420]">
            Good morning, Amit
          </p>
          <p className="mt-0.5 text-[11px] text-slate-500">
            What would you like to do?
          </p>
        </div>

        {/* Real StartScreenView Navy Photo Hero Card */}
        <div className="relative overflow-hidden rounded-2xl bg-gradient-to-br from-[#10192E] via-[#162946] to-[#1F3A5F] p-4 text-white">
          <div className="flex items-end justify-between gap-2 pt-7">
            <div>
              <p className="font-display text-[16px] font-bold leading-tight">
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
            <span className="text-[11px] font-bold leading-tight">
              List a<br />Property
            </span>
          </div>
          <div className="flex items-center gap-1.5 rounded-xl border border-[#C89233]/45 bg-white px-3 py-3 text-[#B88228]">
            <Plus className="h-3.5 w-3.5 shrink-0" />
            <span className="text-[11px] font-bold leading-tight">
              Post a<br />Requirement
            </span>
          </div>
        </div>

        {/* Your Workspace Menu */}
        <div>
          <p className="mb-2 text-[9px] font-bold uppercase tracking-[0.12em] text-slate-400">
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
                    <p className="text-[11px] font-semibold text-[#0B1420]">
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
      <MobileBottomNav active="Home" />
    </>
  );
}

/**
 * Real brokwise-app Marketplace Feed (MarketplaceHeader + PropertyCard)
 */
export function RealMarketplaceScreen() {
  return (
    <>
      <div className="space-y-3 px-3.5 pb-3 pt-2">
        {/* Airbnb-style search pill */}
        <div className="flex items-center justify-between rounded-full border border-slate-200 bg-white px-3.5 py-2.5 shadow-xs">
          <div className="flex items-center gap-2">
            <Search className="h-3.5 w-3.5 text-[#0B1420]" />
            <span className="text-[10.5px] font-semibold text-[#0B1420]">
              Jaipur · Residential
            </span>
          </div>
          <SlidersHorizontal className="h-3.5 w-3.5 text-slate-500" />
        </div>

        {/* Properties / Enquiries Segmented Switcher */}
        <div className="grid grid-cols-2 gap-1 rounded-xl bg-slate-200/80 p-1 text-center text-[10px]">
          <div className="rounded-lg bg-white py-1.5 font-bold text-[#0B1420] shadow-xs">
            Properties (5.8k)
          </div>
          <div className="py-1.5 font-medium text-slate-500">
            Enquiries (2.4k)
          </div>
        </div>

        {/* Real PropertyCard 1 */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-2.5">
          <div className="relative h-[108px] rounded-xl bg-gradient-to-br from-[#182C46] to-[#0E1B2C] p-3 text-white">
            <span className="inline-block rounded-full bg-v2-gold px-2 py-0.5 text-[8px] font-bold text-[#0B1420]">
              SALE · 30-DAY VERIFIED
            </span>
            <p className="absolute bottom-2.5 left-3 font-display text-[16px] font-bold">
              ₹ 2.85 Cr
            </p>
          </div>
          <div className="mt-2.5 space-y-0.5">
            <p className="font-display text-[12px] font-bold text-[#0B1420]">
              4 BHK Flat · Vaishali Nagar
            </p>
            <p className="text-[10px] text-slate-500">
              2,650 sq.ft · ₹10.7K/sq.ft · Jaipur
            </p>
          </div>
        </div>

        {/* Real PropertyCard 2 */}
        <div className="overflow-hidden rounded-2xl border border-slate-200/80 bg-white p-3">
          <div className="flex items-center justify-between">
            <p className="text-[9.5px] font-bold uppercase tracking-wide text-[#B88228]">
              ₹ 4.90 Cr · Commercial Plot
            </p>
            <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[8px] font-bold text-emerald-700">
              Verified
            </span>
          </div>
          <p className="mt-1 font-display text-[11.5px] font-semibold text-[#0B1420]">
            Corner Plot 500 Sq.Yd · Gurugram
          </p>
          <p className="mt-0.5 text-[9.5px] text-slate-500">
            Golf Course Ext · Direct Mandate
          </p>
        </div>

        {/* Real PropertyCard 3 */}
        <div className="rounded-2xl border border-slate-200/80 bg-white p-3">
          <p className="text-[9.5px] font-bold uppercase tracking-wide text-[#B88228]">
            ₹ 1.95 Cr · Builder Floor
          </p>
          <p className="mt-0.5 font-display text-[11.5px] font-semibold text-[#0B1420]">
            3 BHK Ready Floor · Sector 50, Noida
          </p>
        </div>
      </div>
      <MobileBottomNav active="Market" />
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
    "Minimum and maximum budget range",
    "Facing, road width or society preferences",
    "Additional client notes or urgency",
  ];

  return (
    <>
      <div className="space-y-3.5 px-3.5 pb-3 pt-2">
        <div className="flex items-center gap-2">
          <ArrowLeft className="h-3.5 w-3.5 text-[#0B1420]" />
          <span className="font-display text-[14px] font-bold text-[#0B1420]">
            Post a Requirement
          </span>
        </div>

        <p className="font-display text-[12px] font-semibold text-[#0B1420]">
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
                <p className="font-display text-[11.5px] font-semibold text-[#0B1420]">
                  {title}
                </p>
                <p className="text-[9px] leading-snug text-slate-500">{hint}</p>
              </div>
              <ChevronRight className="h-3.5 w-3.5 shrink-0 text-slate-400" />
            </div>
          ))}
        </div>

        <p className="text-[10px] font-semibold text-[#B88228]">
          View existing requirements →
        </p>

        {/* Updated dark navy "What you'll need" card */}
        <div className="rounded-2xl bg-[#101C30] p-3.5 text-white">
          <p className="font-display text-[12px] font-semibold">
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
      <MobileBottomNav active="Enquiries" />
    </>
  );
}

/**
 * Real brokwise-app Proposal & Contact Protection Gate screen
 */
export function RealProposalShieldScreen() {
  return (
    <>
      <div className="space-y-3.5 px-4 pb-3 pt-2 text-white">
        <div className="flex items-center justify-between">
          <span className="font-display text-[13.5px] font-bold">
            Requirement #BW-2491
          </span>
          <span className="rounded-full bg-v2-gold/20 px-2.5 py-0.5 text-[8.5px] font-bold text-v2-gold">
            URGENT
          </span>
        </div>

        <div className="rounded-2xl border border-white/10 bg-[#15263C] p-3.5">
          <p className="font-display text-[12.5px] font-bold">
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
          <div className="inline-flex items-center gap-1 text-[9px] font-bold uppercase tracking-wider text-v2-gold">
            <Lock className="h-3 w-3" />
            Contact Protected
          </div>
          <p className="mt-1.5 font-display text-[17px] font-bold tracking-wider">
            +91 ••••• ••522
          </p>
          <p className="mt-0.5 text-[9.5px] text-slate-300">
            Shared only when you tap Approve
          </p>
        </div>

        {/* Incoming Proposal 1 */}
        <div className="space-y-2.5 rounded-2xl border border-emerald-400/35 bg-[#15263C] p-3.5">
          <div>
            <p className="font-display text-[12px] font-semibold">
              Sandeep Yadav · Aadhaar Verified ✓
            </p>
            <p className="mt-0.5 text-[10px] text-slate-300">
              Matched 3 BHK Park Facing · ₹1.45 Cr
            </p>
          </div>
          <div className="flex gap-2">
            <div className="rounded-full bg-[#0B1522] px-3.5 py-2 text-[10px] font-semibold text-slate-400">
              Decline
            </div>
            <div className="flex-1 rounded-full bg-v2-gold py-2 text-center text-[10px] font-bold text-[#0B1420]">
              Approve Contact
            </div>
          </div>
        </div>

        {/* Incoming Proposal 2 preview */}
        <div className="rounded-2xl border border-white/10 bg-[#112034] p-3">
          <p className="font-display text-[11px] font-semibold text-white/90">
            Priya Verma · Aadhaar Verified ✓
          </p>
          <p className="mt-0.5 text-[9.5px] text-slate-400">
            3 BHK Ready Flat · ₹1.38 Cr · View proposal →
          </p>
        </div>
      </div>
      <MobileBottomNav active="Enquiries" dark />
    </>
  );
}

/**
 * Live Incoming Requirement Alert for the peeking CTA Band iPhone
 */
export function RealMatchAlertScreen() {
  return (
    <div className="space-y-3 px-3.5 pb-4 pt-2">
      <div className="rounded-2xl border border-v2-gold/50 bg-[#0B1522] p-3.5 text-white">
        <div className="flex items-center gap-1.5 text-[8.5px] font-bold uppercase tracking-wider text-v2-gold">
          <Bell className="h-3 w-3" />
          New Brokwise Requirement
        </div>
        <p className="mt-1.5 font-display text-[13px] font-bold leading-snug">
          ₹ 2.1 Cr · 4 BHK Flat Needed
        </p>
        <p className="mt-0.5 text-[10px] text-slate-300">
          Vaishali Nagar, Jaipur · Direct Buyer
        </p>
      </div>
      <div className="rounded-full bg-[#C89233] py-2.5 text-center text-[10.5px] font-bold text-white">
        Open in Brokwise App
      </div>
    </div>
  );
}
