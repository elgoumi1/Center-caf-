import { CURRENCY_RATES } from '../data/i18n';
import {
  CartItem,
  CouponDefinition,
  CurrencyCode,
  Product,
  ProductSpec,
} from '../types/marketplace';

export interface CatalogFilters {
  query?: string;
  category?: string;
  subcategory?: string;
  brand?: string;
  originCountry?: string;
  minPriceUsd?: number;
  maxPriceUsd?: number;
  wholesaleOnly?: boolean;
  inStockOnly?: boolean;
  dataOrigin?: string;
  sortBy?: 'featured' | 'price_asc' | 'price_desc' | 'rating_desc' | 'newest';
}

export interface CartSummary {
  subtotalUsd: number;
  discountUsd: number;
  shippingUsd: number;
  totalUsd: number;
  totalItems: number;
  estimatedWeightGrams: number;
  couponApplied: CouponDefinition | null;
  couponError: string | null;
}

export function convertUsd(amountUsd: number, currency: CurrencyCode): number {
  const rate = CURRENCY_RATES[currency]?.rateFromUsd ?? 1;
  return Number((amountUsd * rate).toFixed(2));
}

export function formatCurrency(amountUsd: number, currency: CurrencyCode): string {
  const converted = convertUsd(amountUsd, currency);
  const meta = CURRENCY_RATES[currency];
  if (currency === 'MAD') {
    return `${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} MAD`;
  }
  return `${meta.symbol}${converted.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function getEffectiveUnitPriceUsd(item: CartItem): number {
  const minQty = item.product.wholesaleMinQty ?? Infinity;
  if (
    item.product.wholesalePriceUsd !== undefined &&
    (item.useWholesaleTier || item.quantity >= minQty)
  ) {
    return item.product.wholesalePriceUsd;
  }
  if (item.product.specialOfferPct && item.product.specialOfferPct > 0) {
    return Number((item.product.priceUsd * (1 - item.product.specialOfferPct / 100)).toFixed(2));
  }
  return item.product.priceUsd;
}

export function calculateCartSummary(
  items: CartItem[],
  coupon: CouponDefinition | null,
  shippingCountry: string
): CartSummary {
  let subtotalUsd = 0;
  let totalItems = 0;
  let estimatedWeightGrams = 0;

  for (const item of items) {
    const unitPrice = getEffectiveUnitPriceUsd(item);
    subtotalUsd += unitPrice * item.quantity;
    totalItems += item.quantity;
    estimatedWeightGrams += (item.product.unitWeightGrams ?? 500) * item.quantity;
  }

  subtotalUsd = Number(subtotalUsd.toFixed(2));

  let discountUsd = 0;
  let couponApplied: CouponDefinition | null = null;
  let couponError: string | null = null;

  if (coupon) {
    if (!coupon.active) {
      couponError = 'Coupon code is inactive.';
    } else if (subtotalUsd < coupon.minSubtotalUsd) {
      couponError = `Minimum order of $${coupon.minSubtotalUsd} USD required for ${coupon.code}.`;
    } else {
      couponApplied = coupon;
      discountUsd = Number(((subtotalUsd * coupon.discountPct) / 100).toFixed(2));
    }
  }

  let shippingUsd = 0;
  if (items.length > 0) {
    const isMorocco = shippingCountry.trim().toLowerCase() === 'morocco';
    const isFreeEligible = subtotalUsd - discountUsd >= 150 && estimatedWeightGrams < 15000;
    if (!isFreeEligible) {
      const weightKg = Math.max(1, Math.ceil(estimatedWeightGrams / 1000));
      const baseRate = isMorocco ? 6 : 18;
      const perKg = isMorocco ? 1.5 : 3.2;
      shippingUsd = Number((baseRate + (weightKg - 1) * perKg).toFixed(2));
    }
  }

  const totalUsd = Number(Math.max(0, subtotalUsd - discountUsd + shippingUsd).toFixed(2));

  return {
    subtotalUsd,
    discountUsd,
    shippingUsd,
    totalUsd,
    totalItems,
    estimatedWeightGrams,
    couponApplied,
    couponError,
  };
}

export function searchAutocomplete(products: Product[], query: string, limit = 6): Product[] {
  const q = query.trim().toLowerCase();
  if (!q) return [];

  const scored = products
    .filter((p) => p.published)
    .map((p) => {
      let score = 0;
      const name = p.name.toLowerCase();
      const brand = p.brand.toLowerCase();
      const sku = p.sku.toLowerCase();
      const category = p.category.toLowerCase();
      const sub = p.subcategory.toLowerCase();
      const origin = p.originCountry.toLowerCase();

      if (sku === q || name.startsWith(q)) score += 10;
      if (name.includes(q)) score += 6;
      if (brand.includes(q)) score += 5;
      if (origin.includes(q)) score += 4;
      if (category.includes(q) || sub.includes(q)) score += 3;
      if (p.description.toLowerCase().includes(q)) score += 1;

      return { product: p, score };
    })
    .filter((item) => item.score > 0)
    .sort((a, b) => b.score - a.score || b.product.ratingAvg - a.product.ratingAvg);

  return scored.slice(0, limit).map((item) => item.product);
}

export function filterAndSortProducts(products: Product[], filters: CatalogFilters): Product[] {
  const q = (filters.query ?? '').trim().toLowerCase();

  const filtered = products.filter((p) => {
    if (!p.published) return false;
    if (filters.category && filters.category !== 'ALL' && p.category !== filters.category) return false;
    if (filters.subcategory && filters.subcategory !== 'ALL' && p.subcategory !== filters.subcategory) return false;
    if (filters.brand && filters.brand !== 'ALL' && p.brand.toLowerCase() !== filters.brand.toLowerCase()) return false;
    if (
      filters.originCountry &&
      filters.originCountry !== 'ALL' &&
      p.originCountry.toLowerCase() !== filters.originCountry.toLowerCase()
    ) {
      return false;
    }
    if (filters.minPriceUsd !== undefined && p.priceUsd < filters.minPriceUsd) return false;
    if (filters.maxPriceUsd !== undefined && p.priceUsd > filters.maxPriceUsd) return false;
    if (filters.wholesaleOnly && !p.wholesalePriceUsd) return false;
    if (filters.inStockOnly && p.stock <= 0) return false;
    if (filters.dataOrigin && filters.dataOrigin !== 'ALL' && p.dataOrigin !== filters.dataOrigin) return false;

    if (q) {
      const haystack = `${p.sku} ${p.name} ${p.brand} ${p.category} ${p.subcategory} ${p.originCountry} ${p.description}`.toLowerCase();
      if (!haystack.includes(q)) return false;
    }
    return true;
  });

  const sorted = [...filtered];
  switch (filters.sortBy) {
    case 'price_asc':
      sorted.sort((a, b) => a.priceUsd - b.priceUsd);
      break;
    case 'price_desc':
      sorted.sort((a, b) => b.priceUsd - a.priceUsd);
      break;
    case 'rating_desc':
      sorted.sort((a, b) => b.ratingAvg - a.ratingAvg || b.reviewCount - a.reviewCount);
      break;
    case 'newest':
      sorted.sort((a, b) => (b.newArrival ? 1 : 0) - (a.newArrival ? 1 : 0));
      break;
    case 'featured':
    default:
      sorted.sort((a, b) => (b.featured ? 1 : 0) - (a.featured ? 1 : 0) || (b.bestSeller ? 1 : 0) - (a.bestSeller ? 1 : 0));
      break;
  }

  return sorted;
}

export interface BulkImportResult {
  products: Product[];
  errors: string[];
}

function splitCsvLine(line: string): string[] {
  const result: string[] = [];
  let current = '';
  let inQuotes = false;
  for (let i = 0; i < line.length; i++) {
    const ch = line[i];
    if (ch === '"') {
      if (inQuotes && line[i + 1] === '"') {
        current += '"';
        i++;
      } else {
        inQuotes = !inQuotes;
      }
    } else if (ch === ',' && !inQuotes) {
      result.push(current.trim());
      current = '';
    } else {
      current += ch;
    }
  }
  result.push(current.trim());
  return result;
}

export function parseCsvRowsToProducts(
  csvText: string,
  sellerId: string,
  sellerName: string
): BulkImportResult {
  const lines = csvText
    .split(/\r?\n/)
    .map((l) => l.trim())
    .filter(Boolean);

  if (lines.length < 2) {
    return { products: [], errors: ['CSV must include a header row and at least one product row.'] };
  }

  const headers = splitCsvLine(lines[0]).map((h) => h.toLowerCase());
  const rows: Record<string, string>[] = [];
  for (let i = 1; i < lines.length; i++) {
    const values = splitCsvLine(lines[i]);
    const record: Record<string, string> = {};
    headers.forEach((h, idx) => {
      record[h] = values[idx] ?? '';
    });
    rows.push(record);
  }

  return parseRecordsToProducts(rows, sellerId, sellerName);
}

export function parseRecordsToProducts(
  records: Record<string, unknown>[],
  sellerId: string,
  sellerName: string
): BulkImportResult {
  const products: Product[] = [];
  const errors: string[] = [];

  records.forEach((raw, idx) => {
    const rowNum = idx + 2;
    const norm: Record<string, string> = {};
    Object.entries(raw).forEach(([k, v]) => {
      norm[k.trim().toLowerCase()] = String(v ?? '').trim();
    });

    const sku = norm['sku'];
    const name = norm['name'];
    const brand = norm['brand'];
    const category = norm['category'];
    const subcategory = norm['subcategory'] || 'Roasted Coffee Beans';
    const originCountry = norm['origincountry'] || norm['origin'] || 'Brazil';
    const priceNum = Number(norm['priceusd'] || norm['price']);
    const stockNum = Number(norm['stock'] || '0');

    if (!sku || !name || !brand || !category) {
      errors.push(`Row ${rowNum}: Missing required field (sku, name, brand, or category).`);
      return;
    }
    if (!Number.isFinite(priceNum) || priceNum < 0) {
      errors.push(`Row ${rowNum} (${sku}): Invalid numeric priceUsd.`);
      return;
    }
    if (!Number.isInteger(stockNum) || stockNum < 0) {
      errors.push(`Row ${rowNum} (${sku}): Stock must be a non-negative integer.`);
      return;
    }

    const wholesaleNum = norm['wholesalepriceusd'] ? Number(norm['wholesalepriceusd']) : undefined;
    const wholesaleMinQty = norm['wholesaleminqty'] ? Number(norm['wholesaleminqty']) : undefined;
    const safeId = `imp-${sku.toLowerCase().replace(/[^a-z0-9_-]/g, '-')}`;
    const slug = `${name.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${safeId}`;
    const specs: ProductSpec[] = [{ label: 'Origin', value: originCountry }];
    if (norm['species']) specs.push({ label: 'Species', value: norm['species'] });

    products.push({
      id: safeId,
      sku,
      name,
      slug,
      brand,
      manufacturer: norm['manufacturer'] || brand,
      category,
      subcategory,
      originCountry,
      description: norm['description'] || `${name} listed via catalog import by ${sellerName}.`,
      priceUsd: Number(priceNum.toFixed(2)),
      wholesalePriceUsd:
        wholesaleNum !== undefined && Number.isFinite(wholesaleNum) && wholesaleNum >= 0
          ? Number(wholesaleNum.toFixed(2))
          : undefined,
      wholesaleMinQty:
        wholesaleMinQty !== undefined && Number.isInteger(wholesaleMinQty) && wholesaleMinQty >= 1
          ? wholesaleMinQty
          : undefined,
      stock: stockNum,
      unitWeightGrams: norm['unitweightgrams'] ? Number(norm['unitweightgrams']) || 500 : 500,
      dimensionsCm: norm['dimensionscm'] || 'Standard Export Carton',
      imageUrl: norm['imageurl'] || '/assets/aistudio/1797519031234_8d647031.jpg',
      dataOrigin: norm['dataorigin'] === 'verified_reference' ? 'verified_reference' : 'seller_listed',
      sourceReference: norm['sourcereference'] || 'Spreadsheet Catalog Import',
      sellerId,
      sellerName,
      published: true,
      ratingAvg: 0,
      reviewCount: 0,
      shippingSummary: 'Seller-configured global dispatch',
      specs,
    });
  });

  return { products, errors };
}

export function exportProductsToCsv(products: Product[]): string {
  const headers = [
    'sku',
    'name',
    'brand',
    'manufacturer',
    'category',
    'subcategory',
    'originCountry',
    'priceUsd',
    'wholesalePriceUsd',
    'wholesaleMinQty',
    'stock',
    'unitWeightGrams',
    'dataOrigin',
    'description',
  ];

  const escape = (val: unknown) => {
    const s = String(val ?? '');
    if (s.includes(',') || s.includes('"') || s.includes('\n')) {
      return `"${s.replace(/"/g, '""')}"`;
    }
    return s;
  };

  const rows = products.map((p) =>
    [
      p.sku,
      p.name,
      p.brand,
      p.manufacturer,
      p.category,
      p.subcategory,
      p.originCountry,
      p.priceUsd,
      p.wholesalePriceUsd ?? '',
      p.wholesaleMinQty ?? '',
      p.stock,
      p.unitWeightGrams ?? '',
      p.dataOrigin,
      p.description,
    ]
      .map(escape)
      .join(',')
  );

  return [headers.join(','), ...rows].join('\n');
}

