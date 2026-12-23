import React from 'react';
import { Trash2 } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { translateProduct } from '../i18n';
import {
  buildProductWhatsAppUrl,
  formatCurrency,
  OFFICIAL_WHATSAPP_NUMBER_DISPLAY,
} from '../utils/marketplaceEngine';
import { ProductCard } from './ProductCard';
import { WhatsAppIcon } from './WhatsAppIcon';

export const CompareView: React.FC = () => {
  const { products, compareIds, toggleCompare, currency, navigate, addToCart, setCartOpen, dict, locale } = useMarketplace();
  const compared = products.filter((p) => compareIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <header className="pb-6 border-b border-[#E5E7EB] flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-[#9A6B2F]">{dict.compareEyebrow}</p>
          <h1 className="mt-1 font-display text-3xl font-semibold text-[#1F1A17]">
            {dict.compareTitle} ({compared.length})
          </h1>
        </div>
        <button
          type="button"
          onClick={() => navigate('catalog')}
          className="text-xs font-semibold text-[#9A6B2F] hover:text-[#18181B]"
        >
          {dict.addMoreProducts}
        </button>
      </header>

      {compared.length === 0 ? (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-12 text-center">
          <p className="text-sm text-[#52525B]">{dict.compareEmptyDesc}</p>
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="mt-4 px-5 py-2.5 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]"
          >
            {dict.browseCatalogBtn}
          </button>
        </div>
      ) : (
        <div className="overflow-x-auto bg-white border border-[#E5E7EB] rounded-xl">
          <table className="w-full text-start border-collapse text-xs">
            <thead>
              <tr className="border-b border-[#E5E7EB] bg-[#F8F7F4]">
                <th className="p-4 text-start font-semibold text-[#52525B] w-44">{dict.specHeader}</th>
                {compared.map((p) => {
                  const localized = translateProduct(p, locale);
                  return (
                    <th key={p.id} className="p-4 text-start min-w-[220px]">
                      <div className="flex items-start justify-between gap-2">
                        <span className="font-semibold text-sm text-[#18181B]">{localized.name}</span>
                        <button
                          type="button"
                          onClick={() => toggleCompare(p.id)}
                          aria-label={`${dict.removeFromComparePrefix} ${localized.name}`}
                          className="text-[#52525B] hover:text-[#9A2E2E]"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </th>
                  );
                })}
              </tr>
            </thead>
            <tbody className="divide-y divide-[#E5E7EB]">
              <tr>
                <td className="p-4 font-medium text-[#52525B]">{dict.brandManufacturerHeader}</td>
                {compared.map((p) => {
                  const localized = translateProduct(p, locale);
                  return (
                    <td key={p.id} className="p-4 text-[#18181B]">{p.brand} · {localized.manufacturer}</td>
                  );
                })}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#52525B]">{dict.originCountryHeader}</td>
                {compared.map((p) => (
                  <td key={p.id} className="p-4 text-[#18181B]">{translateProduct(p, locale).originCountry}</td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#52525B]">{dict.retailPriceHeader}</td>
                {compared.map((p) => (
                  <td key={p.id} className="p-4 font-mono-tabular font-semibold text-[#18181B]">
                    {formatCurrency(p.priceUsd, currency)}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#52525B]">{dict.wholesaleTierHeader}</td>
                {compared.map((p) => (
                  <td key={p.id} className="p-4 font-mono-tabular text-[#18181B]">
                    {p.wholesalePriceUsd ? `${formatCurrency(p.wholesalePriceUsd, currency)} (${p.wholesaleMinQty}+)` : dict.naLabel}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#52525B]">{dict.weightDimensionsHeader}</td>
                {compared.map((p) => (
                  <td key={p.id} dir="ltr" className="p-4 font-mono-tabular text-[#18181B] text-start">
                    {p.unitWeightGrams ? `${p.unitWeightGrams}g` : '—'} · {p.dimensionsCm || '—'}
                  </td>
                ))}
              </tr>
              <tr>
                <td className="p-4 font-medium text-[#52525B]">{dict.actionHeader}</td>
                {compared.map((p) => (
                  <td key={p.id} className="p-4 space-y-2">
                    <button
                      type="button"
                      onClick={() => {
                        addToCart(p, 1, false);
                        setCartOpen(true);
                      }}
                      className="w-full px-3.5 py-2 bg-[#18181B] hover:bg-[#27272A] text-white rounded-lg font-semibold"
                    >
                      {dict.addToCart}
                    </button>
                    <p className="font-mono-tabular text-[11px] font-semibold text-[#18181B] flex items-center gap-1">
                      <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366] shrink-0" />
                      <span>
                        {dict.whatsappColonPrefix}{' '}
                        <span dir="ltr">{OFFICIAL_WHATSAPP_NUMBER_DISPLAY}</span>
                      </span>
                    </p>
                    <a
                      href={buildProductWhatsAppUrl(p, currency)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-[#0B1D11] text-[11px] font-bold"
                    >
                      <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
                      <span>{dict.contactAboutProduct}</span>
                    </a>
                  </td>
                ))}
              </tr>
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export const WishlistView: React.FC = () => {
  const { products, wishlistIds, navigate, dict } = useMarketplace();
  const saved = products.filter((p) => wishlistIds.includes(p.id));

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <header className="pb-6 border-b border-[#E5E7EB]">
        <p className="text-xs uppercase tracking-wider font-semibold text-[#9A6B2F]">{dict.wishlistEyebrow}</p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-[#1F1A17]">
          {dict.wishlistTitle} ({saved.length})
        </h1>
      </header>

      {saved.length === 0 ? (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-12 text-center">
          <p className="text-sm text-[#52525B]">{dict.wishlistEmptyDesc}</p>
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="mt-4 px-5 py-2.5 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]"
          >
            {dict.browseCatalogBtn}
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {saved.map((p) => (
            <ProductCard key={p.id} product={p} />
          ))}
        </div>
      )}
    </div>
  );
};
