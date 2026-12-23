import React, { useEffect, useRef, useState } from 'react';
import {
  BookOpen,
  ChevronDown,
  Coffee,
  CupSoda,
  Globe,
  Handshake,
  Home,
  Info,
  Mail,
  Menu,
  ShoppingBag,
  X,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import { CenterCaffeEmblem } from './BrandMarkLogo';

type DropdownKey = 'coffee' | 'beverages' | 'directory' | 'b2b' | 'about' | null;

export const Header: React.FC = () => {
  const { route, navigate, dict, cartSummary, setCartOpen, wishlistIds, compareIds, orders } =
    useMarketplace();
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const onDocClick = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileMenuOpen(false);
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

  const handleContactJump = () => {
    closeMenus();
    navigate('contact');
  };

  const toggleDropdown = (key: Exclude<DropdownKey, null>) => {
    setOpenDropdown((prev) => (prev === key ? null : key));
  };

  const dropdownItems: Record<
    Exclude<DropdownKey, null>,
    { label: string; onClick: () => void }[]
  > = {
    coffee: [
      {
        label: dict.menuAllCoffeeCatalog,
        onClick: () => {
          closeMenus();
          navigate('catalog', {
            filters: { wholesaleOnly: false, category: 'ALL', brand: 'ALL', originCountry: 'ALL' },
          });
        },
      },
      {
        label: dict.menuCoffeeBeansRoasters,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { category: 'Coffee Beans', subcategory: 'ALL' } });
        },
      },
      {
        label: dict.menuGroundCoffeeCapsules,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { category: 'Ground Coffee', subcategory: 'ALL' } });
        },
      },
      {
        label: dict.menuCoffeeMachinesEquip,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { category: 'Coffee Machines', subcategory: 'ALL' } });
        },
      },
      {
        label: dict.menuCoffeeGrinders,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { category: 'Coffee Grinders', subcategory: 'ALL' } });
        },
      },
      {
        label: dict.menuCoffeeAccessoriesParts,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { category: 'Coffee Accessories', subcategory: 'ALL' } });
        },
      },
    ],
    beverages: [
      {
        label: dict.menuAllBeverageIndustries,
        onClick: () => {
          closeMenus();
          navigate('beverage-directory', {
            beverageFilters: {
              industry: 'ALL',
              category: 'ALL',
              region: 'ALL',
              country: 'ALL',
              companyName: 'ALL',
              query: '',
            },
            beverageViewMode: 'grid',
          });
        },
      },
      {
        label: dict.menuCoffeeIndustryProducers,
        onClick: () => {
          closeMenus();
          navigate('beverage-directory', {
            beverageFilters: { industry: 'coffee_industry', category: 'ALL' },
            beverageViewMode: 'grid',
          });
        },
      },
      {
        label: dict.menuNonAlcoholicBeverages,
        onClick: () => {
          closeMenus();
          navigate('beverage-directory', {
            beverageFilters: { industry: 'non_alcoholic', category: 'ALL' },
            beverageViewMode: 'grid',
          });
        },
      },
      {
        label: dict.menuSpecialtyTeaCafe,
        onClick: () => {
          closeMenus();
          navigate('beverage-directory', {
            beverageFilters: { industry: 'specialty_tea_cafe', category: 'ALL' },
            beverageViewMode: 'grid',
          });
        },
      },
    ],
    directory: [
      {
        label: dict.menuGlobalManufacturersDir,
        onClick: () => {
          closeMenus();
          navigate('beverage-directory', { beverageViewMode: 'grid' });
        },
      },
      {
        label: dict.menuCountriesRegionsDir,
        onClick: () => {
          closeMenus();
          navigate('beverage-directory', { beverageViewMode: 'regions' });
        },
      },
      {
        label: dict.menuBrandsCount,
        onClick: () => {
          closeMenus();
          navigate('brands');
        },
      },
      {
        label: dict.menuOriginsCount,
        onClick: () => {
          closeMenus();
          navigate('origins');
        },
      },
    ],
    b2b: [
      {
        label: dict.menuWholesaleBulkLots,
        onClick: () => {
          closeMenus();
          navigate('catalog', { filters: { wholesaleOnly: true } });
        },
      },
      {
        label: dict.menuSellerSupplierPortal,
        onClick: () => {
          closeMenus();
          navigate('seller');
        },
      },
      {
        label: dict.menuOperationsConsole,
        onClick: () => {
          closeMenus();
          navigate('admin');
        },
      },
      {
        label: `${dict.orderTracking} (${orders.length})`,
        onClick: () => {
          closeMenus();
          navigate('orders');
        },
      },
    ],
    about: [
      {
        label: dict.footerAboutLink,
        onClick: () => {
          closeMenus();
          navigate('about');
        },
      },
      {
        label: dict.footerBlogLink,
        onClick: () => {
          closeMenus();
          navigate('blog', { blogSlug: null });
        },
      },
      {
        label: dict.footerPrivacyLink,
        onClick: () => {
          closeMenus();
          navigate('privacy-policy');
        },
      },
      {
        label: dict.footerTermsLink,
        onClick: () => {
          closeMenus();
          navigate('terms');
        },
      },
      {
        label: dict.footerDisclaimerLink,
        onClick: () => {
          closeMenus();
          navigate('disclaimer');
        },
      },
      {
        label: `${dict.wishlist} (${wishlistIds.length})`,
        onClick: () => {
          closeMenus();
          navigate('wishlist');
        },
      },
      {
        label: `${dict.compare} (${compareIds.length})`,
        onClick: () => {
          closeMenus();
          navigate('compare');
        },
      },
    ],
  };

  const navButtons: {
    key: Exclude<DropdownKey, null>;
    label: string;
    icon: React.ReactNode;
    active: boolean;
  }[] = [
    {
      key: 'coffee',
      label: dict.navCoffee,
      icon: <Coffee className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />,
      active: route === 'catalog' || route === 'product',
    },
    {
      key: 'beverages',
      label: dict.navBeverages,
      icon: <CupSoda className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />,
      active: route === 'beverage-directory',
    },
    {
      key: 'directory',
      label: dict.navDirectoryMenu,
      icon: <Globe className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />,
      active: route === 'brands' || route === 'origins',
    },
    {
      key: 'b2b',
      label: dict.navB2bTrade,
      icon: <Handshake className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />,
      active: route === 'seller' || route === 'admin' || route === 'orders',
    },
    {
      key: 'about',
      label: dict.navAbout,
      icon: <Info className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />,
      active:
        route === 'about' ||
        route === 'privacy-policy' ||
        route === 'terms' ||
        route === 'disclaimer' ||
        route === 'wishlist' ||
        route === 'compare',
    },
  ];

  const groupLabels: Record<Exclude<DropdownKey, null>, string> = {
    coffee: dict.navCoffee,
    beverages: dict.navBeverages,
    directory: dict.navDirectoryMenu,
    b2b: dict.navB2bTrade,
    about: dict.navAbout,
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-[#E5E7EB] shadow-[0_1px_12px_rgba(24,24,27,0.05)]"
    >
      <div className="max-w-[1440px] mx-auto px-3 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-2 sm:gap-4">
        {/* Start: Espresso & Coffee-Gold CENTER CAFFE Logo + Subtitle */}
        <button
          type="button"
          onClick={() => {
            closeMenus();
            navigate('home');
          }}
          className="flex items-center gap-2 sm:gap-3 text-start min-w-0 shrink group focus-visible:outline-2 focus-visible:outline-[#9A6B2F] rounded-lg"
        >
          <CenterCaffeEmblem className="w-8 h-8 sm:w-11 sm:h-11 shrink-0 transition-transform duration-200 group-hover:scale-105" />
          <div className="leading-none min-w-0">
            <span className="block font-display text-lg sm:text-2xl lg:text-[26px] font-bold tracking-[0.04em] sm:tracking-[0.06em] text-[#1F1A17] whitespace-nowrap">
              CENTER CAFFE
            </span>
            <span className="block mt-0.5 sm:mt-1 text-[8px] sm:text-[10px] font-semibold tracking-[0.16em] sm:tracking-[0.26em] text-[#9A6B2F] uppercase whitespace-nowrap">
              {dict.logoSubtitle}
            </span>
          </div>
        </button>

        {/* End: Main Navigation Bar */}
        <div className="flex items-center gap-1.5 sm:gap-2 lg:gap-3 shrink-0">
          <nav aria-label={dict.primaryNavAria} className="hidden lg:flex items-center gap-1">
            <button
              type="button"
              onClick={() => {
                closeMenus();
                navigate('home');
              }}
              className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-md text-xs font-bold transition-colors whitespace-nowrap shrink-0 ${
                route === 'home'
                  ? 'bg-[#9A6B2F] text-white shadow-xs'
                  : 'text-[#18181B] hover:text-[#9A6B2F] hover:bg-[#F8F7F4]'
              }`}
            >
              <Home className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{dict.navHome}</span>
            </button>

            {navButtons.map((item) => {
              const isOpen = openDropdown === item.key;
              return (
                <div key={item.key} className="relative">
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    onClick={() => toggleDropdown(item.key)}
                    className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                      item.active || isOpen
                        ? 'text-[#9A6B2F] bg-[#F8F7F4]'
                        : 'text-[#18181B] hover:text-[#9A6B2F] hover:bg-[#F8F7F4]'
                    }`}
                  >
                    {item.icon}
                    <span>{item.label}</span>
                    <ChevronDown
                      className={`w-3 h-3 text-[#9A6B2F] transition-transform ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {isOpen && (
                    <div
                      role="menu"
                      className="absolute start-0 mt-2 w-64 rounded-xl bg-white border border-[#E5E7EB] shadow-lg py-1.5 z-50"
                    >
                      {dropdownItems[item.key].map((sub) => (
                        <button
                          key={sub.label}
                          role="menuitem"
                          type="button"
                          onClick={sub.onClick}
                          className="w-full text-start px-4 py-2.5 text-xs text-[#18181B] hover:bg-[#F8F7F4] hover:text-[#9A6B2F] transition-colors"
                        >
                          {sub.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}

            <a
              href="/blog"
              onClick={(e) => {
                e.preventDefault();
                closeMenus();
                navigate('blog', { blogSlug: null });
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                route === 'blog'
                  ? 'text-[#9A6B2F] bg-[#F8F7F4]'
                  : 'text-[#18181B] hover:text-[#9A6B2F] hover:bg-[#F8F7F4]'
              }`}
            >
              <BookOpen className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
              <span>{dict.navBlog}</span>
            </a>

            <a
              href="/contact"
              onClick={(e) => {
                e.preventDefault();
                handleContactJump();
              }}
              className={`inline-flex items-center gap-1 px-2.5 py-2 rounded-md text-xs font-medium transition-colors whitespace-nowrap shrink-0 ${
                route === 'contact'
                  ? 'text-[#9A6B2F] bg-[#F8F7F4]'
                  : 'text-[#18181B] hover:text-[#9A6B2F] hover:bg-[#F8F7F4]'
              }`}
            >
              <Mail className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
              <span>{dict.navContact}</span>
            </a>
          </nav>

          {/* Compact Cart Trigger */}
          <button
            type="button"
            onClick={() => setCartOpen(true)}
            aria-label={`${dict.cart} (${cartSummary.totalItems})`}
            className="inline-flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-[#18181B] bg-white hover:bg-[#F8F7F4] border border-[#E6E0D6] hover:border-[#9A6B2F] rounded-md transition-colors whitespace-nowrap shrink-0 tabular-nums shadow-xs"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#9A6B2F]" aria-hidden="true" />
            <span>
              {dict.cart} ({cartSummary.totalItems})
            </span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label={mobileMenuOpen ? dict.closeMenuAria : dict.openMenuAria}
            aria-expanded={mobileMenuOpen}
            className="lg:hidden p-1.5 sm:p-2 rounded-md border border-[#E5E7EB] text-[#18181B] hover:border-[#9A6B2F] transition-colors shrink-0"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-[#E5E7EB] bg-white px-4 py-4 space-y-3 max-h-[75vh] overflow-y-auto shadow-lg">
          <button
            type="button"
            onClick={() => {
              closeMenus();
              navigate('home');
            }}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg bg-[#9A6B2F] text-white text-xs font-bold"
          >
            <Home className="w-4 h-4" />
            <span>{dict.navHome}</span>
          </button>

          {(Object.keys(dropdownItems) as Exclude<DropdownKey, null>[]).map((groupKey) => (
            <div key={groupKey} className="border border-[#E6E0D6] bg-[#FAFAFA] rounded-lg p-2.5 space-y-1">
              <p className="px-2 text-[11px] font-bold uppercase tracking-wider text-[#9A6B2F]">
                {groupLabels[groupKey]}
              </p>
              {dropdownItems[groupKey].map((sub) => (
                <button
                  key={sub.label}
                  type="button"
                  onClick={sub.onClick}
                  className="w-full text-start px-2 py-2 text-xs text-[#18181B] hover:bg-white rounded-md"
                >
                  {sub.label}
                </button>
              ))}
            </div>
          ))}

          <a
            href="/blog"
            onClick={(e) => {
              e.preventDefault();
              closeMenus();
              navigate('blog', { blogSlug: null });
            }}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg border border-[#E6E0D6] bg-[#FAFAFA] text-xs font-semibold text-[#18181B]"
          >
            <BookOpen className="w-4 h-4 text-[#9A6B2F]" />
            <span>{dict.footerBlogLink}</span>
          </a>

          <a
            href="/contact"
            onClick={(e) => {
              e.preventDefault();
              handleContactJump();
            }}
            className="w-full flex items-center gap-2 px-3 py-2.5 rounded-lg border border-[#E6E0D6] bg-[#FAFAFA] text-xs font-semibold text-[#18181B]"
          >
            <Mail className="w-4 h-4 text-[#9A6B2F]" />
            <span>{dict.navContactAndInquiries}</span>
          </a>
        </div>
      )}
    </header>
  );
};
