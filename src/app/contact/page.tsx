import type { Metadata } from 'next';
import { RouteFoundationPlaceholder } from '@/components/layout/RouteFoundationPlaceholder';

export const metadata: Metadata = { title: 'Contact' };

export default function ContactPage() {
  return (
    <RouteFoundationPlaceholder
      routePath="/contact"
      pageTitle="Collection Enquiry"
      plannedPhase="Phase 5.3"
      summary="Dedicated buyer collection enquiry page using the approved 5-field form (with mock submission until Phase 8 Zoho integration) will be implemented in Phase 5.3."
    />
  );
}
