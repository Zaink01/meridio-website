'use client';

import { useEffect, useRef, useState, type FormEvent, type KeyboardEvent } from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUp, RotateCcw, Square } from 'lucide-react';
import { MeridioMonogram } from '@/components/brand/MeridioBrand';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionBand } from '@/components/ui/SectionBand';
import { TagChip } from '@/components/ui/TagChip';
import { CONCIERGE_DISCLOSURE, CONCIERGE_PAGE_CONFIGS } from '@/content/concierge-knowledge';
import { useConcierge } from '@/lib/concierge/use-concierge';
import type { ConciergePageContextKey, ConciergeProvider } from '@/lib/concierge/types';
import { cn } from '@/lib/cn';

export interface ConciergeSectionProps {
  readonly contextKey?: ConciergePageContextKey;
  /** Optional provider injection for testing error/retry or Phase 7 live swap. */
  readonly provider?: ConciergeProvider;
}

/**
 * Section 08b — Embedded LLM-Style AI Concierge ("Studio Concierge").
 *
 * Strictly integrated into the normal page flow between Working Standards (08)
 * and How It Works (09). Zero floating launcher, zero popup window, zero human
 * receptionist avatar, zero scroll hijacking.
 */
export function ConciergeSection({ contextKey = 'home', provider }: ConciergeSectionProps) {
  const config = CONCIERGE_PAGE_CONFIGS[contextKey];
  const {
    mode,
    messages,
    status,
    errorMessage,
    failedPrompt,
    sendMessage,
    retryLast,
    stopGeneration,
    clearConversation,
  } = useConcierge({ contextKey, provider });

  const [inputValue, setInputValue] = useState('');
  const threadRef = useRef<HTMLDivElement | null>(null);
  const inputRef = useRef<HTMLTextAreaElement | null>(null);

  const isBusy = status === 'loading' || status === 'streaming';
  const hasMessages = messages.length > 0;

  useEffect(() => {
    const thread = threadRef.current;
    if (!thread || !hasMessages) return;
    thread.scrollTop = thread.scrollHeight;
  }, [messages, status, hasMessages]);

  const handleSubmit = (event?: FormEvent) => {
    event?.preventDefault();
    if (!inputValue.trim() || isBusy) return;
    const prompt = inputValue;
    setInputValue('');
    void sendMessage(prompt);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLTextAreaElement>) => {
    if (event.key === 'Enter' && !event.shiftKey) {
      event.preventDefault();
      handleSubmit();
    }
  };

  const handlePromptClick = (prompt: string) => {
    if (isBusy) return;
    setInputValue('');
    void sendMessage(prompt);
  };

  return (
    <SectionBand
      id="studio-concierge"
      surface="sand"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="studio-concierge-heading"
    >
      <Container size="narrow">
        <div
          data-concierge-mode={mode}
          data-concierge-context={contextKey}
          className="overflow-hidden rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-elevated)]"
        >
          {/* Top Studio Desk Header */}
          <div className="flex flex-col justify-between gap-4 border-b border-[var(--border-light)] px-5 py-6 sm:flex-row sm:items-start sm:px-8 sm:py-7">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-2.5">
                <Eyebrow>{config.eyebrow}</Eyebrow>
                {mode === 'mock' ? (
                  <span className="inline-flex items-center rounded-full border border-[var(--border-light)] bg-[var(--surface-sand)] px-2.5 py-0.5 font-mono text-[0.6875rem] text-[var(--text-on-light-muted)]">
                    {CONCIERGE_DISCLOSURE.simulationBadge}
                  </span>
                ) : null}
              </div>
              <h2
                id="studio-concierge-heading"
                className="text-[clamp(1.75rem,3vw,2.5rem)] font-medium leading-[1.1] tracking-[-0.02em] text-[var(--text-on-light)]"
              >
                {config.headingStem}{' '}
                <span className="font-editorial-italic">{config.headingEmphasis}</span>
              </h2>
              <p className="max-w-[54ch] text-[0.9375rem] leading-relaxed text-[var(--text-on-light-muted)]">
                {config.subtitle}
              </p>
            </div>

            {hasMessages ? (
              <button
                type="button"
                onClick={() => {
                  clearConversation();
                  inputRef.current?.focus();
                }}
                className="inline-flex min-h-[2.5rem] shrink-0 cursor-pointer items-center gap-1.5 self-start rounded-full border border-[var(--border-light)] px-3.5 py-1.5 text-xs font-medium text-[var(--text-on-light-muted)] transition-colors hover:border-[var(--text-on-light)] hover:text-[var(--text-on-light)]"
              >
                <RotateCcw aria-hidden="true" strokeWidth={1.5} className="h-3.5 w-3.5" />
                <span>Clear chat</span>
              </button>
            ) : null}
          </div>

          {/* Conversation Canvas */}
          <div className="space-y-6 px-5 py-6 sm:px-8">
            {/* Starter Prompt Suggestions — Shown cleanly before first message; Clear chat restores them */}
            {!hasMessages ? (
              <div className="space-y-2.5">
                <p className="font-mono text-[0.6875rem] uppercase tracking-[0.12em] text-[var(--text-on-light-muted)]">
                  Suggested starting questions
                </p>
                <div className="flex flex-wrap gap-2">
                  {config.starterPrompts.map((prompt) => (
                    <TagChip
                      key={prompt}
                      tone="on-light"
                      interactive
                      onClick={() => handlePromptClick(prompt)}
                      className={cn(isBusy && 'pointer-events-none opacity-60')}
                    >
                      {prompt}
                    </TagChip>
                  ))}
                </div>
              </div>
            ) : null}

            {/* Session Message Thread — Expands smoothly only once active */}
            {hasMessages || status === 'loading' || status === 'error' ? (
              <div
                ref={threadRef}
                role="log"
                aria-label="Studio concierge conversation"
                aria-live="polite"
                className="max-h-[28rem] space-y-5 overflow-y-auto overscroll-contain pr-1"
              >
                {messages.map((message) => {
                  if (message.role === 'user') {
                    return (
                      <div key={message.id} className="flex justify-end">
                        <div className="max-w-[85%] rounded-[var(--radius-panel)] bg-[var(--surface-sand)] px-4 py-3 text-[0.9375rem] leading-relaxed text-[var(--text-on-light)] sm:max-w-[78%]">
                          {message.content}
                        </div>
                      </div>
                    );
                  }

                  return (
                    <div key={message.id} className="flex items-start gap-3.5">
                      <MeridioMonogram tone="dark" size="sm" className="mt-0.5" />
                      <div className="min-w-0 flex-1 space-y-3.5">
                        <div className="space-y-2.5 text-[0.9375rem] leading-[1.65] text-[var(--text-on-light)]">
                          {message.content.split('\n\n').map((paragraph, pIdx) => (
                            <p key={pIdx} className="max-w-[60ch]">
                              {paragraph}
                              {message.isStreaming &&
                              pIdx === message.content.split('\n\n').length - 1 ? (
                                <span
                                  aria-hidden="true"
                                  className="ml-1 inline-block h-2 w-2 rounded-full bg-[var(--accent-primary)] align-middle"
                                />
                              ) : null}
                            </p>
                          ))}
                        </div>

                        {/* Contextual Deep Link & Follow-Up Suggestions */}
                        {!message.isStreaming &&
                        (message.deepLink ||
                          (message.followUps && message.followUps.length > 0)) ? (
                          <div className="flex flex-wrap items-center gap-2 pt-1">
                            {message.deepLink ? (
                              <Link
                                href={message.deepLink.href}
                                className="inline-flex min-h-[2.5rem] items-center gap-1.5 rounded-full border border-[var(--accent-primary)]/35 bg-[var(--accent-tint)]/70 px-4 py-1.5 text-[0.8125rem] font-medium text-[var(--accent-text-on-light)] transition-colors hover:border-[var(--accent-primary)] hover:bg-[var(--accent-tint)]"
                              >
                                <span>{message.deepLink.label}</span>
                                <ArrowRight
                                  aria-hidden="true"
                                  strokeWidth={1.5}
                                  className="h-3.5 w-3.5"
                                />
                              </Link>
                            ) : null}

                            {message.followUps?.map((followUp) => (
                              <TagChip
                                key={followUp}
                                tone="on-light"
                                interactive
                                onClick={() => handlePromptClick(followUp)}
                              >
                                {followUp}
                              </TagChip>
                            ))}
                          </div>
                        ) : null}
                      </div>
                    </div>
                  );
                })}

                {/* Loading / Preparing Response State */}
                {status === 'loading' ? (
                  <div className="flex items-center gap-3.5" role="status">
                    <MeridioMonogram tone="dark" size="sm" />
                    <p className="font-mono text-xs text-[var(--text-on-light-muted)]">
                      Reviewing Meridio’s services and process…
                    </p>
                  </div>
                ) : null}

                {/* Error & Non-Destructive Retry State */}
                {status === 'error' && errorMessage ? (
                  <div
                    role="alert"
                    className="flex flex-col justify-between gap-3 rounded-[var(--radius-artifact)] border border-[var(--status-error)]/30 bg-[var(--status-error-surface)] p-4 sm:flex-row sm:items-center"
                  >
                    <p className="text-sm text-[var(--status-error)]">{errorMessage}</p>
                    <div className="flex flex-wrap items-center gap-3">
                      {failedPrompt ? (
                        <button
                          type="button"
                          onClick={() => void retryLast()}
                          className="inline-flex min-h-[2.25rem] cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-4 py-1.5 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-primary-hover)]"
                        >
                          Try again
                        </button>
                      ) : null}
                      <Link
                        href="/contact"
                        className="text-xs font-medium text-[var(--text-on-light)] underline underline-offset-4"
                      >
                        Use enquiry form instead
                      </Link>
                    </div>
                  </div>
                ) : null}
              </div>
            ) : null}

            {/* Prominent LLM-Style Message Composer */}
            <form onSubmit={handleSubmit} className="space-y-3 pt-1">
              <div className="flex items-end gap-2.5 rounded-[var(--radius-panel)] border border-[var(--border-light)] bg-[var(--surface-light)] p-2 transition-colors focus-within:border-[var(--accent-primary)]">
                <label htmlFor={`concierge-input-${contextKey}`} className="sr-only">
                  Ask Meridio about your collection
                </label>
                <textarea
                  ref={inputRef}
                  id={`concierge-input-${contextKey}`}
                  rows={1}
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder={config.placeholder}
                  disabled={isBusy}
                  className="max-h-36 min-h-[2.75rem] flex-1 resize-none bg-transparent px-3 py-2.5 text-base leading-snug text-[var(--text-on-light)] placeholder:text-[var(--text-on-light-muted)]/80 focus:outline-none disabled:opacity-60"
                />

                {isBusy ? (
                  <button
                    type="button"
                    onClick={stopGeneration}
                    aria-label="Stop generating response"
                    className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-light)] bg-[var(--surface-elevated)] px-4 text-sm font-medium text-[var(--text-on-light)] transition-colors hover:border-[var(--text-on-light)]"
                  >
                    <Square
                      aria-hidden="true"
                      strokeWidth={1.5}
                      className="h-3.5 w-3.5 fill-current"
                    />
                    <span>Stop</span>
                  </button>
                ) : (
                  <button
                    type="submit"
                    disabled={!inputValue.trim()}
                    aria-label="Send message to studio concierge"
                    className="inline-flex h-11 shrink-0 cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-5 text-sm font-medium text-white transition-colors hover:bg-[var(--accent-primary-hover)] disabled:cursor-not-allowed disabled:opacity-45"
                  >
                    <span>Send</span>
                    <ArrowUp aria-hidden="true" strokeWidth={1.75} className="h-4 w-4" />
                  </button>
                )}
              </div>

              <p className="text-center font-mono text-[0.6875rem] leading-relaxed text-[var(--text-on-light-muted)]">
                {CONCIERGE_DISCLOSURE.footerNote}
              </p>
            </form>
          </div>
        </div>
      </Container>
    </SectionBand>
  );
}
