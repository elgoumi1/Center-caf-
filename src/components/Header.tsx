import React, { useEffect, useMemo, useRef, useState } from 'react';
import { ChevronDown, Menu, PlayCircle, Search, ShoppingCart, X } from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { ALL_SHOWCASE_PRODUCTS } from '../data/homepageShowcase';
import { HANI_MOHAMED_COPY } from '../data/reciterHaniMohamed';
import { translateProduct } from '../i18n';
import { formatCurrency, searchAutocomplete } from '../utils/marketplaceEngine';
import { CenterCaffeEmblem } from './BrandMarkLogo';

type NavDropdownKey = 'shop' | 'categories' | 'brands' | 'manufacturers' | null;

export const Header: React.FC = () => {
  const {
    route,
    navigate,
    dict,
    locale,
    products,
    currency,
    cartSummary,
    setCartOpen,
    wishlistIds,
    compareIds,
    orders,
  } = useMarketplace();

  const [openDropdown, setOpenDropdown] = useState<NavDropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [searchOpen, setSearchOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);
  const searchRef = useRef<HTMLFormElement>(null);

  const searchableProducts = useMemo(() => {
    const ids = new Set(products.map((p) => p.id));
    return [...products, ...ALL_SHOWCASE_PRODUCTS.filter((p) => !ids.has(p.id))];
  }, [products]);

  const searchSuggestions = useMemo(
    () => searchAutocomplete(searchableProducts, searchQuery, 6),
    [searchableProducts, searchQuery]
  );

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
      if (searchRef.current && !searchRef.current.contains(e.target as Node)) {
        setSearchOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
        setSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, []);

  const closeMenus = () => {
    setOpenDropdown(null);
    setMobileMenuOpen(false);
  };

  const toggleDropdown = (key: Exclude<NavDropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = searchQuery.trim();
    setSearchOpen(false);
    navigate('catalog', {
      filters: { query: q, category: 'ALL', brand: 'ALL', originCountry: 'ALL' },
    });
  };

  const dropdownItems: Record<
    Exclude<NavDropdownKey, null>,
    { label: string; onClick: () => void }[]
  > = {
    shop: [
      {
        label: dict.refMenuAllCoffeeProducts,
        onClick: () => {
          closeMenus();
          navigate('catalog', {
            filters: { wholesaleOnly: false, category: 'ALL', brand: 'ALL', originCountry: 'ALL', query: '' },
          });
        },
      },
      {
        label: dict.refMenuBestSellers,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { sortBy: 'featured', category: 'ALL', brand: 'ALL' } });
        },
      },
      {
        label: dict.refMenuNewArrivals,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { sortBy: 'newest', category: 'ALL', brand: 'ALL' } });
        },
      },
      {
        label: `${dict.refMenuCompare} (${compareIds.length})`,
        onClick: () => {
          closeMenus();
          navigate('compare');
        },
      },
      {
        label: `${dict.refMenuOrders} (${orders.length})`,
        onClick: () => {
          closeMenus();
          navigate('orders');
        },
      },
    ],
    categories: [
      {
        label: dict.refMenuInstantCoffee,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { category: 'Instant Coffee', brand: 'ALL' } });
        },
      },
      {
        label: dict.refMenuGroundCoffee,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { category: 'Ground Coffee', brand: 'ALL' } });
        },
      },
      {
        label: dict.refMenuCoffeeBeans,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { category: 'Coffee Beans', brand: 'ALL' } });
        },
      },
      {
        label: dict.refMenuCapsulesPods,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { category: 'Coffee Capsules & Pods', brand: 'ALL' } });
        },
      },
      {
        label: dict.refMenuGrinders,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { category: 'Coffee Grinders', brand: 'ALL' } });
        },
      },
      {
        label: dict.refMenuSpareParts,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { category: 'Spare Parts & Maintenance', brand: 'ALL' } });
        },
      },
    ],
    brands: [
      {
        label: dict.refMenuAllBrands,
        onClick: () => {
          closeMenus();
          navigate('brands');
        },
      },
      {
        label: dict.refMenuOrigins,
        onClick: () => {
          closeMenus();
          navigate('origins');
        },
      },
      {
        label: dict.refMenuCoffeeGuides,
        onClick: () => {
          closeMenus();
          navigate('blog', { blogSlug: null });
        },
      },
      {
        label: dict.refMenuAboutUs,
        onClick: () => {
          closeMenus();
          navigate('about');
        },
      },
    ],
    manufacturers: [
      {
        label: dict.refMenuBeverageDir,
        onClick: () => {
          closeMenus();
          navigate('beverage-directory', { beverageViewMode: 'grid' });
        },
      },
      {
        label: dict.refMenuCountryDir,
        onClick: () => {
          closeMenus();
          navigate('beverage-directory', { beverageViewMode: 'regions' });
        },
      },
      {
        label: dict.refMenuSellerPortal,
        onClick: () => {
          closeMenus();
          navigate('seller');
        },
      },
      {
        label: dict.refMenuAdminConsole,
        onClick: () => {
          closeMenus();
          navigate('admin');
        },
      },
    ],
  };

  const navLinkClass = (active: boolean) =>
    `inline-flex items-center gap-0.5 text-[13px] font-semibold whitespace-nowrap transition-colors pb-0.5 cursor-pointer ${
      active
        ? 'text-[#B27622] border-b-2 border-[#D49732]'
        : 'text-[#2D180B] hover:text-[#B27622] border-b-2 border-transparent'
    }`;

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 w-full bg-[#FBF3E7]/98 backdrop-blur-md border-b border-[#E2D1B8] shadow-[0_2px_10px_rgba(36,18,8,0.06)]"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-5 lg:px-8 py-2.5 lg:py-3">
        <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between gap-2.5 lg:gap-6">
          {/* Top / Left: Brand Identity + Mobile Controls */}
          <div className="flex items-center justify-between gap-3 shrink-0">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                closeMenus();
                navigate('home');
              }}
              className="flex items-center gap-2.5 group shrink-0"
            >
              <CenterCaffeEmblem className="w-11 h-11 sm:w-12 sm:h-12 shrink-0" />
              <div className="leading-none">
                <span className="block font-display text-[23px] sm:text-[27px] font-bold tracking-[0.04em] text-[#2B160A] group-hover:text-[#9A6B2F] transition-colors">
                  CENTER CAFFE
                </span>
                <span className="block text-[9.5px] sm:text-[10.5px] uppercase tracking-[0.22em] text-[#5C402C] font-bold mt-0.5">
                  {dict.logoSubtitle}
                </span>
              </div>
            </a>

            {/* Mobile cart & menu buttons */}
            <div className="flex lg:hidden items-center gap-2">
              <button
                type="button"
                onClick={() => setCartOpen(true)}
                aria-label={`${dict.cart} (${cartSummary.totalItems})`}
                className="relative w-9 h-9 rounded-lg border border-[#DECBAE] bg-white text-[#2B160A] flex items-center justify-center"
              >
                <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                <span className="absolute -top-1.5 -end-1.5 min-w-[18px] h-[18px] px-1 rounded-full bg-[#DC2626] text-white text-[10px] font-bold flex items-center justify-center tabular-nums">
                  {cartSummary.totalItems}
                </span>
              </button>
              <button
                type="button"
                onClick={() => setMobileMenuOpen((v) => !v)}
                aria-label={mobileMenuOpen ? dict.closeMenuAria : dict.openMenuAria}
                aria-expanded={mobileMenuOpen}
                className="w-9 h-9 rounded-lg border border-[#DECBAE] bg-white text-[#2B160A] flex items-center justify-center"
              >
                {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
              </button>
            </div>
          </div>

          {/* Right Column on Desktop: Navigation Row + Rounded Search Bar */}
          <div className="flex-1 min-w-0 flex flex-col gap-2">
            {/* Desktop Navigation Links */}
            <nav
              aria-label={dict.primaryNavAria}
              className="hidden lg:flex items-center justify-end gap-2.5 xl:gap-4"
            >
              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  navigate('home');
                }}
                className={navLinkClass(route === 'home')}
              >
                {dict.navHome}
              </button>

              {/* Shop dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('shop')}
                  aria-expanded={openDropdown === 'shop'}
                  className={navLinkClass(route === 'catalog' || openDropdown === 'shop')}
                >
                  <span>{dict.refNavShop}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </button>
                {openDropdown === 'shop' && (
                  <div className="absolute top-full start-0 mt-2 w-56 rounded-xl bg-white border border-[#E2D1B8] shadow-xl py-1.5 z-50">
                    {dropdownItems.shop.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.onClick}
                        className="w-full text-start px-3.5 py-2 text-[12.5px] font-medium text-[#241208] hover:bg-[#F7EFE3] hover:text-[#9A6B2F] cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Categories dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('categories')}
                  aria-expanded={openDropdown === 'categories'}
                  className={navLinkClass(openDropdown === 'categories')}
                >
                  <span>{dict.refNavCategories}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </button>
                {openDropdown === 'categories' && (
                  <div className="absolute top-full start-0 mt-2 w-60 rounded-xl bg-white border border-[#E2D1B8] shadow-xl py-1.5 z-50">
                    {dropdownItems.categories.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.onClick}
                        className="w-full text-start px-3.5 py-2 text-[12.5px] font-medium text-[#241208] hover:bg-[#F7EFE3] hover:text-[#9A6B2F] cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              {/* Coffee Brands dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('brands')}
                  aria-expanded={openDropdown === 'brands'}
                  className={navLinkClass(route === 'brands' || route === 'origins' || route === 'blog')}
                >
                  <span>{dict.refNavCoffeeBrands}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </button>
                {openDropdown === 'brands' && (
                  <div className="absolute top-full start-0 mt-2 w-56 rounded-xl bg-white border border-[#E2D1B8] shadow-xl py-1.5 z-50">
                    {dropdownItems.brands.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.onClick}
                        className="w-full text-start px-3.5 py-2 text-[12.5px] font-medium text-[#241208] hover:bg-[#F7EFE3] hover:text-[#9A6B2F] cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  navigate('catalog', { filters: { category: 'Coffee Machines', brand: 'ALL' } });
                }}
                className={navLinkClass(false)}
              >
                {dict.refNavCoffeeMachines}
              </button>

              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  navigate('catalog', { filters: { category: 'Coffee Accessories', brand: 'ALL' } });
                }}
                className={navLinkClass(false)}
              >
                {dict.refNavAccessories}
              </button>

              {/* Manufacturers dropdown */}
              <div className="relative">
                <button
                  type="button"
                  onClick={() => toggleDropdown('manufacturers')}
                  aria-expanded={openDropdown === 'manufacturers'}
                  className={navLinkClass(route === 'beverage-directory' || route === 'seller' || route === 'admin')}
                >
                  <span>{dict.refNavManufacturers}</span>
                  <ChevronDown className="w-3.5 h-3.5 opacity-70" aria-hidden="true" />
                </button>
                {openDropdown === 'manufacturers' && (
                  <div className="absolute top-full end-0 mt-2 w-60 rounded-xl bg-white border border-[#E2D1B8] shadow-xl py-1.5 z-50">
                    {dropdownItems.manufacturers.map((item) => (
                      <button
                        key={item.label}
                        type="button"
                        onClick={item.onClick}
                        className="w-full text-start px-3.5 py-2 text-[12.5px] font-medium text-[#241208] hover:bg-[#F7EFE3] hover:text-[#9A6B2F] cursor-pointer"
                      >
                        {item.label}
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  navigate('catalog', { filters: { wholesaleOnly: true, category: 'ALL', brand: 'ALL' } });
                }}
                className={navLinkClass(false)}
              >
                {dict.refNavWholesale}
              </button>

              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  navigate('contact');
                }}
                className={navLinkClass(route === 'contact')}
              >
                {dict.refNavContact}
              </button>

              <button
                type="button"
                onClick={() => {
                  closeMenus();
                  navigate('hani-mohamed');
                }}
                className={`inline-flex items-center gap-1 whitespace-nowrap px-2.5 py-1 rounded-full border text-[12px] font-semibold transition-colors cursor-pointer ${
                  route === 'hani-mohamed'
                    ? 'bg-[#562F14] text-[#F2C35B] border-[#562F14]'
                    : 'bg-[#FFFBF5] text-[#562F14] border-[#DECBAE] hover:bg-[#F2E5D2]'
                }`}
              >
                <PlayCircle className="w-3.5 h-3.5 shrink-0" aria-hidden="true" />
                <span>{(HANI_MOHAMED_COPY[locale] ?? HANI_MOHAMED_COPY.en).menuLabel}</span>
              </button>
            </nav>

            {/* Full-Width Rounded Search Bar with Espresso Search Button */}
            <form
              ref={searchRef}
              onSubmit={handleSearchSubmit}
              className="relative w-full"
              role="search"
            >
              <div className="flex items-stretch w-full rounded-full bg-white border border-[#D8C5A8] shadow-[inset_0_1px_2px_rgba(36,18,8,0.06)] overflow-hidden focus-within:ring-2 focus-within:ring-[#D49732]/50 focus-within:border-[#B87D23]">
                <input
                  type="search"
                  value={searchQuery}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchQuery(e.target.value);
                    setSearchOpen(true);
                  }}
                  placeholder={dict.heroSearchPlaceholder}
                  aria-label={dict.heroSearchPlaceholder}
                  className="flex-1 min-w-0 px-4 sm:px-5 py-2 text-[13px] sm:text-[13.5px] text-[#241208] placeholder-[#8A6E57] bg-transparent focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label={dict.searchButton}
                  className="px-4 sm:px-5 bg-gradient-to-b from-[#543018] to-[#341B0B] hover:from-[#6A3E1E] hover:to-[#44240F] text-white flex items-center justify-center transition-colors shrink-0 cursor-pointer"
                >
                  <Search className="w-4 h-4 stroke-[2.4]" aria-hidden="true" />
                </button>
              </div>

              {/* Autocomplete Suggestions Dropdown */}
              {searchOpen && searchQuery.trim().length >= 2 && searchSuggestions.length > 0 && (
                <div
                  role="listbox"
                  aria-label={dict.searchSuggestionsAria}
                  className="absolute top-full inset-x-0 mt-1.5 rounded-xl bg-white border border-[#E2D1B8] shadow-xl overflow-hidden z-50"
                >
                  {searchSuggestions.map((item) => {
                    const tr = translateProduct(item, locale);
                    return (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => {
                          setSearchOpen(false);
                          navigate('product', { productId: item.id });
                        }}
                        className="w-full flex items-center gap-3 px-3.5 py-2 hover:bg-[#F7EFE3] text-start border-b border-[#F2E7D8] last:border-b-0 cursor-pointer"
                      >
                        <img
                          src={item.imageUrl}
                          alt={tr.name}
                          className="w-9 h-9 rounded-md object-cover bg-[#FAF4EA] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-[12.5px] font-semibold text-[#241208] truncate">
                            {tr.name}
                          </p>
                          <p className="text-[11px] text-[#6E5442] truncate">
                            {item.brand} · {tr.category}
                          </p>
                        </div>
                        <span className="text-[12px] font-bold text-[#9A6B2F] shrink-0 tabular-nums">
                          {formatCurrency(item.priceUsd, currency)}
                        </span>
                      </button>
                    );
                  })}
                </div>
              )}
            </form>
          </div>
        </div>

        {/* Mobile Drawer Navigation */}
        {mobileMenuOpen && (
          <nav
            aria-label={dict.primaryNavAria}
            className="lg:hidden mt-3 pt-3 border-t border-[#E2D1B8] grid grid-cols-2 gap-1.5 text-[13px]"
          >
            <button
              type="button"
              onClick={() => { closeMenus(); navigate('home'); }}
              className="text-start px-3 py-2 rounded-lg font-semibold text-[#241208] hover:bg-[#F2E5D2]"
            >
              {dict.navHome}
            </button>
            <button
              type="button"
              onClick={() => { closeMenus(); navigate('catalog'); }}
              className="text-start px-3 py-2 rounded-lg font-semibold text-[#241208] hover:bg-[#F2E5D2]"
            >
              {dict.refNavShop}
            </button>
            <button
              type="button"
              onClick={() => { closeMenus(); navigate('catalog', { filters: { category: 'Coffee Machines' } }); }}
              className="text-start px-3 py-2 rounded-lg font-semibold text-[#241208] hover:bg-[#F2E5D2]"
            >
              {dict.refNavCoffeeMachines}
            </button>
            <button
              type="button"
              onClick={() => { closeMenus(); navigate('catalog', { filters: { category: 'Coffee Accessories' } }); }}
              className="text-start px-3 py-2 rounded-lg font-semibold text-[#241208] hover:bg-[#F2E5D2]"
            >
              {dict.refNavAccessories}
            </button>
            <button
              type="button"
              onClick={() => { closeMenus(); navigate('brands'); }}
              className="text-start px-3 py-2 rounded-lg font-semibold text-[#241208] hover:bg-[#F2E5D2]"
            >
              {dict.refNavCoffeeBrands}
            </button>
            <button
              type="button"
              onClick={() => { closeMenus(); navigate('beverage-directory'); }}
              className="text-start px-3 py-2 rounded-lg font-semibold text-[#241208] hover:bg-[#F2E5D2]"
            >
              {dict.refNavManufacturers}
            </button>
            <button
              type="button"
              onClick={() => { closeMenus(); navigate('catalog', { filters: { wholesaleOnly: true } }); }}
              className="text-start px-3 py-2 rounded-lg font-semibold text-[#241208] hover:bg-[#F2E5D2]"
            >
              {dict.refNavWholesale}
            </button>
            <button
              type="button"
              onClick={() => { closeMenus(); navigate('blog', { blogSlug: null }); }}
              className="text-start px-3 py-2 rounded-lg font-semibold text-[#241208] hover:bg-[#F2E5D2]"
            >
              {dict.navBlog}
            </button>
            <button
              type="button"
              onClick={() => { closeMenus(); navigate('wishlist'); }}
              className="text-start px-3 py-2 rounded-lg font-semibold text-[#241208] hover:bg-[#F2E5D2]"
            >
              {dict.refWishlist} ({wishlistIds.length})
            </button>
            <button
              type="button"
              onClick={() => { closeMenus(); navigate('contact'); }}
              className="text-start px-3 py-2 rounded-lg font-semibold text-[#9A6B2F] hover:bg-[#F2E5D2]"
            >
              {dict.refNavContact}
            </button>
            <button
              type="button"
              onClick={() => { closeMenus(); navigate('hani-mohamed'); }}
              className="col-span-2 inline-flex items-center justify-center gap-2 px-3 py-2.5 rounded-lg font-bold bg-[#562F14] text-[#F2C35B] hover:bg-[#3F2211]"
            >
              <PlayCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>{(HANI_MOHAMED_COPY[locale] ?? HANI_MOHAMED_COPY.en).menuLabel}</span>
            </button>
          </nav>
        )}
      </div>
    </header>
  );
};
