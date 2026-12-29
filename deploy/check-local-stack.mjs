import assert from 'node:assert/strict';

const baseURL = process.argv[2] || 'http://127.0.0.1:8080';
const canonicalURL = process.env.STACK_CANONICAL_URL || 'http://localhost:8080';
const paths = [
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
const headers = [
  'content-security-policy',
  'x-content-type-options',
  'referrer-policy',
  'permissions-policy',
  'cross-origin-opener-policy',
  'cross-origin-resource-policy',
];

async function get(path) {
  const response = await fetch(new URL(path, baseURL), {
    signal: AbortSignal.timeout(15_000),
  });
  assert.equal(response.status, 200, `${path}: expected HTTP 200`);
  for (const header of headers) {
    assert.ok(response.headers.get(header), `${path}: missing ${header}`);
  }
  const csp = response.headers.get('content-security-policy') || '';
  assert.ok(!csp.includes('unpkg.com'), `${path}: CSP must not allow unpkg.com`);
  return response;
}

let homepage;
for (const path of paths) {
  const body = await (await get(path)).text();
  assert.ok(body.includes('<h1'), `${path}: missing primary heading`);
  const expectedCanonical = `${canonicalURL}${path === '/' ? '' : path}`;
  const actualCanonical = body.match(/<link rel="canonical" href="([^"]+)"/)?.[1];
  assert.ok(actualCanonical, `${path}: missing canonical URL`);
  assert.equal(
    new URL(actualCanonical).href,
    new URL(expectedCanonical).href,
    `${path}: wrong build-time canonical URL`,
  );
  if (path === '/') {
    homepage = body;
    assert.ok(body.includes('application/ld+json'), '/: missing Schema.org JSON-LD');
  }
  if (path === '/products') {
    assert.ok(body.includes('Brahmand'), '/products: missing Brahmand');
    assert.ok(
      body.includes('Pure Rust + wgpu/Metal + Ava Core'),
      '/products: missing canonical Brahmand Pure Rust + wgpu/Metal + Ava Core stack',
    );
    assert.ok(
      !/explain anything in any format|omniverse explainer|brahmand\s*2\.0|brahmand2/i.test(body),
      '/products: retired Brahmand explainer or 2.0 naming must be absent',
    );
  }
}

const health = await (await get('/api/health')).json();
assert.equal(health.ok, true);
assert.equal(health.service, 'innvt-website');

const sitemap = await (await get('/sitemap.xml')).text();
for (const path of paths) {
  assert.ok(
    sitemap.includes(`${canonicalURL}${path === '/' ? '' : path}`),
    `sitemap: missing ${path}`,
  );
}

const robots = await (await get('/robots.txt')).text();
assert.ok(robots.includes(`${canonicalURL}/sitemap.xml`), 'robots: wrong sitemap URL');

const manifest = await (await get('/manifest.webmanifest')).json();
assert.equal(manifest.short_name, 'Innvt');
assert.ok(manifest.icons.length > 0, 'manifest: missing icons');

const staticPath = homepage.match(/(?:src|href)="([^" ]*\/_next\/static\/[^" ]+)"/)?.[1];
assert.ok(staticPath, 'homepage: missing bundled static asset');
const asset = await get(staticPath.replaceAll('&amp;', '&'));
assert.ok(
  asset.headers.get('cache-control')?.includes('immutable'),
  'static assets: missing immutable cache',
);

console.log(
  `Stack smoke check passed: ${paths.length} pages, JSON-LD, zero unpkg.com CSP, health, SEO routes, static cache, security headers.`,
);
