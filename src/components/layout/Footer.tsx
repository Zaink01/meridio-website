'use client';

import * as RadixAccordion from '@radix-ui/react-accordion';
import Link from 'next/link';
import { ChevronDown } from 'lucide-react';
import { MeridioWordmark } from '@/components/brand/MeridioBrand';
import { ButtonLink } from '@/components/ui/Button';
import { Container } from '@/components/ui/Container';
import { ACTIVE_SOCIAL_LINKS, FOOTER_COLUMNS, FOOTER_CONTENT } from '@/content/navigation';

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-[var(--surface-dark)] text-[var(--text-on-dark)]">
      {/* Pre-Footer Brand Promise & Enquiry Action */}
      <div className="border-b border-[var(--border-dark)] py-[clamp(4rem,7vw,6.5rem)]">
        <Container>
          <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
            <div className="max-w-2xl space-y-4">
              <h2 className="text-display-section font-medium text-[var(--text-on-dark)]">
                Let’s give your collection <span className="font-editorial-italic">a team.</span>
              </h2>
              <p className="text-body-lead text-[var(--text-on-dark-muted)]">
                {FOOTER_CONTENT.body}
              </p>
            </div>
            <div className="w-full sm:w-auto">
              <ButtonLink
                href={FOOTER_CONTENT.ctaHref}
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                {FOOTER_CONTENT.ctaLabel}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </div>

      {/* Grouped Directory Links — Desktop 4-Column Grid */}
      <div className="py-12 md:py-16">
        <Container>
          <nav
            aria-label="Footer navigation"
            className="hidden grid-cols-2 gap-10 md:grid lg:grid-cols-4"
          >
            {FOOTER_COLUMNS.map((column) => (
              <div key={column.id} className="space-y-4">
                <h3 className="font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-on-dark-muted)]">
                  {column.heading}
                </h3>
                <ul className="space-y-2.5">
                  {column.links.map((link) => (
                    <li key={link.href}>
                      <Link
                        href={link.href}
                        className="inline-flex min-h-[2rem] items-center text-[0.9375rem] text-[var(--text-on-dark)]/85 transition-colors hover:text-[var(--text-on-dark)] hover:underline underline-offset-4"
                      >
                        {link.label}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>

          {/* Mobile Collapsible Footer Accordions */}
          <nav aria-label="Footer navigation mobile" className="md:hidden">
            <RadixAccordion.Root
              type="multiple"
              className="divide-y divide-[var(--border-dark)] border-b border-t border-[var(--border-dark)]"
            >
              {FOOTER_COLUMNS.map((column) => (
                <RadixAccordion.Item key={column.id} value={column.id}>
                  <RadixAccordion.Header>
                    <RadixAccordion.Trigger className="group flex min-h-[3.25rem] w-full cursor-pointer items-center justify-between py-3 text-left font-mono text-xs font-medium uppercase tracking-[0.14em] text-[var(--text-on-dark-muted)]">
                      <span>{column.heading}</span>
                      <ChevronDown
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className="h-4 w-4 transition-transform duration-200 group-data-[state=open]:rotate-180 motion-reduce:transition-none"
                      />
                    </RadixAccordion.Trigger>
                  </RadixAccordion.Header>
                  <RadixAccordion.Content className="overflow-hidden">
                    <ul className="space-y-2 pb-4 pt-1">
                      {column.links.map((link) => (
                        <li key={link.href}>
                          <Link
                            href={link.href}
                            className="inline-flex min-h-[2.5rem] items-center text-[0.9375rem] text-[var(--text-on-dark)]/85 transition-colors hover:text-[var(--text-on-dark)]"
                          >
                            {link.label}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </RadixAccordion.Content>
                </RadixAccordion.Item>
              ))}
            </RadixAccordion.Root>
          </nav>
        </Container>
      </div>

      {/* Bottom Legal Bar & Active Social Accounts Only */}
      <div className="border-t border-[var(--border-dark)] py-6">
        <Container className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <Link href="/" aria-label="Meridio home" className="inline-flex items-center">
              <MeridioWordmark tone="light" size="sm" />
            </Link>
            <p className="text-sm text-[var(--text-on-dark-muted)]">
              © {currentYear} {FOOTER_CONTENT.legalEntity}
            </p>
          </div>

          {ACTIVE_SOCIAL_LINKS.length > 0 ? (
            <ul className="flex items-center gap-4">
              {ACTIVE_SOCIAL_LINKS.map((social) => (
                <li key={social.href}>
                  <a
                    href={social.href}
                    target="_blank"
                    rel="noreferrer"
                    className="text-sm text-[var(--text-on-dark-muted)] transition-colors hover:text-[var(--text-on-dark)]"
                  >
                    {social.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : null}
        </Container>
      </div>
    </footer>
  );
}
