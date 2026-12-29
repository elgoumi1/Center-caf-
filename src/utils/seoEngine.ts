import { Locale, Product } from '../types/marketplace';
import { UiDictionary } from '../i18n/types';
import { translateCategoryName, translateProduct } from '../i18n';
import { getBlogArticleBySlug, translateBlogArticle } from '../i18n/dataBlog';
import { LEGAL_DOCUMENTS } from '../i18n/dataLegalPages';
import { ActiveRoute, buildPathForRoute } from './routing';

export interface PageSeoMetadata {
  title: string;
  description: string;
  ogTitle: string;
  ogDescription: string;
  ogType: 'website' | 'article' | 'product';
  ogLocale: string;
  ogImage: string;
  canonicalUrl: string;
  robots: string;
  jsonLd: Record<string, unknown>;
}

const OG_LOCALE_MAP: Record<Locale, string> = {
  en: 'en_US',
  ar: 'ar_MA',
  fr: 'fr_FR',
  es: 'es_ES',
  de: 'de_DE',
  it: 'it_IT',
  pt: 'pt_BR',
  zh: 'zh_CN',
  ja: 'ja_JP',
  tr: 'tr_TR',
};

const DEFAULT_HERO_IMAGE = '/src/assets/images/hero_3d_center_caffe_1798545586375.jpg';

function toAbsoluteUrl(pathOrUrl: string, originUrl: string): string {
  if (/^https?:\/\//i.test(pathOrUrl)) return pathOrUrl;
  const cleanOrigin = originUrl.replace(/\/+$/, '');
  const cleanPath = pathOrUrl.startsWith('/') ? pathOrUrl : `/${pathOrUrl}`;
  return `${cleanOrigin}${cleanPath}`;
}

export function resolvePageSeoMetadata(params: {
  route: ActiveRoute;
  locale: Locale;
  dict: UiDictionary;
  product?: Product | null;
  blogSlug?: string | null;
  catalogCategory?: string;
  catalogWholesaleOnly?: boolean;
  originName?: string | null;
  originUrl?: string;
}): PageSeoMetadata {
  const {
    route,
    locale,
    dict,
    product,
    blogSlug,
    catalogCategory,
    catalogWholesaleOnly,
    originUrl = 'https://centercaffe.trade',
  } = params;

  const ogLocale = OG_LOCALE_MAP[locale] ?? 'en_US';
  const relPath = buildPathForRoute(route, {
    productId: product?.id,
    blogSlug,
    wholesaleOnly: catalogWholesaleOnly,
  });
  const canonicalUrl = toAbsoluteUrl(relPath, originUrl);
  const defaultImage = toAbsoluteUrl(DEFAULT_HERO_IMAGE, originUrl);

  let title = dict.documentTitle;
  let description = dict.documentDescription;
  let ogType: PageSeoMetadata['ogType'] = 'website';
  let ogImage = defaultImage;
  let robots = 'index, follow';

  let jsonLd: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: 'CENTER CAFFE',
    alternateName: dict.logoSubtitle,
    url: toAbsoluteUrl('/', originUrl),
    description: dict.documentDescription,
  };

  if (route === 'product' && product) {
    const locProd = translateProduct(product, locale);
    title = `${locProd.name} | CENTER CAFFE`;
    description = `${locProd.name} (${product.brand}, ${locProd.originCountry}) — ${locProd.description}`.slice(0, 160);
    ogType = 'product';
    ogImage = toAbsoluteUrl(product.imageUrl || DEFAULT_HERO_IMAGE, originUrl);
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: dict.navHome, item: toAbsoluteUrl('/', originUrl) },
        { '@type': 'ListItem', position: 2, name: dict.catalogTitle, item: toAbsoluteUrl('/?view=catalog', originUrl) },
        { '@type': 'ListItem', position: 3, name: locProd.name, item: canonicalUrl },
      ],
    };
  } else if (route === 'blog') {
    if (blogSlug) {
      const article = translateBlogArticle(getBlogArticleBySlug(blogSlug), locale);
      title = `${article.title} | CENTER CAFFE`;
      description = article.excerpt.slice(0, 160);
      ogType = 'article';
      ogImage = toAbsoluteUrl(article.imageUrl || DEFAULT_HERO_IMAGE, originUrl);
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: article.title,
        description: article.excerpt,
        image: ogImage,
        datePublished: article.publishedDate,
        author: { '@type': 'Person', name: article.authorName },
        publisher: { '@type': 'Organization', name: 'CENTER CAFFE' },
        mainEntityOfPage: canonicalUrl,
      };
    } else {
      title = `${dict.blogTitle} | CENTER CAFFE`;
      description = dict.blogSubtitle.slice(0, 160);
      jsonLd = {
        '@context': 'https://schema.org',
        '@type': 'Blog',
        name: dict.blogTitle,
        description: dict.blogSubtitle,
        url: canonicalUrl,
      };
    }
  } else if (
    route === 'about' ||
    route === 'privacy-policy' ||
    route === 'terms' ||
    route === 'disclaimer'
  ) {
    const legal = LEGAL_DOCUMENTS[route][locale] ?? LEGAL_DOCUMENTS[route].en;
    title = `${legal.title} | CENTER CAFFE`;
    description = legal.subtitle.slice(0, 160);
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': route === 'about' ? 'AboutPage' : 'WebPage',
      name: legal.title,
      description: legal.subtitle,
      url: canonicalUrl,
    };
  } else if (route === 'contact') {
    title = `${dict.contactTitle} | CENTER CAFFE`;
    description = dict.contactSubtitle.slice(0, 160);
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'ContactPage',
      name: dict.contactTitle,
      description: dict.contactSubtitle,
      url: canonicalUrl,
    };
  } else if (route === 'catalog') {
    const catLabel =
      catalogCategory && catalogCategory !== 'ALL'
        ? translateCategoryName(catalogCategory, locale)
        : catalogWholesaleOnly
          ? dict.heroBtnWholesale
          : dict.catalogTitle;
    title = `${catLabel} | CENTER CAFFE`;
    description = `${catLabel} — ${dict.documentDescription}`.slice(0, 160);
    jsonLd = {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: catLabel,
      url: canonicalUrl,
      description,
    };
  } else if (route === 'brands') {
    title = `${dict.brandsPageTitle} | CENTER CAFFE`;
    description = dict.brandsDirDesc.slice(0, 160);
  } else if (route === 'origins') {
    title = `${dict.originsPageTitle} | CENTER CAFFE`;
    description = dict.originsDesc.slice(0, 160);
  } else if (route === 'beverage-directory') {
    title = `${dict.bdTitle} | CENTER CAFFE`;
    description = dict.bdSubtitle.slice(0, 160);
  } else if (route === 'compare') {
    title = `${dict.compareTitle} | CENTER CAFFE`;
    description = `${dict.compareEyebrow} — ${dict.documentDescription}`.slice(0, 160);
  } else if (route === 'wishlist') {
    title = `${dict.wishlistTitle} | CENTER CAFFE`;
    description = `${dict.wishlistEyebrow} — ${dict.documentDescription}`.slice(0, 160);
  } else if (route === 'checkout') {
    title = `${dict.checkoutTitle} | CENTER CAFFE`;
    robots = 'noindex, follow';
  } else if (route === 'orders') {
    title = `${dict.ordersTitle} | CENTER CAFFE`;
    robots = 'noindex, follow';
  } else if (route === 'seller') {
    title = `${dict.utilitySellerPortal} | CENTER CAFFE`;
  } else if (route === 'admin') {
    title = `${dict.footerOpsConsole} | CENTER CAFFE`;
    robots = 'noindex, nofollow';
  }

  const cleanDescription = description.replace(/\s+/g, ' ').trim();
  const finalDescription =
    cleanDescription.length > 160
      ? `${cleanDescription.slice(0, 157).trimEnd()}...`
      : cleanDescription;

  return {
    title,
    description: finalDescription,
    ogTitle: title,
    ogDescription: finalDescription,
    ogType,
    ogLocale,
    ogImage,
    canonicalUrl,
    robots,
    jsonLd,
  };
}

