import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = process.env.PHASE2_SCREENSHOT_DIR;

test.describe('Phase 2 Foundation — Visual, Navigation & Accessibility Checks', () => {
  test('renders foundation preview with zero horizontal overflow and zero WCAG AA violations', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');
    await expect(page.getByRole('heading', { level: 1 })).toBeVisible();

    const hasHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasHorizontalOverflow).toBe(false);

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile ? 'phase2-mobile-full.png' : 'phase2-desktop-full.png'
        ),
        fullPage: true,
      });
    }

    const axeResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('desktop dropdown menu opens, displays links, and closes on Escape', async ({
    page,
    isMobile,
  }) => {
    test.skip(isMobile, 'Desktop dropdown check');
    await page.goto('/');

    const servicesBtn = page.getByRole('button', { name: 'Services' });
    await servicesBtn.click();
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('link', { name: /Market intelligence/i })).toBeVisible();

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'phase2-desktop-dropdown.png'),
      });
    }

    await page.keyboard.press('Escape');
    await expect(servicesBtn).toHaveAttribute('aria-expanded', 'false');
  });

  test('mobile navigation drawer opens, expands Ways to work, and closes cleanly', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Mobile drawer check');
    await page.goto('/');

    await page.getByRole('button', { name: 'Open navigation menu' }).click();
    const waysBtn = page.getByRole('button', { name: 'Ways to work' });
    await expect(waysBtn).toBeVisible();
    await waysBtn.click();
    await expect(page.getByRole('link', { name: /Launch/i }).first()).toBeVisible();

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(SCREENSHOT_DIR, 'phase2-mobile-drawer.png'),
      });
    }

    await page.getByRole('button', { name: 'Close navigation menu' }).click();
    await expect(waysBtn).toBeHidden();
  });

  test('secondary route stubs resolve cleanly with shared layout', async ({ page }) => {
    for (const route of [
      '/launch',
      '/grow',
      '/scale',
      '/work',
      '/about',
      '/contact',
      '/become-a-partner',
    ]) {
      const response = await page.goto(route);
      expect(response?.status()).toBe(200);
      await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
    }
  });
});
