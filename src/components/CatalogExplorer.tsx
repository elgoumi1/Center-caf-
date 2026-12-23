import React, { useMemo } from 'react';
import { SlidersHorizontal, X } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { INTERNATIONAL_BRANDS, ORIGIN_COUNTRIES } from '../data/brandsAndOrigins';
import { PRODUCT_CATEGORIES } from '../data/categories';
import {
  matchesLocalizedProductQuery,
  translateCategoryName,
  translateCountry,
  translateSubcategory,
} from '../i18n';
import { filterAndSortProducts } from '../utils/marketplaceEngine';
import { ProductCard } from './ProductCard';
import { SmartSearchBar } from './SmartSearchBar';

export const CatalogExplorer: React.FC = () => {
  const { products, catalogFilters, setCatalogFilters, dict, locale } = useMarketplace();

  const activeCategoryObj = useMemo(
    () => PRODUCT_CATEGORIES.find((c) => c.name === catalogFilters.category),
    [catalogFilters.category]
  );

  const filteredProducts = useMemo(() => {
    const base = filterAndSortProducts(products, {
      ...catalogFilters,
      query: undefined,
    });
    const q = catalogFilters.query?.trim();
    if (!q) return base;
    return base.filter((p) => matchesLocalizedProductQuery(p, q, locale));
  }, [products, catalogFilters, locale]);

  const resetFilters = () => {
    setCatalogFilters({ sortBy: 'featured' });
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-[#9A6B2F]">{dict.catalogEyebrow}</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1F1A17]">
            {dict.catalogTitle}
          </h1>
        </div>
        <div className="w-full md:w-96">
          <SmartSearchBar variant="compact" />
        </div>
      </header>

      <div className="mt-8 grid lg:grid-cols-12 gap-8 items-start">
        {/* Multi-facet Filter Sidebar */}
        <aside className="lg:col-span-3 bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-5 shadow-xs">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-semibold text-[#18181B] inline-flex items-center gap-2">
              <SlidersHorizontal className="w-4 h-4 text-[#9A6B2F]" aria-hidden="true" />
              <span>{dict.catalogFiltersTitle}</span>
            </h2>
            <button
              type="button"
              onClick={resetFilters}
              className="text-xs font-medium text-[#9A6B2F] hover:text-[#18181B] inline-flex items-center gap-1"
            >
              <X className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{dict.resetLabel}</span>
            </button>
          </div>

          <div>
            <label htmlFor="filter-category" className="block text-xs font-semibold text-[#18181B] mb-1.5">
              {dict.categoryLabel}
            </label>
            <select
              id="filter-category"
              value={catalogFilters.category || 'ALL'}
              onChange={(e) =>
                setCatalogFilters((prev) => ({
                  ...prev,
                  category: e.target.value,
                  subcategory: 'ALL',
                }))
              }
              className="w-full px-3 py-2 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
            >
              <option value="ALL">{dict.all12Categories}</option>
              {PRODUCT_CATEGORIES.map((c) => (
                <option key={c.id} value={c.name}>
                  {c.code}. {translateCategoryName(c.name, locale)}
                </option>
              ))}
            </select>
          </div>

          {activeCategoryObj && (
            <div>
              <label htmlFor="filter-subcategory" className="block text-xs font-semibold text-[#18181B] mb-1.5">
                {dict.subcategoryLabel}
              </label>
              <select
                id="filter-subcategory"
                value={catalogFilters.subcategory || 'ALL'}
                onChange={(e) =>
                  setCatalogFilters((prev) => ({ ...prev, subcategory: e.target.value }))
                }
                className="w-full px-3 py-2 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
              >
                <option value="ALL">{dict.allSubcategories}</option>
                {activeCategoryObj.subcategories.map((sub) => (
                  <option key={sub} value={sub}>
                    {translateSubcategory(sub, locale)}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div>
            <label htmlFor="filter-brand" className="block text-xs font-semibold text-[#18181B] mb-1.5">
              {dict.brandLabel}
            </label>
            <select
              id="filter-brand"
              value={catalogFilters.brand || 'ALL'}
              onChange={(e) => setCatalogFilters((prev) => ({ ...prev, brand: e.target.value }))}
              className="w-full px-3 py-2 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
            >
              <option value="ALL">{dict.allBrands}</option>
              {INTERNATIONAL_BRANDS.map((b) => (
                <option key={b.id} value={b.name}>
                  {b.name}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-origin" className="block text-xs font-semibold text-[#18181B] mb-1.5">
              {dict.originCountryLabel}
            </label>
            <select
              id="filter-origin"
              value={catalogFilters.originCountry || 'ALL'}
              onChange={(e) =>
                setCatalogFilters((prev) => ({ ...prev, originCountry: e.target.value }))
              }
              className="w-full px-3 py-2 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
            >
              <option value="ALL">{dict.allCountries}</option>
              <option value="Italy">{translateCountry('Italy', locale)}</option>
              <option value="Germany">{translateCountry('Germany', locale)}</option>
              {ORIGIN_COUNTRIES.map((o) => (
                <option key={o.id} value={o.name}>
                  {translateCountry(o.name, locale)}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="filter-max-price" className="block text-xs font-semibold text-[#18181B] mb-1.5">
              {dict.maxUnitPriceLabel}{' '}
              {catalogFilters.maxPriceUsd ? (
                <span dir="ltr">${catalogFilters.maxPriceUsd}</span>
              ) : (
                dict.anyPriceLabel
              )}
            </label>
            <input
              id="filter-max-price"
              type="range"
              min={10}
              max={10000}
              step={10}
              value={catalogFilters.maxPriceUsd ?? 10000}
              onChange={(e) => {
                const v = Number(e.target.value);
                setCatalogFilters((prev) => ({
                  ...prev,
                  maxPriceUsd: v >= 10000 ? undefined : v,
                }));
              }}
              className="w-full accent-[#9A6B2F]"
            />
          </div>

          <div className="space-y-2.5 pt-2 border-t border-[#E5E7EB]">
            <label className="flex items-center gap-2 text-xs text-[#18181B] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(catalogFilters.wholesaleOnly)}
                onChange={(e) =>
                  setCatalogFilters((prev) => ({ ...prev, wholesaleOnly: e.target.checked }))
                }
                className="rounded border-[#E5E7EB] accent-[#9A6B2F]"
              />
              <span>{dict.wholesalePricingFilter}</span>
            </label>

            <label className="flex items-center gap-2 text-xs text-[#18181B] cursor-pointer">
              <input
                type="checkbox"
                checked={Boolean(catalogFilters.inStockOnly)}
                onChange={(e) =>
                  setCatalogFilters((prev) => ({ ...prev, inStockOnly: e.target.checked }))
                }
                className="rounded border-[#E5E7EB] accent-[#9A6B2F]"
              />
              <span>{dict.inStockOnlyFilter}</span>
            </label>
          </div>
        </aside>

        {/* Product Results Grid */}
        <div className="lg:col-span-9 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3 bg-white border border-[#E5E7EB] rounded-xl px-4 py-3">
            <p className="text-xs text-[#52525B] tabular-nums">
              {dict.showingWord}{' '}
              <strong className="text-[#18181B]">{filteredProducts.length}</strong>{' '}
              {dict.listingsWord}
              {catalogFilters.query ? ` ${dict.forQueryWord} "${catalogFilters.query}"` : ''}
            </p>

            <div className="flex items-center gap-2">
              <label htmlFor="sort-select" className="text-xs text-[#52525B]">
                {dict.sortByLabel}
              </label>
              <select
                id="sort-select"
                value={catalogFilters.sortBy || 'featured'}
                onChange={(e) =>
                  setCatalogFilters((prev) => ({
                    ...prev,
                    sortBy: e.target.value as typeof catalogFilters.sortBy,
                  }))
                }
                className="px-2.5 py-1.5 bg-[#FAFAFA] border border-[#E5E7EB] rounded-lg text-xs font-medium text-[#18181B]"
              >
                <option value="featured">{dict.sortFeatured}</option>
                <option value="price_asc">{dict.sortPriceAsc}</option>
                <option value="price_desc">{dict.sortPriceDesc}</option>
                <option value="rating_desc">{dict.sortRatingDesc}</option>
                <option value="newest">{dict.sortNewest}</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-12 text-center">
              <h3 className="font-display text-2xl font-semibold text-[#18181B]">
                {dict.noCatalogMatchesTitle}
              </h3>
              <p className="mt-2 text-sm text-[#52525B]">
                {dict.noCatalogMatchesDesc}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="mt-5 px-5 py-2.5 bg-[#18181B] text-white text-sm font-semibold rounded-lg hover:bg-[#27272A]"
              >
                {dict.clearAllFilters}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
