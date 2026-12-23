import React, { useState } from 'react';
import { Download } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { useOnlineStatus, usePWAInstall } from '../hooks/usePWAInstall';

export const PWAInstallButton: React.FC = () => {
  const { dict } = useMarketplace();
  const { isInstallable, isInstalled, isIOS, install } = usePWAInstall();
  const [showIOSGuide, setShowIOSGuide] = useState(false);

  if (isInstalled) return null;

  if (isInstallable) {
    return (
      <button
        type="button"
        onClick={install}
        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#18181B] bg-[#F8F7F4] border border-[#E6E0D6] hover:bg-[#EFECE6] rounded-md transition-colors whitespace-nowrap shrink-0"
      >
        <Download className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
        <span>{dict.pwaInstallApp}</span>
      </button>
    );
  }

  if (isIOS) {
    return (
      <>
        <button
          type="button"
          onClick={() => setShowIOSGuide(true)}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-[#18181B] bg-white border border-[#E5E7EB] hover:bg-[#F8F7F4] rounded-md transition-colors whitespace-nowrap shrink-0"
        >
          <Download className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
          <span>{dict.pwaInstallIos}</span>
        </button>

        {showIOSGuide && (
          <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
            <div className="w-full max-w-sm rounded-xl bg-white p-6 border border-[#E5E7EB] shadow-xl">
              <h3 className="text-xl font-semibold text-[#18181B]">{dict.pwaIosTitle}</h3>
              <p className="mt-2 text-sm text-[#52525B] leading-relaxed">
                {dict.pwaIosStep1Prefix}
                <strong>{dict.pwaIosStep1Strong}</strong>
                {dict.pwaIosStep1Suffix}
                <br />
                {dict.pwaIosStep2Prefix}
                <strong>{dict.pwaIosStep2Strong}</strong>.
              </p>
              <button
                type="button"
                onClick={() => setShowIOSGuide(false)}
                className="mt-4 w-full rounded-lg bg-[#18181B] py-2.5 text-sm font-medium text-white hover:bg-[#27272A] transition-colors"
              >
                {dict.pwaClose}
              </button>
            </div>
          </div>
        )}
      </>
    );
  }

  return null;
};

export const OfflineIndicator: React.FC = () => {
  const { dict } = useMarketplace();
  const isOnline = useOnlineStatus();
  if (isOnline) return null;

  return (
    <div
      role="status"
      className="fixed bottom-4 start-4 z-50 flex items-center gap-2 rounded-lg bg-white border border-[#E6E0D6] px-3.5 py-2 text-xs font-medium text-[#18181B] shadow-lg"
    >
      <span>{dict.offlineBanner}</span>
    </div>
  );
};
