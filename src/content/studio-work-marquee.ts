/**
 * Section 06 — Studio Work Two-Row Portfolio Marquee Asset Manifest.
 *
 * Modular, typed asset registry separated from presentation so individual
 * studio-concept images can be swapped in cleanly once image-generation quota
 * resets (or replaced with genuine cleared Meridio portfolio photography later)
 * without touching marquee layout or animation components.
 *
 * Current Asset Status (Phase 3.5):
 * Image generation returned 429 RESOURCE_EXHAUSTED (resets 2026-11-28T23:20:55Z).
 * Per explicit authorization, this manifest uses ONLY the 4 existing generated
 * Meridio studio-concept JPGs in /public/images/concepts/ — zero fake asset
 * paths, zero generic stock photography, zero invented client names.
 */

export type MarqueeCardWidth = 'narrow' | 'standard' | 'wide';

export interface StudioWorkMarqueeAsset {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly category: string;
  readonly detailLabel: string;
  readonly isStudioConcept: true;
}

export interface StudioWorkMarqueeCard {
  readonly cardId: string;
  readonly assetId: StudioWorkMarqueeAsset['id'];
  readonly category: string;
  readonly detailLabel: string;
  readonly width: MarqueeCardWidth;
  readonly objectPosition?: string;
}

export const STUDIO_WORK_MARQUEE_META = {
  isTemporaryAssetSet: true,
  uniqueGeneratedAssetCount: 4,
  plannedAssetCountRange: '12–16',
  assetStatusNote:
    'Temporarily powered by 4 existing generated Meridio studio-concept JPGs pending image-generation quota reset; manifest is structured for drop-in replacement with 12–16 unique assets.',
} as const;

export const STUDIO_WORK_BASE_ASSETS = {
  'coat-sketch': {
    id: 'coat-sketch',
    src: '/images/concepts/hero-coat-sketch.jpg',
    alt: 'Hand-drawn black ink tailored coat silhouette sketch on warm drafting paper',
    category: 'Silhouette Study',
    detailLabel: 'Collection Direction',
    isStudioConcept: true,
  },
  'fabric-swatches': {
    id: 'fabric-swatches',
    src: '/images/concepts/hero-fabric-swatches.jpg',
    alt: 'Tactile linen, bouclé wool, twill, charcoal suiting and terracotta swatches pinned on cream paper',
    category: 'Material Exploration',
    detailLabel: 'Textile & Colour Board',
    isStudioConcept: true,
  },
  'tech-flat': {
    id: 'tech-flat',
    src: '/images/concepts/hero-tech-flat.jpg',
    alt: 'Front and back technical flat line drawings of a structured jacket and pleated trousers',
    category: 'Technical Development',
    detailLabel: 'Flats & Construction',
    isStudioConcept: true,
  },
  'studio-draping': {
    id: 'studio-draping',
    src: '/images/concepts/hero-studio-draping.jpg',
    alt: 'Unbleached muslin toile jacket pinned onto a linen tailor dress form in studio daylight',
    category: 'Sampling & Fit',
    detailLabel: 'Toile & Draping Review',
    isStudioConcept: true,
  },
} as const satisfies Record<string, StudioWorkMarqueeAsset>;

export type StudioWorkAssetId = keyof typeof STUDIO_WORK_BASE_ASSETS;

export interface ResolvedMarqueeCard extends StudioWorkMarqueeCard {
  readonly asset: StudioWorkMarqueeAsset;
}

/**
 * Top Row (moves continuously right-to-left).
 * Varied widths & intentional crop focal points create editorial rhythm while
 * strictly referencing only the 4 real generated studio-concept JPGs.
 */
const TOP_ROW_LAYOUT: readonly StudioWorkMarqueeCard[] = [
  {
    cardId: 'top-1',
    assetId: 'fabric-swatches',
    category: 'Material Exploration',
    detailLabel: 'Textile & Colour Board',
    width: 'wide',
    objectPosition: 'center center',
  },
  {
    cardId: 'top-2',
    assetId: 'coat-sketch',
    category: 'Collection Direction',
    detailLabel: 'Silhouette Study',
    width: 'narrow',
    objectPosition: 'center top',
  },
  {
    cardId: 'top-3',
    assetId: 'studio-draping',
    category: 'Sample Development',
    detailLabel: 'Muslin Toile Fitting',
    width: 'standard',
    objectPosition: 'center center',
  },
  {
    cardId: 'top-4',
    assetId: 'tech-flat',
    category: 'Technical Flats',
    detailLabel: 'Proportion & Seams',
    width: 'wide',
    objectPosition: 'left center',
  },
  {
    cardId: 'top-5',
    assetId: 'fabric-swatches',
    category: 'Colour & Texture',
    detailLabel: 'Linen & Wool Pairing',
    width: 'narrow',
    objectPosition: 'left bottom',
  },
  {
    cardId: 'top-6',
    assetId: 'studio-draping',
    category: 'Garment Construction',
    detailLabel: 'Lapel & Pinning Detail',
    width: 'standard',
    objectPosition: '35% 40%',
  },
];

/**
 * Bottom Row (moves continuously left-to-right at a distinct speed for depth).
 * Staggered widths ensure vertical seams do not stack identically with Row 1.
 */
const BOTTOM_ROW_LAYOUT: readonly StudioWorkMarqueeCard[] = [
  {
    cardId: 'bottom-1',
    assetId: 'tech-flat',
    category: 'Technical Specification',
    detailLabel: 'Back & Seam Architecture',
    width: 'standard',
    objectPosition: 'right center',
  },
  {
    cardId: 'bottom-2',
    assetId: 'studio-draping',
    category: 'Fit & Prototype',
    detailLabel: 'Shoulder & Dart Check',
    width: 'wide',
    objectPosition: 'center 35%',
  },
  {
    cardId: 'bottom-3',
    assetId: 'fabric-swatches',
    category: 'Fabric Sourcing',
    detailLabel: 'Earth & Neutral Palette',
    width: 'standard',
    objectPosition: 'right top',
  },
  {
    cardId: 'bottom-4',
    assetId: 'coat-sketch',
    category: 'Concept Exploration',
    detailLabel: 'Tailored Outerwear Line',
    width: 'narrow',
    objectPosition: 'center center',
  },
  {
    cardId: 'bottom-5',
    assetId: 'tech-flat',
    category: 'Pattern & Grading',
    detailLabel: 'Garment Flats & Callouts',
    width: 'wide',
    objectPosition: 'center center',
  },
  {
    cardId: 'bottom-6',
    assetId: 'fabric-swatches',
    category: 'Material Moodboard',
    detailLabel: 'Swatches & Trim Pairing',
    width: 'narrow',
    objectPosition: 'center bottom',
  },
];

function resolveCards(cards: readonly StudioWorkMarqueeCard[]): readonly ResolvedMarqueeCard[] {
  return cards.map((card) => ({
    ...card,
    asset: STUDIO_WORK_BASE_ASSETS[card.assetId as StudioWorkAssetId],
  }));
}

export const STUDIO_WORK_MARQUEE_ROWS = {
  topRow: resolveCards(TOP_ROW_LAYOUT),
  bottomRow: resolveCards(BOTTOM_ROW_LAYOUT),
} as const;
