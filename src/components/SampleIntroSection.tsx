import React from 'react';
import { ArrowDown } from 'lucide-react';

interface SampleIntroSectionProps {
  onScrollToGallery?: () => void;
}

/**
 * Sample intro section placed above SummitStoryGallery.
 * Uses AMG Black (#231F20) surface, AMG White (#FFFFFF) typography,
 * and Petronas Green (#00D2BE) accents before transitioning into the main gallery.
 */
export const SampleIntroSection: React.FC<SampleIntroSectionProps> = ({
  onScrollToGallery,
}) => {
  return (
    <section
      aria-label="E-Summit Intro"
      className="relative flex min-h-[100dvh] w-full flex-col justify-between px-5 py-8 sm:px-10 sm:py-12 md:px-16 md:py-16 text-[#FFFFFF]"
    >
      {/* Minimal editorial header */}
      <header className="flex items-center justify-between">
        <span className="font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#FFFFFF]/70">
          E-Summit
        </span>
        <span className="h-2 w-2 rounded-full bg-[#00D2BE]" aria-hidden="true" />
      </header>

      {/* Centered editorial headline */}
      <div className="mx-auto w-full max-w-4xl py-10 sm:py-16">
        <p className="font-mono-label mb-4 sm:mb-5 text-[10px] sm:text-[11px] uppercase tracking-[0.22em] text-[#00D2BE]">
          Sample Section — Scroll Transition
        </p>
        <h1 className="font-serif-editorial text-4xl sm:text-6xl md:text-7xl font-normal leading-[1.06] tracking-[-0.02em] text-[#FFFFFF]">
          Built by founders who{' '}
          <span className="italic font-semibold text-[#00D2BE]">refuse</span> to
          stand still.
        </h1>
        <p className="mt-5 sm:mt-6 max-w-xl text-sm sm:text-base leading-relaxed text-[#FFFFFF]/65">
          Scroll down to transition from this AMG Black intro into the horizontal
          story gallery on AMG White.
        </p>
      </div>

      {/* Minimal scroll cue */}
      <div className="flex items-center justify-between">
        <button
          type="button"
          onClick={onScrollToGallery}
          className="group inline-flex items-center gap-3 font-mono-label text-[10px] sm:text-[11px] uppercase tracking-[0.2em] text-[#FFFFFF]/75 transition-colors duration-300 hover:text-[#00D2BE] focus:outline-none"
        >
          <span>Scroll to Story</span>
          <ArrowDown className="h-3.5 w-3.5 text-[#00D2BE] transition-transform duration-300 group-hover:translate-y-1" />
        </button>
        <span className="font-mono-label text-[10px] uppercase tracking-[0.2em] text-[#FFFFFF]/40">
          01 / 02
        </span>
      </div>
    </section>
  );
};
