import { expect, test, type Page } from '@playwright/test';
import AxeBuilder from '@axe-core/playwright';

const routes = ['/', '/genesis', '/cultivation', '/symbiosis', '/horizon'];
const exploreLinks = ['Explore Genesis', 'Explore Cultivation', 'Explore Symbiosis', 'Explore Horizon'];

async function captureConsole(page: Page) {
  const messages: string[] = [];

  page.on('console', (message) => {
    if (message.type() === 'error' || message.type() === 'warning') {
      messages.push(`${message.type()}: ${message.text()}`);
    }
  });

  page.on('pageerror', (error) => {
    messages.push(`pageerror: ${error.message}`);
  });

  return messages;
}

test.describe('production routes', () => {
  for (const route of routes) {
    test(`${route} loads without console warnings or accessibility violations`, async ({ page }) => {
      const consoleMessages = await captureConsole(page);
      const routeForTest = route === '/' ? '/?visual=static' : route;

      const response = await page.goto(routeForTest);
      expect(response?.ok()).toBeTruthy();
      await page.waitForLoadState('networkidle');

      await expect(page.locator('h1')).toHaveCount(1);
      await expect(page.locator('#main-content')).toBeVisible();
      expect(consoleMessages).toEqual([]);

      const accessibilityScanResults = await new AxeBuilder({ page })
        .exclude('.canvas-container')
        .exclude('.static-visual-fallback')
        .analyze();
      expect(accessibilityScanResults.violations).toEqual([]);
    });
  }
});

test('homepage links and browser history work', async ({ page }) => {
  await page.goto('/');

  for (const label of exploreLinks) {
    await page.getByRole('link', { name: label }).click();
    await expect(page.locator('h1')).toContainText(label.replace('Explore ', ''));

    await page.goBack();
    await expect(page.locator('h1')).toContainText('Innvt');

    await page.goForward();
    await expect(page.locator('h1')).toContainText(label.replace('Explore ', ''));

    await page.getByRole('link', { name: 'Back to Innvt home page' }).click();
    await expect(page.locator('h1')).toContainText('Innvt');
  }
});

test('keyboard can reach all homepage calls to action', async ({ page }) => {
  await page.goto('/');
  const seen = new Set<string>();

  for (let index = 0; index < 12; index += 1) {
    await page.keyboard.press('Tab');
    const activeText = await page.evaluate(() => document.activeElement?.textContent?.trim() || '');
    for (const label of exploreLinks) {
      if (activeText.includes(label)) {
        seen.add(label);
      }
    }
  }

  expect([...seen].sort()).toEqual([...exploreLinks].sort());
});

test('reduced motion renders a static visual fallback', async ({ browser }) => {
  const context = await browser.newContext({ reducedMotion: 'reduce' });
  const page = await context.newPage();

  await page.goto('/');
  await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);

  await context.close();
});

test('forced static visual mode is complete and readable', async ({ page }) => {
  await page.goto('/?visual=static');

  await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  await expect(page.getByRole('heading', { name: 'Innvt' })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explore Genesis' })).toBeVisible();
});

test('health, robots, and sitemap are available', async ({ request }) => {
  await expect((await request.get('/api/health')).ok()).toBeTruthy();
  await expect((await request.get('/robots.txt')).ok()).toBeTruthy();
  await expect((await request.get('/sitemap.xml')).ok()).toBeTruthy();
});
