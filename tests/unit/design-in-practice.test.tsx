import { describe, expect, it } from 'vitest';
import { fireEvent, render, screen } from '@testing-library/react';
import { DesignInPracticeSection } from '@/components/sections/DesignInPracticeSection';

describe('Design in practice section', () => {
  it('reveals the design decision text and measures without filler copy', () => {
    const { container } = render(<DesignInPracticeSection />);

    expect(container.querySelector('#design-in-practice')).toBeInTheDocument();
    expect(
      screen.getByRole('heading', { name: /the right design is only right/i })
    ).toBeInTheDocument();
    expect(screen.queryByText('BEYOND THE SKETCH')).not.toBeInTheDocument();
    expect(screen.queryByText(/hover, tap or focus/i)).not.toBeInTheDocument();
    const source = screen.getByRole('button', { name: 'source' });
    fireEvent.mouseEnter(source);
    expect(source).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('tooltip')).toHaveTextContent(/right fabric has to be available/i);
    fireEvent.click(source);
    fireEvent.mouseLeave(source);
    expect(source).toHaveAttribute('aria-expanded', 'true');

    for (const [label, value] of [
      [/^20\+ vetted/i, '20+'],
      [/^26% increase/i, '26%'],
      [/^32% reduction/i, '32%'],
      [/^45% reduction/i, '45%'],
    ] as const) {
      const measure = screen.getByRole('button', { name: label });
      fireEvent.mouseEnter(measure);
      expect(measure).toHaveAttribute('aria-pressed', 'true');
      expect(screen.getByText(value)).toBeInTheDocument();
      fireEvent.mouseLeave(measure);
    }

    const leadTime = screen.getByRole('button', {
      name: /^45% reduction in production lead time/i,
    });
    fireEvent.focus(leadTime);
    expect(leadTime).toHaveAttribute('aria-pressed', 'true');
    expect(screen.getByText('45%')).toBeInTheDocument();
  });
});
