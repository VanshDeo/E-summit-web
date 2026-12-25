'use client';

import React, { useRef, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUp, X } from 'lucide-react';
import { Navbar } from '@/components/navbar';
import { ScrollReveal } from '@/components/scroll-reveal';
import {
  EVENT_BENEFITS,
  EVENT_CAROUSEL_ITEMS,
  EVENT_GALLERY_SLIDES,
  EVENT_HIGHLIGHTS,
  EVENT_PARTNERS_ROW,
  type EventCardItem,
} from '@/data/events-data';

export function EventsPageClient() {
  const carouselRef = useRef<HTMLDivElement>(null);
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedEvent, setSelectedEvent] = useState<EventCardItem | null>(
    null
  );
  const [teamName, setTeamName] = useState('');
  const [teamEmail, setTeamEmail] = useState('');
  const [registeredEventTitle, setRegisteredEventTitle] = useState<
    string | null
  >(null);

  const scrollCarousel = (direction: 'prev' | 'next') => {
    const el = carouselRef.current;
    if (!el) return;
    const step = Math.max(320, el.clientWidth * 0.65);
    el.scrollBy({
      left: direction === 'next' ? step : -step,
      behavior: 'smooth',
    });
  };

  const handleSlideStep = (direction: 'prev' | 'next') => {
    setActiveSlide((prev) => {
      if (direction === 'next') {
        return (prev + 1) % EVENT_GALLERY_SLIDES.length;
      }
      return (
        (prev - 1 + EVENT_GALLERY_SLIDES.length) % EVENT_GALLERY_SLIDES.length
      );
    });
  };

  const openModalForId = (eventId: string) => {
    const found =
      EVENT_CAROUSEL_ITEMS.find((item) => item.id === eventId) ??
      EVENT_CAROUSEL_ITEMS[0];
    setSelectedEvent(found);
    setRegisteredEventTitle(null);
  };

  const handleRegisterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedEvent || !teamName.trim() || !teamEmail.trim()) return;
    setRegisteredEventTitle(selectedEvent.title);
  };

  const currentSlide = EVENT_GALLERY_SLIDES[activeSlide];

  return (
    <div className="min-h-screen bg-[#231F20] text-white">
      <Navbar entered activeId="events" />

      {/* ==================================================================
          1. FULLSCREEN EVENT HERO ("E / VENTS" + "Your pass to compete")
          ================================================================== */}
      <section
        data-nav-surface="dark"
        className="relative flex min-h-[88vh] flex-col justify-between overflow-hidden bg-[#231F20]"
      >
        <div className="pointer-events-none absolute inset-0" aria-hidden="true">
          <Image
            src="/images/events/event-hero.jpg"
            alt="Student founders preparing backstage at KGC E-Summit"
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-70"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(180deg, rgba(35,31,32,0.45) 0%, rgba(35,31,32,0.35) 50%, rgba(35,31,32,0.92) 100%)',
            }}
          />
        </div>

        <div className="h-24 shrink-0" aria-hidden="true" />

        {/* Centered Signature Emblem */}
        <div className="relative z-10 mx-auto flex flex-col items-center px-6 text-center">
          <p className="text-[48px] font-medium tracking-[0.14em] text-white sm:text-[72px]">
            E <span className="text-[#00D2BE]">/</span> VENTS
          </p>
        </div>

        {/* Bottom-Left Hook */}
        <div className="relative z-10 mx-auto w-full max-w-[1440px] px-6 pb-14 sm:px-10 lg:px-12">
          <h1 className="text-[28px] font-normal tracking-[-0.02em] text-white sm:text-[36px]">
            Your pass to compete
          </h1>
          <button
            type="button"
            onClick={() => openModalForId('venture-pitch')}
            className="group mt-3 inline-flex cursor-pointer items-center gap-2 text-[11px] font-medium uppercase tracking-[0.18em] text-[#00D2BE] transition-colors duration-200 hover:text-white"
          >
            <span>Register to compete</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1"
              strokeWidth={1.6}
            />
          </button>
        </div>
      </section>

      {/* ==================================================================
          2. EDITORIAL WELCOME MANIFESTO + "Get closer" SPLIT BAND
          ================================================================== */}
      <section data-nav-surface="dark" className="bg-[#231F20]">
        <div className="mx-auto max-w-3xl px-6 py-20 text-center sm:py-24">
          <ScrollReveal variant="rise">
            <h2 className="text-[28px] font-normal tracking-[-0.015em] text-white sm:text-[34px]">
              Welcome to E-Summit Events
            </h2>
            <div className="mt-6 flex flex-col gap-4 text-[14px] leading-[1.7] text-white/75 sm:text-[15px]">
              <p>
                E-Summit Events is the proving ground of King George&apos;s
                College Entrepreneurship Summit — where bold ideas leave slide
                decks behind and face live demos, hardware benches, and real
                venture diligence.
              </p>
              <p>
                Across three days in October 2027, student founders, engineers,
                and product builders compete side by side with visiting seed
                investors and technical operators.
              </p>
            </div>
          </ScrollReveal>
        </div>

        {/* "Get closer" Dark Visual Strip + Petronas CTA */}
        <div className="relative overflow-hidden border-y border-white/10">
          <div className="pointer-events-none absolute inset-0" aria-hidden="true">
            <Image
              src="/images/events/event-closer.jpg"
              alt="Carbon technical pit-lane console illuminated by Petronas teal light"
              fill
              sizes="100vw"
              className="object-cover opacity-55"
            />
            <div
              className="absolute inset-0"
              style={{
                background:
                  'linear-gradient(90deg, rgba(35,31,32,0.92) 0%, rgba(35,31,32,0.5) 55%, rgba(35,31,32,0.25) 100%)',
              }}
            />
          </div>

          <div className="relative z-10 mx-auto max-w-[1440px] px-6 py-20 sm:px-10 lg:px-12 lg:py-28">
            <h2 className="text-[38px] font-normal tracking-[-0.025em] leading-[1.06] text-white sm:text-[52px]">
              Get closer
            </h2>
            <p className="mt-2 text-[11px] font-medium uppercase tracking-[0.22em] text-white/75">
              Enter the competition arena
            </p>
            <button
              type="button"
              onClick={() => openModalForId('venture-pitch')}
              className="mt-8 inline-flex h-11 cursor-pointer items-center gap-3 rounded-[4px] bg-[#00D2BE] px-5 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#231F20] transition-colors duration-200 hover:bg-[#00B8A6]"
            >
              <span>Register now</span>
              <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
            </button>
          </div>
        </div>
      </section>

      {/* ==================================================================
          3. COMPETITION BENEFITS (3-Column Numbered Grid: 01, 02, 03)
          ================================================================== */}
      <section data-nav-surface="dark" className="bg-[#231F20] py-20 sm:py-24">
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <h2 className="text-[28px] font-normal tracking-[-0.02em] text-white sm:text-[36px]">
            Competition benefits
          </h2>

          <div className="mt-12 grid grid-cols-1 gap-10 md:grid-cols-3 md:gap-12">
            {EVENT_BENEFITS.map((item) => (
              <div key={item.number} className="border-t border-white/10 pt-6">
                <p className="font-mono text-[40px] font-normal tracking-[-0.03em] leading-none text-white sm:text-[48px]">
                  {item.number}
                </p>
                <h3 className="mt-4 text-[18px] font-medium text-white">
                  {item.title}
                </h3>
                <p className="mt-3 text-[13px] leading-[1.68] text-white/65">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================================================================
          4. ALTERNATING SPLIT TRACK HIGHLIGHTS
          ================================================================== */}
      <section data-nav-surface="dark" className="bg-[#231F20]">
        {EVENT_HIGHLIGHTS.map((highlight) => {
          const imageFirst = highlight.imagePosition === 'left';
          return (
            <div
              key={highlight.id}
              className="grid grid-cols-1 border-t border-white/10 lg:grid-cols-2"
            >
              {/* Image Panel */}
              <div
                className={`relative flex min-h-[380px] items-center justify-center overflow-hidden bg-[#1b1819] p-10 lg:min-h-[480px] ${
                  imageFirst ? 'lg:order-1' : 'lg:order-2'
                }`}
              >
                <Image
                  src={highlight.image}
                  alt={highlight.title}
                  fill
                  sizes="(min-width: 1024px) 50vw, 100vw"
                  className="object-cover opacity-55"
                />
                <div className="relative z-10 text-center">
                  <span className="inline-block border border-white/40 px-2.5 py-0.5 text-[10px] font-medium uppercase tracking-[0.22em] text-white">
                    {highlight.badgeTag}
                  </span>
                  <p className="mt-3 text-[40px] font-semibold uppercase tracking-[-0.02em] leading-none text-white sm:text-[54px]">
                    {highlight.displayWord}
                  </p>
                </div>
              </div>

              {/* Copy Panel */}
              <div
                className={`flex flex-col justify-center bg-[#231F20] px-8 py-16 sm:px-14 lg:px-20 ${
                  imageFirst ? 'lg:order-2' : 'lg:order-1'
                }`}
              >
                <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#00D2BE]">
                  {highlight.eyebrow}
                </p>
                <h2 className="mt-4 max-w-md text-[28px] font-normal tracking-[-0.02em] leading-[1.15] text-white sm:text-[34px]">
                  {highlight.title}
                </h2>
                <p className="mt-4 max-w-md text-[14px] leading-[1.65] text-white/70">
                  {highlight.description}
                </p>
                <div className="mt-8">
                  <button
                    type="button"
                    onClick={() =>
                      openModalForId(
                        highlight.id === 'three-sixty-pitch'
                          ? 'venture-pitch'
                          : 'hardware-buildathon'
                      )
                    }
                    className="group inline-flex cursor-pointer items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-white transition-colors duration-200 hover:text-[#00D2BE]"
                  >
                    <span className="border-b border-current pb-0.5">
                      {highlight.ctaLabel}
                    </span>
                    <ArrowRight
                      className="h-3.5 w-3.5 text-[#00D2BE] transition-transform duration-200 group-hover:translate-x-1"
                      strokeWidth={1.6}
                    />
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </section>

      {/* ==================================================================
          5. "EVENTS" WATERMARKED HORIZONTAL CAROUSEL + PREV/NEXT CONTROLS
          ================================================================== */}
      <section
        data-nav-surface="dark"
        className="border-t border-white/10 bg-[#231F20] py-20 sm:py-24"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <p className="text-[10px] font-medium uppercase tracking-[0.22em] text-[#00D2BE]">
            From the floor of KGC E-Summit
          </p>
          <h2 className="mt-2 select-none text-center text-[56px] font-medium uppercase tracking-[0.06em] leading-none text-white/[0.08] sm:text-[96px] lg:text-[136px]">
            Events
          </h2>

          {/* Horizontal Scroll Track */}
          <div
            ref={carouselRef}
            className="mt-6 flex snap-x snap-mandatory gap-5 overflow-x-auto pb-4 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {EVENT_CAROUSEL_ITEMS.map((item) => (
              <article
                key={item.id}
                className="group flex w-[285px] shrink-0 snap-start flex-col sm:w-[320px]"
              >
                <div className="flex items-center justify-between border-t border-white/15 py-2.5 text-[10px] font-medium uppercase tracking-[0.16em] text-white/60">
                  <span>{item.category}</span>
                  <span className="font-mono tabular-nums">{item.date}</span>
                </div>

                <div className="relative aspect-[4/4.2] w-full overflow-hidden rounded-sm border border-white/10 bg-[#1a1718]">
                  <Image
                    src={item.image}
                    alt={item.title}
                    fill
                    sizes="320px"
                    className="object-cover opacity-80 transition-transform duration-500 ease-out group-hover:scale-[1.04]"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-t from-[#231F20]/85 via-[#231F20]/20 to-transparent"
                    aria-hidden="true"
                  />
                  <div className="absolute inset-x-4 bottom-4">
                    <span className="font-mono text-[11px] text-[#00D2BE]">
                      {item.grant}
                    </span>
                    <p className="mt-1 text-[20px] font-semibold uppercase tracking-[0.02em] leading-tight text-white">
                      {item.displayTitle}
                    </p>
                  </div>
                </div>

                <h3 className="mt-4 line-clamp-2 text-[14px] font-normal leading-[1.45] text-white/90">
                  {item.title}
                </h3>

                <button
                  type="button"
                  onClick={() => setSelectedEvent(item)}
                  className="mt-3 inline-flex cursor-pointer items-center gap-2 self-start text-[10px] font-semibold uppercase tracking-[0.16em] text-white/75 transition-colors duration-200 hover:text-[#00D2BE]"
                >
                  <span>Read more</span>
                  <ArrowRight
                    className="h-3.5 w-3.5 text-[#00D2BE] transition-transform duration-200 group-hover:translate-x-1"
                    strokeWidth={1.6}
                  />
                </button>
              </article>
            ))}
          </div>

          {/* Bottom-Right Carousel Arrows */}
          <div className="mt-4 flex items-center justify-end gap-3">
            <button
              type="button"
              onClick={() => scrollCarousel('prev')}
              aria-label="Scroll events left"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors duration-200 hover:border-[#00D2BE] hover:text-[#00D2BE]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.5} />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('next')}
              aria-label="Scroll events right"
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-white/20 text-white/80 transition-colors duration-200 hover:border-[#00D2BE] hover:text-[#00D2BE]"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.5} />
            </button>
          </div>
        </div>
      </section>

      {/* ==================================================================
          6. FEATURED PHOTO SLIDER + QUOTE BLOCK
          ================================================================== */}
      <section data-nav-surface="dark" className="bg-[#231F20]">
        <div className="relative flex min-h-[380px] items-center justify-between overflow-hidden bg-[#004A43] sm:min-h-[460px]">
          <Image
            src={currentSlide.image}
            alt={currentSlide.caption}
            fill
            sizes="100vw"
            className="object-cover opacity-55 transition-opacity duration-500"
          />
          <div
            className="pointer-events-none absolute inset-0 bg-[#004A43]/45 mix-blend-multiply"
            aria-hidden="true"
          />

          <div className="relative z-10 flex w-full items-center justify-between px-4 sm:px-8">
            <button
              type="button"
              onClick={() => handleSlideStep('prev')}
              aria-label="Previous highlight slide"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#231F20]/50 text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#00D2BE] hover:text-[#00D2BE]"
            >
              <ArrowLeft className="h-4 w-4" strokeWidth={1.6} />
            </button>
            <button
              type="button"
              onClick={() => handleSlideStep('next')}
              aria-label="Next highlight slide"
              className="flex h-10 w-10 cursor-pointer items-center justify-center rounded-full border border-white/30 bg-[#231F20]/50 text-white backdrop-blur-sm transition-colors duration-200 hover:border-[#00D2BE] hover:text-[#00D2BE]"
            >
              <ArrowRight className="h-4 w-4" strokeWidth={1.6} />
            </button>
          </div>

          {/* Bottom Dots */}
          <div className="absolute inset-x-0 bottom-5 z-10 flex items-center justify-center gap-2">
            {EVENT_GALLERY_SLIDES.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveSlide(idx)}
                aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                className={`h-2 cursor-pointer rounded-full transition-all duration-200 ${
                  idx === activeSlide
                    ? 'w-5 bg-[#00D2BE]'
                    : 'w-2 bg-white/45 hover:bg-white/75'
                }`}
              />
            ))}
          </div>
        </div>

        {/* Quote Block */}
        <div className="mx-auto max-w-4xl px-6 py-20 text-center sm:py-24">
          <blockquote className="text-[22px] font-normal leading-[1.45] text-white sm:text-[30px]">
            &ldquo;{currentSlide.quote}&rdquo;
          </blockquote>
          <p className="mt-5 font-mono text-[12px] uppercase tracking-[0.18em] text-[#00D2BE]">
            {currentSlide.author}
          </p>
        </div>
      </section>

      {/* ==================================================================
          7. LIGHT PARTNER STRIP + CLEAN EDITORIAL FOOTER
          ================================================================== */}
      <section
        data-nav-surface="light"
        className="border-t border-[#231F20]/10 bg-white py-14 text-[#231F20]"
      >
        <div className="mx-auto max-w-[1440px] px-6 sm:px-10 lg:px-12">
          <div className="grid grid-cols-2 items-center gap-6 text-center sm:grid-cols-3 md:grid-cols-6">
            {EVENT_PARTNERS_ROW.map((partner) => (
              <span
                key={partner}
                className="text-[13px] font-semibold uppercase tracking-[0.18em] text-[#231F20]/70"
              >
                {partner}
              </span>
            ))}
          </div>
        </div>
      </section>

      <footer
        data-nav-surface="light"
        className="border-t border-[#231F20]/10 bg-white text-[#231F20]"
      >
        <div className="mx-auto max-w-[1440px] px-6 py-12 sm:px-10 lg:px-12">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[#231F20]/10 pb-8">
            <div className="flex items-center gap-3">
              <span
                className="inline-block h-4 w-1 bg-[#00D2BE]"
                aria-hidden="true"
              />
              <span className="text-[14px] font-semibold uppercase tracking-[0.14em]">
                KGC E-SUMMIT
              </span>
            </div>

            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="inline-flex cursor-pointer items-center gap-2 text-[11px] font-medium uppercase tracking-[0.16em] text-[#231F20]/75 transition-colors duration-200 hover:text-[#007A6E]"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" strokeWidth={1.6} />
            </button>
          </div>

          <div className="grid grid-cols-1 gap-10 py-10 md:grid-cols-12">
            <div className="grid grid-cols-2 gap-8 md:col-span-5">
              <div>
                <h3 className="text-[12px] font-medium text-[#231F20]/50">
                  Navigation
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5 text-[13px]">
                  <li>
                    <Link href="/" className="hover:text-[#007A6E]">
                      Home
                    </Link>
                  </li>
                  <li>
                    <Link href="/about" className="hover:text-[#007A6E]">
                      About
                    </Link>
                  </li>
                  <li>
                    <Link href="/events" className="hover:text-[#007A6E]">
                      Events
                    </Link>
                  </li>
                  <li>
                    <Link href="/#story" className="hover:text-[#007A6E]">
                      Story
                    </Link>
                  </li>
                  <li>
                    <Link href="/#speakers-title" className="hover:text-[#007A6E]">
                      Speakers
                    </Link>
                  </li>
                </ul>
              </div>

              <div>
                <h3 className="text-[12px] font-medium text-[#231F20]/50">
                  Information
                </h3>
                <ul className="mt-4 flex flex-col gap-2.5 text-[13px]">
                  <li>
                    <a
                      href="mailto:contact@kgcesummit.org"
                      className="hover:text-[#007A6E]"
                    >
                      Contact
                    </a>
                  </li>
                  <li>
                    <Link href="/#sponsors" className="hover:text-[#007A6E]">
                      Partners
                    </Link>
                  </li>
                  <li>
                    <span className="text-[#231F20]/60">
                      King George&apos;s College
                    </span>
                  </li>
                  <li>
                    <span className="text-[#231F20]/60">© KGC E-Cell</span>
                  </li>
                </ul>
              </div>
            </div>

            <div className="flex flex-col justify-between md:col-span-7">
              <p className="max-w-lg text-[14px] leading-[1.65] text-[#231F20]/75">
                Every competition track at KGC E-Summit is judged on working
                prototypes, real customer metrics, and engineering clarity.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-6 text-[12px] font-medium uppercase tracking-[0.14em] text-[#231F20]/70">
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#007A6E]"
                >
                  Instagram
                </a>
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#007A6E]"
                >
                  LinkedIn
                </a>
                <a
                  href="https://x.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#007A6E]"
                >
                  X
                </a>
                <a
                  href="https://youtube.com"
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[#007A6E]"
                >
                  YouTube
                </a>
              </div>
            </div>
          </div>
        </div>
      </footer>

      {/* ==================================================================
          INTERACTIVE EVENT DETAIL & REGISTRATION MODAL
          ================================================================== */}
      {selectedEvent && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="event-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231F20]/85 p-4 backdrop-blur-sm"
        >
          <div className="relative w-full max-w-lg rounded-md border border-[#00D2BE]/40 bg-[#231F20] p-6 text-white sm:p-8">
            <button
              type="button"
              onClick={() => setSelectedEvent(null)}
              aria-label="Close event details"
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-md border border-white/15 text-white/75 hover:border-[#00D2BE] hover:text-[#00D2BE]"
            >
              <X className="h-4 w-4" strokeWidth={1.6} />
            </button>

            <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#00D2BE]">
              {selectedEvent.category} · {selectedEvent.date}
            </p>
            <h2
              id="event-modal-title"
              className="mt-2 pr-8 text-[22px] font-medium leading-snug text-white"
            >
              {selectedEvent.title}
            </h2>
            <p className="mt-3 text-[14px] leading-[1.6] text-white/75">
              {selectedEvent.summary}
            </p>

            <dl className="mt-5 grid grid-cols-3 gap-3 border-y border-white/10 py-4 text-[12px]">
              <div>
                <dt className="text-white/50">Grant / Prize</dt>
                <dd className="mt-1 font-mono text-[#00D2BE]">
                  {selectedEvent.grant}
                </dd>
              </div>
              <div>
                <dt className="text-white/50">Team Size</dt>
                <dd className="mt-1 text-white">{selectedEvent.teamSize}</dd>
              </div>
              <div>
                <dt className="text-white/50">Stage</dt>
                <dd className="mt-1 text-white">{selectedEvent.venue}</dd>
              </div>
            </dl>

            {registeredEventTitle ? (
              <div className="mt-6 rounded-sm border border-[#00D2BE]/45 bg-[#00D2BE]/10 p-4 text-[13px] text-white">
                <p className="font-semibold text-[#00D2BE]">
                  Team registration recorded
                </p>
                <p className="mt-1 text-white/80">
                  Entry details for {teamName} ({teamEmail}) have been logged for{' '}
                  {registeredEventTitle}.
                </p>
              </div>
            ) : (
              <form
                onSubmit={handleRegisterSubmit}
                className="mt-6 flex flex-col gap-3"
              >
                <input
                  type="text"
                  required
                  value={teamName}
                  onChange={(e) => setTeamName(e.target.value)}
                  placeholder="Team or founder name"
                  className="h-10 rounded-sm border border-white/15 bg-white/5 px-3 text-[13px] text-white placeholder:text-white/45 focus:border-[#00D2BE] focus:outline-none"
                />
                <input
                  type="email"
                  required
                  value={teamEmail}
                  onChange={(e) => setTeamEmail(e.target.value)}
                  placeholder="Founder email address"
                  className="h-10 rounded-sm border border-white/15 bg-white/5 px-3 text-[13px] text-white placeholder:text-white/45 focus:border-[#00D2BE] focus:outline-none"
                />
                <button
                  type="submit"
                  className="mt-1 inline-flex h-11 cursor-pointer items-center justify-center gap-2 rounded-sm bg-[#00D2BE] px-5 text-[12px] font-semibold uppercase tracking-[0.14em] text-[#231F20] transition-colors duration-200 hover:bg-[#00B8A6]"
                >
                  <span>Confirm track entry</span>
                  <ArrowRight className="h-3.5 w-3.5" strokeWidth={1.7} />
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default EventsPageClient;
