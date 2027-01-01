import { expect, test, type Page } from '@playwright/test';
import sharp from 'sharp';
import { getJourneyState } from '../../lib/journey-state';
import { seededRandom } from '../../lib/seeded-random';

async function moveTo(page: Page, id: string) {
  await page.evaluate((sectionId) => {
    const section = document.getElementById(sectionId);
    if (!section) throw new Error(`Missing section ${sectionId}`);
    const top = section.getBoundingClientRect().top + window.scrollY;
    if (window.__lenis) {
      window.__lenis.scrollTo(top, { immediate: true });
    } else {
      window.scrollTo({ top, behavior: 'instant' });
    }
    window.dispatchEvent(new Event('scroll'));
  }, id);
}

test('procedural seeds and journey state are repeatable across all 7 cosmic chapters', () => {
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

test('living Quantum-to-Universe WebGL runs ON BY DEFAULT and paints pixels across all 6 scales', async ({
  page,
}) => {
  test.setTimeout(120_000);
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

  // Load '/' directly with NO ?visual=webgl query parameter — WebGL must be ON BY DEFAULT!
  await page.goto('/');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAttribute('data-quality-tier', /^[123]$/, { timeout: 20_000 });
  await expect(canvas).toHaveAttribute('data-active-scenes', 'quantum');
  await expect(page.getByTestId('static-visual-fallback')).toHaveCount(0);

  await page.addStyleTag({
    content:
      '.content-wrapper, .site-header, .site-footer, .cosmic-rail { visibility: hidden !important; }',
  });

  const assertPainted = async (label: string, minLit = 200) => {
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
      .toBeGreaterThan(minLit);
  };

  await assertPainted('hero-quantum', 2000);

  // Prove continuous live animation on #hero WITHOUT scrolling (t=0 vs t=900ms)
  const frameA = await sharp(await canvas.screenshot()).removeAlpha().raw().toBuffer();
  await page.waitForTimeout(900);
  const frameB = await sharp(await canvas.screenshot()).removeAlpha().raw().toBuffer();
  let movingPixels = 0;
  for (let i = 0; i < Math.min(frameA.length, frameB.length); i += 3) {
    const delta =
      Math.abs(frameA[i] - frameB[i]) +
      Math.abs(frameA[i + 1] - frameB[i + 1]) +
      Math.abs(frameA[i + 2] - frameB[i + 2]);
    if (delta > 12) movingPixels++;
  }
  expect(movingPixels).toBeGreaterThan(1000);

  await moveTo(page, 'phase-1');
  await expect(canvas).toHaveAttribute('data-active-scenes', /atomic/);
  await assertPainted('phase-1-atomic', 200);

  await moveTo(page, 'phase-2');
  await expect(canvas).toHaveAttribute('data-active-scenes', /molecular/);
  await assertPainted('phase-2-molecular', 200);

  await moveTo(page, 'phase-3');
  await expect(canvas).toHaveAttribute('data-active-scenes', /solar/);
  await assertPainted('phase-3-solar', 200);

  await moveTo(page, 'phase-4');
  await expect(canvas).toHaveAttribute('data-active-scenes', /galactic/);
  await assertPainted('phase-4-galactic', 200);

  await moveTo(page, 'belief-section');
  await expect(canvas).toHaveAttribute('data-active-scenes', /galactic/);
  await expect(canvas).toHaveAttribute('data-tree-morph', '1.00');
  await assertPainted('belief-desert-tree', 2000);

  await moveTo(page, 'hero');
  await expect(canvas).toHaveAttribute('data-active-scenes', 'quantum');
  await assertPainted('hero-return', 2000);

  expect(errors).toEqual([]);
});

test('stale legacy localStorage visual mode does not disable live WebGL', async ({ page }) => {
  await page.addInitScript(() => {
    window.localStorage.setItem('innvt-visual-mode', 'static');
  });
  await page.goto('/');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAttribute('data-quality-tier', /^[123]$/, { timeout: 20_000 });
  await expect(canvas).toHaveAttribute('data-active-scenes', 'quantum');
  await expect(page.getByTestId('static-visual-fallback')).toHaveCount(0);
});

test('Apple Silicon Tier 3 renders with EffectComposer Bloom and animates cleanly', async ({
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

  await page.addInitScript(() => {
    Object.defineProperty(navigator, 'hardwareConcurrency', { get: () => 12 });
    const origGetParameter = WebGL2RenderingContext.prototype.getParameter;
    WebGL2RenderingContext.prototype.getParameter = function (pname: number) {
      if (pname === 0x9246) {
        return 'ANGLE (Apple, ANGLE Metal Renderer: Apple M3 Max, Unspecified Version)';
      }
      if (pname === 0x0d33) {
        return 16384;
      }
      return origGetParameter.call(this, pname);
    };
  });

  await page.goto('/');
  const canvas = page.locator('canvas');
  await expect(canvas).toHaveAttribute('data-quality-tier', '3', { timeout: 20_000 });
  await expect(canvas).toHaveAttribute('data-quantum-particles', '45000');
  await expect(canvas).toHaveAttribute('data-active-scenes', 'quantum');
  await expect(page.getByTestId('static-visual-fallback')).toHaveCount(0);

  await page.addStyleTag({
    content:
      '.content-wrapper, .site-header, .site-footer, .cosmic-rail { visibility: hidden !important; }',
  });

  const frameA = await sharp(await canvas.screenshot()).removeAlpha().raw().toBuffer();
  await page.waitForTimeout(900);
  const frameB = await sharp(await canvas.screenshot()).removeAlpha().raw().toBuffer();
  let lit = 0;
  let moving = 0;
  for (let i = 0; i < Math.min(frameA.length, frameB.length); i += 3) {
    if (frameA[i] + frameA[i + 1] + frameA[i + 2] > 24) lit++;
    const delta =
      Math.abs(frameA[i] - frameB[i]) +
      Math.abs(frameA[i + 1] - frameB[i + 1]) +
      Math.abs(frameA[i + 2] - frameB[i + 2]);
    if (delta > 12) moving++;
  }
  expect(lit).toBeGreaterThan(2000);
  expect(moving).toBeGreaterThan(1000);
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

test('missing WebGL2 automatically keeps the full cosmic journey readable', async ({ page }) => {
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
  await expect(page.getByRole('heading', { name: 'Innvt', exact: true })).toBeVisible();
  await expect(page.getByRole('link', { name: 'Explore Genesis' })).toBeVisible();
});

test('lost WebGL context switches automatically to static fallback', async ({ page }) => {
  await page.goto('/');
  await expect(page.locator('canvas')).toHaveAttribute('data-quality-tier', /^[123]$/, {
    timeout: 20_000,
  });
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
