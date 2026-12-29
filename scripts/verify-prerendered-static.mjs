import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = dirname(dirname(fileURLToPath(import.meta.url)));
const serverApp = join(root, '.next', 'server', 'app');

const routes = [
  { path: '/', html: 'index.html', heading: 'Innvt — Build Beyond' },
  { path: '/technology', html: 'technology.html', heading: 'The Vertical Stack Powering Every Innvt Product' },
  { path: '/products', html: 'products.html', heading: 'Nine Sovereign Brands. One Local-First Foundation.' },
  { path: '/vision', html: 'vision.html', heading: 'Build Beyond — From Practical Products to a Shared Cosmos' },
  { path: '/genesis', html: 'genesis.html', heading: 'Genesis' },
  { path: '/cultivation', html: 'cultivation.html', heading: 'Cultivation' },
  { path: '/symbiosis', html: 'symbiosis.html', heading: 'Symbiosis' },
  { path: '/horizon', html: 'horizon.html', heading: 'Horizon' },
  { path: '/about', html: 'about.html', heading: 'Built to Compound Across Generations' },
  { path: '/trust', html: 'trust.html', heading: 'Sovereign by Architecture, Transparent by Practice' },
  { path: '/contact', html: 'contact.html', heading: 'Connect With Innvt' },
];

for (const route of routes) {
  const html = await readFile(join(serverApp, route.html), 'utf8');
  assert.ok(html.includes('<h1'), `${route.path}: missing <h1>`);
  assert.ok(html.includes(route.heading), `${route.path}: missing expected heading "${route.heading}"`);
  assert.ok(html.includes('rel="canonical"'), `${route.path}: missing canonical link`);
  assert.ok(html.includes('application/ld+json'), `${route.path}: missing Schema.org JSON-LD`);
  assert.ok(!html.includes('https://unpkg.com'), `${route.path}: must never reference unpkg.com`);
  assert.ok(!/@innvt\.com/i.test(html), `${route.path}: must never contain fabricated @innvt.com emails`);
}

const productsHtml = await readFile(join(serverApp, 'products.html'), 'utf8');
for (const token of [
  'Tapal',
  'Kanakkupilla',
  'Aquavelle',
  'Brahmand',
  'Rashtreeya',
  'Palma',
  'Godha',
  'Folium',
  'MinisterOfState',
  'Puliyanmakkal Shotokan Karate',
  'Pure Rust + wgpu/Metal + Ava Core',
  'Metaverse &amp; Omniverse Engine',
  'Bevy Pure Rust + Ava Core',
]) {
  assert.ok(productsHtml.includes(token), `/products: missing "${token}"`);
}
assert.ok(
  !/explain anything in any format|omniverse explainer|brahmand\s*2\.0|brahmand2/i.test(productsHtml),
  '/products: retired Brahmand explainer or 2.0 naming must be completely absent',
);

const techHtml = await readFile(join(serverApp, 'technology.html'), 'utf8');
for (const pillar of ['Ava Core', 'Ava', 'Omega OS', 'Framework', '56+ Offline Specialists', '5-Zone MemKernel']) {
  assert.ok(techHtml.includes(pillar), `/technology: missing "${pillar}"`);
}

const genesisHtml = await readFile(join(serverApp, 'genesis.html'), 'utf8');
assert.ok(genesisHtml.includes('Dionysus'), '/genesis: missing R&D shelf Dionysus');
assert.ok(!genesisHtml.includes('Innvt Optics'), '/genesis: retired placeholder Innvt Optics must be absent');

const contactHtml = await readFile(join(serverApp, 'contact.html'), 'utf8');
assert.ok(contactHtml.includes('[PENDING HUMAN INPUT]'), '/contact: missing parameterized pending marker');

const ogSlugs = [
  'home', 'technology', 'products', 'vision', 'genesis',
  'cultivation', 'symbiosis', 'horizon', 'about', 'trust', 'contact',
];
for (const slug of ogSlugs) {
  const bytes = await readFile(join(root, 'public', 'og', `${slug}.png`));
  assert.equal(bytes.subarray(0, 8).toString('hex'), '89504e470d0a1a0a', `og/${slug}.png invalid PNG header`);
  assert.equal(bytes.readUInt32BE(16), 1200, `og/${slug}.png width !== 1200`);
  assert.equal(bytes.readUInt32BE(20), 630, `og/${slug}.png height !== 630`);
}

/* ==========================================================================
   Mathematical Dark & Light WCAG 2.1 AA Contrast + Cascade Guardrails
   ========================================================================== */

