import path from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

const SCREENSHOT_DIR = process.env.PHASE35_SCREENSHOT_DIR;

test.describe('Phase 3.5 — Section 06 Two-Row Opposing Portfolio Marquee E2E', () => {
  test('renders opposing continuous rows with zero gaps, supports pause/resume, loads all images, prevents overflow, and passes axe-core', async ({
    page,
    isMobile,
  }) => {
    await page.goto('/');

    const studioWork = page.locator('#studio-work');
    const marquee = studioWork.getByTestId('studio-work-marquee');
    await expect(marquee).toBeVisible();

    // Scroll Section 06 cleanly into view (instant avoids smooth-scroll blur)
    await page.evaluate(() => {
      const el = document.querySelector('#studio-work');
      if (el) {
        const top = el.getBoundingClientRect().top + window.scrollY - 76;
        window.scrollTo({ top: Math.max(0, top), behavior: 'instant' });
      }
    });
    await page.waitForTimeout(350);

    // Verify all visible marquee images decoded cleanly
    const brokenImages = await studioWork.evaluate(async (section) => {
      const imgs = Array.from(section.querySelectorAll('img')).filter(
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
    expect(brokenImages).toBe(0);

    // Verify opposing CSS animations & distinct speeds + seamless track width (> viewport)
    const animationMetrics = await marquee.evaluate((el) => {
      const rtl = el.querySelector('.meridio-portfolio-track-rtl') as HTMLElement | null;
      const ltr = el.querySelector('.meridio-portfolio-track-ltr') as HTMLElement | null;
      if (!rtl || !ltr) return null;
      const rtlStyle = getComputedStyle(rtl);
      const ltrStyle = getComputedStyle(ltr);
      return {
        rtlName: rtlStyle.animationName,
        ltrName: ltrStyle.animationName,
        rtlDuration: rtlStyle.animationDuration,
        ltrDuration: ltrStyle.animationDuration,
        rtlTrackWidth: rtl.getBoundingClientRect().width,
        ltrTrackWidth: ltr.getBoundingClientRect().width,
        viewportWidth: window.innerWidth,
      };
    });

    expect(animationMetrics).not.toBeNull();
    expect(animationMetrics?.rtlName).toBe('meridio-portfolio-rtl');
    expect(animationMetrics?.ltrName).toBe('meridio-portfolio-ltr');
    expect(animationMetrics?.rtlDuration).not.toBe(animationMetrics?.ltrDuration);
    expect(animationMetrics!.rtlTrackWidth).toBeGreaterThan(animationMetrics!.viewportWidth * 2);
    expect(animationMetrics!.ltrTrackWidth).toBeGreaterThan(animationMetrics!.viewportWidth * 2);

    // Capture crisp viewport screenshot of Section 06 marquee
    if (SCREENSHOT_DIR) {
      await page.screenshot({
        path: path.join(
          SCREENSHOT_DIR,
          isMobile
            ? 'phase35-mobile-studio-work-marquee.png'
            : 'phase35-desktop-studio-work-marquee.png'
        ),
      });
    }

    // Verify Pause / Resume motion toggle sets CSS animation-play-state to paused
    const pauseBtn = marquee.getByRole('button', {
      name: /Pause studio work portfolio marquee/i,
    });
    await pauseBtn.click();
    await expect(marquee).toHaveAttribute('data-paused', 'true');

    const pausedState = await marquee.evaluate((el) => {
      const rtl = el.querySelector('.meridio-portfolio-track-rtl') as HTMLElement;
      const ltr = el.querySelector('.meridio-portfolio-track-ltr') as HTMLElement;
      return [getComputedStyle(rtl).animationPlayState, getComputedStyle(ltr).animationPlayState];
    });
    expect(pausedState).toEqual(['paused', 'paused']);

    const resumeBtn = marquee.getByRole('button', {
      name: /Resume studio work portfolio marquee/i,
    });
    await resumeBtn.click();
    await expect(marquee).toHaveAttribute('data-paused', 'false');

    // Zero full-page horizontal overflow
    const hasPageHorizontalOverflow = await page.evaluate(
      () => document.documentElement.scrollWidth > window.innerWidth
    );
    expect(hasPageHorizontalOverflow).toBe(false);

    // Zero WCAG 2.1 A/AA violations inside Section 06 and across page
    const axeResults = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa']).analyze();
    expect(axeResults.violations).toEqual([]);
  });

  test('disables marquee animation cleanly under prefers-reduced-motion: reduce', async ({
    page,
  }) => {
    await page.emulateMedia({ reducedMotion: 'reduce' });
    await page.goto('/');

    const animationNames = await page.locator('#studio-work').evaluate((section) => {
      const rtl = section.querySelector('.meridio-portfolio-track-rtl') as HTMLElement;
      const ltr = section.querySelector('.meridio-portfolio-track-ltr') as HTMLElement;
      return [getComputedStyle(rtl).animationName, getComputedStyle(ltr).animationName];
    });

    expect(animationNames).toEqual(['none', 'none']);
  });
});
