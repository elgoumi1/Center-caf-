export type CoreLocale = 'en' | 'ar' | 'fr' | 'es' | 'de';
export type ExtendedLocale = 'it' | 'pt' | 'zh' | 'ja' | 'tr';
export type Locale = CoreLocale | ExtendedLocale;
export type CurrencyCode = 'USD' | 'EUR' | 'GBP' | 'MAD';
export type UserRole = 'customer' | 'seller' | 'manufacturer' | 'admin';
export type DataOrigin = 'verified_reference' | 'sample_demo' | 'seller_listed';

export interface UserProfile {
  uid: string;
  email: string;
  displayName: string;
  role: UserRole;
  companyName?: string;
  country?: string;
  preferredCurrency?: CurrencyCode;
  preferredLocale?: Locale;
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductSpec {
  label: string;
  value: string;
}

export interface ProductFaq {
  question: string;
  answer: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  slug: string;
  brand: string;
  manufacturer: string;
  category: string;
  subcategory: string;
  originCountry: string;
  description: string;
  priceUsd: number;
  wholesalePriceUsd?: number;
  wholesaleMinQty?: number;
  stock: number;
  unitWeightGrams?: number;
  dimensionsCm?: string;
  imageUrl: string;
  dataOrigin: DataOrigin;
  sourceReference?: string;
  sellerId: string;
  sellerName: string;
  published: boolean;
  featured?: boolean;
  bestSeller?: boolean;
  newArrival?: boolean;
  specialOfferPct?: number;
  ratingAvg: number;
  reviewCount: number;
  specs: ProductSpec[];
  shippingSummary: string;
  usageTips?: string[];
  faqs?: ProductFaq[];
  createdAt?: string;
  updatedAt?: string;
}

export interface ProductReview {
  id: string;
  productId: string;
  authorId: string;
  authorName: string;
  rating: number;
  comment: string;
  createdAt: string;
  isDemoReview?: boolean;
}

export interface CategoryDefinition {
  id: string;
  code: string;
  name: string;
  description: string;
  imageUrl: string;
  subcategories: string[];
}

export interface BrandDirectoryEntry {
  id: string;
  name: string;
  segment: 'coffee' | 'equipment';
  headquarters: string;
  foundedYear: number;
  specialties: string[];
  summary: string;
}

export interface OriginCountryProfile {
  id: string;
  name: string;
  regionLabel: string;
  famousRegions: string[];
  varieties: string[];
  harvestWindow: string;
  productionCharacteristics: string;
  elevationMasl: string;
  imageUrl: string;
}

export interface CartItem {
  product: Product;
  quantity: number;
  useWholesaleTier: boolean;
}

export interface CouponDefinition {
  code: string;
  description: string;
  discountPct: number;
  minSubtotalUsd: number;
  active: boolean;
}

export type PaymentMethod =
  | 'bank_transfer'
  | 'cod'
  | 'cmi_pending_merchant'
  | 'card_unconfigured'
  | 'paypal_unconfigured';

export type OrderStatus =
  | 'pending_payment'
  | 'confirmed'
  | 'preparing'
  | 'shipped'
  | 'delivered'
  | 'cancelled';

export interface MarketplaceOrder {
  id: string;
  orderNumber: string;
  customerId: string;
  customerName: string;
  customerEmail: string;
  shippingCountry: string;
  shippingAddress: string;
  currency: CurrencyCode;
  subtotalUsd: number;
  discountUsd: number;
  shippingUsd: number;
  totalAmount: number;
  paymentMethod: PaymentMethod;
  status: OrderStatus;
  items: {
    id: string;
    productId: string;
    productName: string;
    quantity: number;
    unitPriceUsd: number;
  }[];
  createdAt: string;
  updatedAt: string;
}

export interface RfqRequest {
  id: string;
  buyerId: string;
  buyerCompany: string;
  productId: string;
  productName: string;
  quantity: number;
  destinationCountry: string;
  notes?: string;
  status: 'submitted' | 'quoted' | 'accepted' | 'closed';
  createdAt: string;
  updatedAt: string;
}

export interface VendorApplication {
  id: string;
  applicantId: string;
  companyName: string;
  vendorType: 'retail_seller' | 'manufacturer' | 'wholesaler';
  country: string;
  registrationNumber: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  updatedAt: string;
}

export interface PaymentGatewayConfig {
  cmiMerchantId: string;
  cmiConfigured: boolean;
  stripeConfigured: boolean;
  paypalConfigured: boolean;
  bankTransferIban: string;
  codEnabledRegions: string[];
}

export interface NewsArticle {
  id: string;
  title: string;
  category: string;
  date: string;
  readTime: string;
  excerpt: string;
  imageUrl: string;
}

export type ThemeMode = 'light' | 'dark';

export type BeverageIndustryId = 'coffee_industry' | 'non_alcoholic' | 'specialty_tea_cafe';

export type WorldRegion =
  | 'Europe'
  | 'North America'
  | 'South America'
  | 'Africa'
  | 'Asia'
  | 'Middle East'
  | 'Oceania';

export interface BeverageIndustryCategory {
  id: BeverageIndustryId;
  code: 'A' | 'B' | 'C';
  name: string;
  subtitle: string;
  ageRestricted18Plus: boolean;
  informationalOnly: boolean;
  imageUrl: string;
  subcategories: string[];
}

export interface BeverageCompanyProfile {
  id: string;
  name: string;
  monogram: string;
  accentHex: string;
  country: string;
  countryFlag: string;
  region: WorldRegion;
  headquarters: string;
  foundedYear?: number;
  officialWebsite: string | null;
  websiteVerified: boolean;
  industry: BeverageIndustryId;
  categories: string[];
  famousBrands: string[];
  manufacturingActivities: string[];
  description: string;
  imageUrl: string;
  publicContactInfo: string;
  ageRestricted18Plus: boolean;
  informationalOnly: boolean;
}

export type SpecialtyShowcaseCategoryId =
  | 'commercial_espresso_machines'
  | 'coffee_grinders_barista_tools'
  | 'specialty_coffee_beans'
  | 'cold_brew_matcha_tea'
  | 'syrups_sauces_mocktails'
  | 'cafe_accessories_spare_parts';

export interface SpecialtyShowcaseCategoryMeta {
  id: SpecialtyShowcaseCategoryId;
  order: 1 | 2 | 3 | 4 | 5 | 6;
  name: string;
  subtitle: string;
  imageUrl: string;
  catalogCategory: string;
  keywords: string[];
}

