import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { onAuthStateChanged, User } from 'firebase/auth';
import {
  collection,
  doc,
  getDoc,
  getDocs,
  limit,
  query,
  serverTimestamp,
  setDoc,
  updateDoc,
  where,
  writeBatch,
} from 'firebase/firestore';
import { DEFAULT_COUPONS, SEED_CATALOG_PRODUCTS, SEED_REVIEWS } from '../data/catalog';
import { SEED_BEVERAGE_COMPANIES } from '../data/beverageDirectory';
import {
  getDictionary,
  isSupportedLocale,
  resolveInitialLocale,
  SUPPORTED_LOCALES,
  UiDictionary,
} from '../data/i18n';
import { COFFEE_NEWS } from '../data/brandsAndOrigins';
import {
  auth,
  db,
  handleFirestoreError,
  OperationType,
  signInWithGoogle,
  signOutUser,
  testFirestoreConnection,
} from '../lib/firebase';
import {
  BeverageCompanyProfile,
  CartItem,
  CouponDefinition,
  CurrencyCode,
  Locale,
  MarketplaceOrder,
  NewsArticle,
  PaymentGatewayConfig,
  PaymentMethod,
  Product,
  ProductReview,
  RfqRequest,
  ThemeMode,
  UserProfile,
  UserRole,
  VendorApplication,
} from '../types/marketplace';
import { BeverageDirectoryFilters } from '../utils/beverageDirectoryEngine';
import { calculateCartSummary, CartSummary, CatalogFilters } from '../utils/marketplaceEngine';
import {
  ActiveRoute,
  buildPathForRoute,
  parseLocationState,
} from '../utils/routing';
import {
  applyDocumentSeoMetadata,
  resolvePageSeoMetadata,
} from '../utils/seoEngine';
import {
  buildConsentRecord,
  COOKIE_CONSENT_STORAGE_KEY,
  CookieConsentChoice,
  CookieConsentRecord,
  parseConsentRecord,
} from '../utils/cookieConsent';

export type { ActiveRoute };

interface MarketplaceContextValue {
  route: ActiveRoute;
  navigate: (
    route: ActiveRoute,
    opts?: {
      productId?: string;
      blogSlug?: string | null;
      filters?: Partial<CatalogFilters>;
      beverageFilters?: Partial<BeverageDirectoryFilters>;
      beverageViewMode?: 'grid' | 'regions';
      selectedCompanyId?: string | null;
      brandName?: string;
      originName?: string;
    }
  ) => void;
  selectedProductId: string | null;
  selectedBlogSlug: string | null;
  selectedBrandName: string | null;
  selectedOriginName: string | null;
  catalogFilters: CatalogFilters;
  setCatalogFilters: React.Dispatch<React.SetStateAction<CatalogFilters>>;
  beverageFilters: BeverageDirectoryFilters;
  setBeverageFilters: React.Dispatch<React.SetStateAction<BeverageDirectoryFilters>>;
  beverageViewMode: 'grid' | 'regions';
  setBeverageViewMode: React.Dispatch<React.SetStateAction<'grid' | 'regions'>>;
  selectedBeverageCompanyId: string | null;
  setSelectedBeverageCompanyId: React.Dispatch<React.SetStateAction<string | null>>;
  cookieConsent: CookieConsentRecord | null;
  cookieBannerOpen: boolean;
  saveCookieConsent: (choice: CookieConsentChoice) => void;
  reopenCookieBanner: () => void;

  theme: ThemeMode;
  toggleTheme: () => void;
  beverageCompanies: BeverageCompanyProfile[];
  addOrUpdateBeverageCompany: (company: BeverageCompanyProfile) => void;
  deleteBeverageCompany: (id: string) => void;
  resetBeverageDirectory: () => void;

  locale: Locale;
  setLocale: (loc: Locale) => void;
  dict: UiDictionary;
  isRtl: boolean;
  currency: CurrencyCode;
  setCurrency: (cur: CurrencyCode) => void;

  authReady: boolean;
  firebaseUser: User | null;
  userProfile: UserProfile | null;
  activePreviewRole: UserRole;
  setActivePreviewRole: (role: UserRole) => void;
  signIn: () => Promise<void>;
  signOut: () => Promise<void>;
  authError: string | null;

  products: Product[];
  addOrUpdateProduct: (product: Product) => Promise<void>;
  bulkImportProducts: (items: Product[]) => Promise<void>;
  deleteProductById: (id: string) => void;

  reviews: ProductReview[];
  addReview: (productId: string, rating: number, comment: string) => Promise<void>;

