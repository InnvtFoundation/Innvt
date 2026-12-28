import { createHash } from 'node:crypto';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { chromium } from '@playwright/test';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outDir = join(root, 'artifacts', 'phase2-visual-parity');
const baseUrl = process.env.PARITY_BASE_URL || 'http://127.0.0.1:3017';

const captures = [
  { file: '01-home-desktop-1440-dark.png', path: '/?visual=static', width: 1440, height: 900, theme: 'dark' },
  { file: '02-home-desktop-1440-light.png', path: '/?visual=static', width: 1440, height: 900, theme: 'light' },
  { file: '03-home-tablet-1024-dark.png', path: '/?visual=static', width: 1024, height: 900, theme: 'dark' },
  { file: '04-home-mobile-393-dark.png', path: '/?visual=static', width: 393, height: 852, theme: 'dark' },
  { file: '05-home-mobile-393-light.png', path: '/?visual=static', width: 393, height: 852, theme: 'light' },
  { file: '06-technology-desktop-1440-dark.png', path: '/technology', width: 1440, height: 900, theme: 'dark' },
  { file: '07-technology-desktop-1440-light.png', path: '/technology', width: 1440, height: 900, theme: 'light' },
  { file: '08-products-desktop-1440-dark.png', path: '/products', width: 1440, height: 900, theme: 'dark' },
  { file: '09-products-desktop-1440-light.png', path: '/products', width: 1440, height: 900, theme: 'light' },
  { file: '10-vision-desktop-1440-dark.png', path: '/vision', width: 1440, height: 900, theme: 'dark' },
  { file: '11-contact-desktop-1440-light.png', path: '/contact', width: 1440, height: 900, theme: 'light' },
];

await mkdir(outDir, { recursive: true });

const browser = await chromium.launch({
  args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
});

const sums = [];

try {
  for (const shot of captures) {
    const context = await browser.newContext({
      viewport: { width: shot.width, height: shot.height },
      colorScheme: shot.theme,
      reducedMotion: 'reduce',
    });
    const page = await context.newPage();
    await page.addInitScript((theme) => {
      try {
        window.localStorage.setItem('innvt-theme', theme);
      } catch {
        // Ignore storage errors
      }
      document.documentElement.dataset.theme = theme;
    }, shot.theme);

    await page.goto(`${baseUrl}${shot.path}`, { waitUntil: 'networkidle' });
    await page.evaluate((theme) => {
      document.documentElement.dataset.theme = theme;
    }, shot.theme);

    const outPath = join(outDir, shot.file);
    await page.screenshot({ path: outPath, fullPage: true });
    const bytes = await readFile(outPath);
    const sha = createHash('sha256').update(bytes).digest('hex');
    sums.push(`${sha}  ${shot.file}`);
    await context.close();
  }
} finally {
  await browser.close();
}

await writeFile(join(outDir, 'SHA256SUMS.txt'), `${sums.join('\n')}\n`, 'utf8');
console.log(`Captured ${captures.length} live Phase 2 parity screenshots and SHA256SUMS.txt.`);
