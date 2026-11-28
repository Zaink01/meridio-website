import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { MERIDIO_FLAGS } from '@/content/flags';
import {
  HOME_RESOURCES_PREVIEW_CONTENT,
  PUBLISHED_RESOURCE_PREVIEWS,
  type ResourcePreviewItem,
} from '@/content/resources';

export interface ResourcesPreviewSectionProps {
  /** Optional overrides strictly for testing or future content hydration. */
  resourcesReady?: boolean;
  items?: readonly ResourcePreviewItem[];
}

/**
 * Section 13 — Resources Preview.
 *
 * Strictly governed by MERIDIO_FLAGS.RESOURCES_READY and real published items.
 * When RESOURCES_READY is false or no genuine approved content exists, omits
 * the homepage preview completely without rendering placeholder downloads or
 * fabricated articles.
 */
export function ResourcesPreviewSection({
  resourcesReady = MERIDIO_FLAGS.RESOURCES_READY,
  items = PUBLISHED_RESOURCE_PREVIEWS,
}: ResourcesPreviewSectionProps) {
  if (!resourcesReady || items.length === 0) {
    return null;
  }

  return (
    <SectionBand
      id="resources-preview"
      surface="light"
      spacing="default"
      hairlineTop
      aria-labelledby="resources-preview-heading"
    >
      <Container className="space-y-12">
        <MotionReveal className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-3xl space-y-4">
            <Eyebrow>{HOME_RESOURCES_PREVIEW_CONTENT.eyebrow}</Eyebrow>
            <h2
              id="resources-preview-heading"
              className="text-display-section font-medium text-[var(--text-on-light)]"
            >
              {HOME_RESOURCES_PREVIEW_CONTENT.headingStem}{' '}
              <span className="font-editorial-italic">
                {HOME_RESOURCES_PREVIEW_CONTENT.headingEmphasis}
              </span>
            </h2>
            <p className="text-body-lead max-w-[56ch] text-[var(--text-on-light-muted)]">
              {HOME_RESOURCES_PREVIEW_CONTENT.body}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
            <ButtonLink
              href={HOME_RESOURCES_PREVIEW_CONTENT.links.journal.href}
              variant="link-light"
              className="text-[0.9375rem]"
            >
              {HOME_RESOURCES_PREVIEW_CONTENT.links.journal.label}
            </ButtonLink>
            <ButtonLink
              href={HOME_RESOURCES_PREVIEW_CONTENT.links.resources.href}
              variant="link-light"
              className="text-[0.9375rem]"
            >
              {HOME_RESOURCES_PREVIEW_CONTENT.links.resources.label}
            </ButtonLink>
          </div>
        </MotionReveal>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.id}
              href={item.href}
              className="group flex h-full flex-col justify-between gap-6 rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)] p-6 transition-colors hover:border-[var(--accent-primary)]"
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3 font-mono text-[0.75rem] text-[var(--text-on-light-muted)]">
                  <span className="uppercase tracking-[0.1em] text-[var(--accent-text-on-light)]">
                    {item.category}
                  </span>
                  <time dateTime={item.date}>{item.date}</time>
                </div>
                <h3 className="text-heading-card font-semibold text-[var(--text-on-light)]">
                  {item.title}
                </h3>
                <p className="text-sm leading-relaxed text-[var(--text-on-light-muted)]">
                  {item.interpretation}
                </p>
              </div>

              <div className="flex items-center justify-between border-t border-[var(--border-light)] pt-4">
                <span className="font-mono text-xs uppercase tracking-[0.08em] text-[var(--text-on-light-muted)]">
                  {item.kind}
                </span>
                <ArrowUpRight
                  aria-hidden="true"
                  strokeWidth={1.5}
                  className="h-4 w-4 text-[var(--text-on-light-muted)] transition-colors group-hover:text-[var(--accent-text-on-light)]"
                />
              </div>
            </Link>
          ))}
        </div>

        <p className="max-w-[60ch] text-sm text-[var(--text-on-light-muted)]">
          {HOME_RESOURCES_PREVIEW_CONTENT.supportingLine}
        </p>
      </Container>
    </SectionBand>
  );
}
