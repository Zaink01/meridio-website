import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_DEDICATED_TEAM_CONTENT } from '@/content/home';

export function DedicatedTeam() {
  return (
    <SectionBand
      id="dedicated-team"
      surface="light"
      spacing="default"
      aria-labelledby="dedicated-team-heading"
    >
      <Container>
        <div className="grid grid-cols-1 items-start gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Statement & CTA */}
          <MotionReveal className="space-y-7 lg:col-span-7">
            <div className="space-y-4">
              <Eyebrow>{HOME_DEDICATED_TEAM_CONTENT.eyebrow}</Eyebrow>
              <h2
                id="dedicated-team-heading"
                tabIndex={-1}
                className="text-display-section font-medium text-[var(--text-on-light)]"
              >
                {HOME_DEDICATED_TEAM_CONTENT.headingStem}{' '}
                <span className="font-editorial-italic">
                  {HOME_DEDICATED_TEAM_CONTENT.headingEmphasis}
                </span>
              </h2>
            </div>

            <div className="max-w-[58ch] space-y-4 text-body-lead text-[var(--text-on-light-muted)]">
              <p>{HOME_DEDICATED_TEAM_CONTENT.paragraphOne}</p>
              <p>{HOME_DEDICATED_TEAM_CONTENT.paragraphTwo}</p>
            </div>

            <div className="pt-1">
              <ButtonLink
                href={HOME_DEDICATED_TEAM_CONTENT.cta.href}
                variant="secondary-light"
                size="lg"
              >
                {HOME_DEDICATED_TEAM_CONTENT.cta.label}
              </ButtonLink>
            </div>
          </MotionReveal>

          {/* Right Equal-Weight Dual Situations: First Team vs. Extended Team */}
          <MotionReveal
            delay={0.08}
            className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1"
          >
            {HOME_DEDICATED_TEAM_CONTENT.situations.map((situation) => (
              <div
                key={situation.id}
                className="space-y-2.5 rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)] p-6"
              >
                <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-[var(--accent-text-on-light)]">
                  {situation.label}
                </p>
                <p className="text-lg font-semibold text-[var(--text-on-light)]">
                  {situation.prompt}
                </p>
                <p className="text-sm leading-relaxed text-[var(--text-on-light-muted)]">
                  {situation.detail}
                </p>
              </div>
            ))}
          </MotionReveal>
        </div>
      </Container>
    </SectionBand>
  );
}
