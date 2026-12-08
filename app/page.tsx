"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import "@fontsource-variable/manrope";
import { Navbar } from "@/components/navbar";
import { Preloader } from "@/components/preloader";
import { RouteProgress } from "@/components/route-progress";
import { ScrollReveal } from "@/components/scroll-reveal";
import { SummitStoryGallery } from "@/components/summit-story-gallery";
import { GuestsAndSpeakers } from "@/components/guests-and-speakers";
import { ThemeRevealSection } from "@/components/theme-reveal-section";
import DataConfluenceHero, { type ConfluenceTag } from "@/components/ui/data-confluence-hero";
import { ComingSoonChassis } from "@/components/coming-soon-chassis";

const PAST_SPONSOR_TAGS: ConfluenceTag[] = Array.from({ length: 14 }, (_, i) => ({
  id: `SP-${String(i + 1).padStart(2, "0")}`,
  label: `Sponsor ${i + 1}`,
}));

const AMG_BLACK = { r: 35, g: 31, b: 32 }; // #231F20
const AMG_WHITE = { r: 255, g: 255, b: 255 }; // #FFFFFF

export default function Home() {
  const [heroEntered, setHeroEntered] = useState(false);
  const completeIntro = useCallback(() => setHeroEntered(true), []);
  const shellRef = useRef<HTMLElement>(null);
  const storyAnchorRef = useRef<HTMLDivElement>(null);

  // Smooth scroll-driven background transition from AMG Black (#231F20) to AMG White (#FFFFFF)
  useEffect(() => {
    let rafId = 0;

    const updateBackground = () => {
      const shell = shellRef.current;
      const anchor = storyAnchorRef.current;
      if (!shell || !anchor) return;

      const rect = anchor.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      const start = vh * 0.85;
      const end = vh * 0.15;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const t = Math.min(1, Math.max(0, raw));

      const r = Math.round(AMG_BLACK.r + (AMG_WHITE.r - AMG_BLACK.r) * t);
      const g = Math.round(AMG_BLACK.g + (AMG_WHITE.g - AMG_BLACK.g) * t);
      const b = Math.round(AMG_BLACK.b + (AMG_WHITE.b - AMG_BLACK.b) * t);

      shell.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateBackground);
    };

    updateBackground();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <main ref={shellRef} className="site-shell min-h-screen" style={{ backgroundColor: "#231F20" }}>
      <Preloader onComplete={completeIntro} />
      <RouteProgress />
      <Navbar entered={heroEntered} />

      <ThemeRevealSection>
      <section id="home" className={`hero relative flex min-h-svh flex-col ${heroEntered ? "hero--entered" : ""}`} aria-labelledby="hero-title">
        <div className="hero__texture" aria-hidden="true" />
        <div className="h-14 shrink-0" aria-hidden="true" />

        <div className="hero__main">
          <div className="hero__copy">
            <p className="hero__overline">Ideas take courage</p>
            <h1 id="hero-title" className="font-display uppercase text-petronas"><span>Apex of</span><span>Audacity</span></h1>
            <p className="hero__description">A meeting point for people ready to turn ambitious ideas into ventures, movements and momentum.</p>
            <div className="hero__actions">
              <a className="primary-cta" href="#theme">Enter the summit</a>
              <a className="secondary-cta" href="#theme">Discover the vision</a>
            </div>
          </div>

          <div className="hero__visual">
            <svg className="hero-art" viewBox="0 0 700 540" role="img" aria-labelledby="art-title art-description">
              <title id="art-title">A route to the apex</title>
              <desc id="art-description">An abstract racing line climbs toward a summit marker, with a teal formula car on the route.</desc>
              <path className="hero-art__peak" d="M76 424 L260 218 L326 293 L431 116 L633 424" />
              <path className="hero-art__peak hero-art__peak--back" d="M126 424 L260 273 L326 338 L431 174 L585 424" />
              <path className="hero-art__route" d="M48 425 C164 426 154 344 242 358 S345 390 386 315 S446 243 493 258 S548 200 604 132" />
              <circle className="hero-art__summit" cx="604" cy="132" r="6" />
              <path className="hero-art__flag" d="M604 125V82L636 92L604 101" />
              <text x="50" y="476" className="hero-art__label">01 / FIND THE LINE</text>
              <text x="472" y="466" className="hero-art__label">THE APEX</text>
              <g className="hero-art__car" transform="translate(400 306)">
                <path d="M-42 2 L-33 -1 L-23 -10 L-9 -10 L-2 -18 L14 -18 L25 -10 L35 -9 L44 -3 L43 3 L27 4 L21 11 L13 11 L9 4 L-19 4 L-25 11 L-32 11 L-35 4 L-44 4 Z" />
                <path className="hero-art__car-dark" d="M-11 -11 L-3 -17 L10 -17 L17 -11 Z" />
                <path d="M-48 -2H-31V2H-48ZM32 -2H50V2H32Z" />
                <circle className="hero-art__wheel" cx="-29" cy="8" r="6" />
                <circle className="hero-art__wheel" cx="21" cy="8" r="6" />
              </g>
            </svg>
          </div>
        </div>

        <footer className="hero__foot">
          <span>King George&apos;s College</span>
          <a className="scroll-cue" href="#theme"><span className="scroll-cue__line" aria-hidden="true" />Scroll to explore</a>
          <span>A summit for ambitious ideas</span>
        </footer>
      </section>
      </ThemeRevealSection>

      <div id="story" ref={storyAnchorRef}>
        <ScrollReveal variant="rise" threshold={0.02}>
          <SummitStoryGallery transparentBg />
        </ScrollReveal>
      </div>
      <GuestsAndSpeakers />
      <div id="sponsors" style={{ fontFamily: '"Manrope Variable", Manrope, system-ui, sans-serif' }}>
        <DataConfluenceHero
          className="dark min-h-svh"
          eyebrow="E-Summit · Partners"
          titleLines={["Past", "Sponsors"]}
          description=""
          primaryAction={null}
          secondaryAction={null}
          tags={PAST_SPONSOR_TAGS}
          tributaries={14}
          accentColor="#00D2BE"
        />
      </div>
      <ComingSoonChassis accentColor="#00D2BE" />
    </main>
  );
}
