import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, screen, act } from '@testing-library/react';
import DataConfluenceHero from './data-confluence-hero';
import DataConfluenceHeroDemo from '../data-confluence-hero-demo';

function createMockCanvasContext() {
  const gradient = { addColorStop: vi.fn() };
  return {
    canvas: { width: 1280, height: 720 },
    clearRect: vi.fn(),
    fillRect: vi.fn(),
    fillText: vi.fn(),
    measureText: vi.fn(() => ({ width: 48 })),
    getImageData: vi.fn(() => ({ data: new Uint8ClampedArray([35, 31, 32, 255]) })),
    createLinearGradient: vi.fn(() => gradient),
    createRadialGradient: vi.fn(() => gradient),
    setTransform: vi.fn(),
    setLineDash: vi.fn(),
    beginPath: vi.fn(),
    moveTo: vi.fn(),
    lineTo: vi.fn(),
    closePath: vi.fn(),
    arc: vi.fn(),
    roundRect: vi.fn(),
    fill: vi.fn(),
    stroke: vi.fn(),
    save: vi.fn(),
    restore: vi.fn(),
    translate: vi.fn(),
    scale: vi.fn(),
    fillStyle: '#000',
    strokeStyle: '#000',
    font: '16px sans-serif',
    globalAlpha: 1,
    lineWidth: 1,
    lineCap: 'butt',
    globalCompositeOperation: 'source-over',
    textBaseline: 'alphabetic',
  } as unknown as CanvasRenderingContext2D;
}

describe('DataConfluenceHero', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.spyOn(HTMLCanvasElement.prototype, 'getContext').mockImplementation(() =>
      createMockCanvasContext()
    );
    Object.defineProperty(window, 'matchMedia', {
      writable: true,
      value: vi.fn().mockImplementation((query: string) => ({
        matches: query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addListener: vi.fn(),
        removeListener: vi.fn(),
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        dispatchEvent: vi.fn(),
      })),
    });
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
      }
    );
    vi.stubGlobal(
      'IntersectionObserver',
      class {
        observe = vi.fn();
        unobserve = vi.fn();
        disconnect = vi.fn();
      }
    );
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.restoreAllMocks();
    vi.unstubAllGlobals();
  });

  it('renders default eyebrow, title lines, description, and action links', () => {
    render(<DataConfluenceHero />);

    act(() => {
      vi.runAllTimers();
    });

    expect(screen.getByText(/AutomateFlows · workflow engine/i)).toBeInTheDocument();
    expect(screen.getByText('Every')).toBeInTheDocument();
    expect(screen.getByText('workflow')).toBeInTheDocument();
    expect(screen.getByText('flows')).toBeInTheDocument();
    expect(screen.getByText('into')).toBeInTheDocument();
    expect(screen.getByText('one.')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /Start building/i })).toHaveAttribute('href', '#start');
    expect(screen.getByRole('link', { name: /See how it works/i })).toHaveAttribute('href', '#how');
  });

  it('renders three stacked depth canvas layers and custom props', () => {
    const { container } = render(
      <DataConfluenceHero
        eyebrow="E-Summit · Live"
        titleLines={['Build fast', 'ship together.']}
        primaryAction={{ label: 'Join now', href: '#join' }}
        secondaryAction={{ label: 'Learn more', href: '#learn' }}
        accentColor="#00D2BE"
      />
    );

    act(() => {
      vi.runAllTimers();
    });

    expect(container.querySelectorAll('canvas')).toHaveLength(3);
    expect(screen.getByText('E-Summit · Live')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: 'Join now' })).toHaveAttribute('href', '#join');
    expect(screen.getByRole('link', { name: 'Learn more' })).toHaveAttribute('href', '#learn');
  });

  it('renders DataConfluenceHeroDemo cleanly', () => {
    render(<DataConfluenceHeroDemo accentColor="#00D2BE" />);

    act(() => {
      vi.runAllTimers();
    });

    expect(screen.getByText(/AutomateFlows · workflow engine/i)).toBeInTheDocument();
  });
});
