export type HeroCardAspect = 'portrait' | 'tall' | 'square' | 'landscape';

export interface HeroVerticalCard {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly stageTag: string;
  readonly aspect: HeroCardAspect;
  readonly objectPosition?: string;
}

export interface HeroVerticalColumn {
  readonly id: string;
  readonly direction: 'up' | 'down';
  readonly durationClass: 'slow' | 'medium' | 'steady';
  readonly cards: readonly HeroVerticalCard[];
}

/**
 * Three opposing vertical card columns (Up / Down / Up) for the Split Hero visual wall.
 *
 * Uses strictly Meridio's verified local studio-concept imagery and development
 * artefacts — zero fabricated client logos, zero stock portraits.
 */
export const HERO_VERTICAL_COLUMNS: readonly HeroVerticalColumn[] = [
  {
    id: 'hero-col-1-up',
    direction: 'up',
    durationClass: 'medium',
    cards: [
      {
        id: 'col1-coat-sketch',
        src: '/images/concepts/hero-coat-sketch.jpg',
        alt: 'Hand-drawn black ink tailored coat silhouette sketch on warm drafting paper',
        caption: 'Silhouette sketch',
        stageTag: 'Design',
        aspect: 'portrait',
      },
      {
        id: 'col1-range-architecture',
        src: '/images/concepts/showcase-range-architecture.svg',
        alt: 'Studio concept range palette and assortment balance board showing linen, sand, terracotta, umber and deep ink swatches',
        caption: 'Range architecture',
        stageTag: 'Direction',
        aspect: 'landscape',
      },
      {
        id: 'col1-studio-draping',
        src: '/images/concepts/hero-studio-draping.jpg',
        alt: 'Unbleached muslin toile jacket pinned onto a linen tailor dress form in studio daylight',
        caption: 'First toile drape',
        stageTag: 'Sampling',
        aspect: 'tall',
      },
      {
        id: 'col1-tech-spec',
        src: '/images/concepts/showcase-tech-spec.svg',
        alt: 'Studio concept technical specification excerpt showing garment construction callouts and tolerance notes',
        caption: 'Spec callouts',
        stageTag: 'Tech pack',
        aspect: 'square',
      },
    ],
  },
  {
    id: 'hero-col-2-down',
    direction: 'down',
    durationClass: 'slow',
    cards: [
      {
        id: 'col2-fabric-swatches',
        src: '/images/concepts/hero-fabric-swatches.jpg',
        alt: 'Tactile linen, wool, charcoal suiting and terracotta textile swatches pinned on cream board',
        caption: 'Textile palette',
        stageTag: 'Materials',
        aspect: 'tall',
      },
      {
        id: 'col2-market-intelligence',
        src: '/images/concepts/service-market-intelligence.svg',
        alt: 'Studio concept showing how market buying signals and competitor whitespace inform collection range and price decisions',
        caption: 'Market signals',
        stageTag: 'Intelligence',
        aspect: 'landscape',
      },
      {
        id: 'col2-tech-flat',
        src: '/images/concepts/hero-tech-flat.jpg',
        alt: 'Technical flat garment drawings of a structured jacket and trousers with construction lines',
        caption: 'Garment flats',
        stageTag: 'Technical',
        aspect: 'portrait',
      },
      {
        id: 'col2-fit-review',
        src: '/images/concepts/showcase-fit-review.svg',
        alt: 'Studio concept sample fit review log showing first-sample observations and next-revision adjustments',
        caption: 'Fit revisions',
        stageTag: 'Fit review',
        aspect: 'square',
      },
    ],
  },
  {
    id: 'hero-col-3-up',
    direction: 'up',
    durationClass: 'steady',
    cards: [
      {
        id: 'col3-atelier-pinning',
        src: '/images/concepts/hero-studio-draping.jpg',
        alt: 'Close-up of unbleached muslin jacket lapel pinning and seam lines on a tailor dress form',
        caption: 'Atelier pinning',
        stageTag: 'Craft',
        aspect: 'square',
        objectPosition: 'object-[68%_28%]',
      },
      {
        id: 'col3-sourcing-comparison',
        src: '/images/concepts/showcase-sourcing-comparison.svg',
        alt: 'Studio concept redacted supplier quote comparison showing MOQ fit, lead times and compliance checks',
        caption: 'Partner fit',
        stageTag: 'Sourcing',
        aspect: 'landscape',
      },
      {
        id: 'col3-tailoring-proportion',
        src: '/images/concepts/hero-coat-sketch.jpg',
        alt: 'Editorial proportion sketch of tailored outerwear collar and shoulder line on ecru paper',
        caption: 'Proportion study',
        stageTag: 'Collection',
        aspect: 'tall',
        objectPosition: 'object-[50%_20%]',
      },
      {
        id: 'col3-production-tracker',
        src: '/images/concepts/service-production-tracker.svg',
        alt: 'Studio concept production milestone schedule tracking pre-production approvals, inline checks and dispatch',
        caption: 'QC & dispatch',
        stageTag: 'Production',
        aspect: 'landscape',
      },
    ],
  },
] as const;
