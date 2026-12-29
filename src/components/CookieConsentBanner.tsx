import React from 'react';
import { Cookie } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';

export const CookieConsentBanner: React.FC = () => {
  const { cookieBannerOpen, saveCookieConsent, navigate, dict } = useMarketplace();

  if (!cookieBannerOpen) return null;

  return (
    <div
      role="region"
      aria-label={dict.cookieTitle}
      className="fixed bottom-0 inset-x-0 z-50 bg-[#FFFBF5]/96 backdrop-blur-md border-t border-[#E2D2BA] text-[#241208] shadow-[0_-6px_24px_rgba(36,18,8,0.12)]"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 py-2.5 sm:py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-2.5 sm:gap-4">
        <div className="flex items-start gap-2.5 min-w-0">
          <Cookie className="w-4 h-4 text-[#B87D23] shrink-0 mt-0.5 hidden sm:block" aria-hidden="true" />
          <p className="text-[11px] sm:text-xs text-[#5C4332] leading-snug">
            <span className="font-semibold text-[#241208] me-1.5">{dict.cookieTitle}:</span>
            <span>{dict.cookieDesc} </span>
            <a
              href="/privacy-policy"
              onClick={(e) => {
                e.preventDefault();
                navigate('privacy-policy');
              }}
              className="text-[#9A6B2F] font-medium underline hover:text-[#825824] whitespace-nowrap"
            >
              {dict.cookiePrivacyLink}
            </a>
          </p>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={() => saveCookieConsent('essential_only')}
            className="px-3 py-1.5 rounded-md border border-[#E5E7EB] bg-white hover:bg-[#F8F7F4] text-[11px] sm:text-xs font-medium text-[#18181B] transition-colors whitespace-nowrap shrink-0"
          >
            {dict.cookieEssentialBtn}
          </button>
          <button
            type="button"
            onClick={() => saveCookieConsent('accepted')}
            className="px-3.5 py-1.5 rounded-md bg-[#9A6B2F] hover:bg-[#825824] text-[11px] sm:text-xs font-bold text-white transition-colors whitespace-nowrap shrink-0"
          >
            {dict.cookieAcceptBtn}
          </button>
        </div>
      </div>
    </div>
  );
};
