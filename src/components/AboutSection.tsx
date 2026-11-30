"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { RotateCw } from "lucide-react";
import { ABOUT_PILLARS, BRAND } from "@/data/brand";
import { setupSectionReveals } from "@/lib/reveal";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function AboutSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [cardFlipped, setCardFlipped] = useState(false);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    return setupSectionReveals(
      sectionRef.current,
      [
        { selector: ".about-fade", y: 28, stagger: 0.09 },
        { selector: ".about-line", scaleXOnly: true, duration: 0.85 },
        { selector: ".about-pillar", y: 26, stagger: 0.1 },
      ],
      reducedMotion
    );
  }, [reducedMotion]);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative overflow-hidden bg-ivory py-24 text-midnight sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Asymmetric Editorial Top Grid */}
        <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Editorial Copy Left */}
          <div className="lg:col-span-6">
            <div className="about-fade flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-[0.28em] text-burgundy uppercase">
                About Tradesilo
              </span>
              <span className="about-line h-[1px] w-16 origin-left bg-gold" />
            </div>

            <h2 className="about-fade mt-5 font-display text-4xl leading-[1.02] font-semibold tracking-tight text-midnight sm:text-5xl lg:text-6xl">
              MORE THAN EVENTS.
              <span className="mt-1 block italic text-burgundy">
                WE CREATE EXPERIENCES.
              </span>
            </h2>

            <p className="about-fade mt-6 max-w-xl text-base leading-relaxed text-midnight/80 sm:text-lg">
              At Tradesilo Event Planners, we believe every celebration deserves
              something extraordinary. From beautifully designed wedding
              decorations to exciting entertainment experiences and premium live
              food counters, we bring creativity, planning and passion together
              to make every occasion memorable.
            </p>

            {/* Decorative Signature Script */}
            <div className="about-fade mt-8 flex flex-wrap items-center gap-5 border-t border-midnight/15 pt-6">
              <span className="font-script text-3xl text-burgundy">
                You Dream It, We Decorate It
              </span>
              <span className="text-[11px] font-semibold tracking-[0.22em] text-midnight/60 uppercase">
                • {BRAND.cardMotto}
              </span>
            </div>
          </div>

          {/* Asymmetric Visual Showcase Right */}
          <div className="about-fade relative lg:col-span-6">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-12">
              {/* Primary Tall Event Photograph */}
              <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-gold/40 bg-midnight shadow-2xl sm:col-span-7 sm:aspect-[3/4]">
                <Image
                  src="/images/events/about-reception.webp"
                  alt="Luxury wedding floral dining setup crafted by Tradesilo Event Planners"
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 58vw, 30vw"
                  className="object-cover object-center transition-transform duration-700 hover:scale-105"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-midnight/85 via-midnight/30 to-transparent p-4">
                  <p className="text-[10px] font-semibold tracking-[0.22em] text-champagne uppercase">
                    Art-Directed Weddings
                  </p>
                </div>
              </div>

              {/* Secondary Offset Card Stack + Official Interactive Business Card */}
              <div className="flex flex-col justify-between gap-4 sm:col-span-5 sm:pt-8">
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-midnight/15 bg-midnight shadow-xl sm:aspect-[4/5]">
                  <Image
                    src="/images/events/about-couple.webp"
                    alt="Wedding couple celebration under festive lights and petals"
                    fill
                    loading="eager"
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 42vw, 22vw"
                    className="object-cover object-[50%_18%] transition-transform duration-700 hover:scale-105"
                  />
                </div>

                {/* Official Business Card Interactive 3D Flip */}
                <div className="space-y-2">
                  <button
                    type="button"
                    onClick={() => setCardFlipped((prev) => !prev)}
                    data-cursor="FLIP"
                    aria-label="Flip official Tradesilo business card between front and back"
                    className="perspective-1200 group block w-full text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <div
                      className={`preserve-3d relative aspect-[683/454] w-full transition-transform duration-700 ${
                        cardFlipped ? "rotate-y-180" : ""
                      }`}
                    >
                      <div className="backface-hidden absolute inset-0 overflow-hidden rounded-xl border border-gold/50 shadow-lg">
                        <Image
                          src="/images/brand/card-front.png"
                          alt="Official TRADESILO Business Card Front"
                          fill
                          loading="eager"
                          sizes="(max-width: 1024px) 42vw, 22vw"
                          className="object-cover"
                        />
                      </div>
                      <div className="backface-hidden rotate-y-180 absolute inset-0 overflow-hidden rounded-xl border border-gold/50 shadow-lg">
                        <Image
                          src="/images/brand/card-back.png"
                          alt="Official TRADESILO Business Card Back showing services"
                          fill
                          loading="eager"
                          sizes="(max-width: 1024px) 42vw, 22vw"
                          className="object-cover"
                        />
                      </div>
                    </div>
                  </button>
                  <div className="flex items-center justify-between text-[10px] font-semibold tracking-[0.16em] text-midnight/65 uppercase">
                    <span>Official Identity Card</span>
                    <button
                      type="button"
                      onClick={() => setCardFlipped((prev) => !prev)}
                      className="inline-flex items-center gap-1 text-burgundy hover:text-gold"
                    >
                      <RotateCw className="h-3 w-3" />
                      <span>{cardFlipped ? "Front" : "Flip"}</span>
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Three Editorial Pillars */}
        <div className="about-pillars-grid mt-20 grid grid-cols-1 gap-6 md:grid-cols-3">
          {ABOUT_PILLARS.map((pillar) => (
            <article
              key={pillar.number}
              className="about-pillar group relative overflow-hidden rounded-2xl border border-midnight/12 bg-white/75 p-8 shadow-sm transition-all duration-500 hover:-translate-y-1 hover:border-gold hover:shadow-xl"
            >
              <div className="absolute top-0 right-0 left-0 h-[2px] origin-left scale-x-0 bg-gold transition-transform duration-500 group-hover:scale-x-100" />
              <span className="font-display text-4xl font-semibold text-gold">
                {pillar.number}
              </span>
              <h3 className="mt-4 text-sm font-bold tracking-[0.18em] text-midnight uppercase">
                {pillar.number} — {pillar.title}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-midnight/75">
                {pillar.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
