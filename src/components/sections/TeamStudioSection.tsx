import Image from 'next/image';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { MERIDIO_FLAGS } from '@/content/flags';
import {
  getWiderTeamCapabilities,
  HOME_TEAM_STUDIO_CONTENT,
  STUDIO_CONCEPT_ATTRIBUTION,
} from '@/content/home';

export interface TeamStudioSectionProps {
  /** Optional overrides strictly for testing conditional governance flags. */
  virtualSamplingConfirmed?: boolean;
  studioVideoReady?: boolean;
}

export function TeamStudioSection({
  virtualSamplingConfirmed,
  studioVideoReady = MERIDIO_FLAGS.STUDIO_VIDEO_READY,
}: TeamStudioSectionProps) {
  const capabilities = getWiderTeamCapabilities(virtualSamplingConfirmed);
  const { widerTeam, studioIntro } = HOME_TEAM_STUDIO_CONTENT;

  return (
    <SectionBand id="team" surface="light" spacing="default" aria-labelledby="team-heading">
      <Container className="space-y-16 lg:space-y-20">
        {/* Part A — Collective Team Introduction + Approved Section 9 Wider-Team Capabilities */}
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          <MotionReveal className="space-y-6 lg:col-span-5">
            <Eyebrow>{HOME_TEAM_STUDIO_CONTENT.eyebrow}</Eyebrow>
            <h2
              id="team-heading"
              className="text-display-section font-medium text-[var(--text-on-light)]"
            >
              {HOME_TEAM_STUDIO_CONTENT.headingStem}{' '}
              <span className="font-editorial-italic">
                {HOME_TEAM_STUDIO_CONTENT.headingEmphasis}
              </span>
            </h2>
            <div className="space-y-4 text-body-lead text-[var(--text-on-light-muted)]">
              <p>{HOME_TEAM_STUDIO_CONTENT.paragraphOne}</p>
              <p>{HOME_TEAM_STUDIO_CONTENT.paragraphTwo}</p>
            </div>
            <div className="pt-2">
              <ButtonLink
                href={HOME_TEAM_STUDIO_CONTENT.cta.href}
                variant="outline-light"
                size="lg"
              >
                {HOME_TEAM_STUDIO_CONTENT.cta.label}
              </ButtonLink>
            </div>
          </MotionReveal>

          <MotionReveal delay={0.06} className="lg:col-span-7">
            <div className="rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)] p-6 sm:p-8">
              <div className="space-y-3 border-b border-[var(--border-light)] pb-6">
                <p className="font-mono text-xs uppercase tracking-[0.14em] text-[var(--accent-text-on-light)]">
                  Capabilities across the collection journey
                </p>
                <h3 className="text-heading-card font-semibold text-[var(--text-on-light)]">
                  {widerTeam.heading}
                </h3>
                <p className="max-w-[58ch] text-[0.9375rem] leading-relaxed text-[var(--text-on-light-muted)]">
                  {widerTeam.body}
                </p>
              </div>

              <ol className="grid grid-cols-1 divide-y divide-[var(--border-light)] sm:grid-cols-2 sm:divide-y-0">
                {capabilities.map((item, idx) => (
                  <li
                    key={item.stage}
                    className={
                      idx % 2 === 0
                        ? 'flex items-start gap-3.5 border-b border-[var(--border-light)] py-4 sm:border-r sm:pr-5'
                        : 'flex items-start gap-3.5 border-b border-[var(--border-light)] py-4 sm:pl-5'
                    }
                  >
                    <span className="mt-0.5 font-mono text-xs font-medium text-[var(--accent-text-on-light)]">
                      {item.stage}
                    </span>
                    <span className="text-sm font-medium leading-snug text-[var(--text-on-light)]">
                      {item.capability}
                    </span>
                  </li>
                ))}
              </ol>

              <p className="pt-5 font-mono text-xs leading-relaxed text-[var(--text-on-light-muted)]">
                {widerTeam.scopeNote}
              </p>
            </div>
          </MotionReveal>
        </div>

        {/* Part B — Come Into the Studio (Zero inactive play button until video is recorded) */}
        <MotionReveal delay={0.08}>
          <div className="overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-sand)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div className="space-y-4">
                  <Eyebrow>{studioIntro.eyebrow}</Eyebrow>
                  <h3 className="text-[clamp(1.625rem,2.6vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--text-on-light)]">
                    {studioIntro.headingStem}{' '}
                    <span className="font-editorial-italic">{studioIntro.headingEmphasis}</span>
                  </h3>
                  <p className="max-w-[48ch] text-base leading-relaxed text-[var(--text-on-light-muted)]">
                    {studioIntro.body}
                  </p>
                </div>

                {/* Spoken Studio Introduction Transcript / Note */}
                <blockquote className="space-y-3 border-l-2 border-[var(--accent-primary)] pl-5">
                  <p className="font-mono text-xs font-medium uppercase tracking-[0.12em] text-[var(--accent-text-on-light)]">
                    {studioIntro.videoLabel}
                  </p>
                  {studioIntro.scriptParagraphs.map((paragraph, pIdx) => (
                    <p
                      key={pIdx}
                      className="text-[0.9375rem] leading-[1.65] text-[var(--text-on-light)]"
                    >
                      {paragraph}
                    </p>
                  ))}
                </blockquote>
              </div>

              {/* Right Media Area — Genuine Craft Still Without Inactive Play Button When Video Not Ready */}
              <div className="flex flex-col justify-between border-t border-[var(--border-light)] bg-[var(--surface-elevated)] p-5 sm:p-6 lg:col-span-6 lg:border-l lg:border-t-0 lg:p-8">
                {studioVideoReady ? (
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-light)] bg-[var(--surface-dark)]">
                    {/* Captioned studio video renders here once STUDIO_VIDEO_READY === true */}
                  </div>
                ) : (
                  <figure className="flex h-full flex-col justify-between space-y-4">
                    <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-light)] bg-[var(--surface-sand)]">
                      <Image
                        src={studioIntro.stillSrc}
                        alt={studioIntro.stillAlt}
                        fill
                        sizes="(max-width: 1023px) 92vw, 44vw"
                        className="object-cover"
                      />
                    </div>
                    <figcaption className="flex flex-wrap items-center justify-between gap-2">
                      <span className="text-xs font-medium text-[var(--text-on-light)]">
                        {studioIntro.pendingVideoNote}
                      </span>
                      <span className="font-mono text-[0.6875rem] text-[var(--text-on-light-muted)]">
                        {STUDIO_CONCEPT_ATTRIBUTION}
                      </span>
                    </figcaption>
                  </figure>
                )}
              </div>
            </div>
          </div>
        </MotionReveal>
      </Container>
    </SectionBand>
  );
}
