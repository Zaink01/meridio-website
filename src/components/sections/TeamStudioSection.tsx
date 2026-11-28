import Image from 'next/image';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { MERIDIO_FLAGS } from '@/content/flags';
import { HOME_TEAM_STUDIO_CONTENT, STUDIO_CONCEPT_ATTRIBUTION } from '@/content/home';

export interface TeamStudioSectionProps {
  /** Optional override strictly for testing conditional governance flags. */
  studioVideoReady?: boolean;
}

export function TeamStudioSection({
  studioVideoReady = MERIDIO_FLAGS.STUDIO_VIDEO_READY,
}: TeamStudioSectionProps) {
  const { studioIntro } = HOME_TEAM_STUDIO_CONTENT;

  return (
    <SectionBand id="team" surface="light" spacing="default" aria-labelledby="team-heading">
      <Container>
        {/* Come Into the Studio (Zero inactive play button until video is recorded) */}
        <MotionReveal>
          <div className="overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-sand)]">
            <div className="grid grid-cols-1 lg:grid-cols-12">
              <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:col-span-6 lg:p-10">
                <div className="space-y-4">
                  <Eyebrow>{studioIntro.eyebrow}</Eyebrow>
                  <h2
                    id="team-heading"
                    className="text-[clamp(1.625rem,2.6vw,2.25rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[var(--text-on-light)]"
                  >
                    {studioIntro.headingStem}{' '}
                    <span className="font-editorial-italic">{studioIntro.headingEmphasis}</span>
                  </h2>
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