  cart: CartItem[];
  cartOpen: boolean;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, qty?: number, useWholesaleTier?: boolean) => void;
  updateCartQty: (productId: string, qty: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void;

  wishlistIds: string[];
  toggleWishlist: (productId: string) => void;
  compareIds: string[];
  toggleCompare: (productId: string) => void;
  recentlyViewedIds: string[];
  markProductViewed: (productId: string) => void;

  coupons: CouponDefinition[];
  setCoupons: React.Dispatch<React.SetStateAction<CouponDefinition[]>>;
  appliedCouponCode: string;
  applyCouponCode: (code: string) => void;
  shippingCountry: string;
  setShippingCountry: (country: string) => void;
  cartSummary: CartSummary;

  orders: MarketplaceOrder[];
  placeOrder: (payload: {
    customerName: string;
    customerEmail: string;
    shippingCountry: string;
    shippingAddress: string;
    paymentMethod: PaymentMethod;
  }) => Promise<MarketplaceOrder>;
  updateOrderStatus: (orderId: string, status: MarketplaceOrder['status']) => Promise<void>;

  rfqs: RfqRequest[];
  submitRfq: (payload: {
    buyerCompany: string;
    product: Product;
    quantity: number;
    destinationCountry: string;
    notes: string;
  }) => Promise<RfqRequest>;
  updateRfqStatus: (rfqId: string, status: RfqRequest['status']) => Promise<void>;

  vendorApplications: VendorApplication[];
  submitVendorApplication: (payload: {
    companyName: string;
    vendorType: VendorApplication['vendorType'];
    country: string;
    registrationNumber: string;
  }) => Promise<VendorApplication>;
  reviewVendorApplication: (appId: string, status: 'approved' | 'rejected') => Promise<void>;

  paymentConfig: PaymentGatewayConfig;
  setPaymentConfig: React.Dispatch<React.SetStateAction<PaymentGatewayConfig>>;

  newsArticles: NewsArticle[];
  setNewsArticles: React.Dispatch<React.SetStateAction<NewsArticle[]>>;
}

const MarketplaceContext = createContext<MarketplaceContextValue | null>(null);

const STORAGE_KEYS = {
  cart: 'hc_cart_v1',
  wishlist: 'hc_wishlist_v1',
  compare: 'hc_compare_v1',
  recent: 'hc_recent_v1',
  locale: 'hc_locale_v1',
  currency: 'hc_currency_v1',
  orders: 'hc_orders_v1',
  rfqs: 'hc_rfqs_v1',
  vendorApps: 'hc_vendor_apps_v1',
  customProducts: 'hc_custom_products_v1',
  reviews: 'hc_reviews_v1',
  paymentConfig: 'hc_payment_config_v1',
  theme: 'hc_theme_v1',
  beverageDirectory: 'hc_beverage_directory_v1',
};

function loadJson<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    return raw ? (JSON.parse(raw) as T) : fallback;
  } catch {
    return fallback;
  }
}

