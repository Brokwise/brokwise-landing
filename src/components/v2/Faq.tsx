"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { Plus } from "lucide-react";
import { cn } from "@/lib/utils";
import { FAQS, FAQ_CATEGORIES, FOOTER_CONTACT, type FaqCategory } from "./content";

const firstQuestion = (category: FaqCategory) => FAQS.find((f) => f.category === category)?.question ?? null;

/**
 * Topics on the left (they stay in view on desktop), answers on the right.
 * The first answer of the chosen topic starts open, so there is always something to read.
 */
export default function Faq() {
  const [active, setActive] = useState<FaqCategory>("General");
  const [open, setOpen] = useState<string | null>(() => firstQuestion("General"));

  const items = useMemo(() => FAQS.filter((f) => f.category === active), [active]);

  const selectCategory = (category: FaqCategory) => {
    setActive(category);
    setOpen(firstQuestion(category));
  };

  return (
    <section id="faq" className="bg-v2-navy py-20 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-10 px-6 md:px-8 lg:grid-cols-[360px_1fr] lg:gap-16">
        {/* min-w-0: a grid item is as wide as its content by default, and the scrolling topic row
            would otherwise stretch the whole page on small screens */}
        <div className="min-w-0 lg:sticky lg:top-28 lg:self-start">
          <h2 className="font-display text-3xl font-normal leading-[1.1] tracking-tight text-white md:text-5xl lg:text-[2.5rem]">
            Frequently asked questions
          </h2>
          <p className="mt-4 text-base text-white/60">
            Everything you need to know about Brokwise, verification, subscriptions, and more.
          </p>

          {/* Topics: a scrolling row on small screens, a list beside the answers from lg */}
          <div
            role="group"
            aria-label="FAQ topics"
            className="-mx-6 mt-8 flex gap-2 overflow-x-auto px-6 pb-1 [scrollbar-width:none] lg:mx-0 lg:flex-col lg:gap-1 lg:overflow-visible lg:px-0"
          >
            {FAQ_CATEGORIES.map((category) => {
              const isActive = active === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => selectCategory(category)}
                  aria-pressed={isActive}
                  className={cn(
                    "flex shrink-0 items-center justify-between gap-4 rounded-xl border px-4 py-3 text-left text-sm transition-colors",
                    isActive
                      ? "border-white/15 bg-white/[0.07] text-white"
                      : "border-transparent text-white/55 hover:text-white",
                  )}
                >
                  <span className="flex items-center gap-3 whitespace-nowrap">
                    <span className={cn("h-1.5 w-1.5 rounded-full", isActive ? "bg-v2-gold" : "bg-white/20")} />
                    {category}
                  </span>
                  <span className="text-xs tabular-nums text-white/40">
                    {FAQS.filter((f) => f.category === category).length}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-8 hidden rounded-2xl border border-white/10 bg-white/[0.04] p-6 lg:block">
            <p className="text-sm text-white">Still have a question?</p>
            <p className="mt-2 text-sm text-white/55">
              Write to{" "}
              <a href={`mailto:${FOOTER_CONTACT.email}`} className="text-v2-gold hover:underline">
                {FOOTER_CONTACT.email}
              </a>{" "}
              or visit{" "}
              <Link href="/support" className="text-v2-gold hover:underline">
                Support
              </Link>
              .
            </p>
          </div>
        </div>

        <div className="min-w-0 space-y-3">
          {items.map((item, i) => {
            const isOpen = open === item.question;
            return (
              <div
                key={item.question}
                className={cn(
                  "rounded-2xl border transition-colors",
                  isOpen ? "border-white/15 bg-white/[0.06]" : "border-white/10 bg-white/[0.03] hover:border-white/20",
                )}
              >
                <h3>
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : item.question)}
                    aria-expanded={isOpen}
                    aria-controls={`faq-answer-${i}`}
                    className="flex w-full items-center justify-between gap-4 p-6 text-left"
                  >
                    <span className="text-base font-medium text-white md:text-lg">{item.question}</span>
                    {/* a plus that turns into a cross when the answer is open */}
                    <span
                      className={cn(
                        "flex h-8 w-8 shrink-0 items-center justify-center rounded-full border transition-all duration-300",
                        isOpen ? "rotate-45 border-v2-gold bg-v2-gold text-v2-ink" : "border-white/15 text-white/70",
                      )}
                    >
                      <Plus className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div
                  id={`faq-answer-${i}`}
                  className={cn(
                    "grid transition-all duration-300 ease-in-out",
                    isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
                  )}
                >
                  <div className="overflow-hidden">
                    <p className="max-w-2xl px-6 pb-6 text-[15px] leading-relaxed text-white/65">{item.answer}</p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
