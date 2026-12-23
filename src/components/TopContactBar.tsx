import React, { useState } from 'react';
import { Globe, Mail, Phone, X } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CURRENCY_RATES, SUPPORTED_LOCALES } from '../data/i18n';
import { CurrencyCode, Locale } from '../types/marketplace';
import { WhatsAppIcon } from './WhatsAppIcon';

export const TopContactBar: React.FC = () => {
  const { locale, setLocale, currency, setCurrency, dict } = useMarketplace();
  const [socialNoticeOpen, setSocialNoticeOpen] = useState(false);

  return (
    <div className="bg-[#F8F7F4] text-[#18181B] border-b border-[#E6E0D6] text-xs relative z-50">
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-2 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
        {/* Start: Official Gmail, Phone, WhatsApp */}
        <div className="flex flex-wrap items-center gap-x-5 gap-y-1.5">
          <a
            href="mailto:mohamedelgoumi60@gmail.com"
            className="inline-flex items-center gap-1.5 text-[#18181B] hover:text-[#9A6B2F] transition-colors whitespace-nowrap"
          >
            <Mail className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
            <span dir="ltr">mohamedelgoumi60@gmail.com</span>
          </a>

          <a
            href="tel:+212714640107"
            className="inline-flex items-center gap-1.5 text-[#18181B] hover:text-[#9A6B2F] transition-colors font-mono-tabular whitespace-nowrap"
          >
            <Phone className="w-3.5 h-3.5 text-[#9A6B2F] shrink-0" aria-hidden="true" />
            <span dir="ltr">+212714640107</span>
          </a>

          <a
            href="https://wa.me/212714640107"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-[#18181B] hover:text-[#15803D] transition-colors whitespace-nowrap"
          >
            <span className="w-4 h-4 rounded-full bg-[#25D366] text-[#052E16] inline-flex items-center justify-center shrink-0">
              <WhatsAppIcon className="w-2.5 h-2.5" />
            </span>
            <span className="font-medium">{dict.topBarWhatsApp}</span>
          </a>
        </div>

        {/* End: Language selector, Currency selector, Social icons */}
        <div className="flex flex-wrap items-center gap-3 sm:gap-4">
          <div className="inline-flex items-center gap-1.5">
            <Globe className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
            <label htmlFor="top-locale-select" className="sr-only">
              {dict.languageLabel}
            </label>
            <select
              id="top-locale-select"
              aria-label={dict.languageLabel}
              value={locale}
              onChange={(e) => setLocale(e.target.value as Locale)}
              className="bg-transparent font-medium text-[#18181B] focus:outline-none cursor-pointer pe-1"
            >
              {SUPPORTED_LOCALES.map((loc) => (
                <option key={loc.code} value={loc.code} className="bg-white text-[#18181B]">
                  {loc.nativeLabel}
                </option>
              ))}
            </select>
          </div>

          <span className="text-[#D4CFC7]" aria-hidden="true">
            |
          </span>

          <div className="inline-flex items-center">
            <label htmlFor="top-currency-select" className="sr-only">
              {dict.currencyLabel}
            </label>
            <select
              id="top-currency-select"
              aria-label={dict.currencyLabel}
              value={currency}
              onChange={(e) => setCurrency(e.target.value as CurrencyCode)}
              className="bg-transparent font-semibold text-[#9A6B2F] font-mono-tabular focus:outline-none cursor-pointer"
            >
              {(Object.keys(CURRENCY_RATES) as CurrencyCode[]).map((code) => (
                <option key={code} value={code} className="bg-white text-[#18181B]">
                  {CURRENCY_RATES[code].label}
                </option>
              ))}
            </select>
          </div>

          <span className="hidden sm:inline text-[#D4CFC7]" aria-hidden="true">
            |
          </span>

          {/* Social channels */}
          <div className="flex items-center gap-1.5">
            <button
              type="button"
              onClick={() => setSocialNoticeOpen(true)}
              aria-label={dict.facebookAria}
              title={dict.socialChannelTitle}
              className="w-5 h-5 rounded-full bg-[#1877F2] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current" aria-hidden="true">
                <path d="M13.5 22v-8h2.7l.4-3h-3.1V9.1c0-.9.3-1.5 1.5-1.5h1.7V5c-.3 0-1.3-.1-2.5-.1-2.5 0-4.2 1.5-4.2 4.3V11H7.5v3H10v8h3.5z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setSocialNoticeOpen(true)}
              aria-label={dict.youtubeAria}
              title={dict.socialChannelTitle}
              className="w-5 h-5 rounded-full bg-[#FF0000] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <svg viewBox="0 0 24 24" className="w-3 h-3 fill-current" aria-hidden="true">
                <path d="M21.6 7.2a2.7 2.7 0 0 0-1.9-1.9C18 4.8 12 4.8 12 4.8s-6 0-7.7.5a2.7 2.7 0 0 0-1.9 1.9C2 9 2 12 2 12s0 3 .4 4.8a2.7 2.7 0 0 0 1.9 1.9c1.7.5 7.7.5 7.7.5s6 0 7.7-.5a2.7 2.7 0 0 0 1.9-1.9c.4-1.8.4-4.8.4-4.8s0-3-.4-4.8zM10 15.2V8.8l5.5 3.2-5.5 3.2z" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setSocialNoticeOpen(true)}
              aria-label={dict.instagramAria}
              title={dict.socialChannelTitle}
              className="w-5 h-5 rounded-full bg-gradient-to-tr from-[#F58529] via-[#DD2A7B] to-[#8134AF] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <svg viewBox="0 0 24 24" className="w-3 h-3 fill-none stroke-current stroke-2" aria-hidden="true">
                <rect x="4" y="4" width="16" height="16" rx="4" />
                <circle cx="12" cy="12" r="3.5" />
                <circle cx="17" cy="7" r="0.8" className="fill-current stroke-none" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => setSocialNoticeOpen(true)}
              aria-label={dict.linkedinAria}
              title={dict.socialChannelTitle}
              className="w-5 h-5 rounded-full bg-[#0A66C2] text-white inline-flex items-center justify-center hover:opacity-90 transition-opacity"
            >
              <svg viewBox="0 0 24 24" className="w-2.5 h-2.5 fill-current" aria-hidden="true">
                <path d="M6.9 8.7H3.6V20h3.3V8.7zm.2-3.4c0-1-.8-1.8-1.9-1.8S3.3 4.3 3.3 5.3s.8 1.8 1.9 1.8 1.9-.8 1.9-1.8zM20.4 13.4c0-3.2-1.7-4.7-4-4.7-1.9 0-2.7 1-3.2 1.8V8.7H9.9V20h3.3v-6.1c0-1.6.3-3.1 2.2-3.1s1.9 1.8 1.9 3.2V20h3.3v-6.6h-.2z" />
              </svg>
            </button>
          </div>
        </div>
      </div>

      {socialNoticeOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={dict.directChannelsAria}
          className="fixed inset-0 z-50 bg-black/40 backdrop-blur-[1px] flex items-center justify-center p-4"
          onClick={() => setSocialNoticeOpen(false)}
        >
          <div
            className="bg-white border border-[#E6E0D6] rounded-xl max-w-md w-full p-5 text-[#18181B] space-y-4 shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between">
              <h2 className="font-display text-xl font-bold text-[#1F1A17]">
                {dict.directChannelsTitle}
              </h2>
              <button
                type="button"
                onClick={() => setSocialNoticeOpen(false)}
                aria-label={dict.directChannelsCloseAria}
                className="p-1.5 rounded-lg text-[#52525B] hover:text-[#18181B] hover:bg-[#F8F7F4]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-xs text-[#52525B] leading-relaxed">
              {dict.directChannelsDesc}
            </p>
            <div className="space-y-2 text-xs">
              <a
                href="mailto:mohamedelgoumi60@gmail.com"
                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F8F7F4] border border-[#E6E0D6] hover:border-[#9A6B2F] text-[#18181B]"
              >
                <Mail className="w-4 h-4 text-[#9A6B2F]" />
                <span dir="ltr">mohamedelgoumi60@gmail.com</span>
              </a>
              <a
                href="tel:+212714640107"
                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#F8F7F4] border border-[#E6E0D6] hover:border-[#9A6B2F] font-mono-tabular text-[#18181B]"
              >
                <Phone className="w-4 h-4 text-[#9A6B2F]" />
                <span dir="ltr">+212714640107</span>
              </a>
              <a
                href="https://wa.me/212714640107"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2.5 p-2.5 rounded-lg bg-[#ECFDF5] border border-[#25D366]/60 text-[#14532D] hover:bg-[#DCFCE7] font-medium"
              >
                <WhatsAppIcon className="w-4 h-4 text-[#16A34A]" />
                <span>{dict.chatOnWhatsApp}</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
