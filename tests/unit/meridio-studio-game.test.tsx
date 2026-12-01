import { readFileSync } from 'node:fs';
import path from 'node:path';
import { Script } from 'node:vm';
import { act, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MeridioStudioGameSection } from '@/components/sections/MeridioStudioGameSection';

describe('Meridio Studio game', () => {
  it('includes the supplied game and valid embedded scripts', () => {
    const html = readFileSync(path.join(process.cwd(), 'public/games/meridio-studio.html'), 'utf8');
    expect(html).toContain('Congratulations. You’re the entire department.');
    expect(html).toContain('id="mg-start-btn"');
    expect(html).toContain('id="mg-team-btn"');
    expect(html).toContain('id="mg-meet-team-btn"');

    const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)];
    expect(scripts).toHaveLength(2);
    scripts.forEach((match) => expect(() => new Script(match[1] ?? '')).not.toThrow());
  });

  it('embeds the game in an isolated frame and sizes it from its own messages', () => {
    render(<MeridioStudioGameSection />);
    const frame = screen.getByTitle('Meridio Studio interactive mini-game');
    expect(frame).toHaveAttribute('src', '/games/meridio-studio.html');
    expect(frame).toHaveAttribute('sandbox', 'allow-scripts');
    expect(frame).toHaveStyle({ height: '800px' });

    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', {
          source: window,
          data: { type: 'meridio-studio:height', height: 936 },
        })
      );
    });
    expect(frame).toHaveStyle({ height: '800px' });

    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', {
          source: (frame as HTMLIFrameElement).contentWindow,
          data: { type: 'meridio-studio:height', height: 936 },
        })
      );
    });
    expect(frame).toHaveStyle({ height: '936px' });
  });

  it('takes the final game button to the team section', () => {
    render(
      <>
        <MeridioStudioGameSection />
        <h2 id="dedicated-team-heading" tabIndex={-1}>
          Meet your team
        </h2>
      </>
    );
    const frame = screen.getByTitle('Meridio Studio interactive mini-game');
    const heading = screen.getByRole('heading', { name: 'Meet your team' });
    heading.scrollIntoView = vi.fn();

    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', {
          source: (frame as HTMLIFrameElement).contentWindow,
          data: { type: 'meridio-studio:meet-team' },
        })
      );
    });

    expect(heading.scrollIntoView).toHaveBeenCalledWith({ behavior: 'smooth', block: 'start' });
    expect(heading).toHaveFocus();
  });
});
