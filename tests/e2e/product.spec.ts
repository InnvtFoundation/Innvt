import { expect, test } from '@playwright/test';

const allRoutes = [
  '/',
  '/technology',
  '/products',
  '/vision',
  '/genesis',
  '/cultivation',
  '/symbiosis',
  '/horizon',
  '/about',
  '/trust',
  '/contact',
];

test('all 11 public routes maintain zero horizontal overflow and clean deep-space card padding', async ({
  page,
}) => {
  for (const route of allRoutes) {
    await page.goto(route === '/' ? '/?visual=static' : route);
    const metrics = await page.evaluate(() => {
      const card = document.querySelector('.glass-card');
      return {
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        cardPad: card ? Number.parseFloat(getComputedStyle(card).paddingLeft) : 22,
        bg: getComputedStyle(document.body).backgroundColor,
      };
    });
    expect(metrics.overflow, `${route} should not overflow horizontally`).toBe(false);
    expect(metrics.cardPad).toBeGreaterThanOrEqual(20);
    expect(metrics.bg).toBe('rgb(0, 0, 0)');
    if (route !== '/') {
      await expect(page.locator('canvas')).toHaveCount(0);
    }
  }
});

test('homepage embeds all 7 cosmic chapters and interactive Phase product constellations', async ({
  page,
}) => {
  await page.goto('/?visual=static');

  for (const id of ['hero', 'evolution', 'phase-1', 'phase-2', 'phase-3', 'phase-4', 'belief-section']) {
    await expect(page.locator(`#${id}`)).toBeVisible();
  }

  // Click a Phase 1 belonging product pill and confirm live detail readout updates
  const phase1 = page.locator('#phase-1');
  const palmaBtn = phase1.getByRole('button', { name: 'Palma', exact: true });
  await palmaBtn.click();
  await expect(palmaBtn).toHaveAttribute('aria-pressed', 'true');
  await expect(phase1).toContainText('Connecting generations and uniting families');

  // Verify Phase 3 Solar System bridge and Phase 4 Horizon Omniverse
  await expect(page.locator('#phase-3')).toContainText('Brahmand · Solar System Bridge');
  await expect(page.locator('#phase-4')).toContainText('Brahmand · Omniverse Engine');
  await expect(page.locator('#phase-4')).toContainText('Project Commune');
});

test('Products and Technology showcase all 4 pillars, 10 canonical brands (incl. MinistersOfState & Veillumina), and Godha Connect partner', async ({
  page,
}) => {
  await page.goto('/technology');
  for (const pillar of ['Ava Core', 'Ava', 'Omega OS', 'Framework']) {
    await expect(page.getByRole('heading', { name: pillar, exact: true })).toBeVisible();
  }
  const brandTokens = await page.evaluate(() => {
    const s = getComputedStyle(document.documentElement);
    return {
      ava: s.getPropertyValue('--brand-ava').trim().toLowerCase(),
      omega: s.getPropertyValue('--brand-omega').trim().toLowerCase(),
      tapal: s.getPropertyValue('--brand-tapal').trim().toLowerCase(),
      kanakkupilla: s.getPropertyValue('--brand-kanakkupilla').trim().toLowerCase(),
      brahmand: s.getPropertyValue('--brand-brahmand').trim().toLowerCase(),
    };
  });
  expect(brandTokens.ava).toBe('#a855f7');
  expect(brandTokens.omega).toBe('#3b82f6');
  expect(brandTokens.tapal).toBe('#ff6b57');
  expect(brandTokens.kanakkupilla).toBe('#f5b318');
  expect(brandTokens.brahmand).toBe('#34d399');

  await page.goto('/products');
  for (const brand of [
    'Tapal',
    'Kanakkupilla',
    'Aquavelle',
    'Brahmand',
    'Rashtreeya',
    'Palma',
    'Godha',
    'Folium',
    'MinistersOfState',
    'Veillumina',
    'Puliyanmakkal Shotokan Karate',
  ]) {
    await expect(page.getByRole('heading', { name: brand, exact: true })).toBeVisible();
  }
  await expect(page.getByText('Stack: Pure Rust + wgpu/Metal + Ava Core')).toBeVisible();
  await expect(page.getByText('Stack: Bevy Pure Rust + Ava Core')).toBeVisible();
  const productsText = await page.locator('#main-content').innerText();
  expect(productsText).not.toMatch(
    /explain anything in any format|omniverse explainer|brahmand\s*2\.0|brahmand2/i,
  );
});

test('Vision and Phase routes preserve all 4 horizons, R&D shelf, and return continuity', async ({
  page,
}) => {
  await page.goto('/vision');
  await expect(page.getByRole('link', { name: 'Explore Genesis' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explore Horizon' })).toBeVisible();

  await page.goto('/genesis');
  await expect(page.getByRole('heading', { name: 'Dionysus' })).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Innvt Education' })).toBeVisible();
  await expect(page.getByText('Innvt Optics')).toHaveCount(0);

  await page.goto('/horizon');
  const returnLink = page.getByRole('link', { name: 'Return to the Innvt homepage', exact: true });
  await expect(returnLink).toHaveText('Return to the full journey');
  await returnLink.click();
  await expect(page).toHaveURL(/\/$/);
});

test('Contact page displays parameterized pending config transparently without fabricated emails', async ({
  page,
}) => {
  await page.goto('/contact');
  await expect(page.getByText('[PENDING HUMAN INPUT]').first()).toBeVisible();
  const bodyText = await page.locator('#main-content').innerText();
  expect(bodyText).not.toMatch(/@innvt\.com/i);
});

test('skip link moves keyboard focus to main content and blocked storage never breaks navigation', async ({
  page,
}) => {
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));

  await page.addInitScript(() => {
    for (const storageName of ['localStorage', 'sessionStorage'] as const) {
      Object.defineProperty(window, storageName, {
        configurable: true,
        get() {
          throw new DOMException('Storage blocked', 'SecurityError');
        },
      });
    }
  });

  await page.goto('/genesis');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: 'Skip to main content' })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page.locator('#main-content')).toBeFocused();
  expect(errors).toEqual([]);
});

test('mobile drawer menu opens cleanly and narrow 320x480 viewport stays overflow-free', async ({
  page,
}) => {
  await page.setViewportSize({ width: 320, height: 480 });
  await page.goto('/?visual=static');

  const menuBtn = page.getByTestId('mobile-menu-toggle');
  await expect(menuBtn).toBeVisible();
  await menuBtn.click();
  await expect(page.locator('#mobile-primary-nav')).toBeVisible();
  await page.locator('#mobile-primary-nav').getByRole('link', { name: 'Genesis' }).click();
  await expect(page).toHaveURL(/\/genesis$/);

  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth > window.innerWidth,
  );
  expect(overflow).toBe(false);
});
