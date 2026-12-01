export type RetailBrandId =
  | 'zara'
  | 'hm'
  | 'marks-spencer'
  | 'asos'
  | 'anthropologie'
  | 'pull-bear'
  | 'target'
  | 'primark'
  | 'rip-curl';

export interface RetailExperienceBrand {
  readonly id: RetailBrandId;
  readonly name: string;
  readonly src: string;
  readonly width: number;
  readonly height: number;
}

export const RETAIL_EXPERIENCE_STRIP_CONTENT = {
  heading: 'brands worked for',
  regionLabel: 'Brands worked for',
  brands: [
    { id: 'zara', name: 'Zara', src: '/images/brand-logos/zara.svg', width: 1000, height: 421 },
    { id: 'hm', name: 'H&M', src: '/images/brand-logos/hm.svg', width: 709, height: 468 },
    {
      id: 'marks-spencer',
      name: 'Marks & Spencer',
      src: '/images/brand-logos/marks-spencer.svg',
      width: 512,
      height: 195,
    },
    { id: 'asos', name: 'ASOS', src: '/images/brand-logos/asos.svg', width: 110, height: 32 },
    {
      id: 'anthropologie',
      name: 'Anthropologie',
      src: '/images/brand-logos/anthropologie.svg',
      width: 197,
      height: 12,
    },
    {
      id: 'pull-bear',
      name: 'Pull&Bear',
      src: '/images/brand-logos/pull-bear.svg',
      width: 500,
      height: 71,
    },
    {
      id: 'target',
      name: 'Target',
      src: '/images/brand-logos/target.svg',
      width: 300,
      height: 300,
    },
    {
      id: 'primark',
      name: 'Primark',
      src: '/images/brand-logos/primark.svg',
      width: 1825,
      height: 261,
    },
    {
      id: 'rip-curl',
      name: 'Rip Curl',
      src: '/images/brand-logos/rip-curl.svg',
      width: 193,
      height: 193,
    },
  ] satisfies readonly RetailExperienceBrand[],
} as const;
