import type { Metadata } from 'next';
import { RouteFoundationPlaceholder } from '@/components/layout/RouteFoundationPlaceholder';

export const metadata: Metadata = { title: 'About Us' };

export default function AboutPage() {
  return (
    <RouteFoundationPlaceholder
      routePath="/about"
      pageTitle="About Us"
      plannedPhase="Phase 5.2"
      summary="Meridio’s approach, collective roles, and collaboration model will be implemented in Phase 5.2."
    />
  );
}