function parseCssColor(value) {
  const trimmed = value.trim();
  const hexMatch = /^#([0-9a-f]{6})$/i.exec(trimmed);
  if (hexMatch) {
    const hex = hexMatch[1];
    return {
      r: Number.parseInt(hex.slice(0, 2), 16),
      g: Number.parseInt(hex.slice(2, 4), 16),
      b: Number.parseInt(hex.slice(4, 6), 16),
      a: 1,
    };
  }
  const rgbaMatch =
    /^rgba?\(\s*([\d.]+)\s*,\s*([\d.]+)\s*,\s*([\d.]+)(?:\s*,\s*([\d.]+))?\s*\)$/i.exec(trimmed);
  if (rgbaMatch) {
    return {
      r: Number(rgbaMatch[1]),
      g: Number(rgbaMatch[2]),
      b: Number(rgbaMatch[3]),
      a: rgbaMatch[4] === undefined ? 1 : Number(rgbaMatch[4]),
    };
  }
  throw new Error(`Unsupported CSS color format: "${value}"`);
}

function compositeOver(fg, bg) {
  const a = fg.a;
  return {
    r: Math.round(fg.r * a + bg.r * (1 - a)),
    g: Math.round(fg.g * a + bg.g * (1 - a)),
    b: Math.round(fg.b * a + bg.b * (1 - a)),
    a: 1,
  };
}

function relativeLuminance({ r, g, b }) {
  const channel = (v) => {
    const s = v / 255;
    return s <= 0.03928 ? s / 12.92 : ((s + 0.055) / 1.055) ** 2.4;
  };
  return 0.2126 * channel(r) + 0.7152 * channel(g) + 0.0722 * channel(b);
}

