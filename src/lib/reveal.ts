import gsap from "gsap";

interface RevealGroup {
  selector: string;
  y?: number;
  stagger?: number;
  duration?: number;
  scaleXOnly?: boolean;
  scaleYOnly?: boolean;
}

/**
 * Observes elements inside a section and animates them smoothly with GSAP
 * tuned per viewport (desktop cinematic, tablet moderate, mobile lightweight),
 * with scroll + resize fallback sweeps so nothing remains invisible.
 */
export function setupSectionReveals(
  root: HTMLElement | null,
  groups: RevealGroup[],
  reducedMotion: boolean
): () => void {
  if (!root) return () => { };

  const width = window.innerWidth;
  const isMobile = width < 768;
  const isTablet = width >= 768 && width < 1024;

  const revealImmediately = (el: HTMLElement, group: RevealGroup) => {
    if (group.scaleXOnly) {
      gsap.set(el, { scaleX: 1 });
    } else if (group.scaleYOnly) {
      gsap.set(el, { scaleY: 1 });
    } else {
      gsap.set(el, { opacity: 1, y: 0, clearProps: "transform" });
    }
  };

  if (reducedMotion) {
    for (const g of groups) {
      root.querySelectorAll<HTMLElement>(g.selector).forEach((el) => {
        revealImmediately(el, g);
      });
    }
    return () => { };
  }

  const observers: IntersectionObserver[] = [];
  const checkFns: Array<() => void> = [];

  for (const group of groups) {
    const els = Array.from(root.querySelectorAll<HTMLElement>(group.selector));
    if (!els.length) continue;

    const revealed = new WeakSet<HTMLElement>();
    const yOffset = isMobile
      ? 10
      : isTablet
        ? Math.min(group.y ?? 20, 14)
        : (group.y ?? 22);
    const animDuration = isMobile
      ? 0.3
      : isTablet
        ? 0.36
        : Math.min(group.duration ?? 0.45, 0.45);
    const animStagger = isMobile
      ? 0.025
      : isTablet
        ? 0.035
        : Math.min(group.stagger ?? 0.04, 0.045);

    const animateIn = (targets: HTMLElement[]) => {
      if (!targets.length) return;
      if (group.scaleXOnly) {
        gsap.to(targets, {
          scaleX: 1,
          duration: isMobile ? 0.4 : (group.duration ?? 0.65),
          stagger: animStagger,
          ease: "power3.inOut",
          overwrite: "auto",
        });
      } else if (group.scaleYOnly) {
        gsap.to(targets, {
          scaleY: 1,
          duration: isMobile ? 0.4 : (group.duration ?? 0.7),
          stagger: animStagger,
          ease: "power3.inOut",
          overwrite: "auto",
        });
      } else {
        gsap.to(targets, {
          opacity: 1,
          y: 0,
          duration: animDuration,
          stagger: animStagger,
          ease: "power3.out",
          overwrite: "auto",
          clearProps: "transform",
        });
      }
    };

    for (const el of els) {
      const rect = el.getBoundingClientRect();
      if (rect.top > window.innerHeight + 120) {
        if (group.scaleXOnly) {
          gsap.set(el, { scaleX: 0, transformOrigin: "left center" });
        } else if (group.scaleYOnly) {
          gsap.set(el, { scaleY: 0, transformOrigin: "top center" });
        } else {
          gsap.set(el, { opacity: 0.35, y: yOffset });
        }
      } else {
        revealed.add(el);
        revealImmediately(el, group);
      }
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const toAnimate: HTMLElement[] = [];
        for (const entry of entries) {
          const target = entry.target as HTMLElement;
          if (revealed.has(target)) continue;
          if (
            entry.isIntersecting ||
            entry.boundingClientRect.top < window.innerHeight + 240
          ) {
            revealed.add(target);
            toAnimate.push(target);
            observer.unobserve(target);
          }
        }
        animateIn(toAnimate);
      },
      { rootMargin: "260px 0px 260px 0px", threshold: 0.01 }
    );

    const checkVisible = () => {
      const toAnimate: HTMLElement[] = [];
      for (const el of els) {
        if (revealed.has(el)) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight + 260) {
          revealed.add(el);
          toAnimate.push(el);
          observer.unobserve(el);
        }
      }
      animateIn(toAnimate);
    };

    for (const el of els) {
      if (!revealed.has(el)) observer.observe(el);
    }

    observers.push(observer);
    checkFns.push(checkVisible);
  }

  const onScrollOrResize = () => {
    for (const fn of checkFns) fn();
  };

  window.addEventListener("scroll", onScrollOrResize, { passive: true });
  window.addEventListener("resize", onScrollOrResize, { passive: true });

  return () => {
    observers.forEach((obs) => obs.disconnect());
    window.removeEventListener("scroll", onScrollOrResize);
    window.removeEventListener("resize", onScrollOrResize);
  };
}
