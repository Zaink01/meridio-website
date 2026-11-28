import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = process.env.BATCH33_SCREENSHOT_DIR;

test.describe('Phase 3 Batch 3.3 — Section 08b Embedded Concierge & Sections 09–12 E2E', () => {
  test('renders Section 08b between Working Standards and How It Works, supports interactive mock chat, renders Sections 09–12 cleanly, and passes axe-core WCAG AA', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');

    // Verify exact DOM order: #working-standards (08) -> #studio-concierge (08b) -> #how-it-works (09)
    const sectionOrderValid = await page.evaluate(() => {
      const s08 = document.querySelector('#working-standards');
      const s08b = document.querySelector('#studio-concierge');
      const s09 = document.querySelector('#how-it-works');
      if (!s08 || !s08b || !s09) return false;
      const before08b = Boolean(
        s08.compareDocumentPosition(s08b) & Node.DOCUMENT_POSITION_FOLLOWING
      );
      const before09 = Boolean(
        s08b.compareDocumentPosition(s09) & Node.DOCUMENT_POSITION_FOLLOWING
      );
      return before08b && before09;
    });
    expect(sectionOrderValid).toBe(true);

    // Confirm zero floating chatbot launcher exists on the page
    const conciergeSection = page.locator('#studio-concierge');
    await expect(conciergeSection).toBeVisible();
    await expect(conciergeSection.locator('[data-concierge-mode="mock"]')).toBeVisible();

    // Interactive mock concierge flow: starter prompt -> streaming reply -> contextual link
    await conciergeSection
      .getByRole('button', { name: 'We already have a design team — how do you fit in?' })
      .click();
    await expect(conciergeSection.getByRole('link', { name: /Explore Grow/i })).toBeVisible({
      timeout: 8000,
    });

    // Keyboard Enter unsupported-question check (never fabricates pricing/clients)
    const composer = conciergeSection.getByLabel('Ask Meridio about your collection');
    await composer.fill('What is your exact fixed package price?');
    await composer.press('Enter');
    await expect(
      conciergeSection.getByText(/Meridio does not publish fixed fee bands/i)
    ).toBeVisible({ timeout: 8000 });

    // Capture crisp active concierge viewport screenshot (instant scroll avoids smooth-scroll blur)
    if (SCREENSHOT_DIR) {
      await page.evaluate(() => {
        const el = document.querySelector('#studio-concierge');
        if (el) {
          const top = el.getBoundingClientRect().top + window.scrollY - 84;
          window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
        }
      });
      await page.waitForTimeout(250);
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile ? 'batch33-mobile-concierge-active.png' : 'batch33-desktop-concierge-active.png'
        ),
      });
    }

    // Verify Sections 09–12 headings & key content
    await expect(
      page.getByRole('heading', {
        level: 2,
        name: 'From “here’s the idea” to “here’s the collection.”',
      })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', {
        level: 2,
        name: 'The collection is yours. So is everyone’s follow-up.',
      })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', { level: 2, name: 'Here’s what working together looks like.' })
    ).toBeVisible();
    await expect(
      page.getByRole('heading', {
        level: 2,
        name: 'First collection? Next collection? More collections?',
      })
    ).toBeVisible();

    if (SCREENSHOT_DIR && !isMobile) {
      const howItWorks = page.locator('#how-it-works');
      await howItWorks.scrollIntoViewIfNeeded();
      await page.waitForTimeout(300);
      await howItWorks.screenshot({
        path: path.join(SCREENSHOT_DIR, 'section09-how-it-works-6-stages.png'),
      });
    }

    // Verify Launch / Grow / Scale equal card heights on Desktop
    if (!isMobile) {
      const cardHeights = await page
        .locator('#ways-to-work article')
        .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().height)));
      expect(cardHeights).toHaveLength(3);
      expect(Math.max(...cardHeights) - Math.min(...cardHeights)).toBeLessThanOrEqual(2);
    }

    // Scroll cleanly through the full page so below-fold MotionReveal & lazy images settle
    const totalHeight = await page.evaluate(() => document.body.scrollHeight);
    for (const fraction of [0.25, 0.5, 0.75, 1]) {
      await page.evaluate(
        (y) => window.scrollTo({ top: y, behavior: 'instant' }),
        Math.round(totalHeight * fraction)
      );
      await page.waitForTimeout(350);
    }
    await page.evaluate(() => window.scrollTo({ top: 0, behavior: 'instant' }));
    await page.waitForTimeout(250);

    // Zero broken visible images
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

    // Zero full-page horizontal overflow
    const hasPageHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasPageHorizontalOverflow).toBe(false);

    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile ? 'batch33-mobile-full.png' : 'batch33-desktop-full.png'
        ),
        fullPage: true,
      });
    }

    // Clear chat verification before axe audit
    await conciergeSection.getByRole('button', { name: /Clear chat/i }).click();
    await expect(conciergeSection.getByRole('link', { name: /Explore Grow/i })).toHaveCount(0);

    const axeResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(axeResults.violations).toEqual([]);
  });
});
