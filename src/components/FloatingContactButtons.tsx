import React from 'react';
import { Mail } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { WhatsAppIcon } from './WhatsAppIcon';

export const FloatingContactButtons: React.FC = () => {
  const { dict } = useMarketplace();
  return (
    <div
      className="fixed bottom-36 sm:bottom-24 end-2.5 sm:end-4 z-40 flex flex-col items-center gap-2"
      aria-label={dict.refQuickContactAria}
    >
      <a
        href="https://wa.me/212714640107"
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`${dict.refChatWhatsApp} (+212714640107)`}
        title={dict.refChatWhatsApp}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#22C55E] hover:bg-[#16A34A] text-white shadow-[0_6px_18px_rgba(22,163,74,0.42)] flex items-center justify-center transition-transform duration-150 hover:scale-105 ring-2 ring-white/90"
      >
        <WhatsAppIcon className="w-5 h-5 sm:w-6 sm:h-6" />
      </a>
      <a
        href="mailto:mohamedelgoumi60@gmail.com"
        aria-label={`${dict.refEmailUs}: mohamedelgoumi60@gmail.com`}
        title={dict.refEmailUs}
        className="w-10 h-10 sm:w-12 sm:h-12 rounded-full bg-[#C89238] hover:bg-[#B07E2C] text-white shadow-[0_6px_18px_rgba(146,106,38,0.42)] flex items-center justify-center transition-transform duration-150 hover:scale-105 ring-2 ring-white/90"
      >
        <Mail className="w-4.5 h-4.5 sm:w-5 sm:h-5" aria-hidden="true" />
      </a>
    </div>
  );
};
