"use client";

import { sendGTMEvent } from "@next/third-parties/google";
import React, { useEffect, useMemo, useState } from "react";
import { Check, X } from "lucide-react";
import { cn } from "@/lib/utils";
import { v4 as uuidv4 } from "uuid";
import { PLANS_FALLBACK, PublicPlan, fetchPlans, planDiscount } from "@/lib/plans";
import { metaPixel } from "@/lib/fpixel";
import { APP_URL } from "./content";
// The count-up (and the animation library it needs) is fetched after the page has settled:
// pricing is far below the fold and nothing counts until a visitor switches the billing period.
// Until it arrives, amounts are plain text; null means "not loaded yet".
let CountUp: typeof import("@/components/CountUp").default | null = null;

type Term = "quarterly" | "annual";

const TERMS: Term[] = ["quarterly", "annual"];

const TERM_LABELS: Record<Term, string> = {
  quarterly: "Quarterly",
  annual: "Annual",
};

const TERM_SUBTITLES: Record<Term, string> = {
  quarterly: "Three months of access, renewing every quarter.",
  annual: "A full year of access at the lowest effective monthly price.",
};

/** The three cards, by term. Monthly has no longer variant. */
const CARD_CODES: Record<Term, string[]> = {
  quarterly: ["MONTHLY", "ESSENTIAL_Q", "PRO_Q"],
  annual: ["MONTHLY", "ESSENTIAL_ANNUAL", "PRO_ANNUAL"],
};

const BADGE_LABELS = {
  most_popular: "Most Popular",
  best_value: "Best Value",
} as const;

const inr = new Intl.NumberFormat("en-IN");
const rupees = (n: number) => `₹${inr.format(n)}`;

function validityLabel(days: number): string {
  if (days === 365) return "12 months";
  if (days % 30 === 0) {
    const months = days / 30;
    return months === 1 ? "30 days" : `${months} months`;
  }
  return `${days} days`;
}

function planPeriod(plan: PublicPlan): string {
  if (plan.kind === "one_time") return "one_time";
  if (plan.validityDays === 365) return "annual";
  if (plan.validityDays >= 90) return "quarterly";
  return "monthly";
}

/** The card's headline saving: the comparison against the next shorter plan. */
function headlineSaving(plan: PublicPlan, byCode: Map<string, PublicPlan>): string | null {
  const saving = [...plan.savings].sort((a, b) => a.multiple - b.multiple)[0];
  if (!saving) return null;
  const comparedTo = byCode.get(saving.comparedTo)?.name ?? saving.comparedTo;
  return `Save ${rupees(saving.saving)} (${saving.savingPercent.toFixed(1)}%) vs ${saving.multiple} x ${comparedTo}`;
}

/**
 * A number that counts to its new value when it changes (switching Quarterly / Annual).
 * It only starts counting once its value has changed, so nothing animates just because
 * pricing scrolled into view. `roll` is the odometer style used for the main price; its
 * plain-text stand-in is boxed to the same height, so swapping the two never moves the card.
 */
function Counted({ value, prefix, roll }: { value: number; prefix?: string; roll?: boolean }) {
  const [first] = useState(value);
  const [changed, setChanged] = useState(false);
  if (value !== first && !changed) setChanged(true);

  if (!CountUp) {
    return (
      <span className={cn("tabular-nums", roll && "inline-block h-[1.2em] whitespace-pre align-top leading-[1.2em]")}>
        {prefix}
        {inr.format(value)}
      </span>
    );
  }
  return (
    <CountUp
      to={value}
      from={first}
      startWhen={changed}
      prefix={prefix}
      separator=","
      duration={0.7}
      mode={roll ? "roll" : "count"}
      trigger="load"
      className={roll ? "inline-block h-[1.2em] align-top leading-[1.2em]" : ""}
    />
  );
}

/**
 * A rupee amount. CountUp groups digits in threes; from one lakh up, Indian grouping differs
 * (1,00,000), so those amounts are shown as plain text instead of being counted.
 */
function Money({ value, roll }: { value: number; roll?: boolean }) {
  if (value >= 100000) return <>{rupees(value)}</>;
  return <Counted value={value} prefix="₹" roll={roll} />;
}

