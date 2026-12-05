import { describe, it, expect, vi } from 'vitest';
import { render, screen, fireEvent } from '@testing-library/react';
import { SummitStoryGallery } from './SummitStoryGallery';
import { TopographicContours } from './TopographicContours';
import { EditorialSignature } from './EditorialSignature';
import { DEFAULT_GALLERY_CARDS } from '../data/summitStoryData';

describe('SummitStoryGallery', () => {
  it('renders editorial quotes, archive header, and all default gallery cards', () => {
    render(<SummitStoryGallery />);

    expect(screen.getByText('E-Summit Archive')).toBeInTheDocument();
    expect(screen.getAllByText(/It doesn't matter where you start/i).length).toBeGreaterThan(0);
    expect(screen.getAllByText(/turn bold ideas into reality/i).length).toBeGreaterThan(0);

    // Every default card label is rendered (desktop + mobile views)
    for (const card of DEFAULT_GALLERY_CARDS) {
      expect(screen.getAllByText(card.label).length).toBeGreaterThan(0);
    }

    // Badge widget on E-SUMMIT 2025 card
    expect(screen.getByText('01')).toBeInTheDocument();
    expect(screen.getByText('E-SUMMIT')).toBeInTheDocument();
  });

  it('renders the bottom ON STAGE / OFF STAGE transition section and Replay Story action', () => {
    const scrollToSpy = vi.spyOn(window, 'scrollTo').mockImplementation(() => {});
    render(<SummitStoryGallery />);

    expect(screen.getByText('ON')).toBeInTheDocument();
    expect(screen.getByText('OFF')).toBeInTheDocument();
    expect(screen.getAllByText('STAGE').length).toBe(2);

    const replayBtn = screen.getByRole('link', { name: /Replay Story/i });
    expect(replayBtn).toBeInTheDocument();
    fireEvent.click(replayBtn);
    expect(scrollToSpy).toHaveBeenCalledWith({ top: 0, behavior: 'smooth' });

    scrollToSpy.mockRestore();
  });

  it('opens and closes the lightbox modal when clicking a card and pressing Escape', () => {
    render(<SummitStoryGallery />);

    const mainStageButtons = screen.getAllByRole('button', { name: /MAIN STAGE, 2025/i });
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

    const builderCard = screen.getAllByRole('button', { name: /BUILDER LAB, 2026/i })[0];
    fireEvent.keyDown(builderCard, { key: 'Enter' });

    expect(screen.getByRole('dialog', { name: /Craft Over Noise/i })).toBeInTheDocument();

    const closeButton = screen.getByRole('button', { name: /Close preview/i });
    fireEvent.click(closeButton);
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });

  it('supports custom cards, quotes, and transition props', () => {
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
        transition={{
          leftTopWord: 'IDEATE',
          leftBottomWord: 'FAST',
          rightTopWord: 'SHIP',
          rightBottomWord: 'NOW',
          scriptWord: 'Ignite',
          leftImageUrl: 'https://example.com/left.jpg',
          rightImageUrl: 'https://example.com/right.jpg',
          subtitle: 'Custom transition subtitle.',
        }}
      />
    );

    expect(screen.getAllByText('CUSTOM STAGE, 2026').length).toBeGreaterThan(0);
    expect(screen.getAllByText(/boldly/i).length).toBeGreaterThan(0);
    expect(screen.getByText('IDEATE')).toBeInTheDocument();
    expect(screen.getByText('SHIP')).toBeInTheDocument();
    expect(screen.getByText('Custom transition subtitle.')).toBeInTheDocument();
  });
});

describe('Supporting SVG components', () => {
  it('renders TopographicContours in both dark and light variants', () => {
    const { container, rerender } = render(<TopographicContours variant="dark" />);
    expect(container.querySelector('svg')).toBeInTheDocument();

    rerender(<TopographicContours variant="light" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });

  it('renders EditorialSignature in both variants', () => {
    const { container, rerender } = render(<EditorialSignature variant="first" />);
    expect(container.querySelector('svg')).toBeInTheDocument();

    rerender(<EditorialSignature variant="second" />);
    expect(container.querySelector('svg')).toBeInTheDocument();
  });
});
