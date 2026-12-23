import test from 'node:test';
import assert from 'node:assert/strict';
import { SEED_CATALOG_PRODUCTS, DEFAULT_COUPONS } from '../data/catalog';
import {
  calculateCartSummary,
  convertUsd,
  exportProductsToCsv,
  filterAndSortProducts,
  formatCurrency,
  parseCsvRowsToProducts,
  searchAutocomplete,
} from './marketplaceEngine';

test('currency conversion and formatting supports MAD, EUR, GBP, USD', () => {
  assert.equal(convertUsd(10, 'USD'), 10);
  assert.equal(convertUsd(10, 'MAD'), 99.5);
  assert.equal(formatCurrency(10, 'MAD'), '99.50 MAD');
  assert.equal(formatCurrency(10, 'EUR'), '€9.20');
});

test('searchAutocomplete ranks exact SKU and name matches first', () => {
  const results = searchAutocomplete(SEED_CATALOG_PRODUCTS, 'Ethiopia', 5);
  assert.ok(results.length >= 1);
  assert.equal(results[0].id, 'hc-ethiopia-yirgacheffe-250');

  const skuResults = searchAutocomplete(SEED_CATALOG_PRODUCTS, 'HC-MC-LMZ-2G', 5);
  assert.equal(skuResults[0].id, 'hc-commercial-espresso-2group');
});

test('filterAndSortProducts filters by category, origin, price, and wholesale', () => {
  const ethiopianBeans = filterAndSortProducts(SEED_CATALOG_PRODUCTS, {
    category: 'Coffee Beans',
    originCountry: 'Ethiopia',
  });
  assert.equal(ethiopianBeans.length, 1);
  assert.equal(ethiopianBeans[0].brand, 'Aurum Roasters');

  const underTwenty = filterAndSortProducts(SEED_CATALOG_PRODUCTS, {
    maxPriceUsd: 20,
    sortBy: 'price_asc',
  });
  assert.ok(underTwenty.every((p) => p.priceUsd <= 20));
  for (let i = 1; i < underTwenty.length; i++) {
    assert.ok(underTwenty[i].priceUsd >= underTwenty[i - 1].priceUsd);
  }
});

test('calculateCartSummary applies wholesale tier pricing and valid coupons accurately', () => {
  const beans = SEED_CATALOG_PRODUCTS[0]; // $18.50 retail, $12.90 wholesale min 20
  const retailSummary = calculateCartSummary(
    [{ product: beans, quantity: 3, useWholesaleTier: false }],
    DEFAULT_COUPONS[0], // CAFFE10: 10% off >= $40
    'Morocco'
  );
  assert.equal(retailSummary.subtotalUsd, 55.5);
  assert.equal(retailSummary.discountUsd, 5.55);
  assert.ok(retailSummary.couponApplied !== null);
  assert.equal(retailSummary.shippingUsd, 6); // Morocco 750g -> 1kg base rate = $6

  const twoKgSummary = calculateCartSummary(
    [{ product: beans, quantity: 5, useWholesaleTier: false }],
    null,
    'Morocco'
  );
  assert.equal(twoKgSummary.shippingUsd, 7.5); // Morocco 1.25kg -> 2kg tier = $7.50

  const wholesaleSummary = calculateCartSummary(
    [{ product: beans, quantity: 20, useWholesaleTier: false }],
    null,
    'France'
  );
  // Auto-applies wholesale price $12.90 * 20 = $258.00 and free shipping (> $150 and < 15kg)
  assert.equal(wholesaleSummary.subtotalUsd, 258);
  assert.equal(wholesaleSummary.shippingUsd, 0);
});

test('parseCsvRowsToProducts validates required fields and rejects malformed rows', () => {
  const csv = [
    'sku,name,brand,category,subcategory,originCountry,priceUsd,wholesalePriceUsd,wholesaleMinQty,stock',
    'TEST-001,Guji Natural 1kg,TestRoast,Coffee Beans,Specialty Coffee,Ethiopia,29.5,21.0,10,45',
    'BAD-002,,TestRoast,Coffee Beans,Arabica,Brazil,-5,0,1,10',
  ].join('\n');

  const parsed = parseCsvRowsToProducts(csv, 'seller-1', 'Test Roastery');
  assert.equal(parsed.products.length, 1);
  assert.equal(parsed.errors.length, 1);
  assert.equal(parsed.products[0].sku, 'TEST-001');
  assert.equal(parsed.products[0].dataOrigin, 'seller_listed');

  const exported = exportProductsToCsv(parsed.products);
  assert.ok(exported.includes('TEST-001'));
  assert.ok(exported.includes('Guji Natural 1kg'));
});

