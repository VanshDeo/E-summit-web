'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Image from 'next/image';
import { ArrowUpRight } from 'lucide-react';
import {
  DEFAULT_BRAND,
  DEFAULT_CREST,
  DEFAULT_CTA,
  DEFAULT_ENQUIRIES,
  DEFAULT_NAV_LINKS,
  DEFAULT_SOCIALS,
  type NavLinkItem,
  type NavbarBrand,
  type NavbarCrest,
  type NavbarCta,
  type NavbarEnquiries,
  type NavbarSocial,
} from './navData';
import './Navbar.css';

const CLOSE_ANIMATION_MS = 620;
const OPEN_SETTLE_MS = 600;

type MenuState = 'closed' | 'opening' | 'open' | 'closing';

export interface NavbarProps {
  /** Controls initial reveal after preloader completes (defaults to true). */
  entered?: boolean;
  /** Currently active section/link id (defaults to 'home'). */
  activeId?: string;
  /** Optional custom navigation handler for multi-route apps. */
  onNavigate?: (href: string, id?: string) => void;
  brand?: NavbarBrand;
  cta?: NavbarCta;
  links?: NavLinkItem[];
  crest?: NavbarCrest;
  enquiries?: NavbarEnquiries;
  socials?: NavbarSocial[];
}

function TopographicBackdrop() {
  return (
    <div
      className="pointer-events-none absolute inset-0 overflow-hidden"
      aria-hidden="true"
    >
      <svg
        className="h-full w-full opacity-[0.09]"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="#00D2BE" strokeWidth="1.1">
          <path d="M-80 120 C 220 40, 410 260, 740 160 C 1020 75, 1210 240, 1520 110" />
          <path d="M-100 210 C 180 120, 440 340, 770 240 C 1060 150, 1260 330, 1540 190" />
          <path d="M-60 320 C 260 220, 470 430, 810 320 C 1100 225, 1240 420, 1520 290" />
          <path d="M-90 440 C 210 340, 520 530, 840 420 C 1140 315, 1290 500, 1550 390" />
          <path d="M-70 560 C 240 470, 500 660, 860 540 C 1180 435, 1300 610, 1540 520" />
          <path d="M-90 690 C 210 610, 480 780, 840 670 C 1160 570, 1310 740, 1530 650" />
          <path d="M-50 810 C 260 730, 520 880, 890 790 C 1190 710, 1330 850, 1520 780" />
        </g>
        <g stroke="#FFFFFF" strokeOpacity="0.45" strokeWidth="0.9">
          <path d="M780 -40 C 710 180, 960 290, 880 510 C 810 700, 1020 820, 960 960" />
          <path d="M980 -60 C 910 150, 1170 280, 1090 490 C 1020 680, 1220 790, 1170 950" />
          <path d="M1180 -40 C 1120 170, 1350 310, 1270 530 C 1210 700, 1390 810, 1340 960" />
        </g>
      </svg>
    </div>
  );
}

