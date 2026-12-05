import React, { useEffect, useRef, useState } from 'react';
import { Flame, X } from 'lucide-react';
import {
  DEFAULT_GALLERY_CARDS,
  DEFAULT_GALLERY_QUOTES,
} from '../data/summitStoryData';
import { GalleryCardItem, SummitStoryGalleryProps } from '../types/gallery';
import { EditorialSignature } from './EditorialSignature';
import { TopographicContours } from './TopographicContours';

const CANVAS_WIDTH = 3080;

export const SummitStoryGallery: React.FC<SummitStoryGalleryProps> = ({
  cards = DEFAULT_GALLERY_CARDS,
  quotes = DEFAULT_GALLERY_QUOTES,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const contoursRef = useRef<HTMLDivElement>(null);
  const spotlightRef = useRef<HTMLDivElement>(null);
  const progressThumbRef = useRef<HTMLDivElement>(null);

  const [selectedCard, setSelectedCard] = useState<GalleryCardItem | null>(null);
  const [isDragging, setIsDragging] = useState(false);

  // Smooth scroll-linked horizontal translation with rAF lerp (zero React re-renders per frame)
  useEffect(() => {
    let rafId = 0;
    let currentProgress = 0;
    let targetProgress = 0;

    const computeTarget = () => {
      const el = sectionRef.current;
      if (!el) return;
      const rect = el.getBoundingClientRect();
      const scrollable = el.offsetHeight - window.innerHeight;
      if (scrollable <= 0) {
        targetProgress = 0;
        return;
      }
      const raw = -rect.top / scrollable;
      targetProgress = Math.min(1, Math.max(0, raw));
    };

    const tick = () => {
      currentProgress += (targetProgress - currentProgress) * 0.085;

      const viewportW = window.innerWidth;
      const maxTranslate = Math.max(0, CANVAS_WIDTH - viewportW);
      const translateX = currentProgress * maxTranslate;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${translateX}px, 0, 0)`;
      }
      if (contoursRef.current) {
        contoursRef.current.style.transform = `translate3d(-${translateX * 0.42}px, 0, 0)`;
      }
      if (progressThumbRef.current) {
        progressThumbRef.current.style.transform = `translate3d(${currentProgress * 28}px, 0, 0)`;
      }

      rafId = window.requestAnimationFrame(tick);
    };

    computeTarget();
    window.addEventListener('scroll', computeTarget, { passive: true });
    window.addEventListener('resize', computeTarget, { passive: true });
    rafId = window.requestAnimationFrame(tick);

    return () => {
      window.removeEventListener('scroll', computeTarget);
      window.removeEventListener('resize', computeTarget);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  // Drag-to-scroll support + subtle cursor-tracking Petronas Green background spotlight
  const dragStateRef = useRef<{
    active: boolean;
    startX: number;
    startScrollY: number;
    moved: boolean;
  }>({ active: false, startX: 0, startScrollY: 0, moved: false });

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (window.innerWidth < 768) return;
    dragStateRef.current = {
      active: true,
      startX: e.clientX,
      startScrollY: window.scrollY,
      moved: false,
    };
    setIsDragging(true);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    // Update interactive Petronas Green background spotlight on hover
    if (spotlightRef.current && stageRef.current) {
      const rect = stageRef.current.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;
      spotlightRef.current.style.opacity = '1';
      spotlightRef.current.style.background = `radial-gradient(640px circle at ${x}px ${y}px, rgba(0, 210, 190, 0.11), transparent 70%)`;
    }

    if (!dragStateRef.current.active) return;
    const deltaX = dragStateRef.current.startX - e.clientX;
    if (Math.abs(deltaX) > 5) {
      dragStateRef.current.moved = true;
    }
    const el = sectionRef.current;
    if (!el) return;
    const maxTranslate = Math.max(1, CANVAS_WIDTH - window.innerWidth);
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

  return (
    <div className="relative w-full bg-[#231F20]">
      {/* =====================================================================
          DESKTOP: Sticky Scroll-Linked Horizontal Editorial Canvas
         ===================================================================== */}
      <section
        ref={sectionRef}
        aria-label="E-Summit Editorial Story Gallery"
        className="relative hidden md:block h-[360vh] w-full bg-[#231F20]"
      >
        <div
          ref={stageRef}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerLeave}
          className={`sticky top-0 h-screen w-full overflow-hidden select-none bg-[#231F20] ${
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
            style={{ width: `${CANVAS_WIDTH}px` }}
          >
            <TopographicContours className="h-full w-full" />
          </div>

          {/* Horizontal Editorial Track */}
          <div
            ref={trackRef}
            className="relative z-10 h-full will-change-transform"
            style={{ width: `${CANVAS_WIDTH}px` }}
          >
            {/* Editorial Serif Quotes */}
            {quotes.map((quote) => (
              <div
                key={quote.id}
                className="absolute z-10"
                style={{
                  left: `${quote.x}px`,
                  top: `${quote.yPercent}%`,
                  maxWidth: `${quote.maxWidth}px`,
                }}
              >
                <blockquote className="font-serif-editorial text-[clamp(1.45rem,2.1vw,2.05rem)] leading-[1.18] tracking-[-0.01em] text-[#FFFFFF]">
                  {quote.beforeHighlight}
                  <span className="italic font-semibold text-[#00D2BE]">
                    {quote.highlight}
                  </span>
                  {quote.afterHighlight}
                </blockquote>
                <div className="mt-3">
                  <EditorialSignature variant={quote.signatureVariant} />
                </div>
              </div>
            ))}

            {/* Staggered Editorial Photo Cards */}
            {cards.map((card) => {
              const isAmbient = card.tier === 'ambient';
              const isHero = card.tier === 'hero';

              return (
                <article
                  key={card.id}
                  onClick={() => handleCardClick(card)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setSelectedCard(card);
                    }
                  }}
                  className="group absolute cursor-pointer transition-transform duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-1.5 focus:outline-none"
                  style={{
                    left: `${card.x}px`,
                    top: `${card.yPercent}%`,
                    width: `${card.width}px`,
                  }}
                >
                  {/* Micro Monospace Label */}
                  <div className="mb-1.5 flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#00D2BE] opacity-0 scale-50 transition-all duration-300 group-hover:opacity-100 group-hover:scale-100" />
                    <span
                      className={`font-mono-label text-[10px] uppercase tracking-[0.16em] transition-all duration-300 group-hover:translate-x-0.5 group-hover:text-[#00D2BE] ${
                        isAmbient ? 'text-[#FFFFFF]/45' : 'text-[#FFFFFF]/75'
                      }`}
                    >
                      {card.label}
                    </span>
                  </div>

                  {/* Crisp Editorial Image Frame */}
                  <div
                    className={`relative overflow-hidden rounded-[4px] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                      isHero
                        ? 'border border-[#FFFFFF]/15 shadow-[0_24px_60px_-20px_rgba(0,0,0,0.75)] group-hover:border-[#00D2BE]/80 group-hover:shadow-[0_26px_64px_-16px_rgba(0,210,190,0.28)]'
                        : isAmbient
                          ? 'border border-[#FFFFFF]/10 shadow-[0_14px_32px_-12px_rgba(0,0,0,0.65)] group-hover:border-[#00D2BE]/70 group-hover:shadow-[0_20px_48px_-14px_rgba(0,210,190,0.22)]'
                          : 'border border-[#FFFFFF]/12 shadow-[0_18px_45px_-16px_rgba(0,0,0,0.7)] group-hover:border-[#00D2BE]/75 group-hover:shadow-[0_22px_54px_-15px_rgba(0,210,190,0.25)]'
                    }`}
                    style={{ aspectRatio: card.aspectRatio }}
                  >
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

                  {/* Optional Badge Widget (mirrors the `1 | helmet` badge in the video) */}
                  {card.badge && (
                    <div className="mt-3.5 inline-flex items-center gap-2.5 rounded-[4px] border border-[#FFFFFF]/15 bg-[#231F20]/90 px-3 py-1.5 backdrop-blur-md transition-colors duration-300 group-hover:border-[#00D2BE]/60">
                      <span className="font-mono-label text-xs font-medium text-[#FFFFFF]">
                        {card.badge.number}
                      </span>
                      <span className="h-3.5 w-px bg-[#FFFFFF]/20" />
                      <Flame className="h-3.5 w-3.5 text-[#00D2BE]" />
                      <span className="font-mono-label text-[10px] tracking-[0.14em] text-[#FFFFFF]/80">
                        {card.badge.tag}
                      </span>
                    </div>
                  )}
                </article>
              );
            })}
          </div>

          {/* Bottom-Center Pill Progress Indicator (exact match to video) */}
          <div className="pointer-events-none absolute bottom-6 left-1/2 z-20 -translate-x-1/2">
            <div className="h-1.5 w-12 rounded-full bg-[#FFFFFF]/15 p-[1px] backdrop-blur-sm">
              <div
                ref={progressThumbRef}
                className="h-full w-5 rounded-full bg-[#00D2BE] shadow-[0_0_10px_rgba(0,210,190,0.75)] will-change-transform"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MOBILE: Clean Horizontal Swipeable Editorial Gallery
         ===================================================================== */}
      <section className="relative block md:hidden min-h-screen bg-[#231F20] px-5 py-14 overflow-hidden">
        <TopographicContours className="absolute inset-0 h-full w-full opacity-75" />
        <div className="relative z-10">
          {quotes[0] && (
            <div className="mb-8">
              <blockquote className="font-serif-editorial text-2xl leading-snug text-[#FFFFFF]">
                {quotes[0].beforeHighlight}
                <span className="italic font-semibold text-[#00D2BE]">
                  {quotes[0].highlight}
                </span>
                {quotes[0].afterHighlight}
              </blockquote>
              <EditorialSignature variant="first" className="mt-2" />
            </div>
          )}

          <div className="flex gap-4 overflow-x-auto pb-6 snap-x snap-mandatory">
            {cards.map((card) => (
              <article
                key={card.id}
                onClick={() => setSelectedCard(card)}
                className="group w-[74vw] max-w-[290px] shrink-0 snap-center"
              >
                <span className="font-mono-label mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#FFFFFF]/75 group-hover:text-[#00D2BE]">
                  {card.label}
                </span>
                <div className="aspect-[4/4.5] overflow-hidden rounded-[4px] border border-[#FFFFFF]/15 transition-colors duration-300 group-hover:border-[#00D2BE]/70">
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                    loading="lazy"
                  />
                </div>
              </article>
            ))}
          </div>

          {quotes[1] && (
            <div className="mt-6">
              <blockquote className="font-serif-editorial text-xl leading-snug text-[#FFFFFF]">
                {quotes[1].beforeHighlight}
                <span className="italic font-semibold text-[#00D2BE]">
                  {quotes[1].highlight}
                </span>
                {quotes[1].afterHighlight}
              </blockquote>
              <EditorialSignature variant="second" className="mt-2" />
            </div>
          )}
        </div>
      </section>

      {/* =====================================================================
          LIGHTBOX MODAL FOR CLICKED CARD
         ===================================================================== */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#231F20]/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedCard(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCard.title}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-[6px] border border-[#00D2BE]/40 bg-[#231F20] shadow-[0_30px_90px_-20px_rgba(0,210,190,0.28)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCard(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 rounded-full border border-[#FFFFFF]/20 bg-[#231F20]/85 p-2 text-[#FFFFFF] transition hover:border-[#00D2BE] hover:text-[#00D2BE]"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#191617]">
              <img
                src={selectedCard.imageUrl}
                alt={selectedCard.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6">
              <span className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#00D2BE]">
                {selectedCard.label}
              </span>
              <h3 className="font-serif-editorial mt-1.5 text-3xl font-semibold text-[#FFFFFF]">
                {selectedCard.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#FFFFFF]/75">
                {selectedCard.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
