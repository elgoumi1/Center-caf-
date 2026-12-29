import React from 'react';

export type PackshotKey =
  | 'nescafe-classic'
  | 'nescafe-gold'
  | 'nescafe-3in1'
  | 'lor-espresso'
  | 'peets-dark-roast'
  | 'jacobs-kronung'
  | 'senseo-pads'
  | 'tassimo-cappuccino';

export const PACKSHOT_3D_URLS: Record<PackshotKey, string> = {
  'nescafe-classic': '/src/assets/images/prod_3d_nescafe_classic_1798545608550.jpg',
  'nescafe-gold': '/src/assets/images/prod_3d_nescafe_gold_1798545608087.jpg',
  'nescafe-3in1': '/src/assets/images/prod_3d_nescafe_3in1_1798545608445.jpg',
  'lor-espresso': '/src/assets/images/prod_3d_lor_espresso_1798545609510.jpg',
  'peets-dark-roast': '/src/assets/images/prod_3d_peets_dark_roast_1798545610193.jpg',
  'jacobs-kronung': '/src/assets/images/prod_3d_jacobs_kronung_1798545610184.jpg',
  'senseo-pads': '/src/assets/images/prod_3d_senseo_pads_1798545609651.jpg',
  'tassimo-cappuccino': '/src/assets/images/prod_3d_tassimo_cappuccino_1798545610225.jpg',
};

interface ShowcasePackshotProps {
  packKey: PackshotKey;
  alt: string;
  className?: string;
}

/**
 * Photorealistic 3D studio product renders for all 8 flagship showcase products.
 */
export const ShowcasePackshot: React.FC<ShowcasePackshotProps> = ({
  packKey,
  alt,
  className = 'w-full h-full object-cover',
}) => {
  return (
    <img
      src={PACKSHOT_3D_URLS[packKey]}
      alt={alt}
      loading="lazy"
      decoding="async"
      referrerPolicy="no-referrer"
      className={className}
    />
  );
};
