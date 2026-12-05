import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SummitStoryGallery } from './SummitStoryGallery';
import { SampleIntroSection } from './SampleIntroSection';
import { TopographicContours } from './TopographicContours';
import { EditorialSignature } from './EditorialSignature';
import { DEFAULT_GALLERY_CARDS } from '../data/summitStoryData';

describe('SummitStoryGallery', () => {
  it('renders editorial paragraphs and photo cards without photo tags or badges', () => {
    render(<SummitStoryGallery />);

    // Editorial paragraphs above and below the photos remain
    expect(screen.getAllByText(/It doesn't matter where you start/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/turn bold ideas into reality/i).length).toBeGreaterThan(0);

    // Every default card image is rendered
    for (const card of DEFAULT_GALLERY_CARDS) {
      expect(screen.getAllByAltText(card.title).length).toBeGreaterThan(0);
      expect(screen.queryByText(card.label)).not.toBeInTheDocument();
    }

    // Badge widget is removed
    expect(screen.queryByText('01')).not.toBeInTheDocument();
    expect(screen.queryByText('E-SUMMIT')).not.toBeInTheDocument();
  });

  it('opens and closes the lightbox modal when clicking a card and pressing Escape', () => {
    render(<SummitStoryGallery />);

    const mainStageButtons = screen.getAllByRole('button', { name: /Keynote Spotlight/i });
    fireEvent.click(mainStageButtons[0]);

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

    const builderCard = screen.getAllByRole('button', { name: /Craft Over Noise/i })[0];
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

    expect(screen.getAllByAltText('Custom Keynote').length).toBeGreaterThan(0);
    expect(screen.queryByText('CUSTOM STAGE, 2026')).not.toBeInTheDocument();
    expect(screen.getAllByText(/boldly/i).length).toBeGreaterThan(0);
  });
});

describe('Supporting SVG components', () => {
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
