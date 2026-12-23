import React, { useState } from 'react';
import { Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { translateCountry, translateProduct } from '../i18n';
import { formatCurrency, getEffectiveUnitPriceUsd } from '../utils/marketplaceEngine';

export const CartDrawer: React.FC = () => {
  const {
    cart,
    cartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    currency,
    dict,
    locale,
    appliedCouponCode,
    applyCouponCode,
    shippingCountry,
    setShippingCountry,
    cartSummary,
    navigate,
  } = useMarketplace();

  const [couponInput, setCouponInput] = useState(appliedCouponCode);

  if (!cartOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    applyCouponCode(couponInput);
  };

  const localizedCouponError = cartSummary.couponError
    ? cartSummary.couponError === 'Coupon code is inactive.'
      ? dict.couponInactiveError
      : cartSummary.couponError.startsWith('Minimum order')
        ? dict.couponMinOrderError
        : cartSummary.couponError
    : `${dict.couponNotRecognizedPrefix} "${appliedCouponCode}" ${dict.couponNotRecognizedSuffix}`;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40" role="dialog" aria-modal="true" aria-label={dict.shoppingCartAria}>
      <div className="w-full max-w-md bg-white h-full flex flex-col border-s border-[#E6E0D6] shadow-2xl">
        <div className="px-6 py-4 bg-white border-b border-[#E5E7EB] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShoppingBag className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#1F1A17]">
              {dict.cart} ({cartSummary.totalItems})
            </h2>
          </div>
          <button
            type="button"
            onClick={() => setCartOpen(false)}
            aria-label={dict.closeCartAria}
            className="p-2 rounded-lg text-[#52525B] hover:bg-[#F8F7F4]"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-6 space-y-4 bg-[#FAFAFA]">
          {cart.length === 0 ? (
            <div className="text-center py-12">
              <p className="font-display text-2xl text-[#1F1A17]">{dict.emptyCartTitle}</p>
              <p className="mt-2 text-xs text-[#52525B]">
                {dict.emptyCartDesc}
              </p>
              <button
                type="button"
                onClick={() => {
                  setCartOpen(false);
                  navigate('catalog');
                }}
                className="mt-5 px-5 py-2.5 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]"
              >
                {dict.exploreCatalog}
              </button>
            </div>
          ) : (
            cart.map((item) => {
              const unitUsd = getEffectiveUnitPriceUsd(item);
              const isWholesaleApplied =
                item.product.wholesalePriceUsd !== undefined &&
                unitUsd === item.product.wholesalePriceUsd;
              const localizedName = translateProduct(item.product, locale).name;
              return (
                <div
                  key={item.product.id}
                  className="bg-white border border-[#E5E7EB] rounded-xl p-3.5 flex gap-3.5 shadow-2xs"
                >
                  <img
                    src={item.product.imageUrl}
                    alt={localizedName}
                    referrerPolicy="no-referrer"
                    className="w-20 h-20 rounded-lg object-cover bg-[#F8F7F4] shrink-0"
                  />
                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="text-xs font-semibold text-[#18181B] line-clamp-2">
                        {localizedName}
                      </h3>
                      <button
                        type="button"
                        onClick={() => removeFromCart(item.product.id)}
                        aria-label={`${dict.removeItemPrefix} ${localizedName}`}
                        className="text-[#71717A] hover:text-[#DC2626]"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                    <p className="mt-1 text-[11px] text-[#52525B]">
                      {item.product.brand} {isWholesaleApplied ? `· ${dict.wholesaleTierBadge}` : ''}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between">
                      <div className="inline-flex items-center border border-[#E5E7EB] rounded-lg bg-white">
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.product.id, item.quantity - 1)}
                          aria-label={`${dict.decreaseQtyPrefix} ${localizedName}`}
                          className="p-1.5 text-[#52525B] hover:bg-[#F8F7F4]"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="px-2.5 text-xs font-mono-tabular font-semibold text-[#18181B]">
                          {item.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartQty(item.product.id, item.quantity + 1)}
                          aria-label={`${dict.increaseQtyPrefix} ${localizedName}`}
                          className="p-1.5 text-[#52525B] hover:bg-[#F8F7F4]"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <span className="font-mono-tabular text-xs font-semibold text-[#18181B]">
                        {formatCurrency(unitUsd * item.quantity, currency)}
                      </span>
                    </div>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cart.length > 0 && (
          <div className="p-6 bg-white border-t border-[#E5E7EB] space-y-4">
            <form onSubmit={handleApplyCoupon} className="flex gap-2">
              <div className="relative flex-1">
                <Tag className="w-3.5 h-3.5 text-[#9A6B2F] absolute start-3 top-2.5" aria-hidden="true" />
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder={dict.couponPlaceholder}
                  aria-label={dict.couponInputAria}
                  className="w-full ps-8 pe-3 py-2 text-xs border border-[#E5E7EB] rounded-lg uppercase text-[#18181B] focus:border-[#9A6B2F] focus:outline-none"
                />
              </div>
              <button
                type="submit"
                className="px-3.5 py-2 bg-[#F8F7F4] border border-[#E6E0D6] text-[#18181B] text-xs font-semibold rounded-lg hover:bg-[#EFECE6]"
              >
                {dict.applyLabel}
              </button>
            </form>

            {appliedCouponCode && !cartSummary.couponApplied && (
              <p className="text-xs text-[#DC2626]">
                {localizedCouponError}
              </p>
            )}

            {cartSummary.couponApplied && (
              <p className="text-xs text-[#15803D] font-medium">
                {cartSummary.couponApplied.code} ({cartSummary.couponApplied.discountPct}%)
              </p>
            )}

            <div className="flex items-center justify-between text-xs">
              <label htmlFor="cart-ship-country" className="text-[#52525B]">
                {dict.shippingDestination}
              </label>
              <select
                id="cart-ship-country"
                value={shippingCountry}
                onChange={(e) => setShippingCountry(e.target.value)}
                className="px-2 py-1 border border-[#E5E7EB] rounded-md text-xs bg-[#F8F7F4] text-[#18181B]"
              >
                <option value="Morocco">{dict.moroccoLocalReady}</option>
                <option value="France">{translateCountry('France', locale)}</option>
                <option value="Germany">{translateCountry('Germany', locale)}</option>
                <option value="Italy">{translateCountry('Italy', locale)}</option>
                <option value="United Kingdom">{translateCountry('United Kingdom', locale)}</option>
                <option value="United States">{translateCountry('United States', locale)}</option>
                <option value="United Arab Emirates">{translateCountry('United Arab Emirates', locale)}</option>
              </select>
            </div>

            <div className="space-y-1.5 pt-2 border-t border-[#E5E7EB] text-xs">
              <div className="flex justify-between text-[#52525B]">
                <span>{dict.subtotalLabel}</span>
                <span className="font-mono-tabular">{formatCurrency(cartSummary.subtotalUsd, currency)}</span>
              </div>
              {cartSummary.discountUsd > 0 && (
                <div className="flex justify-between text-[#15803D]">
                  <span>{dict.discountLabel}</span>
                  <span className="font-mono-tabular">-{formatCurrency(cartSummary.discountUsd, currency)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#52525B]">
                <span>{dict.estimatedShipping}</span>
                <span className="font-mono-tabular">
                  {cartSummary.shippingUsd === 0 ? dict.freeLabel : formatCurrency(cartSummary.shippingUsd, currency)}
                </span>
              </div>
              <div className="flex justify-between text-sm font-semibold text-[#18181B] pt-1.5 border-t border-[#E5E7EB]">
                <span>{dict.totalLabel}</span>
                <span className="font-mono-tabular">{formatCurrency(cartSummary.totalUsd, currency)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => {
                setCartOpen(false);
                navigate('checkout');
              }}
              className="w-full py-3 bg-[#18181B] text-white text-sm font-semibold rounded-lg hover:bg-[#27272A] transition-colors"
            >
              {dict.checkout}
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
