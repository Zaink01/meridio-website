import { MeridioMonogram, MeridioWordmark } from '@/components/brand/MeridioBrand';
import { AccordionList, type AccordionEntry } from '@/components/ui/Accordion';
import { Button, ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { FormField, TextInput } from '@/components/ui/FormFields';
import { SectionBand } from '@/components/ui/SectionBand';
import { TagChip } from '@/components/ui/TagChip';
import { MERIDIO_FLAGS } from '@/content/flags';
import { MERIDIO_DIRECTION_A_PALETTE } from '@/styles/palette';

const TOKEN_SWATCHES = [
  { name: 'Atelier Ecru', token: '--surface-light', hex: MERIDIO_DIRECTION_A_PALETTE.surfaceLight },
  { name: 'Pattern Paper', token: '--surface-sand', hex: MERIDIO_DIRECTION_A_PALETTE.surfaceSand },
  {
    name: 'Deep Ink Charcoal',
    token: '--surface-dark',
    hex: MERIDIO_DIRECTION_A_PALETTE.surfaceDark,
  },
  {
    name: 'Warm Umber',
    token: '--surface-dark-elevated',
    hex: MERIDIO_DIRECTION_A_PALETTE.surfaceDarkElevated,
  },
  {
    name: 'Kiln Terracotta',
    token: '--accent-primary',
    hex: MERIDIO_DIRECTION_A_PALETTE.accentPrimary,
  },
  { name: 'Terracotta Blush', token: '--accent-tint', hex: MERIDIO_DIRECTION_A_PALETTE.accentTint },
] as const;

const FOUNDATION_ACCORDION_PREVIEW: readonly AccordionEntry[] = [
  {
    id: 'foundation-scope',
    question: 'Why is this page a Phase 2 foundation preview?',
    answer:
      'Phase 2 establishes the Next.js App Router scaffold, approved Direction A design tokens, accessible UI primitives, sticky header, mobile drawer, and footer. Homepage sections 01–16 and the embedded Section 08b AI Concierge begin only after Phase 3 is authorized.',
  },
  {
    id: 'foundation-wordmark',
    question: 'How is the temporary MERIDIO wordmark replaced later?',
    answer:
      'Both the tracked serif wordmark and the circular M studio monogram live in src/components/brand/MeridioBrand.tsx. Swapping in final approved SVG assets updates every header, footer, mobile drawer, and concierge reference automatically.',
  },
];

export default function Phase2FoundationPreviewPage() {
  return (
    <>
      {/* Dark Band — Direction A Surface & Typography Proof (immediate opacity:1 for LCP) */}
      <SectionBand surface="dark" spacing="default" hairlineBottom>
        <Container>
          <div className="max-w-4xl space-y-6">
            <Eyebrow tone="on-dark">PHASE 2 FOUNDATION · DIRECTION A DESIGN SYSTEM</Eyebrow>
            <h1 className="text-display-hero font-medium text-[var(--text-on-dark)]">
              Meridio design system &amp;{' '}
              <span className="font-editorial-italic">component foundation.</span>
            </h1>
            <p className="text-body-lead max-w-[58ch] text-[var(--text-on-dark-muted)]">
              Verified Direction A tokens (Atelier Ecru, Deep Ink Charcoal, Editorial Terracotta),
              Newsreader + Plus Jakarta Sans + IBM Plex Mono typography, accessible primitives,
              sticky header, mobile drawer, and footer. Homepage sections begin in Phase 3.
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <ButtonLink href="/contact" variant="primary" size="lg">
                Primary Terracotta Action
              </ButtonLink>
              <ButtonLink href="/launch" variant="outline-dark" size="lg">
                Inspect Launch Route Stub
              </ButtonLink>
              <ButtonLink href="/grow" variant="link-dark">
                Inline text link
              </ButtonLink>
            </div>
          </div>
        </Container>
      </SectionBand>

      {/* Light Band — Color Tokens & Brand Swap Point */}
      <SectionBand surface="light" spacing="default" hairlineBottom>
        <Container className="space-y-12">
          <div className="grid gap-8 lg:grid-cols-12 lg:items-end">
            <div className="space-y-3 lg:col-span-7">
              <Eyebrow>COLOR TOKENS &amp; BRAND SWAP POINT</Eyebrow>
              <h2 className="text-display-section font-medium text-[var(--text-on-light)]">
                Atelier Ecru, Deep Ink &amp;{' '}
                <span className="font-editorial-italic">Kiln Terracotta.</span>
              </h2>
            </div>
            <div className="flex flex-wrap items-center gap-5 rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)] p-5 lg:col-span-5">
              <div className="space-y-1">
                <span className="block font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--text-on-light-muted)]">
                  Temporary Wordmark
                </span>
                <MeridioWordmark tone="dark" size="lg" />
              </div>
              <div
                className="hidden h-8 w-px bg-[var(--border-light)] sm:block"
                aria-hidden="true"
              />
              <div className="flex items-center gap-3">
                <MeridioMonogram tone="dark" size="md" />
                <span className="font-mono text-xs text-[var(--text-on-light-muted)]">
                  Concierge Monogram
                </span>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-6">
            {TOKEN_SWATCHES.map((swatch) => (
              <div
                key={swatch.token}
                className="overflow-hidden rounded-[var(--radius-artifact)] border border-[var(--border-light)] bg-[var(--surface-elevated)]"
              >
                <div
                  className="h-24 w-full border-b border-[var(--border-light)]"
                  style={{ backgroundColor: swatch.hex }}
                />
                <div className="space-y-1 p-3">
                  <p className="text-sm font-semibold text-[var(--text-on-light)]">{swatch.name}</p>
                  <p className="font-mono text-xs text-[var(--text-on-light-muted)]">
                    {swatch.hex}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </Container>
      </SectionBand>

      {/* Sand Band — Interactive Primitives & Governance Flags */}
      <SectionBand surface="sand" spacing="default" hairlineBottom>
        <Container className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-3">
              <Eyebrow>REUSABLE UI PRIMITIVES</Eyebrow>
              <h2 className="text-heading-card font-semibold text-[var(--text-on-light)]">
                Buttons, chips, form inputs &amp; accessible accordions
              </h2>
            </div>

            <div className="flex flex-wrap gap-3">
              <Button variant="primary">Primary</Button>
              <Button variant="secondary-light">Secondary Ink</Button>
              <Button variant="outline-light">Outline</Button>
            </div>

            <div className="flex flex-wrap gap-2">
              <TagChip tone="on-light">Market intelligence</TagChip>
              <TagChip tone="accent">Meridio team · 10/10</TagChip>
              <TagChip tone="on-light">
                Studio concept — independently developed by Meridio.
              </TagChip>
            </div>

            <div className="max-w-md">
              <FormField id="preview-input" label="Sample labelled input primitive" optional>
                <TextInput id="preview-input" placeholder="Accessible focus state & 48px target" />
              </FormField>
            </div>
          </div>

          <div className="space-y-8 lg:col-span-6">
            <div className="space-y-3">
              <Eyebrow>ACCORDION &amp; GOVERNANCE FLAGS</Eyebrow>
              <AccordionList items={FOUNDATION_ACCORDION_PREVIEW} tone="on-light" />
            </div>

            <div className="rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)] p-5">
              <p className="font-mono text-xs uppercase tracking-[0.12em] text-[var(--text-on-light-muted)]">
                Active Governance Flags (All Deferred Gates Locked)
              </p>
              <dl className="mt-3 grid grid-cols-1 gap-2 text-sm sm:grid-cols-2">
                {Object.entries(MERIDIO_FLAGS).map(([key, value]) => (
                  <div
                    key={key}
                    className="flex items-center justify-between gap-2 border-b border-[var(--border-light)]/70 py-1.5"
                  >
                    <dt className="font-mono text-xs text-[var(--text-on-light-muted)]">{key}</dt>
                    <dd className="font-mono text-xs font-medium text-[var(--text-on-light)]">
                      {String(value)}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </Container>
      </SectionBand>
    </>
  );
}
