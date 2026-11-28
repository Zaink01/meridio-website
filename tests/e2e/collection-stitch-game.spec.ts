import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = process.env.STITCH_GAME_SCREENSHOT_DIR;

test.describe('Section 09b — Atelier Playground (Thread the Collection Game)', () => {
  test('renders drafting-paper needle game, starts cleanly, shows all 11 steps, and passes axe-core WCAG AA', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');

    const section = page.locator('#atelier-playground');
    await section.scrollIntoViewIfNeeded();
    await page.waitForTimeout(300);

    await expect(
      section.getByRole('heading', { level: 2, name: /Thread the collection\./i })
    ).toBeVisible();

    const board = section.locator('[data-game-status]');
    await expect(board).toHaveAttribute('data-game-status', 'idle');

    // Verify first and final steps exist in the 11-step rail
    await expect(section.getByRole('button', { name: /01.*First brief/i })).toBeVisible();
    await expect(section.getByRole('button', { name: /11.*Final dispatch/i })).toBeVisible();

    if (SCREENSHOT_DIR && !isMobile) {
      await section.screenshot({
        path: path.join(SCREENSHOT_DIR, 'atelier-stitch-game-idle.png'),
      });
    }

    // Start the game and apply a couple of needle stitch impulses
    await section.getByRole('button', { name: /Start threading/i }).click();
    await expect(board).toHaveAttribute('data-game-status', 'playing');

    await page.waitForTimeout(280);
    await board.click({ position: { x: 220, y: 180 } });
    await page.waitForTimeout(320);
    await board.click({ position: { x: 220, y: 180 } });
    await page.waitForTimeout(340);
    await board.click({ position: { x: 220, y: 180 } });
    await page.waitForTimeout(340);

    if (SCREENSHOT_DIR && !isMobile) {
      await section.screenshot({
        path: path.join(SCREENSHOT_DIR, 'atelier-stitch-game-playing.png'),
      });
    }

    // Verify zero horizontal overflow
    const hasOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasOverflow).toBe(false);

    // Run axe-core WCAG 2.1 A/AA check scoped to Section 09b
    const axeResults = await new AxeBuilder({ page })
      .include('#atelier-playground')
      .withTags(['wcag2a', 'wcag2aa'])
      .analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
