import { describe, expect, it } from 'vitest';
import { MERIDIO_DIRECTION_A_PALETTE as P } from '@/styles/palette';

function hexToRgb(hex: string): [number, number, number] {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return [r, g, b];
}

function linearizeChannel(channel255: number): number {
  const srgb = channel255 / 255;
  return srgb <= 0.03928 ? srgb / 12.92 : Math.pow((srgb + 0.055) / 1.055, 2.4);
}

function relativeLuminance(hex: string): number {
  const [r, g, b] = hexToRgb(hex);
  return 0.2126 * linearizeChannel(r) + 0.7152 * linearizeChannel(g) + 0.0722 * linearizeChannel(b);
}

function wcagContrastRatio(fg: string, bg: string): number {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);
  return Number(((lighter + 0.05) / (darker + 0.05)).toFixed(2));
}

describe('Direction A Palette — Independent WCAG 2.1 AA Contrast Verification', () => {
  const normalTextPairs: Array<{ name: string; fg: string; bg: string; min: number }> = [
    { name: 'Primary ink on Atelier Ecru', fg: P.textOnLight, bg: P.surfaceLight, min: 4.5 },
    { name: 'Primary ink on Pattern Paper (Sand)', fg: P.textOnLight, bg: P.surfaceSand, min: 4.5 },
    { name: 'Muted ink on Atelier Ecru', fg: P.textOnLightMuted, bg: P.surfaceLight, min: 4.5 },
    {
      name: 'Muted ink on Pattern Paper (Sand)',
      fg: P.textOnLightMuted,
      bg: P.surfaceSand,
      min: 4.5,
    },
    { name: 'Primary Ecru on Deep Ink Charcoal', fg: P.textOnDark, bg: P.surfaceDark, min: 4.5 },
    { name: 'Primary Ecru on Warm Umber', fg: P.textOnDark, bg: P.surfaceDarkElevated, min: 4.5 },
    { name: 'Muted Ecru on Deep Ink Charcoal', fg: P.textOnDarkMuted, bg: P.surfaceDark, min: 4.5 },
    {
      name: 'Muted Ecru on Warm Umber',
      fg: P.textOnDarkMuted,
      bg: P.surfaceDarkElevated,
      min: 4.5,
    },
    { name: 'White CTA text on Kiln Terracotta', fg: P.white, bg: P.accentPrimary, min: 4.5 },
    { name: 'White CTA text on Terracotta Hover', fg: P.white, bg: P.accentPrimaryHover, min: 4.5 },
    {
      name: 'Terracotta link text on Atelier Ecru',
      fg: P.accentTextOnLight,
      bg: P.surfaceLight,
      min: 4.5,
    },
    {
      name: 'Terracotta link text on Warm Sand',
      fg: P.accentTextOnLight,
      bg: P.surfaceSand,
      min: 4.5,
    },
    {
      name: 'Terracotta accent text on Deep Ink',
      fg: P.accentOnDarkText,
      bg: P.surfaceDark,
      min: 4.5,
    },
    {
      name: 'Terracotta accent text on Warm Umber',
      fg: P.accentOnDarkText,
      bg: P.surfaceDarkElevated,
      min: 4.5,
    },
    {
      name: 'Primary ink on Terracotta Blush (Comparison Col)',
      fg: P.textOnLight,
      bg: P.accentTint,
      min: 4.5,
    },
    { name: 'Studio Pine check on Atelier Ecru', fg: P.statusCheck, bg: P.surfaceLight, min: 4.5 },
    {
      name: 'Studio Pine check on Terracotta Blush',
      fg: P.statusCheck,
      bg: P.accentTint,
      min: 4.5,
    },
    { name: 'Error crimson on Atelier Ecru', fg: P.statusError, bg: P.surfaceLight, min: 4.5 },
    { name: 'White text on Signature Coral', fg: P.white, bg: P.signatureCoral, min: 4.5 },
    { name: 'White text on Signature Forest', fg: P.white, bg: P.signatureForest, min: 4.5 },
    { name: 'Primary ink on CTA Band Strong', fg: P.textOnLight, bg: P.surfaceStrong, min: 4.5 },
  ];

  for (const pair of normalTextPairs) {
    it(`${pair.name} (${pair.fg} on ${pair.bg}) meets WCAG AA >= ${pair.min}:1`, () => {
      const ratio = wcagContrastRatio(pair.fg, pair.bg);
      expect(ratio).toBeGreaterThanOrEqual(pair.min);
    });
  }
});
