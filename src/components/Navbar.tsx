"use client";

import React, { useEffect, useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X, Phone, Instagram, MessageCircle } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/brand";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeId, setActiveId] = useState<string>("hero");
  const [mobileOpen, setMobileOpen] = useState(false);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 48);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const checkpoints: Array<{ elementId: string; navId: string }> = [
      { elementId: "hero", navId: "hero" },
      { elementId: "about", navId: "about" },
      { elementId: "services", navId: "services" },
      { elementId: "experiences", navId: "experiences" },
      { elementId: "category-production", navId: "services" },
      { elementId: "gallery", navId: "gallery" },
      { elementId: "food-counters", navId: "food-counters" },
      { elementId: "contact", navId: "contact" },
    ];

    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      const scrollBottom = window.scrollY + window.innerHeight;
      const docHeight = document.documentElement.scrollHeight;

      if (docHeight > window.innerHeight && scrollBottom >= docHeight - 64) {
        setActiveId("contact");
        return;
      }

      const triggerLine = Math.min(280, window.innerHeight * 0.35);
      let current = "hero";

      for (const cp of checkpoints) {
        const el = document.getElementById(cp.elementId);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= triggerLine) {
          current = cp.navId;
        }
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const scheduleUpdate = () => {
      if (!rafId) {
        rafId = window.requestAnimationFrame(updateActiveSection);
      }
    };

    updateActiveSection();
    window.addEventListener("scroll", scheduleUpdate, { passive: true });
    window.addEventListener("resize", scheduleUpdate, { passive: true });

    return () => {
      if (rafId) window.cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", scheduleUpdate);
      window.removeEventListener("resize", scheduleUpdate);
    };
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const handleNavClick = (
    e: React.MouseEvent<HTMLElement>,
    href: string
  ) => {
    e.preventDefault();
    setMobileOpen(false);
    scrollTo(href, href === "#hero" ? 0 : -80);
  };

  return (
    <>
      <header
        className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ${
          scrolled
            ? "border-b border-gold/20 bg-midnight/90 py-2.5 shadow-[0_12px_40px_rgba(0,0,0,0.7)] backdrop-blur-xl"
            : "bg-gradient-to-b from-midnight/85 via-midnight/40 to-transparent py-4"
        }`}
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          {/* Official TRADESILO Logo — Preserved in original proportions */}
          <a
            href="#hero"
            onClick={(e) => handleNavClick(e, "#hero")}
            className="group relative flex shrink-0 items-center focus:outline-none focus-visible:ring-2 focus-visible:ring-gold"
            aria-label="TRADESILO EVENT PLANNERS — Back to Top"
          >
            <Image
              src="/images/brand/tradesilo-logo.png"
              alt="TRADESILO EVENT PLANNERS"
              width={537}
              height={421}
              priority
              className={`w-auto object-contain transition-all duration-500 ${
                scrolled ? "h-11 sm:h-12" : "h-13 sm:h-15"
              }`}
            />
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-4 lg:flex xl:gap-6 2xl:gap-8"
          >
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`group relative whitespace-nowrap py-1.5 text-[11px] font-medium tracking-[0.11em] uppercase transition-colors duration-300 xl:text-[12px] xl:tracking-[0.16em] ${
                    isActive
                      ? "text-gold"
                      : "text-ivory/80 hover:text-champagne"
                  }`}
                >
                  {item.label}
                  {isActive ? (
                    <motion.span
                      layoutId="nav-active-indicator"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 34,
                      }}
                      className="absolute right-0 bottom-0 left-0 h-[1.5px] bg-gold"
                    />
                  ) : (
                    <span className="absolute right-0 bottom-0 left-0 h-[1px] origin-left scale-x-0 bg-champagne/70 transition-transform duration-300 group-hover:scale-x-100" />
                  )}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-3">
            <div className="hidden lg:block">
              <MagneticButton
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                cursorLabel="BOOK"
                className="inline-flex whitespace-nowrap rounded-full bg-gold px-4 py-2.5 text-[10px] font-bold tracking-[0.14em] text-midnight uppercase shadow-[0_6px_24px_rgba(239,175,50,0.22)] hover:bg-champagne xl:px-5 xl:text-[11px] xl:tracking-[0.16em]"
              >
                PLAN YOUR EVENT
              </MagneticButton>
            </div>

            <button
              type="button"
              onClick={() => setMobileOpen((v) => !v)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-hidden={mobileOpen}
              tabIndex={mobileOpen ? -1 : 0}
              className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-gold/35 bg-midnight/75 text-gold backdrop-blur-md transition-colors hover:border-gold hover:bg-gold hover:text-midnight lg:hidden"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            key="mobile-drawer"
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{
              opacity: 1,
              clipPath: "inset(0 0 0% 0)",
              transition: { duration: 0.45, ease: [0.22, 1, 0.36, 1] },
            }}
            exit={{
              opacity: 0,
              clipPath: "inset(0 0 100% 0)",
              transition: { duration: 0.32, ease: [0.4, 0, 1, 1] },
            }}
            className="fixed inset-0 z-[60] flex flex-col justify-between overflow-y-auto bg-midnight px-6 pt-6 pb-8 lg:hidden"
          >
            <div>
              <div className="flex items-center justify-between border-b border-gold/15 pb-4">
                <Image
                  src="/images/brand/tradesilo-logo.png"
                  alt="TRADESILO EVENT PLANNERS"
                  width={537}
                  height={421}
                  className="h-12 w-auto object-contain"
                />
                <button
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close mobile navigation"
                  className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-gold/40 text-gold"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              <nav aria-label="Mobile Navigation" className="mt-8 space-y-2">
                {NAV_LINKS.map((item, idx) => (
                  <motion.a
                    key={item.id}
                    href={item.href}
                    onClick={(e) => handleNavClick(e, item.href)}
                    initial={{ opacity: 0, x: -18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.08 + idx * 0.045, duration: 0.35 }}
                    className={`flex items-baseline justify-between border-b border-ivory/10 py-3.5 transition-colors ${
                      activeId === item.id
                        ? "text-gold"
                        : "text-ivory hover:text-champagne"
                    }`}
                  >
                    <span className="font-display text-3xl font-medium tracking-wide">
                      {item.label}
                    </span>
                    <span className="text-xs font-semibold tracking-[0.2em] text-gold/70">
                      0{idx + 1}
                    </span>
                  </motion.a>
                ))}
              </nav>
            </div>

            <div className="mt-8 space-y-5">
              <a
                href="#contact"
                onClick={(e) => handleNavClick(e, "#contact")}
                className="flex w-full items-center justify-center rounded-full bg-gold px-6 py-4 text-xs font-bold tracking-[0.2em] text-midnight uppercase"
              >
                PLAN YOUR EVENT
              </a>

              <div className="grid grid-cols-3 gap-2 text-center text-xs">
                <a
                  href={`tel:${BRAND.phones[0].raw}`}
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-gold/20 bg-obsidian py-3 text-champagne"
                >
                  <Phone className="h-4 w-4 text-gold" />
                  <span>Call</span>
                </a>
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-gold/20 bg-obsidian py-3 text-champagne"
                >
                  <MessageCircle className="h-4 w-4 text-gold" />
                  <span>WhatsApp</span>
                </a>
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-1.5 rounded-xl border border-gold/20 bg-obsidian py-3 text-champagne"
                >
                  <Instagram className="h-4 w-4 text-gold" />
                  <span>Instagram</span>
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
