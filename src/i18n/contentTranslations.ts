import {
  BeverageCompanyProfile,
  BeverageIndustryCategory,
  BrandDirectoryEntry,
  CoreLocale,
  CouponDefinition,
  ExtendedLocale,
  Locale,
  NewsArticle,
  OrderStatus,
  OriginCountryProfile,
  Product,
  ProductReview,
  RfqRequest,
  VendorApplication,
} from '../types/marketplace';
import { UiDictionary } from './types';
import {
  BEVERAGE_INDUSTRY_TRANSLATIONS,
  BEVERAGE_SUBCATEGORY_TRANSLATIONS,
  COFFEE_CATEGORY_TRANSLATIONS,
  COFFEE_SUBCATEGORY_TRANSLATIONS,
  COUNTRY_TRANSLATIONS,
  WORLD_REGION_TRANSLATIONS,
} from './dataTaxonomy';
import {
  EXTENDED_CATEGORY_TRANSLATIONS,
  EXTENDED_COUNTRIES,
  EXTENDED_REGIONS,
} from './dataExtendedTaxonomy';
import { SHOWCASE_PRODUCT_TRANSLATIONS } from './showcaseTranslations';
import {
  COUPON_DESC_TRANSLATIONS,
  NEWS_TRANSLATIONS,
  PRODUCT_TRANSLATIONS,
  REVIEW_TRANSLATIONS,
  SELLER_OR_MFG_TRANSLATIONS,
} from './dataProducts';
import { BEVERAGE_COMPANY_TRANSLATIONS } from './dataBeverageCompanies';
import {
  BRAND_SPECIALTY_TRANSLATIONS,
  BRAND_TRANSLATIONS,
  ORIGIN_TRANSLATIONS,
} from './dataBrandsAndOrigins';

type CoreNonEn = Exclude<CoreLocale, 'en'>;

function isExtendedLocale(locale: Locale): locale is ExtendedLocale {
  return locale === 'it' || locale === 'pt' || locale === 'zh' || locale === 'ja' || locale === 'tr';
}

export function translateCategoryName(categoryName: string, locale: Locale): string {
  if (locale === 'en') return categoryName;
  if (isExtendedLocale(locale)) {
    return EXTENDED_CATEGORY_TRANSLATIONS[categoryName]?.[locale]?.name ?? categoryName;
  }
  return COFFEE_CATEGORY_TRANSLATIONS[categoryName]?.[locale]?.name ?? categoryName;
}

export function translateCategoryDescription(
  categoryName: string,
  fallbackDesc: string,
  locale: Locale
): string {
  if (locale === 'en') return fallbackDesc;
  if (isExtendedLocale(locale)) {
    return EXTENDED_CATEGORY_TRANSLATIONS[categoryName]?.[locale]?.description ?? fallbackDesc;
  }
  return COFFEE_CATEGORY_TRANSLATIONS[categoryName]?.[locale]?.description ?? fallbackDesc;
}

export function translateSubcategory(subcategory: string, locale: Locale): string {
  if (locale === 'en' || isExtendedLocale(locale)) return subcategory;
  return COFFEE_SUBCATEGORY_TRANSLATIONS[subcategory]?.[locale] ?? subcategory;
}

export function translateBeverageIndustry(
  industry: Pick<BeverageIndustryCategory, 'id' | 'name' | 'subtitle'>,
  locale: Locale
): { name: string; subtitle: string } {
  if (locale === 'en' || isExtendedLocale(locale)) {
    return { name: industry.name, subtitle: industry.subtitle };
  }
  return (
    BEVERAGE_INDUSTRY_TRANSLATIONS[industry.id]?.[locale] ?? {
      name: industry.name,
      subtitle: industry.subtitle,
    }
  );
}

export function translateBeverageSubcategory(subcat: string, locale: Locale): string {
  if (locale === 'en' || isExtendedLocale(locale)) return subcat;
  return BEVERAGE_SUBCATEGORY_TRANSLATIONS[subcat]?.[locale] ?? subcat;
}

export function translateRegion(region: string, locale: Locale): string {
  if (locale === 'en') return region;
  if (isExtendedLocale(locale)) {
    return EXTENDED_REGIONS[region]?.[locale] ?? region;
  }
  return WORLD_REGION_TRANSLATIONS[region]?.[locale] ?? region;
}

export function translateCountry(country: string, locale: Locale): string {
  if (locale === 'en') return country;
  if (isExtendedLocale(locale)) {
    return EXTENDED_COUNTRIES[country]?.[locale] ?? country;
  }
  return COUNTRY_TRANSLATIONS[country]?.[locale] ?? country;
}

