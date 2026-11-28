'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { createMockConciergeProvider } from '@/lib/concierge/mock-provider';
import type {
  ConciergeMessage,
  ConciergePageContextKey,
  ConciergeProvider,
} from '@/lib/concierge/types';

export type ConciergeStatus = 'idle' | 'loading' | 'streaming' | 'error';

export interface UseConciergeOptions {
  readonly contextKey: ConciergePageContextKey;
  readonly provider?: ConciergeProvider;
}

const defaultMockProvider = createMockConciergeProvider();

export function useConcierge({ contextKey, provider }: UseConciergeOptions) {
  const activeProvider = provider ?? defaultMockProvider;
  const [messages, setMessages] = useState<ConciergeMessage[]>([]);
  const [status, setStatus] = useState<ConciergeStatus>('idle');
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [failedPrompt, setFailedPrompt] = useState<string | null>(null);
  const abortControllerRef = useRef<AbortController | null>(null);
  const messagesRef = useRef<ConciergeMessage[]>([]);

  useEffect(() => {
    messagesRef.current = messages;
  }, [messages]);

  useEffect(() => {
    return () => {
      abortControllerRef.current?.abort();
    };
  }, []);

  const stopGeneration = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setMessages((prev) =>
      prev.map((msg) => (msg.isStreaming ? { ...msg, isStreaming: false } : msg))
    );
    setStatus('idle');
  }, []);

  const clearConversation = useCallback(() => {
    abortControllerRef.current?.abort();
    abortControllerRef.current = null;
    setMessages([]);
    setStatus('idle');
    setErrorMessage(null);
    setFailedPrompt(null);
  }, []);

  const sendMessage = useCallback(
    async (rawPrompt: string) => {
      const prompt = rawPrompt.trim();
      if (!prompt || status === 'loading' || status === 'streaming') {
        return;
      }

      abortControllerRef.current?.abort();
      const controller = new AbortController();
      abortControllerRef.current = controller;

      const timestamp = Date.now();
      const userMsg: ConciergeMessage = {
        id: `user-${timestamp}`,
        role: 'user',
        content: prompt,
      };
      const assistantId = `assistant-${timestamp}`;
      const historyBefore = messagesRef.current;

      setErrorMessage(null);
      setFailedPrompt(null);
      setMessages((prev) => [...prev, userMsg]);
      setStatus('loading');

      try {
        let hasStartedStream = false;

        const response = await activeProvider.streamReply(
          {
            contextKey,
            prompt,
            history: historyBefore,
            signal: controller.signal,
          },
          (partialText) => {
            if (controller.signal.aborted) return;
            if (!hasStartedStream) {
              hasStartedStream = true;
              setStatus('streaming');
              setMessages((prev) => [
                ...prev,
                {
                  id: assistantId,
                  role: 'assistant',
                  content: partialText,
                  isStreaming: true,
                },
              ]);
            } else {
              setMessages((prev) =>
                prev.map((msg) => (msg.id === assistantId ? { ...msg, content: partialText } : msg))
              );
            }
          }
        );

        if (controller.signal.aborted) return;

        setMessages((prev) => {
          const exists = prev.some((msg) => msg.id === assistantId);
          if (!exists) {
            return [
              ...prev,
              {
                id: assistantId,
                role: 'assistant',
                content: response.text,
                isStreaming: false,
                followUps: response.followUps,
                deepLink: response.deepLink,
              },
            ];
          }
          return prev.map((msg) =>
            msg.id === assistantId
              ? {
                  ...msg,
                  content: response.text,
                  isStreaming: false,
                  followUps: response.followUps,
                  deepLink: response.deepLink,
                }
              : msg
          );
        });
        setStatus('idle');
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
        setStatus('error');
        setFailedPrompt(prompt);
        setErrorMessage('We couldn’t reach the studio desk right now. Please try again.');
      } finally {
        if (abortControllerRef.current === controller) {
          abortControllerRef.current = null;
        }
      }
    },
    [activeProvider, contextKey, status]
  );

  const retryLast = useCallback(async () => {
    if (!failedPrompt) return;
    const promptToRetry = failedPrompt;
    // Remove the unanswered user message before retrying so history stays clean
    setMessages((prev) => {
      const last = prev[prev.length - 1];
      if (last?.role === 'user' && last.content === promptToRetry) {
        return prev.slice(0, -1);
      }
      return prev;
    });
    setFailedPrompt(null);
    setErrorMessage(null);
    await sendMessage(promptToRetry);
  }, [failedPrompt, sendMessage]);

  return {
    mode: activeProvider.mode,
    messages,
    status,
    errorMessage,
    failedPrompt,
    sendMessage,
    retryLast,
    stopGeneration,
    clearConversation,
  };
}
