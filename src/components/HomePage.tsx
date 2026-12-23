import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  CheckCircle2,
  ChevronRight,
  Coffee,
  CupSoda,
  Factory,
  Globe,
  Globe2,
  Handshake,
  Mail,
  MonitorSmartphone,
  PackageCheck,
  Phone,
  Shield,
  ShieldCheck,
  Star,
  Zap,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { INTERNATIONAL_BRANDS, ORIGIN_COUNTRIES } from '../data/brandsAndOrigins';
import { PRODUCT_CATEGORIES } from '../data/categories';
import SpecialtyCoffeeShowcase from './SpecialtyCoffeeShowcase';
import { WORLD_LEADING_BRAND_TILES } from './BrandMarkLogo';
import { ProductCard } from './ProductCard';
import { SmartSearchBar } from './SmartSearchBar';
import { WhatsAppIcon } from './WhatsAppIcon';
import {
  translateBrand,
  translateCategoryDescription,
  translateCategoryName,
  translateNewsArticle,
  translateOrigin,
} from '../i18n';
import { COFFEE_BLOG_ARTICLES } from '../data/coffeeBlog';
import { translateBlogArticle } from '../i18n/dataBlog';

type ShowcaseTab = 'best' | 'machines' | 'accessories' | 'arrivals' | 'offers';

