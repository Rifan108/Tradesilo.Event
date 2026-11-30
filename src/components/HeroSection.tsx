"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDownRight, CalendarCheck2 } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";
import { MagneticButton } from "./MagneticButton";

export function HeroSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const bgWrapRef = useRef<HTMLDivElement | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { scrollTo, reducedMotion } = useSmoothScroll();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    if (reducedMotion) {
      gsap.set(section.querySelectorAll(".hero-reveal"), {
        opacity: 1,
        yPercent: 0,
        y: 0,
        scaleX: 1,
      });
      return;
    }

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ delay: 0.45 });

      tl.fromTo(
        bgWrapRef.current,
        { scale: 1.08, clipPath: "inset(2% 2% 2% 2%)" },
        {
          scale: 1,
          clipPath: "inset(0% 0% 0% 0%)",
          duration: 1.05,
          ease: "power3.out",
        }
      )
        .fromTo(
          ".hero-eyebrow",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.5, ease: "power3.out" },
          "-=0.75"
        )
        .fromTo(
          ".hero-word",
          { yPercent: 105, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.055,
            ease: "power4.out",
          },
          "-=0.45"
        )
        .fromTo(
          ".hero-gold-line",
          { scaleX: 0 },
          { scaleX: 1, duration: 0.65, ease: "power3.inOut" },
          "-=0.4"
        )
        .fromTo(
          ".hero-sub",
          { opacity: 0, y: 14 },
          { opacity: 1, y: 0, duration: 0.55, ease: "power3.out" },
          "-=0.4"
        )
        .fromTo(
          ".hero-cta",
          { opacity: 0, y: 14 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power3.out",
          },
          "-=0.35"
        )
        .fromTo(
          ".hero-scroll-cue",
          { opacity: 0, y: 10 },
          { opacity: 1, y: 0, duration: 0.45, ease: "power2.out" },
          "-=0.25"
        );

      // Subtle scroll parallax on background
      if (bgWrapRef.current) {
        gsap.to(bgWrapRef.current, {
          yPercent: 16,
          ease: "none",
          scrollTrigger: {
            trigger: section,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      }
    }, section);

    return () => ctx.revert();
  }, [reducedMotion]);

  // Subtle ambient gold dust particles
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || reducedMotion) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animId = 0;
    let width = (canvas.width = canvas.offsetWidth);
    let height = (canvas.height = canvas.offsetHeight);

    const onResize = () => {
      if (!canvas) return;
      width = canvas.width = canvas.offsetWidth;
      height = canvas.height = canvas.offsetHeight;
    };
    window.addEventListener("resize", onResize);

    const count = 26;
    const particles = Array.from({ length: count }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: 0.8 + Math.random() * 1.6,
      vx: (Math.random() - 0.5) * 0.18,
      vy: -0.15 - Math.random() * 0.35,
      alpha: 0.18 + Math.random() * 0.42,
    }));

    const render = () => {
      ctx.clearRect(0, 0, width, height);
      for (const p of particles) {
        p.x += p.vx;
        p.y += p.vy;
        if (p.y < -10) {
          p.y = height + 10;
          p.x = Math.random() * width;
        }
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(245, 217, 155, ${p.alpha})`;
        ctx.fill();
      }
      animId = window.requestAnimationFrame(render);
    };

    animId = window.requestAnimationFrame(render);

    return () => {
      window.cancelAnimationFrame(animId);
      window.removeEventListener("resize", onResize);
    };
  }, [reducedMotion]);

  const headlineLines = [
    ["WE", "CREATE"],
    ["MOMENTS"],
    ["YOU", "CHERISH", "FOREVER."],
  ];

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] items-center justify-center overflow-hidden bg-midnight pt-20 pb-16 sm:pt-24 sm:pb-20"
    >
      {/* Parallax Cinematic Backdrop */}
      <div
        ref={bgWrapRef}
        className="pointer-events-none absolute inset-0 h-[115%] w-full will-change-transform"
      >
        <Image
          src="/images/events/hero-wedding-stage.webp"
          alt="Luxury wedding stage decoration and cinematic lighting by Tradesilo Event Planners"
          fill
          priority
          loading="eager"
          sizes="100vw"
          className="object-cover object-[50%_40%] opacity-70"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-midnight/85 via-midnight/50 to-midnight" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_20%,rgba(8,8,8,0.82)_100%)]" />
      </div>

      {/* Ambient Floating Gold Dust */}
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 h-full w-full"
      />

      {/* Architectural Gold Frame Accent (Desktop) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 hidden border border-gold/15 lg:block"
      />

      {/* Centered Editorial Content */}
      <div className="relative z-10 mx-auto max-w-6xl px-5 text-center sm:px-8">
        <div className="hero-eyebrow hero-reveal mb-4 inline-flex items-center gap-2.5 rounded-full border border-gold/30 bg-midnight/60 px-3.5 py-1.5 backdrop-blur-md sm:mb-6 sm:gap-3 sm:px-4">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
          <span className="text-[10px] font-semibold tracking-[0.2em] text-champagne uppercase sm:text-[11px] sm:tracking-[0.26em]">
            Your Special Day. Our Passion.
          </span>
          <span className="hidden text-gold/50 sm:inline">•</span>
          <span className="hidden text-[11px] font-medium tracking-[0.2em] text-ivory/75 uppercase sm:inline">
            Karnataka &amp; Kerala
          </span>
        </div>

        <h1 className="font-display text-[clamp(2.05rem,6.8vw,6.2rem)] leading-[1.06] font-semibold tracking-[-0.015em] text-ivory">
          {headlineLines.map((words, lineIdx) => (
            <span key={lineIdx} className="block">
              {words.map((word, wIdx) => (
                <span
                  key={`${lineIdx}-${wIdx}`}
                  className="mr-[0.24em] inline-block overflow-hidden pb-[0.06em] align-bottom last:mr-0"
                >
                  <span
                    className={`hero-word hero-reveal inline-block ${
                      lineIdx === 1
                        ? "italic text-gold"
                        : lineIdx === 2 && wIdx === 2
                          ? "text-champagne"
                          : ""
                    }`}
                  >
                    {word}
                  </span>
                </span>
              ))}
            </span>
          ))}
        </h1>

        <div className="hero-gold-line hero-reveal mx-auto my-5 h-[1px] w-36 origin-center bg-gradient-to-r from-transparent via-gold to-transparent sm:my-7 sm:w-56" />

        <p className="hero-sub hero-reveal mx-auto max-w-2xl text-sm leading-relaxed font-light text-ivory/85 sm:text-lg">
          From extraordinary celebrations to unforgettable experiences, we
          transform your vision into beautifully crafted moments.
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:mt-10 sm:flex-row sm:gap-4">
          <MagneticButton
            href="#services"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#services", -80);
            }}
            cursorLabel="VIEW"
            className="hero-cta hero-reveal group w-full rounded-full bg-gold px-6 py-3.5 text-[11px] font-bold tracking-[0.16em] text-midnight uppercase shadow-[0_12px_36px_rgba(239,175,50,0.28)] hover:bg-champagne sm:w-auto sm:px-8 sm:py-4 sm:text-xs sm:tracking-[0.18em]"
          >
            <span>EXPLORE OUR SERVICES</span>
            <ArrowDownRight className="ml-2 h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
          </MagneticButton>

          <MagneticButton
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              scrollTo("#contact", -80);
            }}
            cursorLabel="PLAN"
            className="hero-cta hero-reveal group w-full rounded-full border border-champagne/40 bg-midnight/55 px-6 py-3.5 text-[11px] font-semibold tracking-[0.16em] text-champagne uppercase backdrop-blur-md hover:border-gold hover:bg-gold/10 sm:w-auto sm:px-8 sm:py-4 sm:text-xs sm:tracking-[0.18em]"
          >
            <CalendarCheck2 className="mr-2 h-4 w-4 text-gold" />
            <span>LET&apos;S PLAN YOUR EVENT</span>
          </MagneticButton>
        </div>
      </div>

      {/* Scroll Indicator */}
      <button
        type="button"
        onClick={() => scrollTo("#about", -80)}
        aria-label="Scroll to About Tradesilo"
        className="hero-scroll-cue hero-reveal group absolute bottom-4 left-1/2 z-10 hidden -translate-x-1/2 flex-col items-center gap-2 text-champagne/75 transition-colors hover:text-gold sm:bottom-7 sm:flex"
      >
        <span className="text-[10px] font-medium tracking-[0.28em] uppercase">
          Discover
        </span>
        <span className="relative h-9 w-[1px] overflow-hidden bg-gold/25">
          <span className="absolute top-0 left-0 h-4 w-full animate-[bounce_2s_infinite] bg-gold" />
        </span>
      </button>
    </section>
  );
}
