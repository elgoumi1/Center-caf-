import React, { useEffect, useMemo, useState } from 'react';
import {
  Building2,
  ExternalLink,
  Factory,
  Globe2,
  Info,
  MapPin,
  RotateCcw,
  Search,
  X,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  BEVERAGE_INDUSTRY_CATEGORIES,
  WORLD_REGIONS,
} from '../data/beverageDirectory';
import {
  matchesLocalizedCompanyQuery,
  translateBeverageCompany,
  translateBeverageIndustry,
  translateBeverageSubcategory,
  translateCountry,
  translateRegion,
} from '../i18n';
import {
  BeverageCompanyProfile,
  BeverageIndustryId,
  WorldRegion,
} from '../types/marketplace';
import {
  filterBeverageCompanies,
  groupCompaniesByRegion,
} from '../utils/beverageDirectoryEngine';

export const BeverageDirectoryView: React.FC = () => {
  const {
    beverageCompanies,
    beverageFilters,
    setBeverageFilters,
    beverageViewMode: viewMode,
    setBeverageViewMode: setViewMode,
    selectedBeverageCompanyId,
    setSelectedBeverageCompanyId,
    dict,
    locale,
  } = useMarketplace();

  const [selectedCompany, setSelectedCompany] = useState<BeverageCompanyProfile | null>(null);

  const industryLabelMap: Record<BeverageIndustryId, string> = {
    coffee_industry: dict.bdIndustryA,
    non_alcoholic: dict.bdIndustryB,
    specialty_tea_cafe: dict.bdIndustryC,
  };

  useEffect(() => {
    if (selectedBeverageCompanyId) {
      const found = beverageCompanies.find((c) => c.id === selectedBeverageCompanyId) || null;
      if (found) setSelectedCompany(found);
      setSelectedBeverageCompanyId(null);
    }
  }, [selectedBeverageCompanyId, beverageCompanies, setSelectedBeverageCompanyId]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedCompany(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const availableCategories = useMemo(() => {
    if (beverageFilters.industry && beverageFilters.industry !== 'ALL') {
      return (
        BEVERAGE_INDUSTRY_CATEGORIES.find((c) => c.id === beverageFilters.industry)
          ?.subcategories ?? []
      );
    }
    return Array.from(
      new Set(BEVERAGE_INDUSTRY_CATEGORIES.flatMap((c) => c.subcategories))
    );
  }, [beverageFilters.industry]);

  const availableCountries = useMemo(
    () => Array.from(new Set(beverageCompanies.map((c) => c.country))).sort(),
    [beverageCompanies]
  );

  const availableCompanyNames = useMemo(
    () => Array.from(new Set(beverageCompanies.map((c) => c.name))).sort(),
    [beverageCompanies]
  );

  const filteredCompanies = useMemo(() => {
    const base = filterBeverageCompanies(beverageCompanies, {
      ...beverageFilters,
      query: undefined,
    });
    const q = beverageFilters.query?.trim();
    if (!q) return base;
    return base.filter((c) => matchesLocalizedCompanyQuery(c, q, locale));
  }, [beverageCompanies, beverageFilters, locale]);

  const regionGroups = useMemo(
    () => groupCompaniesByRegion(filteredCompanies),
    [filteredCompanies]
  );

  const resetFilters = () => {
    setBeverageFilters({
      query: '',
      industry: 'ALL',
      category: 'ALL',
      region: 'ALL',
      country: 'ALL',
      companyName: 'ALL',
    });
  };

  const localizedModalCompany = selectedCompany
    ? translateBeverageCompany(selectedCompany, locale)
    : null;

  return (
    <div className="space-y-12 pb-16">
      {/* Directory Hero Banner */}
      <header className="bg-[#F8F7F4] text-[#18181B] border-b border-[#E6E0D6]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-12 space-y-6">
          <div className="flex flex-wrap items-start justify-between gap-4">
            <div className="max-w-3xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#9A6B2F]">
                {dict.bdEyebrow}
              </p>
              <h1 className="mt-2 font-display text-4xl sm:text-5xl font-semibold tracking-tight leading-[1.08] text-[#1F1A17]">
                {dict.bdTitle}
              </h1>
              <p className="mt-3 text-base text-[#52525B] leading-relaxed">
                {dict.bdSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 w-full sm:w-auto">
              <div className="flex flex-wrap rounded-lg border border-[#E6E0D6] bg-white p-1 shadow-2xs">
                <button
                  type="button"
                  onClick={() => setViewMode('grid')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    viewMode === 'grid'
                      ? 'bg-[#9A6B2F] text-white'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {dict.manufacturersTabWord} ({filteredCompanies.length})
                </button>
                <button
                  type="button"
                  onClick={() => setViewMode('regions')}
                  className={`px-3 py-1.5 rounded-md text-xs font-semibold transition-colors whitespace-nowrap ${
                    viewMode === 'regions'
                      ? 'bg-[#9A6B2F] text-white'
                      : 'text-[#52525B] hover:text-[#18181B]'
                  }`}
                >
                  {dict.countriesRegionsTab}
                </button>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="relative max-w-3xl">
            <Search
              className="w-4 h-4 text-[#52525B] absolute start-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              type="search"
              value={beverageFilters.query ?? ''}
              onChange={(e) =>
                setBeverageFilters((prev) => ({ ...prev, query: e.target.value }))
              }
              placeholder={dict.bdSearchPlaceholder}
              aria-label={dict.bdSearchAria}
              className="w-full ps-10 pe-4 py-3 rounded-lg bg-white border border-[#E5E7EB] text-sm text-[#18181B] placeholder:text-[#71717A] focus:border-[#9A6B2F] focus:outline-none shadow-xs"
            />
          </div>
        </div>
      </header>

      {/* Three Main Industry Sections (A, B, C) */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-3 gap-6">
          {BEVERAGE_INDUSTRY_CATEGORIES.map((industry) => {
            const isSelected = beverageFilters.industry === industry.id;
            const localizedInd = translateBeverageIndustry(industry, locale);
            return (
              <article
                key={industry.id}
                className={`rounded-xl border overflow-hidden flex flex-col justify-between transition-colors shadow-2xs ${
                  isSelected
                    ? 'bg-white border-[#9A6B2F] ring-1 ring-[#9A6B2F]/25'
                    : 'bg-white border-[#E5E7EB]'
                }`}
              >
                <div>
                  <div className="relative aspect-[16/9] bg-[#F8F7F4] overflow-hidden">
                    <img
                      src={industry.imageUrl}
                      alt={localizedInd.name}
                      referrerPolicy="no-referrer"
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/45 to-transparent flex items-end justify-between p-4 gap-2">
                      <div>
                        <p className="text-[11px] font-mono-tabular uppercase tracking-widest text-[#E8C48A]">
                          {dict.bdCategoryPrefix} {industry.code}
                        </p>
                        <h2 className="font-display text-xl font-semibold text-white">
                          {localizedInd.name}
                        </h2>
                      </div>
                    </div>
                  </div>

                  <div className="p-5 space-y-4">
                    <p className="text-xs text-[#52525B] leading-relaxed">
                      {localizedInd.subtitle}
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {industry.subcategories.map((sub) => {
                        const subActive =
                          beverageFilters.industry === industry.id &&
                          beverageFilters.category === sub;
                        return (
                          <button
                            key={sub}
                            type="button"
                            onClick={() => {
                              setViewMode('grid');
                              setBeverageFilters((prev) => ({
                                ...prev,
                                industry: industry.id,
                                category: subActive ? 'ALL' : sub,
                              }));
                            }}
                            className={`px-2.5 py-1 text-[11px] font-medium rounded border text-start transition-colors ${
                              subActive
                                ? 'bg-[#18181B] text-white border-[#18181B]'
                                : 'bg-[#F8F7F4] text-[#52525B] border-[#E5E7EB] hover:border-[#9A6B2F]'
                            }`}
                          >
                            {translateBeverageSubcategory(sub, locale)}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setViewMode('grid');
                      setBeverageFilters((prev) => ({
                        ...prev,
                        industry: isSelected ? 'ALL' : industry.id,
                        category: 'ALL',
                      }));
                    }}
                    className={`w-full py-2.5 rounded-lg text-xs font-semibold transition-colors ${
                      isSelected
                        ? 'bg-[#9A6B2F] text-white'
                        : 'bg-[#F8F7F4] border border-[#E6E0D6] text-[#18181B] hover:bg-[#EFECE6]'
                    }`}
                  >
                    {isSelected
                      ? dict.bdShowingIndustryBtn
                      : `${dict.bdFilterPrefix} ${localizedInd.name}`}
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </section>

      {/* Filters & Compliance Strip */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-5">
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-4 shadow-2xs">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h2 className="text-sm font-semibold text-[#18181B]">
              {dict.bdFilterHeading}
            </h2>
            <button
              type="button"
              onClick={resetFilters}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#9A6B2F] hover:underline"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{dict.bdResetFilters}</span>
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 text-xs">
            <div>
              <label htmlFor="bd-industry" className="block text-[11px] text-[#52525B] mb-1">
                {dict.bdIndustryLabel}
              </label>
              <select
                id="bd-industry"
                value={beverageFilters.industry ?? 'ALL'}
                onChange={(e) =>
                  setBeverageFilters((prev) => ({
                    ...prev,
                    industry: e.target.value as BeverageIndustryId | 'ALL',
                    category: 'ALL',
                  }))
                }
                className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
              >
                <option value="ALL">{dict.bdAllIndustries}</option>
                <option value="coffee_industry">{dict.bdIndustryA}</option>
                <option value="non_alcoholic">{dict.bdIndustryB}</option>
                <option value="specialty_tea_cafe">{dict.bdIndustryC}</option>
              </select>
            </div>

            <div>
              <label htmlFor="bd-category" className="block text-[11px] text-[#52525B] mb-1">
                {dict.bdCategoryLabel}
              </label>
              <select
                id="bd-category"
                value={beverageFilters.category ?? 'ALL'}
                onChange={(e) =>
                  setBeverageFilters((prev) => ({ ...prev, category: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
              >
                <option value="ALL">{dict.bdAllBeverageCategories}</option>
                {availableCategories.map((cat) => (
                  <option key={cat} value={cat}>
                    {translateBeverageSubcategory(cat, locale)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="bd-region" className="block text-[11px] text-[#52525B] mb-1">
                {dict.bdRegionLabel}
              </label>
              <select
                id="bd-region"
                value={beverageFilters.region ?? 'ALL'}
                onChange={(e) =>
                  setBeverageFilters((prev) => ({
                    ...prev,
                    region: e.target.value as WorldRegion | 'ALL',
                  }))
                }
                className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
              >
                <option value="ALL">{dict.bdAll7Regions}</option>
                {WORLD_REGIONS.map((reg) => (
                  <option key={reg} value={reg}>
                    {translateRegion(reg, locale)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="bd-country" className="block text-[11px] text-[#52525B] mb-1">
                {dict.bdCountryLabel}
              </label>
              <select
                id="bd-country"
                value={beverageFilters.country ?? 'ALL'}
                onChange={(e) =>
                  setBeverageFilters((prev) => ({ ...prev, country: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
              >
                <option value="ALL">{dict.bdAllCountriesWord} ({availableCountries.length})</option>
                {availableCountries.map((country) => (
                  <option key={country} value={country}>
                    {translateCountry(country, locale)}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label htmlFor="bd-company" className="block text-[11px] text-[#52525B] mb-1">
                {dict.bdCompanyLabel}
              </label>
              <select
                id="bd-company"
                value={beverageFilters.companyName ?? 'ALL'}
                onChange={(e) =>
                  setBeverageFilters((prev) => ({ ...prev, companyName: e.target.value }))
                }
                className="w-full px-3 py-2 rounded-lg border border-[#E5E7EB] bg-[#FAFAFA] text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
              >
                <option value="ALL">{dict.bdAllCompaniesWord} ({availableCompanyNames.length})</option>
                {availableCompanyNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content View: Grid OR International Country & Region Directory */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {viewMode === 'grid' ? (
          filteredCompanies.length === 0 ? (
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-10 text-center space-y-3">
              <p className="font-display text-2xl font-semibold text-[#1F1A17]">
                {dict.bdNoMatchesTitle}
              </p>
              <p className="text-xs text-[#52525B]">
                {dict.bdNoMatchesDesc}
              </p>
              <button
                type="button"
                onClick={resetFilters}
                className="px-4 py-2 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]"
              >
                {dict.bdShowAllManufacturers}
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredCompanies.map((company) => {
                const locCompany = translateBeverageCompany(company, locale);
                return (
                  <article
                    key={company.id}
                    className="bg-white border border-[#E5E7EB] rounded-xl p-5 flex flex-col justify-between gap-4 hover:border-[#9A6B2F] transition-colors shadow-2xs"
                  >
                    <div className="space-y-3">
                      {/* Header: Monogram emblem + Name + Country */}
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-center gap-3 min-w-0">
                          <div
                            className="w-12 h-12 rounded-lg flex items-center justify-center text-white font-display text-lg font-bold shrink-0"
                            style={{ backgroundColor: company.accentHex }}
                            aria-hidden="true"
                          >
                            {company.monogram}
                          </div>
                          <div className="min-w-0">
                            <h3 className="text-base font-bold text-[#18181B] truncate">
                              {company.name}
                            </h3>
                            <p className="text-xs text-[#52525B] truncate">
                              <span aria-hidden="true">{company.countryFlag} </span>
                              {locCompany.country} · {locCompany.region}
                            </p>
                          </div>
                        </div>
                      </div>

                      <p className="text-[11px] font-semibold uppercase tracking-wider text-[#9A6B2F]">
                        {industryLabelMap[company.industry]}
                      </p>

                      <p className="text-xs text-[#52525B] line-clamp-3 leading-relaxed">
                        {locCompany.description}
                      </p>

                      <div className="space-y-1.5 text-[11px] text-[#52525B]">
                        <p className="truncate">
                          <strong className="text-[#18181B]">{dict.bdCategoriesField}</strong>{' '}
                          {locCompany.categories.join(', ')}
                        </p>
                        <p className="truncate">
                          <strong className="text-[#18181B]">{dict.bdBrandsField}</strong>{' '}
                          {company.famousBrands.slice(0, 4).join(', ')}
                          {company.famousBrands.length > 4 ? ` +${company.famousBrands.length - 4}` : ''}
                        </p>
                      </div>
                    </div>

                    <div className="pt-3 border-t border-[#E5E7EB] flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        onClick={() => setSelectedCompany(company)}
                        className="flex-1 py-2 px-3 rounded-lg bg-[#18181B] text-white text-xs font-semibold hover:bg-[#27272A] transition-colors"
                      >
                        {dict.bdCompanyProfileBtn}
                      </button>

                      {company.officialWebsite ? (
                        <a
                          href={company.officialWebsite}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-lg border border-[#E5E7EB] text-xs font-semibold text-[#18181B] hover:border-[#9A6B2F] transition-colors"
                        >
                          <span>{dict.bdVisitOfficialWebsite}</span>
                          <ExternalLink className="w-3.5 h-3.5" aria-hidden="true" />
                        </a>
                      ) : (
                        <span className="py-2 px-3 rounded-lg border border-[#E5E7EB] text-[11px] text-[#52525B]">
                          {dict.bdWebsiteUnverified}
                        </span>
                      )}
                    </div>
                  </article>
                );
              })}
            </div>
          )
        ) : (
          /* International Country & Region Directory */
          <div className="space-y-8">
            {regionGroups.map((group) => {
              const locRegion = translateRegion(group.region, locale);
              return (
                <div
                  key={group.region}
                  className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4 shadow-2xs"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#E5E7EB]">
                    <div className="flex items-center gap-2">
                      <Globe2 className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
                      <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
                        {locRegion}
                      </h2>
                    </div>
                    <p className="text-xs text-[#52525B] font-mono-tabular">
                      {group.companies.length}{' '}
                      {group.companies.length === 1 ? dict.bdManufacturerSingular : dict.bdManufacturerPlural}{' '}
                      · {group.countries.length}{' '}
                      {group.countries.length === 1 ? dict.bdCountrySingular : dict.bdCountryPlural}
                    </p>
                  </div>

                  {group.companies.length === 0 ? (
                    <p className="text-xs text-[#52525B]">
                      {dict.bdNoRegionMatchesPrefix} {locRegion}.
                    </p>
                  ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                      {group.companies.map((c) => (
                        <div
                          key={c.id}
                          className="p-4 rounded-lg border border-[#E5E7EB] bg-[#F8F7F4] flex items-center justify-between gap-3"
                        >
                          <div className="min-w-0">
                            <p className="text-xs text-[#52525B]">
                              <span aria-hidden="true">{c.countryFlag} </span>
                              {translateCountry(c.country, locale)}
                            </p>
                            <p className="text-sm font-bold text-[#18181B] truncate">
                              {c.name}
                            </p>
                            <p className="text-[11px] text-[#52525B] truncate">
                              {c.famousBrands.slice(0, 2).join(' · ')}
                            </p>
                          </div>
                          <button
                            type="button"
                            onClick={() => setSelectedCompany(c)}
                            className="px-3 py-1.5 rounded-md bg-[#18181B] text-white text-[11px] font-semibold hover:bg-[#27272A] shrink-0"
                          >
                            {dict.bdProfileShortBtn}
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        )}
      </section>

      {/* Company Profile Detail Modal */}
      {selectedCompany && localizedModalCompany && (
        <div
          className="fixed inset-0 z-50 bg-black/45 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
          onClick={() => setSelectedCompany(null)}
          role="dialog"
          aria-modal="true"
          aria-labelledby="company-modal-title"
        >
          <div
            className="bg-white border border-[#E6E0D6] rounded-2xl max-w-3xl w-full max-h-[90vh] overflow-y-auto shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Cover Banner */}
            <div className="relative h-44 bg-[#F8F7F4]">
              <img
                src={selectedCompany.imageUrl}
                alt={selectedCompany.name}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedCompany(null)}
                aria-label={dict.bdCloseProfileAria}
                className="absolute top-3 end-3 z-10 p-2 rounded-lg bg-white/90 text-[#18181B] hover:bg-white border border-[#E6E0D6] transition-colors shadow-sm"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent flex items-end p-6">
                <div className="flex items-center gap-4">
                  <div
                    className="w-14 h-14 rounded-xl flex items-center justify-center text-white font-display text-2xl font-bold border border-white/25 shrink-0"
                    style={{ backgroundColor: selectedCompany.accentHex }}
                  >
                    {selectedCompany.monogram}
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-[#E8C48A]">
                      {industryLabelMap[selectedCompany.industry]}
                    </p>
                    <h2
                      id="company-modal-title"
                      className="font-display text-2xl sm:text-3xl font-semibold text-white"
                    >
                      {selectedCompany.name}
                    </h2>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-6 space-y-6">
              {/* Key Facts */}
              <div className="grid sm:grid-cols-3 gap-3 text-xs">
                <div className="p-3.5 rounded-lg bg-[#F8F7F4] border border-[#E6E0D6]">
                  <p className="text-[11px] text-[#52525B] flex items-center gap-1">
                    <Globe2 className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                    <span>{dict.bdCountryRegionFact}</span>
                  </p>
                  <p className="mt-1 font-semibold text-[#18181B]">
                    {selectedCompany.countryFlag} {localizedModalCompany.country} ({localizedModalCompany.region})
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-[#F8F7F4] border border-[#E6E0D6]">
                  <p className="text-[11px] text-[#52525B] flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                    <span>{dict.bdHeadquartersFact}</span>
                  </p>
                  <p className="mt-1 font-semibold text-[#18181B]">
                    {localizedModalCompany.headquarters}
                  </p>
                </div>
                <div className="p-3.5 rounded-lg bg-[#F8F7F4] border border-[#E6E0D6]">
                  <p className="text-[11px] text-[#52525B] flex items-center gap-1">
                    <Building2 className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                    <span>{dict.bdEstablishedFact}</span>
                  </p>
                  <p className="mt-1 font-semibold font-mono-tabular text-[#18181B]">
                    {selectedCompany.foundedYear ? `${dict.bdEstPrefix} ${selectedCompany.foundedYear}` : dict.bdYearUnspecified}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className="space-y-1.5">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#9A6B2F]">
                  {dict.bdCompanyOverview}
                </h3>
                <p className="text-sm text-[#3F3F46] leading-relaxed">
                  {localizedModalCompany.description}
                </p>
              </div>

              {/* Famous Brands & Beverage Categories */}
              <div className="grid sm:grid-cols-2 gap-5">
                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#9A6B2F]">
                    {dict.bdFamousBrands}
                  </h3>
                  <ul className="space-y-1 text-xs text-[#3F3F46]">
                    {selectedCompany.famousBrands.map((brand) => (
                      <li key={brand} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9A6B2F]" aria-hidden="true" />
                        <span>{brand}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="space-y-2">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-[#9A6B2F]">
                    {dict.bdMainBeverageCategories}
                  </h3>
                  <ul className="space-y-1 text-xs text-[#3F3F46]">
                    {localizedModalCompany.categories.map((cat) => (
                      <li key={cat} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#9A6B2F]" aria-hidden="true" />
                        <span>{cat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Manufacturing Activities */}
              <div className="space-y-2">
                <h3 className="text-xs font-bold uppercase tracking-wider text-[#9A6B2F] flex items-center gap-1.5">
                  <Factory className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{dict.bdManufacturingActivities}</span>
                </h3>
                <ul className="space-y-1.5 text-xs text-[#3F3F46]">
                  {localizedModalCompany.manufacturingActivities.map((act) => (
                    <li key={act} className="p-2.5 rounded-lg bg-[#F8F7F4] border border-[#E6E0D6]">
                      {act}
                    </li>
                  ))}
                </ul>
              </div>

              {/* Official Public Contact & Action */}
              <div className="pt-4 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-4">
                <div className="text-xs text-[#52525B] flex items-start gap-2">
                  <Info className="w-4 h-4 shrink-0 mt-0.5 text-[#9A6B2F]" aria-hidden="true" />
                  <span>{localizedModalCompany.publicContactInfo}</span>
                </div>

                {selectedCompany.officialWebsite ? (
                  <a
                    href={selectedCompany.officialWebsite}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg bg-[#18181B] text-white text-xs font-bold uppercase tracking-wider hover:bg-[#27272A] transition-colors"
                  >
                    <span>{dict.bdVisitOfficialWebsite}</span>
                    <ExternalLink className="w-4 h-4" aria-hidden="true" />
                  </a>
                ) : (
                  <span className="px-4 py-2 rounded-lg border border-[#E5E7EB] text-xs text-[#52525B]">
                    {dict.bdOfficialWebsiteUnavailable}
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
