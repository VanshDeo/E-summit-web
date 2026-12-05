export type CardTier = 'hero' | 'medium' | 'ambient';

export interface GalleryCardItem {
  id: string;
  label: string;
  title: string;
  description: string;
  imageUrl: string;
  /** Left offset in px along the 3400px horizontal editorial canvas */
  x: number;
  /** Top offset in % of the 100vh stage */
  yPercent: number;
  /** Width in px on desktop */
  width: number;
  /** Aspect ratio CSS value, e.g. '4 / 5' or '1 / 1' */
  aspectRatio: string;
  tier: CardTier;
  badge?: {
    number: string;
    tag: string;
  };
}

export interface GalleryQuoteItem {
  id: string;
  beforeHighlight: string;
  highlight: string;
  afterHighlight: string;
  /** Left offset in px along the 3400px horizontal editorial canvas */
  x: number;
  /** Top offset in % of the 100vh stage */
  yPercent: number;
  maxWidth: number;
  signatureVariant: 'first' | 'second';
}

export interface SummitTransitionConfig {
  leftTopWord: string;
  leftBottomWord: string;
  rightTopWord: string;
  rightBottomWord: string;
  scriptWord: string;
  leftImageUrl: string;
  rightImageUrl: string;
  subtitle: string;
}

export interface SummitStoryGalleryProps {
  cards?: GalleryCardItem[];
  quotes?: GalleryQuoteItem[];
  transition?: SummitTransitionConfig;
}
