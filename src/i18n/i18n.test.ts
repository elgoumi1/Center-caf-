import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DICTIONARIES,
  SUPPORTED_LOCALE_CODES,
  getDictionary,
  getLocaleDir,
  isSupportedLocale,
  matchesLocalizedCompanyQuery,
  matchesLocalizedProductQuery,
  resolveInitialLocale,
  translateBeverageCompany,
  translateBeverageIndustry,
  translateBeverageSubcategory,
  translateBrand,
  translateCategoryDescription,
  translateCategoryName,
  translateCountry,
  translateCouponDescription,
  translateNewsArticle,
  translateOrderStatus,
  translateOrigin,
  translateProduct,
  translateRegion,
  translateReview,
  translateRfqStatus,
  translateSubcategory,
  translateVendorStatus,
  translateVendorType,
} from './index';
import { DEFAULT_COUPONS, SEED_CATALOG_PRODUCTS, SEED_REVIEWS } from '../data/catalog';
import { PRODUCT_CATEGORIES } from '../data/categories';
import {
  BEVERAGE_INDUSTRY_CATEGORIES,
  SEED_BEVERAGE_COMPANIES,
  WORLD_REGIONS,
} from '../data/beverageDirectory';
import { COFFEE_NEWS, INTERNATIONAL_BRANDS, ORIGIN_COUNTRIES } from '../data/brandsAndOrigins';
import { OrderStatus } from '../types/marketplace';

test('supports all 10 international locales with Arabic RTL and LTR others', () => {
  assert.deepEqual([...SUPPORTED_LOCALE_CODES], ['en', 'ar', 'fr', 'es', 'de', 'it', 'pt', 'zh', 'ja', 'tr']);
  assert.equal(getLocaleDir('ar'), 'rtl');
  for (const loc of ['en', 'fr', 'es', 'de', 'it', 'pt', 'zh', 'ja', 'tr'] as const) {
    assert.equal(getLocaleDir(loc), 'ltr');
  }
  assert.equal(isSupportedLocale('ar'), true);
  assert.equal(isSupportedLocale('it'), true);
  assert.equal(isSupportedLocale('ja'), true);
  assert.equal(isSupportedLocale('tr'), true);
  assert.equal(isSupportedLocale('xx'), false);
});

test('resolveInitialLocale defaults to en, reads saved preference, and handles fallbacks', () => {
  assert.equal(resolveInitialLocale(null), 'en');
  assert.equal(resolveInitialLocale(JSON.stringify('ar')), 'ar');
  assert.equal(resolveInitialLocale('fr'), 'fr');
  assert.equal(resolveInitialLocale(JSON.stringify('it'), 'es-ES'), 'it');
  assert.equal(resolveInitialLocale(null, 'ar-MA'), 'ar');
  assert.equal(resolveInitialLocale(null, 'de-DE'), 'de');
  assert.equal(resolveInitialLocale(null, 'ja-JP'), 'ja');
  assert.equal(resolveInitialLocale(null, 'xx-XX'), 'en');
});

test('all 10 dictionaries contain complete non-empty keys and translated core labels', () => {
  const enKeys = Object.keys(DICTIONARIES.en).sort();
  for (const loc of SUPPORTED_LOCALE_CODES) {
    const dict = getDictionary(loc);
    assert.deepEqual(Object.keys(dict).sort(), enKeys, `Key mismatch in ${loc}`);
    for (const key of enKeys) {
      const value = dict[key as keyof typeof dict];
      assert.equal(typeof value, 'string', `${loc}.${key} must be string`);
      const isOptionalAffix =
        loc !== 'en' && (key.endsWith('Prefix') || key.endsWith('Suffix'));
      if (!isOptionalAffix) {
        assert.ok(value.trim().length > 0, `${loc}.${key} must be non-empty`);
      }
    }
  }

  for (const loc of ['ar', 'fr', 'es', 'de', 'it', 'pt', 'zh', 'ja', 'tr'] as const) {
    const dict = getDictionary(loc);
    assert.notEqual(dict.heroTitle, DICTIONARIES.en.heroTitle);
    assert.notEqual(dict.refHeroGold, DICTIONARIES.en.refHeroGold);
    assert.notEqual(dict.addToCart, DICTIONARIES.en.addToCart);
    assert.notEqual(dict.exploreCatalog, DICTIONARIES.en.exploreCatalog);
    assert.notEqual(dict.refBestSelling, DICTIONARIES.en.refBestSelling);
    assert.notEqual(dict.refCoffeeCategories, DICTIONARIES.en.refCoffeeCategories);
    assert.notEqual(dict.refTrustGlobalTitle, DICTIONARIES.en.refTrustGlobalTitle);
  }
});