const REFERENCE_LISTING_SUFFIX: Record<Exclude<Locale, 'en'>, string> = {
  ar: '(قائمة مرجعية)',
  fr: '(Fiche de référence)',
  es: '(Ficha de referencia)',
  de: '(Referenzeintrag)',
  it: '(Scheda di riferimento)',
  pt: '(Ficha de referência)',
  zh: '（参考条目）',
  ja: '（参考リスト）',
  tr: '(Referans Kaydı)',
};

export function translatePartyLabel(label: string, locale: Locale): string {
  if (locale === 'en') return label;
  const direct = isExtendedLocale(locale)
    ? undefined
    : SELLER_OR_MFG_TRANSLATIONS[label]?.[locale];
  if (direct) return direct;
  if (label.includes('(Reference Listing)')) {
    return label.replace('(Reference Listing)', REFERENCE_LISTING_SUFFIX[locale]);
  }
  return label;
}

export function translateProduct(
  product: Product,
  locale: Locale
): {
  name: string;
  description: string;
  shippingSummary: string;
  sellerName: string;
  manufacturer: string;
  category: string;
  subcategory: string;
  originCountry: string;
  specs: { label: string; value: string }[];
} {
  if (locale === 'en') {
    return {
      name: product.name,
      description: product.description,
      shippingSummary: product.shippingSummary,
      sellerName: product.sellerName,
      manufacturer: product.manufacturer,
      category: product.category,
      subcategory: product.subcategory,
      originCountry: product.originCountry,
      specs: product.specs,
    };
  }

  const showcaseTr = SHOWCASE_PRODUCT_TRANSLATIONS[product.id]?.[locale];
  const localized = isExtendedLocale(locale)
    ? undefined
    : PRODUCT_TRANSLATIONS[product.id]?.[locale as CoreNonEn];
  return {
    name: showcaseTr?.name ?? localized?.name ?? product.name,
    description: showcaseTr?.description ?? localized?.description ?? product.description,
    shippingSummary: showcaseTr?.shippingSummary ?? localized?.shippingSummary ?? product.shippingSummary,
    sellerName: translatePartyLabel(product.sellerName, locale),
    manufacturer: translatePartyLabel(product.manufacturer, locale),
    category: translateCategoryName(product.category, locale),
    subcategory: translateSubcategory(product.subcategory, locale),
    originCountry: translateCountry(product.originCountry, locale),
    specs: localized?.specs ?? product.specs,
  };
}

export function translateBeverageCompany(
  company: BeverageCompanyProfile,
  locale: Locale
): {
  country: string;
  region: string;
  headquarters: string;
  description: string;
  categories: string[];
  manufacturingActivities: string[];
  publicContactInfo: string;
} {
  if (locale === 'en') {
    return {
      country: company.country,
      region: company.region,
      headquarters: company.headquarters,
      description: company.description,
      categories: company.categories,
      manufacturingActivities: company.manufacturingActivities,
      publicContactInfo: company.publicContactInfo,
    };
  }

  const localized = isExtendedLocale(locale)
    ? undefined
    : BEVERAGE_COMPANY_TRANSLATIONS[company.id]?.[locale as CoreNonEn];
  return {
    country: translateCountry(company.country, locale),
    region: translateRegion(company.region, locale),
    headquarters: localized?.headquarters ?? company.headquarters,
    description: localized?.description ?? company.description,
    categories: company.categories.map((cat) => translateBeverageSubcategory(cat, locale)),
    manufacturingActivities:
      localized?.manufacturingActivities ?? company.manufacturingActivities,
    publicContactInfo: localized?.publicContactInfo ?? company.publicContactInfo,
  };
}

export function translateBrand(
  brand: BrandDirectoryEntry,
  locale: Locale
): {
  headquarters: string;
  summary: string;
  specialties: string[];
} {
  if (locale === 'en') {
    return {
      headquarters: brand.headquarters,
      summary: brand.summary,
      specialties: brand.specialties,
    };
  }

  const localized = isExtendedLocale(locale)
    ? undefined
    : BRAND_TRANSLATIONS[brand.id]?.[locale as CoreNonEn];
  return {
    headquarters: localized?.headquarters ?? brand.headquarters,
    summary: localized?.summary ?? brand.summary,
    specialties: brand.specialties.map(
      (item) =>
        isExtendedLocale(locale)
          ? item
          : BRAND_SPECIALTY_TRANSLATIONS[item]?.[locale as CoreNonEn] ?? item
    ),
  };
}