function contrastRatio(fg, bg) {
  const l1 = relativeLuminance(fg);
  const l2 = relativeLuminance(bg);
  return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

function extractThemeTokens(css, blockHeaderPattern) {
  const match = blockHeaderPattern.exec(css);
  assert.ok(match, `Missing CSS theme block matching ${blockHeaderPattern}`);
  const body = match[1];
  const tokens = {};
  for (const [, name, val] of body.matchAll(/(--[a-z0-9-]+)\s*:\s*([^;]+);/gi)) {
    tokens[name] = val.trim();
  }
  return tokens;
}

const globalsCss = await readFile(join(root, 'app', 'globals.css'), 'utf8');
assert.ok(globalsCss.includes('@layer components'), 'app/globals.css must wrap custom component classes in @layer components');
assert.ok(
  !/transition\s*:[^;]*(?:\bbackground-color\b|(?<!border-)\bcolor\b)/i.test(globalsCss),
  'app/globals.css must not animate foreground or background colors across atomic theme switches',
);
const homePageTsx = await readFile(join(root, 'app', 'page.tsx'), 'utf8');
assert.ok(
  !homePageTsx.includes('transition-colors'),
  'app/page.tsx must not use transition-colors on glass surfaces (use transition-[border-color] for atomic theme flips)',
);

const darkTokens = extractThemeTokens(globalsCss, /:root,\s*html\[data-theme='dark'\]\s*\{([\s\S]*?)\n\}/);
const lightTokens = extractThemeTokens(globalsCss, /html\[data-theme='light'\]\s*\{([\s\S]*?)\n\}/);

const canonicalDarkBrands = {
  '--brand-ava': '#a855f7',
  '--brand-omega': '#3b82f6',
  '--brand-tapal': '#ff6b57',
  '--brand-kanakkupilla': '#f5b318',
  '--brand-aquavelle': '#56d6ec',
  '--brand-brahmand': '#34d399',
  '--brand-rashtreeya': '#ff9933',
  '--brand-palma': '#e05263',
  '--brand-godha': '#c4f135',
  '--brand-folium': '#2dd4bf',
  '--brand-minister': '#fbbf24',
  '--accent-prism-violet': '#9d82ff',
};

for (const [token, expectedHex] of Object.entries(canonicalDarkBrands)) {
  assert.equal(
    darkTokens[token]?.toLowerCase(),
    expectedHex,
    `Dark mode ${token} drifted from canonical Framework hex ${expectedHex}`,
  );
}

const foregroundTokenNames = [
  '--text-primary',
  '--text-secondary',
  '--text-muted',
  '--accent-corporate-gold',
  '--accent-corporate-platinum',
  '--accent-prism-violet-text',
  '--status-active',
  '--status-preview',
  '--status-upcoming',
  '--brand-ava-text',
  '--brand-omega-text',
  '--brand-tapal-text',
  '--brand-kanakkupilla-text',
  '--brand-aquavelle-text',
  '--brand-brahmand-text',
  '--brand-rashtreeya-text',
  '--brand-palma-text',
  '--brand-godha-text',
  '--brand-folium-text',
  '--brand-minister-text',
];

function verifyThemeContrast(modeName, tokens) {
  const canvas = parseCssColor(tokens['--surface-canvas']);
  const elevated = parseCssColor(tokens['--surface-canvas-elevated']);
  const glassPrimary = compositeOver(parseCssColor(tokens['--surface-glass-primary']), canvas);
  const glassSecondary = compositeOver(parseCssColor(tokens['--surface-glass-secondary']), canvas);
  const pillInCard = compositeOver(parseCssColor(tokens['--surface-glass-secondary']), glassPrimary);
  const nav = compositeOver(parseCssColor(tokens['--surface-glass-nav']), canvas);

  const surfaces = {
    canvas,
    elevated,
    glassPrimary,
    glassSecondary,
    pillInCard,
    nav,
  };

  let minRatio = Number.POSITIVE_INFINITY;
  for (const fgName of foregroundTokenNames) {
    assert.ok(tokens[fgName], `${modeName}: missing foreground token ${fgName}`);
    const fg = parseCssColor(tokens[fgName]);
    for (const [surfaceName, bg] of Object.entries(surfaces)) {
      const ratio = contrastRatio(fg, bg);
      minRatio = Math.min(minRatio, ratio);
      assert.ok(
        ratio >= 4.5,
        `${modeName} WCAG 2.1 AA failure: ${fgName} (${tokens[fgName]}) on ${surfaceName} = ${ratio.toFixed(2)}:1 (< 4.5:1)`,
      );
    }
  }

  const onGold = parseCssColor(tokens['--accent-corporate-on-gold']);
  const gold = parseCssColor(tokens['--accent-corporate-gold']);
  const btnRatio = contrastRatio(onGold, gold);
  assert.ok(
    btnRatio >= 4.5,
    `${modeName} primary button WCAG 2.1 AA failure: --accent-corporate-on-gold on --accent-corporate-gold = ${btnRatio.toFixed(2)}:1 (< 4.5:1)`,
  );
  minRatio = Math.min(minRatio, btnRatio);
  return minRatio;
}

const minDarkContrast = verifyThemeContrast('Dark', darkTokens);
const minLightContrast = verifyThemeContrast('Light', lightTokens);

const layoutTsx = await readFile(join(root, 'app', 'layout.tsx'), 'utf8');
const themeInitLine =
  layoutTsx.split('\n').find((line) => line.includes('const themeInitScript')) || '';
assert.ok(themeInitLine.length > 0, 'app/layout.tsx missing themeInitScript');
assert.ok(
  !themeInitLine.includes('matchMedia') && !themeInitLine.includes('prefers-color-scheme'),
  'app/layout.tsx themeInitScript must default deterministically to dark rather than auto-flipping via matchMedia',
);

const nextConfigTs = await readFile(join(root, 'next.config.ts'), 'utf8');
assert.ok(
  /reactComponentAnnotation\s*:\s*\{[\s\S]*?enabled\s*:\s*false/.test(nextConfigTs),
  'next.config.ts must keep webpack.reactComponentAnnotation.enabled = false to avoid R3F data-sentry-* crashes',
);

const nginxSecurity = await readFile(join(root, 'deploy', 'nginx', 'security-headers.conf'), 'utf8');
const nginxDirectives = nginxSecurity
  .split('\n')
  .filter((line) => !line.trim().startsWith('#'))
  .join('\n');
const dockerCompose = await readFile(join(root, 'docker-compose.yml'), 'utf8');
assert.ok(!nginxDirectives.includes('unpkg.com'), 'deploy/nginx/security-headers.conf directives must not reference unpkg.com');
assert.ok(nginxDirectives.includes("default-src 'self'"), 'deploy/nginx/security-headers.conf missing strict default-src CSP');
assert.ok(!dockerCompose.includes('unpkg.com'), 'docker-compose.yml must not reference unpkg.com');

console.log(
  `Static prerendered & WCAG audit passed: ${routes.length}/11 HTML routes, Schema.org JSON-LD, 4 pillars, 9 brands + Godha Connect partner + Bevy, zero unpkg.com, zero fabricated emails, ${ogSlugs.length}/11 valid 1200x630 OG PNGs, Dark min contrast ${minDarkContrast.toFixed(2)}:1, Light min contrast ${minLightContrast.toFixed(2)}:1.`,
);
