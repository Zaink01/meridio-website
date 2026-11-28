'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Check, RotateCcw, Volume2, VolumeX } from 'lucide-react';
import { Container } from '@/components/ui/Container';
import { Eyebrow } from '@/components/ui/Eyebrow';
import { SectionBand } from '@/components/ui/SectionBand';
import {
  COLLECTION_STITCH_GAME_COPY,
  COLLECTION_STITCH_STEPS,
} from '@/content/collection-stitch-game';

type GameStatus = 'idle' | 'playing' | 'crashed' | 'won';

interface GateObstacle {
  id: number;
  stepIndex: number;
  x: number;
  width: number;
  gapY: number;
  gapHeight: number;
  collected: boolean;
  styleVariant: 'spool-bolt' | 'bolt-spool';
}

interface SparkParticle {
  x: number;
  y: number;
  vx: number;
  vy: number;
  life: number;
  maxLife: number;
}

interface FloatingCallout {
  x: number;
  y: number;
  text: string;
  life: number;
}

interface TrailPoint {
  x: number;
  y: number;
}

const LOGICAL_W = 860;
const LOGICAL_H = 420;
const FLOOR_H = 38;
const NEEDLE_X = 188;
const NEEDLE_RADIUS = 11;
const GRAVITY = 940; // px / s^2 — smooth, fair arcade float
const FLAP_VELOCITY = -335; // px / s upward stitch impulse
const SCROLL_SPEED = 188; // px / s horizontal atelier speed
const GATE_WIDTH = 66;
const GATE_SPACING = 268;
const GAP_HEIGHT = 152;
const TOTAL_STEPS = COLLECTION_STITCH_STEPS.length;

// Direction A Atelier Drafting Palette
const COLORS = {
  paper: '#FAF8F5',
  ecru: '#F6F3EE',
  sand: '#EDE7DD',
  grid: '#E6DFD4',
  ink: '#161413',
  inkSoft: '#4A4642',
  terracotta: '#B84229',
  terracottaLight: '#E37B63',
  blush: '#F4E4DE',
  brass: '#D9A441',
  brassDark: '#9A6F1E',
  pine: '#2D5A3D',
  crimson: '#A62D2D',
} as const;

function playAtelierTone(
  audioCtxRef: React.MutableRefObject<AudioContext | null>,
  muted: boolean,
  kind: 'stitch' | 'collect' | 'snag' | 'win'
) {
  if (muted || typeof window === 'undefined') return;
  try {
    const AudioCtx =
      window.AudioContext ||
      (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
    if (!AudioCtx) return;
    if (!audioCtxRef.current) {
      audioCtxRef.current = new AudioCtx();
    }
    const ctx = audioCtxRef.current;
    if (ctx.state === 'suspended') {
      void ctx.resume();
    }

    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    if (kind === 'stitch') {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(520, now);
      osc.frequency.exponentialRampToValueAtTime(760, now + 0.055);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);
      osc.start(now);
      osc.stop(now + 0.065);
    } else if (kind === 'collect') {
      osc.type = 'sine';
      osc.frequency.setValueAtTime(660, now);
      osc.frequency.setValueAtTime(880, now + 0.065);
      gain.gain.setValueAtTime(0.075, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.19);
      osc.start(now);
      osc.stop(now + 0.2);
    } else if (kind === 'snag') {
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(190, now);
      osc.frequency.exponentialRampToValueAtTime(95, now + 0.18);
      gain.gain.setValueAtTime(0.06, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.2);
      osc.start(now);
      osc.stop(now + 0.21);
    } else {
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(523.25, now);
      osc.frequency.setValueAtTime(659.25, now + 0.09);
      osc.frequency.setValueAtTime(783.99, now + 0.18);
      osc.frequency.setValueAtTime(1046.5, now + 0.27);
      gain.gain.setValueAtTime(0.08, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + 0.45);
      osc.start(now);
      osc.stop(now + 0.46);
    }
  } catch {
    // Web Audio unavailable or blocked — silently ignore
  }
}

/** Draw diagonal textile cross-hatching inside a clipped rectangle. */
function drawTextileHatch(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  spacing: number,
  strokeStyle: string,
  cross = false
) {
  ctx.save();
  ctx.beginPath();
  ctx.rect(x, y, w, h);
  ctx.clip();
  ctx.strokeStyle = strokeStyle;
  ctx.lineWidth = 1;
  ctx.beginPath();
  for (let d = -h; d < w + h; d += spacing) {
    ctx.moveTo(x + d, y);
    ctx.lineTo(x + d + h, y + h);
    if (cross) {
      ctx.moveTo(x + d + h, y);
      ctx.lineTo(x + d, y + h);
    }
  }
  ctx.stroke();
  ctx.restore();
}

