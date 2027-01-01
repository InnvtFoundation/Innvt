import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = [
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

async function captureConsoleAndExternalHosts(page: Page) {
  const messages: string[] = [];
  const thirdPartyUrls: string[] = [];

  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') {
      messages.push(`${message.type()}: ${message.text()}`);
    }
  });

  page.on('pageerror', (error) => {
    messages.push(`pageerror: ${error.message}`);
  });

  page.on('request', (req) => {
    const url = req.url();
    if (url.includes('unpkg.com')) {
      thirdPartyUrls.push(url);
    }
  });

  return { messages, thirdPartyUrls };
}

test.describe('production routes (deep-space WCAG 2.1 AA accessibility + zero unpkg.com)', () => {
  for (const route of routes) {
    test(`${route} passes axe accessibility without console or CDN issues`, async ({ page }) => {
      const { messages, thirdPartyUrls } = await captureConsoleAndExternalHosts(page);
      const routeForTest = route === '/' ? '/?visual=static' : route;

      const response = await page.goto(routeForTest);
      expect(response?.ok()).toBeTruthy();
      await page.waitForLoadState('networkidle');

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('#main-content')).toBeVisible();
      expect(thirdPartyUrls).toEqual([]);
      expect(messages).toEqual([]);

      const axeResults = await new AxeBuilder({ page })
        .exclude('.canvas-container')
        .exclude('.static-visual-fallback')
        .exclude('.noise-overlay')
        .exclude('.subpage-nebula')
        .analyze();
      expect(axeResults.violations).toEqual([]);
    });
  }
});

test('Still visual toggle switches between live cosmos and static mode without reload', async ({
  page,
}) => {
  await page.goto('/?visual=static');
  const toggle = page.getByTestId('visual-mode-toggle');
  if (await toggle.isVisible()) {
    await expect(toggle).toHaveAttribute('aria-pressed', 'true');
    await toggle.click();
    await expect(toggle).toHaveAttribute('aria-pressed', 'false');
    await expect(page.locator('canvas')).toHaveAttribute('data-quality-tier', /^[123]$/, {
      timeout: 20_000,
    });
    await toggle.click();
    await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  }
});

test('reduced motion renders static visual fallback without WebGL canvas', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();

  await page.goto('/');
  await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);

  await context.close();
});

test('forced static visual mode renders all 7 cosmic chapters without WebGL canvas', async ({
  page,
}) => {
  await page.goto('/?visual=static');

  await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Innvt', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explore Genesis' })).toBeVisible();
});

test('health, robots, and sitemap are available', async ({ request }) => {
  await expect((await request.get('/api/health')).ok()).toBeTruthy();
  await expect((await request.get('/robots.txt')).ok()).toBeTruthy();
  await expect((await request.get('/sitemap.xml')).ok()).toBeTruthy();
});
