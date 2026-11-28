/**
 * Approved Section 13 — Resources Preview copy & typed item contract.
 *
 * Per Brief Section 3 (13):
 * "If there is no finished content, omit this homepage preview until it is ready."
 * Genuine published entries are supplied only when finished articles or working
 * templates exist and MERIDIO_FLAGS.RESOURCES_READY is enabled.
 */

export interface ResourcePreviewItem {
  readonly id: string;
  readonly kind: 'Journal' | 'Free resource';
  readonly category: string;
  readonly date: string;
  readonly title: string;
  readonly interpretation: string;
  readonly href: string;
}

export const HOME_RESOURCES_PREVIEW_CONTENT = {
  eyebrow: 'FROM THE STUDIO',
  headingStem: 'What’s happening in fashion.',
  headingEmphasis: 'What it means for your brand.',
  headingFull: 'What’s happening in fashion. What it means for your brand.',
  body: 'Market shifts, material developments and practical lessons from the work of building a collection.',
  supportingLine:
    'Practical guides and working templates to help you ask better questions and plan your next collection.',
  links: {
    journal: { label: 'Explore the journal', href: '/journal' },
    resources: { label: 'Browse free resources', href: '/resources' },
  },
} as const;

/**
 * Intentionally empty until genuine finished Journal articles or downloadable
 * templates are approved for publication (Asset Register Item #16).
 */
export const PUBLISHED_RESOURCE_PREVIEWS: readonly ResourcePreviewItem[] = [] as const;
