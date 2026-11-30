"use client";

import React, { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import {
  ArrowUpRight,
  Check,
  Sparkles,
  X,
  Maximize2,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";
import {
  DECORATION_SERVICES,
  SFX_SERVICES,
  PRODUCTION_SERVICES,
  OFFICIAL_COLLATERAL,
  type ServiceItem,
} from "@/data/services";
import { setupSectionReveals } from "@/lib/reveal";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";

interface ServicesSectionProps {
  onSelectServiceForEnquiry: (enquiryKey: string) => void;
}

export function ServicesSection({
  onSelectServiceForEnquiry,
}: ServicesSectionProps) {
  const sectionRef = useRef<HTMLElement | null>(null);
  const [activeService, setActiveService] = useState<ServiceItem | null>(null);
  const [collateralLightbox, setCollateralLightbox] = useState<
    (typeof OFFICIAL_COLLATERAL)[number] | null
  >(null);
  const { scrollTo, reducedMotion } = useSmoothScroll();

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setActiveService(null);
        setCollateralLightbox(null);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  useEffect(() => {
    return setupSectionReveals(
      sectionRef.current,
      [
        { selector: ".services-intro", y: 26, stagger: 0.08 },
        { selector: ".decor-card", y: 28, stagger: 0.06 },
        { selector: ".sfx-card", y: 28, stagger: 0.06 },
        { selector: ".prod-card", y: 24, stagger: 0.06 },
      ],
      reducedMotion
    );
  }, [reducedMotion]);

  const handlePlanService = (service: ServiceItem) => {
    setActiveService(null);
    onSelectServiceForEnquiry(service.enquiryKey);
    scrollTo("#contact", -80);
  };

  return (
    <section id="services" ref={sectionRef} className="relative bg-midnight">
      {/* Main Services Header */}
      <div className="border-t border-gold/15 pt-24 pb-16 sm:pt-32 sm:pb-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
            <div>
              <div className="services-intro flex items-center gap-3">
                <span className="text-[11px] font-bold tracking-[0.28em] text-gold uppercase">
                  Our Services
                </span>
                <span className="h-[1px] w-16 bg-gold/60" />
              </div>

              <h2 className="services-intro mt-4 font-display text-4xl leading-[0.98] font-semibold tracking-tight text-ivory sm:text-5xl lg:text-6xl">
                EVERY DETAIL.
                <br />
                EVERY EXPERIENCE.
                <span className="mt-1 block italic text-gold">
                  PERFECTLY PLANNED.
                </span>
              </h2>
            </div>

            <div className="services-intro flex flex-wrap gap-2.5">
              {[
                { label: "A · Event Decoration", href: "#category-decoration" },
                { label: "B · SFX & Entertainment", href: "#experiences" },
                { label: "C · Production & Experiences", href: "#category-production" },
              ].map((tab) => (
                <button
                  key={tab.href}
                  type="button"
                  onClick={() => scrollTo(tab.href, -90)}
                  className="rounded-full border border-gold/30 bg-obsidian px-4 py-2 text-[11px] font-semibold tracking-[0.14em] text-champagne uppercase transition-colors hover:border-gold hover:bg-gold hover:text-midnight"
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* CATEGORY A: EVENT DECORATION */}
      <div
        id="category-decoration"
        className="mx-auto max-w-7xl px-4 pb-24 sm:px-6 lg:px-8"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-gold/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-bold tracking-[0.24em] text-champagne/80 uppercase">
              Category A
            </span>
            <h3 className="mt-1 font-display text-3xl font-semibold text-ivory sm:text-4xl">
              Event Decoration
            </h3>
          </div>
          <p className="max-w-md text-sm text-ivory/70">
            Ten curated decor disciplines blending fresh floral craft, luxury
            drapery, and signature stage styling.
          </p>
        </div>

        <div className="decor-grid grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {DECORATION_SERVICES.map((service, index) => (
            <article
              key={service.id}
              onClick={() => setActiveService(service)}
              data-cursor="EXPLORE"
              className={`decor-card group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border border-gold/15 bg-obsidian transition-all duration-500 hover:-translate-y-1 hover:border-gold/70 ${
                index === 0 ? "sm:col-span-2 lg:col-span-2" : ""
              }`}
            >
              <div
                className={`relative w-full overflow-hidden ${
                  index === 0 ? "aspect-[16/10]" : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={service.image}
                  alt={service.title}
                  fill
                  loading="eager"
                  sizes={
                    index === 0
                      ? "(max-width: 1024px) 100vw, 50vw"
                      : "(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                  }
                  className={`${service.objectPosition ?? "object-center"} object-cover transition-transform duration-700 group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/90 via-obsidian/15 to-transparent" />
                <span className="absolute top-3.5 left-3.5 rounded-full border border-gold/30 bg-midnight/75 px-3 py-1 text-[10px] font-semibold tracking-[0.18em] text-champagne uppercase backdrop-blur-sm">
                  0{index + 1}
                </span>
              </div>

              <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h4 className="font-display text-2xl font-semibold text-ivory transition-colors duration-300 group-hover:text-gold">
                    {service.title}
                  </h4>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-ivory/70 sm:text-sm">
                    {service.description}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between border-t border-ivory/10 pt-4 text-[11px] font-semibold tracking-[0.16em] text-champagne uppercase">
                  <span className="transition-colors group-hover:text-gold">
                    Explore Service
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-gold transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* CATEGORY B: SPECIAL EFFECTS & ENTERTAINMENT (Deep Burgundy + Black Cinematic Direction) */}
      <div
        id="experiences"
        className="relative overflow-hidden border-y border-gold/20 bg-gradient-to-b from-burgundy/40 via-[#2a0710] to-midnight py-24 sm:py-32"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <div className="flex items-center gap-3">
                <Sparkles className="h-4 w-4 text-gold" />
                <span className="text-[11px] font-bold tracking-[0.28em] text-champagne uppercase">
                  Category B · Experiences &amp; SFX
                </span>
              </div>
              <h3 className="mt-3 font-display text-4xl leading-tight font-semibold text-ivory sm:text-5xl">
                Special Effects &amp;
                <span className="ml-2 italic text-gold">Entertainment</span>
              </h3>
            </div>
            <p className="max-w-lg text-sm leading-relaxed text-ivory/80 sm:text-base">
              Choreographed cold pyro fountains, floor-hugging low fog, laser
              shows, foam arenas, and signature butterfly moments engineered for
              breathless stage reveals.
            </p>
          </div>

          <div className="sfx-grid grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
            {SFX_SERVICES.map((sfx, idx) => (
              <article
                key={sfx.id}
                onClick={() => setActiveService(sfx)}
                data-cursor="DETAILS"
                className="sfx-card group relative aspect-[4/3] cursor-pointer overflow-hidden rounded-2xl border border-gold/25 bg-midnight shadow-[0_20px_50px_rgba(0,0,0,0.55)] transition-all duration-500 hover:border-gold"
              >
                <Image
                  src={sfx.image}
                  alt={sfx.title}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  className={`${sfx.objectPosition ?? "object-center"} object-cover transition-transform duration-700 ease-out group-hover:scale-110`}
                />
                {/* Cinematic vignette */}
                <div className="absolute inset-0 bg-gradient-to-t from-midnight via-midnight/30 to-transparent transition-opacity duration-500 group-hover:via-midnight/20" />

                {/* Animated gold border inset */}
                <div className="pointer-events-none absolute inset-3 rounded-xl border border-gold/0 transition-all duration-500 group-hover:border-gold/60" />

                <div className="absolute inset-x-0 bottom-0 p-6">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-[0.24em] text-gold uppercase">
                      SFX 0{idx + 1}
                    </span>
                    <span className="inline-flex translate-y-2 items-center gap-1 text-[10px] font-semibold tracking-[0.18em] text-champagne uppercase opacity-0 transition-all duration-300 group-hover:translate-y-0 group-hover:opacity-100">
                      View Details <ArrowUpRight className="h-3.5 w-3.5 text-gold" />
                    </span>
                  </div>

                  <h4 className="mt-1.5 font-display text-3xl font-semibold text-ivory transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-champagne">
                    {sfx.title}
                  </h4>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ivory/75">
                    {sfx.subtitle} — {sfx.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* CATEGORY C: EVENT PRODUCTION & EXPERIENCES + OFFICIAL BRAND PORTFOLIO SWIPER */}
      <div
        id="category-production"
        className="mx-auto max-w-7xl px-4 py-24 sm:px-6 sm:py-32 lg:px-8"
      >
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-gold/15 pb-6 sm:flex-row sm:items-end">
          <div>
            <span className="text-[11px] font-bold tracking-[0.24em] text-gold uppercase">
              Category C · All Under One Roof
            </span>
            <h3 className="mt-1 font-display text-3xl font-semibold text-ivory sm:text-4xl lg:text-5xl">
              Event Production &amp; Experiences
            </h3>
          </div>
          <p className="max-w-md text-sm text-ivory/70">
            Complete production capabilities from live culinary counters and
            welcome hospitality to Muttipat, grooming, aerial drones, and film.
          </p>
        </div>

        <div className="prod-grid grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {PRODUCTION_SERVICES.map((prod, idx) => (
            <article
              key={prod.id}
              onClick={() => setActiveService(prod)}
              data-cursor="VIEW"
              className="prod-card group relative flex cursor-pointer flex-col items-stretch overflow-hidden rounded-2xl border border-gold/15 bg-obsidian transition-all duration-400 hover:border-gold/65 sm:flex-row"
            >
              <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden sm:aspect-auto sm:min-h-[156px] sm:w-36">
                <Image
                  src={prod.image}
                  alt={prod.title}
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 100vw, 144px"
                  className={`${prod.objectPosition ?? "object-center"} object-cover transition-transform duration-700 group-hover:scale-110`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-obsidian/50 to-transparent sm:bg-gradient-to-r sm:from-transparent sm:to-obsidian/35" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-5">
                <div>
                  <span className="text-[10px] font-bold tracking-[0.2em] text-gold/80 uppercase">
                    0{idx + 1} · Production
                  </span>
                  <h4 className="mt-1 font-display text-2xl font-semibold text-ivory transition-colors group-hover:text-gold">
                    {prod.title}
                  </h4>
                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-ivory/70">
                    {prod.description}
                  </p>
                </div>

                <div className="mt-3 flex items-center gap-1.5 text-[10px] font-semibold tracking-[0.18em] text-champagne uppercase">
                  <span>Explore</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-gold transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Official Brand Portfolio & Reference Posters Carousel (Swiper.js) */}
        <div className="mt-20 rounded-3xl border border-gold/20 bg-obsidian p-6 sm:p-10">
          <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <span className="text-[11px] font-bold tracking-[0.26em] text-gold uppercase">
                Official Brand Lookbook
              </span>
              <h4 className="mt-1 font-display text-2xl font-semibold text-ivory sm:text-3xl">
                Tradesilo Promotional Showcase &amp; Brand Identity
              </h4>
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                aria-label="Previous brand showcase"
                className="collateral-prev inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-midnight"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                aria-label="Next brand showcase"
                className="collateral-next inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/30 text-gold transition-colors hover:bg-gold hover:text-midnight"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          <Swiper
            modules={[Navigation, Pagination]}
            spaceBetween={20}
            slidesPerView={1.15}
            navigation={{
              prevEl: ".collateral-prev",
              nextEl: ".collateral-next",
            }}
            pagination={{ clickable: true }}
            breakpoints={{
              640: { slidesPerView: 2.1 },
              1024: { slidesPerView: 3.2 },
              1280: { slidesPerView: 4 },
            }}
            className="!pb-11"
          >
            {OFFICIAL_COLLATERAL.map((doc) => (
              <SwiperSlide key={doc.id}>
                <button
                  type="button"
                  onClick={() => setCollateralLightbox(doc)}
                  data-cursor="INSPECT"
                  className="group block w-full overflow-hidden rounded-2xl border border-gold/20 bg-midnight text-left transition-all duration-300 hover:border-gold"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-midnight">
                    <Image
                      src={doc.image}
                      alt={doc.title}
                      fill
                      loading="eager"
                      sizes="(max-width: 640px) 80vw, (max-width: 1024px) 45vw, 24vw"
                      className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                    />
                    <span className="absolute top-3 right-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-midnight/80 text-gold backdrop-blur-sm">
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </div>
                  <div className="p-4">
                    <span className="text-[10px] font-bold tracking-[0.2em] text-gold uppercase">
                      {doc.tag}
                    </span>
                    <h5 className="mt-1 font-display text-lg font-semibold text-ivory">
                      {doc.title}
                    </h5>
                    <p className="mt-0.5 line-clamp-1 text-xs text-ivory/65">
                      {doc.subtitle}
                    </p>
                  </div>
                </button>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </div>

      {/* Service Detail Modal */}
      <AnimatePresence>
        {activeService && (
          <motion.div
            key="service-detail-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveService(null)}
            className="fixed inset-0 z-[75] flex items-center justify-center bg-midnight/85 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ duration: 0.3 }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="service-modal-title"
              className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-3xl border border-gold/40 bg-obsidian shadow-2xl md:grid-cols-12"
            >
              <button
                type="button"
                onClick={() => setActiveService(null)}
                aria-label="Close service details"
                className="absolute top-4 right-4 z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border border-gold/35 bg-midnight/85 text-gold transition-colors hover:bg-gold hover:text-midnight"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="relative aspect-[4/3] min-h-[240px] md:col-span-5 md:aspect-auto md:min-h-[380px]">
                <Image
                  src={activeService.image}
                  alt={activeService.title}
                  fill
                  loading="eager"
                  sizes="(max-width: 768px) 100vw, 40vw"
                  className={`${activeService.objectPosition ?? "object-center"} object-cover`}
                />
              </div>

              <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-7">
                <div>
                  <span className="text-[10px] font-bold tracking-[0.25em] text-gold uppercase">
                    {activeService.subtitle}
                  </span>
                  <h4
                    id="service-modal-title"
                    className="mt-2 font-display text-3xl font-semibold text-ivory sm:text-4xl"
                  >
                    {activeService.title}
                  </h4>
                  <p className="mt-4 text-sm leading-relaxed text-ivory/80">
                    {activeService.description}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-ivory/10 pt-5">
                    {activeService.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-xs text-champagne sm:text-sm"
                      >
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-8 flex flex-wrap gap-3">
                  <MagneticButton
                    onClick={() => handlePlanService(activeService)}
                    className="rounded-full bg-gold px-6 py-3 text-xs font-bold tracking-[0.16em] text-midnight uppercase hover:bg-champagne"
                  >
                    Request This Service
                  </MagneticButton>
                  <button
                    type="button"
                    onClick={() => setActiveService(null)}
                    className="rounded-full border border-ivory/25 px-5 py-3 text-xs font-medium tracking-[0.14em] text-ivory/80 uppercase hover:border-gold hover:text-gold"
                  >
                    Close
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Official Collateral Lightbox */}
      <AnimatePresence>
        {collateralLightbox && (
          <motion.div
            key="collateral-lightbox"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setCollateralLightbox(null)}
            className="fixed inset-0 z-[80] flex items-center justify-center bg-midnight/95 p-4 backdrop-blur-md"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.94 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              onClick={(e) => e.stopPropagation()}
              className="relative flex max-h-[90vh] w-full max-w-3xl flex-col items-center rounded-2xl border border-gold/30 bg-obsidian p-4 sm:p-6"
            >
              <button
                type="button"
                onClick={() => setCollateralLightbox(null)}
                aria-label="Close reference viewer"
                className="absolute top-3 right-3 z-10 inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 bg-midnight text-gold hover:bg-gold hover:text-midnight"
              >
                <X className="h-5 w-5" />
              </button>
              <div className="relative h-[68vh] min-h-[340px] w-full">
                <Image
                  src={collateralLightbox.image}
                  alt={collateralLightbox.title}
                  fill
                  loading="eager"
                  sizes="90vw"
                  className="object-contain"
                />
              </div>
              <div className="mt-4 text-center">
                <p className="text-[10px] font-bold tracking-[0.24em] text-gold uppercase">
                  {collateralLightbox.tag}
                </p>
                <h5 className="mt-1 font-display text-2xl font-semibold text-ivory">
                  {collateralLightbox.title}
                </h5>
                <p className="text-xs text-ivory/70">
                  {collateralLightbox.subtitle}
                </p>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
