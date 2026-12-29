import React from 'react';
import { Mail, Phone } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { WhatsAppIcon } from './WhatsAppIcon';

export const Footer: React.FC = () => {
  const { navigate, dict, reopenCookieBanner } = useMarketplace();

  const legalLinks: { label: string; route: 'about' | 'contact' | 'blog' | 'privacy-policy' | 'terms' | 'disclaimer'; href: string }[] = [
    { label: dict.footerAboutLink, route: 'about', href: '/about' },
    { label: dict.footerContactLink, route: 'contact', href: '/contact' },
    { label: dict.footerBlogLink, route: 'blog', href: '/blog' },
    { label: dict.footerPrivacyLink, route: 'privacy-policy', href: '/privacy-policy' },
    { label: dict.footerTermsLink, route: 'terms', href: '/terms' },
    { label: dict.footerDisclaimerLink, route: 'disclaimer', href: '/disclaimer' },
  ];

  return (
    <footer
      id="contact-inquiry"
      className="bg-[#241208] text-[#F5E9D6] border-t border-[#4B2D18]"
    >
      <div className="max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-8 py-12 grid sm:grid-cols-2 lg:grid-cols-4 gap-8">
        <div className="space-y-3">
          <p className="font-display text-2xl font-bold tracking-wider text-white">
            CENTER CAFFE
          </p>
          <p className="text-xs uppercase tracking-[0.22em] text-[#E6B85C] font-semibold">
            {dict.footerTagline}
          </p>
          <p className="text-xs text-[#D9C4AA] leading-relaxed">
            {dict.footerSummary}
          </p>
          <div className="pt-2 space-y-1.5 text-xs">
            <a
              href="mailto:mohamedelgoumi60@gmail.com"
              className="flex items-center gap-2 text-[#60A5FA] hover:text-[#93C5FD] transition-colors"
            >
              <Mail className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
              <span dir="ltr">mohamedelgoumi60@gmail.com</span>
            </a>
            <a
              href="tel:+212714640107"
              className="flex items-center gap-2 text-[#60A5FA] hover:text-[#93C5FD] transition-colors font-mono-tabular"
            >
              <Phone className="w-3.5 h-3.5 text-[#60A5FA]" aria-hidden="true" />
              <span dir="ltr">+212714640107</span>
            </a>
            <a
              href="https://wa.me/212714640107"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-[#6EE78F] hover:underline font-semibold"
            >
              <WhatsAppIcon className="w-3.5 h-3.5 text-[#25D366]" />
              <span>
                {dict.whatsappColonPrefix} <span dir="ltr">+212 714 640 107</span>
              </span>
            </a>
          </div>
        </div>

        <nav aria-label={dict.footerCol1Title} className="space-y-2.5 text-xs">
          <h2 className="font-bold text-[#F0C969] uppercase tracking-wider text-[11px]">
            {dict.footerCol1Title}
          </h2>
          <ul className="space-y-2 text-[#D9C4AA]">
            <li>
              <button type="button" onClick={() => navigate('catalog')} className="hover:text-[#F0C969] text-start">
                {dict.footerAll12Cats}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('beverage-directory', { beverageViewMode: 'grid' })}
                className="hover:text-[#F0C969] text-start"
              >
                {dict.footerBeverageDir}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('beverage-directory', { beverageViewMode: 'regions' })}
                className="hover:text-[#F0C969] text-start"
              >
                {dict.footerCountriesDir}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('brands')} className="hover:text-[#F0C969] text-start">
                {dict.footerIntlBrands}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('origins')} className="hover:text-[#F0C969] text-start">
                {dict.footerCoffeeCountries}
              </button>
            </li>
            <li>
              <button
                type="button"
                onClick={() => navigate('catalog', { filters: { wholesaleOnly: true } })}
                className="hover:text-[#F0C969] text-start"
              >
                {dict.footerWholesaleLots}
              </button>
            </li>
          </ul>
        </nav>

        <nav aria-label={dict.footerCol2Title} className="space-y-2.5 text-xs">
          <h2 className="font-bold text-[#F0C969] uppercase tracking-wider text-[11px]">
            {dict.footerCol2Title}
          </h2>
          <ul className="space-y-2 text-[#D9C4AA]">
            <li>
              <button type="button" onClick={() => navigate('seller')} className="hover:text-[#F0C969] text-start">
                {dict.footerSellerDash}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('admin')} className="hover:text-[#F0C969] text-start">
                {dict.footerOpsConsole}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('orders')} className="hover:text-[#F0C969] text-start">
                {dict.footerOrdersReceipts}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('wishlist')} className="hover:text-[#F0C969] text-start">
                {dict.footerSavedWishlist}
              </button>
            </li>
            <li>
              <button type="button" onClick={() => navigate('compare')} className="hover:text-[#F0C969] text-start">
                {dict.footerProductComparison}
              </button>
            </li>
            <li className="pt-2 border-t border-[#4B2D18] space-y-1.5 text-[#D9C4AA]">
              <div>
                <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="hover:text-[#F0C969]">
                  {dict.footerSitemap}
                </a>
              </div>
              <div>
                <a href="/robots.txt" target="_blank" rel="noreferrer" className="hover:text-[#F0C969]">
                  {dict.footerRobots}
                </a>
              </div>
              <div>
                <a href="/ads.txt" target="_blank" rel="noreferrer" className="hover:text-[#F0C969]">
                  {dict.footerAdsTxt}
                </a>
              </div>
            </li>
          </ul>
        </nav>

        <nav aria-label={dict.footerLegalColTitle} className="space-y-2.5 text-xs">
          <h2 className="font-bold text-[#F0C969] uppercase tracking-wider text-[11px]">
            {dict.footerLegalColTitle}
          </h2>
          <ul className="space-y-2 text-[#D9C4AA]">
            {legalLinks.map((item) => (
              <li key={item.route}>
                <a
                  href={item.href}
                  onClick={(e) => {
                    e.preventDefault();
                    navigate(item.route, item.route === 'blog' ? { blogSlug: null } : undefined);
                  }}
                  className="hover:text-[#F0C969] inline-block"
                >
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <button
                type="button"
                onClick={reopenCookieBanner}
                className="hover:underline text-start text-[#E6B85C] font-semibold"
              >
                {dict.footerCookieSettings}
              </button>
            </li>
            <li className="text-[#C7B095] leading-relaxed pt-1">
              {dict.footerComplianceNotice}
            </li>
          </ul>
        </nav>
      </div>

      <div className="border-t border-[#4B2D18] py-4 px-4 sm:px-6 lg:px-8 bg-[#1B0D05]">
        <div className="max-w-[1440px] mx-auto flex flex-wrap items-center justify-between gap-2 text-[11px] text-[#C7B095]">
          <span>&copy; {new Date().getFullYear()} {dict.footerCopyrightSuffix}</span>
          <span>{dict.footerBottomRight}</span>
        </div>
      </div>
    </footer>
  );
};