function upsertMetaTag(attr: 'name' | 'property', key: string, content: string): void {
  let el = document.querySelector(`meta[${attr}="${key}"]`) as HTMLMetaElement | null;
  if (!el) {
    el = document.createElement('meta');
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute('content', content);
}

function upsertCanonicalLink(href: string): void {
  let link = document.querySelector('link[rel="canonical"]') as HTMLLinkElement | null;
  if (!link) {
    link = document.createElement('link');
    link.setAttribute('rel', 'canonical');
    document.head.appendChild(link);
  }
  link.setAttribute('href', href);
}

function upsertDynamicJsonLd(jsonLd: Record<string, unknown>): void {
  let script = document.getElementById('cc-dynamic-jsonld') as HTMLScriptElement | null;
  if (!script) {
    script = document.createElement('script');
    script.id = 'cc-dynamic-jsonld';
    script.type = 'application/ld+json';
    document.head.appendChild(script);
  }
  script.textContent = JSON.stringify(jsonLd);
}

export function applyDocumentSeoMetadata(seo: PageSeoMetadata): void {
  if (typeof document === 'undefined') return;
  document.title = seo.title;
  upsertMetaTag('name', 'description', seo.description);
  upsertMetaTag('name', 'robots', seo.robots);
  upsertMetaTag('property', 'og:type', seo.ogType);
  upsertMetaTag('property', 'og:locale', seo.ogLocale);
  upsertMetaTag('property', 'og:title', seo.ogTitle);
  upsertMetaTag('property', 'og:description', seo.ogDescription);
  upsertMetaTag('property', 'og:url', seo.canonicalUrl);
  upsertMetaTag('property', 'og:image', seo.ogImage);
  upsertMetaTag('name', 'twitter:title', seo.ogTitle);
  upsertMetaTag('name', 'twitter:description', seo.ogDescription);
  upsertMetaTag('name', 'twitter:image', seo.ogImage);
  upsertCanonicalLink(seo.canonicalUrl);
  upsertDynamicJsonLd(seo.jsonLd);
}
