import { HERO_CATEGORY_PREVIEWS } from './hero-category-previews';

export type HeroCardAspect = 'portrait' | 'tall' | 'square' | 'landscape';

export interface HeroVerticalCard {
  readonly id: string;
  readonly src: string;
  readonly preview: string;
  readonly alt: string;
  readonly aspect: HeroCardAspect;
  readonly objectPosition?: string;
}

export interface HeroVerticalColumn {
  readonly id: string;
  readonly direction: 'up' | 'down';
  readonly durationClass: 'slow' | 'medium' | 'steady';
  readonly cards: readonly HeroVerticalCard[];
}

// User-selected category photography, arranged in three opposing columns.
const PHOTO_IDS = [
  '36594454',
  '6976782',
  '10486125',
  '5560083',
  '15211742',
  '5319513',
  '17917175',
  '9366552',
  '39171238',
] as const;

const cards: readonly HeroVerticalCard[] = PHOTO_IDS.map((id, index) => ({
  id: `category-${id}`,
  src: `/images/categories/${id}-hero.webp`,
  preview: HERO_CATEGORY_PREVIEWS[id]!,
  alt: `Fashion category inspiration ${index + 1}`,
  aspect: 'portrait',
}));

export const HERO_VERTICAL_COLUMNS: readonly HeroVerticalColumn[] = [
  { id: 'hero-col-1-up', direction: 'up', durationClass: 'medium', cards: cards.slice(0, 3) },
  { id: 'hero-col-2-down', direction: 'down', durationClass: 'slow', cards: cards.slice(3, 6) },
  { id: 'hero-col-3-up', direction: 'up', durationClass: 'steady', cards: cards.slice(6, 9) },
];
