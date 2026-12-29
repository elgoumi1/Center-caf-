import React, { useState } from 'react';
import {
  ArrowRight,
  Gem,
  Globe,
  Headphones,
  ShieldCheck,
  ShoppingCart,
  Star,
  Truck,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  BEST_SELLER_SHOWCASE_ITEMS,
  COFFEE_CATEGORY_TILES,
  NEW_ARRIVALS_SHOWCASE_ITEMS,
  ShowcaseProductItem,
} from '../data/homepageShowcase';
import { SHOWCASE_PRODUCT_TRANSLATIONS } from '../i18n/showcaseTranslations';
import { formatCurrency } from '../utils/marketplaceEngine';
import { ShowcasePackshot } from './ShowcasePackshot';

const CoffeeBeanMark: React.FC<{ className?: string }> = ({ className = 'w-5 h-5' }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" aria-hidden="true">
    <ellipse cx="12" cy="12" rx="6.8" ry="9.6" transform="rotate(28 12 12)" fill="#7A4924" />
    <path
      d="M15.4 4.8C12.2 8 11.8 11.3 12 12C12.2 12.7 11.7 16 8.6 19.2"
      stroke="#F7EFE3"
      strokeWidth="1.7"
      strokeLinecap="round"
    />
  </svg>
);

export const HomePage: React.FC = () => {
  const { navigate, addToCart, currency, dict, locale } = useMarketplace();
  const [addedFeedbackId, setAddedFeedbackId] = useState<string | null>(null);

  const categoryLabels: Record<string, string> = {
    'instant-coffee': dict.refCatInstant,
    'ground-coffee': dict.refCatGround,
    'coffee-beans': dict.refCatBeans,
    'capsules-pods': dict.refCatCapsules,
    'coffee-machines': dict.refCatMachines,
    accessories: dict.refCatAccessories,
  };

  const handleAdd = (item: ShowcaseProductItem) => {
    addToCart(item.product, 1);
    setAddedFeedbackId(item.product.id);
    window.setTimeout(() => {
      setAddedFeedbackId((prev) => (prev === item.product.id ? null : prev));
    }, 1200);
  };

  const renderShowcaseCard = (item: ShowcaseProductItem) => {
    const isAdded = addedFeedbackId === item.product.id;
    const translated = SHOWCASE_PRODUCT_TRANSLATIONS[item.product.id]?.[locale];
    const line2 = translated?.displayLine2 ?? item.displayLine2;
    const localizedName = translated?.name ?? item.product.name;
    const primaryPrice = formatCurrency(item.product.priceUsd, currency);
    const secondaryPrice =
      currency === 'MAD'
        ? `≈ $${item.product.priceUsd.toFixed(2)}`
        : `≈ ${item.approxMad} MAD`;

    return (
      <article
        key={item.product.id}
        className="group flex flex-col justify-between bg-[#FFFDF9] border border-[#E6D7C2] rounded-[10px] overflow-hidden p-2 sm:p-2.5 shadow-[0_2px_8px_rgba(36,18,8,0.05)] hover:shadow-[0_10px_24px_rgba(36,18,8,0.12)] transition-shadow min-w-0"
      >
        <button
          type="button"
          onClick={() => navigate('product', { productId: item.product.id })}
          className="flex flex-col items-center text-center w-full cursor-pointer min-w-0"
          aria-label={localizedName}
        >
          <div className="w-full aspect-[4/3] overflow-hidden rounded-[8px] bg-[#FAF4EA] border border-[#EFE3D2]/80 mb-2">
            <ShowcasePackshot
              packKey={item.packKey}
              alt={localizedName}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
            />
          </div>

          <h3
            dir="ltr"
            className="text-[13px] sm:text-[14px] font-extrabold text-[#241208] leading-tight line-clamp-1 w-full"
          >
            {item.displayLine1}
          </h3>
          <p className="text-[12px] sm:text-[13px] font-medium text-[#4A2F1D] leading-tight line-clamp-1 w-full mt-0.5">
            {line2}
          </p>

          <p className="mt-1.5 text-[16px] sm:text-[18px] font-extrabold text-[#1E0F06] leading-none tabular-nums">
            {primaryPrice}
          </p>
          <p className="mt-1 text-[11px] sm:text-[11.5px] text-[#6E5442] leading-tight tabular-nums">
            {secondaryPrice}
          </p>
        </button>

        <button
          type="button"
          onClick={() => handleAdd(item)}
          data-testid={`add-to-cart-${item.packKey}`}
          className={`mt-2.5 w-full inline-flex items-center justify-center gap-1.5 rounded-[7px] py-2 px-2 text-[12px] sm:text-[12.5px] font-bold text-white shadow-sm transition-colors cursor-pointer ${
            isAdded
              ? 'bg-[#1A8A36] hover:bg-[#15722C]'
              : 'bg-gradient-to-b from-[#7E4D28] to-[#562F14] hover:from-[#6A3E1E] hover:to-[#44240F]'
          }`}
        >
          <ShoppingCart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">{isAdded ? dict.refAdded : dict.addToCart}</span>
        </button>
      </article>
    );
  };

  return (
    <div className="bg-[#F7EFE3] text-[#241208] w-full overflow-x-clip">
      {/* 1. PREMIUM 3D HERO BANNER */}
      <section
        aria-label={dict.heroTitle}
        className="relative w-full h-[340px] sm:h-[385px] lg:h-[420px] bg-[#1E0E05] overflow-hidden border-b border-[#4A2B16]"
      >
        <img
          src="/src/assets/images/hero_3d_center_caffe_1798545586375.jpg"
          alt={dict.heroSubtitle}
          className="absolute inset-0 w-full h-full object-cover object-[center_58%] select-none pointer-events-none"
        />

        {/* Seamless dark-espresso gradient on the start side so white/gold display typography is crystal clear */}
        <div
          aria-hidden="true"
          className={`absolute inset-0 ${
            locale === 'ar'
              ? 'bg-gradient-to-l from-[#140802]/92 via-[#1A0B04]/68 via-[48%] to-[#140802]/15'
              : 'bg-gradient-to-r from-[#140802]/92 via-[#1A0B04]/68 via-[48%] to-[#140802]/15'
          }`}
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#160903]/45 via-transparent to-[#160903]/55"
        />

        <div className="relative max-w-[1440px] mx-auto h-full px-5 sm:px-8 lg:px-12 flex flex-col justify-center">
          <div className="max-w-[620px] text-start">
            <h1 className="font-display font-bold uppercase tracking-[0.02em] leading-[0.98] drop-shadow-[0_4px_14px_rgba(0,0,0,0.75)]">
              <span className="block text-[32px] sm:text-[42px] lg:text-[48px] text-white">
                {dict.refHeroTop}
              </span>
              <span className="block text-[26px] sm:text-[34px] lg:text-[40px] text-[#F9EEDB] mt-0.5">
                {dict.refHeroMid}
              </span>
              <span
                className={`block bg-gradient-to-b from-[#FFE59B] via-[#EAB94F] to-[#B6781E] bg-clip-text text-transparent mt-0.5 ${
                  locale === 'ja' || locale === 'zh'
                    ? 'text-[42px] sm:text-[54px] lg:text-[62px] leading-[1.08] whitespace-nowrap'
                    : 'text-[54px] sm:text-[72px] lg:text-[86px] leading-[0.92]'
                }`}
              >
                {dict.refHeroGold}
              </span>
            </h1>

            <p className="mt-3 text-[13px] sm:text-[15px] text-[#F5E6D0] leading-relaxed max-w-[440px] drop-shadow-[0_1px_6px_rgba(0,0,0,0.8)]">
              {dict.refHeroSubtitle}
            </p>

            <div className="mt-5">
              <button
                type="button"
                onClick={() => navigate('catalog')}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#F5D275] to-[#D1932C] hover:from-[#FADE8C] hover:to-[#BF8322] text-[#241208] font-extrabold text-[14px] sm:text-[15px] px-7 py-2.5 shadow-[0_8px_22px_rgba(0,0,0,0.45)] border border-[#FFE8A8]/70 transition-transform hover:-translate-y-0.5 cursor-pointer"
              >
                <span>{dict.refExploreCollection}</span>
                <ArrowRight className={`w-4 h-4 stroke-[2.5] ${locale === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BEST-SELLING PRODUCTS (4× 3D Studio Cards) */}
      <section
        aria-label={dict.refBestSelling}
        className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 pt-4 sm:pt-5"
      >
        <div className="bg-[#FFFBF5] border border-[#E5D6C0] rounded-[12px] p-3 sm:p-4 shadow-[0_2px_10px_rgba(36,18,8,0.05)]">
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#EFE3D2]">
            <div className="flex items-center gap-2 min-w-0">
              <Star className="w-5 h-5 text-[#E5A324] fill-[#E5A324] shrink-0" aria-hidden="true" />
              <h2 className="font-sans font-extrabold text-[17px] sm:text-[20px] text-[#241208] truncate">
                {dict.refBestSelling}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('catalog', { filters: { sortBy: 'featured' } })}
              className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#3D2516] hover:text-[#B47B2B] shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>{dict.refViewAll}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${locale === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
            {BEST_SELLER_SHOWCASE_ITEMS.map(renderShowcaseCard)}
          </div>
        </div>
      </section>

      {/* 3. NEW ARRIVALS (4× 3D Studio Cards) */}
      <section
        aria-label={dict.refNewArrivals}
        className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 pt-3.5 sm:pt-4"
      >
        <div className="bg-[#FFFBF5] border border-[#E5D6C0] rounded-[12px] p-3 sm:p-4 shadow-[0_2px_10px_rgba(36,18,8,0.05)]">
          <div className="flex items-center justify-between gap-2 pb-2.5 mb-3 border-b border-[#EFE3D2]">
            <div className="flex items-center gap-2 min-w-0">
              <Gem className="w-5 h-5 text-[#D89328] fill-[#F5CA68] shrink-0" aria-hidden="true" />
              <h2 className="font-sans font-extrabold text-[17px] sm:text-[20px] text-[#241208] truncate">
                {dict.refNewArrivals}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('catalog', { filters: { sortBy: 'newest' } })}
              className="inline-flex items-center gap-1 text-[12.5px] font-bold text-[#3D2516] hover:text-[#B47B2B] shrink-0 whitespace-nowrap cursor-pointer"
            >
              <span>{dict.refViewAll}</span>
              <ArrowRight className={`w-3.5 h-3.5 ${locale === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-3.5">
            {NEW_ARRIVALS_SHOWCASE_ITEMS.map(renderShowcaseCard)}
          </div>
        </div>
      </section>

      {/* 4. COFFEE CATEGORIES (3×2 Wide Photorealistic 3D Category Banners) */}
      <section
        aria-label={dict.refCoffeeCategories}
        className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-6 py-3.5 sm:py-4"
      >
        <div className="bg-[#FFFBF5] border border-[#E5D6C0] rounded-[12px] p-3 sm:p-4 shadow-[0_2px_10px_rgba(36,18,8,0.05)]">
          <div className="flex items-center gap-2 pb-2.5 mb-3 border-b border-[#EFE3D2]">
            <CoffeeBeanMark className="w-5 h-5 shrink-0" />
            <h2 className="font-sans font-extrabold text-[17px] sm:text-[20px] text-[#241208] truncate">
              {dict.refCoffeeCategories}
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 sm:gap-3">
            {COFFEE_CATEGORY_TILES.map((cat) => {
              const localizedLabel = categoryLabels[cat.id] ?? cat.label;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => navigate('catalog', { filters: { category: cat.categoryFilter } })}
                  className="group relative h-[125px] sm:h-[142px] rounded-[10px] overflow-hidden border border-[#DECBAE] shadow-sm text-center cursor-pointer min-w-0"
                >
                  <img
                    src={cat.imageUrl}
                    alt={localizedLabel}
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                  <div
                    aria-hidden="true"
                    className="absolute inset-x-0 bottom-0 h-14 bg-gradient-to-t from-[#1A0C05]/88 via-[#1A0C05]/48 to-transparent"
                  />
                  <span className="absolute inset-x-0 bottom-2 px-3 font-sans font-extrabold text-[14px] sm:text-[15.5px] text-white drop-shadow-[0_1px_4px_rgba(0,0,0,0.85)] truncate">
                    {localizedLabel}
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BOTTOM 3D COFFEE PLANTATION & CAPPUCCINO BANNER */}
      <section
        aria-label={dict.refPlantationHeadline}
        className="relative w-full h-[180px] sm:h-[215px] lg:h-[235px] overflow-hidden bg-[#1D352B]"
      >
        <img
          src="/src/assets/images/banner_3d_plantation_clean_1798545629020.jpg"
          alt={dict.refPlantationHeadline}
          className="absolute inset-0 w-full h-full object-cover object-[center_72%] select-none pointer-events-none"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-b from-[#0C1A13]/25 via-[#0C1A13]/52 to-[#0C1A13]/35"
        />

        <div className="relative max-w-[1440px] mx-auto h-full px-5 sm:px-8 flex flex-col sm:flex-row items-center justify-center sm:justify-between gap-3.5 sm:gap-6 text-center sm:text-start">
          <div className="hidden lg:block w-16 shrink-0" aria-hidden="true" />
          <div className="flex flex-col sm:flex-row items-center gap-3.5 sm:gap-6 lg:pe-44">
            <h2 className="font-display italic font-bold text-white text-[24px] sm:text-[32px] lg:text-[36px] leading-tight drop-shadow-[0_2px_10px_rgba(0,0,0,0.85)]">
              {dict.refPlantationHeadline}
            </h2>
            <button
              type="button"
              onClick={() => navigate('catalog')}
              className="inline-flex items-center gap-2 rounded-full bg-gradient-to-b from-[#F5D275] to-[#D1932C] hover:from-[#FADE8C] hover:to-[#BF8322] text-[#241208] font-extrabold text-[13px] sm:text-[14px] px-6 py-2 shadow-[0_6px_18px_rgba(0,0,0,0.45)] border border-[#FFE8A8]/70 transition-transform hover:-translate-y-0.5 whitespace-nowrap shrink-0 cursor-pointer"
            >
              <span>{dict.refExploreWorld}</span>
              <ArrowRight className={`w-4 h-4 stroke-[2.5] ${locale === 'ar' ? 'rotate-180' : ''}`} aria-hidden="true" />
            </button>
          </div>
        </div>
      </section>

      {/* 6. DARK ESPRESSO TRUST & SERVICE BAR */}
      <section
        aria-label={dict.refTrustGlobalTitle}
        className="w-full bg-gradient-to-r from-[#261308] via-[#3E2110] to-[#261308] border-y border-[#5A361C] text-white"
      >
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 divide-y sm:divide-y-0 lg:divide-x divide-[#D49D45]/45 rtl:lg:divide-x-reverse">
            <div className="flex items-center justify-start lg:justify-center gap-3.5 py-2.5 lg:py-1 px-2 lg:px-5">
              <Globe className="w-9 h-9 text-[#E5B65A] stroke-[1.6] shrink-0" aria-hidden="true" />
              <div className="leading-tight">
                <p className="text-[13.5px] font-bold text-white">{dict.refTrustGlobalTitle}</p>
                <p className="text-[12px] text-[#E6D6BF]">{dict.refTrustGlobalSub}</p>
              </div>
            </div>

            <div className="flex items-center justify-start lg:justify-center gap-3.5 py-2.5 lg:py-1 px-2 lg:px-5">
              <ShieldCheck className="w-9 h-9 text-[#E5B65A] stroke-[1.6] shrink-0" aria-hidden="true" />
              <div className="leading-tight">
                <p className="text-[13.5px] font-bold text-white">{dict.refTrustSecureTitle}</p>
                <p className="text-[12px] text-[#E6D6BF]">{dict.refTrustSecureSub}</p>
              </div>
            </div>

            <div className="flex items-center justify-start lg:justify-center gap-3.5 py-2.5 lg:py-1 px-2 lg:px-5">
              <Truck className="w-9 h-9 text-[#E5B65A] stroke-[1.6] shrink-0" aria-hidden="true" />
              <div className="leading-tight">
                <p className="text-[13.5px] font-bold text-white">{dict.refTrustFastTitle}</p>
                <p className="text-[12px] text-[#E6D6BF]">{dict.refTrustFastSub}</p>
              </div>
            </div>

            <div className="flex items-center justify-start lg:justify-center gap-3.5 py-2.5 lg:py-1 px-2 lg:px-5">
              <Headphones className="w-9 h-9 text-[#E5B65A] stroke-[1.6] shrink-0" aria-hidden="true" />
              <div className="leading-tight">
                <p className="text-[13.5px] font-bold text-white">{dict.refTrustSupportTitle}</p>
                <p className="text-[12px] text-[#E6D6BF]">{dict.refTrustSupportSub}</p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