/**
 * The price, with the original price struck through beside it while the plan is on offer.
 * Colours inherit from the card, so this reads on the light cards and the dark featured one.
 */
function PriceCompare({ plan, size }: { plan: PublicPlan; size: "card" | "strip" }) {
  const discount = planDiscount(plan);
  return (
    <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
      <span
        className={cn(
          "font-display font-normal tabular-nums leading-none",
          size === "card" ? "text-4xl xl:text-5xl" : "text-3xl",
        )}
      >
        {discount && <span className="sr-only">Launch price </span>}
        <Money value={plan.priceInr} roll />
      </span>
      {discount && (
        <s className="font-display text-base font-normal tabular-nums opacity-45 decoration-rose-500 decoration-1">
          <span className="sr-only">Original price </span>
          {/* counted as plain text: rolling digits are separate boxes and would lose the strike-through */}
          <Money value={plan.originalPriceInr!} />
        </s>
      )}
    </div>
  );
}

/** "77% off  You save ₹11,500" while the plan is on offer. */
function DiscountLine({ plan, dark, className }: { plan: PublicPlan; dark?: boolean; className?: string }) {
  const discount = planDiscount(plan);
  if (!discount) return null;
  return (
    <div className={cn("flex flex-wrap items-center gap-x-2 gap-y-1 text-xs", className)}>
      <span className="rounded-full bg-emerald-600 px-2 py-1 font-medium leading-none text-white">
        <Counted value={discount.percent} />% off
      </span>
      <span className={dark ? "text-emerald-300" : "text-emerald-700"}>
        You save <Money value={discount.saving} />
      </span>
    </div>
  );
}

/** One allowance row. The quantity leads, so plans compare at a glance down each card. */
function FeatureRow({ label, included, dark }: { label: string; included: boolean; dark?: boolean }) {
  const [, quantity, rest] = label.match(/^([\d,]+)\s(.+)$/) ?? [null, null, label];
  return (
    <li className={cn("flex items-center gap-3 text-sm", !included && "opacity-45")}>
      <span
        className={cn(
          "flex h-5 w-5 shrink-0 items-center justify-center rounded-full",
          !included ? "border border-current" : dark ? "bg-v2-gold text-v2-ink" : "bg-v2-ink text-white",
        )}
      >
        {included ? <Check className="h-3 w-3" strokeWidth={3} /> : <X className="h-3 w-3" strokeWidth={3} />}
      </span>
      <span>
        {quantity && <span className="font-medium tabular-nums">{quantity} </span>}
        <span className="opacity-70">{rest}</span>
      </span>
    </li>
  );
}

function features(plan: PublicPlan): { label: string; included: boolean }[] {
  const { limits, network } = plan;
  return [
    { label: `${inr.format(limits.PROPERTY_LISTING)} Listings`, included: true },
    { label: `${inr.format(limits.ENQUIRY_LISTING)} Enquiries`, included: true },
    { label: `${inr.format(limits.SUBMIT_PROPERTY_ENQUIRY)} Proposals`, included: true },
    { label: `${inr.format(limits.REQUEST_CONTACT)} Contact unlocks`, included: true },
    network.access
      ? { label: `${inr.format(network.connectionsPerCycle)} Broker Network connections`, included: true }
      : { label: "Broker Network connections: Not included", included: false },
    network.access
      ? { label: `${inr.format(network.contactUnlocksPerCycle)} Network contact unlocks`, included: true }
      : { label: "Network contact unlocks: Not included", included: false },
  ];
}

