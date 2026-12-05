import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SummitStoryGallery, getResponsiveScale } from './SummitStoryGallery';
import { SampleIntroSection } from './SampleIntroSection';
import { TopographicContours } from './TopographicContours';
import { EditorialSignature } from './EditorialSignature';
import { DEFAULT_GALLERY_CARDS } from '../data/summitStoryData';

describe('SummitStoryGallery', () => {
  it('renders editorial paragraphs and photo cards without photo tags or badges', () => {
    render(<SummitStoryGallery />);

    expect(screen.getByText(/It doesn't matter where you start/i)).toBeInTheDocument();
    expect(screen.getByText(/turn bold ideas into reality/i)).toBeInTheDocument();

    for (const card of DEFAULT_GALLERY_CARDS) {
      expect(screen.getByAltText(card.title)).toBeInTheDocument();
      expect(screen.queryByText(card.label)).not.toBeInTheDocument();
    }

    expect(screen.queryByText('01')).not.toBeInTheDocument();
    expect(screen.queryByText('E-SUMMIT')).not.toBeInTheDocument();
  });

  it('starts the horizontal track at the middle of the viewport when entering from below and drifts left on scroll', () => {
    const rafCallbacks: FrameRequestCallback[] = [];
    const rafSpy = vi
      .spyOn(window, 'requestAnimationFrame')
      .mockImplementation((cb) => {
        rafCallbacks.push(cb);
        return rafCallbacks.length;
      });

    // Simulate a 1200x800 viewport where the gallery starts below the fold (rect.top = 800)
    Object.defineProperty(window, 'innerWidth', { value: 1200, configurable: true });
    Object.defineProperty(window, 'innerHeight', { value: 800, configurable: true });

    const { container } = render(<SummitStoryGallery />);
    const section = container.querySelector('section')!;
    Object.defineProperty(section, 'offsetHeight', { value: 2880, configurable: true });

    vi.spyOn(section, 'getBoundingClientRect').mockReturnValue({
      top: 800,
      bottom: 3680,
      left: 0,
      right: 1200,
      width: 1200,
      height: 2880,
      x: 0,
      y: 800,
      toJSON: () => ({}),
    });

    fireEvent.scroll(window);
    // Flush several rAF frames for lerp convergence
    for (let i = 0; i < 100; i++) {
      const cb = rafCallbacks[rafCallbacks.length - 1];
      cb?.(performance.now());
    }

    const track = screen.getByTestId('gallery-track');
    const parseX = (transform: string) => {
      const match = transform.match(/translate3d\((-?\d+(?:\.\d+)?)px/);
      return match ? parseFloat(match[1]) : NaN;
    };

    // At rect.top === vh (800), gallery starts near +600px (middle of 1200px viewport)
    expect(parseX(track.style.transform)).toBeGreaterThan(595);
    expect(parseX(track.style.transform)).toBeLessThanOrEqual(600);

    // Now simulate scrolling down so gallery is pinned and halfway through drift
    vi.spyOn(section, 'getBoundingClientRect').mockReturnValue({
      top: -1040,
      bottom: 1840,
      left: 0,
      right: 1200,
      width: 1200,
      height: 2880,
      x: 0,
      y: -1040,
      toJSON: () => ({}),
    });

    fireEvent.scroll(window);
    for (let i = 0; i < 120; i++) {
      const cb = rafCallbacks[rafCallbacks.length - 1];
      cb?.(performance.now());
    }

    // Track has drifted leftward past 0 into negative X (~ -940px)
    expect(parseX(track.style.transform)).toBeLessThan(-900);

    rafSpy.mockRestore();
  });

  it('computes responsive scale across mobile, tablet, and desktop viewports', () => {
    expect(getResponsiveScale(1440)).toBe(1);
    expect(getResponsiveScale(820)).toBe(0.82);
    expect(getResponsiveScale(375)).toBeCloseTo(375 / 640, 3);
    expect(getResponsiveScale(320)).toBe(0.54);
  });

  it('opens and closes the lightbox modal when clicking a card and pressing Escape', () => {
    render(<SummitStoryGallery />);

    const mainStageButton = screen.getByRole('button', { name: /Keynote Spotlight/i });
    fireEvent.click(mainStageButton);

    const dialog = screen.getByRole('dialog', { name: /Keynote Spotlight/i });
    expect(dialog).toBeInTheDocument();
    expect(
      screen.getByText(/unfiltered lessons from zero-to-one product launches/i)
    ).toBeInTheDocument();

    fireEvent.keyDown(window, { key: 'Escape' });
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('opens the lightbox modal via keyboard Enter and closes via close button', () => {
    render(<SummitStoryGallery />);

    const builderCard = screen.getByRole('button', { name: /Craft Over Noise/i });
    fireEvent.keyDown(builderCard, { key: 'Enter' });

    expect(screen.getByRole('dialog', { name: /Craft Over Noise/i })).toBeInTheDocument();

    const closeButton = screen.getByRole('button', { name: /Close preview/i });
    fireEvent.click(closeButton);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('supports custom cards and quotes props', () => {
    render(
      <SummitStoryGallery
        cards={[
          {
            id: 'custom-1',
            label: 'CUSTOM STAGE, 2026',
            title: 'Custom Keynote',
            description: 'Custom description text.',
            imageUrl: 'https://example.com/photo.jpg',
            x: 100,
            yPercent: 20,
            width: 300,
            aspectRatio: '1 / 1',
            tier: 'hero',
          },
        ]}
        quotes={[
          {
            id: 'custom-q',
            beforeHighlight: 'Build ',
            highlight: 'boldly',
            afterHighlight: ' together.',
            x: 100,
            yPercent: 5,
            maxWidth: 320,
            signatureVariant: 'first',
          },
        ]}
      />
    );

    expect(screen.getByAltText('Custom Keynote')).toBeInTheDocument();
    expect(screen.queryByText('CUSTOM STAGE, 2026')).not.toBeInTheDocument();
    expect(screen.getByText(/boldly/i)).toBeInTheDocument();
  });
});

describe('Supporting SVG and Intro components', () => {
  it('renders TopographicContours SVG', () => {
    const { container } = render(<TopographicContours />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders EditorialSignature in both variants', () => {
    const { container, rerender } = render(<EditorialSignature variant="first" />);
    expect(container.querySelector('svg')).toBeInTheDocument();

    rerender(<EditorialSignature variant="second" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders SampleIntroSection and triggers scroll callback', () => {
    const onScrollToGallery = vi.fn();
    render(<SampleIntroSection onScrollToGallery={onScrollToGallery} />);

    expect(screen.getByText(/Built by founders who/i)).toBeInTheDocument();
    const scrollBtn = screen.getByRole('button', { name: /Scroll to Story/i });
    fireEvent.click(scrollBtn);
    expect(onScrollToGallery).toHaveBeenCalledTimes(1);
  });
});
