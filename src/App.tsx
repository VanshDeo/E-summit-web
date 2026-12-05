import { useEffect, useRef } from 'react';
import { SampleIntroSection } from './components/SampleIntroSection';
import { SummitStoryGallery } from './components/SummitStoryGallery';

const AMG_BLACK = { r: 35, g: 31, b: 32 }; // #231F20
const AMG_WHITE = { r: 255, g: 255, b: 255 }; // #FFFFFF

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
      style={{ backgroundColor: '#231F20' }}
      className="min-h-screen w-full transition-colors duration-150"
    >
      <SampleIntroSection onScrollToGallery={handleScrollToGallery} />
      <div ref={galleryAnchorRef}>
        <SummitStoryGallery transparentBg />
      </div>
    </main>
  );
}

export default App;
