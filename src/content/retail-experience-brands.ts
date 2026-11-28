export type RetailBrandId = 'zara' | 'hm' | 'ms' | 'asos' | 'mango' | 'cos';

export interface RetailExperienceBrand {
  readonly id: RetailBrandId;
  readonly name: string;
  readonly ariaLabel: string;
}

/**
 * Factual, non-endorsement retail experience marquee configuration.
 *
 * Gated by MERIDIO_FLAGS.RETAIL_EXPERIENCE_STRIP_ENABLED so it can be toggled
 * off cleanly in one place before launch without touching Hero layout code.
 */
export const RETAIL_EXPERIENCE_STRIP_CONTENT = {
  heading: 'Experience shaped by global retail standards',
  regionLabel: 'Global retail experience reference brands',
  brands: [
    { id: 'zara', name: 'ZARA', ariaLabel: 'ZARA' },
    { id: 'hm', name: 'H&M', ariaLabel: 'H&M' },
    { id: 'ms', name: 'M&S', ariaLabel: 'Marks & Spencer (M&S)' },
    { id: 'asos', name: 'ASOS', ariaLabel: 'ASOS' },
    { id: 'mango', name: 'MANGO', ariaLabel: 'MANGO' },
    { id: 'cos', name: 'COS', ariaLabel: 'COS' },
  ] satisfies readonly RetailExperienceBrand[],
} as const;