export const MarketplaceProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const initialLocation =
    typeof window !== 'undefined'
      ? parseLocationState(window.location.pathname, window.location.search)
      : { route: 'home' as ActiveRoute, productId: null, blogSlug: null };

  const [route, setRoute] = useState<ActiveRoute>(initialLocation.route);
  const [selectedProductId, setSelectedProductId] = useState<string | null>(initialLocation.productId);
  const [selectedBlogSlug, setSelectedBlogSlug] = useState<string | null>(initialLocation.blogSlug);
  const [selectedBrandName, setSelectedBrandName] = useState<string | null>(null);
  const [selectedOriginName, setSelectedOriginName] = useState<string | null>(null);
  const [catalogFilters, setCatalogFilters] = useState<CatalogFilters>(() => {
    const isWholesaleQuery =
      typeof window !== 'undefined' &&
      new URLSearchParams(window.location.search).get('view')?.toLowerCase() === 'wholesale';
    return {
      sortBy: 'featured',
      wholesaleOnly: isWholesaleQuery ? true : undefined,
    };
  });
  const [beverageFilters, setBeverageFilters] = useState<BeverageDirectoryFilters>({
    industry: 'ALL',
    category: 'ALL',
    region: 'ALL',
    country: 'ALL',
    companyName: 'ALL',
    query: '',
  });
  const [beverageViewMode, setBeverageViewMode] = useState<'grid' | 'regions'>('grid');
  const [selectedBeverageCompanyId, setSelectedBeverageCompanyId] = useState<string | null>(null);

  const [cookieConsent, setCookieConsent] = useState<CookieConsentRecord | null>(() => {
    if (typeof window === 'undefined') return null;
    try {
      return parseConsentRecord(localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY));
    } catch {
      return null;
    }
  });
  const [cookieBannerOpen, setCookieBannerOpen] = useState<boolean>(() => {
    if (typeof window === 'undefined') return false;
    try {
      return parseConsentRecord(localStorage.getItem(COOKIE_CONSENT_STORAGE_KEY)) === null;
    } catch {
      return true;
    }
  });

  const [theme, setTheme] = useState<ThemeMode>('light');
  const [beverageCompanies, setBeverageCompanies] = useState<BeverageCompanyProfile[]>(() => {
    const loaded = loadJson<BeverageCompanyProfile[]>(
      STORAGE_KEYS.beverageDirectory,
      SEED_BEVERAGE_COMPANIES
    );
    const hasLegacyAlcoholic = loaded.some(
      (c) =>
        (c as { industry?: string }).industry === 'alcoholic_18_plus' ||
        Boolean(c.ageRestricted18Plus)
    );
    const hasSpecialtyPillar = loaded.some((c) => c.industry === 'specialty_tea_cafe');
    if (hasLegacyAlcoholic || !hasSpecialtyPillar || loaded.length === 0) {
      return SEED_BEVERAGE_COMPANIES;
    }
    return loaded;
  });

  const [locale, setLocaleState] = useState<Locale>(() => {
    if (typeof window === 'undefined') return 'en';
    return resolveInitialLocale(
      localStorage.getItem(STORAGE_KEYS.locale),
      typeof navigator !== 'undefined' ? navigator.language : undefined
    );
  });
  const [currency, setCurrencyState] = useState<CurrencyCode>(() =>
    loadJson<CurrencyCode>(STORAGE_KEYS.currency, 'USD')
  );

  const [authReady, setAuthReady] = useState(false);
  const [firebaseUser, setFirebaseUser] = useState<User | null>(null);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [activePreviewRole, setActivePreviewRole] = useState<UserRole>('customer');
  const [authError, setAuthError] = useState<string | null>(null);

  const [products, setProducts] = useState<Product[]>(() => {
    const custom = loadJson<Product[]>(STORAGE_KEYS.customProducts, []);
    const map = new Map<string, Product>();
    SEED_CATALOG_PRODUCTS.forEach((p) => map.set(p.id, p));
    custom.forEach((p) => {
      if (!/alcohol|whisky|vodka|champagne|cognac|beer|\bwine\b/i.test(`${p.category} ${p.name}`)) {
        map.set(p.id, p);
      }
    });
    return Array.from(map.values());
  });

  const [reviews, setReviews] = useState<ProductReview[]>(() =>
    loadJson<ProductReview[]>(STORAGE_KEYS.reviews, SEED_REVIEWS)
  );

  const [cart, setCart] = useState<CartItem[]>(() => loadJson<CartItem[]>(STORAGE_KEYS.cart, []));
  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.wishlist, [])
  );
  const [compareIds, setCompareIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.compare, [])
  );
  const [recentlyViewedIds, setRecentlyViewedIds] = useState<string[]>(() =>
    loadJson<string[]>(STORAGE_KEYS.recent, [])
  );

  const [coupons, setCoupons] = useState<CouponDefinition[]>(DEFAULT_COUPONS);
  const [appliedCouponCode, setAppliedCouponCode] = useState('');
  const [shippingCountry, setShippingCountry] = useState('Morocco');

  const [orders, setOrders] = useState<MarketplaceOrder[]>(() =>
    loadJson<MarketplaceOrder[]>(STORAGE_KEYS.orders, [])
  );
  const [rfqs, setRfqs] = useState<RfqRequest[]>(() =>
    loadJson<RfqRequest[]>(STORAGE_KEYS.rfqs, [])
  );
  const [vendorApplications, setVendorApplications] = useState<VendorApplication[]>(() =>
    loadJson<VendorApplication[]>(STORAGE_KEYS.vendorApps, [])
  );

  const [paymentConfig, setPaymentConfig] = useState<PaymentGatewayConfig>(() =>
    loadJson<PaymentGatewayConfig>(STORAGE_KEYS.paymentConfig, {
      cmiMerchantId: '',
      cmiConfigured: false,
      stripeConfigured: false,
      paypalConfigured: false,
      bankTransferIban: 'MA64-0115-1900-0001-2050-0089-4123 (Config Pending Live Treasury)',
      codEnabledRegions: ['Morocco', 'United Arab Emirates', 'Saudi Arabia'],
    })
  );

  const [newsArticles, setNewsArticles] = useState<NewsArticle[]>(COFFEE_NEWS);

  // Sync HTML dir & lang for RTL Arabic support
  const localeMeta = SUPPORTED_LOCALES.find((l) => l.code === locale) || SUPPORTED_LOCALES[0];
  const isRtl = localeMeta.dir === 'rtl';
  const dict = useMemo(() => getDictionary(locale), [locale]);

  const activeSeoProduct = useMemo(
    () => (route === 'product' && selectedProductId ? products.find((p) => p.id === selectedProductId) ?? null : null),
    [route, selectedProductId, products]
  );

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = localeMeta.dir;
    const originUrl =
      typeof window !== 'undefined' && window.location?.origin
        ? window.location.origin
        : 'https://centercaffe.trade';
    const seo = resolvePageSeoMetadata({
      route,
      locale,
      dict,
      product: activeSeoProduct,
      blogSlug: selectedBlogSlug,
      catalogCategory: catalogFilters.category,
      catalogWholesaleOnly: catalogFilters.wholesaleOnly,
      originName: selectedOriginName,
      originUrl,
    });
    applyDocumentSeoMetadata(seo);
    localStorage.setItem(STORAGE_KEYS.locale, JSON.stringify(locale));
  }, [
    locale,
    localeMeta.dir,
    dict,
    route,
    activeSeoProduct,
    selectedBlogSlug,
    catalogFilters.category,
    catalogFilters.wholesaleOnly,
    selectedOriginName,
  ]);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
    localStorage.setItem(STORAGE_KEYS.theme, JSON.stringify('light'));
  }, [theme]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.beverageDirectory, JSON.stringify(beverageCompanies));
  }, [beverageCompanies]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.currency, JSON.stringify(currency));
  }, [currency]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
  }, [wishlistIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.compare, JSON.stringify(compareIds));
  }, [compareIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.recent, JSON.stringify(recentlyViewedIds));
  }, [recentlyViewedIds]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.rfqs, JSON.stringify(rfqs));
  }, [rfqs]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.vendorApps, JSON.stringify(vendorApplications));
  }, [vendorApplications]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.reviews, JSON.stringify(reviews));
  }, [reviews]);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEYS.paymentConfig, JSON.stringify(paymentConfig));
  }, [paymentConfig]);

  // Firebase Connection Test + Auth Listener
  useEffect(() => {
    testFirestoreConnection();

    const unsub = onAuthStateChanged(auth, async (user) => {
      setFirebaseUser(user);
      if (user) {
        try {
          const userRef = doc(db, 'users', user.uid);
          const snap = await getDoc(userRef);
          if (snap.exists()) {
            const data = snap.data() as UserProfile;
            setUserProfile(data);
            setActivePreviewRole(data.role);
          } else {
            const defaultProfile: UserProfile = {
              uid: user.uid,
              email: user.email || 'buyer@centercaffe.trade',
              displayName: user.displayName || 'Coffee Buyer',
              role: 'customer',
              preferredCurrency: currency,
              preferredLocale: locale,
            };
            await setDoc(userRef, {
              ...defaultProfile,
              createdAt: serverTimestamp(),
              updatedAt: serverTimestamp(),
            });
            setUserProfile({
              ...defaultProfile,
              role: user.email === 'mohamedelgoumi60@gmail.com' ? 'admin' : 'customer',
            });
            if (user.email === 'mohamedelgoumi60@gmail.com') {
              setActivePreviewRole('admin');
            }
          }

          // Load user's Firestore orders & RFQs (bounded)
          const ordersQuery =
            user.email === 'mohamedelgoumi60@gmail.com'
              ? query(collection(db, 'orders'), limit(40))
              : query(collection(db, 'orders'), where('customerId', '==', user.uid), limit(40));
          const orderSnaps = await getDocs(ordersQuery);
          if (!orderSnaps.empty) {
            const remoteOrders = orderSnaps.docs.map((d) => d.data() as MarketplaceOrder);
            setOrders((prev) => {
              const map = new Map<string, MarketplaceOrder>();
              prev.forEach((o) => map.set(o.id, o));
              remoteOrders.forEach((o) => map.set(o.id, o));
              return Array.from(map.values());
            });
          }
        } catch (err) {
          console.warn('Firestore user/order sync notice:', err);
        }
      } else {
        setUserProfile(null);
      }
      setAuthReady(true);
    });

    // Load published Firestore products (one-time bounded read)
    (async () => {
      try {
        const q = query(collection(db, 'products'), where('published', '==', true), limit(60));
        const snaps = await getDocs(q);
        if (!snaps.empty) {
          const remoteProducts = snaps.docs.map((d) => d.data() as Product);
          setProducts((prev) => {
            const map = new Map<string, Product>();
            prev.forEach((p) => map.set(p.id, p));
            remoteProducts.forEach((p) => map.set(p.id, p));
            return Array.from(map.values());
          });
        }
      } catch (err) {
        console.warn('Firestore public catalog read notice:', err);
      }
    })();

    return () => unsub();
  }, []);

  useEffect(() => {
    if (typeof window === 'undefined') return;
    const onPopState = () => {
      const parsed = parseLocationState(window.location.pathname, window.location.search);
      setRoute(parsed.route);
      setSelectedProductId(parsed.productId);
      setSelectedBlogSlug(parsed.blogSlug);
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  const saveCookieConsent = (choice: CookieConsentChoice) => {
    const record = buildConsentRecord(choice);
    setCookieConsent(record);
    setCookieBannerOpen(false);
    try {
      localStorage.setItem(COOKIE_CONSENT_STORAGE_KEY, JSON.stringify(record));
    } catch {
      // Ignore storage quota exceptions
    }
  };

  const reopenCookieBanner = () => {
    setCookieBannerOpen(true);
  };

  const setLocale = (loc: Locale) => {
    if (isSupportedLocale(loc)) {
      setLocaleState(loc);
    }
  };
  const setCurrency = (cur: CurrencyCode) => setCurrencyState(cur);

  const toggleTheme = () => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));

  const addOrUpdateBeverageCompany = (company: BeverageCompanyProfile) => {
    setBeverageCompanies((prev) => {
      const idx = prev.findIndex((c) => c.id === company.id);
      if (idx >= 0) {
        return prev.map((c) => (c.id === company.id ? company : c));
      }
      return [company, ...prev];
    });
  };

  const deleteBeverageCompany = (id: string) => {
    setBeverageCompanies((prev) => prev.filter((c) => c.id !== id));
  };

  const resetBeverageDirectory = () => {
    setBeverageCompanies(SEED_BEVERAGE_COMPANIES);
  };

  const navigate: MarketplaceContextValue['navigate'] = (nextRoute, opts) => {
    const nextBlogSlug =
      nextRoute === 'blog' ? (opts && 'blogSlug' in opts ? opts.blogSlug ?? null : null) : null;
    setSelectedBlogSlug(nextBlogSlug);

    if (opts?.productId) {
      setSelectedProductId(opts.productId);
      setRecentlyViewedIds((prev) => [opts.productId!, ...prev.filter((id) => id !== opts.productId)].slice(0, 8));
    }

    if (typeof window !== 'undefined') {
      const nextWholesale =
        opts?.filters && 'wholesaleOnly' in opts.filters
          ? Boolean(opts.filters.wholesaleOnly)
          : Boolean(catalogFilters.wholesaleOnly);
      const targetPath = buildPathForRoute(nextRoute, {
        productId: opts?.productId,
        blogSlug: nextBlogSlug,
        wholesaleOnly: nextRoute === 'catalog' ? nextWholesale : false,
      });
      const currentFull = `${window.location.pathname}${window.location.search}`;
      if (currentFull !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
    }

    if (opts?.brandName !== undefined) setSelectedBrandName(opts.brandName);
    if (opts?.originName !== undefined) setSelectedOriginName(opts.originName);
    if (opts?.filters) {
      setCatalogFilters((prev) => ({ ...prev, ...opts.filters }));
    }
    if (opts?.beverageFilters) {
      setBeverageFilters((prev) => ({ ...prev, ...opts.beverageFilters }));
    }
    if (opts?.beverageViewMode) {
      setBeverageViewMode(opts.beverageViewMode);
    } else if (nextRoute === 'beverage-directory' && opts?.beverageFilters) {
      setBeverageViewMode('grid');
    }
    if (opts?.selectedCompanyId !== undefined) {
      setSelectedBeverageCompanyId(opts.selectedCompanyId);
    } else if (nextRoute !== 'beverage-directory') {
      setSelectedBeverageCompanyId(null);
    }
    setRoute(nextRoute);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const signIn = async () => {
    setAuthError(null);
    try {
      await signInWithGoogle();
    } catch (err) {
      setAuthError(err instanceof Error ? err.message : 'Sign-in cancelled or blocked.');
    }
  };

  const signOut = async () => {
    await signOutUser();
    setUserProfile(null);
    setActivePreviewRole('customer');
  };

  const persistCustomProducts = (nextList: Product[]) => {
    const customOnly = nextList.filter(
      (p) => !SEED_CATALOG_PRODUCTS.some((s) => s.id === p.id) || p.dataOrigin === 'seller_listed'
    );
    localStorage.setItem(STORAGE_KEYS.customProducts, JSON.stringify(customOnly));
  };

  const addOrUpdateProduct = async (product: Product) => {
    setProducts((prev) => {
      const idx = prev.findIndex((p) => p.id === product.id);
      const next = idx >= 0 ? prev.map((p) => (p.id === product.id ? product : p)) : [product, ...prev];
      persistCustomProducts(next);
      return next;
    });

    if (firebaseUser && (userProfile?.role === 'seller' || userProfile?.role === 'manufacturer' || userProfile?.role === 'admin' || firebaseUser.email === 'mohamedelgoumi60@gmail.com')) {
      try {
        await setDoc(doc(db, 'products', product.id), {
          id: product.id,
          sku: product.sku,
          name: product.name,
          brand: product.brand,
          category: product.category,
          subcategory: product.subcategory,
          originCountry: product.originCountry,
          description: product.description,
          priceUsd: product.priceUsd,
          wholesalePriceUsd: product.wholesalePriceUsd ?? product.priceUsd,
          wholesaleMinQty: product.wholesaleMinQty ?? 10,
          stock: product.stock,
          unitWeightGrams: product.unitWeightGrams ?? 500,
          dimensionsCm: product.dimensionsCm ?? 'Standard',
          imageUrl: product.imageUrl,
          dataOrigin: firebaseUser.email === 'mohamedelgoumi60@gmail.com' ? product.dataOrigin : 'seller_listed',
          sellerId: firebaseUser.uid,
          sellerName: product.sellerName,
          published: product.published,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `products/${product.id}`);
      }
    }
  };

  const bulkImportProducts = async (items: Product[]) => {
    setProducts((prev) => {
      const map = new Map<string, Product>();
      prev.forEach((p) => map.set(p.id, p));
      items.forEach((p) => map.set(p.id, p));
      const next = Array.from(map.values());
      persistCustomProducts(next);
      return next;
    });

    if (firebaseUser && (userProfile?.role === 'admin' || firebaseUser.email === 'mohamedelgoumi60@gmail.com')) {
      try {
        const batch = writeBatch(db);
        items.slice(0, 25).forEach((product) => {
          batch.set(doc(db, 'products', product.id), {
            id: product.id,
            sku: product.sku,
            name: product.name,
            brand: product.brand,
            category: product.category,
            subcategory: product.subcategory,
            originCountry: product.originCountry,
            description: product.description,
            priceUsd: product.priceUsd,
            wholesalePriceUsd: product.wholesalePriceUsd ?? product.priceUsd,
            wholesaleMinQty: product.wholesaleMinQty ?? 10,
            stock: product.stock,
            unitWeightGrams: product.unitWeightGrams ?? 500,
            dimensionsCm: product.dimensionsCm ?? 'Standard',
            imageUrl: product.imageUrl,
            dataOrigin: product.dataOrigin,
            sellerId: firebaseUser.uid,
            sellerName: product.sellerName,
            published: product.published,
            createdAt: serverTimestamp(),
            updatedAt: serverTimestamp(),
          });
        });
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, 'products');
      }
    }
  };

  const deleteProductById = (id: string) => {
    setProducts((prev) => {
      const next = prev.filter((p) => p.id !== id);
      persistCustomProducts(next);
      return next;
    });
  };

  const addReview = async (productId: string, rating: number, comment: string) => {
    const newRev: ProductReview = {
      id: `rev-${Date.now()}`,
      productId,
      authorId: firebaseUser?.uid || 'guest-preview',
      authorName: firebaseUser?.displayName || 'Guest Reviewer (Local)',
      rating,
      comment,
      createdAt: new Date().toISOString(),
      isDemoReview: !firebaseUser,
    };
    setReviews((prev) => [newRev, ...prev]);

    if (firebaseUser) {
      try {
        await setDoc(doc(db, 'products', productId, 'reviews', newRev.id), {
          id: newRev.id,
          productId,
          authorId: firebaseUser.uid,
          authorName: newRev.authorName,
          rating,
          comment,
          createdAt: serverTimestamp(),
        });
      } catch {
        // Fallback already stored locally if product doc is seed-only in client
      }
    }
  };

  const addToCart = (product: Product, qty = 1, useWholesaleTier = false) => {
    setCart((prev) => {
      const existing = prev.find((i) => i.product.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.product.id === product.id
            ? { ...i, quantity: i.quantity + qty, useWholesaleTier: useWholesaleTier || i.useWholesaleTier }
            : i
        );
      }
      return [...prev, { product, quantity: qty, useWholesaleTier }];
    });
  };

  const updateCartQty = (productId: string, qty: number) => {
    if (qty <= 0) {
      setCart((prev) => prev.filter((i) => i.product.id !== productId));
      return;
    }
    setCart((prev) => prev.map((i) => (i.product.id === productId ? { ...i, quantity: qty } : i)));
  };

  const removeFromCart = (productId: string) => {
    setCart((prev) => prev.filter((i) => i.product.id !== productId));
  };

  const clearCart = () => setCart([]);

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) =>
      prev.includes(productId) ? prev.filter((id) => id !== productId) : [productId, ...prev]
    );
  };

  const toggleCompare = (productId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(productId)) return prev.filter((id) => id !== productId);
      if (prev.length >= 4) return [...prev.slice(1), productId];
      return [...prev, productId];
    });
  };

  const markProductViewed = (productId: string) => {
    setRecentlyViewedIds((prev) => [productId, ...prev.filter((id) => id !== productId)].slice(0, 8));
  };

  const applyCouponCode = (code: string) => setAppliedCouponCode(code.trim().toUpperCase());

  const activeCoupon = useMemo(() => {
    if (!appliedCouponCode) return null;
    return coupons.find((c) => c.code.toUpperCase() === appliedCouponCode.toUpperCase()) || null;
  }, [coupons, appliedCouponCode]);

  const cartSummary = useMemo(
    () => calculateCartSummary(cart, activeCoupon, shippingCountry),
    [cart, activeCoupon, shippingCountry]
  );

  const placeOrder: MarketplaceContextValue['placeOrder'] = async (payload) => {
    const id = `ord-${Date.now()}`;
    const orderNumber = `HC-${Math.floor(100000 + Math.random() * 900000)}`;
    const now = new Date().toISOString();
    const order: MarketplaceOrder = {
      id,
      orderNumber,
      customerId: firebaseUser?.uid || 'local-guest',
      customerName: payload.customerName,
      customerEmail: payload.customerEmail,
      shippingCountry: payload.shippingCountry,
      shippingAddress: payload.shippingAddress,
      currency,
      subtotalUsd: cartSummary.subtotalUsd,
      discountUsd: cartSummary.discountUsd,
      shippingUsd: cartSummary.shippingUsd,
      totalAmount: cartSummary.totalUsd,
      paymentMethod: payload.paymentMethod,
      status: 'pending_payment',
      items: cart.map((item, idx) => ({
        id: `item-${idx + 1}`,
        productId: item.product.id,
        productName: item.product.name,
        quantity: item.quantity,
        unitPriceUsd: item.product.priceUsd,
      })),
      createdAt: now,
      updatedAt: now,
    };

    if (firebaseUser) {
      try {
        const batch = writeBatch(db);
        batch.set(doc(db, 'orders', id), {
          id,
          orderNumber,
          customerId: firebaseUser.uid,
          customerName: payload.customerName,
          customerEmail: payload.customerEmail,
          shippingCountry: payload.shippingCountry,
          shippingAddress: payload.shippingAddress,
          currency,
          totalAmount: cartSummary.totalUsd,
          paymentMethod: payload.paymentMethod,
          status: 'pending_payment',
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
        order.items.forEach((it) => {
          batch.set(doc(db, 'orders', id, 'items', it.id), {
            id: it.id,
            orderId: id,
            productId: it.productId,
            productName: it.productName,
            quantity: it.quantity,
            unitPriceUsd: it.unitPriceUsd,
          });
        });
        await batch.commit();
      } catch (err) {
        handleFirestoreError(err, OperationType.WRITE, `orders/${id}`);
      }
    }

    setOrders((prev) => [order, ...prev]);
    clearCart();
    return order;
  };

  const updateOrderStatus = async (orderId: string, status: MarketplaceOrder['status']) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status, updatedAt: new Date().toISOString() } : o))
    );
    if (firebaseUser) {
      try {
        await updateDoc(doc(db, 'orders', orderId), { status, updatedAt: serverTimestamp() });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `orders/${orderId}`);
      }
    }
  };

  const submitRfq: MarketplaceContextValue['submitRfq'] = async (payload) => {
    const id = `rfq-${Date.now()}`;
    const now = new Date().toISOString();
    const rfq: RfqRequest = {
      id,
      buyerId: firebaseUser?.uid || 'local-buyer',
      buyerCompany: payload.buyerCompany,
      productId: payload.product.id,
      productName: payload.product.name,
      quantity: payload.quantity,
      destinationCountry: payload.destinationCountry,
      notes: payload.notes,
      status: 'submitted',
      createdAt: now,
      updatedAt: now,
    };

    if (firebaseUser) {
      try {
        await setDoc(doc(db, 'rfqs', id), {
          ...rfq,
          buyerId: firebaseUser.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `rfqs/${id}`);
      }
    }

    setRfqs((prev) => [rfq, ...prev]);
    return rfq;
  };

  const updateRfqStatus = async (rfqId: string, status: RfqRequest['status']) => {
    setRfqs((prev) =>
      prev.map((r) => (r.id === rfqId ? { ...r, status, updatedAt: new Date().toISOString() } : r))
    );
  };

  const submitVendorApplication: MarketplaceContextValue['submitVendorApplication'] = async (payload) => {
    const id = `vapp-${Date.now()}`;
    const now = new Date().toISOString();
    const app: VendorApplication = {
      id,
      applicantId: firebaseUser?.uid || 'local-applicant',
      companyName: payload.companyName,
      vendorType: payload.vendorType,
      country: payload.country,
      registrationNumber: payload.registrationNumber,
      status: 'pending',
      createdAt: now,
      updatedAt: now,
    };

    if (firebaseUser) {
      try {
        await setDoc(doc(db, 'vendorApplications', id), {
          ...app,
          applicantId: firebaseUser.uid,
          createdAt: serverTimestamp(),
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.CREATE, `vendorApplications/${id}`);
      }
    }

    setVendorApplications((prev) => [app, ...prev]);
    return app;
  };

  const reviewVendorApplication = async (appId: string, status: 'approved' | 'rejected') => {
    setVendorApplications((prev) =>
      prev.map((a) => (a.id === appId ? { ...a, status, updatedAt: new Date().toISOString() } : a))
    );
    if (firebaseUser && (userProfile?.role === 'admin' || firebaseUser.email === 'mohamedelgoumi60@gmail.com')) {
      try {
        await updateDoc(doc(db, 'vendorApplications', appId), {
          status,
          updatedAt: serverTimestamp(),
        });
      } catch (err) {
        handleFirestoreError(err, OperationType.UPDATE, `vendorApplications/${appId}`);
      }
    }
  };

  return (
    <MarketplaceContext.Provider
      value={{
        route,
        navigate,
        selectedProductId,
        selectedBlogSlug,
        selectedBrandName,
        selectedOriginName,
        catalogFilters,
        setCatalogFilters,
        beverageFilters,
        setBeverageFilters,
        beverageViewMode,
        setBeverageViewMode,
        selectedBeverageCompanyId,
        setSelectedBeverageCompanyId,
        cookieConsent,
        cookieBannerOpen,
        saveCookieConsent,
        reopenCookieBanner,
        theme,
        toggleTheme,
        beverageCompanies,
        addOrUpdateBeverageCompany,
        deleteBeverageCompany,
        resetBeverageDirectory,
        locale,
        setLocale,
        dict,
        isRtl,
        currency,
        setCurrency,
        authReady,
        firebaseUser,
        userProfile,
        activePreviewRole,
        setActivePreviewRole,
        signIn,
        signOut,
        authError,
        products,
        addOrUpdateProduct,
        bulkImportProducts,
        deleteProductById,
        reviews,
        addReview,
        cart,
        cartOpen,
        setCartOpen,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        wishlistIds,
        toggleWishlist,
        compareIds,
        toggleCompare,
        recentlyViewedIds,
        markProductViewed,
        coupons,
        setCoupons,
        appliedCouponCode,
        applyCouponCode,
        shippingCountry,
        setShippingCountry,
        cartSummary,
        orders,
        placeOrder,
        updateOrderStatus,
        rfqs,
        submitRfq,
        updateRfqStatus,
        vendorApplications,
        submitVendorApplication,
        reviewVendorApplication,
        paymentConfig,
        setPaymentConfig,
        newsArticles,
        setNewsArticles,
      }}
    >
      {children}
    </MarketplaceContext.Provider>
  );
};

export function useMarketplace() {
  const ctx = useContext(MarketplaceContext);
  if (!ctx) throw new Error('useMarketplace must be used within MarketplaceProvider');
  return ctx;
}
