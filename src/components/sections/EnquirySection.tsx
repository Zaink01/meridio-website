import { Check } from 'lucide-react';
import { CollectionEnquiryForm } from '@/components/enquiry/CollectionEnquiryForm';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { MotionReveal } from '@/components/ui/MotionPrimitives';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_ENQUIRY_CONTENT, type EnquiryStageValue } from '@/content/enquiry';
import type { EnquiryAdapter } from '@/lib/enquiry/types';

export interface EnquirySectionProps {
  readonly defaultStage?: EnquiryStageValue;
  readonly sourcePath?: string;
  readonly adapter?: EnquiryAdapter;
}

/**
 * Section 15 — Collection Enquiry.
 *
 * Generous closing light-ecru section pairing a warm editorial invitation
 * beside the 5-field CollectionEnquiryForm.
 */
export function EnquirySection({ defaultStage, sourcePath = '/', adapter }: EnquirySectionProps) {
  return (
    <SectionBand id="enquiry" surface="light" spacing="default" aria-labelledby="enquiry-heading">
      <Container>
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Invitation */}
          <MotionReveal className="space-y-6 lg:col-span-5">
            <Eyebrow>{HOME_ENQUIRY_CONTENT.eyebrow}</Eyebrow>
            <h2
              id="enquiry-heading"
              className="text-display-section font-medium text-[var(--text-on-light)]"
            >
              {HOME_ENQUIRY_CONTENT.headingStem}{' '}
              <span className="font-editorial-italic">{HOME_ENQUIRY_CONTENT.headingEmphasis}</span>
            </h2>
            <p className="text-body-lead max-w-[44ch] text-[var(--text-on-light-muted)]">
              {HOME_ENQUIRY_CONTENT.body}
            </p>

            <ul className="space-y-3 border-t border-[var(--border-light)] pt-6">
              {HOME_ENQUIRY_CONTENT.reassurancePoints.map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-3 text-sm leading-relaxed text-[var(--text-on-light-muted)]"
                >
                  <Check
                    aria-hidden="true"
                    strokeWidth={1.75}
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text-on-light)]"
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </MotionReveal>

          {/* Right 5-Field Collection Enquiry Form */}
          <div className="lg:col-span-7">
            <CollectionEnquiryForm
              defaultStage={defaultStage}
              sourcePath={sourcePath}
              adapter={adapter}
            />
          </div>
        </div>
      </Container>
    </SectionBand>
  );
}
