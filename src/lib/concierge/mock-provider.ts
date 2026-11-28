import {
  CONCIERGE_FALLBACK_RESPONSE,
  getConciergeKnowledgeTopics,
} from '@/content/concierge-knowledge';
import type {
  ConciergeProvider,
  ConciergeProviderRequest,
  ConciergeProviderResponse,
} from '@/lib/concierge/types';

export interface MockConciergeOptions {
  /** Simulated initial thinking latency in ms (keep fast for snappy UX/tests). */
  readonly initialDelayMs?: number;
  /** Simulated per-chunk streaming delay in ms. */
  readonly chunkDelayMs?: number;
  /** Optional hook to force an error response (for automated retry testing). */
  readonly shouldFail?: (request: ConciergeProviderRequest) => boolean;
}

function sleep(ms: number, signal?: AbortSignal): Promise<void> {
  if (ms <= 0) return Promise.resolve();
  return new Promise((resolve, reject) => {
    if (signal?.aborted) {
      reject(new DOMException('Aborted', 'AbortError'));
      return;
    }
    const timer = setTimeout(() => {
      signal?.removeEventListener('abort', onAbort);
      resolve();
    }, ms);
    const onAbort = () => {
      clearTimeout(timer);
      reject(new DOMException('Aborted', 'AbortError'));
    };
    signal?.addEventListener('abort', onAbort, { once: true });
  });
}

function matchApprovedKnowledge(request: ConciergeProviderRequest): ConciergeProviderResponse {
  const normalized = request.prompt.toLowerCase();
  const topics = getConciergeKnowledgeTopics();

  let bestScore = 0;
  let bestTopic: (typeof topics)[number] | undefined;

  for (const topic of topics) {
    let score = 0;
    for (const keyword of topic.keywords) {
      if (normalized.includes(keyword)) {
        score += keyword.includes(' ') ? 3 : 1;
      }
    }
    if (score > bestScore) {
      bestScore = score;
      bestTopic = topic;
    }
  }

  if (bestTopic && bestScore > 0) {
    return {
      text: bestTopic.answer,
      followUps: bestTopic.followUps,
      deepLink: bestTopic.deepLink,
    };
  }

  return {
    text: CONCIERGE_FALLBACK_RESPONSE.text,
    followUps: CONCIERGE_FALLBACK_RESPONSE.followUps,
    deepLink: CONCIERGE_FALLBACK_RESPONSE.deepLink,
  };
}

/**
 * Controlled local simulation provider for Phases 3–6.
 * Zero external network calls, zero API keys, zero persistence.
 */
export function createMockConciergeProvider(options: MockConciergeOptions = {}): ConciergeProvider {
  const { initialDelayMs = 260, chunkDelayMs = 18, shouldFail } = options;

  return {
    mode: 'mock',
    async streamReply(request, onChunk) {
      const reducedMotion =
        typeof window !== 'undefined' &&
        typeof window.matchMedia === 'function' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      await sleep(reducedMotion ? 80 : initialDelayMs, request.signal);

      if (shouldFail?.(request)) {
        throw new Error('Simulated studio desk connection error.');
      }

      const matched = matchApprovedKnowledge(request);

      if (reducedMotion || chunkDelayMs <= 0) {
        onChunk(matched.text);
        return matched;
      }

      const words = matched.text.split(' ');
      let accumulated = '';
      for (let idx = 0; idx < words.length; idx += 3) {
        const slice = words.slice(idx, idx + 3).join(' ');
        accumulated = accumulated ? `${accumulated} ${slice}` : slice;
        onChunk(accumulated);
        await sleep(chunkDelayMs, request.signal);
      }

      return matched;
    },
  };
}
