import type { Metadata } from 'next';
import { RouteFoundationPlaceholder } from '@/components/layout/RouteFoundationPlaceholder';

export const metadata: Metadata = { title: 'Our Work' };

export default function WorkIndexPage() {
  return (
    <RouteFoundationPlaceholder
      routePath="/work"
      pageTitle="Our Work — Studio Projects & Artefacts"
      plannedPhase="Phase 5.1"
      summary="MDX-backed studio work index showcasing cleared projects and clearly labelled studio concepts will be implemented in Phase 5.1."
    />
  );
}