test('all 12 coffee categories, 3 beverage industries, 7 regions, and 39 products translate for all locales', () => {
  const coreLocales = new Set(['en', 'ar', 'fr', 'es', 'de']);
  const universalBotanicalTerms = new Set([
    'Arabica',
    'Robusta',
    'Liberica',
    'Excelsa',
    'Tea',
  ]);
  for (const loc of SUPPORTED_LOCALE_CODES) {
    const isCore = coreLocales.has(loc);
    for (const cat of PRODUCT_CATEGORIES) {
      const catName = translateCategoryName(cat.name, loc);
      const catDesc = translateCategoryDescription(cat.name, cat.description, loc);
      assert.ok(catName.length > 0);
      assert.ok(catDesc.length > 0);
      if (loc !== 'en') {
        assert.notEqual(catName, cat.name, `${cat.name} missing translation for ${loc}`);
      }
      if (isCore) {
        for (const sub of cat.subcategories) {
          const subName = translateSubcategory(sub, loc);
          assert.ok(subName.length > 0);
          if (loc === 'ar' || (loc !== 'en' && !universalBotanicalTerms.has(sub))) {
            assert.notEqual(subName, sub, `${sub} missing translation for ${loc}`);
          }
        }
      }
    }

    if (isCore) {
      for (const ind of BEVERAGE_INDUSTRY_CATEGORIES) {
        const translatedInd = translateBeverageIndustry(ind, loc);
        assert.ok(translatedInd.name.length > 0);
        assert.ok(translatedInd.subtitle.length > 0);
        if (loc !== 'en') {
          assert.notEqual(translatedInd.name, ind.name);
        }
        for (const sub of ind.subcategories) {
          const translatedSub = translateBeverageSubcategory(sub, loc);
          assert.ok(translatedSub.length > 0);
          if (loc === 'ar' || (loc !== 'en' && !universalBotanicalTerms.has(sub))) {
            assert.notEqual(translatedSub, sub, `Beverage subcat ${sub} missing in ${loc}`);
          }
        }
      }
    }

    for (const region of WORLD_REGIONS) {
      const tr = translateRegion(region, loc);
      assert.ok(tr.length > 0);
      const isCognate =
        (loc === 'fr' && region === 'Europe') ||
        (loc === 'es' && region === 'Asia') ||
        (loc === 'it' && (region === 'Oceania' || region === 'Africa' || region === 'Asia')) ||
        (loc === 'pt' && region === 'Oceania');
      if (loc === 'ar' || (loc !== 'en' && !isCognate)) {
        assert.notEqual(tr, region);
      }
    }

    for (const prod of SEED_CATALOG_PRODUCTS) {
      const tr = translateProduct(prod, loc);
      assert.ok(tr.name.length > 0);
      assert.ok(tr.description.length > 0);
      assert.ok(tr.category.length > 0);
      assert.ok(tr.originCountry.length > 0);
      assert.equal(tr.specs.length, prod.specs.length);
      if (loc === 'ar') {
        assert.notEqual(tr.name, prod.name, `Product ${prod.id} name missing in ar`);
      }
      if (isCore && loc !== 'en') {
        assert.notEqual(tr.description, prod.description, `Product ${prod.id} desc missing in ${loc}`);
      }
    }
  }
});

