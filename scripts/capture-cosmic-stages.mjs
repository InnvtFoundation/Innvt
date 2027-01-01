import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outDir = join(root, 'artifacts', 'cosmic-webgl-verification');
const baseURL = process.env.COSMIC_BASE_URL || 'http://127.0.0.1:3017';

const stages = [
  { file: '01-hero-quantum-realm.png', id: 'hero', expectedScene: 'quantum' },
  { file: '02-evolution-substrate.png', id: 'evolution', expectedScene: 'atomic' },
  { file: '03-phase1-genesis-atom.png', id: 'phase-1', expectedScene: 'atomic' },
  { file: '04-phase2-cultivation-molecule.png', id: 'phase-2', expectedScene: 'molecular' },
  { file: '05-phase3-symbiosis-solar.png', id: 'phase-3', expectedScene: 'solar' },
  { file: '06-phase4-horizon-galaxy.png', id: 'phase-4', expectedScene: 'galactic' },
  { file: '07-belief-desert-tree.png', id: 'belief-section', expectedScene: 'galactic' },
];

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});

try {
  const context = await browser.newContext({ viewport: { width: 1440, height: 900 } });
  const page = await context.newPage();

  await page.goto(baseURL, { waitUntil: 'networkidle' });
  const canvas = page.locator('canvas');
  await canvas.waitFor({ state: 'visible', timeout: 20_000 });
  await page.waitForFunction(
    () => Boolean(document.querySelector('canvas')?.getAttribute('data-quality-tier')),
    undefined,
    { timeout: 20_000 },
  );

  const hashes = [];
  for (const stage of stages) {
    await page.evaluate((sectionId) => {
      const el = document.getElementById(sectionId);
      if (!el) throw new Error(`Missing section ${sectionId}`);
      const top = el.getBoundingClientRect().top + window.scrollY;
      if (window.__lenis) {
        window.__lenis.scrollTo(top, { immediate: true });
      } else {
        window.scrollTo({ top, behavior: 'instant' });
      }
      window.dispatchEvent(new Event('scroll'));
    }, stage.id);

    await page.waitForTimeout(900);
    const meta = await page.evaluate(() => {
      const c = document.querySelector('canvas');
      return {
        tier: c?.getAttribute('data-quality-tier'),
        scenes: c?.getAttribute('data-active-scenes'),
        treeMorph: c?.getAttribute('data-tree-morph'),
        cameraZ: c?.getAttribute('data-camera-z'),
      };
    });

    const targetPath = join(outDir, stage.file);
    await page.screenshot({ path: targetPath, fullPage: false });
    const bytes = await readFile(targetPath);
    const sha256 = createHash('sha256').update(bytes).digest('hex');
    hashes.push(`${sha256}  ${stage.file}`);
    console.log(
      `Captured ${stage.file} (${bytes.length} B) -> tier=${meta.tier} scenes=${meta.scenes} treeMorph=${meta.treeMorph} cameraZ=${meta.cameraZ}`,
    );
  }

  await writeFile(join(outDir, 'SHA256SUMS.txt'), `${hashes.join('\n')}\n`, 'utf8');
  console.log(`Wrote ${stages.length} live WebGL stage captures + SHA256SUMS.txt to ${outDir}`);
} finally {
  await browser.close();
}
