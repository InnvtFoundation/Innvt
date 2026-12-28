import { expect, test, type Page } from '@playwright/test';
import { writeFile } from 'node:fs/promises';
import sharp from 'sharp';
import { getJourneyState } from '../../lib/journey-state';
import { seededRandom } from '../../lib/seeded-random';

async function moveTo(page: Page, id: string) {
  await page.evaluate((sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) throw new Error(`Missing section ${sectionId}`);
    const target = section.offsetTop;
    if (window.__lenis) window.__lenis.scrollTo(target, { immediate: true });
    else window.scrollTo({ top: target, behavior: 'instant' });
  }, id);
}

test('procedural seeds and journey state are repeatable across jumps', () => {
  const first = seededRandom(101);
  const second = seededRandom(101);
  expect(Array.from({ length: 20 }, first)).toEqual(Array.from({ length: 20 }, second));
  const sections = {
    hero: { top: 0, height: 720 }, evolution: { top: 720, height: 720 },
    molecular: { top: 2160, height: 720 }, solar: { top: 2880, height: 720 },
    galactic: { top: 3600, height: 720 }, belief: { top: 4320, height: 720 },
  };
  expect(getJourneyState(4320, 720, sections)).toMatchObject({ quantumExit: 1, treeMorph: 1, cameraZ: 50 });
  expect(getJourneyState(0, 720, sections)).toMatchObject({ quantumExit: 0, atomicEntry: 0, molecularEntry: 0, treeMorph: 0, cameraZ: 5 });
  expect(getJourneyState(2160, 720, sections)).toMatchObject({ molecularEntry: 1, solarEntry: 0, cameraZ: 12 });
});

test('real WebGL paints pixels and follows the complete journey in both directions', async ({ page }, testInfo) => {
  // Software rendering plus eight PNG readbacks needs a larger total budget in CI.
  test.setTimeout(90_000);
  const errors: string[] = [];
  page.on('pageerror', error => errors.push(error.message));
  page.on('console', message => {
    // Chromium reports this exact driver stall when screenshots read the GPU buffer.
    // Keep shader errors, application warnings and every other driver warning actionable.
    const screenshotReadback = message.type() === 'warning' &&
      /^\[\.WebGL-0x[\da-f]+\]GL Driver Message \(OpenGL, Performance, GL_CLOSE_PATH_NV, High\): GPU stall due to ReadPixels(?: \(this message will no longer repeat\))?$/.test(message.text());
    if (screenshotReadback) return;
    if (message.type() === 'error' || message.type() === 'warning') errors.push(message.text());
  });
  await page.goto('/?visual=webgl');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAttribute('data-quality-tier', '1');
  await expect(canvas).toHaveAttribute('data-active-scenes', 'quantum');
  await expect(page.locator('.hero-content')).toHaveCSS('opacity', '1');
  const homepagePath = testInfo.outputPath('innvt-homepage.png');
  await writeFile(homepagePath, await page.screenshot());
  await testInfo.attach('innvt-homepage', { path: homepagePath, contentType: 'image/png' });
  // Isolate actual rendered scene pixels from DOM text.
  await page.addStyleTag({ content: '.content-wrapper, .site-header, .site-footer { visibility: hidden !important; } .noise-overlay { display: none !important; }' });
  const assertPainted = async (name: string) => {
    let screenshot: Buffer = Buffer.alloc(0);
    await expect.poll(async () => {
      screenshot = await canvas.screenshot();
      const pixels = await sharp(screenshot).removeAlpha().raw().toBuffer();
      let lit = 0;
      for (let index = 0; index < pixels.length; index += 3) {
        if (pixels[index] + pixels[index + 1] + pixels[index + 2] > 30) lit++;
      }
      return lit;
    }, { message: `${name} must paint visible shader pixels` }).toBeGreaterThan(100);
    await testInfo.attach(`webgl-${name}`, { body: screenshot, contentType: 'image/png' });
  };
  await assertPainted('hero');
  const scenes = [['phase-1', 'atomic'], ['phase-2', 'molecular'], ['phase-3', 'solar'], ['phase-4', 'galactic'], ['belief-section', 'galactic']] as const;
  for (const [id, scene] of scenes) {
    await moveTo(page, id);
    await expect(canvas).toHaveAttribute('data-active-scenes', scene);
    await assertPainted(id);
  }
  await moveTo(page, 'phase-2');
  await expect(canvas).toHaveAttribute('data-active-scenes', 'molecular');
  await moveTo(page, 'hero');
  await expect(canvas).toHaveAttribute('data-active-scenes', 'quantum');
  await assertPainted('hero-return');
  expect(errors).toEqual([]);
});

