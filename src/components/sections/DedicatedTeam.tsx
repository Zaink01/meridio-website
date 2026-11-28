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
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Statement & Dual Situation Framing */}
          <MotionReveal className="space-y-8 lg:col-span-7">
            <div className="space-y-4">
              <Eyebrow>{HOME_DEDICATED_TEAM_CONTENT.eyebrow}</Eyebrow>
              <h2
                id="dedicated-team-heading"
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

            {/* Equal-Weight Dual Situations: First Team vs. Extended Team */}
            <div className="grid grid-cols-1 gap-4 border-t border-[var(--border-light)] pt-6 sm:grid-cols-2">
              {HOME_DEDICATED_TEAM_CONTENT.situations.map((situation) => (
                <div
                  key={situation.id}
                  className="space-y-2 rounded-[var(--radius-artifact)] border border-[var(--border-light)] bg-[var(--surface-elevated)] p-5"
                >
                  <p className="font-mono text-[0.75rem] uppercase tracking-[0.12em] text-[var(--accent-text-on-light)]">
                    {situation.label}
                  </p>
                  <p className="text-base font-semibold text-[var(--text-on-light)]">
                    {situation.prompt}
                  </p>
                  <p className="text-sm leading-relaxed text-[var(--text-on-light-muted)]">
                    {situation.detail}
                  </p>
                </div>
              ))}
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

          {/* Right Architectural Role Composition: Your Meridio Pod */}
          <MotionReveal delay={0.08} className="lg:col-span-5">
            <aside
              aria-label="Your Meridio pod structure"
              className="rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)] p-6 sm:p-8"
            >
              <div className="flex items-center justify-between gap-4 border-b border-[var(--border-light)] pb-5">
                <div>
                  <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--text-on-light-muted)]">
                    Your Meridio pod
                  </p>
                  <p className="mt-1 font-serif text-xl italic text-[var(--text-on-light)]">
                    Around your collection
                  </p>
                </div>
                <span className="inline-flex items-center rounded-full border border-[var(--accent-primary)]/25 bg-[var(--accent-tint)] px-3 py-1 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-[var(--text-on-light)]">
                  One lead
                </span>
              </div>

              <ol className="divide-y divide-[var(--border-light)]">
                {HOME_DEDICATED_TEAM_CONTENT.podRoles.map((item) => (
                  <li key={item.index} className="flex items-start gap-4 py-5">
                    <span className="mt-0.5 font-mono text-xs font-medium text-[var(--accent-text-on-light)]">
                      {item.index}
                    </span>
                    <div className="space-y-1">
                      <h3 className="text-base font-semibold text-[var(--text-on-light)]">
                        {item.role}
                      </h3>
                      <p className="text-sm leading-relaxed text-[var(--text-on-light-muted)]">
                        {item.focus}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="mt-2 rounded-[var(--radius-artifact)] border border-[var(--border-light)] bg-[var(--surface-sand)] px-4 py-3.5">
                <p className="text-xs leading-relaxed text-[var(--text-on-light)]">
                  Connected working relationship — whether Meridio is your first team or working
                  alongside the one you have.
                </p>
              </div>
            </aside>
          </MotionReveal>
        </div>
      </Container>
    </SectionBand>
  );
}
