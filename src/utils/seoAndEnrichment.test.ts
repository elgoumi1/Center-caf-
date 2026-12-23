import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_CATALOG_PRODUCTS } from '../data/catalog';
import { COFFEE_BLOG_ARTICLES } from '../data/coffeeBlog';
import { DICTIONARIES, SUPPORTED_LOCALE_CODES } from '../i18n';
import { buildProductJsonLd } from './marketplaceEngine';
import { buildProductFaqJsonLd, getProductDetailsEnrichment } from './productEnrichment';
import { ActiveRoute, buildPathForRoute, parseLocationState } from './routing';
import { resolvePageSeoMetadata } from './seoEngine';

test('routing parses and builds ?view= query URLs cleanly alongside product and static paths', () => {
  const viewCases: { search: string; expected: ActiveRoute }[] = [
    { search: '?view=catalog', expected: 'catalog' },
    { search: '?view=wholesale', expected: 'catalog' },
    { search: '?view=brands', expected: 'brands' },
    { search: '?view=origins', expected: 'origins' },
    { search: '?view=beverage-directory', expected: 'beverage-directory' },
    { search: '?view=compare', expected: 'compare' },
    { search: '?view=wishlist', expected: 'wishlist' },
  ];

  for (const item of viewCases) {
    assert.deepEqual(parseLocationState('/', item.search), {
      route: item.expected,
      productId: null,
      blogSlug: null,
    });
  }

  assert.equal(buildPathForRoute('catalog', { wholesaleOnly: true }), '/?view=wholesale');
  assert.equal(buildPathForRoute('catalog'), '/?view=catalog');
  assert.equal(buildPathForRoute('brands'), '/?view=brands');
});

test('resolvePageSeoMetadata generates unique page titles, descriptions, OG tags, and JSON-LD across routes and languages', () => {
  const sampleProduct = SEED_CATALOG_PRODUCTS[0];
  const sampleArticle = COFFEE_BLOG_ARTICLES[0];

  for (const loc of SUPPORTED_LOCALE_CODES) {
    const dict = DICTIONARIES[loc];
    const home = resolvePageSeoMetadata({ route: 'home', locale: loc, dict });
    const catalog = resolvePageSeoMetadata({ route: 'catalog', locale: loc, dict });
    const wholesale = resolvePageSeoMetadata({
      route: 'catalog',
      locale: loc,
      dict,
      catalogWholesaleOnly: true,
    });
    const product = resolvePageSeoMetadata({
      route: 'product',
      locale: loc,
      dict,
      product: sampleProduct,
    });
    const blogIndex = resolvePageSeoMetadata({ route: 'blog', locale: loc, dict });
    const blogArticle = resolvePageSeoMetadata({
      route: 'blog',
      locale: loc,
      dict,
      blogSlug: sampleArticle.slug,
    });
    const about = resolvePageSeoMetadata({ route: 'about', locale: loc, dict });
    const contact = resolvePageSeoMetadata({ route: 'contact', locale: loc, dict });
    const privacy = resolvePageSeoMetadata({ route: 'privacy-policy', locale: loc, dict });

    const publicPages = [
      home,
      catalog,
      wholesale,
      product,
      blogIndex,
      blogArticle,
      about,
      contact,
      privacy,
    ];

    const distinctTitles = new Set(publicPages.map((p) => p.title));
    assert.equal(distinctTitles.size, publicPages.length, `Expected unique page titles in ${loc}`);

    for (const page of publicPages) {
      assert.ok(page.title.includes('CENTER CAFFE'));
      assert.ok(page.description.length > 20 && page.description.length <= 165);
      assert.equal(page.ogTitle, page.title);
      assert.equal(page.ogDescription, page.description);
      assert.ok(page.ogImage.startsWith('https://'));
      assert.ok(page.canonicalUrl.startsWith('https://'));
      assert.equal(page.robots, 'index, follow');
      assert.equal(page.jsonLd['@context'], 'https://schema.org');
    }

    assert.equal(product.ogType, 'product');
    assert.equal(blogArticle.ogType, 'article');
    assert.equal(product.jsonLd['@type'], 'BreadcrumbList');
    assert.equal(blogArticle.jsonLd['@type'], 'BlogPosting');
  }
});

test('every catalog product receives expanded description, extra specs, usage tips, and FAQs across all 5 languages', () => {
  for (const loc of SUPPORTED_LOCALE_CODES) {
    for (const prod of SEED_CATALOG_PRODUCTS) {
      const enrichment = getProductDetailsEnrichment(prod, loc);
      assert.ok(
        enrichment.extendedDescription.length > prod.description.length,
        `Expected extended description for ${prod.id} (${loc})`
      );
      assert.ok(enrichment.extraSpecs.length >= 3, `Expected extra specs for ${prod.id} (${loc})`);
      assert.ok(enrichment.usageTips.length >= 4, `Expected usage tips for ${prod.id} (${loc})`);
      assert.ok(enrichment.faqs.length >= 3, `Expected FAQs for ${prod.id} (${loc})`);

      const combinedText = JSON.stringify(enrichment);
      assert.equal(
        /\bwhisky\b|\bvodka\b|\bchampagne\b|\bheineken\b/i.test(combinedText),
        false,
        `Disallowed alcohol term found in ${prod.id} (${loc})`
      );
    }
  }

  const featuredProd = SEED_CATALOG_PRODUCTS[0];
  const prodSchema = buildProductJsonLd(featuredProd, 'https://centercaffe.trade');
  assert.equal(prodSchema['@type'], 'Product');
  assert.ok(String(prodSchema.image).startsWith('https://centercaffe.trade/'));
  assert.ok(Array.isArray(prodSchema.additionalProperty));

  const faqSchema = buildProductFaqJsonLd(featuredProd, 'en');
  assert.equal(faqSchema['@type'], 'FAQPage');
  assert.ok(Array.isArray(faqSchema.mainEntity) && faqSchema.mainEntity.length >= 3);
});
