import { useEffect, useRef } from 'react';
import '@fontsource-variable/manrope';
import DataConfluenceHero, { type ConfluenceTag } from '@/components/ui/data-confluence-hero';
import { SampleIntroSection } from './components/SampleIntroSection';
import { SummitStoryGallery } from './components/SummitStoryGallery';

const AMG_BLACK = { r: 35, g: 31, b: 32 }; // #231F20
const AMG_WHITE = { r: 255, g: 255, b: 255 }; // #FFFFFF

const SUMMIT_CONFLUENCE_TAGS: ConfluenceTag[] = [
  { id: 'ES-01', label: 'founder keynotes' },
  { id: 'ES-02', label: 'pitch arena' },
  { id: 'ES-03', label: 'builder labs' },
  { id: 'ES-04', label: 'investor office' },
  { id: 'ES-05', label: 'product showcase' },
  { id: 'ES-06', label: 'zero to one' },
];

export function App() {
  const wrapperRef = useRef<HTMLElement>(null);
  const galleryAnchorRef = useRef<HTMLDivElement>(null);

  // Smooth scroll-driven background transition from AMG Black (#231F20) to AMG White (#FFFFFF)
  useEffect(() => {
    let rafId = 0;

    const updateBackground = () => {
      const wrapper = wrapperRef.current;
      const anchor = galleryAnchorRef.current;
      if (!wrapper || !anchor) return;

      const rect = anchor.getBoundingClientRect();
      const vh = window.innerHeight || 900;
      // Transition starts as gallery enters lower viewport (0.85vh) and finishes by 0.15vh
      const start = vh * 0.85;
      const end = vh * 0.15;
      const raw = (start - rect.top) / Math.max(1, start - end);
      const t = Math.min(1, Math.max(0, raw));

      const r = Math.round(AMG_BLACK.r + (AMG_WHITE.r - AMG_BLACK.r) * t);
      const g = Math.round(AMG_BLACK.g + (AMG_WHITE.g - AMG_BLACK.g) * t);
      const b = Math.round(AMG_BLACK.b + (AMG_WHITE.b - AMG_BLACK.b) * t);

      wrapper.style.backgroundColor = `rgb(${r}, ${g}, ${b})`;
    };

    const onScroll = () => {
      window.cancelAnimationFrame(rafId);
      rafId = window.requestAnimationFrame(updateBackground);
    };

    updateBackground();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      window.cancelAnimationFrame(rafId);
    };
  }, []);

  const handleScrollToGallery = () => {
    galleryAnchorRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <main
      ref={wrapperRef}
      style={{
        backgroundColor: '#231F20',
        fontFamily: '"Manrope Variable", Manrope, system-ui, sans-serif',
      }}
      className="min-h-screen w-full transition-colors duration-150"
    >
      <DataConfluenceHero
        className="dark min-h-svh"
        eyebrow="E-Summit · Founder Confluence"
        titleLines={['Every builder', 'flows into one.']}
        description="Hundreds of bold ideas, late-night prototypes, and founder stories converging on one stage built for zero-to-one momentum."
        primaryAction={{ label: 'Explore the story', href: '#story' }}
        secondaryAction={{ label: 'Read the manifesto', href: '#intro' }}
        tags={SUMMIT_CONFLUENCE_TAGS}
        accentColor="#00D2BE"
      />
      <div id="intro">
        <SampleIntroSection onScrollToGallery={handleScrollToGallery} />
      </div>
      <div id="story" ref={galleryAnchorRef}>
        <SummitStoryGallery transparentBg />
      </div>
    </main>
  );
}

export default App;
