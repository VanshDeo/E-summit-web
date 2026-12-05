"use client";

import { ArrowLeft, ArrowRight, Pause, Play } from "lucide-react";
import type { CSSProperties } from "react";
import { useEffect, useRef, useState } from "react";

type Guest = {
  name: string;
  role: string;
  image: string;
};

const guests: Guest[] = [
  { name: "The Founder", role: "Entrepreneur · Keynote", image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=1000&q=85" },
  { name: "The Strategist", role: "Investor · Venture Capital", image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=1000&q=85" },
  { name: "The Builder", role: "Founder · Product & Technology", image: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=1200&q=85" },
  { name: "The Visionary", role: "Creator · Brand & Culture", image: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=1000&q=85" },
  { name: "The Operator", role: "Entrepreneur · Growth", image: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=1000&q=85" },
];

const LOOP_MS = 5000;

export function GuestsAndSpeakers() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [progress, setProgress] = useState(0);
  const [isPlaying, setIsPlaying] = useState(true);
  const [isVisible, setIsVisible] = useState(false);
  const [titleReady, setTitleReady] = useState(false);
  const [curtainOpen, setCurtainOpen] = useState(false);
  const [contentRevealed, setContentRevealed] = useState(false);
  const sectionRef = useRef<HTMLElement>(null);
  const timerStartRef = useRef(0);
  const trackRef = useRef<HTMLDivElement>(null);
  const positionRef = useRef(0);
  const targetRef = useRef(0);
  const velocityRef = useRef(0);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion || !("IntersectionObserver" in window)) {
      setIsVisible(true);
      setTitleReady(true);
      setCurtainOpen(true);
      setContentRevealed(true);
      return;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) {
        setIsVisible(true);
        observer.disconnect();
      }
    }, { threshold: 0.12 });
    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!isVisible) return;
    const titleTimer = window.setTimeout(() => setTitleReady(true), 250);
    const curtainTimer = window.setTimeout(() => setCurtainOpen(true), 1550);
    const contentTimer = window.setTimeout(() => setContentRevealed(true), 2450);
    return () => {
      window.clearTimeout(titleTimer);
      window.clearTimeout(curtainTimer);
      window.clearTimeout(contentTimer);
    };
  }, [isVisible]);

  useEffect(() => {
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let frame = 0;
    let previousTime = 0;
    const tick = (now: number) => {
      const delta = previousTime ? Math.min((now - previousTime) / 1000, 0.04) : 0;
      previousTime = now;
      if (reducedMotion) {
        positionRef.current = targetRef.current;
      } else {
        // A lightly damped spring keeps momentum through every card change.
        const acceleration = (targetRef.current - positionRef.current) * 55 - velocityRef.current * 11;
        velocityRef.current += acceleration * delta;
        positionRef.current += velocityRef.current * delta;
      }
      if (Math.abs(targetRef.current - positionRef.current) < 0.001 && Math.abs(velocityRef.current) < 0.001) {
        positionRef.current = targetRef.current;
        velocityRef.current = 0;
        if (targetRef.current >= guests.length || targetRef.current <= -guests.length) {
          const shift = Math.trunc(targetRef.current / guests.length) * guests.length;
          targetRef.current -= shift;
          positionRef.current -= shift;
        }
      }
      const stride = window.innerWidth <= 700
        ? window.innerWidth * 0.42
        : Math.min(350, Math.max(165, window.innerWidth * 0.25));
      if (trackRef.current) trackRef.current.style.transform = `translate3d(${-positionRef.current * stride}px, 0, 0)`;
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (!isPlaying || !contentRevealed) return;
    let frame = 0;
    timerStartRef.current = performance.now();
    const tick = (now: number) => {
      const elapsed = now - timerStartRef.current;
      setProgress(Math.min(elapsed / LOOP_MS, 1));
      if (elapsed >= LOOP_MS) {
        timerStartRef.current = now;
        setActiveIndex((index) => (index + 1) % guests.length);
        targetRef.current += 1;
      }
      frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [isPlaying, activeIndex, contentRevealed]);

  const move = (step: number) => {
    setActiveIndex((index) => (index + step + guests.length) % guests.length);
    targetRef.current += step;
    setProgress(0);
    timerStartRef.current = performance.now();
  };

  return (
    <section ref={sectionRef} className={`speakers-section ${isVisible ? "speakers-section--visible" : ""} ${titleReady ? "speakers-title--ready" : ""} ${curtainOpen ? "speakers-curtain--open" : ""} ${contentRevealed ? "speakers-content--revealed" : ""}`} aria-labelledby="speakers-title">
      <div className="speakers-heading">
        <h2 id="speakers-title" aria-label="Guests and Speakers"><span className="speakers-title-word">{"Guests".split("").map((letter, index) => <span key={`guests-${index}`} style={{ "--letter-index": index } as CSSProperties}>{letter}</span>)}</span><span className="speakers-title-amp">&amp;</span><span className="speakers-title-word">{"Speakers".split("").map((letter, index) => <span key={`speakers-${index}`} style={{ "--letter-index": index + 7 } as CSSProperties}>{letter}</span>)}</span></h2>
      </div>

      <div className="speakers-curtain" aria-hidden="true">
        <span className="speakers-curtain__panel speakers-curtain__panel--left" />
        <span className="speakers-curtain__seam" />
        <span className="speakers-curtain__panel speakers-curtain__panel--right" />
      </div>

      <div className="speakers-carousel" aria-roledescription="carousel" aria-label="Summit guests and speakers">
        <div ref={trackRef} className="speakers-track">
        {Array.from({ length: guests.length * 3 }, (_, slot) => {
          const index = (slot - 7 + guests.length * 3) % guests.length;
          const guest = guests[index];
          const distance = Math.abs(slot - 7 - targetRef.current);
          return (
            <article
              key={slot}
              className={`speaker-card ${distance === 0 ? "speaker-card--active" : ""} ${contentRevealed ? "speaker-card--revealed" : ""}`}
              style={{ "--card-position": slot - 7, "--card-distance": Math.min(distance, 4) } as CSSProperties}
              aria-hidden={distance > 2}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src={guest.image} alt="" loading="lazy" className="speaker-card__image" />
              <div className="speaker-card__shade" />
              <div className="speaker-card__caption">
                <span className="speaker-card__number">{String(index + 1).padStart(2, "0")} / 0{guests.length}</span>
                <h3>{guest.name}</h3>
                <p>{guest.role}</p>
              </div>
            </article>
          );
        })}
        </div>
      </div>

      <div className="speakers-controls" aria-label="Speaker carousel controls">
        <button type="button" onClick={() => move(-1)} aria-label="Previous speaker"><ArrowLeft /></button>
        <button type="button" className="speakers-play" onClick={() => setIsPlaying((playing) => !playing)} aria-label={isPlaying ? "Pause carousel" : "Play carousel"}>
          <svg viewBox="0 0 100 100" aria-hidden="true"><circle className="speakers-progress-track" cx="50" cy="50" r="46" /><circle className="speakers-progress-value" cx="50" cy="50" r="46" style={{ strokeDashoffset: 289 - 289 * progress }} /></svg>
          {isPlaying ? <Pause fill="currentColor" /> : <Play fill="currentColor" />}
        </button>
        <button type="button" onClick={() => move(1)} aria-label="Next speaker"><ArrowRight /></button>
      </div>
    </section>
  );
}
