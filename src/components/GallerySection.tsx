"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Keyboard } from "swiper/modules";
import type { Swiper as SwiperInstance } from "swiper";
import "swiper/css";
import "swiper/css/navigation";
import { ChevronLeft, ChevronRight, Expand, X } from "lucide-react";
import {
  GALLERY_CATEGORIES,
  GALLERY_ITEMS,
  type GalleryCategory,
} from "@/data/gallery";
import { setupSectionReveals } from "@/lib/reveal";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function GallerySection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const swiperRef = useRef<SwiperInstance | null>(null);
  const [selectedCategory, setSelectedCategory] =
    useState<GalleryCategory>("ALL");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const { reducedMotion } = useSmoothScroll();

  const filteredItems = useMemo(() => {
    if (selectedCategory === "ALL") return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === selectedCategory);
  }, [selectedCategory]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (lightboxIndex === null) return;
      if (e.key === "Escape") setLightboxIndex(null);
      if (e.key === "ArrowRight") swiperRef.current?.slideNext();
      if (e.key === "ArrowLeft") swiperRef.current?.slidePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [lightboxIndex]);

  useEffect(() => {
    return setupSectionReveals(
      sectionRef.current,
      [{ selector: ".gallery-head", y: 24, stagger: 0.08 }],
      reducedMotion
    );
  }, [reducedMotion]);

  const spanClass = (aspect: "tall" | "wide" | "square") => {
    if (aspect === "tall") return "sm:row-span-2 min-h-[340px] sm:min-h-[540px]";
    if (aspect === "wide") return "lg:col-span-2 min-h-[260px]";
    return "min-h-[260px]";
  };

  return (
    <section
      id="gallery"
      ref={sectionRef}
      className="relative border-t border-gold/15 bg-midnight py-24 sm:py-32"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading + Filter Bar */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div>
            <div className="gallery-head flex items-center gap-3">
              <span className="text-[11px] font-bold tracking-[0.28em] text-gold uppercase">
                Cinematic Event Gallery
              </span>
              <span className="h-[1px] w-16 bg-gold/60" />
            </div>
            <h2 className="gallery-head mt-4 font-display text-4xl font-semibold tracking-tight text-ivory sm:text-5xl lg:text-6xl">
              THE ART OF
              <span className="ml-2 italic text-gold">CELEBRATION.</span>
            </h2>
          </div>

          {/* Filter Pills */}
          <div
            role="tablist"
            aria-label="Filter gallery by event category"
            className="gallery-head flex flex-wrap gap-2"
          >
            {GALLERY_CATEGORIES.map((cat) => {
              const active = selectedCategory === cat;
              return (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat)}
                  className={`relative rounded-full px-4 py-2 text-[11px] font-semibold tracking-[0.16em] uppercase transition-colors duration-300 ${
                    active
                      ? "bg-gold text-midnight"
                      : "border border-gold/25 bg-obsidian text-champagne/80 hover:border-gold hover:text-gold"
                  }`}
                >
                  {cat}
                </button>
              );
            })}
          </div>
        </div>

        {/* Dense Editorial Masonry Grid (zero CSS-column clipping or collapse) */}
        <div
          key={selectedCategory}
          className="mt-14 grid grid-flow-dense grid-cols-1 gap-5 sm:auto-rows-[260px] sm:grid-cols-2 lg:grid-cols-3"
        >
          {filteredItems.map((item, idx) => (
            <motion.figure
              key={item.id}
              initial={reducedMotion ? false : { opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: Math.min(idx * 0.03, 0.25) }}
              onClick={() => setLightboxIndex(idx)}
              data-cursor="VIEW"
              className={`group relative cursor-pointer overflow-hidden rounded-2xl border border-gold/15 bg-obsidian ${spanClass(
                item.aspect
              )}`}
            >
              <Image
                src={item.image}
                alt={item.title}
                fill
                loading="eager"
                sizes={
                  item.aspect === "wide"
                    ? "(max-width: 1024px) 100vw, 66vw"
                    : "(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                }
                className={`${item.objectPosition ?? "object-center"} object-cover transition-transform duration-700 ease-out group-hover:scale-105`}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-midnight/95 via-midnight/20 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-95" />

              <span className="absolute top-3.5 right-3.5 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/30 bg-midnight/75 text-gold opacity-0 backdrop-blur-sm transition-all duration-300 group-hover:opacity-100">
                <Expand className="h-4 w-4" />
              </span>

              <figcaption className="absolute inset-x-0 bottom-0 p-5">
                <span className="text-[10px] font-bold tracking-[0.22em] text-gold uppercase">
                  {item.category}
                </span>
                <h3 className="mt-1 font-display text-2xl font-semibold text-ivory transition-colors group-hover:text-champagne">
                  {item.title}
                </h3>
                <p className="mt-1 line-clamp-2 text-xs text-ivory/75">
                  {item.caption}
                </p>
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </div>

      {/* Fullscreen Lightbox Viewer with Swiper Navigation */}
      <AnimatePresence>
        {lightboxIndex !== null && (
          <motion.div
            key="gallery-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[80] flex flex-col items-center justify-center bg-midnight/95 p-4 backdrop-blur-md sm:p-8"
          >
            <button
              type="button"
              onClick={() => setLightboxIndex(null)}
              aria-label="Close fullscreen gallery"
              className="absolute top-4 right-4 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/40 bg-obsidian text-gold transition-colors hover:bg-gold hover:text-midnight sm:top-6 sm:right-6"
            >
              <X className="h-5 w-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl"
            >
              <Swiper
                modules={[Navigation, Keyboard]}
                initialSlide={lightboxIndex}
                keyboard={{ enabled: true }}
                navigation={{
                  prevEl: ".lb-prev",
                  nextEl: ".lb-next",
                }}
                onSwiper={(sw) => {
                  swiperRef.current = sw;
                }}
                onSlideChange={(sw) => setLightboxIndex(sw.activeIndex)}
                className="w-full"
              >
                {filteredItems.map((slide) => (
                  <SwiperSlide key={slide.id}>
                    <div className="flex flex-col items-center">
                      <div className="relative h-[66vh] min-h-[320px] w-full overflow-hidden rounded-2xl border border-gold/25 bg-obsidian">
                        <Image
                          src={slide.image}
                          alt={slide.title}
                          fill
                          loading="eager"
                          sizes="95vw"
                          className="object-contain"
                        />
                      </div>
                      <div className="mt-5 text-center">
                        <span className="text-[10px] font-bold tracking-[0.26em] text-gold uppercase">
                          {slide.category}
                        </span>
                        <h4 className="mt-1 font-display text-2xl font-semibold text-ivory sm:text-3xl">
                          {slide.title}
                        </h4>
                        <p className="mt-1 text-xs text-ivory/75 sm:text-sm">
                          {slide.caption}
                        </p>
                      </div>
                    </div>
                  </SwiperSlide>
                ))}
              </Swiper>

              {/* Custom Next/Prev Arrows */}
              <button
                type="button"
                aria-label="Previous gallery photograph"
                className="lb-prev absolute top-[33vh] left-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-midnight/85 text-gold backdrop-blur-sm transition-colors hover:bg-gold hover:text-midnight sm:-left-14"
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
              <button
                type="button"
                aria-label="Next gallery photograph"
                className="lb-next absolute top-[33vh] right-2 z-20 inline-flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-gold/40 bg-midnight/85 text-gold backdrop-blur-sm transition-colors hover:bg-gold hover:text-midnight sm:-right-14"
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
