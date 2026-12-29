import test from 'node:test';
import assert from 'node:assert/strict';
import { buildPathForRoute, normalizePathname, parseLocationState } from './routing';
import {
  buildConsentRecord,
  COOKIE_CONSENT_STORAGE_KEY,
  parseConsentRecord,
} from './cookieConsent';
import { COFFEE_BLOG_ARTICLES } from '../data/coffeeBlog';
import { getBlogArticleBySlug, translateBlogArticle } from '../i18n/dataBlog';
import { LEGAL_DOCUMENTS } from '../i18n/dataLegalPages';
import { SUPPORTED_LOCALE_CODES } from '../i18n';

test('routing parses and builds clean paths for legal pages, contact, blog index, and blog articles', () => {
  assert.equal(normalizePathname('/privacy-policy/'), '/privacy-policy');
  assert.deepEqual(parseLocationState('/about', ''), {
    route: 'about',
    productId: null,
    blogSlug: null,
  });
  assert.deepEqual(parseLocationState('/contact', ''), {
    route: 'contact',
    productId: null,
    blogSlug: null,
  });
  assert.deepEqual(parseLocationState('/privacy-policy', ''), {
    route: 'privacy-policy',
    productId: null,
    blogSlug: null,
  });
  assert.deepEqual(parseLocationState('/terms', ''), {
    route: 'terms',
    productId: null,
    blogSlug: null,
  });
  assert.deepEqual(parseLocationState('/disclaimer', ''), {
    route: 'disclaimer',
    productId: null,
    blogSlug: null,
  });
  assert.deepEqual(parseLocationState('/blog', ''), {
    route: 'blog',
    productId: null,
    blogSlug: null,
  });
  assert.deepEqual(parseLocationState('/blog/commercial-espresso-machine-buying-guide/', ''), {
    route: 'blog',
    productId: null,
    blogSlug: 'commercial-espresso-machine-buying-guide',
  });
  assert.equal(buildPathForRoute('privacy-policy'), '/privacy-policy');
  assert.equal(
    buildPathForRoute('blog', { blogSlug: 'grinder-dial-in-tips' }),
    '/blog/grinder-dial-in-tips'
  );
  assert.equal(buildPathForRoute('product', { productId: 'esp-01' }), '/?product=esp-01');
});

test('cookie consent record serializes and validates accepted vs essential_only choices', () => {
  assert.equal(COOKIE_CONSENT_STORAGE_KEY, 'hc_cookie_consent_v1');
  const accepted = buildConsentRecord('accepted');
  assert.equal(accepted.adPersonalization, true);
  assert.deepEqual(parseConsentRecord(JSON.stringify(accepted))?.status, 'accepted');

  const essential = buildConsentRecord('essential_only');
  assert.equal(essential.adPersonalization, false);
  assert.deepEqual(parseConsentRecord(JSON.stringify(essential))?.status, 'essential_only');

  assert.equal(parseConsentRecord('invalid-json'), null);
  assert.equal(parseConsentRecord(JSON.stringify({ status: 'unknown' })), null);
});

test('coffee blog provides 5 complete articles with full 5-language translations and non-alcoholic copy', () => {
  assert.equal(COFFEE_BLOG_ARTICLES.length, 5);
  assert.equal(
    getBlogArticleBySlug('commercial-espresso-machine-buying-guide').slug,
    'commercial-espresso-machine-buying-guide'
  );

  const coreLocales = new Set(['en', 'ar', 'fr', 'es', 'de']);
  for (const loc of SUPPORTED_LOCALE_CODES) {
    for (const article of COFFEE_BLOG_ARTICLES) {
      const tr = translateBlogArticle(article, loc);
      assert.ok(tr.title.length > 10);
      assert.ok(tr.excerpt.length > 20);
      assert.ok(tr.keyTakeaways.length >= 3);
      assert.ok(tr.sections.length >= 2);
      if (coreLocales.has(loc) && loc !== 'en') {
        assert.notEqual(tr.title, article.title, `Article ${article.slug} missing ${loc} title`);
      }
      assert.equal(
        /\bwhisky\b|\bvodka\b|\bchampagne\b|\bheineken\b/i.test(`${tr.title} ${tr.excerpt}`),
        false
      );
    }
  }
});

test('legal pages include Google AdSense, third-party DART cookie, and opt-out disclosures across all core languages', () => {
  const coreLocales = ['en', 'ar', 'fr', 'es', 'de'] as const;
  for (const pageKey of ['about', 'privacy-policy', 'terms', 'disclaimer'] as const) {
    for (const loc of coreLocales) {
      const doc = LEGAL_DOCUMENTS[pageKey][loc];
      assert.ok(doc && doc.title.length > 0);
      assert.ok(doc.subtitle.length > 0);
      assert.ok(doc.sections.length >= 1);
      if (pageKey === 'privacy-policy') {
        const joined = JSON.stringify(doc);
        assert.ok(/Google AdSense/i.test(joined), `Privacy Policy (${loc}) must mention Google AdSense`);
        assert.ok(/DART/i.test(joined), `Privacy Policy (${loc}) must mention DART cookie`);
        assert.ok(
          joined.includes('https://adssettings.google.com/'),
          `Privacy Policy (${loc}) must include Google Ads Settings opt-out link`
        );
      }
    }
  }
});
