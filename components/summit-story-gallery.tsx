"use client";

import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  DEFAULT_GALLERY_CARDS,
  DEFAULT_GALLERY_QUOTES,
} from '@/data/summit-story-data';
import { GalleryCardItem, SummitStoryGalleryProps } from '@/types/gallery';
import { EditorialSignature } from '@/components/editorial-signature';
import { TopographicContours } from '@/components/topographic-contours';

const BASE_CANVAS_WIDTH = 3080;

/**
 * Computes the horizontal scale factor so the editorial track fits cleanly
 * across mobile, tablet, and desktop viewports while preserving staggered composition.
 */
export function getResponsiveScale(viewportWidth: number): number {
  if (viewportWidth >= 1024) return 1;
  if (viewportWidth >= 768) return 0.82;
  return Math.max(0.54, Math.min(0.74, viewportWidth / 640));
}

export const SummitStoryGallery: React.FC<SummitStoryGalleryProps> = ({
  cards = DEFAULT_GALLERY_CARDS,
  quotes = DEFAULT_GALLERY_QUOTES,
  transparentBg = false,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const contoursRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const progressThumbRef = useRef<HTMLDivElement>(null);

  const [selectedCard, setSelectedCard] = useState<GalleryCardItem | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [viewportWidth, setViewportWidth] = useState<number>(1280);

  useEffect(() => {
    const onResize = () => setViewportWidth(window.innerWidth);
    onResize();
    window.addEventListener('resize', onResize, { passive: true });
    return () => window.removeEventListener('resize', onResize);
  }, []);

  const scale = useMemo(() => getResponsiveScale(viewportWidth), [viewportWidth]);
  const canvasWidth = useMemo(() => Math.round(BASE_CANVAS_WIDTH * scale), [scale]);
  const isMobile = viewportWidth < 768;

  // Smooth scroll-linked horizontal entrance (from middle of viewport -> left)
  // followed by continuous leftward horizontal drift across the entire gallery.
  useEffect(() => {
    let rafId = 0;
    let currentX = viewportWidth * 0.5;
    let targetX = viewportWidth * 0.5;
    let currentProgress = 0;
    let targetProgress = 0;
    let initialized = false;

    const computeTargets = () => {
      const el = sectionRef.current;
      if (!el) return;

      const rect = el.getBoundingClientRect();
      const vw = window.innerWidth || 1280;
      const vh = window.innerHeight || 800;
      const maxTranslate = Math.max(0, canvasWidth - vw);
      const scrollable = Math.max(1, el.offsetHeight - vh);

      // Phase 1 (Transition): As section enters from bottom (rect.top = vh -> 0),
      // gallery starts at the middle of the viewport (+0.5 * vw) and drifts left to 0.
      const enterProgress = Math.min(1, Math.max(0, (vh - rect.top) / Math.max(1, vh)));

      // Phase 2 (Pinned drift): As user scrolls through the sticky container,
      // gallery continues drifting smoothly left from 0 to -maxTranslate.
      const scrollProgress = Math.min(1, Math.max(0, -rect.top / scrollable));

      const startMiddleOffset = vw * 0.5;
      targetX = startMiddleOffset * (1 - enterProgress) - scrollProgress * maxTranslate;
      targetProgress = scrollProgress;

      if (!initialized) {
        currentX = targetX;
        currentProgress = targetProgress;
        initialized = true;
      }
    };

    const tick = () => {
      currentX += (targetX - currentX) * 0.085;
      currentProgress += (targetProgress - currentProgress) * 0.085;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(${currentX}px, 0, 0)`;
      }
      if (contoursRef.current) {
        contoursRef.current.style.transform = `translate3d(${currentX * 0.42}px, 0, 0)`;
      }
      if (progressThumbRef.current) {
        progressThumbRef.current.style.transform = `translate3d(${currentProgress * 28}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    computeTargets();
    window.addEventListener('scroll', computeTargets, { passive: true });
    window.addEventListener('resize', computeTargets, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', computeTargets);
      window.removeEventListener('resize', computeTargets);
      window.cancelAnimationFrame(rafId);
    };
  }, [canvasWidth, viewportWidth]);

  // Pointer drag / touch swipe support + cursor-tracking Petronas Green spotlight
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    startScrollY: number;
    moved: boolean;
    pointerType: string;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    startScrollY: 0,
    moved: false,
    pointerType: 'mouse',
  });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      startScrollY: window.scrollY,
      moved: false,
      pointerType: e.pointerType,
    };
    if (e.pointerType === 'mouse') {
      setIsDragging(true);
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && spotlightRef.current && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      spotlightRef.current.style.opacity = '1';
      spotlightRef.current.style.background = `radial-gradient(640px circle at ${x}px ${y}px, rgba(0, 210, 190, 0.14), transparent 70%)`;
    }

    if (!dragStateRef.current.active) return;

    const deltaX = dragStateRef.current.startX - e.clientX;
    const deltaY = dragStateRef.current.startY - e.clientY;

    if (Math.abs(deltaX) > 5 || Math.abs(deltaY) > 5) {
      dragStateRef.current.moved = true;
    }

    // On touch devices, only intercept horizontal swipes (let vertical swipes scroll naturally)
    if (dragStateRef.current.pointerType === 'touch' && Math.abs(deltaY) >= Math.abs(deltaX)) {
      return;
    }

    const el = sectionRef.current;
    if (!el) return;
    const maxTranslate = Math.max(1, canvasWidth - window.innerWidth);
    const scrollable = Math.max(1, el.offsetHeight - window.innerHeight);
    const scrollDelta = (deltaX / maxTranslate) * scrollable;
    window.scrollTo({
      top: dragStateRef.current.startScrollY + scrollDelta,
      behavior: 'auto',
    });
  };

  const handlePointerUp = () => {
    dragStateRef.current.active = false;
    setIsDragging(false);
  };

  const handlePointerLeave = () => {
    handlePointerUp();
    if (spotlightRef.current) {
      spotlightRef.current.style.opacity = '0';
    }
  };

  const handleCardClick = (card: GalleryCardItem) => {
    if (dragStateRef.current.moved) return;
    setSelectedCard(card);
  };

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCard(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const surfaceBgClass = transparentBg ? 'bg-transparent' : 'bg-[#FFFFFF]';

  return (
    <div className={`relative w-full ${surfaceBgClass}`}>
      {/* =====================================================================
          UNIFIED RESPONSIVE STICKY HORIZONTAL STORY STAGE (Mobile + Desktop)
         ===================================================================== */}
      <section
        ref={sectionRef}
        aria-label="E-Summit Editorial Story Gallery"
        className={`relative h-[280vh] sm:h-[320vh] md:h-[360vh] w-full ${surfaceBgClass}`}
      >
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          className={`sticky top-0 h-[100dvh] w-full overflow-hidden select-none touch-pan-y ${surfaceBgClass} ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Interactive Cursor-Tracking Petronas Green Background Spotlight */}
          <div
            ref={spotlightRef}
            className="pointer-events-none absolute inset-0 z-0 opacity-0 transition-opacity duration-500"
            aria-hidden="true"
          />

          {/* Parallax Topographic Contour Lines */}
          <div
            ref={contoursRef}
            className="pointer-events-none absolute inset-y-0 left-0 z-0 will-change-transform"
            style={{ width: `${canvasWidth}px` }}
          >
            <TopographicContours className="h-full w-full" />
          </div>

          {/* Horizontal Editorial Track */}
          <div
            ref={trackRef}
            data-testid="gallery-track"
            className="relative z-10 h-full will-change-transform"
            style={{ width: `${canvasWidth}px` }}
          >
            {/* Editorial Serif Quotes (paragraphs above and below photos) */}
            {quotes.map((quote) => {
              const quoteLeft = Math.round(quote.x * scale);
              const quoteMaxW = isMobile
                ? Math.min(Math.round(quote.maxWidth * 0.72), viewportWidth - 48)
                : Math.round(quote.maxWidth * scale);
              const quoteTop = isMobile
                ? quote.yPercent > 50
                  ? 68
                  : 5
                : quote.yPercent;

              return (
                <div
                  key={quote.id}
                  className="absolute z-10"
                  style={{
                    left: `${quoteLeft}px`,
                    top: `${quoteTop}%`,
                    maxWidth: `${quoteMaxW}px`,
                  }}
                >
                  <blockquote className="font-serif-editorial text-[clamp(1.2rem,4.4vw,1.55rem)] md:text-[clamp(1.45rem,2.1vw,2.05rem)] leading-[1.18] tracking-[-0.01em] text-[#231F20]">
                    {quote.beforeHighlight}
                    <span className="italic font-semibold text-[#00D2BE]">
                      {quote.highlight}
                    </span>
                    {quote.afterHighlight}
                  </blockquote>
                  <div className="mt-2.5 md:mt-3">
                    <EditorialSignature variant={quote.signatureVariant} />
                  </div>
                </div>
              );
            })}

            {/* Staggered Editorial Photo Cards */}
            {cards.map((card) => {
              const isAmbient = card.tier === 'ambient';
              const isHero = card.tier === 'hero';
              const cardLeft = Math.round(card.x * scale);
              const cardWidth = isMobile
                ? Math.max(118, Math.round(card.width * scale))
                : Math.round(card.width * scale);
              const cardTop = isMobile
                ? Math.min(62, Math.max(12, card.yPercent + (card.yPercent < 15 ? 8 : 0)))
                : card.yPercent;

              return (
                <article
                  key={card.id}
                  onClick={() => handleCardClick(card)}
                  role="button"
                  tabIndex={0}
                  aria-label={card.title}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCard(card);
                    }
                  }}
                  className="group absolute cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 focus:outline-none"
                  style={{
                    left: `${cardLeft}px`,
                    top: `${cardTop}%`,
                    width: `${cardWidth}px`,
                  }}
                >
                  {/* Crisp Editorial Image Frame */}
                  <div
                    className={`relative overflow-hidden rounded-[4px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHero
                        ? 'border border-[#231F20]/15 shadow-[0_24px_60px_-20px_rgba(35,31,32,0.22)] group-hover:border-[#00D2BE] group-hover:shadow-[0_26px_64px_-16px_rgba(0,210,190,0.32)]'
                        : isAmbient
                          ? 'border border-[#231F20]/10 shadow-[0_14px_32px_-12px_rgba(35,31,32,0.16)] group-hover:border-[#00D2BE]/80 group-hover:shadow-[0_20px_48px_-14px_rgba(0,210,190,0.25)]'
                          : 'border border-[#231F20]/12 shadow-[0_18px_45px_-16px_rgba(35,31,32,0.2)] group-hover:border-[#00D2BE] group-hover:shadow-[0_22px_54px_-15px_rgba(0,210,190,0.28)]'
                    }`}
                    style={{ aspectRatio: card.aspectRatio }}
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={card.imageUrl}
                      alt={card.title}
                      loading="lazy"
                      draggable={false}
                      className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.045] ${
                        isAmbient ? 'card-ambient-filter' : ''
                      }`}
                    />

                    {/* Subtle Petronas Green bottom accent line on hover */}
                    <div className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-[#00D2BE] transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100" />
                  </div>
                </article>
              );
            })}
          </div>

          {/* Bottom-Center Pill Progress Indicator */}
          <div className="pointer-events-none absolute bottom-5 sm:bottom-6 left-1/2 z-20 -translate-x-1/2">
            <div className="h-1.5 w-12 rounded-full bg-[#231F20]/15 p-[1px] backdrop-blur-sm">
              <div
                ref={progressThumbRef}
                className="h-full w-5 rounded-full bg-[#00D2BE] shadow-[0_0_10px_rgba(0,210,190,0.6)] will-change-transform"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          LIGHTBOX MODAL FOR CLICKED CARD
         ===================================================================== */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231F20]/75 p-4 backdrop-blur-md"
          onClick={() => setSelectedCard(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCard.title}
        >
          <div
            className="relative max-h-[90dvh] w-full max-w-xl overflow-y-auto rounded-[6px] border border-[#00D2BE]/50 bg-[#FFFFFF] shadow-[0_30px_90px_-20px_rgba(35,31,32,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCard(null)}
              aria-label="Close preview"
              className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 rounded-full border border-[#231F20]/20 bg-[#FFFFFF]/90 p-2 text-[#231F20] transition hover:border-[#00D2BE] hover:text-[#00D2BE]"
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                className="h-4 w-4"
                aria-hidden="true"
              >
                <path d="M18 6 6 18" />
                <path d="m6 6 12 12" />
              </svg>
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#231F20]/5">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={selectedCard.imageUrl}
                alt={selectedCard.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-5 sm:p-6">
              <h3 className="font-serif-editorial text-2xl sm:text-3xl font-semibold text-[#231F20]">
                {selectedCard.title}
              </h3>
              <p className="mt-2 sm:mt-2.5 text-sm leading-relaxed text-[#231F20]/75">
                {selectedCard.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
