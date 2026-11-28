/**
 * Approved Section 15 — Collection Enquiry Copy & Field Definitions.
 *
 * Preserved verbatim from docs/Meridio-Website-Content-and-Design-Brief.md.
 * - Strictly 5 buyer fields.
 * - No production-country field.
 * - Keeps buyer enquiry separate from /become-a-partner supplier workflow.
 * - Distinguishes Phase 3–7 local mock simulation from Phase 8 live Zoho confirmation.
 */

export type EnquiryStageValue = 'launch' | 'grow' | 'scale';

export const ENQUIRY_STAGE_OPTIONS: readonly {
  readonly value: EnquiryStageValue;
  readonly label: string;
}[] = [
  { value: 'launch', label: 'Planning my first collection' },
  { value: 'grow', label: 'Growing an existing brand' },
  { value: 'scale', label: 'Managing more collections or production' },
] as const;

export const HOME_ENQUIRY_CONTENT = {
  eyebrow: 'LET’S TALK ABOUT YOUR COLLECTION',
  headingStem: 'What are you',
  headingEmphasis: 'working on?',
  headingFull: 'What are you working on?',
  body: 'A first idea, a range in progress or a team with too much on its plate. Tell us a little about it, and we’ll work out the next step together.',
  reassurancePoints: [
    'We review what you share and reply by email to discuss the next step.',
    'Scope, team composition and fees are agreed around your brief before work begins.',
    'Production locations stay open until we understand your collection requirements.',
  ],
  fields: {
    name: {
      label: 'Your name',
      placeholder: 'Your full name',
    },
    email: {
      label: 'Email address',
      placeholder: 'you@yourbrand.com',
    },
    brandOrWebsite: {
      label: 'Brand name or website',
      placeholder: 'Optional — share your brand name or URL if you have one',
    },
    stage: {
      label: 'Where are you right now?',
    },
    helpNeeded: {
      label: 'What would you like help with?',
      placeholder:
        'Tell us what you’re making, where you’re stuck and any dates you’re working towards.',
    },
  },
  submitLabel: 'Send my enquiry',
  submittingLabel: 'Sending…',
  errorMessage: 'Your enquiry couldn’t be sent. Please try again.',
  privacyPrefix: 'We’ll use these details to respond to your enquiry. Read our',
  privacyLinkLabel: 'Privacy Policy',
  privacyHref: '/privacy',
  /** Approved production confirmation strings (activated only in Phase 8 live Zoho mode). */
  liveSuccess: {
    heading: 'Your enquiry is in.',
    body: 'Thanks for telling us about your collection. We’ll review it and get back to you by email to discuss the next step.',
  },
  /** Explicit mock-mode disclosure (active while ZOHO_LIVE_ENABLED === false). */
  mockDisclosure: {
    badge: 'Simulated enquiry preview',
    footerNote:
      'Local preview simulation (mock handler only) — no real enquiry is transmitted or stored. Live Zoho integration connects in Phase 8.',
    successBadge: 'Simulated preview complete',
    successHeading: 'Mock enquiry validated.',
    successBody:
      'This form is running in local preview mode. Your entries were validated locally, and no enquiry has been transmitted to Meridio or stored in Zoho. Live submission connects in Phase 8.',
    resetLabel: 'Reset preview form',
  },
} as const;
