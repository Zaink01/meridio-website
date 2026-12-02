import { readFileSync } from 'node:fs';
import path from 'node:path';
import { Script } from 'node:vm';
import { act, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { MeridioStudioGameSection } from '@/components/sections/MeridioStudioGameSection';

const push = vi.hoisted(() => vi.fn());
vi.mock('next/navigation', () => ({ useRouter: () => ({ push }) }));

describe('Meridio Studio game', () => {
  it('includes the supplied game and valid embedded scripts', () => {
    const html = readFileSync(path.join(process.cwd(), 'public/games/meridio-studio.html'), 'utf8');
    expect(html).toContain('Your to-do list is about to come alive.');
    expect(html).toContain('Tap tasks as they appear.');
    expect(html).toContain('Start my shift');
    expect(html).toContain('Superhumans need a team too. Let Meridio handle the grind.');
    expect(html).toContain('Meridio assemble');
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

  it('takes the final game button to the Meet the Team page', () => {
    push.mockClear();
    render(<MeridioStudioGameSection />);
    const frame = screen.getByTitle('Meridio Studio interactive mini-game');

    act(() => {
      window.dispatchEvent(
        new MessageEvent('message', {
          source: (frame as HTMLIFrameElement).contentWindow,
          data: { type: 'meridio-studio:meet-team' },
        })
      );
    });

    expect(push).toHaveBeenCalledWith('/about#core-team-rail');
  });
});
