import React, { useMemo, useState } from 'react';
import { ArrowRight, Building2, Search } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  matchesLocalizedCompanyQuery,
  matchesLocalizedProductQuery,
  translateCategoryName,
  translateCountry,
  translateProduct,
} from '../data/i18n';
import { formatCurrency } from '../utils/marketplaceEngine';

export const SmartSearchBar: React.FC<{ variant?: 'hero' | 'compact' | 'luxury-hero' }> = ({
  variant = 'hero',
}) => {
  const {
    products,
    beverageCompanies,
    dict,
    locale,
    currency,
    navigate,
    setCatalogFilters,
    setBeverageFilters,
  } = useMarketplace();
  const [query, setQuery] = useState('');
  const [focused, setFocused] = useState(false);

  const productSuggestions = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return products
      .filter((p) => p.published && matchesLocalizedProductQuery(p, q, locale))
      .slice(0, 4);
  }, [products, query, locale]);

  const companySuggestions = useMemo(() => {
    const q = query.trim();
    if (!q) return [];
    return beverageCompanies
      .filter((c) => matchesLocalizedCompanyQuery(c, q, locale))
      .slice(0, 3);
  }, [beverageCompanies, query, locale]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFocused(false);
    const trimmed = query.trim();
    if (!trimmed) {
      navigate('catalog');
      return;
    }
    if (productSuggestions.length === 0 && companySuggestions.length > 0) {
      setBeverageFilters((prev) => ({ ...prev, query: trimmed }));
      navigate('beverage-directory', { beverageFilters: { query: trimmed } });
      return;
    }
    setCatalogFilters((prev) => ({ ...prev, query: trimmed }));
    navigate('catalog', { filters: { query: trimmed } });
  };

  const isLuxuryHero = variant === 'luxury-hero';
  const placeholderText = isLuxuryHero ? dict.heroSearchPlaceholder : dict.searchPlaceholder;

  return (
    <div className="relative w-full">
      <form onSubmit={handleSubmit} className="relative flex items-center">
        <Search
          className={`absolute start-4 text-[#52525B] pointer-events-none ${
            isLuxuryHero ? 'w-5 h-5' : variant === 'hero' ? 'w-5 h-5' : 'w-4 h-4'
          }`}
          aria-hidden="true"
        />
        <input
          type="search"
          value={query}
          onFocus={() => setFocused(true)}
          onBlur={() => setTimeout(() => setFocused(false), 180)}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholderText}
          aria-label={placeholderText}
          className={
            isLuxuryHero
              ? 'w-full bg-white text-[#18181B] placeholder-[#71717A] border border-[#E6E0D6] focus:border-[#9A6B2F] focus:outline-none rounded-xl ps-12 pe-32 py-3.5 text-sm sm:text-[15px] shadow-md'
              : `w-full bg-white text-[#18181B] placeholder-[#71717A] border border-[#E5E7EB] focus:border-[#9A6B2F] focus:outline-none rounded-xl ${
                  variant === 'hero' ? 'ps-11 pe-28 py-3.5 text-sm shadow-sm' : 'ps-10 pe-24 py-2.5 text-sm'
                }`
          }
        />
        <button
          type="submit"
          className={
            isLuxuryHero
              ? 'absolute end-1.5 px-6 sm:px-8 py-2.5 text-xs sm:text-sm font-semibold rounded-lg bg-[#9A6B2F] hover:bg-[#825824] border border-[#9A6B2F] text-white transition-colors whitespace-nowrap shadow-sm'
              : `absolute end-1.5 px-4 font-semibold bg-[#18181B] text-white hover:bg-[#27272A] rounded-lg transition-colors whitespace-nowrap ${
                  variant === 'hero' ? 'py-2 text-xs' : 'py-1.5 text-xs'
                }`
          }
        >
          {dict.searchButton}
        </button>
      </form>

      {focused && (productSuggestions.length > 0 || companySuggestions.length > 0) && (
        <div
          role="listbox"
          aria-label={dict.searchSuggestionsAria}
          className="absolute z-40 mt-2 w-full bg-white border border-[#E6E0D6] rounded-xl shadow-xl divide-y divide-[#F4F1EC] overflow-hidden"
        >
          {productSuggestions.map((item) => {
            const localized = translateProduct(item, locale);
            return (
              <button
                key={item.id}
                type="button"
                onMouseDown={(e) => {
                  e.preventDefault();
                  setFocused(false);
                  navigate('product', { productId: item.id });
                }}
                className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-start hover:bg-[#F8F7F4] transition-colors"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#18181B] truncate">{localized.name}</p>
                  <p className="text-xs text-[#52525B] truncate">
                    {item.brand} · {translateCategoryName(item.category, locale)} ·{' '}
                    {translateCountry(item.originCountry, locale)} · {item.sku}
                  </p>
                </div>
                <div className="flex items-center gap-2 shrink-0">
                  <span className="font-mono-tabular text-xs font-semibold text-[#18181B]">
                    {formatCurrency(item.priceUsd, currency)}
                  </span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#9A6B2F] rtl:rotate-180" aria-hidden="true" />
                </div>
              </button>
            );
          })}

          {companySuggestions.map((comp) => (
            <button
              key={comp.id}
              type="button"
              onMouseDown={(e) => {
                e.preventDefault();
                setFocused(false);
                navigate('beverage-directory', {
                  selectedCompanyId: comp.id,
                  beverageViewMode: 'grid',
                });
              }}
              className="w-full px-4 py-2.5 flex items-center justify-between gap-3 text-start hover:bg-[#F8F7F4] transition-colors"
            >
              <div className="min-w-0 flex items-center gap-2.5">
                <Building2 className="w-4 h-4 text-[#9A6B2F] shrink-0" aria-hidden="true" />
                <div className="min-w-0">
                  <p className="text-sm font-medium text-[#18181B] truncate">
                    {comp.name} ({translateCountry(comp.country, locale)})
                  </p>
                  <p className="text-xs text-[#52525B] truncate">
                    {dict.directoryManufacturerLabel} · {comp.famousBrands.slice(0, 3).join(', ')}
                  </p>
                </div>
              </div>
              <span className="text-[11px] font-semibold text-[#9A6B2F] shrink-0">
                {dict.profileLabel}
              </span>
            </button>
          ))}
        </div>
      )}
    </div>
  );
};