/** Draw top hanging wound thread spool or fabric bolt obstacle. */
function drawTopAtelierObstacle(
  ctx: CanvasRenderingContext2D,
  x: number,
  bottomY: number,
  width: number,
  isSpool: boolean
) {
  if (bottomY <= 4) return;
  const capH = 14;
  const bodyH = Math.max(0, bottomY - capH);

  // Main wound thread / rolled cloth shaft
  ctx.fillStyle = isSpool ? COLORS.sand : COLORS.ecru;
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 1.6;
  ctx.fillRect(x + 5, 0, width - 10, bodyH);
  ctx.strokeRect(x + 5, -1, width - 10, bodyH + 1);

  if (isSpool) {
    // Horizontal wound thread lines + subtle terracotta accent thread band
    ctx.strokeStyle = 'rgba(22, 20, 19, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let yy = 7; yy < bodyH - 3; yy += 6) {
      ctx.moveTo(x + 6, yy);
      ctx.lineTo(x + width - 6, yy + 2);
    }
    ctx.stroke();

    if (bodyH > 26) {
      ctx.fillStyle = COLORS.blush;
      ctx.fillRect(x + 6, bodyH - 22, width - 12, 10);
      ctx.strokeStyle = COLORS.terracotta;
      ctx.beginPath();
      ctx.moveTo(x + 6, bodyH - 17);
      ctx.lineTo(x + width - 6, bodyH - 17);
      ctx.stroke();
    }
  } else {
    drawTextileHatch(ctx, x + 5, 0, width - 10, bodyH, 8, 'rgba(22, 20, 19, 0.16)', true);
  }

  // Flanged wooden spool / rolled bolt end-cap
  ctx.fillStyle = COLORS.paper;
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(x, bodyH, width, capH, 4);
  ctx.fill();
  ctx.stroke();

  // Rivet / pin end details on cap
  ctx.fillStyle = COLORS.ink;
  ctx.beginPath();
  ctx.arc(x + 9, bodyH + capH / 2, 1.8, 0, Math.PI * 2);
  ctx.arc(x + width - 9, bodyH + capH / 2, 1.8, 0, Math.PI * 2);
  ctx.fill();
}

/** Draw bottom stacked fabric bolt or upright bobbin rising from the cutting mat. */
function drawBottomAtelierObstacle(
  ctx: CanvasRenderingContext2D,
  x: number,
  topY: number,
  width: number,
  floorY: number,
  isSpool: boolean
) {
  const totalH = floorY - topY;
  if (totalH <= 4) return;
  const capH = 14;
  const bodyY = topY + capH;
  const bodyH = Math.max(0, floorY - bodyY);

  // Bolt / spool shaft
  ctx.fillStyle = isSpool ? COLORS.sand : COLORS.ecru;
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 1.6;
  ctx.fillRect(x + 5, bodyY, width - 10, bodyH);
  ctx.strokeRect(x + 5, bodyY, width - 10, bodyH + 1);

  if (isSpool) {
    ctx.strokeStyle = 'rgba(22, 20, 19, 0.22)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    for (let yy = bodyY + 6; yy < floorY - 3; yy += 6) {
      ctx.moveTo(x + 6, yy);
      ctx.lineTo(x + width - 6, yy - 2);
    }
    ctx.stroke();
  } else {
    // Diagonal woven textile hatch + subtle stitched selvedge strip
    drawTextileHatch(ctx, x + 5, bodyY, width - 10, bodyH, 8, 'rgba(22, 20, 19, 0.16)', false);
    ctx.save();
    ctx.strokeStyle = COLORS.terracotta;
    ctx.lineWidth = 1.2;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(x + 12, bodyY + 4);
    ctx.lineTo(x + 12, floorY - 4);
    ctx.stroke();
    ctx.restore();
  }

  // Top selvedge fold / wooden flange cap
  ctx.fillStyle = COLORS.paper;
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 1.8;
  ctx.beginPath();
  ctx.roundRect(x, topY, width, capH, 4);
  ctx.fill();
  ctx.stroke();

  // Rolled core emblem in center of cap
  ctx.strokeStyle = COLORS.terracotta;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x + width / 2 - 10, topY + capH / 2);
  ctx.lineTo(x + width / 2 + 10, topY + capH / 2);
  ctx.stroke();
}

