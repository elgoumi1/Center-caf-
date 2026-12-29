import React from 'react';
import { Globe, Heart, Mail, Phone, ShoppingCart, User } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CURRENCY_RATES, SUPPORTED_LOCALES } from '../data/i18n';
import { CurrencyCode, Locale } from '../types/marketplace';

export const TopContactBar: React.FC = () => {
  const {
    locale,
    setLocale,
    currency,
    setCurrency,
    dict,
    navigate,
    cartSummary,
    setCartOpen,
    wishlistIds,
    firebaseUser,
    userProfile,
    signIn,
    signOut,
  } = useMarketplace();

  return (
    <div className="bg-gradient-to-r from-[#2D170B] via-[#402312] to-[#2D170B] text-[#F9F1E4] border-b border-[#5A341C]/60 text-[12px] relative z-50">
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 min-h-[36px] py-1.5 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        {/* Left: Email & Telephone */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
          <a
            href="mailto:mohamedelgoumi60@gmail.com"
            className="inline-flex items-center gap-1.5 text-[#F9F1E4] hover:text-[#ECC476] transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 text-[#F9F1E4] shrink-0" aria-hidden="true" />
            <span dir="ltr" className="font-medium">
              mohamedelgoumi60@gmail.com
            </span>
          </a>

          <a
            href="tel:+212714640107"
            className="inline-flex items-center gap-1.5 text-[#F9F1E4] hover:text-[#ECC476] transition-colors font-mono-tabular whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#F9F1E4] shrink-0" aria-hidden="true" />
            <span dir="ltr" className="font-medium">
              +212714640107
            </span>
          </a>
        </div>

        {/* Right: Language, Currency, My Account, Wishlist, Cart with red badge */}
        <div className="flex flex-wrap items-center gap-x-3.5 sm:gap-x-4 gap-y-1">
          <div className="inline-flex items-center gap-1">
            <Globe className="w-3.5 h-3.5 text-[#F9F1E4] shrink-0" aria-hidden="true" />
            <label htmlFor="top-locale-select" className="sr-only">
              {dict.languageLabel}
            </label>
            <select
              id="top-locale-select"
              aria-label={dict.languageLabel}
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="bg-transparent font-medium text-[#F9F1E4] focus:outline-none cursor-pointer pe-0.5"
            >
              {SUPPORTED_LOCALES.map((loc) => (
                <option key={loc.code} value={loc.code} className="bg-[#3B2010] text-white">
                  {loc.nativeLabel} ({loc.shortCode})
                </option>
              ))}
            </select>
          </div>

          <div className="inline-flex items-center">
            <label htmlFor="top-currency-select" className="sr-only">
              {dict.currencyLabel}
            </label>
            <select
              id="top-currency-select"
              aria-label={dict.currencyLabel}
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-transparent font-semibold text-[#F9F1E4] font-mono-tabular focus:outline-none cursor-pointer"
            >
              {(Object.keys(CURRENCY_RATES) as CurrencyCode[]).map((code) => (
                <option key={code} value={code} className="bg-[#3B2010] text-white">
                  {code === 'USD' ? '$ USD' : CURRENCY_RATES[code].label}
                </option>
              ))}
            </select>
          </div>

          {firebaseUser ? (
            <button
              type="button"
              onClick={signOut}
              title={userProfile?.displayName || firebaseUser.email || dict.refMyAccount}
              className="inline-flex items-center gap-1 text-[#F9F1E4] hover:text-[#ECC476] transition-colors whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span className="max-w-[100px] truncate">
                {userProfile?.displayName || dict.refMyAccount}
              </span>
            </button>
          ) : (
            <button
              type="button"
              onClick={signIn}
              className="inline-flex items-center gap-1 text-[#F9F1E4] hover:text-[#ECC476] transition-colors whitespace-nowrap"
            >
              <User className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
              <span>{dict.refMyAccount}</span>
            </button>
          )}

          <button
            type="button"
            onClick={() => navigate('wishlist')}
            className="inline-flex items-center gap-1 text-[#F9F1E4] hover:text-[#ECC476] transition-colors whitespace-nowrap"
          >
            <Heart className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
            <span>
              {dict.refWishlist}{wishlistIds.length > 0 ? ` (${wishlistIds.length})` : ''}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`${dict.cart} (${cartSummary.totalItems})`}
            className="relative hidden lg:inline-flex items-center pe-3.5 text-[#F9F1E4] hover:text-[#ECC476] transition-colors shrink-0"
          >
            <ShoppingCart className="w-4 h-4" aria-hidden="true" />
            <span
              data-testid="header-cart-badge"
              className="absolute -top-1.5 end-0 min-w-[17px] h-[17px] px-1 rounded-full bg-[#DC2626] text-white text-[10px] font-bold leading-none flex items-center justify-center tabular-nums shadow-xs"
            >
              {cartSummary.totalItems}
            </span>
          </button>
        </div>
      </div>
    </div>
  );
};
