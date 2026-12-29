/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { AdminDashboard } from './components/AdminDashboard';
import { BeverageDirectoryView } from './components/BeverageDirectoryView';
import { BrandsDirectory, OriginsDirectory } from './components/BrandsAndOriginsView';
import { CartDrawer } from './components/CartDrawer';
import { CatalogExplorer } from './components/CatalogExplorer';
import { CheckoutView, OrderTrackingView } from './components/CheckoutAndTrackingView';
import { CoffeeBlogView } from './components/CoffeeBlogView';
import { CompareView, WishlistView } from './components/CompareAndWishlistView';
import { ContactUsPage, LegalDocumentView } from './components/ComplianceAndTrustPages';
import { CookieConsentBanner } from './components/CookieConsentBanner';
import { ErrorBoundary } from './components/ErrorBoundary';
import { FloatingContactButtons } from './components/FloatingContactButtons';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HaniMohamedPlayerView } from './components/HaniMohamedPlayerView';
import { HomePage } from './components/HomePage';
import { OfflineIndicator } from './components/PWAInstallButton';
import { ProductDetailView } from './components/ProductDetailView';
import { SellerDashboard } from './components/SellerDashboard';
import { TopContactBar } from './components/TopContactBar';
import { UtilityBar } from './components/UtilityBar';
import { MarketplaceProvider, useMarketplace } from './context/MarketplaceContext';

const MarketplaceShell: React.FC = () => {
  const { route } = useMarketplace();

  const renderMain = () => {
    switch (route) {
      case 'catalog':
        return <CatalogExplorer />;
      case 'product':
        return <ProductDetailView />;
      case 'brands':
        return <BrandsDirectory />;
      case 'origins':
        return <OriginsDirectory />;
      case 'beverage-directory':
        return <BeverageDirectoryView />;
      case 'blog':
        return <CoffeeBlogView />;
      case 'about':
        return <LegalDocumentView pageKey="about" />;
      case 'contact':
        return <ContactUsPage />;
      case 'privacy-policy':
        return <LegalDocumentView pageKey="privacy-policy" />;
      case 'terms':
        return <LegalDocumentView pageKey="terms" />;
      case 'disclaimer':
        return <LegalDocumentView pageKey="disclaimer" />;
      case 'hani-mohamed':
        return <HaniMohamedPlayerView />;
      case 'compare':
        return <CompareView />;
      case 'wishlist':
        return <WishlistView />;
      case 'checkout':
        return <CheckoutView />;
      case 'orders':
        return <OrderTrackingView />;
      case 'seller':
        return <SellerDashboard />;
      case 'admin':
        return <AdminDashboard />;
      case 'home':
      default:
        return <HomePage />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F7EFE3] text-[#241208]">
      <TopContactBar />
      <Header />
      {route !== 'home' && <UtilityBar />}
      <main id="main-content" className="flex-1">
        {renderMain()}
      </main>
      <Footer />
      <CartDrawer />
      <FloatingContactButtons />
      <OfflineIndicator />
      <CookieConsentBanner />
    </div>
  );
};

export default function App() {
  return (
    <ErrorBoundary>
      <MarketplaceProvider>
        <MarketplaceShell />
      </MarketplaceProvider>
    </ErrorBoundary>
  );
}
