import type { Metadata } from 'next';
import { RouteFoundationPlaceholder } from '@/components/layout/RouteFoundationPlaceholder';

export const metadata: Metadata = { title: 'Free Resources' };

export default function ResourcesPage() {
  return (
    <RouteFoundationPlaceholder
      routePath="/resources"
      pageTitle="Free Resources"
      plannedPhase="Phase 5.3"
      summary="Practical guides and working templates will be implemented in Phase 5.3 and published only when finished files are ready."
    />
  );
}
