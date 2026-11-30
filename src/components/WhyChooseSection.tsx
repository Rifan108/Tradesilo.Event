"use client";

import React, { useEffect, useRef } from "react";
import {
  BadgeCheck,
  Clock,
  Palette,
  SlidersHorizontal,
  Sparkles,
  Users,
  type LucideIcon,
} from "lucide-react";
import { WHY_CHOOSE_ITEMS } from "@/data/brand";
import { setupSectionReveals } from "@/lib/reveal";
import { useSmoothScroll } from "./SmoothScrollProvider";

const ICON_MAP: Record<string, LucideIcon> = {
  Sparkles,
  Users,
  Palette,
  Clock,
  BadgeCheck,
  SlidersHorizontal,
};

export function WhyChooseSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    return setupSectionReveals(
      sectionRef.current,
      [
        { selector: ".why-head", y: 24, stagger: 0.08 },
        { selector: ".why-divider", scaleXOnly: true, duration: 0.75, stagger: 0.06 },
        { selector: ".why-item", y: 22, stagger: 0.07 },
      ],
      reducedMotion
    );
  }, [reducedMotion]);

  return (
    <section
      id="why-tradesilo"
      ref={sectionRef}
      className="relative border-t border-gold/15 bg-midnight py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="why-head flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-[0.28em] text-gold uppercase">
                Why Choose Tradesilo
              </span>
              <span className="h-[1px] w-16 bg-gold/60" />
            </div>

            <h2 className="why-head mt-4 font-display text-4xl leading-[0.98] font-semibold text-ivory sm:text-5xl lg:text-6xl">
              YOUR CELEBRATION.
              <span className="mt-1 block italic text-gold">
                OUR COMMITMENT.
              </span>
            </h2>
          </div>

          <p className="why-head max-w-md text-sm leading-relaxed text-ivory/70">
            Every celebration is guided by precision logistics, thoughtful
            artistry, and dedicated teams committed to calm, seamless execution.
          </p>
        </div>

        {/* Architectural Hairline Matrix */}
        <div className="why-matrix mt-16 grid grid-cols-1 border-t border-gold/25 md:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_ITEMS.map((item, idx) => {
            const Icon = ICON_MAP[item.icon] || Sparkles;
            return (
              <div
                key={item.id}
                className="why-item group relative border-b border-gold/20 p-6 transition-colors duration-400 hover:bg-obsidian/80 sm:p-8 md:max-lg:[&:nth-child(odd)]:border-r lg:border-r lg:[&:nth-child(3n)]:!border-r-0"
              >
                <div className="flex items-center justify-between">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-obsidian text-gold transition-colors duration-300 group-hover:border-gold group-hover:bg-gold group-hover:text-midnight">
                    <Icon className="h-5 w-5" />
                  </span>
                  <span className="font-display text-2xl font-medium text-gold/45">
                    0{idx + 1}
                  </span>
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold text-ivory transition-colors group-hover:text-champagne">
                  {item.title}
                </h3>

                <div className="why-divider mt-3 h-[1px] w-14 origin-left bg-gold/65 transition-all duration-300 group-hover:w-24 group-hover:bg-gold" />

                <p className="mt-4 text-sm leading-relaxed text-ivory/75">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