export function translateOrigin(
  origin: OriginCountryProfile,
  locale: Locale
): {
  name: string;
  regionLabel: string;
  harvestWindow: string;
  productionCharacteristics: string;
} {
  if (locale === 'en') {
    return {
      name: origin.name,
      regionLabel: origin.regionLabel,
      harvestWindow: origin.harvestWindow,
      productionCharacteristics: origin.productionCharacteristics,
    };
  }

  const localized = isExtendedLocale(locale)
    ? undefined
    : ORIGIN_TRANSLATIONS[origin.id]?.[locale as CoreNonEn];
  return {
    name: translateCountry(origin.name, locale),
    regionLabel: translateRegion(origin.regionLabel, locale),
    harvestWindow: localized?.harvestWindow ?? origin.harvestWindow,
    productionCharacteristics:
      localized?.productionCharacteristics ?? origin.productionCharacteristics,
  };
}

export function translateNewsArticle(
  article: NewsArticle,
  locale: Locale
): {
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
} {
  if (locale === 'en' || isExtendedLocale(locale)) {
    return {
      title: article.title,
      category: article.category,
      date: article.date,
      readTime: article.readTime,
      excerpt: article.excerpt,
    };
  }

  return (
    NEWS_TRANSLATIONS[article.id]?.[locale as CoreNonEn] ?? {
      title: article.title,
      category: article.category,
      date: article.date,
      readTime: article.readTime,
      excerpt: article.excerpt,
    }
  );
}

export function translateCouponDescription(coupon: CouponDefinition, locale: Locale): string {
  if (locale === 'en' || isExtendedLocale(locale)) return coupon.description;
  return COUPON_DESC_TRANSLATIONS[coupon.code]?.[locale as CoreNonEn] ?? coupon.description;
}

export function translateReview(
  review: ProductReview,
  locale: Locale
): { authorName: string; comment: string } {
  if (locale === 'en' || isExtendedLocale(locale)) {
    return { authorName: review.authorName, comment: review.comment };
  }

  return (
    REVIEW_TRANSLATIONS[review.id]?.[locale as CoreNonEn] ?? {
      authorName: review.authorName,
      comment: review.comment,
    }
  );
}

export function translateOrderStatus(status: OrderStatus, dict: UiDictionary): string {
  switch (status) {
    case 'pending_payment':
      return dict.statusPendingPayment;
    case 'confirmed':
      return dict.statusConfirmed;
    case 'preparing':
      return dict.statusPreparing;
    case 'shipped':
      return dict.statusShipped;
    case 'delivered':
      return dict.statusDelivered;
    case 'cancelled':
      return dict.statusCancelled;
  }
}

export function translateRfqStatus(status: RfqRequest['status'], dict: UiDictionary): string {
  switch (status) {
    case 'submitted':
      return dict.rfqStatusSubmitted;
    case 'quoted':
      return dict.rfqStatusQuoted;
    case 'accepted':
      return dict.rfqStatusAccepted;
    case 'closed':
      return dict.rfqStatusClosed;
  }
}

export function translateVendorStatus(
  status: VendorApplication['status'],
  dict: UiDictionary
): string {
  switch (status) {
    case 'pending':
      return dict.vendorStatusPending;
    case 'approved':
      return dict.vendorStatusApproved;
    case 'rejected':
      return dict.vendorStatusRejected;
  }
}

export function translateVendorType(
  vendorType: VendorApplication['vendorType'],
  dict: UiDictionary
): string {
  switch (vendorType) {
    case 'manufacturer':
      return dict.vendorTypeManufacturer;
    case 'wholesaler':
      return dict.vendorTypeWholesaler;
    case 'retail_seller':
      return dict.vendorTypeRetail;
  }
}

export function matchesLocalizedProductQuery(
  product: Product,
  rawQuery: string,
  locale: Locale
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const localized = translateProduct(product, locale);
  const haystack = [
    product.name,
    product.brand,
    product.manufacturer,
    product.category,
    product.subcategory,
    product.originCountry,
    product.sku,
    product.description,
    localized.name,
    localized.manufacturer,
    localized.category,
    localized.subcategory,
    localized.originCountry,
    localized.description,
    ...localized.specs.map((s) => `${s.label} ${s.value}`),
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(q);
}

export function matchesLocalizedCompanyQuery(
  company: BeverageCompanyProfile,
  rawQuery: string,
  locale: Locale
): boolean {
  const q = rawQuery.trim().toLowerCase();
  if (!q) return true;
  const localized = translateBeverageCompany(company, locale);
  const haystack = [
    company.name,
    company.country,
    company.region,
    company.headquarters,
    company.description,
    ...company.famousBrands,
    ...company.categories,
    ...company.manufacturingActivities,
    localized.country,
    localized.region,
    localized.headquarters,
    localized.description,
    ...localized.categories,
    ...localized.manufacturingActivities,
  ]
    .join(' ')
    .toLowerCase();

  return haystack.includes(q);
}
