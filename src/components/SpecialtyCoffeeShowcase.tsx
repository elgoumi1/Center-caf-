import React, { useMemo, useState } from 'react';
import {
  ArrowRight,
  ChevronRight,
  Coffee,
  CupSoda,
  Gauge,
  Leaf,
  Package,
  SlidersHorizontal,
  Sparkles,
  Wrench,
  X,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { Product, SpecialtyShowcaseCategoryId } from '../types/marketplace';
import { ProductCard } from './ProductCard';

interface SpecialtyShowcaseCategoryDef {
  id: SpecialtyShowcaseCategoryId;
  image: string;
  badgeIcon: React.ReactNode;
  accentLabelKey: 'scCat1Title' | 'scCat2Title' | 'scCat3Title' | 'scCat4Title' | 'scCat5Title' | 'scCat6Title';
  descKey: 'scCat1Desc' | 'scCat2Desc' | 'scCat3Desc' | 'scCat4Desc' | 'scCat5Desc' | 'scCat6Desc';
  browseCategory: string;
  matchesProduct: (product: Product) => boolean;
}

const SHOWCASE_CATEGORIES: SpecialtyShowcaseCategoryDef[] = [
  {
    id: 'commercial_espresso_machines',
    image: '/assets/images/product_prosumer_espresso_shot_1797521746855.jpg',
    badgeIcon: <Gauge className="h-3.5 w-3.5" />,
    accentLabelKey: 'scCat1Title',
    descKey: 'scCat1Desc',
    browseCategory: 'Coffee Machines',
    matchesProduct: (p) =>
      p.category === 'Coffee Machines' || p.category === 'Professional Equipment',
  },
  {
    id: 'coffee_grinders_barista_tools',
    image: '/assets/images/product_commercial_burr_grinder_1797521748725.jpg',
    badgeIcon: <SlidersHorizontal className="h-3.5 w-3.5" />,
    accentLabelKey: 'scCat2Title',
    descKey: 'scCat2Desc',
    browseCategory: 'Coffee Grinders',
    matchesProduct: (p) =>
      p.category === 'Coffee Grinders' ||
      [
        'Coffee Tampers',
        'Distribution Tools',
        'Coffee Scales',
        'Milk Pitchers',
        'Coffee Brewers',
        'Portafilters',
      ].includes(p.subcategory),
  },
  {
    id: 'specialty_coffee_beans',
    image: '/assets/images/panel_coffee_world_1797594795967.jpg',
    badgeIcon: <Coffee className="h-3.5 w-3.5" />,
    accentLabelKey: 'scCat3Title',
    descKey: 'scCat3Desc',
    browseCategory: 'Coffee Beans',
    matchesProduct: (p) =>
      [
        'Coffee Beans',
        'Ground Coffee',
        'Coffee Capsules & Pods',
        'Instant Coffee',
      ].includes(p.category),
  },
  {
    id: 'cold_brew_matcha_tea',
    image: '/assets/images/cat_matcha_cold_brew_tea.jpg',
    badgeIcon: <Leaf className="h-3.5 w-3.5" />,
    accentLabelKey: 'scCat4Title',
    descKey: 'scCat4Desc',
    browseCategory: 'Coffee Ingredients & Derivatives',
    matchesProduct: (p) =>
      ['Matcha & Specialty Tea', 'Coffee Concentrate', 'Cold Brew Machines'].includes(
        p.subcategory
      ),
  },
  {
    id: 'syrups_sauces_mocktails',
    image: '/assets/images/cat_syrups_mocktails_bar.jpg',
    badgeIcon: <CupSoda className="h-3.5 w-3.5" />,
    accentLabelKey: 'scCat5Title',
    descKey: 'scCat5Desc',
    browseCategory: 'Coffee Ingredients & Derivatives',
    matchesProduct: (p) =>
      [
        'Non-Alcoholic Coffee Mocktails',
        'Coffee Syrups',
        'Coffee Flavorings',
        'Coffee Chocolate',
      ].includes(p.subcategory),
  },
  {
    id: 'cafe_accessories_spare_parts',
    image: '/assets/images/product_espresso_spare_parts_1797521747975.jpg',
    badgeIcon: <Wrench className="h-3.5 w-3.5" />,
    accentLabelKey: 'scCat6Title',
    descKey: 'scCat6Desc',
    browseCategory: 'Spare Parts & Maintenance',
    matchesProduct: (p) =>
      [
        'Coffee Accessories',
        'Spare Parts & Maintenance',
        'Furniture & Café Supplies',
      ].includes(p.category) &&
      ![
        'Coffee Tampers',
        'Distribution Tools',
        'Coffee Scales',
        'Milk Pitchers',
        'Coffee Brewers',
        'Portafilters',
      ].includes(p.subcategory),
  },
];

interface SpecialtyCoffeeShowcaseProps {
  compact?: boolean;
}

const SpecialtyCoffeeShowcase: React.FC<SpecialtyCoffeeShowcaseProps> = ({
  compact = false,
}) => {
  const { products, navigate, dict } = useMarketplace();
  const [selectedCategoryId, setSelectedCategoryId] =
    useState<SpecialtyShowcaseCategoryId | null>(null);

  const categoryCounts = useMemo(() => {
    const map = new Map<SpecialtyShowcaseCategoryId, Product[]>();
    SHOWCASE_CATEGORIES.forEach((cat) => {
      map.set(
        cat.id,
        products.filter((p) => p.published && cat.matchesProduct(p))
      );
    });
    return map;
  }, [products]);

  const activeCategoryDef = useMemo(
    () => SHOWCASE_CATEGORIES.find((c) => c.id === selectedCategoryId) || null,
    [selectedCategoryId]
  );

  const activeProducts = useMemo(() => {
    if (!selectedCategoryId) return [];
    return categoryCounts.get(selectedCategoryId) || [];
  }, [selectedCategoryId, categoryCounts]);

  const handleToggleCategory = (id: SpecialtyShowcaseCategoryId) => {
    setSelectedCategoryId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="specialty-coffee-showcase"
      className={
        compact
          ? 'rounded-2xl border border-[#E6E0D6] bg-[#F8F7F4] p-5 sm:p-7 shadow-sm'
          : 'mx-auto max-w-7xl pt-2 pb-4'
      }
    >
      <div className={compact ? '' : 'rounded-2xl border border-[#E6E0D6] bg-[#F8F7F4] p-5 sm:p-8 shadow-sm'}>
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E6E0D6] pb-5 mb-6">
          <div>
            <div className="inline-flex items-center gap-2 rounded-lg border border-[#E6E0D6] bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-[0.16em] text-[#9A6B2F] mb-2.5">
              <Sparkles className="h-3.5 w-3.5 text-[#9A6B2F]" />
              <span>{dict.scEyebrow}</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold tracking-tight text-[#1F1A17]">
              {dict.scTitle}
            </h2>
            <p className="mt-1.5 text-sm text-[#52525B] max-w-2xl leading-relaxed">
              {dict.scSubtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5 shrink-0">
            <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#E6E0D6] bg-white px-3 py-1.5 text-xs font-semibold text-[#18181B]">
              <Package className="h-3.5 w-3.5 text-[#9A6B2F]" />
              <span>{dict.scAll6Categories}</span>
            </span>
            <button
              type="button"
              onClick={() => navigate('catalog', { filters: { category: 'ALL', subcategory: 'ALL' } })}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#9A6B2F] hover:bg-[#825824] px-4 py-2 text-xs font-bold uppercase tracking-wider text-white transition-colors shadow-sm"
            >
              <span>{dict.scViewFullCatalogBtn}</span>
              <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
            </button>
          </div>
        </div>

        {/* 6 Specialty Non-Alcoholic Category Cards (3 columns desktop, 2 mobile/tablet) */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {SHOWCASE_CATEGORIES.map((cat) => {
            const matchedList = categoryCounts.get(cat.id) || [];
            const isSelected = selectedCategoryId === cat.id;

            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => handleToggleCategory(cat.id)}
                data-showcase-category={cat.id}
                aria-pressed={isSelected}
                className={`group relative flex flex-col overflow-hidden rounded-xl border text-start transition-all duration-300 ${
                  isSelected
                    ? 'border-[#9A6B2F] ring-2 ring-[#9A6B2F]/25 bg-white shadow-md'
                    : 'border-[#E5E7EB] bg-white hover:border-[#9A6B2F] hover:-translate-y-0.5 hover:shadow-md'
                }`}
              >
                <div className="relative h-36 sm:h-44 w-full overflow-hidden bg-[#F8F7F4]">
                  <img
                    src={cat.image}
                    alt={dict[cat.accentLabelKey]}
                    className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent" />

                  <div className="absolute top-2.5 start-2.5 inline-flex items-center gap-1.5 rounded-md border border-[#E6E0D6] bg-white/95 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#18181B] shadow-xs backdrop-blur-sm">
                    <span className="text-[#9A6B2F]">{cat.badgeIcon}</span>
                    <span>
                      {matchedList.length} {dict.scProductsCountWord}
                    </span>
                  </div>
                </div>

                <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
                  <div>
                    <h3 className="font-serif text-sm sm:text-base font-bold text-[#1F1A17] group-hover:text-[#9A6B2F] transition-colors leading-snug">
                      {dict[cat.accentLabelKey]}
                    </h3>
                    <p className="mt-1.5 text-xs text-[#52525B] line-clamp-2 leading-relaxed">
                      {dict[cat.descKey]}
                    </p>
                  </div>

                  <div className="mt-3.5 pt-3 border-t border-[#E5E7EB] flex items-center justify-between text-[11px] font-bold uppercase tracking-wider text-[#9A6B2F]">
                    <span>{dict.scExploreCategory}</span>
                    <ChevronRight
                      className={`h-4 w-4 transition-transform rtl:rotate-180 ${
                        isSelected ? 'rotate-90 rtl:rotate-90 text-[#1F1A17]' : 'group-hover:translate-x-1 rtl:group-hover:-translate-x-1'
                      }`}
                    />
                  </div>
                </div>
              </button>
            );
          })}
        </div>

        {/* Expanded Filtered Product Grid for Active Category */}
        {activeCategoryDef && (
          <div
            id="specialty-showcase-results"
            className="mt-7 rounded-2xl border border-[#E6E0D6] bg-white p-4 sm:p-6 shadow-sm"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-[#E5E7EB] pb-4 mb-5">
              <div>
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-[#9A6B2F]">
                  {dict.scEyebrow}
                </p>
                <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1F1A17]">
                  {dict[activeCategoryDef.accentLabelKey]} ({activeProducts.length})
                </h3>
              </div>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() =>
                    navigate('catalog', {
                      filters: {
                        category: activeCategoryDef.browseCategory,
                        subcategory: 'ALL',
                      },
                    })
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#18181B] hover:bg-[#27272A] px-3.5 py-2 text-xs font-bold text-white transition-colors"
                >
                  <span>{dict.scViewFullCatalogBtn}</span>
                  <ArrowRight className="h-3.5 w-3.5 rtl:rotate-180" />
                </button>
                <button
                  type="button"
                  onClick={() => setSelectedCategoryId(null)}
                  className="inline-flex items-center gap-1 rounded-lg border border-[#E5E7EB] bg-white hover:bg-[#F8F7F4] px-3 py-2 text-xs font-semibold text-[#52525B] transition-colors"
                >
                  <X className="h-3.5 w-3.5" />
                  <span>{dict.scClearSelectionBtn}</span>
                </button>
              </div>
            </div>

            {activeProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {activeProducts.map((product) => (
                  <ProductCard key={product.id} product={product} />
                ))}
              </div>
            ) : (
              <div className="rounded-xl border border-[#E5E7EB] bg-[#FAFAFA] p-8 text-center text-sm text-[#52525B]">
                {dict.noCatalogMatchesDesc}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
};

export default SpecialtyCoffeeShowcase;