test('WhatsApp helpers build wa.me/212714640107 URL with dynamic product details', async () => {
  const mod = await import('./marketplaceEngine');
  const sample = SEED_CATALOG_PRODUCTS[0];
  const url = mod.buildProductWhatsAppUrl(sample, 'USD', 'https://centercaffe.example');

  assert.ok(url.startsWith('https://wa.me/212714640107?text='));
  const decoded = decodeURIComponent(url.split('?text=')[1]);
  assert.ok(decoded.includes('Hello CENTER CAFFE,'));
  assert.ok(decoded.includes(`Product: ${sample.name}`));
  assert.ok(decoded.includes('Price: $18.50'));
  assert.ok(decoded.includes(`Product URL: https://centercaffe.example/?product=${sample.id}`));
  assert.ok(decoded.includes('Please provide more information and availability.'));

  const discountedUrl = mod.buildProductWhatsAppUrl(
    SEED_CATALOG_PRODUCTS[2], // Lavazza $24 with 12% offer -> $21.12
    'MAD',
    'https://centercaffe.example'
  );
  const decodedMad = decodeURIComponent(discountedUrl.split('?text=')[1]);
  assert.ok(decodedMad.includes('Price: 210.14 MAD'));
});

test('catalog products have consistent retail, discounted, and wholesale pricing tiers', () => {
  assert.equal(SEED_CATALOG_PRODUCTS.length, 39);
  for (const product of SEED_CATALOG_PRODUCTS) {
    assert.ok(product.priceUsd > 0, `${product.id} priceUsd must be positive`);
    const effectiveRetail =
      product.specialOfferPct && product.specialOfferPct > 0
        ? Number((product.priceUsd * (1 - product.specialOfferPct / 100)).toFixed(2))
        : product.priceUsd;
    if (product.wholesalePriceUsd !== undefined) {
      assert.ok(product.wholesalePriceUsd > 0, `${product.id} wholesalePriceUsd must be positive`);
      assert.ok(
        product.wholesalePriceUsd < effectiveRetail,
        `${product.id} wholesalePriceUsd (${product.wholesalePriceUsd}) must be below effective retail (${effectiveRetail})`
      );
      assert.ok(
        (product.wholesaleMinQty ?? 0) >= 1,
        `${product.id} wholesaleMinQty must be >= 1`
      );
    }
  }
});

test('Global Beverage Directory includes all 3 non-alcoholic industries and 21 verified companies', async () => {
  const {
    BEVERAGE_INDUSTRY_CATEGORIES,
    SEED_BEVERAGE_COMPANIES,
    WORLD_REGIONS,
  } = await import('../data/beverageDirectory');
  const {
    filterBeverageCompanies,
    groupCompaniesByRegion,
    isAlcoholicCompany,
    canCompanyBePurchasedOrOrdered,
  } = await import('./beverageDirectoryEngine');

  assert.equal(BEVERAGE_INDUSTRY_CATEGORIES.length, 3);
  for (const ind of BEVERAGE_INDUSTRY_CATEGORIES) {
    assert.equal(ind.ageRestricted18Plus, false, `${ind.id} must not be age-restricted`);
  }
  assert.equal(BEVERAGE_INDUSTRY_CATEGORIES[2].id, 'specialty_tea_cafe');
  assert.equal(WORLD_REGIONS.length, 7);
  assert.equal(SEED_BEVERAGE_COMPANIES.length, 21);

  const requiredCompanies: [string, string][] = [
    ['Lavazza Group', 'https://www.lavazza.com/'],
    ['La Marzocco', 'https://www.lamarzocco.com/'],
    ['The Coca-Cola Company', 'https://www.coca-colacompany.com/'],
    ['MONIN', 'https://www.monin.com/'],
    ['ITO EN', 'https://www.itoen-global.com/'],
    ['T2 Tea', 'https://www.t2tea.com/'],
    ['Harney & Sons', 'https://www.harney.com/'],
    ['Ahmad Tea', 'https://www.ahmadtea.com/'],
    ['Oatly Group AB', 'https://www.oatly.com/'],
    ['Establecimiento Las Marías', 'https://www.lasmarias.com.ar/'],
  ];

  for (const [name, expectedUrl] of requiredCompanies) {
    const found = SEED_BEVERAGE_COMPANIES.find((c) => c.name === name);
    assert.ok(found, `Missing required non-alcoholic company ${name}`);
    assert.equal(found!.officialWebsite, expectedUrl);
    assert.equal(isAlcoholicCompany(found!), false);
    assert.equal(canCompanyBePurchasedOrOrdered(found!), !found!.informationalOnly);
  }

  const matchaSearch = filterBeverageCompanies(SEED_BEVERAGE_COMPANIES, { query: 'Matcha' });
  assert.ok(matchaSearch.some((c) => c.name === 'ITO EN'));

  const syrupSearch = filterBeverageCompanies(SEED_BEVERAGE_COMPANIES, { query: 'MONIN' });
  assert.equal(syrupSearch.length, 1);
  assert.equal(syrupSearch[0].industry, 'specialty_tea_cafe');

  const coffeeMakers = filterBeverageCompanies(SEED_BEVERAGE_COMPANIES, {
    industry: 'coffee_industry',
    category: 'Coffee equipment manufacturers',
  });
  assert.ok(coffeeMakers.some((c) => c.name === 'La Marzocco'));

  const regions = groupCompaniesByRegion(SEED_BEVERAGE_COMPANIES);
  assert.equal(regions.length, 7);
  for (const r of regions) {
    assert.ok(r.companies.length >= 1, `Region ${r.region} should contain at least 1 manufacturer`);
  }
});