export default function Pricing() {
  const [term, setTerm] = useState<Term>("quarterly");
  // Position of the card the visitor clicked; no plan stands out until one is chosen.
  const [selected, setSelected] = useState<number | null>(null);
  const [plans, setPlans] = useState<PublicPlan[]>(PLANS_FALLBACK);

  // Fetch the count-up code once the page has settled, then re-render so every amount uses it.
  const [, setCountUpReady] = useState(Boolean(CountUp));
  useEffect(() => {
    if (CountUp) return;
    let alive = true;
    const id = window.setTimeout(() => {
      import("@/components/CountUp").then((m) => {
        CountUp = m.default;
        if (alive) setCountUpReady(true);
      });
    }, 2500);
    return () => {
      alive = false;
      clearTimeout(id);
    };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    fetchPlans(controller.signal).then((fetched) => {
      if (!controller.signal.aborted && fetched) setPlans(fetched);
    });
    return () => controller.abort();
  }, []);

  const byCode = useMemo(() => new Map(plans.map((p) => [p.code, p])), [plans]);
  const maxPercentOff = Math.max(0, ...plans.map((p) => planDiscount(p)?.percent ?? 0));
  const starter = byCode.get("STARTER");
  const cards = CARD_CODES[term]
    .map((code) => byCode.get(code))
    .filter((p): p is PublicPlan => Boolean(p));

  const checkout = (plan: PublicPlan) => {
    const eventId = uuidv4();
    metaPixel.trackWithBrokwiseCustom(
      "InitiateCheckout",
      { content_name: plan.name, content_ids: [plan.code], currency: "INR", value: plan.priceInr },
      "BW_Pricing_PlanCheckout_Click",
      { plan_period: planPeriod(plan), plan_id: plan.code },
    );
    sendGTMEvent({ event: "InitiateCheckout - Landing", plan: plan.code, eventId });
    setTimeout(() => {
      window.location.href = APP_URL;
    }, 300);
  };

  return (
    <section id="pricing" className="bg-v2-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mx-auto flex max-w-3xl flex-col items-center text-center">
          {maxPercentOff > 0 && (
            <span className="v2-tile mb-6 inline-flex items-center gap-3 !rounded-full py-1 pl-1 pr-4 text-sm text-v2-ink">
              <span className="v2-gold-chip rounded-full px-3 py-1 text-xs font-medium leading-tight">New</span>
              Launch pricing: up to {maxPercentOff}% off
            </span>
          )}
          <h2 className="font-display text-3xl font-normal leading-tight tracking-tight text-v2-ink md:text-5xl">
            Choose Your Plan
          </h2>
          {maxPercentOff === 0 && (
            <p className="mt-4 text-base text-v2-ink/60">Simple membership plans with clear allowances.</p>
          )}

          <div
            role="group"
            aria-label="Billing period"
            className="mt-8 inline-flex rounded-full bg-v2-ink/5 p-1 shadow-[inset_0_1px_2px_rgba(11,20,32,0.08)]"
          >
            {TERMS.map((t) => (
              <button
                key={t}
                type="button"
                onClick={() => setTerm(t)}
                aria-pressed={term === t}
                className={cn(
                  "rounded-full border px-6 py-2 text-sm font-medium transition-colors md:px-8",
                  term === t ? "v2-tile !rounded-full text-v2-ink" : "border-transparent text-v2-ink/55 hover:text-v2-ink",
                )}
              >
                {TERM_LABELS[t]}
              </button>
            ))}
          </div>
          <p className="mt-4 text-sm text-v2-ink/60">{TERM_SUBTITLES[term]}</p>
        </div>

        {/* Each card: a price panel inset at the top, the allowances, then the action.
            Clicking a card selects it, which turns it dark; only the button goes to checkout. */}
        <div className="mx-auto mt-12 grid max-w-md gap-4 lg:max-w-none lg:grid-cols-3">
          {cards.map((plan, slot) => {
            // During an offer the discount line replaces the plan-vs-plan saving.
            const onOffer = planDiscount(plan) !== null;
            const saving = onOffer ? null : headlineSaving(plan, byCode);
            const badge = plan.badge ? BADGE_LABELS[plan.badge] : null;
            const dark = slot === selected;

            return (
              <div
                // keyed by position, not plan: switching the billing period keeps the same card
                // mounted, so its amounts count from the old values to the new ones
                key={slot}
                className={cn(
                  "relative flex flex-col p-2 transition-[background-color,border-color,color,box-shadow] duration-300",
                  dark
                    ? "rounded-[28px] border border-v2-gold/50 bg-v2-navy text-white shadow-[0_32px_56px_-28px_rgba(6,11,19,0.7)]"
                    : "v2-bento text-v2-ink",
                )}
              >
                <div
                  className={cn(
                    "p-6 transition-colors duration-300",
                    dark ? "rounded-[20px] bg-white/[0.06] shadow-[inset_0_1px_0_rgba(255,255,255,0.1)]" : "v2-stage",
                  )}
                >
                  <div className="flex min-h-6 items-center justify-between gap-2">
                    <h3 className="text-sm font-medium">
                      {/* stretched over the whole card, so clicking anywhere on it selects the plan */}
                      <button
                        type="button"
                        aria-pressed={dark}
                        onClick={() => setSelected(slot)}
                        className="text-left outline-none after:absolute after:inset-0 after:z-[1] after:cursor-pointer after:rounded-[28px] focus-visible:after:ring-2 focus-visible:after:ring-v2-gold-2"
                      >
                        {plan.name}
                      </button>
                    </h3>
                    {badge && (
                      <span className="v2-gold-chip rounded-full px-3 py-1 text-[11px] font-medium leading-none">
                        {badge}
                      </span>
                    )}
                  </div>

                  <div className="mt-6">
                    <PriceCompare plan={plan} size="card" />
                  </div>
                  <p className="mt-3 text-sm opacity-60">
                    + GST / {validityLabel(plan.validityDays)}
                    {plan.effectivePerMonth !== null && plan.validityDays > 30 && (
                      <>
                        {" "}
                        · <Money value={plan.effectivePerMonth} /> a month
                      </>
                    )}
                  </p>

                  {/* Reserved so the allowance lists line up across the row of cards:
                      an offer line is one row; the plan-vs-plan saving can wrap to two. */}
                  <div className={cn("mt-4", maxPercentOff > 0 ? "lg:min-h-6" : "lg:min-h-12")}>
                    <DiscountLine plan={plan} dark={dark} />
                    {saving && (
                      <p className={cn("text-xs", dark ? "text-emerald-300" : "text-emerald-700")}>{saving}</p>
                    )}
                  </div>
                </div>

                <ul className="flex-1 space-y-3 px-4 py-6">
                  {features(plan).map((f) => (
                    <FeatureRow key={f.label} {...f} dark={dark} />
                  ))}
                </ul>

                <button
                  onClick={() => checkout(plan)}
                  className={cn("v2-btn relative z-10 w-full py-3 text-sm font-medium", dark ? "v2-btn-gold" : "v2-btn-light")}
                >
                  Get {plan.name}
                </button>
              </div>
            );
          })}
        </div>

        {starter && (
          <div className="v2-bento mt-4 flex flex-col gap-6 p-6 text-v2-ink md:flex-row md:items-center md:justify-between md:p-8">
            <div>
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-medium">{starter.name}</h3>
                <span className="rounded-full bg-v2-ink/5 px-2 py-1 text-[11px] leading-none text-v2-ink/60">
                  One-time intro
                </span>
              </div>
              <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2">
                <PriceCompare plan={starter} size="strip" />
                <span className="text-sm text-v2-ink/60">+ GST / {validityLabel(starter.validityDays)}</span>
                <DiscountLine plan={starter} />
              </div>
              <ul className="mt-4 flex flex-wrap gap-2 text-xs">
                {features(starter).map((f) => (
                  <li
                    key={f.label}
                    className={cn(
                      "flex items-center gap-1.5 rounded-full px-3 py-1.5 leading-none",
                      f.included ? "bg-v2-ink/5 text-v2-ink" : "text-v2-ink/40",
                    )}
                  >
                    {f.included ? (
                      <Check className="h-3 w-3 shrink-0" strokeWidth={3} />
                    ) : (
                      <X className="h-3 w-3 shrink-0" strokeWidth={3} />
                    )}
                    {f.label}
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => checkout(starter)}
              className="v2-btn v2-btn-light w-full shrink-0 px-8 py-3 text-sm font-medium md:w-auto"
            >
              Get {starter.name}
            </button>
          </div>
        )}

        <p className="mt-6 text-center text-xs text-v2-ink/50">
          All prices are shown before 18% GST. Allowances apply per plan period.
        </p>
      </div>
    </section>
  );
}
