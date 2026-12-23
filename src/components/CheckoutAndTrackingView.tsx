import React, { useState } from 'react';
import { AlertTriangle, CheckCircle2, CreditCard, Landmark, Package, Truck } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { translateCountry, translateOrderStatus, translateProduct } from '../i18n';
import { MarketplaceOrder, PaymentMethod } from '../types/marketplace';
import { formatCurrency, getEffectiveUnitPriceUsd } from '../utils/marketplaceEngine';

export const CheckoutView: React.FC = () => {
  const {
    cart,
    cartSummary,
    currency,
    dict,
    locale,
    shippingCountry,
    setShippingCountry,
    firebaseUser,
    paymentConfig,
    placeOrder,
    navigate,
  } = useMarketplace();

  const [customerName, setCustomerName] = useState(firebaseUser?.displayName || '');
  const [customerEmail, setCustomerEmail] = useState(firebaseUser?.email || '');
  const [shippingAddress, setShippingAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('bank_transfer');
  const [confirmedOrder, setConfirmedOrder] = useState<MarketplaceOrder | null>(null);
  const [submitting, setSubmitting] = useState(false);

  const codEligible = paymentConfig.codEnabledRegions
    .map((r) => r.toLowerCase())
    .includes(shippingCountry.trim().toLowerCase());

  const isMethodUnconfigured =
    (paymentMethod === 'cmi_pending_merchant' && !paymentConfig.cmiConfigured) ||
    (paymentMethod === 'card_unconfigured' && !paymentConfig.stripeConfigured) ||
    (paymentMethod === 'paypal_unconfigured' && !paymentConfig.paypalConfigured);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (cart.length === 0 || isMethodUnconfigured) return;
    setSubmitting(true);
    try {
      const order = await placeOrder({
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim(),
        shippingCountry,
        shippingAddress: shippingAddress.trim(),
        paymentMethod,
      });
      setConfirmedOrder(order);
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmedOrder) {
    return (
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-8 space-y-6 shadow-xs">
          <div className="flex items-start gap-3">
            <CheckCircle2 className="w-7 h-7 text-[#15803D] shrink-0" aria-hidden="true" />
            <div>
              <p className="text-xs uppercase tracking-wider font-semibold text-[#9A6B2F]">{dict.orderRecordedEyebrow}</p>
              <h1 className="font-display text-3xl font-semibold text-[#18181B]">
                {dict.orderNumberWord} <span dir="ltr">{confirmedOrder.orderNumber}</span> — {dict.pendingPaymentVerifSuffix}
              </h1>
            </div>
          </div>

          <div className="bg-[#F8F7F4] border border-[#E6E0D6] rounded-lg p-4 text-xs text-[#3F3F46] space-y-1.5">
            {confirmedOrder.paymentMethod === 'bank_transfer' ? (
              <>
                <p className="font-semibold text-[#18181B]">{dict.bankTransferInstrTitle}</p>
                <p>
                  {dict.accountIbanLabel}{' '}
                  <span dir="ltr" className="font-mono-tabular">{paymentConfig.bankTransferIban}</span>
                </p>
                <p>
                  {dict.referenceLabel}{' '}
                  <span dir="ltr" className="font-mono-tabular font-semibold">{confirmedOrder.orderNumber}</span>
                </p>
              </>
            ) : (
              <>
                <p className="font-semibold text-[#18181B]">
                  {dict.codSelectedTitle} ({translateCountry(confirmedOrder.shippingCountry, locale)})
                </p>
                <p>
                  {dict.codParcelDescPrefix} {confirmedOrder.shippingAddress}.
                </p>
              </>
            )}
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => navigate('orders')}
              className="px-5 py-2.5 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]"
            >
              {dict.trackOrderStatusBtn}
            </button>
            <button
              type="button"
              onClick={() => navigate('catalog')}
              className="px-5 py-2.5 border border-[#E5E7EB] text-[#18181B] text-xs font-semibold rounded-lg hover:bg-[#F8F7F4]"
            >
              {dict.continueBrowsingBtn}
            </button>
          </div>
        </div>
      </div>
    );
  }

  const localizedShipCountry = translateCountry(shippingCountry, locale);
  const localizedCodRegions = paymentConfig.codEnabledRegions
    .map((r) => translateCountry(r, locale))
    .join(', ');

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <header className="mb-8">
        <h1 className="font-display text-3xl sm:text-4xl font-semibold text-[#1F1A17]">
          {dict.checkoutTitle}
        </h1>
      </header>

      {cart.length === 0 ? (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-10 text-center">
          <p className="text-sm text-[#52525B]">{dict.checkoutEmptyCart}</p>
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="mt-4 px-5 py-2.5 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]"
          >
            {dict.browseCatalogBtn}
          </button>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
              <h2 className="text-base font-semibold text-[#18181B]">{dict.checkoutStep1Title}</h2>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor="chk-name" className="block text-xs font-medium text-[#52525B] mb-1">
                    {dict.fullNameLabel}
                  </label>
                  <input
                    id="chk-name"
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
                  />
                </div>
                <div>
                  <label htmlFor="chk-email" className="block text-xs font-medium text-[#52525B] mb-1">
                    {dict.emailAddressLabel}
                  </label>
                  <input
                    id="chk-email"
                    type="email"
                    required
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="chk-country" className="block text-xs font-medium text-[#52525B] mb-1">
                  {dict.destCountryLabel}
                </label>
                <select
                  id="chk-country"
                  value={shippingCountry}
                  onChange={(e) => setShippingCountry(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg text-sm bg-white text-[#18181B]"
                >
                  {[
                    'Morocco',
                    'France',
                    'Germany',
                    'Italy',
                    'Spain',
                    'United Kingdom',
                    'United States',
                    'United Arab Emirates',
                    'Saudi Arabia',
                  ].map((country) => (
                    <option key={country} value={country}>
                      {translateCountry(country, locale)}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="chk-address" className="block text-xs font-medium text-[#52525B] mb-1">
                  {dict.streetAddressLabel}
                </label>
                <textarea
                  id="chk-address"
                  rows={2}
                  required
                  value={shippingAddress}
                  onChange={(e) => setShippingAddress(e.target.value)}
                  placeholder={dict.addressPlaceholder}
                  className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-sm text-[#18181B]"
                />
              </div>
            </div>

            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
              <h2 className="text-base font-semibold text-[#18181B]">{dict.checkoutStep2Title}</h2>
              <p className="text-xs text-[#52525B]">
                {dict.gatewayReadinessNote}
              </p>

              <div className="space-y-2.5">
                <label className="flex items-start gap-3 p-3.5 border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F8F7F4]">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'bank_transfer'}
                    onChange={() => setPaymentMethod('bank_transfer')}
                    className="mt-1 accent-[#9A6B2F]"
                  />
                  <div className="text-xs">
                    <p className="font-semibold text-[#18181B] inline-flex items-center gap-1.5">
                      <Landmark className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                      <span>{dict.wireTransferLabel}</span>
                    </p>
                    <p className="text-[#52525B] mt-0.5">{dict.wireTransferDesc}</p>
                  </div>
                </label>

                <label className={`flex items-start gap-3 p-3.5 border border-[#E5E7EB] rounded-lg ${codEligible ? 'cursor-pointer hover:bg-[#F8F7F4]' : 'opacity-50 cursor-not-allowed'}`}>
                  <input
                    type="radio"
                    name="paymentMethod"
                    disabled={!codEligible}
                    checked={paymentMethod === 'cod'}
                    onChange={() => setPaymentMethod('cod')}
                    className="mt-1 accent-[#9A6B2F]"
                  />
                  <div className="text-xs">
                    <p className="font-semibold text-[#18181B] inline-flex items-center gap-1.5">
                      <Truck className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                      <span>{dict.codLabel}</span>
                    </p>
                    <p className="text-[#52525B] mt-0.5">
                      {codEligible
                        ? `${dict.codSupportedPrefix} ${localizedShipCountry}. ${dict.codSupportedSuffix}`
                        : `${dict.codUnavailablePrefix} ${localizedShipCountry}. ${dict.codSupportedInWord} ${localizedCodRegions}.`}
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3.5 border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F8F7F4]">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'cmi_pending_merchant'}
                    onChange={() => setPaymentMethod('cmi_pending_merchant')}
                    className="mt-1 accent-[#9A6B2F]"
                  />
                  <div className="text-xs">
                    <p className="font-semibold text-[#18181B] inline-flex items-center gap-1.5">
                      <CreditCard className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
                      <span>{dict.cmiGatewayLabel}</span>
                    </p>
                    <p className="text-[#52525B] mt-0.5">
                      {paymentConfig.cmiConfigured
                        ? `${dict.cmiMerchantConfiguredPrefix} ${paymentConfig.cmiMerchantId} ${dict.cmiMerchantConfiguredSuffix}`
                        : dict.cmiUnconfiguredDesc}
                    </p>
                  </div>
                </label>

                <label className="flex items-start gap-3 p-3.5 border border-[#E5E7EB] rounded-lg cursor-pointer hover:bg-[#F8F7F4]">
                  <input
                    type="radio"
                    name="paymentMethod"
                    checked={paymentMethod === 'card_unconfigured'}
                    onChange={() => setPaymentMethod('card_unconfigured')}
                    className="mt-1 accent-[#9A6B2F]"
                  />
                  <div className="text-xs">
                    <p className="font-semibold text-[#18181B]">{dict.intlCardPaypalLabel}</p>
                    <p className="text-[#52525B] mt-0.5">
                      {dict.intlCardPaypalDesc}
                    </p>
                  </div>
                </label>
              </div>

              {isMethodUnconfigured && (
                <div className="p-3.5 bg-[#FFFBEB] border border-[#FDE68A] rounded-lg flex items-start gap-2.5 text-xs text-[#92400E]">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  <p>{dict.unconfiguredGatewayWarning}</p>
                </div>
              )}
            </div>
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#18181B]">{dict.orderSummaryTitle}</h2>
            <div className="divide-y divide-[#E5E7EB] text-xs">
              {cart.map((it) => (
                <div key={it.product.id} className="py-2.5 flex justify-between gap-2">
                  <span className="text-[#18181B]">
                    {translateProduct(it.product, locale).name} × <strong className="font-mono-tabular">{it.quantity}</strong>
                  </span>
                  <span className="font-mono-tabular font-medium text-[#18181B]">
                    {formatCurrency(getEffectiveUnitPriceUsd(it) * it.quantity, currency)}
                  </span>
                </div>
              ))}
            </div>

            <div className="pt-3 border-t border-[#E5E7EB] space-y-1.5 text-xs">
              <div className="flex justify-between text-[#52525B]">
                <span>{dict.subtotalLabel}</span>
                <span className="font-mono-tabular">{formatCurrency(cartSummary.subtotalUsd, currency)}</span>
              </div>
              {cartSummary.discountUsd > 0 && (
                <div className="flex justify-between text-[#15803D]">
                  <span>{dict.couponDiscountLabel}</span>
                  <span className="font-mono-tabular">-{formatCurrency(cartSummary.discountUsd, currency)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#52525B]">
                <span>{dict.shippingWord} ({localizedShipCountry})</span>
                <span className="font-mono-tabular">{formatCurrency(cartSummary.shippingUsd, currency)}</span>
              </div>
              <div className="flex justify-between text-base font-semibold text-[#18181B] pt-2 border-t border-[#E5E7EB]">
                <span>{dict.totalDueLabel}</span>
                <span className="font-mono-tabular">{formatCurrency(cartSummary.totalUsd, currency)}</span>
              </div>
            </div>

            <button
              type="submit"
              disabled={submitting || isMethodUnconfigured}
              className="w-full py-3 bg-[#18181B] text-white text-sm font-semibold rounded-lg hover:bg-[#27272A] disabled:opacity-40 transition-colors"
            >
              {submitting ? dict.recordingOrderBtn : dict.placeOrderBtn}
            </button>
          </div>
        </form>
      )}
    </div>
  );
};

export const OrderTrackingView: React.FC = () => {
  const { orders, products, currency, navigate, dict, locale } = useMarketplace();

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-6">
      <header className="pb-6 border-b border-[#E5E7EB]">
        <p className="text-xs uppercase tracking-wider font-semibold text-[#9A6B2F]">{dict.ordersEyebrow}</p>
        <h1 className="mt-1 font-display text-3xl font-semibold text-[#1F1A17]">
          {dict.ordersTitle}
        </h1>
      </header>

      {orders.length === 0 ? (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-10 text-center">
          <Package className="w-8 h-8 text-[#9A6B2F] mx-auto mb-3" aria-hidden="true" />
          <p className="text-sm text-[#52525B]">{dict.noOrdersRecorded}</p>
          <button
            type="button"
            onClick={() => navigate('catalog')}
            className="mt-4 px-5 py-2.5 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]"
          >
            {dict.exploreCatalog}
          </button>
        </div>
      ) : (
        <div className="space-y-4">
          {orders.map((order) => (
            <article key={order.id} className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div>
                  <p dir="ltr" className="font-mono-tabular text-sm font-semibold text-[#18181B] text-start">
                    {order.orderNumber}
                  </p>
                  <p className="text-xs text-[#52525B]">
                    {order.customerName} · {translateCountry(order.shippingCountry, locale)} · {new Date(order.createdAt).toLocaleDateString()}
                  </p>
                </div>
                <div className="text-end">
                  <p className="font-mono-tabular text-base font-semibold text-[#18181B]">
                    {formatCurrency(order.totalAmount, currency)}
                  </p>
                  <p className="text-xs font-semibold uppercase tracking-wider text-[#9A6B2F]">
                    {dict.statusWord} {translateOrderStatus(order.status, dict)}
                  </p>
                </div>
              </div>

              <div className="border-t border-[#E5E7EB] pt-3 divide-y divide-[#F4F4F5] text-xs">
                {order.items.map((item) => {
                  const matchedProd = products.find((p) => p.id === item.productId);
                  const displayName = matchedProd ? translateProduct(matchedProd, locale).name : item.productName;
                  return (
                    <div key={item.id} className="py-1.5 flex justify-between text-[#18181B]">
                      <span>{displayName} × {item.quantity}</span>
                      <span className="font-mono-tabular">{formatCurrency(item.unitPriceUsd * item.quantity, currency)}</span>
                    </div>
                  );
                })}
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
};
