import { expect, test } from '@playwright/test';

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

test('generated sitemap, robots, and manifest describe all 11 public routes', async ({
  request,
}) => {
  const robots = await request.get('/robots.txt');
  expect(robots.ok()).toBeTruthy();
  const robotsText = await robots.text();
  const sitemapURL = robotsText.match(/^Sitemap: (.+)$/m)?.[1];
  expect(sitemapURL).toBeTruthy();
  const siteURL = new URL(sitemapURL!).origin;

  const sitemap = await request.get('/sitemap.xml');
  expect(sitemap.ok()).toBeTruthy();
  const locations = [...(await sitemap.text()).matchAll(/<loc>([^<]+)<\/loc>/g)].map(
    (match) => match[1],
  );
  expect(locations.sort()).toEqual(
    paths.map((path) => (path === '/' ? siteURL : `${siteURL}${path}`)).sort(),
  );

  const manifestResponse = await request.get('/manifest.webmanifest');
  expect(manifestResponse.ok()).toBeTruthy();
  const manifest = await manifestResponse.json();
  expect(manifest).toMatchObject({
    name: 'Innvt — Build Beyond',
    short_name: 'Innvt',
    start_url: '/',
    display: 'standalone',
    background_color: '#000000',
    theme_color: '#000000',
  });
  for (const size of ['192x192', '512x512']) {
    const icon = manifest.icons.find((item: { sizes: string }) => item.sizes === size);
    expect(icon?.type).toBe('image/png');
    const image = await request.get(icon.src);
    expect(image.ok()).toBeTruthy();
    expect(image.headers()['content-type']).toContain('image/png');
  }
});

test('homepage embeds valid Schema.org Organization, WebSite, and ItemList JSON-LD', async ({
  page,
}) => {
  await page.goto('/?visual=static');
  const rawJsonLd = await page.locator('script[type="application/ld+json"]').first().textContent();
  expect(rawJsonLd).toBeTruthy();
  const parsed = JSON.parse(rawJsonLd!);
  expect(parsed['@context']).toBe('https://schema.org');
  const types = parsed['@graph'].map((entry: { '@type': string }) => entry['@type']);
  expect(types).toContain('Organization');
  expect(types).toContain('WebSite');
  expect(types).toContain('ItemList');
});

for (const path of paths) {
  test(`${path} has unique canonical metadata and a valid 1200x630 PNG social preview`, async ({
    page,
    request,
  }) => {
    await page.goto(path === '/' ? '/?visual=static' : path);
    const canonical = await page.locator('link[rel="canonical"]').getAttribute('href');
    expect(canonical).toBeTruthy();
    expect(new URL(canonical!).pathname).toBe(path);

    const ogImage = await page.locator('meta[property="og:image"]').getAttribute('content');
    const twitterImage = await page.locator('meta[name="twitter:image"]').getAttribute('content');
    expect(ogImage).toBeTruthy();
    expect(twitterImage).toBe(ogImage);

    const image = await request.get(new URL(ogImage!).pathname);
    expect(image.ok()).toBeTruthy();
    expect(image.headers()['content-type']).toContain('image/png');
    const bytes = await image.body();
    expect(bytes.subarray(0, 8).toString('hex')).toBe('89504e470d0a1a0a');
    expect(bytes.readUInt32BE(16)).toBe(1200);
    expect(bytes.readUInt32BE(20)).toBe(630);
  });
}

test('health returns ok and direct responses enforce HSTS + hardened CSP without unpkg.com', async ({
  request,
}) => {
  const response = await request.get('/api/health');
  expect(response.ok()).toBeTruthy();
  expect(await response.json()).toMatchObject({ ok: true, service: 'innvt-website' });
  expect(response.headers()['strict-transport-security']).toContain('max-age=');
  expect(response.headers()['x-content-type-options']).toBe('nosniff');
  expect(response.headers()['x-frame-options']).toBe('DENY');
  expect(response.headers()['cross-origin-opener-policy']).toBe('same-origin');
  expect(response.headers()['cross-origin-resource-policy']).toBe('same-origin');
  expect(response.headers()['x-powered-by']).toBeUndefined();
  const csp = response.headers()['content-security-policy'] || '';
  expect(csp).toContain("default-src 'self'");
  expect(csp).toContain("frame-ancestors 'none'");
  expect(csp).not.toContain('unpkg.com');
});

test('missing routes provide an accessible 404 return path', async ({ page }) => {
  const response = await page.goto('/this-route-does-not-exist');
  expect(response?.status()).toBe(404);
  await expect(page.locator('#main-content')).toBeVisible();
  await expect(page.getByRole('heading', { level: 1 })).toBeVisible();
  await page.getByRole('link', { name: 'Return to the full journey', exact: true }).click();
  await expect(page.getByRole('heading', { name: 'Innvt', exact: true })).toBeVisible();
});
