"use client";

import React, { useEffect, useRef } from "react";
import { MapPin, CheckCircle2 } from "lucide-react";
import { SERVICE_LOCATIONS } from "@/data/brand";
import { setupSectionReveals } from "@/lib/reveal";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function LocationsSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    return setupSectionReveals(
      sectionRef.current,
      [{ selector: ".loc-reveal", y: 26, stagger: 0.1 }],
      reducedMotion
    );
  }, [reducedMotion]);

  return (
    <section
      id="locations"
      ref={sectionRef}
      className="relative overflow-hidden border-t border-gold/15 bg-midnight py-24 sm:py-28"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div>
            <div className="loc-reveal flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-[0.28em] text-gold uppercase">
                Service Regions
              </span>
              <span className="h-[1px] w-16 bg-gold/60" />
            </div>

            <h2 className="loc-reveal mt-4 font-display text-4xl font-semibold text-ivory sm:text-5xl">
              KARNATAKA <span className="italic text-gold">&amp;</span> KERALA
            </h2>
          </div>

          <p className="loc-reveal max-w-md text-sm leading-relaxed text-ivory/75">
            Delivering complete wedding styling, live culinary counters, and
            full-scale SFX production across venues throughout both states.
          </p>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-8 lg:grid-cols-2">
          {SERVICE_LOCATIONS.map((loc, idx) => (
            <article
              key={loc.region}
              className="loc-reveal group relative overflow-hidden rounded-3xl border border-gold/25 bg-obsidian p-8 transition-all duration-500 hover:border-gold sm:p-10"
            >
              {/* Subtle Map-Inspired Topographic SVG Backdrop */}
              <svg
                aria-hidden="true"
                viewBox="0 0 300 220"
                className="pointer-events-none absolute -right-8 -bottom-8 h-60 w-72 text-gold/10 transition-transform duration-700 group-hover:scale-105"
                fill="none"
              >
                <circle
                  cx="170"
                  cy="120"
                  r="36"
                  stroke="currentColor"
                  strokeWidth="1"
                  strokeDasharray="4 4"
                />
                <circle
                  cx="170"
                  cy="120"
                  r="68"
                  stroke="currentColor"
                  strokeWidth="1"
                />
                <circle
                  cx="170"
                  cy="120"
                  r="102"
                  stroke="currentColor"
                  strokeWidth="0.75"
                  strokeDasharray="6 6"
                />
                <path
                  d={
                    idx === 0
                      ? "M50 40 C95 75, 110 135, 170 120 C220 105, 250 150, 275 190"
                      : "M40 175 C90 140, 115 90, 170 120 C210 142, 240 80, 270 45"
                  }
                  stroke="currentColor"
                  strokeWidth="1.25"
                />
                <circle cx="170" cy="120" r="5" fill="#EFAF32" opacity="0.55" />
              </svg>

              <div className="relative z-10">
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-midnight px-4 py-1.5 text-[11px] font-bold tracking-[0.22em] text-gold uppercase">
                    <MapPin className="h-3.5 w-3.5" />
                    <span>Region 0{idx + 1}</span>
                  </span>
                  <span className="text-[11px] font-medium tracking-[0.2em] text-champagne/60 uppercase">
                    South India
                  </span>
                </div>

                <h3 className="mt-6 font-display text-4xl font-semibold tracking-wide text-ivory sm:text-5xl">
                  {loc.region}
                </h3>
                <p className="mt-2 text-sm font-medium text-champagne">
                  {loc.tagline}
                </p>

                <p className="mt-4 max-w-lg text-sm leading-relaxed text-ivory/75">
                  {loc.description}
                </p>

                <ul className="mt-7 space-y-2.5 border-t border-gold/15 pt-6">
                  {loc.highlights.map((hl) => (
                    <li
                      key={hl}
                      className="flex items-center gap-2.5 text-xs font-medium text-ivory/85 sm:text-sm"
                    >
                      <CheckCircle2 className="h-4 w-4 shrink-0 text-gold" />
                      <span>{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
