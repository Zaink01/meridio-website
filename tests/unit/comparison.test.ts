import { describe, expect, it } from 'vitest';
import { LOCKED_COMPARISON_TABLE } from '@/content/comparison';

describe('Locked Comparison Table — character-by-character brief fidelity', () => {
  it('preserves exact heading, body, and column headers in original order', () => {
    expect(LOCKED_COMPARISON_TABLE.heading).toBe('See how the support adds up.');
    expect(LOCKED_COMPARISON_TABLE.body).toBe(
      'Look at the whole collection journey, from the first design decisions to dispatch.'
    );
    expect(LOCKED_COMPARISON_TABLE.parameterColumnHeader).toBe('What your brand gets');
    expect(LOCKED_COMPARISON_TABLE.providers).toEqual([
      'Meridio team',
      'Manufacturer',
      'Sourcing & production agent',
      'Freelance apparel designer',
    ]);
  });

  it('preserves all 10 parameters, exact wording, emphasis flags, and marks verbatim', () => {
    const expectedRows = [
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
    ];

    expect(LOCKED_COMPARISON_TABLE.rows).toHaveLength(10);
    expect(LOCKED_COMPARISON_TABLE.rows).toEqual(expectedRows);
  });

  it('preserves exact coverage scores and matches tick counts per column', () => {
    expect(LOCKED_COMPARISON_TABLE.coverageScoreLabel).toBe('Coverage score');
    expect(LOCKED_COMPARISON_TABLE.coverageScores).toEqual(['10/10', '4/10', '6/10', '4/10']);

    const computedScores = LOCKED_COMPARISON_TABLE.providers.map((_, colIdx) => {
      const ticks = LOCKED_COMPARISON_TABLE.rows.filter((row) => row.marks[colIdx] === '✓').length;
      return `${ticks}/${LOCKED_COMPARISON_TABLE.rows.length}`;
    });

    expect(computedScores).toEqual(LOCKED_COMPARISON_TABLE.coverageScores);
  });

  it('preserves all four "What to weigh" caveats character for character', () => {
    expect(LOCKED_COMPARISON_TABLE.caveatLabel).toBe('What to weigh');
    expect(LOCKED_COMPARISON_TABLE.caveats).toEqual([
      'You work with one lead across the collection. A standalone task may only need one specialist.',
      'The factory quotes and checks its own work. You arrange competing quotes or independent inspections.',
      'The agent manages the factory side. Your team still owns design and the handover into production.',
      'You may need specialists in several locations. Separate fees can add up, joint reviews take planning, and you own the handovers unless you appoint a lead.',
    ]);
  });
});
