import { expect, test, type Page } from '@playwright/test';
import sharp from 'sharp';
import { getJourneyState } from '../../lib/journey-state';
import { seededRandom } from '../../lib/seeded-random';

async function moveTo(page: Page, id: string) {
  await page.evaluate((sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) throw new Error(`Missing section ${sectionId}`);
    window.scrollTo({ top: section.offsetTop, behavior: 'instant' });
  }, id);
}

test('procedural seeds and journey state are repeatable across jumps', () => {
  const first = seededRandom(101);
  const second = seededRandom(101);
  expect(Array.from({ length: 20 }, first)).toEqual(Array.from({ length: 20 }, second));
  const sections = {
    hero: { top: 0, height: 720 },
    evolution: { top: 720, height: 720 },
    molecular: { top: 2160, height: 720 },
    solar: { top: 2880, height: 720 },
    galactic: { top: 3600, height: 720 },
    belief: { top: 4320, height: 720 },
  };
  expect(getJourneyState(4320, 720, sections)).toMatchObject({
    quantumExit: 1,
    treeMorph: 1,
    cameraZ: 50,
  });
  expect(getJourneyState(0, 720, sections)).toMatchObject({
    quantumExit: 0,
    atomicEntry: 0,
    molecularEntry: 0,
    treeMorph: 0,
    cameraZ: 5,
  });
});

test('lazy WebGL paints pixels when opted in via ?visual=webgl and stays error-free', async ({
  page,
}) => {
  test.setTimeout(90_000);
  const errors: string[] = [];
  page.on('pageerror', (error) => errors.push(error.message));
  page.on('console', (message) => {
    const screenshotReadback =
      message.type() === 'warning' &&
      /^\[\.WebGL-0x[\da-f]+\]GL Driver Message \(OpenGL, Performance, GL_CLOSE_PATH_NV, High\): GPU stall due to ReadPixels(?: \(this message will no longer repeat\))?$/.test(
        message.text(),
      );
    if (screenshotReadback) return;
    if (message.type() === 'error' || message.type() === 'warning') errors.push(message.text());
  });

  await page.goto('/?visual=webgl');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAttribute('data-quality-tier', '1', { timeout: 20_000 });
  await expect(canvas).toHaveAttribute('data-active-scenes', 'quantum');

  await page.addStyleTag({
    content:
      '.innvt-container, .site-header, .site-footer { visibility: hidden !important; }',
  });

  const assertPainted = async (label: string) => {
    await expect
      .poll(
        async () => {
          const screenshot = await canvas.screenshot();
          const pixels = await sharp(screenshot).removeAlpha().raw().toBuffer();
          let lit = 0;
          for (let i = 0; i < pixels.length; i += 3) {
            if (pixels[i] + pixels[i + 1] + pixels[i + 2] > 24) lit++;
          }
          return lit;
        },
        { message: `${label} must paint visible WebGL pixels` },
      )
      .toBeGreaterThan(80);
  };

  await assertPainted('hero');
  await moveTo(page, 'belief-section');
  await assertPainted('belief-section');
  await moveTo(page, 'hero');
  await assertPainted('hero-return');
  expect(errors).toEqual([]);
});

test('live quality changes rebuild geometry and tier zero falls back to static visuals', async ({
  page,
}) => {
  test.setTimeout(60_000);
  await page.goto('/?visual=webgl');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAttribute('data-quantum-particles', '12000', { timeout: 20_000 });
  await page.evaluate(() =>
    window.dispatchEvent(new CustomEvent('quality-adjusted', { detail: { newTier: 2 } })),
  );
  await expect(canvas).toHaveAttribute('data-quality-tier', '2', { timeout: 20_000 });
  await expect(canvas).toHaveAttribute('data-quantum-particles', '32000');
  await page.evaluate(() =>
    window.dispatchEvent(new CustomEvent('quality-adjusted', { detail: { newTier: 0 } })),
  );
  await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  await expect(canvas).toHaveCount(0);
});

test('missing WebGL2 automatically keeps the full site readable', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext as (
      this: HTMLCanvasElement,
      contextId: string,
      options?: WebGLContextAttributes,
    ) => RenderingContext | null;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function (
        this: HTMLCanvasElement,
        contextId: string,
        options?: WebGLContextAttributes,
      ) {
        if (contextId === 'webgl2') return null;
        return original.call(this, contextId, options);
      },
    });
  });
  await page.goto('/');
  await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Explore Ecosystem' })).toBeVisible();
});

test('lost WebGL context switches automatically to static fallback', async ({ page }) => {
  await page.goto('/?visual=webgl');
  await expect(page.locator('canvas')).toHaveAttribute('data-quality-tier', '1', { timeout: 20_000 });
  await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    const context = canvas?.getContext('webgl2');
    const extension = context?.getExtension('WEBGL_lose_context');
    if (!extension) throw new Error('WEBGL_lose_context unavailable');
    extension.loseContext();
  });
  await expect(page.getByTestId('static-visual-fallback')).toHaveAttribute(
    'data-fallback-reason',
    'webgl-context-lost',
  );
  await expect(page.locator('canvas')).toHaveCount(0);
});
