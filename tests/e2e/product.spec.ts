import { expect, test, type Page } from '@playwright/test';

async function settleAt(page: Page, top: number) {
  await page.evaluate((position) => {
    if (window.__lenis) {
      window.__lenis.scrollTo(position, { immediate: true });
    } else {
      window.scrollTo(0, position);
    }
  }, top);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(top, 0);
}

test('phase pages retain their responsive padding and card rhythm', async ({ page }) => {
  for (const route of ['/genesis', '/cultivation', '/symbiosis', '/horizon']) {
    await page.goto(route);
    const spacing = await page.locator('.phase-page__content').evaluate((element) => {
      const style = getComputedStyle(element);
      const card = document.querySelector('.project-card');
      const section = document.querySelector('.phase-page__content > section');
      return {
        side: Number.parseFloat(style.paddingLeft),
        card: card ? Number.parseFloat(getComputedStyle(card).paddingLeft) : 0,
        rhythm: section ? Number.parseFloat(getComputedStyle(section).marginTop) : 0,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
      };
    });
    expect(spacing.side).toBeGreaterThanOrEqual(20);
    expect(spacing.card).toBeGreaterThanOrEqual(24);
    expect(spacing.rhythm).toBeGreaterThanOrEqual(56);
    expect(spacing.overflow).toBe(false);
    await expect(page.locator('canvas')).toHaveCount(0);
  }
});

