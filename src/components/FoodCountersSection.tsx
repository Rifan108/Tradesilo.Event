"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChefHat,
  Flame,
  Leaf,
  ShieldCheck,
  Sparkles,
  UtensilsCrossed,
  X,
  Eye,
  BookOpen,
  Check,
} from "lucide-react";
import {
  FOOD_COUNTERS,
  FOOD_TRUST_BADGES,
  LIVE_EVENTS_MENU_CATEGORIES,
} from "@/data/food";
import { setupSectionReveals } from "@/lib/reveal";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";

interface FoodCountersSectionProps {
  onBookFoodCounters: () => void;
  onBookFullMenu: () => void;
}

const TRUST_ICONS = [
  Sparkles,
  UtensilsCrossed,
  Leaf,
  ChefHat,
  ShieldCheck,
];

export function FoodCountersSection({
  onBookFoodCounters,
  onBookFullMenu,
}: FoodCountersSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activePoster, setActivePoster] = useState<
    "counters" | "menu" | null
  >(null);
  const { scrollTo, reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActivePoster(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    return setupSectionReveals(
      sectionRef.current,
      [
        { selector: ".food-head", y: 24, stagger: 0.08 },
        { selector: ".food-row", y: 30, stagger: 0.1 },
        { selector: ".menu-card", y: 24, stagger: 0.06 },
      ],
      reducedMotion
    );
  }, [reducedMotion]);

  const handleBook = (fullMenu = false) => {
    if (fullMenu) {
      onBookFullMenu();
    } else {
      onBookFoodCounters();
    }
    scrollTo("#contact", -80);
  };

  const accentCardClasses = (
    accent: "cream" | "orange" | "espresso" | "ivory"
  ) => {
    switch (accent) {
      case "cream":
        return "border-gold/40 bg-[#F3DFC1] text-midnight";
      case "orange":
        return "border-orange/40 bg-orange text-ivory";
      case "espresso":
        return "border-gold/30 bg-[#1B0F08] text-ivory";
      case "ivory":
      default:
        return "border-midnight/15 bg-white text-midnight";
    }
  };

  const accentTitleClasses = (
    accent: "cream" | "orange" | "espresso" | "ivory"
  ) => {
    switch (accent) {
      case "cream":
        return "text-midnight";
      case "orange":
        return "text-champagne";
      case "espresso":
        return "text-gold";
      case "ivory":
      default:
        return "text-orange";
    }
  };

  return (
    <section
      id="food-counters"
      ref={sectionRef}
      className="relative overflow-hidden bg-ivory py-20 text-midnight sm:py-28 lg:py-32"
    >
      {/* Subtle warm geometric accents referencing the poster */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 -right-28 h-80 w-80 rounded-full border border-orange/20"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-72 w-72 rounded-full border border-gold/30"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Banner */}
        <div className="flex flex-col items-center text-center">
          <div className="food-head inline-flex items-center gap-2 rounded-full bg-orange px-5 py-2 text-[11px] font-bold tracking-[0.22em] text-ivory uppercase shadow-md">
            <Flame className="h-3.5 w-3.5 text-champagne" />
            <span>Live Culinary Experiences</span>
          </div>

          <h2 className="food-head mt-6 font-display text-4xl leading-[1.0] font-semibold tracking-tight text-midnight sm:text-5xl lg:text-6xl">
            TASTE THE MOMENT.
            <span className="mt-1 block italic text-orange">
              CELEBRATE THE FLAVOUR!
            </span>
          </h2>

          <p className="food-head mt-5 max-w-2xl text-base font-medium text-midnight/80 sm:text-lg">
            Live Food Counters for Weddings, Parties &amp; All Occasions.
          </p>

          <div className="food-head mt-5 flex flex-wrap items-center justify-center gap-4">
            <button
              type="button"
              onClick={() => setActivePoster("counters")}
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-orange uppercase underline decoration-gold/70 underline-offset-4 transition-colors hover:text-burgundy"
            >
              <Eye className="h-3.5 w-3.5" />
              <span>Inspect Live Counters Poster</span>
            </button>
            <span className="text-midnight/30">•</span>
            <button
              type="button"
              onClick={() => setActivePoster("menu")}
              className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.16em] text-burgundy uppercase underline decoration-gold/70 underline-offset-4 transition-colors hover:text-orange"
            >
              <BookOpen className="h-3.5 w-3.5" />
              <span>Inspect Live Events Menu Poster</span>
            </button>
          </div>
        </div>

        {/* 5 Alternating Signature Food Rows */}
        <div className="food-rows-wrap mt-14 space-y-6 sm:mt-16 sm:space-y-9">
          {FOOD_COUNTERS.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            return (
              <article
                key={item.id}
                className="food-row group grid grid-cols-1 items-center gap-6 overflow-hidden rounded-[1.75rem] border border-orange/25 bg-gradient-to-br from-orange to-[#df5c10] p-4 text-ivory shadow-[0_18px_45px_rgba(243,107,25,0.22)] transition-transform duration-500 hover:-translate-y-1 sm:rounded-[2rem] sm:p-6 lg:grid-cols-12 lg:gap-10"
              >
                {/* Dish Image */}
                <div
                  className={`relative aspect-[4/3] overflow-hidden rounded-2xl border-2 border-champagne/60 bg-midnight shadow-xl sm:rounded-3xl lg:col-span-5 ${
                    isReversed ? "lg:order-2" : "lg:order-1"
                  }`}
                >
                  <Image
                    src={item.image}
                    alt={`${item.name} — ${item.tagline}`}
                    fill
                    loading="eager"
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className={`${item.objectPosition ?? "object-center"} object-cover transition-transform duration-700 group-hover:scale-105`}
                  />
                  <span className="absolute top-3.5 left-3.5 rounded-full bg-midnight/80 px-3 py-1 text-[10px] font-bold tracking-[0.2em] text-champagne uppercase backdrop-blur-sm">
                    Live Station 0{idx + 1}
                  </span>
                </div>

                {/* Editorial Food Copy */}
                <div
                  className={`px-1 py-2 sm:px-4 lg:col-span-7 ${
                    isReversed ? "lg:order-1 lg:pl-8" : "lg:order-2 lg:pr-8"
                  }`}
                >
                  <p className="text-[11px] font-bold tracking-[0.24em] text-champagne uppercase sm:text-xs">
                    Prepared Fresh On Site
                  </p>
                  <h3 className="mt-2 font-display text-2xl font-bold tracking-wide text-champagne sm:text-4xl lg:text-5xl">
                    {item.name}
                  </h3>
                  <p className="mt-2 text-base font-semibold text-ivory sm:text-xl">
                    &ldquo;{item.tagline}&rdquo;
                  </p>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-ivory/90 sm:mt-4 sm:text-base">
                    {item.description}
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* Complete Live Events Menu Showcase (From Uploaded LIVE EVENTS MENU Reference) */}
        <div className="mt-20 rounded-3xl border border-midnight/12 bg-white/75 p-6 shadow-sm sm:p-10">
          <div className="flex flex-col justify-between gap-6 border-b border-midnight/10 pb-8 lg:flex-row lg:items-end">
            <div>
              <span className="text-[11px] font-bold tracking-[0.26em] text-orange uppercase">
                Full Catering &amp; Counter Selection
              </span>
              <h3 className="mt-2 font-display text-3xl font-semibold text-midnight sm:text-4xl lg:text-5xl">
                LIVE EVENTS MENU
              </h3>
              <p className="mt-2 max-w-2xl text-sm text-midnight/75 sm:text-base">
                Complete wedding and party culinary spreads—from welcome juices,
                soups, starters, and special grills to Kerala breads, biryanis,
                mandi, curries, and Indo-Chinese stations.
              </p>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => setActivePoster("menu")}
                className="inline-flex items-center gap-2 rounded-full border border-midnight/25 px-5 py-3 text-[11px] font-bold tracking-[0.16em] text-midnight uppercase transition-colors hover:border-orange hover:text-orange"
              >
                <Eye className="h-3.5 w-3.5" />
                <span>View Menu Card</span>
              </button>
              <MagneticButton
                onClick={() => handleBook(true)}
                className="rounded-full bg-midnight px-6 py-3 text-[11px] font-bold tracking-[0.16em] text-gold uppercase hover:bg-orange hover:text-ivory"
              >
                BOOK FULL EVENTS MENU
              </MagneticButton>
            </div>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {LIVE_EVENTS_MENU_CATEGORIES.map((category) => (
              <article
                key={category.id}
                className={`menu-card flex flex-col justify-between rounded-2xl border p-6 shadow-sm transition-transform duration-300 hover:-translate-y-1 ${accentCardClasses(
                  category.accent
                )}`}
              >
                <div>
                  <h4
                    className={`font-display text-2xl font-bold tracking-wide uppercase ${accentTitleClasses(
                      category.accent
                    )}`}
                  >
                    {category.title}
                  </h4>
                  <ul className="mt-4 space-y-2 text-sm">
                    {category.items.map((dish) => (
                      <li key={dish} className="flex items-start gap-2">
                        <Check
                          className={`mt-0.5 h-3.5 w-3.5 shrink-0 ${
                            category.accent === "orange"
                              ? "text-champagne"
                              : category.accent === "espresso"
                                ? "text-gold"
                                : "text-orange"
                          }`}
                        />
                        <span className="leading-snug">{dish}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>

        {/* Poster Trust Badges & CTA Banner */}
        <div className="mt-12 rounded-3xl border border-orange/30 bg-white/80 p-6 shadow-sm sm:p-10">
          <div className="grid grid-cols-2 gap-3.5 sm:grid-cols-3 sm:gap-4 lg:grid-cols-5">
            {FOOD_TRUST_BADGES.map((badge, idx) => {
              const Icon = TRUST_ICONS[idx % TRUST_ICONS.length];
              return (
                <div
                  key={badge}
                  className="flex flex-col items-center rounded-2xl border border-orange/15 bg-ivory/70 px-3 py-4 text-center"
                >
                  <Icon className="h-5 w-5 text-orange" />
                  <span className="mt-2 text-[11px] font-bold tracking-[0.14em] text-midnight uppercase">
                    {badge}
                  </span>
                </div>
              );
            })}
          </div>

          <div className="mt-8 flex flex-col items-center justify-between gap-5 border-t border-midnight/10 pt-8 md:flex-row">
            <div>
              <p className="font-display text-2xl font-semibold text-midnight sm:text-3xl">
                Customized Packages Available.
              </p>
              <p className="mt-1 text-sm text-midnight/75">
                Tailored counter selections for intimate gatherings and grand
                weddings across Karnataka &amp; Kerala.
              </p>
            </div>

            <MagneticButton
              onClick={() => handleBook(false)}
              cursorLabel="BOOK"
              className="w-full rounded-full bg-orange px-8 py-4 text-xs font-bold tracking-[0.18em] text-ivory uppercase shadow-[0_12px_30px_rgba(243,107,25,0.28)] hover:bg-midnight hover:text-gold md:w-auto"
            >
              BOOK LIVE FOOD COUNTERS
            </MagneticButton>
          </div>
        </div>
      </div>

      {/* Food Posters Lightbox */}
      <AnimatePresence>
        {activePoster && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActivePoster(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-midnight/92 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className={`relative w-full rounded-2xl border border-gold/40 bg-obsidian p-4 ${
                activePoster === "menu" ? "max-w-4xl" : "max-w-lg"
              }`}
            >
              <button
                type="button"
                onClick={() => setActivePoster(null)}
                aria-label="Close food poster"
                className="absolute top-3 right-3 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full bg-midnight text-gold hover:bg-gold hover:text-midnight"
              >
                <X className="h-4 w-4" />
              </button>
              <div
                className={`relative w-full overflow-hidden rounded-xl ${
                  activePoster === "menu"
                    ? "aspect-[1024/760] min-h-[240px]"
                    : "aspect-[683/1024] min-h-[360px]"
                }`}
              >
                <Image
                  src={
                    activePoster === "menu"
                      ? "/images/references/poster-live-events-menu.jpg"
                      : "/images/references/poster-food-counters.jpg"
                  }
                  alt={
                    activePoster === "menu"
                      ? "Tradesilo Live Events Menu Poster"
                      : "Tradesilo Live Food Counters Promotional Poster"
                  }
                  fill
                  loading="eager"
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
