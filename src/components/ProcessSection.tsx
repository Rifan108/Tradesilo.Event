"use client";

import React, { useEffect, useRef, useState } from "react";
import { PROCESS_STEPS } from "@/data/brand";
import { setupSectionReveals } from "@/lib/reveal";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function ProcessSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeStep, setActiveStep] = useState(0);
  const { reducedMotion } = useSmoothScroll();

  useEffect(() => {
    return setupSectionReveals(
      sectionRef.current,
      [
        { selector: ".proc-head", y: 24, stagger: 0.08 },
        { selector: ".proc-track-fill", scaleXOnly: true, duration: 1.0 },
        { selector: ".proc-vertical-fill", scaleYOnly: true, duration: 1.0 },
        { selector: ".proc-step-card", y: 24, stagger: 0.09 },
      ],
      reducedMotion
    );
  }, [reducedMotion]);

  return (
    <section
      id="process"
      ref={sectionRef}
      className="relative overflow-hidden bg-ivory py-24 text-midnight sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <div className="proc-head flex items-center gap-3">
            <span className="text-[11px] font-bold tracking-[0.28em] text-burgundy uppercase">
              Event Planning Process
            </span>
            <span className="h-[1px] w-16 bg-gold" />
          </div>

          <h2 className="proc-head mt-4 font-display text-4xl leading-[0.98] font-semibold tracking-tight text-midnight sm:text-5xl lg:text-6xl">
            FROM YOUR VISION
            <span className="mt-1 block italic text-burgundy">
              TO THE CELEBRATION.
            </span>
          </h2>
        </div>

        {/* Desktop Horizontal Animated Timeline */}
        <div className="proc-desktop-timeline relative mt-16 hidden lg:block">
          {/* Connecting Line */}
          <div className="relative mx-12 h-[2px] bg-midnight/15">
            <div className="proc-track-fill h-full w-full origin-left bg-gold" />
          </div>

          <div className="-mt-5 grid grid-cols-5 gap-5">
            {PROCESS_STEPS.map((item, idx) => {
              const isSelected = activeStep === idx;
              return (
                <button
                  key={item.step}
                  type="button"
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className="proc-step-card group flex flex-col items-start text-left focus:outline-none"
                >
                  <div
                    className={`relative z-10 flex h-10 w-10 items-center justify-center rounded-full border-2 text-xs font-bold transition-all duration-300 ${
                      isSelected
                        ? "scale-110 border-gold bg-midnight text-gold shadow-lg"
                        : "border-gold bg-ivory text-midnight group-hover:bg-gold"
                    }`}
                  >
                    {item.step}
                  </div>

                  <div
                    className={`mt-6 w-full rounded-2xl border p-6 transition-all duration-300 ${
                      isSelected
                        ? "border-gold bg-midnight text-ivory shadow-xl"
                        : "border-midnight/12 bg-white/80 text-midnight hover:border-gold/70"
                    }`}
                  >
                    <span
                      className={`text-[10px] font-bold tracking-[0.22em] uppercase ${
                        isSelected ? "text-gold" : "text-burgundy"
                      }`}
                    >
                      Step {item.step}
                    </span>
                    <h3
                      className={`mt-2 font-display text-xl font-semibold leading-snug ${
                        isSelected ? "text-champagne" : "text-midnight"
                      }`}
                    >
                      {item.title}
                    </h3>
                    <p
                      className={`mt-2.5 text-xs leading-relaxed ${
                        isSelected ? "text-ivory/80" : "text-midnight/75"
                      }`}
                    >
                      {item.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Mobile & Tablet Vertical Timeline */}
        <div className="proc-mobile-timeline relative mt-12 pl-8 lg:hidden">
          <div className="absolute top-2 bottom-2 left-3 w-[2px] bg-midnight/15">
            <div className="proc-vertical-fill h-full w-full origin-top bg-gold" />
          </div>

          <div className="space-y-6">
            {PROCESS_STEPS.map((item) => (
              <div
                key={item.step}
                className="proc-step-card relative rounded-2xl border border-midnight/12 bg-white/85 p-6 shadow-sm"
              >
                <span className="absolute top-6 -left-[34px] flex h-8 w-8 items-center justify-center rounded-full border-2 border-gold bg-midnight text-[11px] font-bold text-gold">
                  {item.step}
                </span>
                <span className="text-[10px] font-bold tracking-[0.22em] text-burgundy uppercase">
                  {item.step} — Process
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-midnight">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-midnight/75">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
