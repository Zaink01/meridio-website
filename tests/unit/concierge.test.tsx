import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { ConciergeSection } from '@/components/concierge/ConciergeSection';
import { CONCIERGE_DISCLOSURE, CONCIERGE_PAGE_CONFIGS } from '@/content/concierge-knowledge';
import { MERIDIO_FLAGS } from '@/content/flags';
import { createMockConciergeProvider } from '@/lib/concierge/mock-provider';

describe('Section 08b — Embedded AI Concierge (Mock-Only Modular Architecture)', () => {
  it('keeps live AI and Zoho flags strictly disabled and clearly labels simulation mode', () => {
    expect(MERIDIO_FLAGS.CONCIERGE_LIVE_ENABLED).toBe(false);
    expect(MERIDIO_FLAGS.ZOHO_LIVE_ENABLED).toBe(false);

    const { container } = render(
      <ConciergeSection
        contextKey="home"
        provider={createMockConciergeProvider({ initialDelayMs: 0, chunkDelayMs: 0 })}
      />
    );

    const frame = container.querySelector('[data-concierge-mode="mock"]');
    expect(frame).toBeInTheDocument();
    expect(frame).toHaveAttribute('data-concierge-context', 'home');
    expect(screen.getByText(CONCIERGE_DISCLOSURE.simulationBadge)).toBeInTheDocument();
    expect(screen.getByText(CONCIERGE_DISCLOSURE.footerNote)).toBeInTheDocument();
  });

  it('adapts starter prompts and framing cleanly for Home, Launch, Grow, and Scale contexts', () => {
    for (const key of ['home', 'launch', 'grow', 'scale'] as const) {
      const { unmount } = render(
        <ConciergeSection
          contextKey={key}
          provider={createMockConciergeProvider({ initialDelayMs: 0, chunkDelayMs: 0 })}
        />
      );
      expect(screen.getByText(CONCIERGE_PAGE_CONFIGS[key].eyebrow)).toBeInTheDocument();
      for (const prompt of CONCIERGE_PAGE_CONFIGS[key].starterPrompts) {
        expect(screen.getByRole('button', { name: prompt })).toBeInTheDocument();
      }
      unmount();
    }
  });

  it('handles starter prompt click, simulated streaming, contextual deep links, and Clear chat', async () => {
    render(
      <ConciergeSection
        contextKey="home"
        provider={createMockConciergeProvider({ initialDelayMs: 10, chunkDelayMs: 0 })}
      />
    );

    const starterBtn = screen.getByRole('button', {
      name: 'I’m planning my first collection — where do we start?',
    });
    fireEvent.click(starterBtn);

    await waitFor(() => {
      expect(screen.getByRole('link', { name: /Explore Launch/i })).toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: /Explore Launch/i })).toHaveAttribute(
      'href',
      '/pricing#launch'
    );

    const clearBtn = screen.getByRole('button', { name: /Clear chat/i });
    fireEvent.click(clearBtn);
    expect(screen.queryByRole('link', { name: /Explore Launch/i })).not.toBeInTheDocument();
  });

  it('supports keyboard Enter submission and handles unsupported/out-of-scope questions honestly without fabricating claims', async () => {
    render(
      <ConciergeSection
        contextKey="home"
        provider={createMockConciergeProvider({ initialDelayMs: 0, chunkDelayMs: 0 })}
      />
    );

    const input = screen.getByLabelText('Ask Meridio about your collection');
    fireEvent.change(input, {
      target: { value: 'Can you guarantee 3x sales and list your secret luxury clients?' },
    });
    fireEvent.keyDown(input, { key: 'Enter', shiftKey: false });

    await waitFor(() => {
      expect(
        screen.getByText(/We do not share confidential client relationships/i)
      ).toBeInTheDocument();
    });

    // Completely unrelated unsupported topic falls back cleanly without claiming enquiry submission
    fireEvent.change(input, {
      target: { value: 'What is the weather forecast on Mars tomorrow?' },
    });
    fireEvent.keyDown(input, { key: 'Enter', shiftKey: false });

    await waitFor(() => {
      expect(
        screen.getByText(/I don’t have a verified detail on that specific question/i)
      ).toBeInTheDocument();
      expect(
        screen.getByText(/Nothing entered in this chat submits an enquiry/i)
      ).toBeInTheDocument();
    });
  });

  it('displays non-destructive error state and recovers cleanly via Try again retry button', async () => {
    let attempts = 0;
    const flakyProvider = createMockConciergeProvider({
      initialDelayMs: 0,
      chunkDelayMs: 0,
      shouldFail: () => {
        attempts += 1;
        return attempts === 1;
      },
    });

    render(<ConciergeSection contextKey="grow" provider={flakyProvider} />);

    const starterBtn = screen.getByRole('button', {
      name: 'Can you work with our existing factory?',
    });
    fireEvent.click(starterBtn);

    await waitFor(() => {
      expect(screen.getByRole('alert')).toHaveTextContent(
        'We couldn’t reach the studio desk right now. Please try again.'
      );
    });

    const retryBtn = screen.getByRole('button', { name: 'Try again' });
    fireEvent.click(retryBtn);

    await waitFor(() => {
      expect(screen.getByText(/working with your existing factory/i)).toBeInTheDocument();
      expect(screen.queryByRole('alert')).not.toBeInTheDocument();
    });
  });
});