test('live quality changes rebuild geometry and tier zero uses static visuals', async ({ page }) => {
  test.setTimeout(60_000);
  await page.goto('/?visual=webgl');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAttribute('data-quantum-particles', '15000');
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('quality-adjusted', { detail: { newTier: 2 } })));
  await expect(canvas).toHaveAttribute('data-quality-tier', '2', { timeout: 20_000 });
  await expect(canvas).toHaveAttribute('data-quantum-particles', '40000');
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('quality-adjusted', { detail: { newTier: 1 } })));
  await expect(canvas).toHaveAttribute('data-quality-tier', '1', { timeout: 20_000 });
  await expect(canvas).toHaveAttribute('data-galactic-particles', '10000');
  await page.evaluate(() => window.dispatchEvent(new CustomEvent('quality-adjusted', { detail: { newTier: 0 } })));
  await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  await expect(canvas).toHaveCount(0);
});

test('missing WebGL2 automatically keeps the full site readable', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext as (
      this: HTMLCanvasElement, contextId: string, options?: WebGLContextAttributes
    ) => RenderingContext | null;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function(this: HTMLCanvasElement, contextId: string, options?: WebGLContextAttributes) {
        if (contextId === 'webgl2') return null;
        return original.call(this, contextId, options);
      },
    });
  });
  await page.goto('/');
  await expect(page.getByTestId('static-visual-fallback')).toBeVisible();
  await expect(page.locator('canvas')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Explore Genesis' })).toBeVisible();
});

test('a lost WebGL context automatically switches to the static experience', async ({ page }) => {
  await page.goto('/?visual=webgl');
  await expect(page.locator('canvas')).toHaveAttribute('data-quality-tier', '1');
  await page.evaluate(() => {
    const canvas = document.querySelector('canvas');
    const context = canvas?.getContext('webgl2');
    const extension = context?.getExtension('WEBGL_lose_context');
    if (!extension) throw new Error('WEBGL_lose_context unavailable');
    extension.loseContext();
  });
  await expect(page.getByTestId('static-visual-fallback')).toHaveAttribute('data-fallback-reason', 'webgl-context-lost');
  await expect(page.locator('canvas')).toHaveCount(0);
});

test('renderer initialization errors automatically use decorative static visuals', async ({ page }) => {
  await page.addInitScript(() => {
    const original = HTMLCanvasElement.prototype.getContext as (
      this: HTMLCanvasElement, contextId: string, options?: WebGLContextAttributes
    ) => RenderingContext | null;
    Object.defineProperty(HTMLCanvasElement.prototype, 'getContext', {
      value: function(this: HTMLCanvasElement, contextId: string, options?: WebGLContextAttributes) {
        // Capability probing succeeds; creation of the actual transparent renderer fails.
        if (contextId === 'webgl2' && options?.alpha === true) return null;
        return original.call(this, contextId, options);
      },
    });
  });
  await page.goto('/?visual=webgl');
  await expect(page.getByTestId('static-visual-fallback')).toHaveAttribute('data-fallback-reason', 'webgl-error');
  await expect(page.locator('.canvas-container button')).toHaveCount(0);
  await expect(page.getByRole('link', { name: 'Explore Genesis' })).toBeVisible();
});