test('navigation identifies the current phase and the final CTA returns to the journey', async ({ page }) => {
  await page.goto('/horizon');
  await expect(page.getByRole('navigation', { name: 'Phases', exact: true })
    .getByRole('link', { name: 'Horizon', exact: true })).toHaveAttribute('aria-current', 'page');
  await expect(page.getByRole('contentinfo').getByRole('link')).toHaveCount(5);
  const returnLink = page.getByRole('link', { name: 'Return to the Innvt homepage', exact: true });
  await expect(returnLink).toHaveText('Return to the full journey');
  await returnLink.click();
  await expect(page).toHaveURL(/\/$/);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test('skip link moves keyboard focus to main content', async ({ page }) => {
  await page.goto('/genesis');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Back to Innvt home page' })).toBeFocused();
});

test('direct homepage fragments survive scroll-controller initialization', async ({ page }) => {
  await page.goto('/?visual=static#phase-3');
  const top = await page.locator('#phase-3').evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(top, 0);
});

test('browser back restores the visited homepage position and normal home links start at top', async ({ page, isMobile }) => {
  await page.goto('/?visual=static');
  if (!isMobile) await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(true);
  const top = await page.locator('#phase-1').evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
  await settleAt(page, top);
  await page.locator('#phase-1').getByRole('link', { name: 'Explore Genesis' }).click();
  await expect(page.locator('h1')).toHaveText('Genesis');
  await page.goBack();
  await expect(page.locator('h1')).toHaveText('Innvt');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(top, 0);
  await page.getByRole('navigation', { name: 'Phases', exact: true }).getByRole('link', { name: 'Horizon' }).click();
  await page.getByRole('link', { name: 'Back to Innvt home page' }).click();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(0);
});

test('blocked session storage does not break phase navigation or history restoration', async ({ page, isMobile }) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  await page.addInitScript(() => {
    Object.defineProperty(window, 'sessionStorage', {
      configurable: true,
      get() { throw new DOMException('Storage is blocked', 'SecurityError'); },
    });
  });
  await page.goto('/?visual=static');
  if (!isMobile) await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(true);
  const top = await page.locator('#phase-2').evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
  await settleAt(page, top);
  await page.locator('#phase-2').getByRole('link', { name: 'Explore Cultivation' }).click();
  await expect(page.locator('h1')).toHaveText('Cultivation');
  await page.goBack();
  await expect(page.locator('h1')).toHaveText('Innvt');
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBeCloseTo(top, 0);
  expect(errors).toEqual([]);
});

test('desktop wheel settles to a section while wheel and keyboard can reach the footer', async ({ page, isMobile }) => {
  test.skip(isMobile, 'Touch devices use native scrolling without section settling.');
  await page.goto('/?visual=static');
  await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(true);
  const evolutionTop = await page.locator('#evolution').evaluate((element) => element.getBoundingClientRect().top + window.scrollY);
  await page.mouse.move(600, 400);
  await page.mouse.wheel(0, evolutionTop * 0.7);
  await expect.poll(() => page.evaluate(() => window.scrollY), { timeout: 8_000 }).toBeCloseTo(evolutionTop, 0);
  await page.keyboard.press('End');
  await expect.poll(() => page.evaluate(() => Math.abs(
    window.scrollY - (document.documentElement.scrollHeight - window.innerHeight),
  ))).toBeLessThanOrEqual(2);
  await expect(page.getByRole('contentinfo')).toBeInViewport();
  // Wait beyond the old velocity-based snap window, then ensure the footer stays reachable.
  await page.waitForTimeout(800);
  await expect(page.getByRole('contentinfo')).toBeInViewport();
  await settleAt(page, evolutionTop);
  await page.mouse.wheel(0, evolutionTop * 10);
  await expect.poll(() => page.evaluate(() => Math.abs(
    window.scrollY - (document.documentElement.scrollHeight - window.innerHeight),
  )), { timeout: 8_000 }).toBeLessThanOrEqual(2);
  await page.waitForTimeout(800);
  await expect(page.getByRole('contentinfo')).toBeInViewport();
});

test('touch scrolling uses the browser and does not create a Lenis controller', async ({ page, isMobile }) => {
  test.skip(!isMobile, 'This verifies the coarse-pointer mobile path.');
  await page.goto('/?visual=static');
  await expect.poll(() => page.evaluate(() => window.matchMedia('(pointer: coarse)').matches)).toBe(true);
  await expect.poll(() => page.evaluate(() => window.__lenis)).toBeNull();
  await settleAt(page, 375);
  await page.waitForTimeout(500);
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(375);
});

test('changing reduced-motion preference preserves the reading position', async ({ page, isMobile }) => {
  await page.goto('/?visual=static');
  if (!isMobile) await expect.poll(() => page.evaluate(() => Boolean(window.__lenis))).toBe(true);
  await settleAt(page, 640);
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await expect.poll(() => page.evaluate(() => window.__lenis)).toBeNull();
  await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  await expect.poll(() => page.evaluate(() => window.scrollY)).toBe(640);
});

test('short narrow screens retain readable content below navigation', async ({ page }) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await page.goto('/?visual=static');
  await expect.poll(() => page.locator('.hero-content').evaluate((element) => {
    const style = getComputedStyle(element);
    return style.opacity === '1' && Math.abs(new DOMMatrix(style.transform).m42) < 0.1;
  })).toBe(true);
  const layout = await page.evaluate(() => {
    const header = document.querySelector('.site-header')?.getBoundingClientRect();
    const hero = document.querySelector('.hero-content')?.getBoundingClientRect();
    const sections = Array.from(document.querySelectorAll('.journey-section')).map((section) => {
      const box = section.getBoundingClientRect();
      const content = section.firstElementChild?.getBoundingClientRect();
      return content ? {
        inset: content.top - box.top,
        bottomInset: box.bottom - content.bottom,
        left: content.left,
        right: content.right,
      } : null;
    });
    return {
      overlap: Boolean(header && hero && hero.top < header.bottom),
      overflow: document.documentElement.scrollWidth > window.innerWidth,
      width: window.innerWidth,
      sections,
    };
  });
  expect(layout.overlap).toBe(false);
  expect(layout.overflow).toBe(false);
  for (const section of layout.sections) {
    expect(section?.inset).toBeGreaterThanOrEqual(100);
    expect(section?.bottomInset).toBeGreaterThanOrEqual(40);
    expect(section?.left).toBeGreaterThanOrEqual(0);
    expect(section?.right).toBeLessThanOrEqual(layout.width);
  }
});
