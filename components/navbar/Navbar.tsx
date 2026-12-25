'use client';

import React, { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight } from 'lucide-react';
import {
  DEFAULT_BRAND,
  DEFAULT_ENQUIRIES,
  DEFAULT_NAV_LINKS,
  DEFAULT_PRIMARY_CTA,
  DEFAULT_SECONDARY_CTA,
  DEFAULT_SOCIALS,
  DEFAULT_SUB_NAV_LINKS,
  type NavLinkItem,
  type NavbarBrand,
  type NavbarCta,
  type NavbarEnquiries,
  type NavbarSocial,
  type SubNavItem,
} from './navData';
import './Navbar.css';

export interface NavbarProps {
  /** Reveals navbar smoothly after preloader handoff (defaults to true). */
  entered?: boolean;
  /** Optional controlled active section/route id. */
  activeId?: string;
  /** Optional custom navigation callback. */
  onNavigate?: (href: string, id?: string) => void;
  brand?: NavbarBrand;
  primaryCta?: NavbarCta;
  secondaryCta?: NavbarCta;
  subLinks?: SubNavItem[];
  links?: NavLinkItem[];
  enquiries?: NavbarEnquiries;
  socials?: NavbarSocial[];
}

/**
 * Geometric motorsport wing emblem rendered in the centered brand lockup.
 */
function WingCrest({ className = '' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 68 24"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <path
        d="M2 5H26L34 12L42 5H66L54 19H14L2 5Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
      <path
        d="M11 9.5H27.5L34 15.5L40.5 9.5H57"
        stroke="#00D2BE"
        strokeWidth="1.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path
        d="M21 14H47"
        stroke="currentColor"
        strokeOpacity="0.55"
        strokeWidth="1.3"
        strokeLinecap="round"
      />
    </svg>
  );
}