export function buildProductJsonLd(
  product: Product,
  origin?: string
): Record<string, unknown> {
  const baseOrigin = (
    origin ??
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://centercaffe.trade')
  ).replace(/\/+$/, '');
  const resolvedImage = /^https?:\/\//i.test(product.imageUrl)
    ? product.imageUrl
    : `${baseOrigin}${product.imageUrl.startsWith('/') ? product.imageUrl : `/${product.imageUrl}`}`;

  const additionalProperty = [
    ...product.specs.map((spec) => ({
      '@type': 'PropertyValue',
      name: spec.label,
      value: spec.value,
    })),
    ...(product.unitWeightGrams !== undefined
      ? [
          {
            '@type': 'PropertyValue',
            name: 'Unit Weight',
            value: `${product.unitWeightGrams} g`,
          },
        ]
      : []),
    ...(product.dimensionsCm
      ? [
          {
            '@type': 'PropertyValue',
            name: 'Dimensions',
            value: product.dimensionsCm,
          },
        ]
      : []),
  ];

  return {
    '@context': 'https://schema.org',
    '@type': 'Product',
    sku: product.sku,
    name: product.name,
    description: product.description,
    image: resolvedImage,
    url: buildProductUrl(product, baseOrigin),
    category: product.category,
    brand: {
      '@type': 'Brand',
      name: product.brand,
    },
    countryOfOrigin: product.originCountry,
    offers: {
      '@type': 'Offer',
      url: buildProductUrl(product, baseOrigin),
      priceCurrency: 'USD',
      price: product.priceUsd,
      availability:
        product.stock > 0 ? 'https://schema.org/InStock' : 'https://schema.org/OutOfStock',
    },
    ...(product.ratingAvg > 0 && product.reviewCount > 0
      ? {
          aggregateRating: {
            '@type': 'AggregateRating',
            ratingValue: product.ratingAvg,
            reviewCount: product.reviewCount,
          },
        }
      : {}),
    ...(additionalProperty.length > 0 ? { additionalProperty } : {}),
  };
}

