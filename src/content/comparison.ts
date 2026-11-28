/**
 * LOCKED EDITORIAL DRAFT — Compare your options (Brief Section 3, 07).
 *
 * Rules from the authoritative brief:
 * - Preserve all 10 comparison parameters, all 4 provider columns, every tick (✓)
 *   and cross (✕), coverage scores, all caveats ("What to weigh"), original row
 *   order, and original column order.
 * - Do NOT transpose, simplify, reinterpret, or silently modify.
 * - Commercial substantiation & review of the Meridio caveat sentence are
 *   flagged for pre-launch sign-off (Asset & Business Input Register Item #8).
 */

export type ComparisonMark = '✓' | '✕';

export interface ComparisonRow {
  readonly id: number;
  readonly parameter: string;
  readonly emphasized?: boolean;
  readonly marks: readonly [ComparisonMark, ComparisonMark, ComparisonMark, ComparisonMark];
}

export const LOCKED_COMPARISON_TABLE = {
  heading: 'See how the support adds up.',
  body: 'Look at the whole collection journey, from the first design decisions to dispatch.',
  parameterColumnHeader: 'What your brand gets',
  providers: [
    'Meridio team',
    'Manufacturer',
    'Sourcing & production agent',
    'Freelance apparel designer',
  ] as const,
  rows: [
    {
      id: 1,
      parameter: '1. Research and design for your customer and target price',
      marks: ['✓', '✕', '✕', '✓'],
    },
    {
      id: 2,
      parameter: '2. Sample development and fit reviews',
      marks: ['✓', '✓', '✓', '✓'],
    },
    {
      id: 3,
      parameter: '3. Factory quote comparison and negotiation on your behalf',
      marks: ['✓', '✕', '✓', '✕'],
    },
    {
      id: 4,
      parameter: '4. Clear costs from design to delivery before you approve',
      emphasized: true,
      marks: ['✓', '✕', '✕', '✕'],
    },
    {
      id: 5,
      parameter: '5. Quality checks against your approved sample',
      marks: ['✓', '✓', '✓', '✕'],
    },
    {
      id: 6,
      parameter: '6. Delivery tracking and early delay alerts',
      marks: ['✓', '✓', '✓', '✕'],
    },
    {
      id: 7,
      parameter: '7. Written terms for design ownership and confidentiality',
      emphasized: true,
      marks: ['✓', '✓', '✓', '✓'],
    },
    {
      id: 8,
      parameter: '8. Review of supplier sustainability claims on your behalf',
      emphasized: true,
      marks: ['✓', '✕', '✓', '✕'],
    },
    {
      id: 9,
      parameter: '9. The same creative team or designer across seasons',
      marks: ['✓', '✕', '✕', '✓'],
    },
    {
      id: 10,
      parameter: '10. One lead managing handovers from design to dispatch',
      marks: ['✓', '✕', '✕', '✕'],
    },
  ] satisfies readonly ComparisonRow[],
  coverageScoreLabel: 'Coverage score',
  coverageScores: ['10/10', '4/10', '6/10', '4/10'] as const,
  caveatLabel: 'What to weigh',
  caveats: [
    'You work with one lead across the collection. A standalone task may only need one specialist.',
    'The factory quotes and checks its own work. You arrange competing quotes or independent inspections.',
    'The agent manages the factory side. Your team still owns design and the handover into production.',
    'You may need specialists in several locations. Separate fees can add up, joint reviews take planning, and you own the handovers unless you appoint a lead.',
  ] as const,
} as const;
