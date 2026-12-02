'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';

interface StudioMessage {
  type?: unknown;
  height?: unknown;
}

export function MeridioStudioGameSection() {
  const router = useRouter();
  const frameRef = useRef<HTMLIFrameElement>(null);
  const [frameHeight, setFrameHeight] = useState(800);

  useEffect(() => {
    function handleMessage(event: MessageEvent) {
      if (event.source !== frameRef.current?.contentWindow) return;

      const message = event.data as StudioMessage | null;
      if (!message || typeof message !== 'object') return;

      if (message.type === 'meridio-studio:height') {
        if (typeof message.height !== 'number' || !Number.isFinite(message.height)) return;
        setFrameHeight(Math.max(400, Math.min(2400, Math.ceil(message.height))));
      }

      if (message.type === 'meridio-studio:meet-team') {
        router.push('/about#core-team-rail');
      }
    }

    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, [router]);

  return (
    <section
      id="atelier-playground"
      aria-labelledby="atelier-playground-heading"
      className="bg-[#f4efe7] pb-6 pt-14 sm:pb-10 sm:pt-20"
    >
      <Container className="mb-10 sm:mb-14">
        <div className="grid gap-5 border-b border-[var(--border-light)] pb-8 lg:grid-cols-2 lg:items-end lg:gap-12">
          <div className="space-y-4">
            <Eyebrow>STEP INTO THE STUDIO</Eyebrow>
            <h2 id="atelier-playground-heading" className="text-display-section max-w-[21ch]">
              What happens when every task lands on you?
            </h2>
          </div>
          <p className="text-body-lead max-w-[48ch] text-[var(--text-body)] lg:pb-1">
            Take a quick turn running the studio solo. Then bring in the team and see how the work
            moves together.
          </p>
        </div>
      </Container>
      <iframe
        ref={frameRef}
        src="/games/meridio-studio.html"
        title="Meridio Studio interactive mini-game"
        sandbox="allow-scripts"
        referrerPolicy="no-referrer"
        className="block w-full border-0"
        style={{ height: frameHeight }}
        onLoad={() =>
          frameRef.current?.contentWindow?.postMessage(
            { type: 'meridio-studio:request-height' },
            '*'
          )
        }
      />
    </section>
  );
}