function BrandMonogram({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 40 28"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M4 22L10 6H21L19 10.5H13.2L11.8 14H17.5L15.8 18H10.2L8.8 22H4Z"
        fill="currentColor"
      />
      <path
        d="M21.5 22L23.2 17.5H29.4L30.4 15H23.6L26.8 6H36.5L34.8 10.5H29.2L28.2 13H35L31.8 22H21.5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function SummitCrest({ caption }: { caption: string }) {
  return (
    <div className="group flex select-none flex-col items-center gap-2">
      <div className="relative flex items-center justify-center text-white/45 transition-colors duration-200 group-hover:text-[#00D2BE]">
        <svg
          viewBox="0 0 72 44"
          fill="none"
          className="h-9 w-16"
          aria-hidden="true"
        >
          <path
            d="M21 35C12.5 31 9 22 12 13.5C13.5 9.5 16.5 6.5 20.5 5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M12.5 19L16 17.5M12 24.5L16 23.5M14.5 30L18.5 28.5"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M51 35C59.5 31 63 22 60 13.5C58.5 9.5 55.5 6.5 51.5 5"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
          />
          <path
            d="M59.5 19L56 17.5M60 24.5L56 23.5M57.5 30L53.5 28.5"
            stroke="currentColor"
            strokeWidth="1.3"
            strokeLinecap="round"
          />
          <path
            d="M36 9L45 19.5L40.5 32H31.5L27 19.5L36 9Z"
            stroke="currentColor"
            strokeWidth="1.5"
            strokeLinejoin="round"
          />
          <path
            d="M36 14.5L39.5 20L36 27L32.5 20L36 14.5Z"
            fill="currentColor"
            fillOpacity="0.4"
          />
        </svg>
      </div>
      <span className="font-mono-label text-[11px] font-normal tracking-[0.14em] text-white/50 transition-colors duration-200 group-hover:text-white/80">
        {caption}
      </span>
    </div>
  );
}

function KineticReveal({
  children,
  stagger = 0,
  className = '',
}: {
  children: React.ReactNode;
  stagger?: number;
  className?: string;
}) {
  return (
    <span
      className={`es-wipe-wrap ${className}`}
      style={{ '--stagger': stagger } as React.CSSProperties}
    >
      <span className="es-wipe-text">{children}</span>
      <span className="es-wipe-bar" aria-hidden="true" />
      <span className="es-wipe-bar-accent" aria-hidden="true" />
    </span>
  );
}

export function Navbar({
  entered = true,
  activeId: activeIdProp,
  onNavigate,
  brand = DEFAULT_BRAND,
  cta = DEFAULT_CTA,
  links = DEFAULT_NAV_LINKS,
  crest = DEFAULT_CREST,
  enquiries = DEFAULT_ENQUIRIES,
  socials = DEFAULT_SOCIALS,
}: NavbarProps) {
  const [internalActiveId, setInternalActiveId] = useState<string>(
    links[0]?.id ?? 'home'
  );
  const [menuState, setMenuState] = useState<MenuState>('closed');
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const [overLightSurface, setOverLightSurface] = useState(false);
  const [isMorphing, setIsMorphing] = useState(false);
  const timerRef = useRef<number | null>(null);
  const morphTimerRef = useRef<number | null>(null);

  const activeId = activeIdProp ?? internalActiveId;
  const isOpen = menuState === 'open' || menuState === 'opening';

  const clearTimers = useCallback(() => {
    if (timerRef.current !== null) {
      window.clearTimeout(timerRef.current);
      timerRef.current = null;
    }
    if (morphTimerRef.current !== null) {
      window.clearTimeout(morphTimerRef.current);
      morphTimerRef.current = null;
    }
  }, []);

  const triggerMorph = useCallback(() => {
    setIsMorphing(false);
    window.requestAnimationFrame(() => {
      setIsMorphing(true);
      morphTimerRef.current = window.setTimeout(() => {
        setIsMorphing(false);
      }, 480);
    });
  }, []);

  const openMenu = useCallback(() => {
    clearTimers();
    triggerMorph();
    setHoveredIndex(null);
    setMenuState('opening');
    timerRef.current = window.setTimeout(() => {
      setMenuState('open');
    }, OPEN_SETTLE_MS);
  }, [clearTimers, triggerMorph]);

  const closeMenu = useCallback(() => {
    clearTimers();
    triggerMorph();
    setHoveredIndex(null);
    setMenuState('closing');
    timerRef.current = window.setTimeout(() => {
      setMenuState('closed');
    }, CLOSE_ANIMATION_MS);
  }, [clearTimers, triggerMorph]);

  const toggleMenu = useCallback(() => {
    if (isOpen) {
      closeMenu();
    } else {
      openMenu();
    }
  }, [isOpen, openMenu, closeMenu]);

  // Switch closed bar contrast automatically when scrolling into the AMG White #story section
  useEffect(() => {
    const updateSurfaceTone = () => {
      const storyEl = document.getElementById('story');
      if (storyEl) {
        const rect = storyEl.getBoundingClientRect();
        const crossedIntoStory = rect.top <= 120;
        setOverLightSurface(crossedIntoStory);
        if (!activeIdProp) {
          setInternalActiveId(crossedIntoStory ? 'story' : 'home');
        }
      } else {
        setOverLightSurface(window.scrollY > 24);
      }
    };

    updateSurfaceTone();
    window.addEventListener('scroll', updateSurfaceTone, { passive: true });
    window.addEventListener('resize', updateSurfaceTone, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateSurfaceTone);
      window.removeEventListener('resize', updateSurfaceTone);
    };
  }, [activeIdProp]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeMenu();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeMenu]);

  useEffect(() => () => clearTimers(), [clearTimers]);

  const handleLinkClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id?: string
  ) => {
    if (id && !activeIdProp) {
      setInternalActiveId(id);
    }
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href, id);
    }
    closeMenu();
  };

  const activeIndex = links.findIndex((item) => item.id === activeId);
  const highlightedPhotoIndex =
    hoveredIndex !== null ? hoveredIndex : activeIndex >= 0 ? activeIndex : 0;

  const leftColumnCards = links
    .map((item, idx) => ({ ...item, idx }))
    .filter((_, idx) => idx % 2 === 0);
  const rightColumnCards = links
    .map((item, idx) => ({ ...item, idx }))
    .filter((_, idx) => idx % 2 === 1);

  const headerUseWhiteInk = isOpen || !overLightSurface;

  return (
    <>
      <header
        className={`fixed inset-x-0 top-0 z-50 transition-[background-color,border-color,opacity,transform] duration-300 ${
          entered
            ? 'translate-y-0 opacity-100'
            : 'pointer-events-none -translate-y-2 opacity-0'
        } ${
          !isOpen && overLightSurface
            ? 'border-b border-[#231F20]/10 bg-white/95 backdrop-blur-sm'
            : 'border-b border-transparent bg-transparent'
        }`}
      >
        <div className="mx-auto flex w-full max-w-[1440px] items-center justify-between px-6 py-4 sm:px-8 sm:py-5 lg:px-12 lg:py-6">
          {/* Left: Stacked Brand Wordmark */}
          <a
            href={brand.href}
            onClick={(e) => handleLinkClick(e, brand.href, 'home')}
            className={`group relative z-50 flex flex-col uppercase transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2BE] ${
              headerUseWhiteInk
                ? 'text-white hover:text-[#00D2BE]'
                : 'text-[#231F20] hover:text-[#00D2BE]'
            }`}
            aria-label={`${brand.topLine} ${brand.bottomLine} Home`}
          >
            <span className="text-[12px] font-medium tracking-[0.14em] leading-[0.95] sm:text-[14px]">
              {brand.topLine}
            </span>
            <span className="text-[18px] font-semibold tracking-[0.04em] leading-[0.92] sm:text-[20px]">
              {brand.bottomLine}
            </span>
          </a>

          {/* Center: Geometric ES Monogram (tablet/desktop; fades out when menu opens) */}
          <a
            href={brand.href}
            onClick={(e) => handleLinkClick(e, brand.href, 'home')}
            aria-label={`${brand.topLine} ${brand.bottomLine} Home`}
            aria-hidden={isOpen}
            tabIndex={isOpen ? -1 : 0}
            className={`absolute left-1/2 top-1/2 hidden -translate-x-1/2 -translate-y-1/2 transition-[opacity,transform,color] duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2BE] sm:block ${
              isOpen
                ? 'pointer-events-none -translate-y-3/4 scale-90 opacity-0'
                : headerUseWhiteInk
                ? 'text-white opacity-100 hover:text-[#00D2BE]'
                : 'text-[#231F20] opacity-100 hover:text-[#00D2BE]'
            }`}
          >
            <BrandMonogram className="h-6 w-9 sm:h-7 sm:w-10" />
          </a>

          {/* Right: Petronas CTA + Morphing Menu Toggle */}
          <div className="relative z-50 flex items-center gap-3">
            <a
              href={cta.href}
              onClick={(e) => handleLinkClick(e, cta.href, 'story')}
              className="es-cta-btn inline-flex h-11 items-center gap-2 rounded-[8px] px-4 text-[#231F20] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2BE] focus-visible:ring-offset-2 sm:px-5"
            >
              <ArrowUpRight className="h-4 w-4 shrink-0" strokeWidth={1.6} />
              <span className="h-[15px] overflow-hidden text-[12px] font-semibold uppercase tracking-[0.08em] leading-[15px]">
                <span className="es-roll-inner">
                  <span className="block">{cta.label}</span>
                  <span className="block" aria-hidden="true">
                    {cta.label}
                  </span>
                </span>
              </span>
            </a>

            <button
              type="button"
              onClick={toggleMenu}
              data-open={isOpen}
              data-morphing={isMorphing}
              aria-expanded={isOpen}
              aria-controls="es-fullscreen-nav"
              aria-label={
                isOpen ? 'Close navigation menu' : 'Open navigation menu'
              }
              className={`es-toggle-btn relative flex h-11 w-11 cursor-pointer items-center justify-center rounded-[8px] border focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2BE] ${
                isOpen
                  ? 'border-white bg-white text-[#231F20] hover:border-[#00D2BE] hover:bg-[#00D2BE] hover:text-[#231F20]'
                  : !overLightSurface
                  ? 'border-white/20 bg-[#2C2728] text-white hover:border-[#00D2BE] hover:bg-[#00D2BE] hover:text-[#231F20]'
                  : 'border-[#231F20]/15 bg-white text-[#231F20] hover:border-[#00D2BE] hover:bg-[#00D2BE] hover:text-[#231F20]'
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                fill="none"
                className="h-5 w-5"
                aria-hidden="true"
              >
                <circle
                  cx="12"
                  cy="12"
                  r="9"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  className="es-toggle-arc"
                />
                <line
                  x1="5"
                  y1="12"
                  x2="19"
                  y2="12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="es-toggle-line es-line-top"
                />
                <line
                  x1="5"
                  y1="12"
                  x2="19"
                  y2="12"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  className="es-toggle-line es-line-bottom"
                />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {/* ====================================================================
          FULLSCREEN ANIMATED MENU OVERLAY (AMG BLACK + PETRONAS GREEN)
          ==================================================================== */}
      <nav
        id="es-fullscreen-nav"
        aria-label="Primary navigation"
        aria-hidden={!isOpen}
        data-state={menuState}
        className="es-nav-overlay fixed inset-0 z-40 overflow-y-auto bg-[#231F20] text-white lg:overflow-hidden"
      >
        <TopographicBackdrop />

        <div className="relative z-10 mx-auto grid min-h-screen w-full max-w-[1440px] grid-cols-1 lg:h-screen lg:grid-cols-12">
          {/* LEFT PANE: Staggered 2x2 Editorial Photo Grid */}
          <div className="hidden lg:col-span-6 lg:grid lg:h-screen lg:grid-cols-2 lg:gap-4 lg:overflow-hidden lg:pb-6 lg:pl-12 lg:pr-6 lg:pt-24">
            <div className="flex flex-col gap-4 pt-3">
              {leftColumnCards.map((card) => (
                <a
                  key={card.id}
                  href={card.href}
                  onClick={(e) => handleLinkClick(e, card.href, card.id)}
                  onMouseEnter={() => setHoveredIndex(card.idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{ '--card-index': card.idx } as React.CSSProperties}
                  data-highlighted={highlightedPhotoIndex === card.idx}
                  className="es-photo-card group relative block h-[40vh] w-full overflow-hidden rounded-[12px] border border-white/10 bg-[#2C2728]"
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="25vw"
                    className="es-photo-img object-cover"
                  />
                </a>
              ))}
            </div>

            <div className="-mt-24 flex flex-col gap-4">
              {rightColumnCards.map((card) => (
                <a
                  key={card.id}
                  href={card.href}
                  onClick={(e) => handleLinkClick(e, card.href, card.id)}
                  onMouseEnter={() => setHoveredIndex(card.idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  style={{ '--card-index': card.idx } as React.CSSProperties}
                  data-highlighted={highlightedPhotoIndex === card.idx}
                  className="es-photo-card group relative block h-[43vh] w-full overflow-hidden rounded-[12px] border border-white/10 bg-[#2C2728]"
                >
                  <Image
                    src={card.image}
                    alt={card.imageAlt}
                    fill
                    sizes="25vw"
                    className="es-photo-img object-cover"
                  />
                </a>
              ))}
            </div>
          </div>

          {/* RIGHT PANE: Stacked Links + Crest + Enquiries & Socials */}
          <div className="col-span-1 flex min-h-screen flex-col items-center justify-center px-6 pb-10 pt-24 lg:col-span-6 lg:min-h-0 lg:px-10 lg:pt-20">
            <div className="flex w-full max-w-xl flex-col items-center text-center">
              <ul className="flex flex-col items-center gap-1 sm:gap-2">
                {links.map((item, idx) => {
                  const isActive = item.id === activeId;
                  const isDimmed = hoveredIndex !== null && hoveredIndex !== idx;

                  return (
                    <li key={item.id}>
                      <a
                        href={item.href}
                        onClick={(e) => handleLinkClick(e, item.href, item.id)}
                        onMouseEnter={() => setHoveredIndex(idx)}
                        onMouseLeave={() => setHoveredIndex(null)}
                        aria-current={isActive ? 'page' : undefined}
                        className={`es-nav-link relative inline-block px-3 py-0.5 text-[2.6rem] font-semibold uppercase tracking-[-0.02em] leading-[0.98] transition-opacity duration-200 sm:text-[3.75rem] md:text-[4.25rem] ${
                          isActive ? 'es-nav-link-active' : 'text-white'
                        } ${isDimmed ? 'opacity-35' : 'opacity-100'}`}
                      >
                        <KineticReveal stagger={idx}>
                          <span className="es-nav-link-label relative">
                            {item.label}
                            {isActive && (
                              <span
                                className="es-active-strike"
                                aria-hidden="true"
                              />
                            )}
                          </span>
                        </KineticReveal>
                      </a>
                    </li>
                  );
                })}
              </ul>

              <div className="mt-8 sm:mt-10">
                <KineticReveal stagger={4}>
                  <SummitCrest caption={crest.caption} />
                </KineticReveal>
              </div>

              <div className="mt-8 flex flex-col items-center gap-4 sm:mt-10">
                <KineticReveal stagger={5}>
                  <a
                    href={enquiries.href}
                    className="group relative inline-flex flex-col items-center gap-1 text-[13px] font-medium text-white/60 transition-colors duration-200 hover:text-[#00D2BE]"
                  >
                    <span>{enquiries.label}</span>
                    <span className="h-[1.5px] w-0 bg-[#00D2BE] transition-[width] duration-200 group-hover:w-full" />
                  </a>
                </KineticReveal>

                <KineticReveal stagger={6}>
                  <ul className="flex flex-wrap items-center justify-center gap-6">
                    {socials.map((social) => (
                      <li key={social.label}>
                        <a
                          href={social.href}
                          target="_blank"
                          rel="noreferrer"
                          className="es-social-link inline-block h-[18px] overflow-hidden text-[13px] font-medium leading-[18px] text-white transition-colors duration-200 hover:text-[#00D2BE]"
                        >
                          <span className="es-roll-inner">
                            <span className="block">{social.label}</span>
                            <span
                              className="block text-[#00D2BE]"
                              aria-hidden="true"
                            >
                              {social.label}
                            </span>
                          </span>
                        </a>
                      </li>
                    ))}
                  </ul>
                </KineticReveal>
              </div>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
}

export default Navbar;
