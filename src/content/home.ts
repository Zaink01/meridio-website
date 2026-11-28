import { MERIDIO_FLAGS } from '@/content/flags';

/**
 * Approved Homepage Copy — Phase 3, Batch 3.1 (Sections 01–04).
 *
 * Preserved verbatim from docs/Meridio-Website-Content-and-Design-Brief.md.
 * Do not rewrite, shorten, or embellish visitor-facing copy without approval.
 */

export interface ConceptArtifactItem {
  readonly id: string;
  readonly src: string;
  readonly alt: string;
  readonly caption: string;
  readonly stageTag: string;
  readonly width: number;
  readonly height: number;
}

export const STUDIO_CONCEPT_ATTRIBUTION = 'Studio concept — independently developed by Meridio.';

export const HOME_HERO_CONTENT = {
  eyebrow: 'YOUR COLLECTION. OUR TEAM.',
  headlineStem: 'You have a collection in mind. Let’s',
  headlineEmphasis: 'make it happen.',
  headlineFull: 'You have a collection in mind. Let’s make it happen.',
  body: 'Research, design, sampling and production support, with one team keeping it all connected. We can be your first team or work right alongside the one you have.',
  primaryCta: {
    label: 'Tell us what you’re working on',
    href: '/contact',
  },
  secondaryLink: {
    label: 'See how we work',
    href: '/#how-it-works',
  },
  supportingLine: 'From the first idea to the final production checks.',
  heroArtifacts: [
    {
      id: 'coat-sketch',
      src: '/images/concepts/hero-coat-sketch.jpg',
      alt: 'Hand-drawn black ink tailored coat silhouette sketch on warm drafting paper',
      caption: 'Silhouette & proportion sketch',
      stageTag: 'Design',
      width: 1200,
      height: 900,
    },
    {
      id: 'tech-flat',
      src: '/images/concepts/hero-tech-flat.jpg',
      alt: 'Technical flat garment drawings of a structured jacket and trousers with construction lines',
      caption: 'Technical flat & spec callouts',
      stageTag: 'Technical',
      width: 1200,
      height: 900,
    },
    {
      id: 'fabric-swatches',
      src: '/images/concepts/hero-fabric-swatches.jpg',
      alt: 'Tactile linen, wool, charcoal suiting and terracotta textile swatches pinned on cream board',
      caption: 'Fabric & colour direction',
      stageTag: 'Materials',
      width: 1200,
      height: 900,
    },
    {
      id: 'studio-draping',
      src: '/images/concepts/hero-studio-draping.jpg',
      alt: 'Unbleached muslin toile jacket pinned onto a linen tailor dress form in studio daylight',
      caption: 'First toile & fit review',
      stageTag: 'Sampling',
      width: 1200,
      height: 900,
    },
  ] satisfies readonly ConceptArtifactItem[],
  showcaseReel: [
    {
      id: 'range-architecture',
      src: '/images/concepts/showcase-range-architecture.svg',
      alt: 'Studio concept range palette and assortment balance board showing linen, sand, terracotta, umber and deep ink swatches',
      caption: 'Range palette & assortment balance',
      stageTag: 'Direction',
      width: 600,
      height: 400,
    },
    {
      id: 'tech-spec-excerpt',
      src: '/images/concepts/showcase-tech-spec.svg',
      alt: 'Studio concept technical specification excerpt showing garment construction callouts and tolerance notes',
      caption: 'Technical spec & construction callouts',
      stageTag: 'Tech pack',
      width: 600,
      height: 400,
    },
    {
      id: 'sample-fit-review',
      src: '/images/concepts/showcase-fit-review.svg',
      alt: 'Studio concept sample fit review log showing first-sample observations and next-revision adjustments',
      caption: 'Fit review & revision notes',
      stageTag: 'Sampling',
      width: 600,
      height: 400,
    },
    {
      id: 'sourcing-comparison',
      src: '/images/concepts/showcase-sourcing-comparison.svg',
      alt: 'Studio concept redacted supplier quote comparison showing MOQ fit, lead times and compliance checks',
      caption: 'Redacted quote & partner comparison',
      stageTag: 'Sourcing',
      width: 600,
      height: 400,
    },
  ] satisfies readonly ConceptArtifactItem[],
} as const;

export function getCapabilityStripItems(
  virtualSamplingConfirmed: boolean = MERIDIO_FLAGS.VIRTUAL_SAMPLING_CONFIRMED
): readonly string[] {
  const items = [
    'Market intelligence',
    'Collection design',
    ...(virtualSamplingConfirmed ? ['Virtual sampling'] : []),
    'Technical development',
    'Sourcing',
    'Production coordination',
  ];
  return items;
}

export const HOME_DEDICATED_TEAM_CONTENT = {
  eyebrow: 'MEET YOUR EXTENDED TEAM',
  headingStem: 'More hands.',
  headingEmphasis: 'Fewer handovers.',
  headingFull: 'More hands. Fewer handovers.',
  paragraphOne:
    'Your Meridio pod brings designers, merchandising support and a design lead around your collection. They work together, with one lead keeping you in the loop.',
  paragraphTwo:
    'Starting from scratch? We help build the collection with you. Already have a team? We agree where you need support and get to work alongside them.',
  situations: [
    {
      id: 'first-team',
      label: 'First team',
      prompt: 'Starting from scratch?',
      detail: 'We help build the collection with you.',
    },
    {
      id: 'extended-team',
      label: 'Extended team',
      prompt: 'Already have a team?',
      detail: 'We agree where you need support and get to work alongside them.',
    },
  ],
  podRoles: [
    {
      index: '01',
      role: 'Design lead',
      focus: 'One lead keeping creative direction, decisions and updates connected.',
    },
    {
      index: '02',
      role: 'Designers',
      focus: 'Developing range direction, silhouettes, colours, fabrics and garment details.',
    },
    {
      index: '03',
      role: 'Merchandising support',
      focus: 'Keeping specs, sample comments, quotes and supplier follow-up moving.',
    },
  ],
  cta: {
    label: 'Find your way to work with us',
    href: '/#ways-to-work',
  },
} as const;

export const HOME_WORKING_BENEFITS_CONTENT = {
  eyebrow: 'AROUND YOUR COLLECTION',
  headingStem: 'A team that knows what’s',
  headingEmphasis: 'happening next.',
  headingFull: 'A team that knows what’s happening next.',
  body: 'You shouldn’t have to re-explain your brand at every handover. We keep the people, decisions and development work connected.',
  cards: [
    {
      index: '01',
      title: 'People who know your brief',
      description: 'A team shaped around the work, with a lead who stays close to your collection.',
    },
    {
      index: '02',
      title: 'A plan you can follow',
      description:
        'Agreed deliverables, review points and responsibilities. You know what’s happening and where we need your input.',
    },
    {
      index: '03',
      title: 'Costs you can question',
      description:
        'A clear view of the quoted scope and costs, with changes brought back to you for approval.',
    },
    {
      index: '04',
      title: 'Work you can review',
      description:
        'Designs, development files, sample feedback and production updates, as agreed for your collection.',
    },
  ],
  closingLine: 'We agree the team, scope and fees together before work begins.',
} as const;
