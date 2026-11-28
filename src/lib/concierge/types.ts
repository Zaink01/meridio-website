/**
 * Modular AI Concierge Domain Contracts.
 *
 * Keeps UI, session state, page context, approved knowledge, and provider
 * execution cleanly separated so Phase 7 live LLM integration swaps only
 * the ConciergeProvider implementation behind /api/concierge.
 */

export type ConciergePageContextKey = 'home' | 'launch' | 'grow' | 'scale';

export interface ConciergeDeepLink {
  readonly label: string;
  readonly href: string;
}

export interface ConciergeMessage {
  readonly id: string;
  readonly role: 'user' | 'assistant';
  readonly content: string;
  readonly isStreaming?: boolean;
  readonly followUps?: readonly string[];
  readonly deepLink?: ConciergeDeepLink;
}

export interface ConciergePageConfig {
  readonly contextKey: ConciergePageContextKey;
  readonly eyebrow: string;
  readonly headingStem: string;
  readonly headingEmphasis: string;
  readonly subtitle: string;
  readonly placeholder: string;
  readonly starterPrompts: readonly string[];
}

export interface ConciergeProviderRequest {
  readonly contextKey: ConciergePageContextKey;
  readonly prompt: string;
  readonly history: readonly ConciergeMessage[];
  readonly signal?: AbortSignal;
}

export interface ConciergeProviderResponse {
  readonly text: string;
  readonly followUps: readonly string[];
  readonly deepLink?: ConciergeDeepLink;
}

export interface ConciergeProvider {
  readonly mode: 'mock' | 'live';
  streamReply(
    request: ConciergeProviderRequest,
    onChunk: (partialText: string) => void
  ): Promise<ConciergeProviderResponse>;
}
