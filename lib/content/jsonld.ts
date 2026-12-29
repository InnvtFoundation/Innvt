import { SITE_URL } from './config';
import { umbrellaProducts } from './products';
import { substratePillars } from './substrate';

export function buildOrganizationJsonLd() {
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': `${SITE_URL}/#organization`,
        name: 'Innvt',
        url: SITE_URL,
        logo: {
          '@type': 'ImageObject',
          url: `${SITE_URL}/icon-512.png`,
          width: 512,
          height: 512,
        },
        slogan: 'Build Beyond',
        description:
          'Innvt architects sovereign local-first Rust intelligence (Ava Core, Ava, Omega OS), shared Spatial Glassmorphism foundations (Framework), and human-centered products across communication, personal wealth, commerce, real-physics spatial metaverse, civic literacy, family heritage, sports, verified identity, and simulation.',
      },
      {
        '@type': 'WebSite',
        '@id': `${SITE_URL}/#website`,
        url: SITE_URL,
        name: 'Innvt — Build Beyond',
        publisher: { '@id': `${SITE_URL}/#organization` },
        inLanguage: 'en',
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#technology`,
        name: 'Innvt Core Intelligence & OS Substrate',
        itemListElement: substratePillars.map((pillar, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: pillar.name,
            applicationCategory: pillar.role,
            description: pillar.shortDescription,
            url: `${SITE_URL}/technology#${pillar.id}`,
          },
        })),
      },
      {
        '@type': 'ItemList',
        '@id': `${SITE_URL}/#products`,
        name: 'Innvt Umbrella Product Portfolio',
        itemListElement: umbrellaProducts.map((product, index) => ({
          '@type': 'ListItem',
          position: index + 1,
          item: {
            '@type': 'SoftwareApplication',
            name: product.name,
            applicationCategory: product.category,
            description: product.shortDescription,
            url: product.portalUrl || `${SITE_URL}/products#${product.slug}`,
          },
        })),
      },
    ],
  };
}
