"use client";

import { useCallback, useState } from "react";
import { Preloader } from "@/components/preloader";
import { RouteProgress } from "@/components/route-progress";
import { ScrollReveal } from "@/components/scroll-reveal";

const experiences = [
  {
    index: "01",
    category: "Compete",
    title: "Put the idea to the test",
    detail: "Case challenges and pitch formats for turning a sharp idea into a stronger plan.",
    code: "FIELD / 01",
  },
  {
    index: "02",
    category: "Learn",
    title: "Get closer to the builders",
    detail: "Founder conversations and practical sessions on what it takes to start and grow.",
    code: "FIELD / 02",
  },
  {
    index: "03",
    category: "Connect",
    title: "Find your next collaborator",
    detail: "Meet students, founders and mentors who are working on ideas of their own.",
    code: "FIELD / 03",
  },
];

export default function Home() {
  const [heroEntered, setHeroEntered] = useState(false);
  const completeIntro = useCallback(() => setHeroEntered(true), []);

  return (
    <main className="site-shell min-h-screen">
      <Preloader onComplete={completeIntro} />
      <RouteProgress />

      <section id="home" className={`hero relative flex min-h-svh flex-col ${heroEntered ? "hero--entered" : ""}`} aria-labelledby="hero-title">
        <div className="hero__texture" aria-hidden="true" />
        <header className="hero__nav">
          <a className="wordmark" href="#home" aria-label="KGC eSummit home">
            <span className="wordmark__symbol" aria-hidden="true" />
            <span>KGC eSummit</span>
          </a>
          <p className="hero__edition">King George&apos;s College · Entrepreneurship Summit</p>
          <a className="nav-action" href="#experiences">Explore</a>
        </header>

        <div className="hero__main">
          <div className="hero__copy">
            <p className="hero__overline">Ideas take courage</p>
            <h1 id="hero-title" className="font-display uppercase text-petronas"><span>Apex of</span><span>Audacity</span></h1>
            <p className="hero__description">A meeting point for people ready to turn ambitious ideas into ventures, movements and momentum.</p>
            <div className="hero__actions">
              <a className="primary-cta" href="#experiences">Enter the summit</a>
              <a className="secondary-cta" href="#summit">Discover the vision</a>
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
          <a className="scroll-cue" href="#summit"><span className="scroll-cue__line" aria-hidden="true" />Scroll to explore</a>
          <span>A summit for ambitious ideas</span>
        </footer>
      </section>

      <section id="summit" className="summit-section" aria-labelledby="summit-title">
        <ScrollReveal variant="wipe" className="summit-section__heading">
          <p className="section-kicker">The idea behind the summit</p>
          <h2 id="summit-title">Audacity is the first move</h2>
        </ScrollReveal>
        <ScrollReveal variant="rise" className="summit-section__copy">
          <p>Every venture starts before the outcome is certain. This summit is a place to test a point of view, learn from people who have built, and meet others ready to make something real.</p>
          <a className="text-link" href="#experiences">Find your starting line</a>
        </ScrollReveal>
      </section>

      <section id="experiences" className="experience-section" aria-labelledby="experience-title">
        <div className="experience-section__header">
          <ScrollReveal variant="wipe">
            <p className="section-kicker">Explore the summit</p>
            <h2 id="experience-title">Choose your line</h2>
          </ScrollReveal>
          <ScrollReveal variant="rise" delay={100}>
            <p className="experience-section__note">Illustrative formats for the site concept. Final event names and details can replace these cards when confirmed.</p>
          </ScrollReveal>
        </div>

        <div className="experience-grid grid gap-4">
          {experiences.map((experience, index) => (
            <ScrollReveal key={experience.index} variant="rise" delay={index * 90} className="experience-reveal">
              <article className="experience-card group">
                <div className="experience-card__top">
                  <span>{experience.code}</span>
                  <span className="experience-card__index">{experience.index}</span>
                </div>
                <p className="experience-card__category">{experience.category}</p>
                <h3>{experience.title}</h3>
                <p className="experience-card__detail">{experience.detail}</p>
                <span className="experience-card__rule" aria-hidden="true" />
                <a href="#register" className="experience-card__link" aria-label={`Learn more about ${experience.category.toLowerCase()}`}>
                  <span>Explore format</span><span className="experience-card__arrow" aria-hidden="true">↗</span>
                </a>
              </article>
            </ScrollReveal>
          ))}
        </div>
      </section>

      <section id="register" className="final-section" aria-labelledby="final-title">
        <ScrollReveal variant="image" className="final-section__inner">
          <p className="section-kicker">KGC eSummit</p>
          <h2 id="final-title">Take the idea<br />to its apex</h2>
          <a className="primary-cta bg-petronas text-amg-black" href="#home">Back to the start</a>
        </ScrollReveal>
        <footer className="site-footer"><span>King George&apos;s College</span><span>Apex of Audacity</span></footer>
      </section>
    </main>
  );
}
