import React, { useMemo, useState } from 'react';
import {
  ArrowLeft,
  CheckCircle2,
  ChevronDown,
  Heart,
  HelpCircle,
  Scale,
  ShoppingBag,
  Sparkles,
  Star,
  Truck,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { translateProduct, translateReview } from '../i18n';
import {
  buildProductJsonLd,
  buildProductWhatsAppUrl,
  formatCurrency,
  OFFICIAL_WHATSAPP_NUMBER_DISPLAY,
} from '../utils/marketplaceEngine';
import {
  buildProductFaqJsonLd,
  getProductDetailsEnrichment,
} from '../utils/productEnrichment';
import { ALL_SHOWCASE_PRODUCTS } from '../data/homepageShowcase';
import { ProductCard } from './ProductCard';
import { WhatsAppIcon } from './WhatsAppIcon';

export const ProductDetailView: React.FC = () => {
  const {
    products,
    selectedProductId,
    navigate,
    currency,
    dict,
    locale,
    addToCart,
    setCartOpen,
    wishlistIds,
    toggleWishlist,
    compareIds,
    toggleCompare,
    reviews,
    addReview,
    submitRfq,
  } = useMarketplace();

  const product = useMemo(
    () =>
      products.find((p) => p.id === selectedProductId) ||
      ALL_SHOWCASE_PRODUCTS.find((p) => p.id === selectedProductId) ||
      products[0],
    [products, selectedProductId]
  );

  const [qty, setQty] = useState(1);
  const [wholesaleMode, setWholesaleMode] = useState(false);
  const [reviewRating, setReviewRating] = useState(5);
  const [reviewComment, setReviewComment] = useState('');
  const [rfqOpen, setRfqOpen] = useState(false);
  const [rfqCompany, setRfqCompany] = useState('');
  const [rfqQty, setRfqQty] = useState(product?.wholesaleMinQty || 20);
  const [rfqCountry, setRfqCountry] = useState('Morocco');
  const [rfqNotes, setRfqNotes] = useState('');
  const [rfqSuccess, setRfqSuccess] = useState<string | null>(null);

  if (!product) return null;

  const localized = translateProduct(product, locale);
  const enrichment = useMemo(
    () => getProductDetailsEnrichment(product, locale),
    [product, locale]
  );
  const productReviews = reviews.filter((r) => r.productId === product.id);
  const relatedProducts = products
    .filter((p) => p.id !== product.id && (p.category === product.category || p.originCountry === product.originCountry))
    .slice(0, 3);

  const isWishlisted = wishlistIds.includes(product.id);
  const isCompared = compareIds.includes(product.id);
  const activeUnitPriceUsd =
    wholesaleMode && product.wholesalePriceUsd !== undefined
      ? product.wholesalePriceUsd
      : product.specialOfferPct
        ? product.priceUsd * (1 - product.specialOfferPct / 100)
        : product.priceUsd;
  const whatsappUrl = buildProductWhatsAppUrl(product, currency, undefined, activeUnitPriceUsd);

  const handleReviewSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!reviewComment.trim()) return;
    await addReview(product.id, reviewRating, reviewComment.trim());
    setReviewComment('');
  };

  const handleRfqSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!rfqCompany.trim()) return;
    const created = await submitRfq({
      buyerCompany: rfqCompany.trim(),
      product,
      quantity: Math.max(1, rfqQty),
      destinationCountry: rfqCountry.trim() || 'Morocco',
      notes: rfqNotes.trim(),
    });
    setRfqSuccess(`${dict.rfqSubmittedPrefix} ${created.id} ${dict.rfqSubmittedToWord} ${localized.sellerName}.`);
    setRfqCompany('');
    setRfqNotes('');
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildProductJsonLd(product)) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(buildProductFaqJsonLd(product, locale)) }}
      />

      <nav aria-label={dict.breadcrumbAria} className="flex flex-wrap items-center gap-2 text-xs text-[#52525B]">
        <a
          href="/?view=catalog"
          onClick={(e) => {
            e.preventDefault();
            navigate('catalog');
          }}
          className="inline-flex items-center gap-1.5 font-semibold text-[#52525B] hover:text-[#18181B]"
        >
          <ArrowLeft className="w-4 h-4 rtl:rotate-180" aria-hidden="true" />
          <span>{dict.backToCatalog}</span>
        </a>
        <span aria-hidden="true">/</span>
        <button
          type="button"
          onClick={() => navigate('catalog', { filters: { category: product.category, subcategory: 'ALL' } })}
          className="hover:text-[#18181B] transition-colors"
        >
          {localized.category}
        </button>
        <span aria-hidden="true">/</span>
        <span className="font-medium text-[#18181B] truncate max-w-xs">{localized.name}</span>
      </nav>

      <article className="grid lg:grid-cols-12 gap-10 items-start">
        {/* Sticky Gallery */}
        <div className="lg:col-span-6 lg:sticky lg:top-24 bg-white border border-[#E5E7EB] rounded-xl overflow-hidden shadow-xs">
          <img
            src={product.imageUrl}
            alt={localized.name}
            referrerPolicy="no-referrer"
            className="w-full aspect-[4/3] object-cover bg-[#F8F7F4]"
          />
          <div className="p-4 border-t border-[#E5E7EB] flex flex-wrap items-center justify-between gap-2 text-xs text-[#52525B]">
            <span>
              {dict.skuLabel}{' '}
              <strong dir="ltr" className="font-mono-tabular text-[#18181B]">{product.sku}</strong>
            </span>
            <span>
              {dict.provenanceLabel}{' '}
              <strong className="text-[#18181B]">
                {product.dataOrigin === 'seller_listed'
                  ? dict.provenanceSellerFull
                  : dict.provenanceVerifiedFull}
              </strong>
            </span>
          </div>
        </div>

        {/* Contiguous Purchase Module */}
        <div className="lg:col-span-6 space-y-6">
          <header>
            <p className="text-xs uppercase tracking-wider font-semibold text-[#9A6B2F]">
              {product.brand} · {localized.category} · {localized.subcategory}
            </p>
            <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1F1A17] leading-tight">
              {localized.name}
            </h1>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-xs text-[#52525B]">
              <span>
                {dict.manufacturerLabel} <strong className="text-[#18181B]">{localized.manufacturer}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span>
                {dict.originLabel} <strong className="text-[#18181B]">{localized.originCountry}</strong>
              </span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="w-3.5 h-3.5 text-[#B47B2B] fill-[#B47B2B]" aria-hidden="true" />
                {product.ratingAvg > 0 ? product.ratingAvg.toFixed(1) : dict.newRatingLabel} ({productReviews.length} {dict.reviewsWord})
              </span>
            </div>
          </header>

          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-5 shadow-xs">
            {product.wholesalePriceUsd !== undefined && (
              <div className="grid grid-cols-2 gap-2 p-1 bg-[#F8F7F4] border border-[#E6E0D6] rounded-lg">
                <button
                  type="button"
                  onClick={() => {
                    setWholesaleMode(false);
                    setQty(1);
                  }}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors ${
                    !wholesaleMode ? 'bg-white text-[#18181B] shadow-xs border border-[#E5E7EB]' : 'text-[#52525B]'
                  }`}
                >
                  {dict.retailUnit}
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setWholesaleMode(true);
                    setQty(product.wholesaleMinQty || 10);
                  }}
                  className={`py-2 text-xs font-semibold rounded-md transition-colors ${
                    wholesaleMode ? 'bg-white text-[#18181B] shadow-xs border border-[#E5E7EB]' : 'text-[#52525B]'
                  }`}
                >
                  {dict.wholesaleTabPrefix} ({product.wholesaleMinQty}+ {dict.moqWord})
                </button>
              </div>
            )}

            <div className="flex items-baseline justify-between gap-4">
              <div>
                <p className="font-mono-tabular text-3xl font-semibold text-[#18181B]">
                  {formatCurrency(activeUnitPriceUsd, currency)}
                </p>
                <p className="mt-1 text-xs text-[#52525B]">
                  {product.stock > 0 ? `${dict.inStock} (${product.stock} ${dict.availableWord})` : dict.outOfStock} · {dict.sellerWord} {localized.sellerName}
                </p>
              </div>

              <div className="flex items-center gap-2">
                <label htmlFor="pdp-qty" className="text-xs font-medium text-[#52525B]">
                  {dict.qtyWord}
                </label>
                <input
                  id="pdp-qty"
                  type="number"
                  min={wholesaleMode ? product.wholesaleMinQty || 1 : 1}
                  max={Math.max(1, product.stock)}
                  value={qty}
                  onChange={(e) => setQty(Math.max(1, Number(e.target.value) || 1))}
                  className="w-20 px-2.5 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-mono-tabular text-[#18181B]"
                />
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                disabled={product.stock <= 0}
                onClick={() => {
                  addToCart(product, qty, wholesaleMode);
                  setCartOpen(true);
                }}
                className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3 bg-[#18181B] text-white text-sm font-semibold rounded-lg hover:bg-[#27272A] disabled:opacity-40 transition-colors"
              >
                <ShoppingBag className="w-4 h-4" aria-hidden="true" />
                <span>{dict.addToCart}</span>
              </button>

              <button
                type="button"
                onClick={() => setRfqOpen((v) => !v)}
                className="px-4 py-3 border border-[#E5E7EB] text-[#18181B] text-sm font-semibold rounded-lg hover:bg-[#F8F7F4] transition-colors"
              >
                {dict.requestQuote}
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={dict.toggleWishlistAria}
                className={`p-3 border rounded-lg transition-colors ${
                  isWishlisted ? 'bg-[#18181B] text-white border-[#18181B]' : 'border-[#E5E7EB] text-[#18181B] hover:border-[#9A6B2F]'
                }`}
              >
                <Heart className={`w-4 h-4 ${isWishlisted ? 'fill-current' : ''}`} />
              </button>

              <button
                type="button"
                onClick={() => toggleCompare(product.id)}
                aria-label={dict.toggleCompareAria}
                className={`p-3 border rounded-lg transition-colors ${
                  isCompared ? 'bg-[#9A6B2F] text-white border-[#9A6B2F]' : 'border-[#E5E7EB] text-[#18181B] hover:border-[#9A6B2F]'
                }`}
              >
                <Scale className="w-4 h-4" />
              </button>
            </div>

            <div className="pt-3 border-t border-[#E5E7EB] flex items-start gap-2.5 text-xs text-[#52525B]">
              <Truck className="w-4 h-4 text-[#9A6B2F] shrink-0 mt-0.5" aria-hidden="true" />
              <span>{localized.shippingSummary}</span>
            </div>
          </div>

          {/* Dedicated Product-Level WhatsApp Contact Section */}
          <div className="bg-white border border-[#25D366]/60 rounded-xl p-5 space-y-3.5">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="flex items-center gap-2.5">
                <span className="inline-flex items-center justify-center w-9 h-9 rounded-lg bg-[#25D366] text-[#0B1D11] shrink-0">
                  <WhatsAppIcon className="w-5 h-5" />
                </span>
                <div>
                  <p className="text-xs uppercase tracking-wider font-semibold text-[#15803D]">
                    {dict.directProductInquiry}
                  </p>
                  <p className="font-mono-tabular text-sm font-bold text-[#18181B]">
                    {dict.whatsappColonPrefix}{' '}
                    <span dir="ltr">{OFFICIAL_WHATSAPP_NUMBER_DISPLAY}</span>
                  </p>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap gap-3">
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] text-[#0B1D11] text-xs font-bold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 shrink-0" />
                <span>
                  {dict.whatsappColonPrefix}{' '}
                  <span dir="ltr">{OFFICIAL_WHATSAPP_NUMBER_DISPLAY}</span>
                </span>
              </a>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="flex-1 min-w-[200px] inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg border-2 border-[#25D366] text-[#15803D] hover:bg-[#ECFDF5] text-xs font-bold transition-colors"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#25D366] shrink-0" />
                <span>{dict.askAboutThisProduct}</span>
              </a>
            </div>
          </div>

          {rfqOpen && (
            <form onSubmit={handleRfqSubmit} className="bg-[#F8F7F4] border border-[#E6E0D6] rounded-xl p-5 space-y-3">
              <h2 className="text-base font-semibold text-[#18181B]">
                {dict.rfqFormTitle}
              </h2>
              <div className="grid sm:grid-cols-2 gap-3">
                <input
                  type="text"
                  required
                  placeholder={dict.rfqCompanyPlaceholder}
                  value={rfqCompany}
                  onChange={(e) => setRfqCompany(e.target.value)}
                  className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
                />
                <input
                  type="number"
                  min={1}
                  required
                  placeholder={dict.rfqQtyPlaceholder}
                  value={rfqQty}
                  onChange={(e) => setRfqQty(Number(e.target.value) || 1)}
                  className="px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm font-mono-tabular text-[#18181B]"
                />
              </div>
              <input
                type="text"
                required
                placeholder={dict.rfqCountryPlaceholder}
                value={rfqCountry}
                onChange={(e) => setRfqCountry(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
              />
              <textarea
                rows={2}
                placeholder={dict.rfqNotesPlaceholder}
                value={rfqNotes}
                onChange={(e) => setRfqNotes(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
              />
              <button
                type="submit"
                className="px-4 py-2 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]"
              >
                {dict.submitRfqBtn}
              </button>
              {rfqSuccess && (
                <p className="text-xs text-[#15803D] font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" aria-hidden="true" />
                  <span>{rfqSuccess}</span>
                </p>
              )}
            </form>
          )}

          {/* Description & Technical Specifications */}
          <section className="space-y-4">
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-[#9A6B2F]">
                {dict.productTechDossierLabel}
              </p>
              <h2 className="mt-1 font-display text-2xl font-semibold text-[#18181B]">
                {dict.specsHeading}
              </h2>
            </div>
            <p className="text-sm text-[#3F3F46] leading-relaxed">
              {enrichment.extendedDescription}
            </p>

            <dl className="bg-white border border-[#E5E7EB] rounded-xl divide-y divide-[#E5E7EB] text-sm">
              <div className="px-4 py-3 grid grid-cols-2 gap-3">
                <dt className="text-[#52525B]">{dict.specCountryOfOrigin}</dt>
                <dd className="font-medium text-[#18181B]">{localized.originCountry}</dd>
              </div>
              {product.unitWeightGrams !== undefined && (
                <div className="px-4 py-3 grid grid-cols-2 gap-3">
                  <dt className="text-[#52525B]">{dict.specUnitWeight}</dt>
                  <dd dir="ltr" className="font-mono-tabular font-medium text-[#18181B] text-start">
                    {product.unitWeightGrams} g
                  </dd>
                </div>
              )}
              {product.dimensionsCm && (
                <div className="px-4 py-3 grid grid-cols-2 gap-3">
                  <dt className="text-[#52525B]">{dict.specDimensions}</dt>
                  <dd dir="ltr" className="font-mono-tabular font-medium text-[#18181B] text-start">
                    {product.dimensionsCm}
                  </dd>
                </div>
              )}
              {[...localized.specs, ...enrichment.extraSpecs].map((spec) => (
                <div key={spec.label} className="px-4 py-3 grid grid-cols-2 gap-3">
                  <dt className="text-[#52525B]">{spec.label}</dt>
                  <dd className="font-medium text-[#18181B]">{spec.value}</dd>
                </div>
              ))}
            </dl>
          </section>
        </div>
      </article>

      {/* Usage & Preparation Tips + Product FAQ Section */}
      <section className="pt-8 border-t border-[#E5E7EB] grid lg:grid-cols-12 gap-8 items-start">
        <div className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <Sparkles className="w-5 h-5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#18181B]">
              {dict.productUsageTipsTitle}
            </h2>
          </div>
          <ol className="space-y-3 text-sm text-[#3F3F46] leading-relaxed">
            {enrichment.usageTips.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-3">
                <span className="w-6 h-6 rounded-full bg-[#F8F7F4] border border-[#E6E0D6] text-[#9A6B2F] font-mono-tabular text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{tip}</span>
              </li>
            ))}
          </ol>
        </div>

        <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
          <div className="flex items-center gap-2">
            <HelpCircle className="w-5 h-5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
            <h2 className="font-display text-2xl font-semibold text-[#18181B]">
              {dict.productFaqTitle}
            </h2>
          </div>
          <div className="divide-y divide-[#E5E7EB]">
            {enrichment.faqs.map((faq, idx) => (
              <details key={idx} open={idx === 0} className="group py-3.5 first:pt-1 last:pb-1">
                <summary className="flex items-center justify-between gap-4 cursor-pointer list-none text-sm font-semibold text-[#18181B] hover:text-[#9A6B2F] transition-colors">
                  <span>{faq.question}</span>
                  <ChevronDown
                    className="w-4 h-4 text-[#9A6B2F] shrink-0 transition-transform group-open:rotate-180"
                    aria-hidden="true"
                  />
                </summary>
                <p className="mt-2.5 text-sm text-[#52525B] leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Reviews */}
      <section className="pt-8 border-t border-[#E5E7EB] grid lg:grid-cols-12 gap-8">
        <div className="lg:col-span-7 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#18181B]">
            {dict.productReviewsHeading} ({productReviews.length})
          </h2>
          {productReviews.length === 0 ? (
            <p className="text-sm text-[#52525B]">{dict.noReviewsYet}</p>
          ) : (
            <div className="space-y-3">
              {productReviews.map((rev) => {
                const localizedRev = translateReview(rev, locale);
                return (
                  <div key={rev.id} className="bg-white border border-[#E5E7EB] rounded-xl p-4">
                    <div className="flex items-center justify-between text-xs text-[#52525B]">
                      <span className="font-semibold text-[#18181B]">{localizedRev.authorName}</span>
                      <span className="font-mono-tabular">{rev.rating} / 5</span>
                    </div>
                    <p className="mt-2 text-sm text-[#3F3F46]">{localizedRev.comment}</p>
                  </div>
                );
              })}
            </div>
          )}
        </div>

        <form onSubmit={handleReviewSubmit} className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-5 space-y-3 h-fit">
          <h3 className="text-base font-semibold text-[#18181B]">{dict.writeReviewHeading}</h3>
          <div>
            <label htmlFor="review-rating" className="block text-xs font-medium text-[#52525B] mb-1">
              {dict.ratingLabel}
            </label>
            <select
              id="review-rating"
              value={reviewRating}
              onChange={(e) => setReviewRating(Number(e.target.value))}
              className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
            >
              {[5, 4, 3, 2, 1].map((n) => (
                <option key={n} value={n}>
                  {n} {dict.starsWord}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="review-comment" className="block text-xs font-medium text-[#52525B] mb-1">
              {dict.reviewNotesLabel}
            </label>
            <textarea
              id="review-comment"
              rows={3}
              required
              value={reviewComment}
              onChange={(e) => setReviewComment(e.target.value)}
              placeholder={dict.reviewNotesPlaceholder}
              className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
            />
          </div>
          <button
            type="submit"
            className="px-4 py-2 bg-[#18181B] hover:bg-[#27272A] text-white text-xs font-semibold rounded-lg"
          >
            {dict.postReviewBtn}
          </button>
        </form>
      </section>

      {/* Related Products */}
      {relatedProducts.length > 0 && (
        <section className="pt-8 border-t border-[#E5E7EB]">
          <h2 className="font-display text-2xl font-semibold text-[#18181B] mb-5">
            {dict.relatedProductsHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedProducts.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        </section>
      )}
    </div>
  );
};
