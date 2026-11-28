'use client';

import Link from 'next/link';
import TeamLanyardRail from '@/components/ui/team-lanyard-rail';
import { CORE_TEAM_RAIL_COPY, MERIDIO_CORE_TEAM } from '@/content/core-team';

/**
 * Interactive Core Team Lanyard Rail positioned directly above the Footer.
 *
 * Showcases the 6 core Meridio leads (Anshita, Zain, Laraib, Chayanika, Aman,
 * Sebukta) on Direction A Atelier Ecru with physics-driven swinging, pullable
 * retractable reels, horizontal sliding, and 180-degree card flipping.
 */
export function CoreTeamRailSection() {
  return (
    <TeamLanyardRail
      id="core-team-rail"
      items={MERIDIO_CORE_TEAM}
      eyebrow={CORE_TEAM_RAIL_COPY.eyebrow}
      heading={CORE_TEAM_RAIL_COPY.heading}
      caption={CORE_TEAM_RAIL_COPY.caption}
      autoplay={false}
      className="scroll-mt-20"
      action={
        <Link
          href={CORE_TEAM_RAIL_COPY.ctaHref}
          className="inline-flex items-center gap-2 rounded-full bg-[var(--surface-dark)] px-6 py-2.5 text-sm font-medium text-[var(--text-on-dark)] shadow-sm transition-colors hover:bg-[var(--accent-primary)] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[var(--accent-primary)]"
        >
          <span
            aria-hidden="true"
            className="size-1.5 rounded-full bg-[var(--accent-on-dark-text)]"
          />
          <span>{CORE_TEAM_RAIL_COPY.ctaLabel}</span>
        </Link>
      }
    />
  );
}
