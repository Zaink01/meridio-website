import type { Metadata } from 'next';
import { RouteFoundationPlaceholder } from '@/components/layout/RouteFoundationPlaceholder';

export const metadata: Metadata = { title: 'Project Story' };

export default async function WorkProjectPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;

  return (
    <RouteFoundationPlaceholder
      routePath={`/work/${slug}`}
      pageTitle="Studio Project Story"
      plannedPhase="Phase 5.1"
      summary="Individual 5-part project story layout (Brief / Direction / Design decisions / Development / What we learned) will be implemented in Phase 5.1."
    />
  );
}
