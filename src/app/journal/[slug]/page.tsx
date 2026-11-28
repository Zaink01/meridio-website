import type { Metadata } from 'next';
import { RouteFoundationPlaceholder } from '@/components/layout/RouteFoundationPlaceholder';

export const metadata: Metadata = { title: 'Journal Article' };

export default async function JournalArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;

  return (
    <RouteFoundationPlaceholder
      routePath={`/journal/${slug}`}
      pageTitle="Journal Article"
      plannedPhase="Phase 5.3"
      summary="Individual MDX article layout will be implemented in Phase 5.3."
    />
  );
}
