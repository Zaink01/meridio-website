import { ArrowRight } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { LOCKED_COMPARISON_TABLE } from '@/content/comparison';
import { cn } from '@/lib/cn';

/**
 * Section 07 — Compare your options (LOCKED 10×4 EDITORIAL TABLE).
 *
 * Strictly renders src/content/comparison.ts verbatim:
 * - Original row order (10 parameters)
 * - Original column order (4 providers — NEVER transposed)
 * - Exact ✓ / ✕ marks, coverage scores (10/10, 4/10, 6/10, 4/10), and caveats
 * - Strong Meridio column highlight with neutral sibling columns
 * - Sticky parameter column + horizontal scroll with swipe cue on mobile
 */
export function LockedComparisonTable() {
  return (
    <SectionBand id="compare" surface="light" spacing="default" aria-labelledby="compare-heading">
      <Container className="space-y-8 lg:space-y-10">
        {/* Heading & Intro */}
        <MotionReveal className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
          <div className="max-w-2xl space-y-3">
            <Eyebrow>COMPARE YOUR OPTIONS</Eyebrow>
            <h2
              id="compare-heading"
              className="text-display-section font-medium text-[var(--text-on-light)]"
            >
              See how the support <span className="font-editorial-italic">adds up.</span>
            </h2>
            <p className="text-body-lead text-[var(--text-on-light-muted)]">
              {LOCKED_COMPARISON_TABLE.body}
            </p>
          </div>

          {/* Mobile Horizontal Scroll Swipe Cue */}
          <p className="inline-flex items-center gap-1.5 font-mono text-xs text-[var(--text-on-light-muted)] lg:hidden">
            <span>Swipe to compare providers</span>
            <ArrowRight aria-hidden="true" strokeWidth={1.5} className="h-3.5 w-3.5" />
          </p>
        </MotionReveal>

        {/* Responsive Scroll Container — Only intentional horizontal scroll on the page */}
        <div
          role="region"
          aria-label="Compare Meridio against alternative collection development options"
          tabIndex={0}
          className="relative overflow-x-auto rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)]"
        >
          <table className="w-full min-w-[780px] border-collapse text-left">
            <thead>
              <tr className="border-b border-[var(--border-light)]">
                <th
                  scope="col"
                  className="sticky left-0 z-20 w-[28%] min-w-[190px] border-r border-[var(--border-light)] bg-[var(--surface-elevated)] px-4 py-5 text-sm font-semibold text-[var(--text-on-light)] shadow-[4px_0_12px_-6px_rgba(22,20,19,0.12)] sm:px-5 lg:static lg:shadow-none"
                >
                  {LOCKED_COMPARISON_TABLE.parameterColumnHeader}
                </th>
                {LOCKED_COMPARISON_TABLE.providers.map((provider, colIdx) => {
                  const isMeridio = colIdx === 0;
                  return (
                    <th
                      key={provider}
                      scope="col"
                      className={cn(
                        'w-[18%] px-4 py-5 text-center text-sm align-bottom sm:px-5',
                        isMeridio
                          ? 'border-t-[3px] border-t-[var(--accent-primary)] bg-[var(--accent-tint)] font-semibold text-[var(--text-on-light)]'
                          : 'font-medium text-[var(--text-on-light)]'
                      )}
                    >
                      {provider}
                    </th>
                  );
                })}
              </tr>
            </thead>

            <tbody className="divide-y divide-[var(--border-light)]">
              {LOCKED_COMPARISON_TABLE.rows.map((row) => (
                <tr key={row.id}>
                  <th
                    scope="row"
                    className={cn(
                      'sticky left-0 z-10 border-r border-[var(--border-light)] bg-[var(--surface-elevated)] px-4 py-4 text-[0.875rem] leading-snug text-[var(--text-on-light)] shadow-[4px_0_12px_-6px_rgba(22,20,19,0.1)] sm:px-5 lg:static lg:shadow-none',
                      row.emphasized ? 'font-semibold' : 'font-normal'
                    )}
                  >
                    {row.parameter}
                  </th>
                  {row.marks.map((mark, colIdx) => {
                    const isMeridio = colIdx === 0;
                    const isIncluded = mark === '✓';
                    return (
                      <td
                        key={`${row.id}-${colIdx}`}
                        aria-label={`${LOCKED_COMPARISON_TABLE.providers[colIdx]}: ${isIncluded ? 'Included' : 'Not included'}`}
                        className={cn(
                          'px-4 py-4 text-center text-base sm:px-5',
                          isMeridio && 'bg-[var(--accent-tint)]/80'
                        )}
                      >
                        <span
                          className={cn(
                            'inline-flex h-7 w-7 items-center justify-center rounded-full font-sans text-sm font-semibold',
                            isIncluded
                              ? 'text-[var(--status-check)]'
                              : 'text-[var(--text-on-light-muted)]/70'
                          )}
                        >
                          {mark}
                        </span>
                      </td>
                    );
                  })}
                </tr>
              ))}

              {/* Coverage Score Row */}
              <tr className="border-t-2 border-[var(--border-light)] bg-[var(--surface-sand)]/55">
                <th
                  scope="row"
                  className="sticky left-0 z-10 border-r border-[var(--border-light)] bg-[var(--surface-sand)] px-4 py-4 text-sm font-semibold text-[var(--text-on-light)] shadow-[4px_0_12px_-6px_rgba(22,20,19,0.1)] sm:px-5 lg:static lg:shadow-none"
                >
                  {LOCKED_COMPARISON_TABLE.coverageScoreLabel}
                </th>
                {LOCKED_COMPARISON_TABLE.coverageScores.map((score, colIdx) => {
                  const isMeridio = colIdx === 0;
                  return (
                    <td
                      key={`score-${colIdx}`}
                      className={cn(
                        'px-4 py-4 text-center font-mono text-base font-semibold sm:px-5',
                        isMeridio
                          ? 'bg-[var(--accent-tint)] text-[var(--text-on-light)]'
                          : 'text-[var(--text-on-light)]'
                      )}
                    >
                      {score}
                    </td>
                  );
                })}
              </tr>

              {/* What to Weigh Caveats Row */}
              <tr className="align-top">
                <th
                  scope="row"
                  className="sticky left-0 z-10 border-r border-[var(--border-light)] bg-[var(--surface-elevated)] px-4 py-5 text-sm font-semibold text-[var(--text-on-light)] shadow-[4px_0_12px_-6px_rgba(22,20,19,0.1)] sm:px-5 lg:static lg:shadow-none"
                >
                  {LOCKED_COMPARISON_TABLE.caveatLabel}
                </th>
                {LOCKED_COMPARISON_TABLE.caveats.map((caveat, colIdx) => {
                  const isMeridio = colIdx === 0;
                  return (
                    <td
                      key={`caveat-${colIdx}`}
                      className={cn(
                        'px-4 py-5 text-[0.8125rem] leading-relaxed sm:px-5',
                        isMeridio
                          ? 'bg-[var(--accent-tint)]/75 text-[var(--text-on-light)]'
                          : 'text-[var(--text-on-light-muted)]'
                      )}
                    >
                      {caveat}
                    </td>
                  );
                })}
              </tr>
            </tbody>
          </table>
        </div>

        {/* Quiet Editorial Scope Context (Brief Section 3 — 07 Design Direction) */}
        <p className="max-w-[74ch] text-xs leading-relaxed text-[var(--text-on-light-muted)]">
          Coverage scores count included collection-journey stages rather than provider quality.
          Scope varies between providers and is agreed around your brief.
        </p>
      </Container>
    </SectionBand>
  );
}
