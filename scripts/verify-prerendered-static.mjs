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
  'Bevy Pure Rust + Ava Core',
]) {
  assert.ok(productsHtml.includes(token), `/products: missing "${token}"`);
}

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

console.log(
  `Static prerendered audit passed: ${routes.length}/11 HTML routes, Schema.org JSON-LD, 4 pillars, 9 brands + Godha Connect partner + Bevy, zero unpkg.com, zero fabricated emails, ${ogSlugs.length}/11 valid 1200x630 OG PNGs.`,
);
