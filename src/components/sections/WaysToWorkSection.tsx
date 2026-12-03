'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import { Container } from '@/components/ui/Container';
import { SectionBand } from '@/components/ui/SectionBand';
import { HOME_WAYS_TO_WORK_CONTENT } from '@/content/home';

const cardSurfaces = ['bg-[#e8f0fc]', 'bg-[#cff3ed]', 'bg-[#f7ead7]'] as const;

export function WaysToWorkSection() {
  const reducedMotion = useReducedMotion();

  return (
    <SectionBand
      id="ways-to-work"
      surface="light"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="ways-to-work-heading"
    >
      <Container className="space-y-10 lg:space-y-14">
        <motion.h2
          id="ways-to-work-heading"
          initial={reducedMotion ? false : { y: -24, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true, amount: 0.5 }}
          transition={{ duration: reducedMotion ? 0 : 0.7, ease: 'easeInOut' }}
          className="mx-auto max-w-3xl text-center text-3xl leading-[1.12] font-medium tracking-[-0.04em] text-[var(--text-on-light)] sm:text-5xl"
        >
          {HOME_WAYS_TO_WORK_CONTENT.heading}
        </motion.h2>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
          {HOME_WAYS_TO_WORK_CONTENT.stages.map((stage, index) => (
            <motion.article
              key={stage.id}
              initial={reducedMotion ? false : { opacity: 0, y: 80 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{
                delay: reducedMotion ? 0 : index * 0.18,
                duration: reducedMotion ? 0 : 0.65,
                ease: 'easeInOut',
              }}
              className={`flex h-full min-h-[380px] flex-col justify-between rounded-[1.5rem] border border-black/[0.07] p-7 shadow-[0_2px_8px_rgba(20,28,36,0.07)] sm:min-h-[430px] sm:p-9 ${cardSurfaces[index]}`}
            >
              <div>
                <h3 className="inline-flex min-h-8 items-center rounded-lg bg-[var(--text-on-light)] px-4 py-1 text-sm font-medium text-white shadow-[0_2px_4px_rgba(20,28,36,0.12)]">
                  {stage.name}
                </h3>
                <p className="mt-9 max-w-[18ch] text-[clamp(1.65rem,2.2vw,2.15rem)] leading-[1.15] font-semibold tracking-[-0.035em] text-[var(--text-on-light)]">
                  {stage.headline}
                </p>
                <p className="mt-5 max-w-[32ch] text-base leading-[1.55] text-[var(--text-body)]">
                  {stage.body}
                </p>
              </div>

              <Link
                href={stage.href}
                className="group relative mt-10 inline-flex h-12 w-fit max-w-full items-center overflow-hidden rounded-full bg-white py-1 pr-14 pl-6 text-sm font-semibold text-[var(--text-on-light)] shadow-[0_2px_5px_rgba(20,28,36,0.09)] transition-[padding,box-shadow] duration-500 ease-in-out hover:pr-6 hover:pl-14 hover:shadow-[0_5px_16px_rgba(20,28,36,0.14)] focus-visible:pr-6 focus-visible:pl-14 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-on-light)]"
              >
                <span className="relative z-10 whitespace-nowrap">{stage.ctaLabel}</span>
                <span className="absolute right-1 flex h-10 w-10 items-center justify-center rounded-full bg-[var(--text-on-light)] text-white transition-[right,transform] duration-500 ease-in-out group-hover:right-[calc(100%-44px)] group-hover:rotate-45 group-focus-visible:right-[calc(100%-44px)] group-focus-visible:rotate-45">
                  <ArrowUpRight aria-hidden="true" size={17} strokeWidth={1.8} />
                </span>
              </Link>
            </motion.article>
          ))}
        </div>

        <div className="text-center">
          <Link
            href={HOME_WAYS_TO_WORK_CONTENT.helpPrompt.href}
            className="inline-flex rounded-full border border-[var(--border-light)] px-6 py-3 text-sm font-medium text-[var(--text-on-light)] transition-colors duration-300 hover:bg-[var(--surface-sand)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[var(--text-on-light)]"
          >
            {HOME_WAYS_TO_WORK_CONTENT.helpPrompt.label}
          </Link>
        </div>
      </Container>
    </SectionBand>
  );
}
