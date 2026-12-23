import React, { useState } from 'react';
import { Coffee, Heart, Scale, ShoppingBag, Star } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { translateProduct } from '../i18n';
import { Product } from '../types/marketplace';
import {
  buildProductWhatsAppUrl,
  formatCurrency,
  OFFICIAL_WHATSAPP_NUMBER_DISPLAY,
} from '../utils/marketplaceEngine';
import { WhatsAppIcon } from './WhatsAppIcon';

interface ProductCardProps {
  product: Product;
}

export const ProductCard: React.FC<ProductCardProps> = ({ product }) => {
  const {
    currency,
    dict,
    locale,
    navigate,
    addToCart,
    setCartOpen,
    wishlistIds,
    toggleWishlist,
    compareIds,
    toggleCompare,
  } = useMarketplace();
  const [imgFailed, setImgFailed] = useState(false);

  const localized = translateProduct(product, locale);
  const isWishlisted = wishlistIds.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const discountedUsd =
    product.specialOfferPct && product.specialOfferPct > 0
      ? product.priceUsd * (1 - product.specialOfferPct / 100)
      : product.priceUsd;
  const whatsappUrl = buildProductWhatsAppUrl(product, currency, undefined, discountedUsd);

  const provenanceLabel =
    product.dataOrigin === 'seller_listed'
      ? dict.provenanceSeller
      : dict.provenanceReference;

  return (
    <article className="group bg-white border border-[#E5E7EB] rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:border-[#9A6B2F] hover:shadow-md">
      <div className="relative aspect-[4/3] bg-[#F8F7F4] overflow-hidden">
        {!imgFailed && product.imageUrl ? (
          <button
            type="button"
            onClick={() => navigate('product', { productId: product.id })}
            aria-label={`${dict.viewDetailsPrefix} ${localized.name}`}
            className="w-full h-full block text-start focus-visible:outline-2 focus-visible:outline-[#9A6B2F]"
          >
            <img
              src={product.imageUrl}
              alt={localized.name}
              referrerPolicy="no-referrer"
              onError={() => setImgFailed(true)}
              className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => navigate('product', { productId: product.id })}
            className="w-full h-full flex flex-col items-center justify-center p-4 bg-gradient-to-br from-[#F8F7F4] to-[#EFECE6] text-[#52525B]"
          >
            <Coffee className="w-8 h-8 mb-2 text-[#9A6B2F]" aria-hidden="true" />
            <span className="text-xs font-medium text-center line-clamp-2">{localized.name}</span>
          </button>
        )}

        <div className="absolute top-2.5 end-2.5 flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => toggleWishlist(product.id)}
            aria-label={
              isWishlisted
                ? `${dict.removeWishlistPrefix} ${localized.name}`
                : `${dict.saveWishlistPrefix} ${localized.name}`
            }
            className={`p-2 rounded-lg border transition-colors ${
              isWishlisted
                ? 'bg-[#18181B] text-white border-[#18181B]'
                : 'bg-white/95 text-[#52525B] border-[#E5E7EB] hover:text-[#18181B]'
            }`}
          >
            <Heart className={`w-3.5 h-3.5 ${isWishlisted ? 'fill-current' : ''}`} />
          </button>
          <button
            type="button"
            onClick={() => toggleCompare(product.id)}
            aria-label={
              isCompared
                ? `${dict.removeComparePrefix} ${localized.name}`
                : `${dict.comparePrefix} ${localized.name}`
            }
            className={`p-2 rounded-lg border transition-colors ${
              isCompared
                ? 'bg-[#9A6B2F] text-white border-[#9A6B2F]'
                : 'bg-white/95 text-[#52525B] border-[#E5E7EB] hover:text-[#18181B]'
            }`}
          >
            <Scale className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div>
          <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-[#52525B]">
            <span className="truncate">
              {product.brand} · {localized.originCountry}
            </span>
            <span className="shrink-0">{provenanceLabel}</span>
          </div>

          <h3 className="mt-1.5 font-sans text-[15px] font-semibold text-[#18181B] leading-snug line-clamp-2">
            <button
              type="button"
              onClick={() => navigate('product', { productId: product.id })}
              className="text-start hover:text-[#9A6B2F] transition-colors"
            >
              {localized.name}
            </button>
          </h3>

          <div className="mt-1.5 flex items-center gap-2 text-xs text-[#52525B]">
            <span>{localized.subcategory}</span>
            <span aria-hidden="true">·</span>
            <span className="inline-flex items-center gap-1 tabular-nums">
              <Star className="w-3 h-3 text-[#9A6B2F] fill-[#9A6B2F]" aria-hidden="true" />
              {product.ratingAvg > 0 ? product.ratingAvg.toFixed(1) : dict.newRatingLabel}
            </span>
          </div>
        </div>

        <div className="pt-3 border-t border-[#E5E7EB] flex items-end justify-between gap-3">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="font-mono-tabular text-base font-semibold text-[#18181B]">
                {formatCurrency(discountedUsd, currency)}
              </span>
              {product.specialOfferPct ? (
                <span className="font-mono-tabular text-xs text-[#71717A] line-through">
                  {formatCurrency(product.priceUsd, currency)}
                </span>
              ) : null}
            </div>
            {product.wholesalePriceUsd !== undefined && (
              <p className="text-[11px] text-[#52525B] font-mono-tabular mt-0.5">
                {dict.wholesaleFrom} {formatCurrency(product.wholesalePriceUsd, currency)} ({product.wholesaleMinQty}+)
              </p>
            )}
          </div>

          <button
            type="button"
            disabled={product.stock <= 0}
            onClick={() => {
              addToCart(product, 1, false);
              setCartOpen(true);
            }}
            aria-label={`${dict.addToCartPrefix} ${localized.name}`}
            className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold rounded-lg bg-[#18181B] text-white hover:bg-[#27272A] disabled:opacity-40 transition-colors whitespace-nowrap shrink-0"
          >
            <ShoppingBag className="w-3.5 h-3.5" aria-hidden="true" />
            <span>{product.stock > 0 ? dict.addToCart : dict.outOfStock}</span>
          </button>
        </div>

        <div className="pt-2.5 border-t border-[#E5E7EB] space-y-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#18181B]">
            <WhatsAppIcon className="w-4 h-4 text-[#15803D] shrink-0" />
            <span className="font-mono-tabular">
              {dict.whatsappColonPrefix}{' '}
              <span dir="ltr">{OFFICIAL_WHATSAPP_NUMBER_DISPLAY}</span>
            </span>
          </div>
          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${dict.contactWhatsAppPrefix} ${localized.name}`}
            className="w-full inline-flex items-center justify-center gap-2 px-3 py-2 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-[#0B1D11] text-[11px] font-bold tracking-wide uppercase transition-colors"
          >
            <WhatsAppIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{dict.contactAboutProduct}</span>
          </a>
        </div>
      </div>
    </article>
  );
};
