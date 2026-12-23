import React from 'react';

export const CenterCaffeEmblem: React.FC<{ className?: string }> = ({ className = 'w-11 h-11' }) => (
  <svg viewBox="0 0 64 64" className={className} fill="none" aria-hidden="true">
    <defs>
      <linearGradient id="ccGoldCup" x1="8" y1="8" x2="56" y2="56" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#B47B2B" />
        <stop offset="50%" stopColor="#9A6B2F" />
        <stop offset="100%" stopColor="#6D471B" />
      </linearGradient>
    </defs>
    {/* Steam ribbons */}
    <path
      d="M24 22c-2.5-3.5 2-6.5 0-10.5M32 21c-2.5-4 2.5-7 0-12M40 22c-2-3.5 2-6 0-10"
      stroke="url(#ccGoldCup)"
      strokeWidth="2.3"
      strokeLinecap="round"
    />
    {/* Cup body */}
    <path
      d="M15 26h29c0 12-5.5 20-14.5 20S15 38 15 26z"
      fill="url(#ccGoldCup)"
      fillOpacity="0.22"
      stroke="url(#ccGoldCup)"
      strokeWidth="2.4"
      strokeLinejoin="round"
    />
    {/* Cup handle */}
    <path
      d="M44 29h4.5c3.2 0 5.5 2.4 5.5 5.5S51.7 40 48.5 40H43"
      stroke="url(#ccGoldCup)"
      strokeWidth="2.4"
      strokeLinecap="round"
    />
    {/* Coffee bean emblem inside cup */}
    <ellipse cx="29.5" cy="36" rx="3.2" ry="4.6" transform="rotate(-18 29.5 36)" fill="url(#ccGoldCup)" />
    {/* Saucer */}
    <path
      d="M11 50c7.5 3.5 29.5 3.5 37 0"
      stroke="url(#ccGoldCup)"
      strokeWidth="2.6"
      strokeLinecap="round"
    />
    <ellipse cx="29.5" cy="53" rx="14" ry="1.8" stroke="url(#ccGoldCup)" strokeWidth="1.5" strokeOpacity="0.7" />
  </svg>
);

export interface LeadingBrandTile {
  id: string;
  name: string;
  directoryCompanyId: string | null;
  coffeeCatalogBrand?: string;
  renderMark: () => React.ReactNode;
}

export const WORLD_LEADING_BRAND_TILES: LeadingBrandTile[] = [
  {
    id: 'starbucks',
    name: 'Starbucks',
    directoryCompanyId: null,
    coffeeCatalogBrand: 'Starbucks',
    renderMark: () => (
      <div className="flex flex-col items-center justify-center leading-none">
        <span className="w-7 h-7 rounded-full bg-[#00704A] text-white inline-flex items-center justify-center font-display font-bold text-sm tracking-tight">
          ★
        </span>
        <span className="mt-1 text-[9px] font-extrabold tracking-widest text-[#00704A] uppercase">
          STARBUCKS
        </span>
      </div>
    ),
  },
  {
    id: 'coca-cola',
    name: 'Coca-Cola',
    directoryCompanyId: 'coca-cola-company',
    renderMark: () => (
      <span className="font-display italic font-bold text-xl tracking-tight text-[#E61D2B]">
        Coca-Cola
      </span>
    ),
  },
  {
    id: 'nescafe',
    name: 'Nescafé',
    directoryCompanyId: 'nestle-coffee',
    coffeeCatalogBrand: 'Nescafé',
    renderMark: () => (
      <span className="font-sans font-black text-sm tracking-tight text-[#1E1410] border-b-2 border-[#C8102E] pb-0.5">
        NESCAFÉ
      </span>
    ),
  },
  {
    id: 'lavazza',
    name: 'Lavazza Group',
    directoryCompanyId: 'lavazza-group',
    coffeeCatalogBrand: 'Lavazza',
    renderMark: () => (
      <span className="font-sans font-black text-sm tracking-[0.14em] text-[#1C3B6E] uppercase">
        LAVAZZA
      </span>
    ),
  },
  {
    id: 'illy',
    name: 'illycaffè',
    directoryCompanyId: 'illycaffe',
    coffeeCatalogBrand: 'illy',
    renderMark: () => (
      <span className="px-2.5 py-1 bg-[#C8102E] text-white font-display font-bold text-sm tracking-tight rounded">
        illy
      </span>
    ),
  },
  {
    id: 'la-marzocco',
    name: 'La Marzocco',
    directoryCompanyId: 'la-marzocco',
    coffeeCatalogBrand: 'La Marzocco',
    renderMark: () => (
      <div className="flex flex-col items-center leading-tight text-[#18181B]">
        <span className="text-[9px] font-bold uppercase tracking-[0.18em] text-[#9A6B2F]">LA</span>
        <span className="text-[11px] font-extrabold uppercase tracking-wider">MARZOCCO</span>
      </div>
    ),
  },
  {
    id: 'mahlkonig',
    name: 'Mahlkönig',
    directoryCompanyId: 'mahlkonig',
    coffeeCatalogBrand: 'Mahlkönig',
    renderMark: () => (
      <span className="font-sans font-extrabold text-xs tracking-wider text-[#1A1614] uppercase border-b-2 border-[#C89D54] pb-0.5">
        MAHLKÖNIG
      </span>
    ),
  },
  {
    id: 'monin',
    name: 'MONIN',
    directoryCompanyId: 'monin',
    renderMark: () => (
      <span className="font-display font-bold text-base tracking-[0.14em] text-[#7A4B2A] uppercase">
        MONIN
      </span>
    ),
  },
  {
    id: 'danone',
    name: 'Danone Waters',
    directoryCompanyId: 'danone-waters',
    renderMark: () => (
      <span className="font-sans font-extrabold italic text-base tracking-tight text-[#0A4D8C]">
        Danone
      </span>
    ),
  },
  {
    id: 'oulmes',
    name: 'Les Eaux Minérales d’Oulmès',
    directoryCompanyId: 'eaux-minerales-oulmes',
    renderMark: () => (
      <div className="flex flex-col items-center leading-none">
        <span className="w-4 h-4 rounded-full border-2 border-[#0E7490] mb-0.5 inline-flex items-center justify-center">
          <span className="w-1.5 h-1.5 rounded-full bg-[#0E7490]" />
        </span>
        <span className="font-sans font-bold text-[11px] tracking-tight text-[#0E7490]">
          Sidi Ali · Oulmès
        </span>
      </div>
    ),
  },
];
