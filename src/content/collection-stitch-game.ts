export interface CollectionMilestoneStep {
  readonly index: string;
  readonly id: string;
  readonly label: string;
  readonly shortLabel: string;
  readonly detail: string;
}

/**
 * All 11 sequential micro-steps in a real Meridio collection journey,
 * from 01 First Brief through 11 Final Dispatch.
 *
 * Powers both the interactive Tailor's Needle & Fabric Bolts canvas game
 * and the accessible 11-step milestone inspector beneath the drafting board.
 */
export const COLLECTION_STITCH_STEPS: readonly CollectionMilestoneStep[] = [
  {
    index: '01',
    id: 'first-brief',
    label: 'First brief',
    shortLabel: 'First brief',
    detail: 'Share your collection idea, customer, target price point and launch timing.',
  },
  {
    index: '02',
    id: 'market-research',
    label: 'Market research',
    shortLabel: 'Research',
    detail: 'Analyse buying patterns, competitor whitespace and emerging trend signals.',
  },
  {
    index: '03',
    id: 'range-direction',
    label: 'Range direction',
    shortLabel: 'Range plan',
    detail: 'Shape cohesive silhouettes, colour palettes and assortment balance together.',
  },
  {
    index: '04',
    id: 'fabric-trims',
    label: 'Fabric & trims',
    shortLabel: 'Swatches',
    detail: 'Source tactile textiles, linings, hardware and trims matched to target cost.',
  },
  {
    index: '05',
    id: 'tech-pack',
    label: 'Tech pack',
    shortLabel: 'Tech pack',
    detail: 'Build technical flats, construction callouts, BOM and measurement tolerances.',
  },
  {
    index: '06',
    id: 'first-toile',
    label: 'First toile',
    shortLabel: 'First toile',
    detail: 'Develop the initial drape and prototype garment to test proportion in fabric.',
  },
  {
    index: '07',
    id: 'fit-review',
    label: 'Fit review',
    shortLabel: 'Fit review',
    detail: 'Capture physical fitting comments and turn feedback into clear spec revisions.',
  },
  {
    index: '08',
    id: 'factory-sourcing',
    label: 'Factory sourcing',
    shortLabel: 'Sourcing',
    detail: 'Compare supplier capability, MOQs, quotes, lead times and compliance evidence.',
  },
  {
    index: '09',
    id: 'pre-prod-sample',
    label: 'Pre-prod sample',
    shortLabel: 'PP sample',
    detail: 'Verify bulk fabric, trims and workmanship on the sealed pre-production sample.',
  },
  {
    index: '10',
    id: 'inline-qc',
    label: 'Inline QC',
    shortLabel: 'Inline QC',
    detail: 'Run stitching, grading and measurement checks against your approved sample.',
  },
  {
    index: '11',
    id: 'final-dispatch',
    label: 'Final dispatch',
    shortLabel: 'Dispatch',
    detail: 'Complete final inspection, packing checks and tracked delivery follow-up.',
  },
] as const;

export const COLLECTION_STITCH_GAME_COPY = {
  eyebrow: 'ATELIER PLAYGROUND',
  headingStem: 'Thread the',
  headingEmphasis: 'collection.',
  subheading:
    'Guide the tailor’s needle past dress-form mannequins, tailor’s shears and studio swatch hangers to stitch together all 11 steps — from first brief to final dispatch.',
  idlePrompt: 'Click or press Space to thread the needle',
  idleHint: 'Weave cleanly past the studio tools to collect each milestone button.',
  crashedHeading: 'Snagged a seam!',
  wonHeading: 'Collection dispatched!',
  wonSubheading: 'All 11 steps connected cleanly — from First brief to Final dispatch.',
} as const;
