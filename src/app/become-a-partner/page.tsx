import type { Metadata } from 'next';
import { RouteFoundationPlaceholder } from '@/components/layout/RouteFoundationPlaceholder';

export const metadata: Metadata = { title: 'Become a Partner' };

export default function BecomeAPartnerPage() {
  return (
    <RouteFoundationPlaceholder
      routePath="/become-a-partner"
      pageTitle="Become a Partner"
      plannedPhase="Phase 5.4"
      summary="Separate manufacturing supplier onboarding journey (distinct from the buyer enquiry form) will be implemented in Phase 5.4."
    />
  );
}