test('all 21 non-alcoholic beverage companies, 44 brands, 19 origins, news, coupons, reviews, and enums translate', () => {
  const coreLocales = new Set(['en', 'ar', 'fr', 'es', 'de']);
  const orderStatuses: OrderStatus[] = [
    'pending_payment',
    'confirmed',
    'preparing',
    'shipped',
    'delivered',
    'cancelled',
  ];

  for (const loc of SUPPORTED_LOCALE_CODES) {
    const dict = getDictionary(loc);
    for (const comp of SEED_BEVERAGE_COMPANIES) {
      const tr = translateBeverageCompany(comp, loc);
      assert.ok(tr.country.length > 0);
      assert.ok(tr.region.length > 0);
      assert.ok(tr.description.length > 0);
      if (coreLocales.has(loc) && loc !== 'en') {
        assert.notEqual(tr.description, comp.description, `Company ${comp.id} desc missing in ${loc}`);
      }
    }

    for (const brand of INTERNATIONAL_BRANDS) {
      const tr = translateBrand(brand, loc);
      assert.ok(tr.headquarters.length > 0);
      assert.ok(tr.summary.length > 0);
      if (coreLocales.has(loc) && loc !== 'en') {
        assert.notEqual(tr.summary, brand.summary, `Brand ${brand.id} summary missing in ${loc}`);
      }
    }

    for (const origin of ORIGIN_COUNTRIES) {
      const tr = translateOrigin(origin, loc);
      assert.ok(tr.name.length > 0);
      assert.ok(tr.productionCharacteristics.length > 0);
      if (coreLocales.has(loc) && loc !== 'en') {
        assert.notEqual(
          tr.productionCharacteristics,
          origin.productionCharacteristics,
          `Origin ${origin.id} missing in ${loc}`
        );
      }
    }

    for (const article of COFFEE_NEWS) {
      const tr = translateNewsArticle(article, loc);
      assert.ok(tr.title.length > 0);
      if (coreLocales.has(loc) && loc !== 'en') {
        assert.notEqual(tr.title, article.title);
      }
    }

    for (const coupon of DEFAULT_COUPONS) {
      const desc = translateCouponDescription(coupon, loc);
      assert.ok(desc.length > 0);
      if (coreLocales.has(loc) && loc !== 'en') {
        assert.notEqual(desc, coupon.description);
      }
    }

    for (const rev of SEED_REVIEWS) {
      const tr = translateReview(rev, loc);
      assert.ok(tr.comment.length > 0);
    }

    for (const status of orderStatuses) {
      assert.ok(translateOrderStatus(status, dict).length > 0);
    }
    for (const st of ['submitted', 'quoted', 'accepted', 'closed'] as const) {
      assert.ok(translateRfqStatus(st, dict).length > 0);
    }
    for (const st of ['pending', 'approved', 'rejected'] as const) {
      assert.ok(translateVendorStatus(st, dict).length > 0);
    }
    for (const vt of ['manufacturer', 'wholesaler', 'retail_seller'] as const) {
      assert.ok(translateVendorType(vt, dict).length > 0);
    }

    assert.ok(translateCountry('Morocco', loc).length > 0);
  }
});

test('localized search helpers match both localized and canonical terms', () => {
  const ethiopia = SEED_CATALOG_PRODUCTS[0];
  const ethiopiaAr = translateProduct(ethiopia, 'ar');
  assert.equal(matchesLocalizedProductQuery(ethiopia, ethiopiaAr.name.slice(0, 6), 'ar'), true);
  assert.equal(matchesLocalizedProductQuery(ethiopia, ethiopia.sku, 'ar'), true);

  const monin = SEED_BEVERAGE_COMPANIES.find((c) => c.id === 'monin')!;
  assert.ok(monin, 'Expected non-alcoholic Pillar C company monin');
  assert.equal(matchesLocalizedCompanyQuery(monin, 'MONIN', 'ar'), true);
  assert.equal(matchesLocalizedCompanyQuery(monin, 'فرنسا', 'ar'), true);
  assert.equal(matchesLocalizedCompanyQuery(monin, 'France', 'fr'), true);
  assert.equal(matchesLocalizedCompanyQuery(monin, 'Francia', 'es'), true);
  assert.equal(matchesLocalizedCompanyQuery(monin, 'Frankreich', 'de'), true);

  for (const loc of SUPPORTED_LOCALE_CODES) {
    const joined = Object.values(getDictionary(loc)).join('\n');
    assert.equal(/18\+|sample catalog|عينة كتالوج|\bwhisky\b|\bvodka\b|\bchampagne\b|\bheineken\b/i.test(joined), false, `Disallowed term found in ${loc} dictionary`);
  }
});
