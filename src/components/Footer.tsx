"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import { Instagram, Mail, MapPin, Phone, MessageCircle } from "lucide-react";
import { BRAND, NAV_LINKS } from "@/data/brand";
import { setupSectionReveals } from "@/lib/reveal";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function Footer() {
  const footerRef = useRef<HTMLElement | null>(null);
  const { scrollTo, reducedMotion } = useSmoothScroll();

  useEffect(() => {
    return setupSectionReveals(
      footerRef.current,
      [{ selector: ".footer-col", y: 22, stagger: 0.08 }],
      reducedMotion
    );
  }, [reducedMotion]);

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    scrollTo(href, href === "#hero" ? 0 : -80);
  };

  return (
    <footer
      ref={footerRef}
      className="relative border-t border-gold/25 bg-midnight pt-20 pb-12 text-ivory"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 pb-16 md:grid-cols-2 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="footer-col lg:col-span-4">
            <a
              href="#hero"
              onClick={(e) => handleLink(e, "#hero")}
              className="inline-block"
              aria-label="TRADESILO EVENT PLANNERS Home"
            >
              <Image
                src="/images/brand/tradesilo-logo.png"
                alt="TRADESILO EVENT PLANNERS"
                width={537}
                height={421}
                loading="eager"
                className="h-24 w-auto object-contain"
              />
            </a>
            <p className="mt-5 max-w-xs font-display text-lg italic text-champagne">
              &ldquo;{BRAND.tagline}&rdquo;
            </p>
            <p className="mt-3 max-w-sm text-xs leading-relaxed text-ivory/65">
              Luxury event decoration, synchronized special effects, full event
              production, photography, and live culinary counters crafted across
              Karnataka &amp; Kerala.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="footer-col lg:col-span-2">
            <h3 className="text-[11px] font-bold tracking-[0.24em] text-gold uppercase">
              Navigation
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm">
              {NAV_LINKS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    onClick={(e) => handleLink(e, item.href)}
                    className="text-ivory/75 transition-colors hover:text-gold"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Event Services */}
          <div className="footer-col lg:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.24em] text-gold uppercase">
              Event Services
            </h3>
            <ul className="mt-5 space-y-2.5 text-sm text-ivory/75">
              <li>
                <a
                  href="#category-decoration"
                  onClick={(e) => handleLink(e, "#category-decoration")}
                  className="transition-colors hover:text-gold"
                >
                  Wedding &amp; Haldi Decoration
                </a>
              </li>
              <li>
                <a
                  href="#category-decoration"
                  onClick={(e) => handleLink(e, "#category-decoration")}
                  className="transition-colors hover:text-gold"
                >
                  Stage, Engagement &amp; Birthdays
                </a>
              </li>
              <li>
                <a
                  href="#experiences"
                  onClick={(e) => handleLink(e, "#experiences")}
                  className="transition-colors hover:text-gold"
                >
                  Cold Pyro, Low Fog &amp; SFX
                </a>
              </li>
              <li>
                <a
                  href="#food-counters"
                  onClick={(e) => handleLink(e, "#food-counters")}
                  className="transition-colors hover:text-gold"
                >
                  Live Food Counters
                </a>
              </li>
              <li>
                <a
                  href="#category-production"
                  onClick={(e) => handleLink(e, "#category-production")}
                  className="transition-colors hover:text-gold"
                >
                  Muttipat, Drone &amp; Photo &amp; Videography
                </a>
              </li>
            </ul>
          </div>

          {/* Contact Column */}
          <div className="footer-col lg:col-span-3">
            <h3 className="text-[11px] font-bold tracking-[0.24em] text-gold uppercase">
              Connect With Us
            </h3>
            <ul className="mt-5 space-y-3.5 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <Phone className="mt-0.5 h-4 w-4 shrink-0 text-gold" />
                <div className="flex flex-col gap-0.5">
                  {BRAND.phones.map((phone) => (
                    <a
                      key={phone.raw}
                      href={`tel:${phone.raw}`}
                      className="hover:text-gold"
                    >
                      {phone.display}
                    </a>
                  ))}
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={`mailto:${BRAND.email}`}
                  className="break-all hover:text-gold"
                >
                  {BRAND.email}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Instagram className="h-4 w-4 shrink-0 text-gold" />
                <a
                  href={BRAND.instagramUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold"
                >
                  {BRAND.instagramHandle}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <MapPin className="h-4 w-4 shrink-0 text-gold" />
                <span>Karnataka &amp; Kerala</span>
              </li>
              <li className="pt-1">
                <a
                  href={BRAND.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-gold/40 px-4 py-2 text-[11px] font-bold tracking-[0.16em] text-gold uppercase transition-colors hover:bg-gold hover:text-midnight"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>WhatsApp Us</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-center justify-between gap-4 border-t border-gold/20 pt-8 pb-12 text-center text-[11px] tracking-[0.18em] text-champagne/70 uppercase sm:flex-row sm:pb-0 sm:pr-40 sm:text-left">
          <p>{BRAND.copyright}</p>
          <p>{BRAND.cardMotto}</p>
        </div>
      </div>
    </footer>
  );
}
