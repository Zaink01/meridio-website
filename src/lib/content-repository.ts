/**
 * Content Repository Abstraction (Typed TS + Local MDX Foundation).
 *
 * Isolates file-based MDX loading behind a clean async interface so Journal,
 * Our Work, and Free Resources can migrate to a headless CMS (e.g., Keystatic
 * or Sanity) post-launch without refactoring UI components.
 */

export type JournalCategory = 'Market notes' | 'Design & development' | 'Sourcing & production';

export interface WorkProjectSummary {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly tags: readonly string[];
  readonly isStudioConcept: boolean;
  readonly published: boolean;
}

export interface JournalArticleSummary {
  readonly slug: string;
  readonly title: string;
  readonly date: string;
  readonly category: JournalCategory;
  readonly excerpt: string;
  readonly published: boolean;
}

export interface FreeResourceSummary {
  readonly slug: string;
  readonly title: string;
  readonly summary: string;
  readonly formatLabel: string;
  readonly downloadHref?: string;
  readonly published: boolean;
}

export interface ContentRepository {
  getPublishedWorkProjects(): Promise<readonly WorkProjectSummary[]>;
  getPublishedJournalArticles(): Promise<readonly JournalArticleSummary[]>;
  getPublishedFreeResources(): Promise<readonly FreeResourceSummary[]>;
}

/**
 * Default launch repository (Phase 2 foundation — returns empty arrays until
 * genuine cleared MDX entries are added in Phase 5).
 */
export const localMdxContentRepository: ContentRepository = {
  async getPublishedWorkProjects() {
    return [];
  },
  async getPublishedJournalArticles() {
    return [];
  },
  async getPublishedFreeResources() {
    return [];
  },
};
