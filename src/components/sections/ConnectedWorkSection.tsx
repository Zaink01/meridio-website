import { Check, Minus } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_CONNECTED_WORK_CONTENT } from '@/content/home';

export function ConnectedWorkSection() {
  const { comparison } = HOME_CONNECTED_WORK_CONTENT;

  return (
    <SectionBand
      id="connected-work"
      surface="sand"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="connected-work-heading"
    >
      <Container>
        {/* Side-by-side connected working comparison */}
        <MotionReveal delay={0.06} className="space-y-8">
          <div className="max-w-2xl space-y-3">
            <Eyebrow>{comparison.eyebrow}</Eyebrow>
            <h2
              id="connected-work-heading"
              className="text-[clamp(1.75rem,3vw,2.625rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--text-on-light)]"
            >
              {comparison.headingStem}{' '}
              <span className="font-editorial-italic">{comparison.headingEmphasis}</span>
            </h2>
            <p className="text-body-lead text-[var(--text-on-light-muted)]">{comparison.body}</p>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
            {/* Left Panel — Disconnected Coordination */}
            <article className="rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-light)] p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-on-light-muted)]">
                Fragmented handovers
              </p>
              <h4 className="mt-2 text-heading-card font-semibold text-[var(--text-on-light)]">
                {comparison.leftPanel.title}
              </h4>
              <ul className="mt-6 divide-y divide-[var(--border-light)] border-t border-[var(--border-light)]">
                {comparison.leftPanel.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 py-4 text-[0.9375rem] leading-relaxed text-[var(--text-on-light-muted)]"
                  >
                    <Minus
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--text-on-light-muted)]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>

            {/* Right Panel — With Your Meridio Team */}
            <article className="rounded-[var(--radius-panel)] border border-[var(--accent-primary)]/35 border-l-[3px] border-l-[var(--accent-primary)] bg-[var(--surface-elevated)] p-6 sm:p-8">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent-text-on-light)]">
                Connected studio workflow
              </p>
              <h4 className="mt-2 text-heading-card font-semibold text-[var(--text-on-light)]">
                {comparison.rightPanel.title}
              </h4>
              <ul className="mt-6 divide-y divide-[var(--border-light)] border-t border-[var(--border-light)]">
                {comparison.rightPanel.points.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-3 py-4 text-[0.9375rem] font-medium leading-relaxed text-[var(--text-on-light)]"
                  >
                    <Check
                      aria-hidden="true"
                      strokeWidth={2}
                      className="mt-1 h-4 w-4 shrink-0 text-[var(--status-check)]"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </article>
          </div>
        </MotionReveal>
      </Container>
    </SectionBand>
  );
}