/** Draw a 4-hole brass/terracotta atelier garment button milestone inside the gate gap. */
function drawMilestoneButton(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  stepIndex: number,
  timeSec: number
) {
  const step = COLLECTION_STITCH_STEPS[stepIndex];
  if (!step) return;

  const bobY = y + Math.sin(timeSec * 3.4 + stepIndex) * 4.5;
  const radius = 15;

  ctx.save();
  // Soft terracotta halo
  ctx.fillStyle = 'rgba(184, 66, 41, 0.12)';
  ctx.beginPath();
  ctx.arc(x, bobY, radius + 5, 0, Math.PI * 2);
  ctx.fill();

  // Garment button disc
  ctx.fillStyle = COLORS.blush;
  ctx.strokeStyle = COLORS.terracotta;
  ctx.lineWidth = 2;
  ctx.beginPath();
  ctx.arc(x, bobY, radius, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Inner rim ring
  ctx.strokeStyle = 'rgba(184, 66, 41, 0.45)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.arc(x, bobY, radius - 4, 0, Math.PI * 2);
  ctx.stroke();

  // 4 buttonholes + crisp X thread stitch
  const holeOffset = 3.6;
  ctx.fillStyle = COLORS.ink;
  for (const [dx, dy] of [
    [-holeOffset, -holeOffset],
    [holeOffset, -holeOffset],
    [-holeOffset, holeOffset],
    [holeOffset, holeOffset],
  ] as const) {
    ctx.beginPath();
    ctx.arc(x + dx, bobY + dy, 1.5, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.strokeStyle = COLORS.terracotta;
  ctx.lineWidth = 1.4;
  ctx.beginPath();
  ctx.moveTo(x - holeOffset, bobY - holeOffset);
  ctx.lineTo(x + holeOffset, bobY + holeOffset);
  ctx.moveTo(x + holeOffset, bobY - holeOffset);
  ctx.lineTo(x - holeOffset, bobY + holeOffset);
  ctx.stroke();

  // Crisp milestone linen label pill beneath the button
  const tagText = `${step.index} ${step.shortLabel}`;
  ctx.font = '600 11px ui-monospace, SFMono-Regular, Menlo, monospace';
  const textW = ctx.measureText(tagText).width;
  const pillW = textW + 14;
  const pillH = 20;
  const pillX = x - pillW / 2;
  const pillY = bobY + radius + 7;

  ctx.fillStyle = COLORS.paper;
  ctx.strokeStyle = 'rgba(22, 20, 19, 0.25)';
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.roundRect(pillX, pillY, pillW, pillH, 999);
  ctx.fill();
  ctx.stroke();

  ctx.fillStyle = COLORS.ink;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(tagText, x, pillY + pillH / 2 + 0.5);
  ctx.restore();
}

/** Draw the hand-sketched tailor's sewing needle with metallic highlight & eye. */
function drawTailorsNeedle(ctx: CanvasRenderingContext2D, x: number, y: number, angleRad: number) {
  ctx.save();
  ctx.translate(x, y);
  ctx.rotate(angleRad);

  // Subtle drop shadow on drafting paper
  ctx.fillStyle = 'rgba(22, 20, 19, 0.14)';
  ctx.beginPath();
  ctx.moveTo(27, 4);
  ctx.lineTo(-22, 7.5);
  ctx.lineTo(-24, 4);
  ctx.lineTo(-22, 0.5);
  ctx.closePath();
  ctx.fill();

  // Slender tapered steel needle body
  ctx.fillStyle = '#EAE6DF';
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 1.75;
  ctx.beginPath();
  ctx.moveTo(27, 0); // needle tip
  ctx.quadraticCurveTo(4, -4.2, -20, -4.4);
  ctx.quadraticCurveTo(-25, -3.5, -25, 0);
  ctx.quadraticCurveTo(-25, 3.5, -20, 4.4);
  ctx.quadraticCurveTo(4, 4.2, 27, 0);
  ctx.closePath();
  ctx.fill();
  ctx.stroke();

  // Specular metallic highlight streak
  ctx.strokeStyle = '#FFFFFF';
  ctx.lineWidth = 1.1;
  ctx.beginPath();
  ctx.moveTo(19, -1);
  ctx.lineTo(-9, -1.6);
  ctx.stroke();

  // Elongated needle eye (punched hole near the rear)
  ctx.fillStyle = COLORS.paper;
  ctx.strokeStyle = COLORS.ink;
  ctx.lineWidth = 1.3;
  ctx.beginPath();
  ctx.ellipse(-16, 0, 5.2, 1.7, 0, 0, Math.PI * 2);
  ctx.fill();
  ctx.stroke();

  // Knot of terracotta thread anchored through the needle eye
  ctx.strokeStyle = COLORS.terracotta;
  ctx.lineWidth = 2.2;
  ctx.beginPath();
  ctx.moveTo(-14, 0);
  ctx.quadraticCurveTo(-21, -2.5, -26, 0.5);
  ctx.stroke();

  ctx.restore();
}

/**
 * Section 09b — Atelier Playground ("Thread the collection").
 *
 * Interactive Meridio-themed mini-game inspired by hand-drawn studio playfulness:
 * guide a sketched tailor's sewing needle pulling a continuous terracotta running
 * stitch between stacked fabric bolts and wound thread spools to collect all 11
 * sequential steps from 01 First brief to 11 Final dispatch.
 */
export function CollectionStitchGameSection() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const audioCtxRef = useRef<AudioContext | null>(null);
  const mutedRef = useRef(true);

  const [status, setStatus] = useState<GameStatus>('idle');
  const [collectedCount, setCollectedCount] = useState(0);
  const [bestCount, setBestCount] = useState(0);
  const [muted, setMuted] = useState(true);
  const [inspectedIndex, setInspectedIndex] = useState<number>(0);

  // Mutable simulation state kept in ref for silky 60fps/120fps deltaTime rAF without React thrash
  const simRef = useRef({
    status: 'idle' as GameStatus,
    needleY: LOGICAL_H * 0.45,
    needleVy: 0,
    gates: [] as GateObstacle[],
    trail: [] as TrailPoint[],
    sparks: [] as SparkParticle[],
    callouts: [] as FloatingCallout[],
    nextStepToSpawn: 0,
    collectedCount: 0,
    elapsed: 0,
    scrollOffset: 0,
    crashedAt: 0,
  });

  // Restore saved personal best safely on mount
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem('meridio_stitch_best');
      if (saved) {
        const parsed = Number.parseInt(saved, 10);
        if (!Number.isNaN(parsed) && parsed > 0 && parsed <= TOTAL_STEPS) {
          setBestCount(parsed);
        }
      }
    } catch {
      // Storage unavailable
    }
  }, []);

  const updateBest = useCallback((nextScore: number) => {
    setBestCount((prev) => {
      const updated = Math.max(prev, nextScore);
      if (updated > prev) {
        try {
          window.localStorage.setItem('meridio_stitch_best', String(updated));
        } catch {
          // Ignore storage error
        }
      }
      return updated;
    });
  }, []);

  const buildInitialIdleScene = useCallback(() => {
    const sim = simRef.current;
    sim.status = 'idle';
    sim.needleY = LOGICAL_H * 0.45;
    sim.needleVy = 0;
    sim.collectedCount = 0;
    sim.nextStepToSpawn = 1;
    sim.sparks = [];
    sim.callouts = [];
    sim.trail = Array.from({ length: 24 }, (_, idx) => ({
      x: NEEDLE_X - 24 - idx * 8,
      y: LOGICAL_H * 0.45 + Math.sin(idx * 0.42) * 7,
    }));
    sim.gates = [
      {
        id: 0,
        stepIndex: 0,
        x: 615,
        width: GATE_WIDTH,
        gapY: LOGICAL_H * 0.44,
        gapHeight: GAP_HEIGHT,
        collected: false,
        styleVariant: 'spool-bolt',
      },
    ];
  }, []);

  const startNewRun = useCallback(() => {
    const sim = simRef.current;
    sim.status = 'playing';
    sim.needleY = LOGICAL_H * 0.46;
    sim.needleVy = FLAP_VELOCITY * 0.72;
    sim.collectedCount = 0;
    sim.sparks = [];
    sim.callouts = [];
    sim.trail = [{ x: NEEDLE_X - 22, y: sim.needleY }];
    // Spawn first 3 gates with gentle lead-in so player finds rhythm before 01 First brief
    const initialGates: GateObstacle[] = [];
    const safeMinY = 104;
    const safeMaxY = LOGICAL_H - FLOOR_H - 104;
    let lastGapY = LOGICAL_H * 0.45;

    for (let i = 0; i < Math.min(4, TOTAL_STEPS); i++) {
      const delta = (Math.random() - 0.5) * 125;
      const gapY = Math.max(safeMinY, Math.min(safeMaxY, lastGapY + delta));
      lastGapY = gapY;
      initialGates.push({
        id: i,
        stepIndex: i,
        x: 560 + i * GATE_SPACING,
        width: GATE_WIDTH,
        gapY,
        gapHeight: GAP_HEIGHT,
        collected: false,
        styleVariant: i % 2 === 0 ? 'spool-bolt' : 'bolt-spool',
      });
    }
    sim.gates = initialGates;
    sim.nextStepToSpawn = initialGates.length;

    setCollectedCount(0);
    setInspectedIndex(0);
    setStatus('playing');
    playAtelierTone(audioCtxRef, mutedRef.current, 'stitch');
  }, []);

  const triggerStitchInput = useCallback(() => {
    const sim = simRef.current;
    if (sim.status === 'idle') {
      startNewRun();
      return;
    }
    if (sim.status === 'playing') {
      sim.needleVy = FLAP_VELOCITY;
      playAtelierTone(audioCtxRef, mutedRef.current, 'stitch');
      return;
    }
    // Debounce immediate accidental tap right after snag/win (260ms)
    if (performance.now() - sim.crashedAt > 260) {
      startNewRun();
    }
  }, [startNewRun]);

  const resetToIdle = useCallback(() => {
    buildInitialIdleScene();
    setCollectedCount(0);
    setStatus('idle');
  }, [buildInitialIdleScene]);

  const toggleMuted = useCallback(() => {
    setMuted((prev) => {
      const next = !prev;
      mutedRef.current = next;
      return next;
    });
  }, []);

  // Draw function used both on mount (idle preview) and during active rAF loop
  const renderCanvas = useCallback((ctx: CanvasRenderingContext2D) => {
    const sim = simRef.current;
    const floorY = LOGICAL_H - FLOOR_H;

    // 1. Crisp Atelier Drafting Paper Background
    ctx.fillStyle = COLORS.paper;
    ctx.fillRect(0, 0, LOGICAL_W, LOGICAL_H);

    // Subtle drafting grid lines (scroll gently during gameplay)
    const gridSpacing = 28;
    const offsetX = -(sim.scrollOffset % gridSpacing);
    ctx.strokeStyle = COLORS.grid;
    ctx.lineWidth = 0.8;
    ctx.beginPath();
    for (let gx = offsetX; gx <= LOGICAL_W; gx += gridSpacing) {
      ctx.moveTo(gx, 0);
      ctx.lineTo(gx, floorY);
    }
    for (let gy = gridSpacing; gy < floorY; gy += gridSpacing) {
      ctx.moveTo(0, gy);
      ctx.lineTo(LOGICAL_W, gy);
    }
    ctx.stroke();

    // Subtle atelier pattern grain arrows in background
    ctx.strokeStyle = 'rgba(22, 20, 19, 0.08)';
    ctx.lineWidth = 1;
    const grainOffset = -((sim.scrollOffset * 0.4) % 240);
    for (let gx = grainOffset + 90; gx < LOGICAL_W + 120; gx += 240) {
      ctx.beginPath();
      ctx.moveTo(gx, 42);
      ctx.lineTo(gx + 54, 42);
      ctx.stroke();
    }

    // 2. Fabric Bolts & Wound Spools + Floating Milestone Buttons
    for (const gate of sim.gates) {
      const topBottomY = gate.gapY - gate.gapHeight / 2;
      const bottomTopY = gate.gapY + gate.gapHeight / 2;
      const topIsSpool = gate.styleVariant === 'spool-bolt';

      drawTopAtelierObstacle(ctx, gate.x, topBottomY, gate.width, topIsSpool);
      drawBottomAtelierObstacle(ctx, gate.x, bottomTopY, gate.width, floorY, !topIsSpool);

      if (!gate.collected) {
        drawMilestoneButton(ctx, gate.x + gate.width / 2, gate.gapY, gate.stepIndex, sim.elapsed);
      }
    }

    // 3. Cutting-Mat Ruler Floor Strip
    ctx.fillStyle = COLORS.sand;
    ctx.fillRect(0, floorY, LOGICAL_W, FLOOR_H);
    drawTextileHatch(ctx, 0, floorY, LOGICAL_W, FLOOR_H, 10, 'rgba(22, 20, 19, 0.1)', false);

    ctx.strokeStyle = COLORS.ink;
    ctx.lineWidth = 1.8;
    ctx.beginPath();
    ctx.moveTo(0, floorY);
    ctx.lineTo(LOGICAL_W, floorY);
    ctx.stroke();

    // Moving tailor's measuring-tape cm ticks along floor edge
    const tickSpacing = 20;
    const tickStart = -(sim.scrollOffset % tickSpacing);
    ctx.strokeStyle = 'rgba(22, 20, 19, 0.45)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    let tickIdx = Math.floor(sim.scrollOffset / tickSpacing);
    for (let tx = tickStart; tx < LOGICAL_W; tx += tickSpacing) {
      const isMajor = tickIdx % 5 === 0;
      ctx.moveTo(tx, floorY);
      ctx.lineTo(tx, floorY + (isMajor ? 13 : 7));
      tickIdx += 1;
    }
    ctx.stroke();

    // 4. Continuous Trailing Kiln Terracotta Running-Stitch Thread
    if (sim.trail.length > 1) {
      ctx.save();
      ctx.strokeStyle = COLORS.terracotta;
      ctx.lineWidth = 2.4;
      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      ctx.setLineDash([8, 6]);
      ctx.beginPath();
      const firstPt = sim.trail[0];
      if (firstPt) {
        ctx.moveTo(firstPt.x, firstPt.y);
        for (let i = 1; i < sim.trail.length; i++) {
          const pt = sim.trail[i];
          if (pt) ctx.lineTo(pt.x, pt.y);
        }
      }
      ctx.stroke();
      ctx.restore();
    }

    // 5. Stitch Spark Particles
    for (const spark of sim.sparks) {
      const alpha = Math.max(0, spark.life / spark.maxLife);
      ctx.fillStyle = `rgba(184, 66, 41, ${alpha.toFixed(2)})`;
      ctx.beginPath();
      ctx.arc(spark.x, spark.y, 2.5 * alpha + 0.8, 0, Math.PI * 2);
      ctx.fill();
    }

    // 6. Tailor's Sewing Needle
    const pitch =
      sim.status === 'idle'
        ? Math.sin(sim.elapsed * 2.2) * 0.06
        : Math.max(-0.46, Math.min(0.62, sim.needleVy / 540));
    const displayY =
      sim.status === 'idle' ? sim.needleY + Math.sin(sim.elapsed * 2.6) * 5 : sim.needleY;
    drawTailorsNeedle(ctx, NEEDLE_X, displayY, pitch);

    // 7. Floating "+ 04 Swatches ✓" Callouts
    for (const callout of sim.callouts) {
      const alpha = Math.min(1, callout.life * 1.6);
      ctx.save();
      ctx.font = '600 12px ui-monospace, SFMono-Regular, Menlo, monospace';
      ctx.fillStyle = `rgba(45, 90, 61, ${alpha.toFixed(2)})`;
      ctx.textAlign = 'center';
      ctx.fillText(callout.text, callout.x, callout.y);
      ctx.restore();
    }

    // 8. Minimal Drafting-Ink Corner Registration Marks
    ctx.strokeStyle = 'rgba(22, 20, 19, 0.35)';
    ctx.lineWidth = 1.2;
    const m = 10;
    const len = 10;
    ctx.beginPath();
    // Top-left
    ctx.moveTo(m, m + len);
    ctx.lineTo(m, m);
    ctx.lineTo(m + len, m);
    // Top-right
    ctx.moveTo(LOGICAL_W - m - len, m);
    ctx.lineTo(LOGICAL_W - m, m);
    ctx.lineTo(LOGICAL_W - m, m + len);
    ctx.stroke();
  }, []);

  // Initialize idle scene and paint initial frame cleanly
  useEffect(() => {
    buildInitialIdleScene();
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = LOGICAL_W * dpr;
    canvas.height = LOGICAL_H * dpr;
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    renderCanvas(ctx);
  }, [buildInitialIdleScene, renderCanvas]);

  // Run rAF loop ONLY while actively playing (zero idle CPU drain on homepage!)
  useEffect(() => {
    if (status !== 'playing') {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        renderCanvas(ctx);
      }
      return;
    }

    let frameId = 0;
    let lastTime = performance.now();
    const floorY = LOGICAL_H - FLOOR_H;

    const tick = (now: number) => {
      const dt = Math.min((now - lastTime) / 1000, 0.045); // cap dt for tab switches
      lastTime = now;

      const sim = simRef.current;
      if (sim.status !== 'playing') return;

      sim.elapsed += dt;
      sim.scrollOffset += SCROLL_SPEED * dt;

      // Needle physics
      sim.needleVy += GRAVITY * dt;
      sim.needleY += sim.needleVy * dt;

      // Ceiling gentle clamp (keep inside top edge cleanly)
      if (sim.needleY < 16) {
        sim.needleY = 16;
        sim.needleVy = Math.max(0, sim.needleVy);
      }

      // Advance terracotta thread trail backward with horizontal scroll
      const pitch = Math.max(-0.46, Math.min(0.62, sim.needleVy / 540));
      const eyeX = NEEDLE_X - Math.cos(pitch) * 24;
      const eyeY = sim.needleY - Math.sin(pitch) * 24;
      for (const pt of sim.trail) {
        pt.x -= SCROLL_SPEED * dt;
      }
      const head = sim.trail[0];
      if (!head || Math.hypot(eyeX - head.x, eyeY - head.y) > 5) {
        sim.trail.unshift({ x: eyeX, y: eyeY });
      }
      while (sim.trail.length > 52) {
        sim.trail.pop();
      }

      // Update sparks & floating callouts
      for (const s of sim.sparks) {
        s.x += s.vx * dt;
        s.y += s.vy * dt;
        s.life -= dt;
      }
      sim.sparks = sim.sparks.filter((s) => s.life > 0);

      for (const c of sim.callouts) {
        c.y -= 28 * dt;
        c.life -= dt;
      }
      sim.callouts = sim.callouts.filter((c) => c.life > 0);

      // Advance fabric bolt gates & spawn remaining steps up to 11 Final Dispatch
      for (const gate of sim.gates) {
        gate.x -= SCROLL_SPEED * dt;

        // Check milestone collection as needle passes through gate center
        if (!gate.collected && gate.x + gate.width / 2 <= NEEDLE_X + 18) {
          gate.collected = true;
          sim.collectedCount += 1;
          const step = COLLECTION_STITCH_STEPS[gate.stepIndex];
          setCollectedCount(sim.collectedCount);
          setInspectedIndex(gate.stepIndex);
          updateBest(sim.collectedCount);

          // Spawn terracotta stitch celebration sparks
          for (let k = 0; k < 10; k++) {
            const a = (Math.PI * 2 * k) / 10;
            sim.sparks.push({
              x: NEEDLE_X + 10,
              y: gate.gapY,
              vx: Math.cos(a) * (55 + Math.random() * 55),
              vy: Math.sin(a) * (55 + Math.random() * 55),
              life: 0.45,
              maxLife: 0.45,
            });
          }
          if (step) {
            sim.callouts.push({
              x: NEEDLE_X + 24,
              y: sim.needleY - 24,
              text: `✓ ${step.index} ${step.shortLabel}`,
              life: 0.95,
            });
          }

          if (sim.collectedCount >= TOTAL_STEPS) {
            sim.status = 'won';
            sim.crashedAt = performance.now();
            setStatus('won');
            playAtelierTone(audioCtxRef, mutedRef.current, 'win');
          } else {
            playAtelierTone(audioCtxRef, mutedRef.current, 'collect');
          }
        }

        // Collision check against top spool/bolt and bottom bolt/spool (forgiving hitbox)
        const hitLeft = gate.x + 8;
        const hitRight = gate.x + gate.width - 8;
        const topEdge = gate.gapY - gate.gapHeight / 2 + 4;
        const bottomEdge = gate.gapY + gate.gapHeight / 2 - 4;

        if (
          NEEDLE_X + NEEDLE_RADIUS > hitLeft &&
          NEEDLE_X - NEEDLE_RADIUS < hitRight &&
          (sim.needleY - NEEDLE_RADIUS < topEdge || sim.needleY + NEEDLE_RADIUS > bottomEdge)
        ) {
          sim.status = 'crashed';
          sim.crashedAt = performance.now();
          setStatus('crashed');
          playAtelierTone(audioCtxRef, mutedRef.current, 'snag');
        }
      }

      // Spawn next sequential step gate when needed
      const lastGate = sim.gates[sim.gates.length - 1];
      if (
        sim.nextStepToSpawn < TOTAL_STEPS &&
        (!lastGate || lastGate.x < LOGICAL_W - GATE_SPACING + 110)
      ) {
        const safeMinY = 104;
        const safeMaxY = floorY - 104;
        const prevY = lastGate ? lastGate.gapY : LOGICAL_H * 0.45;
        const delta = (Math.random() - 0.5) * 140;
        const gapY = Math.max(safeMinY, Math.min(safeMaxY, prevY + delta));
        const stepIdx = sim.nextStepToSpawn;
        sim.gates.push({
          id: stepIdx,
          stepIndex: stepIdx,
          x: (lastGate ? lastGate.x : LOGICAL_W) + GATE_SPACING,
          width: GATE_WIDTH,
          gapY,
          gapHeight: GAP_HEIGHT,
          collected: false,
          styleVariant: stepIdx % 2 === 0 ? 'spool-bolt' : 'bolt-spool',
        });
        sim.nextStepToSpawn += 1;
      }

      // Prune off-screen gates
      sim.gates = sim.gates.filter((g) => g.x + g.width > -40);

      // Floor collision (cutting mat)
      if (sim.needleY + NEEDLE_RADIUS >= floorY) {
        sim.needleY = floorY - NEEDLE_RADIUS;
        sim.status = 'crashed';
        sim.crashedAt = performance.now();
        setStatus('crashed');
        playAtelierTone(audioCtxRef, mutedRef.current, 'snag');
      }

      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        renderCanvas(ctx);
      }

      if (sim.status === 'playing') {
        frameId = requestAnimationFrame(tick);
      }
    };

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [status, renderCanvas, updateBest]);

  const currentNextStep =
    COLLECTION_STITCH_STEPS[Math.min(collectedCount, TOTAL_STEPS - 1)] ??
    COLLECTION_STITCH_STEPS[0];
  const inspectedStep = COLLECTION_STITCH_STEPS[inspectedIndex] ?? COLLECTION_STITCH_STEPS[0];

  return (
    <SectionBand
      id="atelier-playground"
      surface="dark"
      spacing="default"
      hairlineTop
      hairlineBottom
      aria-labelledby="atelier-playground-heading"
    >
      <Container className="space-y-8">
        {/* Editorial Intro Header */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl space-y-3">
            <Eyebrow tone="on-dark">{COLLECTION_STITCH_GAME_COPY.eyebrow}</Eyebrow>
            <h2
              id="atelier-playground-heading"
              className="text-display-section font-medium text-[var(--text-on-dark)]"
            >
              {COLLECTION_STITCH_GAME_COPY.headingStem}{' '}
              <span className="font-editorial-italic">
                {COLLECTION_STITCH_GAME_COPY.headingEmphasis}
              </span>
            </h2>
            <p className="text-body-lead text-[var(--text-on-dark-muted)]">
              {COLLECTION_STITCH_GAME_COPY.subheading}
            </p>
          </div>

          {/* Live HUD & Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-on-dark)]">
              <span className="text-[var(--text-on-dark-muted)]">Threaded</span>
              <span className="font-semibold text-[var(--accent-on-dark-text)]">
                {String(collectedCount).padStart(2, '0')} / {TOTAL_STEPS}
              </span>
            </div>

            <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] px-3.5 py-1.5 font-mono text-xs text-[var(--text-on-dark)]">
              <span className="text-[var(--text-on-dark-muted)]">Best</span>
              <span>
                {String(bestCount).padStart(2, '0')} / {TOTAL_STEPS}
              </span>
            </div>

            <button
              type="button"
              onClick={toggleMuted}
              aria-pressed={!muted}
              aria-label={muted ? 'Unmute studio sound effects' : 'Mute studio sound effects'}
              className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] text-[var(--text-on-dark)] transition-colors hover:border-[var(--accent-on-dark-text)] hover:text-[var(--accent-on-dark-text)]"
            >
              {muted ? (
                <VolumeX aria-hidden="true" className="h-4 w-4" />
              ) : (
                <Volume2 aria-hidden="true" className="h-4 w-4" />
              )}
            </button>

            {status !== 'idle' ? (
              <button
                type="button"
                onClick={resetToIdle}
                aria-label="Reset atelier game"
                className="inline-flex h-9 cursor-pointer items-center gap-1.5 rounded-full border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] px-3.5 font-mono text-xs text-[var(--text-on-dark)] transition-colors hover:border-[var(--accent-on-dark-text)] hover:text-[var(--accent-on-dark-text)]"
              >
                <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                <span>Reset</span>
              </button>
            ) : null}
          </div>
        </div>

        {/* Pinned Drafting-Paper Atelier Game Board */}
        <div className="relative mx-auto max-w-5xl rounded-[var(--radius-panel)] border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] p-2.5 shadow-[0_28px_60px_-28px_rgba(0,0,0,0.75)] sm:p-4">
          <div
            role="application"
            tabIndex={0}
            aria-label="Thread the collection game. Click, tap, or press Space to lift the tailor’s needle through fabric bolts and collect all 11 collection steps from First brief to Final dispatch."
            data-game-status={status}
            onPointerDown={(event) => {
              // Avoid stealing clicks from overlay links/buttons
              if ((event.target as HTMLElement).closest('a, button')) return;
              event.preventDefault();
              event.currentTarget.focus();
              triggerStitchInput();
            }}
            onKeyDown={(event) => {
              if (event.code === 'Space' || event.key === ' ' || event.key === 'ArrowUp') {
                event.preventDefault();
                triggerStitchInput();
              } else if (event.key === 'r' || event.key === 'R') {
                event.preventDefault();
                resetToIdle();
              }
            }}
            className="relative aspect-[860/420] min-h-[16rem] w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border-light)] bg-[#FAF8F5] select-none outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-on-dark-text)]"
          >
            <canvas
              ref={canvasRef}
              width={LOGICAL_W}
              height={LOGICAL_H}
              className="block h-full w-full"
            />

            {/* Top-left subtle next-step indicator during play */}
            {status === 'playing' && currentNextStep ? (
              <div className="pointer-events-none absolute left-4 top-3.5 rounded-full border border-[var(--border-light)] bg-[#FAF8F5]/92 px-3 py-1 font-mono text-[0.6875rem] text-[var(--text-on-light)] backdrop-blur-xs">
                Next:{' '}
                <span className="font-semibold text-[var(--accent-text-on-light)]">
                  {currentNextStep.index} {currentNextStep.label}
                </span>
              </div>
            ) : null}

            {/* Idle Start Overlay */}
            {status === 'idle' ? (
              <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center bg-[#FAF8F5]/45 px-4 text-center backdrop-blur-[1px]">
                <div className="pointer-events-auto max-w-md space-y-3 rounded-2xl border border-[var(--border-light)] bg-[#FAF8F5]/95 px-6 py-5 shadow-sm">
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--accent-text-on-light)]">
                    01 First brief → 11 Final dispatch
                  </p>
                  <p className="font-serif text-xl italic text-[var(--text-on-light)] sm:text-2xl">
                    {COLLECTION_STITCH_GAME_COPY.idlePrompt}
                  </p>
                  <p className="text-xs leading-relaxed text-[var(--text-on-light-muted)]">
                    {COLLECTION_STITCH_GAME_COPY.idleHint}
                  </p>
                  <div className="pt-1">
                    <button
                      type="button"
                      onClick={startNewRun}
                      className="inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--surface-dark)] px-5 py-2 text-xs font-medium text-[var(--text-on-dark)] transition-colors hover:bg-[var(--accent-primary)]"
                    >
                      <span>Start threading</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Snagged / Crashed Overlay */}
            {status === 'crashed' ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#161413]/35 px-4 text-center backdrop-blur-[1.5px]">
                <div className="max-w-md space-y-3 rounded-2xl border border-[var(--border-light)] bg-[#FAF8F5] px-6 py-5 shadow-lg">
                  <p className="font-serif text-2xl italic text-[var(--status-error)]">
                    {COLLECTION_STITCH_GAME_COPY.crashedHeading}
                  </p>
                  <p className="text-sm text-[var(--text-on-light)]">
                    {collectedCount === 0
                      ? 'Stopped before 01 First brief — give the needle a steadier lift.'
                      : `Threaded ${collectedCount} of ${TOTAL_STEPS} steps — reached ${currentNextStep?.index ?? '11'} ${currentNextStep?.label ?? ''}.`}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={startNewRun}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--accent-primary)] px-5 py-2 text-xs font-medium text-white transition-colors hover:bg-[var(--accent-primary-hover)]"
                    >
                      <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Thread again</span>
                    </button>
                    <Link
                      href="/#enquiry"
                      className="text-xs font-medium text-[var(--accent-text-on-light)] underline underline-offset-4 hover:text-[var(--text-on-light)]"
                    >
                      Let Meridio handle the handovers
                    </Link>
                  </div>
                </div>
              </div>
            ) : null}

            {/* Completed All 11 Steps Overlay */}
            {status === 'won' ? (
              <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#161413]/35 px-4 text-center backdrop-blur-[1.5px]">
                <div className="max-w-md space-y-3 rounded-2xl border border-[var(--border-light)] bg-[#FAF8F5] px-6 py-5 shadow-lg">
                  <p className="font-mono text-[0.6875rem] uppercase tracking-[0.14em] text-[var(--status-check)]">
                    11 / 11 Steps Connected
                  </p>
                  <p className="font-serif text-2xl italic text-[var(--text-on-light)]">
                    {COLLECTION_STITCH_GAME_COPY.wonHeading}
                  </p>
                  <p className="text-sm text-[var(--text-on-light-muted)]">
                    {COLLECTION_STITCH_GAME_COPY.wonSubheading}
                  </p>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
                    <button
                      type="button"
                      onClick={startNewRun}
                      className="inline-flex cursor-pointer items-center gap-1.5 rounded-full bg-[var(--surface-dark)] px-5 py-2 text-xs font-medium text-[var(--text-on-dark)] transition-colors hover:bg-[var(--accent-primary)]"
                    >
                      <RotateCcw aria-hidden="true" className="h-3.5 w-3.5" />
                      <span>Thread another</span>
                    </button>
                    <Link
                      href="/#enquiry"
                      className="inline-flex items-center gap-1 text-xs font-medium text-[var(--accent-text-on-light)] underline underline-offset-4 hover:text-[var(--text-on-light)]"
                    >
                      <span>Start your real collection</span>
                      <ArrowRight aria-hidden="true" className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>
              </div>
            ) : null}
          </div>
        </div>

        {/* All 11 Sequential Steps Stitched Progress Rail + Accessible Step Inspector */}
        <div className="mx-auto max-w-5xl space-y-4">
          <ol
            aria-label="All 11 collection steps from first brief to final dispatch"
            className="grid grid-cols-2 gap-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6"
          >
            {COLLECTION_STITCH_STEPS.map((step, idx) => {
              const isCollected = idx < collectedCount;
              const isSelected = idx === inspectedIndex;

              return (
                <li key={step.id}>
                  <button
                    type="button"
                    onClick={() => setInspectedIndex(idx)}
                    aria-pressed={isSelected}
                    className={`flex w-full cursor-pointer items-center justify-between gap-2 rounded-xl border px-3 py-2 text-left transition-colors ${
                      isCollected
                        ? 'border-[var(--accent-on-dark-text)]/60 bg-[var(--accent-primary)]/20 text-[var(--text-on-dark)]'
                        : isSelected
                          ? 'border-[var(--text-on-dark-muted)] bg-[var(--surface-dark-elevated)] text-[var(--text-on-dark)]'
                          : 'border-[var(--border-dark)] bg-[var(--surface-dark-elevated)]/60 text-[var(--text-on-dark-muted)] hover:border-[var(--text-on-dark-muted)] hover:text-[var(--text-on-dark)]'
                    }`}
                  >
                    <span className="flex min-w-0 items-center gap-1.5">
                      <span
                        className={`font-mono text-[0.6875rem] ${
                          isCollected
                            ? 'text-[var(--accent-on-dark-text)]'
                            : 'text-[var(--text-on-dark-muted)]'
                        }`}
                      >
                        {step.index}
                      </span>
                      <span className="truncate text-xs font-medium">{step.label}</span>
                    </span>
                    {isCollected ? (
                      <Check
                        aria-hidden="true"
                        className="h-3.5 w-3.5 shrink-0 text-[var(--accent-on-dark-text)]"
                      />
                    ) : null}
                  </button>
                </li>
              );
            })}
          </ol>

          {/* Inspected Step Plain-English Explanation (Accessible Non-Arcade Guide) */}
          {inspectedStep ? (
            <div className="flex flex-col justify-between gap-2 rounded-xl border border-[var(--border-dark)] bg-[var(--surface-dark-elevated)] px-4 py-3 sm:flex-row sm:items-center">
              <p className="text-sm text-[var(--text-on-dark)]">
                <span className="mr-2 font-mono text-xs text-[var(--accent-on-dark-text)]">
                  {inspectedStep.index} · {inspectedStep.label}
                </span>
                <span className="text-[var(--text-on-dark-muted)]">{inspectedStep.detail}</span>
              </p>
              <span className="shrink-0 font-mono text-[0.6875rem] uppercase tracking-[0.1em] text-[var(--text-on-dark-muted)]">
                Click any step to inspect
              </span>
            </div>
          ) : null}
        </div>
      </Container>
    </SectionBand>
  );
}
