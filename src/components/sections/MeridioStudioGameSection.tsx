'use client';

import { useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';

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
      className="bg-[#f4efe7] py-6 sm:py-10"
    >
      <h2 id="atelier-playground-heading" className="sr-only">
        Meridio Studio interactive game
      </h2>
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