export const HomePage: React.FC = () => {
  const { dict, locale, navigate, products, newsArticles, recentlyViewedIds } = useMarketplace();
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('best');
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [newsletterSaved, setNewsletterSaved] = useState(false);

  const showcasedProducts = useMemo(() => {
    const published = products.filter((p) => p.published);
    switch (activeTab) {
      case 'machines':
        return published
          .filter((p) => p.category === 'Coffee Machines' || p.category === 'Professional Equipment')
          .slice(0, 6);
      case 'accessories':
        return published
          .filter(
            (p) =>
              p.category === 'Coffee Accessories' ||
              p.category === 'Coffee Grinders' ||
              p.category === 'Spare Parts & Maintenance'
          )
          .slice(0, 6);
      case 'arrivals':
        return published.filter((p) => p.newArrival).slice(0, 6);
      case 'offers':
        return published.filter((p) => (p.specialOfferPct ?? 0) > 0).slice(0, 6);
      case 'best':
      default:
        return published.filter((p) => p.bestSeller || p.featured).slice(0, 6);
    }
  }, [products, activeTab]);

  const recentlyViewed = useMemo(
    () =>
      recentlyViewedIds
        .map((id) => products.find((p) => p.id === id))
        .filter((p): p is NonNullable<typeof p> => Boolean(p))
        .slice(0, 3),
    [recentlyViewedIds, products]
  );

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsletterEmail.trim() || !newsletterEmail.includes('@')) return;
    setNewsletterSaved(true);
    setNewsletterEmail('');
  };

  return (
    <div>
      {/* ==================================================================== */}
      {/* EDITORIAL LIGHT HERO, SHOWCASE PANELS & BRANDS DIRECTORY             */}
      {/* ==================================================================== */}
      <div className="bg-[#FFFFFF] text-[#18181B]">
        {/* 1. HERO SECTION + SEARCH BAR + 4 ACTION BUTTONS */}
        <section className="relative overflow-hidden border-b border-[#E6E0D6] bg-white">
          {/* Background Composition with Clean Light Scrim Overlay */}
          <img
            src="/assets/images/hero_center_caffe_clean.jpg"
            alt={dict.heroAlt}
            referrerPolicy="no-referrer"
            className="absolute inset-0 w-full h-full object-cover object-center opacity-90"
          />
          <div className="absolute inset-0 bg-white/80 sm:bg-transparent" />
          <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-white via-white/95 via-[48%] to-white/25" />
          <div className="absolute inset-0 bg-gradient-to-t from-white/85 via-transparent to-white/40" />

          {/* Ambient Flowing Gold Ribbon Curve */}
          <svg
            viewBox="0 0 1440 160"
            preserveAspectRatio="none"
            className="pointer-events-none absolute bottom-0 inset-x-0 w-full h-24 opacity-35"
            aria-hidden="true"
          >
            <path
              d="M0,120 C360,40 740,150 1440,55"
              fill="none"
              stroke="url(#heroGoldFlow)"
              strokeWidth="2.5"
            />
            <defs>
              <linearGradient id="heroGoldFlow" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#9A6B2F" stopOpacity="0.15" />
                <stop offset="45%" stopColor="#C9A46A" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#9A6B2F" stopOpacity="0.2" />
              </linearGradient>
            </defs>
          </svg>

          <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-10 lg:pt-14 lg:pb-12">
            <div className="max-w-3xl space-y-4">
              <div>
                <p className="font-display text-xl sm:text-3xl font-semibold tracking-[0.04em] text-[#52525B] uppercase">
                  {dict.heroEyebrow}
                </p>
                <h1 className="mt-1 font-display text-4xl sm:text-6xl lg:text-[62px] font-bold leading-[1.02] tracking-tight text-[#1F1A17]">
                  {dict.heroMainHeadline}
                </h1>
                <div className="mt-2 inline-block">
                  <p className="font-display italic text-xl sm:text-3xl font-medium text-[#9A6B2F]">
                    {dict.heroItalicSlogan}
                  </p>
                  <svg viewBox="0 0 360 12" className="w-64 sm:w-80 h-2.5 mt-0.5" aria-hidden="true">
                    <path
                      d="M2 7 Q160 1 356 8"
                      fill="none"
                      stroke="#9A6B2F"
                      strokeWidth="2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>

              <p className="text-sm sm:text-[15px] text-[#52525B] max-w-xl leading-relaxed">
                {dict.heroDescription}
              </p>

              {/* Search Bar directly below hero description */}
              <div className="pt-2 max-w-3xl">
                <SmartSearchBar variant="luxury-hero" />
              </div>
            </div>

            {/* Four Action Buttons */}
            <div className="mt-4 pt-2 grid grid-cols-1 sm:grid-cols-2 lg:flex lg:flex-nowrap gap-3 max-w-5xl">
              <button
                type="button"
                onClick={() =>
                  navigate('catalog', {
                    filters: { wholesaleOnly: false, category: 'ALL', brand: 'ALL', originCountry: 'ALL' },
                  })
                }
                className="inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-white/95 border border-[#E6E0D6] hover:border-[#9A6B2F] hover:bg-[#F8F7F4] text-xs font-semibold text-[#18181B] transition-colors shadow-sm whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-2">
                  <Coffee className="w-4 h-4 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                  <span>{dict.heroBtnCoffeeWorld}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0 rtl:rotate-180" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate('beverage-directory', {
                    beverageFilters: { industry: 'ALL', category: 'ALL', region: 'ALL', country: 'ALL', companyName: 'ALL', query: '' },
                    beverageViewMode: 'grid',
                  })
                }
                className="inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-white/95 border border-[#E6E0D6] hover:border-[#9A6B2F] hover:bg-[#F8F7F4] text-xs font-semibold text-[#18181B] transition-colors shadow-sm whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-2">
                  <CupSoda className="w-4 h-4 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                  <span>{dict.heroBtnBeverages}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0 rtl:rotate-180" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  navigate('beverage-directory', {
                    beverageFilters: { industry: 'ALL', category: 'ALL' },
                    beverageViewMode: 'grid',
                  })
                }
                className="inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-white/95 border border-[#E6E0D6] hover:border-[#9A6B2F] hover:bg-[#F8F7F4] text-xs font-semibold text-[#18181B] transition-colors shadow-sm whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-2">
                  <Factory className="w-4 h-4 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                  <span>{dict.heroBtnManufacturers}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0 rtl:rotate-180" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() => navigate('catalog', { filters: { wholesaleOnly: true } })}
                className="inline-flex items-center justify-between gap-3 px-4 py-2.5 rounded-lg bg-white/95 border border-[#E6E0D6] hover:border-[#9A6B2F] hover:bg-[#F8F7F4] text-xs font-semibold text-[#18181B] transition-colors shadow-sm whitespace-nowrap"
              >
                <span className="inline-flex items-center gap-2">
                  <Handshake className="w-4 h-4 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                  <span>{dict.heroBtnWholesale}</span>
                </span>
                <ChevronRight className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>
          </div>
        </section>

        {/* 2. TWO LARGE INDUSTRY PANELS */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-6">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
            {/* LEFT PANEL – COFFEE WORLD */}
            <div className="relative rounded-xl overflow-hidden border border-[#E6E0D6] bg-[#F8F7F4] min-h-[340px] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
              <img
                src="/src/assets/images/panel_coffee_world_1797594795967.jpg"
                alt={dict.coffeePanelAlt}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-right rtl:scale-x-[-1]"
              />
              <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-white from-[42%] via-[#F8F7F4]/95 via-[62%] to-[#F8F7F4]/15" />

              <div className="relative z-10 max-w-sm space-y-4">
                <div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-wide text-[#1F1A17]">
                    {dict.coffeePanelTitle}
                  </h2>
                  <p className="font-display italic text-xl sm:text-2xl text-[#9A6B2F]">
                    {dict.coffeePanelSubtitle}
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm text-[#18181B]">
                  {[
                    {
                      label: dict.coffeeBulletBeans,
                      action: () => navigate('catalog', { filters: { category: 'Coffee Beans' } }),
                    },
                    {
                      label: dict.coffeeBulletMachines,
                      action: () => navigate('catalog', { filters: { category: 'Coffee Machines' } }),
                    },
                    {
                      label: dict.coffeeBulletAccessories,
                      action: () => navigate('catalog', { filters: { category: 'Coffee Accessories' } }),
                    },
                    {
                      label: dict.coffeeBulletSpecialty,
                      action: () =>
                        navigate('catalog', {
                          filters: { category: 'Coffee Beans', subcategory: 'Specialty Coffee' },
                        }),
                    },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={item.action}
                        className="inline-flex items-center gap-2.5 text-start font-medium hover:text-[#9A6B2F] transition-colors"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#9A6B2F] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 pt-5">
                <button
                  type="button"
                  onClick={() => navigate('catalog')}
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#9A6B2F] hover:bg-[#825824] text-white font-semibold text-sm shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <span>{dict.exploreCoffeeCta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* RIGHT PANEL – GLOBAL BEVERAGE INDUSTRY (100% Non-Alcoholic) */}
            <div className="relative rounded-xl overflow-hidden border border-[#E6E0D6] bg-[#F8F7F4] min-h-[340px] p-6 sm:p-8 flex flex-col justify-between shadow-sm">
              <div dir="ltr" className="absolute right-0 rtl:right-auto rtl:left-0 top-0 bottom-0 w-[56%] overflow-hidden pointer-events-none">
                <img
                  src="/assets/images/panel_specialty_drinks_bar.jpg"
                  alt={dict.beveragePanelAlt}
                  referrerPolicy="no-referrer"
                  className="w-full h-full object-cover object-center"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-white from-[50%] via-[#F8F7F4]/95 via-[72%] to-[#F8F7F4]/15" />

              <div className="relative z-10 max-w-sm space-y-4">
                <div>
                  <h2 className="font-display text-3xl sm:text-4xl font-bold leading-[1.05] tracking-wide text-[#1F1A17]">
                    {dict.beveragePanelLine1}{' '}
                    <br />
                    {dict.beveragePanelLine2}
                  </h2>
                  <p className="mt-1 font-display italic text-xl sm:text-2xl text-[#9A6B2F]">
                    {dict.beveragePanelSubtitle}
                  </p>
                </div>

                <ul className="space-y-2.5 text-sm text-[#18181B]">
                  {[
                    {
                      label: dict.beverageBulletSpecialtyTea,
                      action: () =>
                        navigate('beverage-directory', {
                          beverageFilters: { industry: 'specialty_tea_cafe', category: 'ALL' },
                          beverageViewMode: 'grid',
                        }),
                    },
                    {
                      label: dict.beverageBulletSoftDrinks,
                      action: () =>
                        navigate('beverage-directory', {
                          beverageFilters: { industry: 'non_alcoholic', category: 'Soft drinks' },
                          beverageViewMode: 'grid',
                        }),
                    },
                    {
                      label: dict.beverageBulletWaterTea,
                      action: () =>
                        navigate('beverage-directory', {
                          beverageFilters: { industry: 'non_alcoholic', category: 'Mineral water' },
                          beverageViewMode: 'grid',
                        }),
                    },
                    {
                      label: dict.beverageBulletEnergy,
                      action: () =>
                        navigate('beverage-directory', {
                          beverageFilters: { industry: 'non_alcoholic', category: 'Energy drinks' },
                          beverageViewMode: 'grid',
                        }),
                    },
                  ].map((item) => (
                    <li key={item.label}>
                      <button
                        type="button"
                        onClick={item.action}
                        className="inline-flex items-center gap-2.5 text-start font-medium hover:text-[#9A6B2F] transition-colors"
                      >
                        <CheckCircle2
                          className="w-4 h-4 text-[#9A6B2F] shrink-0"
                          aria-hidden="true"
                        />
                        <span>{item.label}</span>
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="relative z-10 pt-5 space-y-2">
                <button
                  type="button"
                  onClick={() =>
                    navigate('beverage-directory', {
                      beverageFilters: { industry: 'ALL', category: 'ALL' },
                      beverageViewMode: 'grid',
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[#9A6B2F] hover:bg-[#825824] text-white font-semibold text-sm shadow-sm transition-transform hover:-translate-y-0.5"
                >
                  <span>{dict.exploreBeveragesCta}</span>
                  <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
                </button>
                <p className="text-[11px] text-[#52525B] max-w-xs leading-snug">
                  {dict.beverageDisclaimer}
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* 3. WORLD LEADING BRANDS STRIP */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px flex-1 bg-gradient-to-r from-transparent via-[#E6E0D6] to-[#E6E0D6]" />
            <h2 className="font-display text-lg sm:text-xl font-bold tracking-[0.14em] text-[#1F1A17] uppercase whitespace-nowrap">
              {dict.worldLeadingBrands}
            </h2>
            <div className="h-px flex-1 bg-gradient-to-l from-transparent via-[#E6E0D6] to-[#E6E0D6]" />
          </div>

          <div className="flex overflow-x-auto lg:grid lg:grid-cols-10 gap-2.5 pb-2 lg:pb-0">
            {WORLD_LEADING_BRAND_TILES.map((tile) => (
              <button
                key={tile.id}
                type="button"
                aria-label={`${tile.name} — ${dict.openBrandProfileSuffix}`}
                onClick={() => {
                  if (tile.directoryCompanyId) {
                    navigate('beverage-directory', {
                      selectedCompanyId: tile.directoryCompanyId,
                      beverageViewMode: 'grid',
                    });
                  } else if (tile.coffeeCatalogBrand) {
                    navigate('catalog', { filters: { brand: tile.coffeeCatalogBrand } });
                  }
                }}
                className="min-w-[116px] lg:min-w-0 h-14 bg-white hover:bg-[#F8F7F4] rounded-lg px-2.5 flex items-center justify-center border border-[#E5E7EB] hover:border-[#9A6B2F] transition-all hover:-translate-y-0.5 shadow-xs shrink-0"
              >
                {tile.renderMark()}
              </button>
            ))}
          </div>
        </section>

        {/* 4. THREE DIRECTORY CARDS */}
        <section className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5 items-stretch">
            {/* CARD 1 – GLOBAL MANUFACTURERS DIRECTORY */}
            <div className="relative rounded-xl overflow-hidden border border-[#E6E0D6] bg-white min-h-[225px] p-5 sm:p-6 flex flex-col justify-between shadow-sm">
              <img
                src="/src/assets/images/card_global_manufacturers_1797594796596.jpg"
                alt={dict.card1Alt}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-left rtl:scale-x-[-1]"
              />
              <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-white/10 via-white/95 via-44% to-white" />

              <div className="relative z-10 ms-auto max-w-[235px] space-y-2.5">
                <div>
                  <h3 className="font-display text-lg font-bold tracking-wide text-[#1F1A17] leading-tight">
                    {dict.card1Title}
                  </h3>
                  <p className="text-xs italic text-[#9A6B2F] mt-0.5 font-medium">
                    {dict.card1Subtitle}
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-[#52525B]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                    <span>{dict.card1Bullet1}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                    <span>{dict.card1Bullet2}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                    <span>{dict.card1Bullet3}</span>
                  </li>
                </ul>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      navigate('beverage-directory', {
                        beverageFilters: { industry: 'ALL', category: 'ALL' },
                        beverageViewMode: 'grid',
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#9A6B2F] hover:bg-[#825824] text-white font-semibold text-xs shadow-sm transition-colors"
                  >
                    <span>{dict.card1Cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* CARD 2 – B2B TRADE CENTER */}
            <div className="relative rounded-xl overflow-hidden border border-[#E6E0D6] bg-white min-h-[225px] p-5 sm:p-6 flex flex-col justify-between shadow-sm">
              <img
                src="/src/assets/images/card_b2b_trade_center_1797594798128.jpg"
                alt={dict.card2Alt}
                referrerPolicy="no-referrer"
                className="absolute inset-0 w-full h-full object-cover object-left rtl:scale-x-[-1]"
              />
              <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-white/10 via-white/95 via-44% to-white" />

              <div className="relative z-10 ms-auto max-w-[235px] space-y-2.5">
                <div>
                  <h3 className="font-display text-lg font-bold tracking-wide text-[#1F1A17] leading-tight">
                    {dict.card2Title}
                  </h3>
                  <p className="text-xs italic text-[#9A6B2F] mt-0.5 font-medium">
                    {dict.card2Subtitle}
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-[#52525B]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                    <span>{dict.card2Bullet1}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                    <span>{dict.card2Bullet2}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                    <span>{dict.card2Bullet3}</span>
                  </li>
                </ul>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() => navigate('catalog', { filters: { wholesaleOnly: true } })}
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#9A6B2F] hover:bg-[#825824] text-white font-semibold text-xs shadow-sm transition-colors"
                  >
                    <span>{dict.card2Cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>

            {/* CARD 3 – COUNTRY DIRECTORY */}
            <div className="relative rounded-xl overflow-hidden border border-[#E6E0D6] bg-white min-h-[225px] p-5 sm:p-6 flex flex-col justify-between shadow-sm">
              {/* Strictly crop left golden map half so zero right baked-in text shows */}
              <div dir="ltr" className="absolute left-0 rtl:left-auto rtl:right-0 top-0 bottom-0 w-[50%] overflow-hidden pointer-events-none">
                <img
                  src="/src/assets/images/card_country_directory_1797594797515.jpg"
                  alt={dict.card3Alt}
                  referrerPolicy="no-referrer"
                  className="w-[185%] max-w-none h-full object-cover object-left"
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-transparent from-[26%] via-white/95 via-[46%] to-white to-[62%]" />

              <div className="relative z-10 ms-auto max-w-[235px] space-y-2.5">
                <div>
                  <h3 className="font-display text-lg font-bold tracking-wide text-[#1F1A17] leading-tight">
                    {dict.card3Title}
                  </h3>
                  <p className="text-xs italic text-[#9A6B2F] mt-0.5 font-medium">
                    {dict.card3Subtitle}
                  </p>
                </div>

                <ul className="space-y-1.5 text-xs text-[#52525B]">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                    <span>{dict.card3Bullet1}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                    <span>{dict.card3Bullet2}</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                    <span>{dict.card3Bullet3}</span>
                  </li>
                </ul>

                <div className="pt-1">
                  <button
                    type="button"
                    onClick={() =>
                      navigate('beverage-directory', {
                        beverageFilters: { industry: 'ALL', category: 'ALL', region: 'ALL', country: 'ALL' },
                        beverageViewMode: 'regions',
                      })
                    }
                    className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full bg-[#9A6B2F] hover:bg-[#825824] text-white font-semibold text-xs shadow-sm transition-colors"
                  >
                    <span>{dict.card3Cta}</span>
                    <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 5. BOTTOM BENEFITS BAR */}
        <section className="bg-[#F8F7F4] border-y border-[#E6E0D6]">
          <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 divide-y sm:divide-y-0 lg:divide-x rtl:lg:divide-x-reverse divide-[#E6E0D6]">
            <div className="flex items-center justify-center gap-3 py-2 px-3">
              <ShieldCheck className="w-7 h-7 text-[#9A6B2F] shrink-0" aria-hidden="true" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-[#18181B]">{dict.benefit1Title}</p>
                <p className="text-[#52525B]">{dict.benefit1Sub}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 py-2 px-3">
              <Globe className="w-7 h-7 text-[#9A6B2F] shrink-0" aria-hidden="true" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-[#18181B]">{dict.benefit2Title}</p>
                <p className="text-[#52525B]">{dict.benefit2Sub}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 py-2 px-3">
              <Zap className="w-7 h-7 text-[#9A6B2F] shrink-0" aria-hidden="true" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-[#18181B]">{dict.benefit3Title}</p>
                <p className="text-[#52525B]">{dict.benefit3Sub}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 py-2 px-3">
              <MonitorSmartphone className="w-7 h-7 text-[#9A6B2F] shrink-0" aria-hidden="true" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-[#18181B]">{dict.benefit4Title}</p>
                <p className="text-[#52525B]">{dict.benefit4Sub}</p>
              </div>
            </div>

            <div className="flex items-center justify-center gap-3 py-2 px-3 sm:col-span-2 lg:col-span-1">
              <Star className="w-7 h-7 text-[#9A6B2F] shrink-0" aria-hidden="true" />
              <div className="text-xs leading-tight">
                <p className="font-bold text-[#18181B]">{dict.benefit5Title}</p>
                <p className="text-[#52525B]">{dict.benefit5Sub}</p>
              </div>
            </div>
          </div>
        </section>
      </div>

      {/* ==================================================================== */}
      {/* PRESERVED COFFEE STOREFRONT, CATEGORIES, WHATSAPP ORDERING & ORIGINS */}
      {/* ==================================================================== */}
      <div className="space-y-16 py-14 bg-[#FFFFFF] text-[#18181B]">
        {/* Best-Selling Coffee & Equipment (All products keep WhatsApp +212 714 640 107) */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B2F]">
                {dict.commerceEyebrow}
              </p>
              <h2 className="mt-1 font-display text-3xl font-semibold text-[#1F1A17]">
                {activeTab === 'best' && dict.bestSelling}
                {activeTab === 'machines' && dict.proMachines}
                {activeTab === 'accessories' && dict.baristaAccessories}
                {activeTab === 'arrivals' && dict.newArrivals}
                {activeTab === 'offers' && dict.specialOffers}
              </h2>
            </div>

            <div
              role="tablist"
              aria-label={dict.curatedCollectionsAria}
              className="flex flex-wrap items-center gap-1 p-1 bg-[#F8F7F4] border border-[#E6E0D6] rounded-lg"
            >
              {[
                { id: 'best', label: dict.tabBestSellers },
                { id: 'machines', label: dict.tabProMachines },
                { id: 'accessories', label: dict.tabGrindersTools },
                { id: 'arrivals', label: dict.tabNewArrivals },
                { id: 'offers', label: dict.tabSpecialOffers },
              ].map((tab) => (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id as ShowcaseTab)}
                  className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                    activeTab === tab.id
                      ? 'bg-white text-[#18181B] shadow-xs border border-[#E6E0D6]'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {showcasedProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          <div className="mt-10">
            <SpecialtyCoffeeShowcase compact />
          </div>
        </section>

        {/* All 12 A-L Coffee Categories */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#1F1A17]">
                {dict.featuredCategories}
              </h2>
              <p className="mt-1 text-sm text-[#52525B]">
                {dict.categoriesSubtitle}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('catalog')}
              className="text-sm font-semibold text-[#9A6B2F] hover:text-[#18181B] inline-flex items-center gap-1 whitespace-nowrap"
            >
              <span>{dict.viewFullCatalog}</span>
              <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {PRODUCT_CATEGORIES.map((cat) => {
              const catName = translateCategoryName(cat.name, locale);
              const catDesc = translateCategoryDescription(cat.name, cat.description, locale);
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() =>
                    navigate('catalog', { filters: { category: cat.name, subcategory: 'ALL' } })
                  }
                  className="group text-start bg-white border border-[#E5E7EB] rounded-xl p-4 hover:border-[#9A6B2F] transition-colors flex flex-col justify-between gap-3 shadow-2xs"
                >
                  <div className="flex items-start gap-3">
                    <img
                      src={cat.imageUrl}
                      alt={catName}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-14 h-14 rounded-lg object-cover bg-[#F8F7F4] shrink-0"
                    />
                    <div className="min-w-0">
                      <p className="text-[11px] font-mono-tabular text-[#9A6B2F]">
                        {cat.code} · {cat.subcategories.length} {dict.subcategoriesWord}
                      </p>
                      <h3 className="text-sm font-semibold text-[#18181B] group-hover:text-[#9A6B2F] transition-colors">
                        {catName}
                      </h3>
                    </div>
                  </div>
                  <p className="text-xs text-[#52525B] line-clamp-2">
                    {catDesc}
                  </p>
                </button>
              );
            })}
          </div>
        </section>

        {/* Wholesale & Partner Portals */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-6 items-stretch">
          <div className="bg-[#F8F7F4] text-[#18181B] rounded-xl p-8 border border-[#E6E0D6] flex flex-col justify-between gap-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A6B2F]">
                {dict.wholesaleMarketplace}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1F1A17]">
                {dict.wholesaleHeadline}
              </h2>
              <p className="mt-3 text-sm text-[#52525B] leading-relaxed">
                {dict.wholesaleDesc}
              </p>
            </div>

            <div className="grid sm:grid-cols-2 gap-4 text-xs text-[#52525B]">
              <div className="flex items-start gap-2.5">
                <PackageCheck className="w-4 h-4 text-[#9A6B2F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{dict.wholesalePerk1}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <Shield className="w-4 h-4 text-[#9A6B2F] shrink-0 mt-0.5" aria-hidden="true" />
                <span>{dict.wholesalePerk2}</span>
              </div>
            </div>

            <div>
              <button
                type="button"
                onClick={() => navigate('catalog', { filters: { wholesaleOnly: true } })}
                className="px-5 py-2.5 bg-[#9A6B2F] text-white font-semibold text-sm rounded-lg hover:bg-[#825824] transition-colors shadow-xs"
              >
                {dict.browseWholesaleCatalog}
              </button>
            </div>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-xl p-8 flex flex-col justify-between gap-6 shadow-2xs">
            <div>
              <p className="text-xs font-semibold uppercase tracking-widest text-[#9A6B2F]">
                {dict.manufacturersSuppliers}
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#1F1A17]">
                {dict.sellSupplyHeadline}
              </h2>
              <p className="mt-3 text-sm text-[#52525B] leading-relaxed">
                {dict.sellSupplyDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => navigate('seller')}
                className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#18181B] text-white text-sm font-semibold rounded-lg hover:bg-[#27272A] transition-colors"
              >
                <Factory className="w-4 h-4" aria-hidden="true" />
                <span>{dict.openSellerPortal}</span>
              </button>
              <button
                type="button"
                onClick={() => navigate('admin')}
                className="px-5 py-2.5 border border-[#E5E7EB] text-[#18181B] text-sm font-semibold rounded-lg hover:bg-[#F8F7F4] transition-colors"
              >
                {dict.openAdminConsole}
              </button>
            </div>
          </div>
        </section>

        {/* International Coffee & Machine Brands (44 Brands) */}
        <section className="bg-[#F8F7F4] border-y border-[#E6E0D6] py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
              <div>
                <h2 className="font-display text-3xl font-semibold text-[#1F1A17]">
                  {dict.internationalBrands}
                </h2>
                <p className="mt-1 text-sm text-[#52525B]">
                  {dict.brandsDirDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={() => navigate('brands')}
                className="inline-flex items-center gap-1.5 px-4 py-2 text-xs font-semibold bg-[#18181B] text-white rounded-lg hover:bg-[#27272A] transition-colors whitespace-nowrap"
              >
                <span>{dict.browseAllLabel} {INTERNATIONAL_BRANDS.length} {dict.brandsWord}</span>
                <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
              </button>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {INTERNATIONAL_BRANDS.slice(0, 12).map((b) => {
                const localizedBrand = translateBrand(b, locale);
                return (
                  <button
                    key={b.id}
                    type="button"
                    onClick={() => navigate('catalog', { filters: { brand: b.name } })}
                    className="bg-white border border-[#E5E7EB] rounded-lg p-3.5 text-start hover:border-[#9A6B2F] transition-colors shadow-2xs"
                  >
                    <p className="text-sm font-semibold text-[#18181B] truncate">
                      {b.name}
                    </p>
                    <p className="mt-0.5 text-[11px] text-[#52525B] truncate">
                      {b.segment === 'coffee' ? dict.coffeeRoasterLabel : dict.machineryLabel} ·{' '}
                      {localizedBrand.headquarters.split(/[,،]/).pop()?.trim() || localizedBrand.headquarters}
                    </p>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Coffee Origins Around the World */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-6">
            <div>
              <h2 className="font-display text-3xl font-semibold text-[#1F1A17]">
                {dict.coffeeOrigins}
              </h2>
              <p className="mt-1 text-sm text-[#52525B]">
                {dict.originsDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => navigate('origins')}
              className="text-sm font-semibold text-[#9A6B2F] hover:text-[#18181B] inline-flex items-center gap-1"
            >
              <Globe2 className="w-4 h-4" aria-hidden="true" />
              <span>{dict.exploreAllLabel} {ORIGIN_COUNTRIES.length} {dict.originsWord}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {ORIGIN_COUNTRIES.slice(0, 6).map((origin) => {
              const locOrigin = translateOrigin(origin, locale);
              return (
                <button
                  key={origin.id}
                  type="button"
                  onClick={() => navigate('origins', { originName: origin.name })}
                  className="group text-start bg-white border border-[#E5E7EB] rounded-xl overflow-hidden hover:border-[#9A6B2F] transition-colors flex flex-col shadow-2xs"
                >
                  <div className="aspect-[16/9] bg-[#F8F7F4] overflow-hidden">
                    <img
                      src={origin.imageUrl}
                      alt={locOrigin.name}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-[11px] uppercase tracking-wider text-[#9A6B2F] font-semibold">
                      {locOrigin.regionLabel} · <span dir="ltr">{origin.elevationMasl}</span>
                    </p>
                    <h3 className="mt-1 text-lg font-semibold text-[#18181B]">
                      {locOrigin.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#52525B] line-clamp-2">
                      {origin.famousRegions.join(' · ')}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </section>

        {recentlyViewed.length > 0 && (
          <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="font-display text-2xl font-semibold text-[#1F1A17] mb-4">
              {dict.recentlyViewed}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {recentlyViewed.map((p) => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </section>
        )}

        {/* Industry Briefings & Coffee Guides Link + Direct Trade Contact */}
        <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-12 gap-8">
          <div className="lg:col-span-8 min-w-0 space-y-5">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <h2 className="font-display text-3xl font-semibold text-[#1F1A17]">
                {dict.industryNews}
              </h2>
              <a
                href="/blog"
                onClick={(e) => {
                  e.preventDefault();
                  navigate('blog', { blogSlug: null });
                }}
                className="text-sm font-semibold text-[#9A6B2F] hover:text-[#18181B] inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>{dict.blogTitle}</span>
                <ArrowRight className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
              </a>
            </div>
            <div className="grid sm:grid-cols-3 gap-5">
              {newsArticles.map((article) => {
                const locArticle = translateNewsArticle(article, locale);
                return (
                  <article
                    key={article.id}
                    className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex flex-col shadow-2xs"
                  >
                    <img
                      src={article.imageUrl}
                      alt={locArticle.title}
                      loading="lazy"
                      referrerPolicy="no-referrer"
                      className="aspect-[16/10] w-full object-cover bg-[#F8F7F4]"
                    />
                    <div className="p-4 flex-1 flex flex-col justify-between">
                      <div>
                        <p className="text-[11px] text-[#52525B]">
                          {locArticle.category} · {locArticle.date}
                        </p>
                        <h3 className="mt-1.5 text-sm font-semibold text-[#18181B] leading-snug">
                          {locArticle.title}
                        </h3>
                        <p className="mt-2 text-xs text-[#52525B] line-clamp-3">
                          {locArticle.excerpt}
                        </p>
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>

            {/* Quick Links to 5 Original Coffee Guides */}
            <nav
              aria-label={dict.blogEyebrow}
              className="bg-white border border-[#E5E7EB] rounded-xl p-4 sm:p-5 space-y-3 shadow-2xs"
            >
              <div className="flex flex-wrap items-center justify-between gap-2">
                <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6B2F]">
                  {dict.blogEyebrow}
                </p>
                <a
                  href="/blog"
                  onClick={(e) => {
                    e.preventDefault();
                    navigate('blog', { blogSlug: null });
                  }}
                  className="text-xs font-semibold text-[#9A6B2F] hover:underline"
                >
                  {dict.blogAllTopics} (5)
                </a>
              </div>
              <div className="grid sm:grid-cols-2 gap-2.5 min-w-0">
                {COFFEE_BLOG_ARTICLES.map((guide) => {
                  const locGuide = translateBlogArticle(guide, locale);
                  return (
                    <a
                      key={guide.slug}
                      href={`/blog/${guide.slug}`}
                      onClick={(e) => {
                        e.preventDefault();
                        navigate('blog', { blogSlug: guide.slug });
                      }}
                      className="group min-w-0 flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-[#FAFAFA] border border-[#E5E7EB] hover:border-[#9A6B2F] transition-colors"
                    >
                      <span className="text-xs font-medium text-[#18181B] group-hover:text-[#9A6B2F] truncate min-w-0">
                        {locGuide.title}
                      </span>
                      <ChevronRight className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0 rtl:rotate-180" aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            </nav>
          </div>

          <div className="lg:col-span-4 min-w-0 bg-[#F8F7F4] border border-[#E6E0D6] rounded-xl p-6 flex flex-col justify-between gap-5">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6B2F]">
                {dict.directTradeEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#1F1A17]">
                {dict.newsletterTitle}
              </h2>
              <p className="mt-2 text-xs text-[#52525B] leading-relaxed">
                {dict.newsletterDesc}
              </p>
            </div>

            <div className="space-y-2 text-xs border-y border-[#E6E0D6] py-3">
              <a
                href="mailto:mohamedelgoumi60@gmail.com"
                className="flex items-center gap-2 text-[#18181B] hover:text-[#9A6B2F]"
              >
                <Mail className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                <span dir="ltr">mohamedelgoumi60@gmail.com</span>
              </a>
              <a
                href="tel:+212714640107"
                className="flex items-center gap-2 text-[#18181B] hover:text-[#9A6B2F] font-mono-tabular"
              >
                <Phone className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                <span dir="ltr">+212714640107</span>
              </a>
              <a
                href="https://wa.me/212714640107"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-[#15803D] font-semibold"
              >
                <WhatsAppIcon className="w-3.5 h-3.5" />
                <span>
                  {dict.whatsappColonPrefix}{' '}
                  <span dir="ltr">+212 714 640 107</span>
                </span>
              </a>
            </div>

            <form onSubmit={handleNewsletterSubmit} className="space-y-3">
              <label
                htmlFor="newsletter-email"
                className="block text-xs font-medium text-[#18181B]"
              >
                {dict.emailLabel}
              </label>
              <input
                id="newsletter-email"
                type="email"
                required
                value={newsletterEmail}
                onChange={(e) => setNewsletterEmail(e.target.value)}
                placeholder={dict.emailPlaceholder}
                className="w-full px-3.5 py-2.5 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
              />
              <button
                type="submit"
                className="w-full py-2.5 bg-[#18181B] text-white text-sm font-semibold rounded-lg hover:bg-[#27272A] transition-colors"
              >
                {dict.subscribeBtn}
              </button>
              {newsletterSaved && (
                <p className="flex items-center gap-1.5 text-xs text-[#15803D] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{dict.newsletterSubscribed}</span>
                </p>
              )}
            </form>
          </div>
        </section>
      </div>
    </div>
  );
};
