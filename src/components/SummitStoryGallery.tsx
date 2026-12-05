import React, { useEffect, useRef, useState } from 'react';
import { Flame, X, ArrowUpRight } from 'lucide-react';
import {
  DEFAULT_GALLERY_CARDS,
  DEFAULT_GALLERY_QUOTES,
  DEFAULT_TRANSITION_CONFIG,
} from '../data/summitStoryData';
import { GalleryCardItem, SummitStoryGalleryProps } from '../types/gallery';
import { EditorialSignature } from './EditorialSignature';
import { TopographicContours } from './TopographicContours';

const CANVAS_WIDTH = 3080;

export const SummitStoryGallery: React.FC<SummitStoryGalleryProps> = ({
  cards = DEFAULT_GALLERY_CARDS,
  quotes = DEFAULT_GALLERY_QUOTES,
  transition = DEFAULT_TRANSITION_CONFIG,
}) => {
  const sectionRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const contoursRef = useRef<HTMLDivElement>(null);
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
      currentProgress += (targetProgress - currentProgress) * 0.09;

      const viewportW = window.innerWidth;
      const maxTranslate = Math.max(0, CANVAS_WIDTH - viewportW);
      const translateX = currentProgress * maxTranslate;

      if (trackRef.current) {
        trackRef.current.style.transform = `translate3d(-${translateX}px, 0, 0)`;
      }
      if (contoursRef.current) {
        contoursRef.current.style.transform = `translate3d(-${translateX * 0.45}px, 0, 0)`;
      }
      if (progressThumbRef.current) {
        // Track is 48px wide, thumb is 20px wide => 28px travel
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

  // Drag-to-scroll support that stays synchronized with vertical page scroll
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
    <div className="relative w-full">
      {/* =====================================================================
          DESKTOP: Sticky Scroll-Linked Horizontal Editorial Canvas
         ===================================================================== */}
      <section
        ref={sectionRef}
        aria-label="E-Summit Editorial Story Gallery"
        className="relative hidden md:block h-[380vh] w-full bg-[#1d0b07]"
      >
        <div
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerUp}
          onPointerLeave={handlePointerUp}
          className={`sticky top-0 h-screen w-full overflow-hidden select-none ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab'
          }`}
        >
          {/* Warm orange & crimson ambient radial glow washes */}
          <div
            className="pointer-events-none absolute -left-32 top-1/4 h-[520px] w-[520px] rounded-full opacity-30 blur-[140px]"
            style={{ background: 'radial-gradient(circle, #ff5722 0%, transparent 70%)' }}
          />
          <div
            className="pointer-events-none absolute right-0 bottom-0 h-[560px] w-[560px] rounded-full opacity-25 blur-[150px]"
            style={{ background: 'radial-gradient(circle, #dc2626 0%, transparent 70%)' }}
          />

          {/* Parallax Topographic Contour Lines */}
          <div
            ref={contoursRef}
            className="pointer-events-none absolute inset-y-0 left-0 will-change-transform"
            style={{ width: `${CANVAS_WIDTH}px` }}
          >
            <TopographicContours variant="dark" className="h-full w-full" />
          </div>

          {/* Subtle Top Navigation / Brand Pill */}
          <div className="pointer-events-none absolute top-6 left-8 right-8 z-20 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="inline-block h-2 w-2 rounded-full bg-gradient-to-r from-[#ff8a3d] to-[#dc2626] shadow-[0_0_12px_#ff5722]" />
              <span className="font-mono-label text-[11px] uppercase tracking-[0.22em] text-[#ffb38a]/90">
                E-Summit Archive
              </span>
            </div>
            <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#ff9e6d]/60">
              Scroll or Drag
            </span>
          </div>

          {/* Horizontal Editorial Track */}
          <div
            ref={trackRef}
            className="relative h-full will-change-transform"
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
                <blockquote className="font-serif-editorial text-[clamp(1.45rem,2.1vw,2.05rem)] leading-[1.18] tracking-[-0.01em] text-[#fff2e8]">
                  {quote.beforeHighlight}
                  <span className="italic font-semibold bg-gradient-to-r from-[#ff944d] via-[#ff5722] to-[#ef4444] bg-clip-text text-transparent">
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
                  className="group absolute cursor-pointer focus:outline-none"
                  style={{
                    left: `${card.x}px`,
                    top: `${card.yPercent}%`,
                    width: `${card.width}px`,
                  }}
                >
                  {/* Micro Monospace Label */}
                  <div className="mb-1.5 flex items-center justify-between">
                    <span
                      className={`font-mono-label text-[10px] uppercase tracking-[0.16em] transition-colors duration-300 ${
                        isAmbient
                          ? 'text-[#ffb38a]/55 group-hover:text-[#ff7a3d]'
                          : 'text-[#ff9e6d]/90 group-hover:text-[#ff5722]'
                      }`}
                    >
                      {card.label}
                    </span>
                  </div>

                  {/* Image Frame */}
                  <div
                    className={`relative overflow-hidden rounded-xl transition-all duration-500 ${
                      isHero
                        ? 'border border-[#ff6b2b]/30 shadow-[0_24px_64px_-18px_rgba(255,87,34,0.38)] group-hover:border-[#ff5722]/70 group-hover:shadow-[0_28px_72px_-14px_rgba(220,38,38,0.48)]'
                        : isAmbient
                          ? 'border border-[#ff6b2b]/12 shadow-lg group-hover:border-[#ff6b2b]/45'
                          : 'border border-[#ff6b2b]/25 shadow-[0_18px_48px_-16px_rgba(234,88,12,0.3)] group-hover:border-[#ff5722]/65'
                    }`}
                    style={{ aspectRatio: card.aspectRatio }}
                  >
                    <img
                      src={card.imageUrl}
                      alt={card.title}
                      loading="lazy"
                      draggable={false}
                      className={`h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.045] ${
                        isAmbient ? 'card-ambient-filter' : ''
                      }`}
                    />

                    {/* Subtle warm orange-red vignette overlay */}
                    <div
                      className={`pointer-events-none absolute inset-0 transition-opacity duration-500 ${
                        isAmbient
                          ? 'bg-gradient-to-t from-[#2a0c05]/55 via-transparent to-transparent opacity-80 group-hover:opacity-35'
                          : 'bg-gradient-to-t from-[#260a04]/45 via-transparent to-transparent opacity-60 group-hover:opacity-25'
                      }`}
                    />
                  </div>

                  {/* Optional Badge Widget (mirrors the `1 | helmet` badge in the video) */}
                  {card.badge && (
                    <div className="mt-3.5 inline-flex items-center gap-2.5 rounded-lg border border-[#ff6b2b]/30 bg-[#2d1009]/85 px-3 py-1.5 backdrop-blur-md shadow-[0_8px_24px_rgba(220,38,38,0.2)]">
                      <span className="font-mono-label text-xs font-medium text-[#fff2e8]">
                        {card.badge.number}
                      </span>
                      <span className="h-3.5 w-px bg-[#ff6b2b]/35" />
                      <Flame className="h-3.5 w-3.5 text-[#ff5722]" />
                      <span className="font-mono-label text-[10px] tracking-[0.14em] text-[#ffb38a]">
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
            <div className="h-1.5 w-12 rounded-full bg-[#3f180e]/90 p-[1px] ring-1 ring-[#ff6b2b]/25 backdrop-blur-sm">
              <div
                ref={progressThumbRef}
                className="h-full w-5 rounded-full bg-gradient-to-r from-[#ff944d] via-[#ff5722] to-[#dc2626] shadow-[0_0_10px_rgba(255,87,34,0.8)] will-change-transform"
              />
            </div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          MOBILE: Clean Horizontal Swipeable Editorial Gallery
         ===================================================================== */}
      <section className="relative block md:hidden bg-[#1d0b07] px-5 py-14 overflow-hidden">
        <TopographicContours variant="dark" className="absolute inset-0 h-full w-full opacity-70" />
        <div className="relative z-10">
          <div className="mb-6 flex items-center gap-2">
            <span className="inline-block h-2 w-2 rounded-full bg-gradient-to-r from-[#ff8a3d] to-[#dc2626]" />
            <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#ffb38a]">
              E-Summit Story Archive
            </span>
          </div>

          {quotes[0] && (
            <div className="mb-8">
              <blockquote className="font-serif-editorial text-2xl leading-snug text-[#fff2e8]">
                {quotes[0].beforeHighlight}
                <span className="italic font-semibold text-[#ff5722]">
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
                className="w-[74vw] max-w-[290px] shrink-0 snap-center"
              >
                <span className="font-mono-label mb-1.5 block text-[10px] uppercase tracking-[0.16em] text-[#ff9e6d]">
                  {card.label}
                </span>
                <div className="aspect-[4/4.5] overflow-hidden rounded-xl border border-[#ff6b2b]/30 shadow-lg">
                  <img
                    src={card.imageUrl}
                    alt={card.title}
                    className="h-full w-full object-cover"
                    loading="lazy"
                  />
                </div>
              </article>
            ))}
          </div>

          {quotes[1] && (
            <div className="mt-6">
              <blockquote className="font-serif-editorial text-xl leading-snug text-[#fff2e8]">
                {quotes[1].beforeHighlight}
                <span className="italic font-semibold text-[#ff5722]">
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
          TRANSITION REVEAL SECTION ("ON STAGE / OFF STAGE" — matches 00:08–00:11)
         ===================================================================== */}
      <section className="relative overflow-hidden bg-[#fff6f0] py-28 md:py-36 text-[#1d0b07]">
        {/* Top gradient bridge from dark ember to warm ivory-peach */}
        <div
          className="pointer-events-none absolute top-0 left-0 right-0 h-20"
          style={{
            background: 'linear-gradient(to bottom, rgba(29, 11, 7, 0.08), transparent)',
          }}
        />

        <TopographicContours variant="light" className="absolute inset-0 h-full w-full" />

        {/* Left & Right Flanking Editorial Portraits */}
        <div className="pointer-events-none absolute -left-10 bottom-0 hidden lg:block w-60 xl:w-72 opacity-95">
          <div className="relative overflow-hidden rounded-tr-2xl border-t border-r border-[#ff5722]/25 shadow-2xl">
            <img
              src={transition.leftImageUrl}
              alt="Speaker on stage"
              className="h-72 w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-tr from-[#ff5722]/25 via-transparent to-transparent" />
          </div>
        </div>

        <div className="pointer-events-none absolute -right-10 bottom-0 hidden lg:block w-60 xl:w-72 opacity-95">
          <div className="relative overflow-hidden rounded-tl-2xl border-t border-l border-[#dc2626]/25 shadow-2xl">
            <img
              src={transition.rightImageUrl}
              alt="Founder off stage"
              className="h-72 w-full object-cover object-top"
            />
            <div className="absolute inset-0 bg-gradient-to-tl from-[#dc2626]/20 via-transparent to-transparent" />
          </div>
        </div>

        {/* Centered Split Typography + Fiery Orange-Red Brushstroke Overlay */}
        <div className="relative z-10 mx-auto max-w-4xl px-6 text-center">
          <div className="relative inline-flex flex-wrap items-center justify-center gap-6 md:gap-12">
            {/* Left Block */}
            <div className="relative text-center">
              <div className="font-display-track text-5xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.88] tracking-tight text-[#1d0b07]">
                <span className="block">{transition.leftTopWord}</span>
                <span className="block">{transition.leftBottomWord}</span>
              </div>

              {/* Expressive Orange-Red Brushstroke Script Overlay */}
              <svg
                viewBox="0 0 210 95"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="pointer-events-none absolute -left-4 -top-3 h-24 w-44 md:h-28 md:w-52 -rotate-6"
                aria-hidden="true"
              >
                <path
                  d="M28 52 C 12 28, 38 8, 62 18 C 82 26, 74 62, 50 68 C 30 73, 18 52, 34 36 C 52 18, 92 24, 96 48 C 100 66, 82 64, 96 42 C 110 20, 134 26, 136 52 C 138 66, 158 34, 178 44"
                  stroke="url(#brushGrad)"
                  strokeWidth="8.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
                <defs>
                  <linearGradient id="brushGrad" x1="15" y1="20" x2="180" y2="65" gradientUnits="userSpaceOnUse">
                    <stop stopColor="#ff8a00" />
                    <stop offset="0.5" stopColor="#ff4500" />
                    <stop offset="1" stopColor="#e11d48" />
                  </linearGradient>
                </defs>
              </svg>
            </div>

            {/* Center Horizontal Dash */}
            <span className="hidden sm:inline-block h-[3px] w-8 rounded-full bg-gradient-to-r from-[#ff6b2b] to-[#dc2626]" />

            {/* Right Block */}
            <div className="text-center">
              <div className="font-display-track text-5xl sm:text-6xl md:text-7xl font-bold uppercase leading-[0.88] tracking-tight text-[#1d0b07]">
                <span className="block">{transition.rightTopWord}</span>
                <span className="block">{transition.rightBottomWord}</span>
              </div>
            </div>
          </div>

          <p className="mx-auto mt-8 max-w-xl text-sm sm:text-base text-[#5c2b1d]/80 leading-relaxed">
            {transition.subtitle}
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <a
              href="#summit-tracks"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
              }}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-[#ff6b2b] via-[#ff4500] to-[#dc2626] px-6 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-white shadow-[0_12px_30px_-8px_rgba(255,69,0,0.55)] transition-transform duration-200 hover:-translate-y-0.5"
            >
              Replay Story
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* =====================================================================
          LIGHTBOX MODAL FOR CLICKED CARD
         ===================================================================== */}
      {selectedCard && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#120604]/85 p-4 backdrop-blur-md"
          onClick={() => setSelectedCard(null)}
          role="dialog"
          aria-modal="true"
          aria-label={selectedCard.title}
        >
          <div
            className="relative w-full max-w-xl overflow-hidden rounded-2xl border border-[#ff6b2b]/35 bg-[#220d08] shadow-[0_30px_90px_-20px_rgba(255,87,34,0.45)]"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedCard(null)}
              aria-label="Close preview"
              className="absolute top-4 right-4 z-10 rounded-full border border-[#ff6b2b]/30 bg-[#1d0b07]/80 p-2 text-[#ffb38a] transition hover:border-[#ff5722] hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="aspect-[16/10] w-full overflow-hidden bg-[#160704]">
              <img
                src={selectedCard.imageUrl}
                alt={selectedCard.title}
                className="h-full w-full object-cover"
              />
            </div>

            <div className="p-6">
              <span className="font-mono-label text-[11px] uppercase tracking-[0.18em] text-[#ff7a3d]">
                {selectedCard.label}
              </span>
              <h3 className="font-serif-editorial mt-1.5 text-3xl font-semibold text-[#fff2e8]">
                {selectedCard.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#ffd7c2]/80">
                {selectedCard.description}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
