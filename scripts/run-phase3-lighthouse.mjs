import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import { chromium } from '@playwright/test';

const execFileAsync = promisify(execFile);
const root = dirname(dirname(fileURLToPath(import.meta.url)));
const outDir = join(root, 'artifacts', 'phase3-prerelease');
const baseUrl = (process.env.PHASE3_BASE_URL || 'http://127.0.0.1:3017').replace(/\/+$/, '');

await mkdir(outDir, { recursive: true });

const chromePath = chromium.executablePath();
const profiles = [
  { id: 'desktop-dark', formFactor: 'desktop', theme: 'dark', url: `${baseUrl}/?visual=static&theme=dark` },
  { id: 'desktop-light', formFactor: 'desktop', theme: 'light', url: `${baseUrl}/?visual=static&theme=light` },
  { id: 'mobile-dark', formFactor: 'mobile', theme: 'dark', url: `${baseUrl}/?visual=static&theme=dark` },
  { id: 'mobile-light', formFactor: 'mobile', theme: 'light', url: `${baseUrl}/?visual=static&theme=light` },
];

const results = [];

for (const profile of profiles) {
  const jsonPath = join(outDir, `lighthouse-${profile.id}.json`);
  const args = [
    '--yes',
    'lighthouse',
    profile.url,
    '--output=json',
    `--output-path=${jsonPath}`,
    '--only-categories=performance,accessibility,best-practices,seo',
    '--chrome-flags=--headless=new --no-sandbox --disable-dev-shm-usage',
    '--quiet',
  ];
  if (profile.formFactor === 'desktop') {
    args.push('--preset=desktop');
  }

  console.log(`Running Lighthouse [${profile.id}] -> ${profile.url}`);
  await execFileAsync('npx', args, {
    cwd: root,
    env: { ...process.env, CHROME_PATH: chromePath },
    maxBuffer: 25 * 1024 * 1024,
    timeout: 180_000,
  });

  const report = JSON.parse(await readFile(jsonPath, 'utf8'));
  const score = (cat) => Math.round((report.categories?.[cat]?.score ?? 0) * 100);
  const metric = (id) => ({
    displayValue: report.audits?.[id]?.displayValue ?? null,
    numericValue: report.audits?.[id]?.numericValue ?? null,
  });

  const entry = {
    id: profile.id,
    formFactor: profile.formFactor,
    theme: profile.theme,
    url: profile.url,
    scores: {
      performance: score('performance'),
      accessibility: score('accessibility'),
      bestPractices: score('best-practices'),
      seo: score('seo'),
    },
    cwv: {
      fcp: metric('first-contentful-paint'),
      lcp: metric('largest-contentful-paint'),
      tbt: metric('total-blocking-time'),
      cls: metric('cumulative-layout-shift'),
      speedIndex: metric('speed-index'),
    },
  };
  results.push(entry);

  console.log(
    `  [${profile.id}] Perf=${entry.scores.performance} A11y=${entry.scores.accessibility} BP=${entry.scores.bestPractices} SEO=${entry.scores.seo} | LCP=${entry.cwv.lcp.displayValue} CLS=${entry.cwv.cls.displayValue} TBT=${entry.cwv.tbt.displayValue}`,
  );

  assert.ok(entry.scores.accessibility >= 95, `${profile.id}: Accessibility ${entry.scores.accessibility} < 95`);
  assert.ok(entry.scores.seo >= 95, `${profile.id}: SEO ${entry.scores.seo} < 95`);
  assert.ok(entry.scores.bestPractices >= 90, `${profile.id}: Best Practices ${entry.scores.bestPractices} < 90`);
  assert.ok(entry.scores.performance >= 80, `${profile.id}: Performance ${entry.scores.performance} < 80`);
  assert.ok((entry.cwv.cls.numericValue ?? 1) <= 0.1, `${profile.id}: CLS ${entry.cwv.cls.numericValue} > 0.1`);
}

const summary = {
  auditedAt: new Date().toISOString(),
  baseUrl,
  chromePath,
  profiles: results,
};
await writeFile(join(outDir, 'lighthouse-summary.json'), `${JSON.stringify(summary, null, 2)}\n`, 'utf8');
console.log(`Lighthouse 4-profile CWV audit PASSED and saved to artifacts/phase3-prerelease/lighthouse-summary.json.`);
