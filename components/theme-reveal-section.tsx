"use client";

import { useEffect, useRef, type ReactNode } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

const WORDS = "APEX OF AUDACITY";

export function ThemeRevealSection({ children }: { children: ReactNode }) {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const motion = gsap.matchMedia();
    motion.add("(prefers-reduced-motion: no-preference)", () => {
      const hero = section.querySelector<HTMLElement>(".hero");
      const background = section.querySelector<HTMLElement>(".theme-reveal__background");
      const stroke = section.querySelector<SVGPathElement>(".theme-reveal__stroke-path");
      if (!hero || !background || !stroke) return;

      const timeline = gsap.timeline({
        defaults: { ease: "none" },
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.round(window.innerHeight * 1.85)}`,
          pin: true,
          scrub: 0.65,
          invalidateOnRefresh: true,
          anticipatePin: 1,
        },
      });

      // The original hero becomes the central image while the next scene sits beneath it.
      timeline
        .to(section.querySelectorAll(".hero__texture, .hero__foot"), { opacity: 0, yPercent: -12, duration: 0.2 }, 0)
        .to(section.querySelector(".hero__visual"), { xPercent: 3, duration: 0.2 }, 0)
        .fromTo(background, { opacity: 0 }, { opacity: 1, duration: 0.45 }, 0.18)
        .to(hero, {
          scale: () => window.innerWidth < 700 ? 0.52 : 0.34,
          filter: "brightness(0.67) saturate(0.48)",
          duration: 0.45,
        }, 0.2)
        .fromTo(section.querySelectorAll(".theme-reveal__row"),
          { opacity: 0, y: 28 }, { opacity: 1, y: 0, stagger: 0.04, duration: 0.16 }, 0.65)
        .fromTo(stroke, { strokeDashoffset: 1 }, { strokeDashoffset: 0, duration: 0.24 }, 0.68)
        .to(section.querySelector(".theme-reveal__stroke"), { opacity: 1, duration: 0.02 }, 0.68);

      return () => timeline.kill();
    });

    return () => motion.revert();
  }, []);

  return (
    <section id="theme" ref={sectionRef} className="theme-reveal" aria-label="Apex of Audacity theme reveal">
      <div className="theme-reveal__background" aria-hidden="true">
        <div className="theme-reveal__contours" />
        <div className="theme-reveal__row theme-reveal__row--serif">
          <div className="theme-reveal__marquee theme-reveal__marquee--forward">
            {Array.from({ length: 4 }, (_, index) => <span key={index}>{WORDS}<b> / </b></span>)}
          </div>
        </div>
        <div className="theme-reveal__row theme-reveal__row--display">
          <div className="theme-reveal__marquee theme-reveal__marquee--reverse">
            {Array.from({ length: 4 }, (_, index) => <span key={index}>{WORDS}<b> / </b></span>)}
          </div>
        </div>
      </div>
      {children}
      <svg className="theme-reveal__stroke" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid meet" aria-hidden="true">
        <path className="theme-reveal__stroke-path" pathLength="1" d="M175 413 C270 340 424 145 609 89 C700 62 652 140 546 255 C445 365 356 470 423 436 C506 392 696 238 813 211 C885 195 801 264 660 341 C572 390 514 419 552 370 C578 337 631 298 648 312 C663 327 569 424 628 402 C693 375 776 336 859 330" />
      </svg>
    </section>
  );
}