export function Navbar({
  entered = true,
  activeId: activeIdProp,
  onNavigate,
  brand = DEFAULT_BRAND,
  primaryCta = DEFAULT_PRIMARY_CTA,
  secondaryCta = DEFAULT_SECONDARY_CTA,
  subLinks = DEFAULT_SUB_NAV_LINKS,
  links = DEFAULT_NAV_LINKS,
  enquiries = DEFAULT_ENQUIRIES,
  socials = DEFAULT_SOCIALS,
}: NavbarProps) {
  const pathname = usePathname();
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [surface, setSurface] = useState<'dark' | 'light'>('dark');
  const [activeSection, setActiveSection] = useState<string>(
    pathname === '/about' ? 'about' : pathname === '/events' ? 'events' : 'home'
  );
  const [scrollProgress, setScrollProgress] = useState(0);
  const shellRef = useRef<HTMLDivElement>(null);

  const currentActiveId =
    activeIdProp ??
    (pathname === '/about'
      ? 'about'
      : pathname === '/events'
      ? 'events'
      : activeSection);

  // Ensure Navbar becomes interactive as soon as Preloader hands off (`entered = true`)
  useEffect(() => {
    if (entered && shellRef.current) {
      shellRef.current.inert = false;
    }
  }, [entered]);

  const closeDrawer = useCallback(() => {
    setDrawerOpen(false);
  }, []);

  const toggleDrawer = useCallback(() => {
    setDrawerOpen((prev) => !prev);
  }, []);

  // Scroll-spy for section highlights, scroll progress hairline, and dark/light glass flip
  useEffect(() => {
    let rafId = 0;

    const updateOnScroll = () => {
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress =
        docHeight > 0 ? Math.min(1, Math.max(0, window.scrollY / docHeight)) : 0;
      setScrollProgress(progress);

      // Generic surface detection via `data-nav-surface` sections (used by /about)
      const surfaceBands = Array.from(
        document.querySelectorAll<HTMLElement>('[data-nav-surface]')
      );
      if (surfaceBands.length > 0) {
        let matchedSurface: 'dark' | 'light' = 'dark';
        for (const band of surfaceBands) {
          const rect = band.getBoundingClientRect();
          if (rect.top <= 96 && rect.bottom > 96) {
            const val = band.dataset.navSurface;
            if (val === 'light' || val === 'dark') {
              matchedSurface = val;
            }
            break;
          }
        }
        setSurface(matchedSurface);
      } else {
        // Home page surface detection (#story -> #sponsors)
        const storyEl = document.getElementById('story');
        const sponsorsEl = document.getElementById('sponsors');

        if (storyEl) {
          const storyTop = storyEl.getBoundingClientRect().top;
          const sponsorsTop = sponsorsEl
            ? sponsorsEl.getBoundingClientRect().top
            : Number.POSITIVE_INFINITY;
          const isLightZone = storyTop <= 110 && sponsorsTop > 110;
          setSurface(isLightZone ? 'light' : 'dark');
        } else {
          setSurface(window.scrollY > window.innerHeight * 0.85 ? 'light' : 'dark');
        }
      }

      if (!activeIdProp && pathname !== '/about' && pathname !== '/events') {
        const triggerY = window.innerHeight * 0.35;
        let matched = links[0]?.id ?? 'home';
        for (const item of links) {
          const el = document.getElementById(item.id);
          if (el && el.getBoundingClientRect().top <= triggerY) {
            matched = item.id;
          }
        }
        setActiveSection(matched);
      }
    };

    const handleScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateOnScroll);
    };

    updateOnScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('resize', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, [activeIdProp, links, pathname]);

  useEffect(() => {
    if (!drawerOpen) return undefined;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeDrawer();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [drawerOpen, closeDrawer]);

  const handleNavClick = (
    event: React.MouseEvent<HTMLAnchorElement>,
    href: string,
    id?: string
  ) => {
    if (id && !activeIdProp) {
      setActiveSection(id);
    }
    if (onNavigate) {
      event.preventDefault();
      onNavigate(href, id);
    }
    closeDrawer();
  };

  const renderPillButton = (cta: NavbarCta) => {
    const isAccent = cta.variant === 'accent';
    return (
      <Link
        key={cta.label}
        href={cta.href}
        onClick={(e) => handleNavClick(e, cta.href)}
        className={`am-pill-btn inline-flex h-9 shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-4 text-[11px] font-medium uppercase tracking-[0.14em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2BE] ${
          isAccent
            ? surface === 'dark'
              ? 'border-[#00D2BE]/80 text-white'
              : 'border-[#007A6E] text-[#231F20]'
            : surface === 'dark'
            ? 'border-white/25 text-white/90'
            : 'border-[#231F20]/25 text-[#231F20]'
        }`}
      >
        <span className="relative z-10 flex items-center gap-2">
          <span>{cta.label}</span>
          <ArrowRight
            className={`am-pill-arrow h-3.5 w-3.5 shrink-0 ${
              surface === 'dark' ? 'text-[#00D2BE]' : 'text-[#007A6E]'
            }`}
            strokeWidth={1.6}
          />
        </span>
      </Link>
    );
  };

  const isDarkText = !drawerOpen && surface === 'light';

  return (
    <div
      ref={shellRef}
      data-surface={drawerOpen ? 'dark' : surface}
      className={`am-navbar-shell fixed inset-x-0 top-0 z-50 ${
        entered
          ? 'translate-y-0 opacity-100'
          : 'pointer-events-none -translate-y-3 opacity-0'
      }`}
    >
      {/* ==================================================================
          ROW 1: PRIMARY FROSTED HEADER (Left = | Center Crest | Right Pills)
          ================================================================== */}
      <header className="am-row-primary relative z-50">
        <div className="mx-auto flex h-16 w-full max-w-[1600px] items-center justify-between px-4 sm:px-8 lg:px-10">
          {/* Left: Minimal 2-Line Toggle */}
          <button
            type="button"
            onClick={toggleDrawer}
            data-open={drawerOpen}
            aria-expanded={drawerOpen}
            aria-controls="am-nav-drawer"
            aria-label={
              drawerOpen ? 'Close navigation menu' : 'Open navigation menu'
            }
            className="am-hamburger-btn relative flex h-10 w-10 cursor-pointer items-center justify-center rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2BE]"
          >
            <span className="relative flex h-4 w-6 items-center justify-center">
              <span
                className={`am-hamburger-line am-line-top absolute h-[1.5px] w-6 rounded-full ${
                  isDarkText ? 'bg-[#231F20]' : 'bg-white'
                }`}
              />
              <span
                className={`am-hamburger-line am-line-bottom absolute h-[1.5px] w-6 rounded-full ${
                  isDarkText ? 'bg-[#231F20]' : 'bg-white'
                }`}
              />
            </span>
          </button>

          {/* Center: Wing Crest + Brand Lockup */}
          <Link
            href={brand.href}
            onClick={(e) => handleNavClick(e, brand.href, 'home')}
            className="group absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-0.5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2BE]"
            aria-label={`${brand.topLine} ${brand.bottomLine}`}
          >
            <div className="flex items-center gap-1.5 sm:gap-2.5">
              <WingCrest className="hidden h-4 w-11 transition-transform duration-300 group-hover:scale-105 sm:block" />
              <span
                className={`hidden h-3.5 w-px sm:block ${
                  isDarkText ? 'bg-[#231F20]/20' : 'bg-white/25'
                }`}
                aria-hidden="true"
              />
              <span className="whitespace-nowrap text-[12px] font-semibold uppercase tracking-[0.12em] sm:text-[14px] sm:tracking-[0.14em]">
                <span className={isDarkText ? 'text-[#007A6E]' : 'text-[#00D2BE]'}>
                  {brand.topLine}
                </span>{' '}
                <span>{brand.bottomLine}</span>
              </span>
            </div>
            <span
              className={`hidden text-[8px] font-medium uppercase tracking-[0.26em] sm:block ${
                isDarkText ? 'text-[#231F20]/60' : 'text-white/55'
              }`}
            >
              {brand.subLine}
            </span>
          </Link>

          {/* Right: Two Outlined Pill Buttons (desktop >= 1024px) */}
          <div className="hidden items-center gap-2.5 lg:flex">
            {renderPillButton(primaryCta)}
            {renderPillButton(secondaryCta)}
          </div>

          {/* Mobile / Tablet Compact Pill CTA (< 1024px) */}
          <div className="flex items-center lg:hidden">
            <Link
              href={primaryCta.href}
              onClick={(e) => handleNavClick(e, primaryCta.href, 'about')}
              className={`am-pill-btn inline-flex h-8 items-center gap-1.5 rounded-full border px-3 text-[10px] font-medium uppercase tracking-[0.12em] ${
                isDarkText
                  ? 'border-[#007A6E] text-[#231F20]'
                  : 'border-[#00D2BE]/80 text-white'
              }`}
            >
              <span className="relative z-10 flex items-center gap-1.5">
                <span>ABOUT</span>
                <ArrowRight
                  className={`am-pill-arrow h-3 w-3 ${
                    isDarkText ? 'text-[#007A6E]' : 'text-[#00D2BE]'
                  }`}
                  strokeWidth={1.6}
                />
              </span>
            </Link>
          </div>
        </div>

        {/* Bottom Scroll Telemetry Progress Hairline */}
        <div
          className="am-scroll-bar pointer-events-none absolute inset-x-0 bottom-0 h-[2px]"
          style={{ transform: `scaleX(${scrollProgress})` }}
          aria-hidden="true"
        />
      </header>

      {/* ==================================================================
          ROW 2: SLIM SLASH SUB-NAVIGATION BAR
          ================================================================== */}
      <div className="am-row-sub relative z-40">
        <div className="mx-auto flex h-9 w-full max-w-[1600px] items-center justify-center px-3 sm:justify-end sm:px-8 lg:px-10">
          <nav aria-label="Section quick links" className="overflow-hidden">
            <ul className="flex items-center gap-2 sm:gap-8">
              {subLinks.map((item) => {
                const isActive = currentActiveId === item.id;
                return (
                  <li key={item.id} className="shrink-0">
                    <Link
                      href={item.href}
                      data-active={isActive}
                      onClick={(e) => handleNavClick(e, item.href, item.id)}
                      className="am-sublink inline-flex items-center gap-1 whitespace-nowrap py-1.5 text-[9.5px] font-medium uppercase tracking-[0.03em] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#00D2BE] sm:gap-1.5 sm:py-2 sm:text-[11px] sm:tracking-[0.16em]"
                    >
                      <span
                        className={`font-semibold ${
                          isDarkText ? 'text-[#007A6E]' : 'text-[#00D2BE]'
                        }`}
                      >
                        /
                      </span>
                      <span>{item.label}</span>
                      <span className="am-sublink-underline" aria-hidden="true" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
        </div>
      </div>

      {/* ==================================================================
          SLIDE-DOWN NAVIGATION DRAWER (AMG Black + Petronas Green)
          ================================================================== */}
      <nav
        id="am-nav-drawer"
        data-open={drawerOpen}
        aria-label="Primary navigation drawer"
        aria-hidden={!drawerOpen}
        className="am-drawer fixed inset-x-0 top-16 z-40 border-b border-[#00D2BE]/25 text-white shadow-2xl"
      >
        <div className="mx-auto max-w-[1600px] px-4 py-8 sm:px-8 lg:px-10 lg:py-10">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
            {links.map((item, idx) => {
              const isActive = currentActiveId === item.id;
              return (
                <li key={item.id}>
                  <Link
                    href={item.href}
                    data-active={isActive}
                    onClick={(e) => handleNavClick(e, item.href, item.id)}
                    style={{ '--stagger': idx } as React.CSSProperties}
                    className={`am-drawer-item group relative flex h-full flex-col justify-between overflow-hidden rounded-lg border p-4 sm:p-5 ${
                      isActive
                        ? 'border-[#00D2BE]/70 bg-[#00D2BE]/10'
                        : 'border-white/10 bg-white/[0.03] hover:border-[#00D2BE]/55 hover:bg-white/[0.06]'
                    }`}
                  >
                    <div>
                      <span className="font-mono text-[11px] font-medium tracking-[0.16em] text-[#00D2BE]">
                        {item.index} /
                      </span>
                      <h2 className="mt-2 text-[20px] font-semibold uppercase tracking-[0.06em] text-white transition-colors duration-200 group-hover:text-[#00D2BE]">
                        {item.label}
                      </h2>
                      <p className="mt-2 text-[12px] leading-[1.5] text-white/65">
                        {item.description}
                      </p>
                    </div>

                    <div className="mt-5 flex items-center justify-between text-[11px] font-medium uppercase tracking-[0.14em] text-white/55 group-hover:text-white">
                      <span>Open</span>
                      <ArrowRight
                        className="h-3.5 w-3.5 text-[#00D2BE] transition-transform duration-200 group-hover:translate-x-1"
                        strokeWidth={1.6}
                      />
                    </div>

                    <span
                      className="am-drawer-accent-bar absolute inset-x-0 bottom-0 h-[2px]"
                      aria-hidden="true"
                    />
                  </Link>
                </li>
              );
            })}
          </ul>

          {/* Mobile Action Pills + Footer Row */}
          <div className="mt-6 flex flex-col justify-between gap-4 border-t border-white/10 pt-5 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-2.5 lg:hidden">
              {renderPillButton(primaryCta)}
              {renderPillButton(secondaryCta)}
            </div>

            <a
              href={enquiries.href}
              className="text-[12px] font-medium uppercase tracking-[0.12em] text-white/65 transition-colors duration-200 hover:text-[#00D2BE]"
            >
              {enquiries.label} — {enquiries.email}
            </a>

            <ul className="flex flex-wrap items-center gap-5">
              {socials.map((social) => (
                <li key={social.label}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] font-semibold uppercase tracking-[0.14em] text-white/75 transition-colors duration-200 hover:text-[#00D2BE]"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </nav>
    </div>
  );
}

export default Navbar;
