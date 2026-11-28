import type { Metadata } from 'next';
import { RouteFoundationPlaceholder } from '@/components/layout/RouteFoundationPlaceholder';

export const metadata: Metadata = { title: 'Journal' };

export default function JournalPage() {
  return (
    <RouteFoundationPlaceholder
      routePath="/journal"
      pageTitle="Journal"
      plannedPhase="Phase 5.3"
      summary="MDX-backed Journal for market notes, design & development, and sourcing & production insights will be implemented in Phase 5.3 (published only with finished articles)."
    />
  );
}