export const OFFICIAL_WHATSAPP_NUMBER_DISPLAY = '+212 714 640 107';
export const OFFICIAL_WHATSAPP_NUMBER_E164 = '+212714640107';
export const OFFICIAL_WHATSAPP_BASE_URL = 'https://wa.me/212714640107';

export function buildProductUrl(product: Pick<Product, 'id'>, origin?: string): string {
  const baseOrigin =
    origin ??
    (typeof window !== 'undefined' && window.location?.origin
      ? window.location.origin
      : 'https://centercaffe.trade');
  const cleanOrigin = baseOrigin.replace(/\/+$/, '');
  return `${cleanOrigin}/?product=${encodeURIComponent(product.id)}`;
}

export function buildProductWhatsAppMessage(
  product: Pick<Product, 'id' | 'name' | 'priceUsd' | 'specialOfferPct'>,
  currency: CurrencyCode,
  origin?: string,
  overrideUnitPriceUsd?: number
): string {
  const effectivePriceUsd =
    overrideUnitPriceUsd !== undefined
      ? overrideUnitPriceUsd
      : product.specialOfferPct && product.specialOfferPct > 0
        ? Number((product.priceUsd * (1 - product.specialOfferPct / 100)).toFixed(2))
        : product.priceUsd;
  const formattedPrice = formatCurrency(effectivePriceUsd, currency);
  const productUrl = buildProductUrl(product, origin);

  return [
    'Hello CENTER CAFFE,',
    '',
    'I am interested in this product:',
    '',
    `Product: ${product.name}`,
    `Price: ${formattedPrice}`,
    `Product URL: ${productUrl}`,
    '',
    'Please provide more information and availability.',
  ].join('\n');
}

export function buildProductWhatsAppUrl(
  product: Pick<Product, 'id' | 'name' | 'priceUsd' | 'specialOfferPct'>,
  currency: CurrencyCode,
  origin?: string,
  overrideUnitPriceUsd?: number
): string {
  const message = buildProductWhatsAppMessage(product, currency, origin, overrideUnitPriceUsd);
  return `${OFFICIAL_WHATSAPP_BASE_URL}?text=${encodeURIComponent(message)}`;
}

