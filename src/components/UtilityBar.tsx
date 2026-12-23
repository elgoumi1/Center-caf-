import React from 'react';
import { Globe, Heart, LogIn, LogOut, Package, Scale, Store } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CURRENCY_RATES, SUPPORTED_LOCALES } from '../data/i18n';
import { CurrencyCode, Locale } from '../types/marketplace';
import { PWAInstallButton } from './PWAInstallButton';

export const UtilityBar: React.FC = () => {
  const {
    locale,
    setLocale,
    currency,
    setCurrency,
    dict,
    navigate,
    wishlistIds,
    compareIds,
    orders,
    firebaseUser,
    userProfile,
    signIn,
    signOut,
  } = useMarketplace();

  return (
    <div className="bg-[#FAFAFA] border-b border-[#E5E7EB] text-xs text-[#52525B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-1.5">
        <div className="flex flex-wrap items-center gap-3">
          <div className="flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
            <label htmlFor="locale-select" className="sr-only">
              {dict.languageLabel}
            </label>
            <select
              id="locale-select"
              aria-label={dict.languageLabel}
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="bg-transparent font-medium text-[#18181B] focus:outline-none cursor-pointer"
            >
              {SUPPORTED_LOCALES.map((loc) => (
                <option key={loc.code} value={loc.code} className="bg-white text-[#18181B]">
                  {loc.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          <span className="text-[#D4D4D8]" aria-hidden="true">
            |
          </span>

          <div className="flex items-center gap-1.5">
            <label htmlFor="currency-select" className="sr-only">
              {dict.currencyLabel}
            </label>
            <select
              id="currency-select"
              aria-label={dict.currencyLabel}
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-transparent font-medium text-[#18181B] font-mono-tabular focus:outline-none cursor-pointer"
            >
              {(Object.keys(CURRENCY_RATES) as CurrencyCode[]).map((code) => (
                <option key={code} value={code} className="bg-white text-[#18181B]">
                  {CURRENCY_RATES[code].label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5">
          <button
            type="button"
            onClick={() => navigate('wishlist')}
            className="inline-flex items-center gap-1.5 hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Heart className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {dict.wishlist} ({wishlistIds.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('compare')}
            className="inline-flex items-center gap-1.5 hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Scale className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {dict.compare} ({compareIds.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('orders')}
            className="inline-flex items-center gap-1.5 hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0 tabular-nums"
          >
            <Package className="w-3.5 h-3.5" aria-hidden="true" />
            <span>
              {dict.orderTracking} ({orders.length})
            </span>
          </button>

          <button
            type="button"
            onClick={() => navigate('seller')}
            className="inline-flex items-center gap-1.5 hover:text-[#18181B] transition-colors whitespace-nowrap shrink-0"
          >
            <Store className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
            <span>{dict.utilitySellerPortal}</span>
          </button>

          <PWAInstallButton />

          {firebaseUser ? (
            <div className="flex items-center gap-2">
              <span className="font-medium text-[#18181B] truncate max-w-[140px]">
                {userProfile?.displayName || firebaseUser.email}
              </span>
              <button
                type="button"
                onClick={signOut}
                className="inline-flex items-center gap-1 text-[#9A6B2F] hover:text-[#18181B] font-medium whitespace-nowrap shrink-0"
              >
                <LogOut className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.signOut}</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={signIn}
              className="inline-flex items-center gap-1 font-semibold text-[#18181B] hover:text-[#9A6B2F] transition-colors whitespace-nowrap shrink-0"
            >
              <LogIn className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{dict.signIn}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
