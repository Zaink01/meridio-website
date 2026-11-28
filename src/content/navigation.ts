export interface NavLinkItem {
  readonly label: string;
  readonly href: string;
  readonly description?: string;
}

export interface NavGroupItem {
  readonly id: 'services' | 'ways-to-work' | 'our-work' | 'why-meridio' | 'resources';
  readonly label: string;
  readonly href?: string;
  readonly children?: readonly NavLinkItem[];
}

export interface FooterColumn {
  readonly id: 'work-with-us' | 'explore' | 'resources' | 'company';
  readonly heading: string;
  readonly links: readonly NavLinkItem[];
}

export interface SocialLinkItem {
  readonly label: string;
  readonly href: string;
}

/**
 * Approved top bar navigation structure (Brief Section 2).
 * No login button and no public pricing link.
 */
export const PRIMARY_NAV_ITEMS: readonly NavGroupItem[] = [
  {
    id: 'services',
    label: 'Services',
    children: [
      {
        label: 'Market intelligence',
        href: '/#service-intelligence',
        description: 'Market data, buying patterns, trend analysis and forecasting.',
      },
      {
        label: 'Collection design',
        href: '/#service-design',
        description: 'Shapes, colours, fabrics and details developed together.',
      },
      {
        label: 'Technical development & sampling',
        href: '/#service-sampling',
        description: 'Tech packs, fit reviews and structured sample revisions.',
      },
      {
        label: 'Sourcing & production support',
        href: '/#service-sourcing',
        description: 'Supplier comparisons, quality checks and delivery follow-up.',
      },
    ],
  },
  {
    id: 'ways-to-work',
    label: 'Ways to work',
    children: [
      {
        label: 'Launch',
        href: '/launch',
        description: 'Let’s get your first collection off the ground.',
      },
      {
        label: 'Grow',
        href: '/grow',
        description: 'Give your team more room to create.',
      },
      {
        label: 'Scale',
        href: '/scale',
        description: 'Keep more moving parts moving together.',
      },
    ],
  },
  {
    id: 'our-work',
    label: 'Our work',
    href: '/work',
  },
  {
    id: 'why-meridio',
    label: 'Why Meridio',
    children: [
      {
        label: 'How we work',
        href: '/#how-it-works',
        description: 'From the first idea to production coordination.',
      },
      {
        label: 'Meet the team',
        href: '/about',
        description: 'Design, merchandising and production in one conversation.',
      },
      {
        label: 'Working standards',
        href: '/#working-standards',
        description: 'Clear costs, protected ideas, checked claims and quality.',
      },
    ],
  },
  {
    id: 'resources',
    label: 'Resources',
    children: [
      {
        label: 'Journal',
        href: '/journal',
        description: 'Market notes, fashion developments and practical insights.',
      },
      {
        label: 'Free resources & tools',
        href: '/resources',
        description: 'Practical guides and working templates as they become available.',
      },
    ],
  },
] as const;

export const HEADER_PRIMARY_CTA: NavLinkItem = {
  label: 'Let’s talk',
  href: '/contact',
} as const;

/**
 * Approved Footer structure and copy (Brief Section 3 — 16 Footer).
 */
export const FOOTER_CONTENT = {
  heading: 'Let’s give your collection a team.',
  body: 'Tell us what you want to make. We’ll talk through how to get there.',
  ctaLabel: 'Start the conversation',
  ctaHref: '/contact',
  legalEntity: 'Meridio Global.',
} as const;

export const FOOTER_COLUMNS: readonly FooterColumn[] = [
  {
    id: 'work-with-us',
    heading: 'Work with us',
    links: [
      { label: 'Launch', href: '/launch' },
      { label: 'Grow', href: '/grow' },
      { label: 'Scale', href: '/scale' },
      { label: 'Contact', href: '/contact' },
    ],
  },
  {
    id: 'explore',
    heading: 'Explore',
    links: [
      { label: 'Our work', href: '/work' },
      { label: 'About us', href: '/about' },
      { label: 'Manufacturing network', href: '/manufacturing-network' },
    ],
  },
  {
    id: 'resources',
    heading: 'Resources',
    links: [
      { label: 'Journal', href: '/journal' },
      { label: 'Free resources', href: '/resources' },
    ],
  },
  {
    id: 'company',
    heading: 'Company',
    links: [
      { label: 'Become a partner', href: '/become-a-partner' },
      { label: 'Privacy', href: '/privacy' },
      { label: 'Terms', href: '/terms' },
    ],
  },
] as const;

/**
 * Only show active social accounts once confirmed by Meridio (Asset Register Item #17).
 */
export const ACTIVE_SOCIAL_LINKS: readonly SocialLinkItem[] = [] as const;
