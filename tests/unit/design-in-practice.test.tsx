import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { DesignInPracticeSection } from '@/components/sections/DesignInPracticeSection';

describe('Design in practice section', () => {
  it('shows the supplied measures and reveals context for each design decision', () => {
    const { container } = render(<DesignInPracticeSection />);

    expect(container.querySelector('#design-in-practice')).toBeInTheDocument();
    for (const [label, value] of [
      [/^20\+ vetted/i, '20+'],
      [/^26% increase/i, '26%'],
      [/^32% reduction/i, '32%'],
      [/^45% reduction/i, '45%'],
    ] as const) {
      const measure = screen.getByRole('button', { name: label });
      fireEvent.mouseEnter(measure);
      expect(screen.getByText(value)).toBeInTheDocument();
      fireEvent.mouseLeave(measure);
    }

    const source = screen.getByRole('button', { name: /^source:/i });
    fireEvent.mouseEnter(source);
    expect(source).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getAllByText(/right fabric has to be available/i).length).toBeGreaterThan(0);

    const leadTime = screen.getByRole('button', {
      name: /^45% reduction in production lead time/i,
    });
    fireEvent.focus(leadTime);
    expect(leadTime).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('45%')).toBeInTheDocument();
  });
});
