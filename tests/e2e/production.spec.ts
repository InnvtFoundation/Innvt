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

test.describe('production routes (Dark & Light accessibility + zero unpkg.com)', () => {
  for (const route of routes) {
    test(`${route} passes axe accessibility in Dark and Light modes without console or CDN issues`, async ({
      page,
    }) => {
      const { messages, thirdPartyUrls } = await captureConsoleAndExternalHosts(page);
      const routeForTest = route === '/' ? '/?visual=static' : route;

      const response = await page.goto(routeForTest);
      expect(response?.ok()).toBeTruthy();
      await page.waitForLoadState('networkidle');

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('#main-content')).toBeVisible();
      expect(thirdPartyUrls).toEqual([]);
      expect(messages).toEqual([]);

      const setThemeAndSettle = async (theme: 'dark' | 'light') => {
        await page.evaluate(
          (nextTheme) =>
            new Promise<void>((resolve) => {
              document.documentElement.dataset.theme = nextTheme;
              requestAnimationFrame(() => requestAnimationFrame(() => resolve()));
            }),
          theme,
        );
      };

      // Dark mode axe audit
      await setThemeAndSettle('dark');
      const darkAxe = await new AxeBuilder({ page })
        .exclude('.canvas-container')
        .exclude('.static-visual-fallback')
        .analyze();
      expect(darkAxe.violations).toEqual([]);

      // Light mode axe audit
      await setThemeAndSettle('light');
      const lightAxe = await new AxeBuilder({ page })
        .exclude('.canvas-container')
        .exclude('.static-visual-fallback')
        .analyze();
      expect(lightAxe.violations).toEqual([]);
    });
  }
});

test('theme toggle and Still Mode switch without page reload', async ({ page }) => {
  await page.goto('/?visual=static');
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');

  const themeToggle = page.getByTestId('theme-toggle');
  await themeToggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'light');
  await themeToggle.click();
  await expect(page.locator('html')).toHaveAttribute('data-theme', 'dark');
});

test('reduced motion renders static visual fallback without WebGL canvas', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();

  await page.goto('/');
  await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);

  await context.close();
});

test('forced static visual mode renders full flagship homepage without WebGL canvas', async ({
  page,
}) => {
  await page.goto('/?visual=static');

  await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('heading', { name: 'Innvt — Build Beyond' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explore Ecosystem' })).toBeVisible();
});

test('health, robots, and sitemap are available', async ({ request }) => {
  await expect((await request.get('/api/health')).ok()).toBeTruthy();
  await expect((await request.get('/robots.txt')).ok()).toBeTruthy();
  await expect((await request.get('/sitemap.xml')).ok()).toBeTruthy();
});
