import React, { useMemo, useState } from 'react';
import { ArrowRight, Globe2, Info } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { INTERNATIONAL_BRANDS, ORIGIN_COUNTRIES } from '../data/brandsAndOrigins';
import { translateBrand, translateOrigin } from '../i18n';
import { ProductCard } from './ProductCard';

export const BrandsDirectory: React.FC = () => {
  const { navigate, products, dict, locale } = useMarketplace();
  const [segment, setSegment] = useState<'all' | 'coffee' | 'equipment'>('all');

  const visibleBrands = useMemo(
    () =>
      INTERNATIONAL_BRANDS.filter((b) => segment === 'all' || b.segment === segment),
    [segment]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-[#9A6B2F]">{dict.brandsPageEyebrow}</p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1F1A17]">
            {dict.brandsPageTitle}
          </h1>
        </div>

        <nav aria-label={dict.brandsPageTitle} className="flex items-center gap-1 p-1 bg-[#F8F7F4] border border-[#E6E0D6] rounded-lg">
          {[
            { id: 'all', label: `${dict.brandsTabAll} (${INTERNATIONAL_BRANDS.length})` },
            { id: 'coffee', label: dict.brandsTabCoffee },
            { id: 'equipment', label: dict.brandsTabEquipment },
          ].map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setSegment(tab.id as typeof segment)}
              className={`px-3 py-1.5 text-xs font-semibold rounded-md transition-colors whitespace-nowrap ${
                segment === tab.id ? 'bg-white text-[#18181B] shadow-xs border border-[#E5E7EB]' : 'text-[#52525B] hover:text-[#18181B]'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </nav>
      </header>

      <div className="bg-[#F8F7F4] border border-[#E6E0D6] rounded-xl p-4 flex items-start gap-3 text-xs text-[#52525B]">
        <Info className="w-4 h-4 text-[#9A6B2F] shrink-0 mt-0.5" aria-hidden="true" />
        <p>{dict.brandsDisclaimer}</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {visibleBrands.map((brand) => {
          const listingCount = products.filter(
            (p) => p.brand.toLowerCase() === brand.name.toLowerCase()
          ).length;
          const localizedBrand = translateBrand(brand, locale);
          return (
            <article key={brand.id} className="bg-white border border-[#E5E7EB] hover:border-[#9A6B2F] rounded-xl p-5 flex flex-col justify-between gap-4 transition-colors">
              <div>
                <div className="flex items-center justify-between text-xs text-[#52525B]">
                  <span>{brand.segment === 'coffee' ? dict.brandsCoffeeRoaster : dict.brandsEquipmentMfg}</span>
                  <span className="font-mono-tabular">{dict.bdEstPrefix} {brand.foundedYear}</span>
                </div>
                <h2 className="mt-1.5 font-display text-2xl font-semibold text-[#18181B]">{brand.name}</h2>
                <p className="text-xs text-[#52525B]">{localizedBrand.headquarters}</p>
                <p className="mt-3 text-sm text-[#3F3F46] leading-relaxed">{localizedBrand.summary}</p>
                <p className="mt-3 text-xs text-[#52525B]">{localizedBrand.specialties.join(' · ')}</p>
              </div>

              <div className="pt-3 border-t border-[#E5E7EB] flex items-center justify-between">
                <span className="text-xs text-[#52525B] tabular-nums">
                  {listingCount} {dict.brandsActiveListingsSuffix}
                </span>
                <button
                  type="button"
                  onClick={() => navigate('catalog', { filters: { brand: brand.name } })}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-[#9A6B2F] hover:text-[#18181B]"
                >
                  <span>{dict.brandsFilterProductsBtn}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export const OriginsDirectory: React.FC = () => {
  const { selectedOriginName, navigate, products, dict, locale } = useMarketplace();
  const [activeCountry, setActiveCountry] = useState<string>(selectedOriginName || 'Ethiopia');

  const countryProfile = useMemo(
    () => ORIGIN_COUNTRIES.find((o) => o.name === activeCountry) || ORIGIN_COUNTRIES[0],
    [activeCountry]
  );

  const localizedProfile = translateOrigin(countryProfile, locale);

  const countryProducts = useMemo(
    () =>
      products.filter(
        (p) => p.originCountry.toLowerCase() === countryProfile.name.toLowerCase()
      ),
    [products, countryProfile.name]
  );

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <header className="pb-6 border-b border-[#E5E7EB]">
        <p className="text-xs uppercase tracking-wider font-semibold text-[#9A6B2F]">{dict.originsPageEyebrow}</p>
        <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1F1A17]">
          {dict.originsPageTitle} ({ORIGIN_COUNTRIES.length} {dict.originsCountriesWord})
        </h1>
      </header>

      <nav aria-label={dict.originsPageTitle} className="flex flex-wrap gap-2">
        {ORIGIN_COUNTRIES.map((country) => (
          <button
            key={country.id}
            type="button"
            onClick={() => setActiveCountry(country.name)}
            className={`px-3.5 py-2 text-xs font-semibold rounded-lg border transition-colors ${
              countryProfile.name === country.name
                ? 'bg-[#18181B] text-white border-[#18181B]'
                : 'bg-white text-[#52525B] border-[#E5E7EB] hover:border-[#9A6B2F] hover:text-[#18181B]'
            }`}
          >
            {translateOrigin(country, locale).name}
          </button>
        ))}
      </nav>

      <article className="bg-white border border-[#E5E7EB] rounded-xl overflow-hidden grid lg:grid-cols-12">
        <div className="lg:col-span-5 bg-[#F8F7F4]">
          <img
            src={countryProfile.imageUrl}
            alt={localizedProfile.name}
            referrerPolicy="no-referrer"
            className="w-full h-full min-h-[260px] object-cover"
          />
        </div>
        <div className="lg:col-span-7 p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2 text-xs text-[#9A6B2F] font-semibold uppercase tracking-wider">
            <Globe2 className="w-4 h-4" aria-hidden="true" />
            <span>{localizedProfile.regionLabel}</span>
          </div>
          <h2 className="font-display text-3xl font-semibold text-[#18181B]">
            {localizedProfile.name}
          </h2>
          <p className="text-sm text-[#3F3F46] leading-relaxed">
            {localizedProfile.productionCharacteristics}
          </p>

          <dl className="grid sm:grid-cols-2 gap-4 pt-2 text-xs">
            <div className="bg-[#F8F7F4] p-3.5 rounded-lg border border-[#E6E0D6]">
              <dt className="text-[#52525B] uppercase tracking-wider">{dict.originsFamousRegions}</dt>
              <dd className="mt-1 font-medium text-[#18181B]">{countryProfile.famousRegions.join(', ')}</dd>
            </div>
            <div className="bg-[#F8F7F4] p-3.5 rounded-lg border border-[#E6E0D6]">
              <dt className="text-[#52525B] uppercase tracking-wider">{dict.originsBotanicalVarieties}</dt>
              <dd className="mt-1 font-medium text-[#18181B]">{countryProfile.varieties.join(', ')}</dd>
            </div>
            <div className="bg-[#F8F7F4] p-3.5 rounded-lg border border-[#E6E0D6]">
              <dt className="text-[#52525B] uppercase tracking-wider">{dict.originsHarvestWindow}</dt>
              <dd className="mt-1 font-medium text-[#18181B]">{localizedProfile.harvestWindow}</dd>
            </div>
            <div className="bg-[#F8F7F4] p-3.5 rounded-lg border border-[#E6E0D6]">
              <dt className="text-[#52525B] uppercase tracking-wider">{dict.originsElevationRange}</dt>
              <dd dir="ltr" className="mt-1 font-mono-tabular font-medium text-[#18181B] text-start">{countryProfile.elevationMasl}</dd>
            </div>
          </dl>

          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigate('catalog', { filters: { originCountry: countryProfile.name } })}
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]"
            >
              <span>
                {dict.originsBrowseProductsPrefix} {localizedProfile.name} {dict.originsBrowseProductsSuffix}
              </span>
              <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
            </button>
          </div>
        </div>
      </article>

      {countryProducts.length > 0 && (
        <section>
          <h3 className="font-display text-2xl font-semibold text-[#18181B] mb-4">
            {dict.originsAvailableLotsPrefix} {localizedProfile.name} {dict.originsAvailableLotsSuffix}
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {countryProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
