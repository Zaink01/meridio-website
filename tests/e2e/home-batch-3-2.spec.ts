import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = process.env.BATCH32_SCREENSHOT_DIR;

test.describe('Phase 3 Batch 3.2 — Homepage Sections 05–08 E2E & Accessibility', () => {
  test('renders Sections 05–08 cleanly with interactive services, locked comparison table, zero page overflow, and zero WCAG AA violations', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');

    // Section 05 — Services + Section 9 Market Intelligence spotlight
    await expect(
      page.getByRole('heading', { level: 2, name: 'Good ideas need a lot of good decisions.' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', {
        level: 3,
        name: 'A creative point of view. A commercial reason behind it.',
      })
    ).toBeVisible();

    if (!isMobile) {
      const sourcingBtn = page.getByRole('button', { name: /Find the right production fit/i });
      await sourcingBtn.click();
      await expect(sourcingBtn).toHaveAttribute('aria-pressed', 'true');
    }

    // Section 06 — Studio Work
    await expect(
      page.getByRole('heading', { level: 2, name: 'See what goes into a collection.' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: 'The thinking behind the range' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 3, name: 'What changed after the fitting' })
    ).toBeVisible();

    // Section 07 — Locked 10×4 Comparison Table
    const compareSection = page.locator('#compare');
    await expect(
      compareSection.getByRole('heading', { level: 2, name: 'See how the support adds up.' })
    ).toBeVisible();
    await expect(compareSection.getByText('10/10')).toBeVisible();
    await expect(compareSection.getByText('6/10')).toBeVisible();

    if (isMobile) {
      await expect(compareSection.getByText(/Swipe to compare providers/i)).toBeVisible();
      const tableRegion = compareSection.getByRole('region');
      const isInternallyScrollable = await tableRegion.evaluate(
        (el) => el.scrollWidth > el.clientWidth
      );
      expect(isInternallyScrollable).toBe(true);
    }

    // Section 08 — Working Standards
    await expect(
      page.getByRole('heading', { level: 2, name: 'You should know what you’re saying yes to.' })
    ).toBeVisible();
    await expect(
      page.getByRole('link', { name: /How we assess production partners/i })
    ).toBeVisible();

    // Scroll smoothly through full page so lazy images & below-fold reveals settle
    const totalHeight = await page.evaluate(() => document.body.scrollHeight);
    for (const fraction of [0.25, 0.5, 0.75, 1]) {
      await page.evaluate((y) => window.scrollTo(0, y), Math.round(totalHeight * fraction));
      await page.waitForTimeout(350);
    }
    await page.evaluate(() => window.scrollTo(0, 0));
    await page.waitForTimeout(250);

    // Verify zero broken visible images across all sections 01–08
    const brokenImageCount = await page.evaluate(async () => {
      const imgs = Array.from(document.querySelectorAll('img')).filter(
        (img) => img.getBoundingClientRect().width > 0 && img.getBoundingClientRect().height > 0
      );
      await Promise.all(
        imgs.map((img) =>
          img.complete
            ? Promise.resolve()
            : new Promise<void>((resolve) => {
                img.addEventListener('load', () => resolve(), { once: true });
                img.addEventListener('error', () => resolve(), { once: true });
              })
        )
      );
      return imgs.filter((img) => !img.complete || img.naturalWidth === 0).length;
    });
    expect(brokenImageCount).toBe(0);

    // Zero full-page horizontal overflow (table scrolls strictly inside its container)
    const hasPageHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasPageHorizontalOverflow).toBe(false);

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile ? 'batch32-mobile-full.png' : 'batch32-desktop-full.png'
        ),
        fullPage: true,
      });

      await page.evaluate(() => {
        const el = document.querySelector('#compare');
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo(0, Math.max(0, top));
        }
      });
      await page.waitForTimeout(300);
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile ? 'batch32-mobile-comparison.png' : 'batch32-desktop-comparison.png'
        ),
      });
    }

    const axeResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
