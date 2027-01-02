"use client";

import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { useTierConfig } from "@/hooks/useTierConfig";
import { COMPARISON, REGISTER_URL } from "./content";

export default function Comparison() {
  const { data, loading } = useTierConfig();
  // Same admin "Show early bird" switch as the hero pill; hidden until known.
  const promoOn = !loading && data?.data?.publicPromoBanner?.enabled !== false;

  return (
    <section id="why-brokwise" className="bg-v2-paper py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6 md:px-8">
        <div className="mx-auto max-w-4xl text-center">
          <h2 className="font-display text-3xl font-normal leading-tight tracking-tight text-v2-ink md:text-5xl">
            The Old Way of Brokering is Holding You Back
          </h2>
        </div>

        {/* Each row is one before-and-after: the traditional way on the left, answered by the
            Brokwise way on the right. On mobile the pair stacks, old above new. */}
        <div className="mt-14">
          <div className="mb-4 hidden grid-cols-2 px-6 md:grid">
            <h3 className="font-display text-xl font-normal text-v2-ink md:text-2xl">The Traditional Method</h3>
            <h3 className="pl-10 font-display text-xl font-normal text-v2-ink md:text-2xl">The Brokwise Method</h3>
          </div>

          <ul className="space-y-3">
            {COMPARISON.map((row) => (
              <li
                key={row.old}
                className="relative grid overflow-hidden rounded-2xl border border-black/5 shadow-[0_16px_32px_-24px_rgba(11,21,34,0.35)] md:grid-cols-2"
              >
                <div className="flex items-center gap-3 bg-v2-paper-2 py-4 pl-6 pr-14 text-[15px] text-v2-ink/70 md:pr-10">
                  <span className="sr-only">Traditional: </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={row.oldIcon} alt="" width={28} height={28} className="h-7 w-7 shrink-0" />
                  {row.old}
                </div>
                <div className="flex items-center gap-3 bg-v2-navy py-4 pl-6 pr-14 text-[15px] text-white/90 md:pl-10 md:pr-6">
                  <span className="sr-only">Brokwise: </span>
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={row.newIcon} alt="" width={28} height={28} className="h-7 w-7 shrink-0" />
                  {row.brokwise}
                </div>
                {/* the arrow sits on the seam: centred and pointing right on desktop; when stacked it
                    points down from the right edge, clear of the text */}
                <span
                  aria-hidden
                  className="absolute right-4 top-1/2 flex h-8 w-8 -translate-y-1/2 rotate-90 items-center justify-center rounded-full bg-v2-gold text-v2-ink ring-4 ring-v2-paper md:left-1/2 md:right-auto md:-translate-x-1/2 md:rotate-0"
                >
                  <ArrowRight className="h-4 w-4" />
                </span>
              </li>
            ))}
          </ul>
        </div>

        {/* Early-bird pill - matches the hero capsule */}
        {promoOn && (
          <div className="mt-12 flex justify-center">
            <div className="group relative inline-flex">
              <Link
                href={REGISTER_URL}
                className="relative inline-flex items-center gap-3 overflow-hidden rounded-full border border-v2-gold/35 bg-v2-ink/95 py-3 pl-8 pr-6 transition-transform hover:scale-[1.02] active:scale-95"
              >
                {/* Warm gradient tint inside */}
                <span className="absolute inset-0 bg-gradient-to-r from-v2-gold/10 via-transparent to-v2-gold/10 pointer-events-none" />
                {/* Top highlight line */}
                <span className="absolute inset-x-8 top-0 h-px bg-gradient-to-r from-transparent via-v2-gold/55 to-transparent" />

                {/* Glowing live dot */}
                <span className="relative flex h-2.5 w-2.5 shrink-0">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-v2-gold opacity-70" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-v2-gold" />
                </span>

                <Sparkles
                  className="h-4 w-4 shrink-0 text-v2-gold/70"
                  aria-hidden
                />

                <span className="relative whitespace-nowrap text-sm font-medium tracking-wide text-v2-gold">
                  Free Early Bird is On - Join Now
                </span>

                <ArrowRight
                  className="relative h-4 w-4 shrink-0 text-v2-gold transition-transform group-hover:translate-x-0.5"
                  aria-hidden
                />
              </Link>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
