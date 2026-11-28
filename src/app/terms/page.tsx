import type { Metadata } from 'next';
import { RouteFoundationPlaceholder } from '@/components/layout/RouteFoundationPlaceholder';

export const metadata: Metadata = { title: 'Terms' };

export default function TermsPage() {
  return (
    <RouteFoundationPlaceholder
      routePath="/terms"
      pageTitle="Terms"
      plannedPhase="Phase 5.4"
      summary="Terms page foundation awaiting approved commercial and legal copy before public launch."
    />
  );
}
