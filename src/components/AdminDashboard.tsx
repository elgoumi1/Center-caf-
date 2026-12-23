import React, { useMemo, useState } from 'react';
import {
  BarChart3,
  Building2,
  CheckCircle2,
  CreditCard,
  Globe,
  Newspaper,
  PackageCheck,
  Plus,
  RotateCcw,
  Tag,
  Trash2,
  Truck,
} from 'lucide-react';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  translateBeverageCompany,
  translateBeverageIndustry,
  translateCategoryName,
  translateCountry,
  translateCouponDescription,
  translateOrderStatus,
  translateProduct,
  translateRegion,
  translateVendorStatus,
  translateVendorType,
} from '../i18n';
import { INTERNATIONAL_BRANDS } from '../data/brandsAndOrigins';
import { BEVERAGE_INDUSTRY_CATEGORIES, WORLD_REGIONS } from '../data/beverageDirectory';
import { PRODUCT_CATEGORIES } from '../data/categories';
import {
  BeverageCompanyProfile,
  BeverageIndustryId,
  MarketplaceOrder,
  Product,
  WorldRegion,
} from '../types/marketplace';
import { buildProductJsonLd, exportProductsToCsv, formatCurrency } from '../utils/marketplaceEngine';

type AdminTab =
  | 'bulk-products'
  | 'beverage-directory'
  | 'categories-brands'
  | 'vendors'
  | 'orders-shipping'
  | 'payments-cmi'
  | 'coupons'
  | 'analytics-seo';

export const AdminDashboard: React.FC = () => {
  const {
    products,
    addOrUpdateProduct,
    orders,
    updateOrderStatus,
    vendorApplications,
    reviewVendorApplication,
    coupons,
    setCoupons,
    paymentConfig,
    setPaymentConfig,
    newsArticles,
    setNewsArticles,
    currency,
    dict,
    locale,
    beverageCompanies,
    addOrUpdateBeverageCompany,
    deleteBeverageCompany,
    resetBeverageDirectory,
  } = useMarketplace();

  const [tab, setTab] = useState<AdminTab>('bulk-products');
  const [bulkEdits, setBulkEdits] = useState<Record<string, { priceUsd: number; stock: number; published: boolean }>>({});
  const [bulkSavedMsg, setBulkSavedMsg] = useState<string | null>(null);

  // Beverage Directory CMS state
  const [editingCompanyId, setEditingCompanyId] = useState<string | null>(null);
  const [compName, setCompName] = useState('');
  const [compCountry, setCompCountry] = useState('');
  const [compFlag, setCompFlag] = useState('🌍');
  const [compRegion, setCompRegion] = useState<WorldRegion>('Europe');
  const [compHq, setCompHq] = useState('');
  const [compWebsite, setCompWebsite] = useState('');
  const [compIndustry, setCompIndustry] = useState<BeverageIndustryId>('coffee_industry');
  const [compCategories, setCompCategories] = useState('Coffee manufacturers');
  const [compBrands, setCompBrands] = useState('');
  const [compActivities, setCompActivities] = useState('');
  const [compDesc, setCompDesc] = useState('');
  const [compAccent, setCompAccent] = useState('#7A4B2A');
  const [compSavedMsg, setCompSavedMsg] = useState<string | null>(null);

  // Payments state
  const [cmiMerchantInput, setCmiMerchantInput] = useState(paymentConfig.cmiMerchantId);
  const [cmiStoreKeyProvided, setCmiStoreKeyProvided] = useState(paymentConfig.cmiConfigured);
  const [ibanInput, setIbanInput] = useState(paymentConfig.bankTransferIban);
  const [codRegionsInput, setCodRegionsInput] = useState(paymentConfig.codEnabledRegions.join(', '));
  const [paymentSavedMsg, setPaymentSavedMsg] = useState<string | null>(null);

  // Coupon state
  const [newCouponCode, setNewCouponCode] = useState('');
  const [newCouponPct, setNewCouponPct] = useState('12');
  const [newCouponMin, setNewCouponMin] = useState('60');
  const [newCouponDesc, setNewCouponDesc] = useState('');

  // News state
  const [newsTitle, setNewsTitle] = useState('');
  const [newsCategory, setNewsCategory] = useState('Origin Intelligence');
  const [newsExcerpt, setNewsExcerpt] = useState('');

  // SEO Store Settings state
  const [gaMeasurementId, setGaMeasurementId] = useState('');
  const [searchConsoleToken, setSearchConsoleToken] = useState('');

  const handleSaveBeverageCompany = (e: React.FormEvent) => {
    e.preventDefault();
    if (!compName.trim() || !compCountry.trim()) return;
    const cleanUrl = compWebsite.trim();
    const defaultImg =
      compIndustry === 'coffee_industry'
        ? '/assets/images/panel_coffee_world_1797594795967.jpg'
        : compIndustry === 'non_alcoholic'
          ? '/assets/images/card_global_manufacturers_1797594796596.jpg'
          : '/assets/images/panel_specialty_drinks_bar.jpg';

    const words = compName.trim().split(/\s+/);
    const monogram =
      words.length >= 2
        ? `${words[0][0]}${words[1][0]}`.toUpperCase()
        : compName.trim().slice(0, 2).toUpperCase();

    const record: BeverageCompanyProfile = {
      id: editingCompanyId || `bd-${compName.toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${Date.now()}`,
      name: compName.trim(),
      monogram,
      accentHex: compAccent || '#7A4B2A',
      country: compCountry.trim(),
      countryFlag: compFlag.trim() || '🌍',
      region: compRegion,
      headquarters: compHq.trim() || compCountry.trim(),
      officialWebsite: cleanUrl || null,
      websiteVerified: Boolean(cleanUrl),
      industry: compIndustry,
      categories: compCategories
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      famousBrands: compBrands
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      manufacturingActivities: compActivities
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean),
      description:
        compDesc.trim() ||
        `${compName.trim()} is an international beverage manufacturer listed in the Global Beverage Directory.`,
      imageUrl: defaultImg,
      publicContactInfo: cleanUrl
        ? `Official corporate directory via ${cleanUrl}`
        : 'Official website URL currently unverified in directory',
      ageRestricted18Plus: false,
      informationalOnly: true,
    };

    addOrUpdateBeverageCompany(record);
    setCompSavedMsg(
      `${editingCompanyId ? dict.adminCompanyUpdatedWord : dict.adminCompanyAddedWord} ${record.name} ${dict.adminInDirSuffix}`
    );
    setEditingCompanyId(null);
    setCompName('');
    setCompCountry('');
    setCompHq('');
    setCompWebsite('');
    setCompBrands('');
    setCompActivities('');
    setCompDesc('');
  };

  const handleLoadCompanyForEdit = (c: BeverageCompanyProfile) => {
    setEditingCompanyId(c.id);
    setCompName(c.name);
    setCompCountry(c.country);
    setCompFlag(c.countryFlag);
    setCompRegion(c.region);
    setCompHq(c.headquarters);
    setCompWebsite(c.officialWebsite ?? '');
    setCompIndustry(c.industry);
    setCompCategories(c.categories.join(', '));
    setCompBrands(c.famousBrands.join(', '));
    setCompActivities(c.manufacturingActivities.join(', '));
    setCompDesc(c.description);
    setCompAccent(c.accentHex);
  };

  const provenanceCounts = useMemo(() => {
    const counts = { sample_demo: 0, verified_reference: 0, seller_listed: 0 };
    products.forEach((p) => {
      counts[p.dataOrigin] = (counts[p.dataOrigin] || 0) + 1;
    });
    return counts;
  }, [products]);

  const categoryCounts = useMemo(() => {
    const map = new Map<string, number>();
    products.forEach((p) => map.set(p.category, (map.get(p.category) || 0) + 1));
    return map;
  }, [products]);

  const handleBulkFieldChange = (p: Product, patch: Partial<{ priceUsd: number; stock: number; published: boolean }>) => {
    setBulkEdits((prev) => {
      const current = prev[p.id] ?? { priceUsd: p.priceUsd, stock: p.stock, published: p.published };
      return { ...prev, [p.id]: { ...current, ...patch } };
    });
  };

  const handleSaveBulkEdits = async () => {
    const entries = Object.entries(bulkEdits);
    if (entries.length === 0) return;
    for (const [id, patch] of entries) {
      const orig = products.find((p) => p.id === id);
      if (orig) {
        await addOrUpdateProduct({
          ...orig,
          priceUsd: Math.max(0, Number(patch.priceUsd) || 0),
          stock: Math.max(0, Math.floor(Number(patch.stock) || 0)),
          published: patch.published,
        });
      }
    }
    setBulkEdits({});
    setBulkSavedMsg(`${dict.adminSavedBulkPrefix} ${entries.length} ${dict.adminSavedBulkSuffix}`);
  };

  const handleExportCsv = () => {
    const csv = exportProductsToCsv(products);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'med-caffe-admin-export.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleSavePaymentConfig = (e: React.FormEvent) => {
    e.preventDefault();
    const regions = codRegionsInput
      .split(',')
      .map((s) => s.trim())
      .filter(Boolean);
    setPaymentConfig({
      ...paymentConfig,
      cmiMerchantId: cmiMerchantInput.trim(),
      cmiConfigured: Boolean(cmiMerchantInput.trim() && cmiStoreKeyProvided),
      bankTransferIban: ibanInput.trim(),
      codEnabledRegions: regions,
    });
    setPaymentSavedMsg(dict.adminPaymentSavedMsg);
  };

  const handleAddCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newCouponCode.trim()) return;
    setCoupons((prev) => [
      {
        code: newCouponCode.trim().toUpperCase(),
        description: newCouponDesc.trim() || `${newCouponPct}% trade promotional discount`,
        discountPct: Math.min(90, Math.max(1, Number(newCouponPct) || 10)),
        minSubtotalUsd: Math.max(0, Number(newCouponMin) || 0),
        active: true,
      },
      ...prev,
    ]);
    setNewCouponCode('');
    setNewCouponDesc('');
  };

  const handleAddNews = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newsTitle.trim() || !newsExcerpt.trim()) return;
    setNewsArticles((prev) => [
      {
        id: `news-${Date.now()}`,
        title: newsTitle.trim(),
        category: newsCategory,
        date: 'December 2026',
        readTime: '3 min read',
        excerpt: newsExcerpt.trim(),
        imageUrl: '/assets/aistudio/1797519086902_e772f866.jpg',
      },
      ...prev,
    ]);
    setNewsTitle('');
    setNewsExcerpt('');
  };

  const sampleJsonLdPreview = useMemo(
    () => (products[0] ? JSON.stringify(buildProductJsonLd(products[0]), null, 2) : '{}'),
    [products]
  );

  const adminTabs: { id: AdminTab; label: string }[] = [
    { id: 'bulk-products', label: dict.adminTabBulk },
    { id: 'beverage-directory', label: `${dict.adminTabBeverageDir} (${beverageCompanies.length})` },
    { id: 'categories-brands', label: dict.adminTabCategoriesBrands },
    { id: 'vendors', label: `${dict.adminTabVendors} (${vendorApplications.length})` },
    { id: 'orders-shipping', label: `${dict.adminTabOrdersShipping} (${orders.length})` },
    { id: 'payments-cmi', label: dict.adminTabPaymentsCmi },
    { id: 'coupons', label: `${dict.adminTabCoupons} (${coupons.length})` },
    { id: 'analytics-seo', label: dict.adminTabAnalyticsSeo },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-[#9A6B2F]">
            {dict.adminEyebrow}
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1F1A17]">
            {dict.adminTitle}
          </h1>
          <p className="mt-1 text-xs text-[#52525B]">
            {dict.adminSubtitle}
          </p>
        </div>
      </div>

      <div className="flex flex-wrap gap-2 border-b border-[#E5E7EB] pb-3">
        {adminTabs.map((t) => (
          <button
            key={t.id}
            type="button"
            onClick={() => setTab(t.id)}
            className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors ${
              tab === t.id
                ? 'bg-[#18181B] text-white'
                : 'bg-white border border-[#E5E7EB] text-[#52525B] hover:border-[#9A6B2F] hover:text-[#18181B]'
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === 'beverage-directory' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form
            onSubmit={handleSaveBeverageCompany}
            className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4"
          >
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <Building2 className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
                <h2 className="text-base font-semibold text-[#18181B]">
                  {editingCompanyId ? dict.adminEditCompany : dict.adminAddCompany}
                </h2>
              </div>
              {editingCompanyId && (
                <button
                  type="button"
                  onClick={() => setEditingCompanyId(null)}
                  className="text-xs text-[#9A6B2F] underline"
                >
                  {dict.sellerCancelEdit}
                </button>
              )}
            </div>

            {compSavedMsg && (
              <div className="p-3 bg-[#ECFDF5] border border-[#BBF7D0] rounded-lg text-xs text-[#15803D]">
                {compSavedMsg}
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3 text-xs">
              <div className="sm:col-span-2">
                <label htmlFor="bd-adm-name" className="block text-[#52525B] mb-1">
                  {dict.adminCompanyNameReq}
                </label>
                <input
                  id="bd-adm-name"
                  required
                  value={compName}
                  onChange={(e) => setCompName(e.target.value)}
                  placeholder="e.g. Segafredo Zanetti"
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white text-[#18181B]"
                />
              </div>

              <div>
                <label htmlFor="bd-adm-country" className="block text-[#52525B] mb-1">
                  {dict.adminCountryReq}
                </label>
                <input
                  id="bd-adm-country"
                  required
                  value={compCountry}
                  onChange={(e) => setCompCountry(e.target.value)}
                  placeholder="Italy"
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white text-[#18181B]"
                />
              </div>

              <div>
                <label htmlFor="bd-adm-flag" className="block text-[#52525B] mb-1">
                  {dict.adminFlagRegion}
                </label>
                <div className="flex gap-2">
                  <input
                    id="bd-adm-flag"
                    value={compFlag}
                    onChange={(e) => setCompFlag(e.target.value)}
                    className="w-14 px-2 py-2 border border-[#E5E7EB] rounded-lg text-center bg-white text-[#18181B]"
                  />
                  <select
                    aria-label={dict.bdRegionLabel}
                    value={compRegion}
                    onChange={(e) => setCompRegion(e.target.value as WorldRegion)}
                    className="flex-1 px-2 py-2 border border-[#E5E7EB] rounded-lg bg-white text-[#18181B]"
                  >
                    {WORLD_REGIONS.map((r) => (
                      <option key={r} value={r}>
                        {translateRegion(r, locale)}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label htmlFor="bd-adm-industry" className="block text-[#52525B] mb-1">
                  {dict.adminIndustryCat}
                </label>
                <select
                  id="bd-adm-industry"
                  value={compIndustry}
                  onChange={(e) => setCompIndustry(e.target.value as BeverageIndustryId)}
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white text-[#18181B]"
                >
                  {BEVERAGE_INDUSTRY_CATEGORIES.map((ind) => (
                    <option key={ind.id} value={ind.id}>
                      {ind.code}. {translateBeverageIndustry(ind, locale).name}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label htmlFor="bd-adm-hq" className="block text-[#52525B] mb-1">
                  {dict.adminHqCity}
                </label>
                <input
                  id="bd-adm-hq"
                  value={compHq}
                  onChange={(e) => setCompHq(e.target.value)}
                  placeholder="Bologna, Italy"
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white text-[#18181B]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="bd-adm-url" className="block text-[#52525B] mb-1">
                  {dict.adminOfficialUrl}
                </label>
                <input
                  id="bd-adm-url"
                  dir="ltr"
                  type="url"
                  value={compWebsite}
                  onChange={(e) => setCompWebsite(e.target.value)}
                  placeholder="https://www.example.com/"
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white text-[#18181B]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="bd-adm-cats" className="block text-[#52525B] mb-1">
                  {dict.adminSubcatsComma}
                </label>
                <input
                  id="bd-adm-cats"
                  value={compCategories}
                  onChange={(e) => setCompCategories(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white text-[#18181B]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="bd-adm-brands" className="block text-[#52525B] mb-1">
                  {dict.adminBrandsComma}
                </label>
                <input
                  id="bd-adm-brands"
                  value={compBrands}
                  onChange={(e) => setCompBrands(e.target.value)}
                  placeholder="Brand 1, Brand 2"
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white text-[#18181B]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="bd-adm-acts" className="block text-[#52525B] mb-1">
                  {dict.adminActivitiesComma}
                </label>
                <input
                  id="bd-adm-acts"
                  value={compActivities}
                  onChange={(e) => setCompActivities(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white text-[#18181B]"
                />
              </div>

              <div className="sm:col-span-2">
                <label htmlFor="bd-adm-desc" className="block text-[#52525B] mb-1">
                  {dict.adminCompanyDesc}
                </label>
                <textarea
                  id="bd-adm-desc"
                  rows={3}
                  value={compDesc}
                  onChange={(e) => setCompDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg bg-white text-[#18181B]"
                />
              </div>
            </div>

            <button
              type="submit"
              className="inline-flex items-center gap-1.5 px-5 py-2.5 bg-[#18181B] hover:bg-[#27272A] text-white text-xs font-semibold rounded-lg"
            >
              <Plus className="w-4 h-4" />
              <span>{editingCompanyId ? dict.adminUpdateCompanyBtn : dict.adminAddToDirBtn}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <div>
                <h2 className="text-base font-semibold text-[#18181B]">
                  {dict.adminRegisteredMfg} ({beverageCompanies.length})
                </h2>
                <p className="text-xs text-[#52525B]">
                  {dict.adminRegisteredMfgDesc}
                </p>
              </div>
              <button
                type="button"
                onClick={resetBeverageDirectory}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border border-[#E5E7EB] rounded-lg text-xs font-semibold text-[#18181B] hover:bg-[#F8F7F4]"
              >
                <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.adminRestoreSeed}</span>
              </button>
            </div>

            <div className="max-h-[560px] overflow-y-auto divide-y divide-[#E5E7EB] text-xs">
              {beverageCompanies.map((c) => {
                const localizedComp = translateBeverageCompany(c, locale);
                return (
                  <div key={c.id} className="py-3 flex flex-wrap items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="font-semibold text-[#18181B]">
                        {c.countryFlag} {c.name}
                      </p>
                      <p className="text-[11px] text-[#52525B] truncate">
                        {localizedComp.region} · {localizedComp.categories.join(', ')}
                      </p>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleLoadCompanyForEdit(c)}
                        className="px-2.5 py-1 border border-[#E5E7EB] rounded text-[11px] font-semibold text-[#18181B] hover:bg-[#F8F7F4]"
                      >
                        {dict.sellerEditBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => deleteBeverageCompany(c.id)}
                        aria-label={`${dict.sellerDeletePrefix} ${c.name}`}
                        className="p-1.5 text-[#9A2E2E] hover:bg-[#FEF2F2] rounded"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'bulk-products' && (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-base font-semibold text-[#18181B]">{dict.adminBulkEditorTitle}</h2>
              <p className="text-xs text-[#52525B]">
                {dict.adminBulkEditorDescPrefix} {products.length} {dict.adminBulkEditorDescSuffix}
              </p>
            </div>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={handleExportCsv}
                className="px-3.5 py-2 border border-[#E5E7EB] text-[#18181B] text-xs font-semibold rounded-lg hover:bg-[#F8F7F4]"
              >
                {dict.adminExportCsvBtn}
              </button>
              <button
                type="button"
                onClick={handleSaveBulkEdits}
                disabled={Object.keys(bulkEdits).length === 0}
                className="px-4 py-2 bg-[#18181B] text-white text-xs font-semibold rounded-lg disabled:opacity-40 hover:bg-[#27272A]"
              >
                {dict.adminSaveBulkChanges} ({Object.keys(bulkEdits).length})
              </button>
            </div>
          </div>

          {bulkSavedMsg && (
            <div className="p-3 bg-[#ECFDF5] border border-[#BBF7D0] rounded-lg text-xs text-[#15803D] flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" />
              <span>{bulkSavedMsg}</span>
            </div>
          )}

          <div className="overflow-x-auto border border-[#E5E7EB] rounded-xl">
            <table className="w-full text-start border-collapse text-xs">
              <thead>
                <tr className="bg-[#F8F7F4] border-b border-[#E5E7EB] text-[#52525B]">
                  <th className="p-3 font-medium">{dict.adminColSku}</th>
                  <th className="p-3 font-medium">{dict.adminColProduct}</th>
                  <th className="p-3 font-medium">{dict.adminColCategory}</th>
                  <th className="p-3 font-medium">{dict.adminColProvenance}</th>
                  <th className="p-3 font-medium">{dict.adminColPriceUsd}</th>
                  <th className="p-3 font-medium">{dict.adminColStock}</th>
                  <th className="p-3 font-medium">{dict.adminColPublished}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E5E7EB]">
                {products.map((p) => {
                  const localized = translateProduct(p, locale);
                  const draft = bulkEdits[p.id] ?? { priceUsd: p.priceUsd, stock: p.stock, published: p.published };
                  const originBadge =
                    p.dataOrigin === 'seller_listed'
                      ? dict.provenanceSeller
                      : dict.provenanceReference;
                  return (
                    <tr key={p.id}>
                      <td className="p-3 font-mono-tabular text-[#52525B]" dir="ltr">{p.sku}</td>
                      <td className="p-3 font-medium text-[#18181B] max-w-[240px] truncate">{localized.name}</td>
                      <td className="p-3 text-[#52525B]">{localized.category}</td>
                      <td className="p-3 text-[11px] text-[#52525B]">{originBadge}</td>
                      <td className="p-3">
                        <input
                          type="number"
                          step="0.01"
                          aria-label={`${dict.adminColPriceUsd} ${p.sku}`}
                          value={draft.priceUsd}
                          onChange={(e) => handleBulkFieldChange(p, { priceUsd: Number(e.target.value) })}
                          className="w-24 px-2 py-1 bg-white border border-[#E5E7EB] rounded text-xs font-mono-tabular text-[#18181B]"
                        />
                      </td>
                      <td className="p-3">
                        <input
                          type="number"
                          aria-label={`${dict.adminColStock} ${p.sku}`}
                          value={draft.stock}
                          onChange={(e) => handleBulkFieldChange(p, { stock: Number(e.target.value) })}
                          className="w-20 px-2 py-1 bg-white border border-[#E5E7EB] rounded text-xs font-mono-tabular text-[#18181B]"
                        />
                      </td>
                      <td className="p-3">
                        <input
                          type="checkbox"
                          aria-label={`${dict.adminColPublished} ${p.sku}`}
                          checked={draft.published}
                          onChange={(e) => handleBulkFieldChange(p, { published: e.target.checked })}
                          className="accent-[#18181B]"
                        />
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {tab === 'categories-brands' && (
        <div className="grid lg:grid-cols-2 gap-8">
          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#18181B]">{dict.adminCat12Title}</h2>
            <div className="divide-y divide-[#E5E7EB] text-xs">
              {PRODUCT_CATEGORIES.map((c) => (
                <div key={c.id} className="py-3 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#18181B]">
                      {c.code}. {translateCategoryName(c.name, locale)}
                    </p>
                    <p className="text-[11px] text-[#52525B]">
                      {c.subcategories.length} {dict.subcategoriesWord}
                    </p>
                  </div>
                  <span className="font-mono-tabular font-semibold text-[#9A6B2F]">
                    {categoryCounts.get(c.name) || 0} {dict.adminSkusWord}
                  </span>
                </div>
              ))}
            </div>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#18181B]">
              {dict.adminIntlBrandsTitle} ({INTERNATIONAL_BRANDS.length})
            </h2>
            <p className="text-xs text-[#52525B]">
              {dict.adminIntlBrandsDesc}
            </p>
            <div className="max-h-[520px] overflow-y-auto divide-y divide-[#E5E7EB] text-xs">
              {INTERNATIONAL_BRANDS.map((b) => (
                <div key={b.id} className="py-2.5 flex items-center justify-between gap-2">
                  <div>
                    <p className="font-semibold text-[#18181B]">{b.name}</p>
                    <p className="text-[11px] text-[#52525B]">
                      {b.headquarters} · {dict.bdEstPrefix} {b.foundedYear}
                    </p>
                  </div>
                  <span className="text-[11px] uppercase tracking-wider text-[#9A6B2F] font-semibold">
                    {b.segment === 'coffee' ? dict.brandsCoffeeRoaster : dict.brandsEquipmentMfg}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {tab === 'vendors' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-3 gap-4">
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
              <p className="text-xs text-[#52525B]">{dict.adminSampleRecords}</p>
              <p className="mt-1 font-mono-tabular text-2xl font-semibold text-[#18181B]">{provenanceCounts.sample_demo}</p>
            </div>
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
              <p className="text-xs text-[#52525B]">{dict.adminVerifiedRecords}</p>
              <p className="mt-1 font-mono-tabular text-2xl font-semibold text-[#18181B]">{provenanceCounts.verified_reference}</p>
            </div>
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
              <p className="text-xs text-[#52525B]">{dict.adminSellerRecords}</p>
              <p className="mt-1 font-mono-tabular text-2xl font-semibold text-[#18181B]">{provenanceCounts.seller_listed}</p>
            </div>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#18181B]">{dict.adminVendorQueueTitle}</h2>
            {vendorApplications.length === 0 ? (
              <p className="text-xs text-[#52525B]">
                {dict.adminNoPendingVendors}
              </p>
            ) : (
              <div className="space-y-3">
                {vendorApplications.map((app) => (
                  <div key={app.id} className="p-4 border border-[#E5E7EB] rounded-xl flex flex-wrap items-center justify-between gap-4">
                    <div>
                      <p className="text-sm font-semibold text-[#18181B]">{app.companyName}</p>
                      <p className="text-xs text-[#52525B]">
                        {translateVendorType(app.vendorType, dict)} · {translateCountry(app.country, locale)} · {dict.adminRegPrefix}<span dir="ltr">{app.registrationNumber}</span>
                      </p>
                    </div>
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-semibold uppercase tracking-wider text-[#9A6B2F] me-2">
                        {translateVendorStatus(app.status, dict)}
                      </span>
                      <button
                        type="button"
                        onClick={() => reviewVendorApplication(app.id, 'approved')}
                        className="px-3 py-1.5 bg-[#15803D] text-white text-xs font-semibold rounded-lg"
                      >
                        {dict.adminApproveBtn}
                      </button>
                      <button
                        type="button"
                        onClick={() => reviewVendorApplication(app.id, 'rejected')}
                        className="px-3 py-1.5 border border-[#E5E7EB] text-[#9A2E2E] text-xs font-semibold rounded-lg hover:bg-[#FEF2F2]"
                      >
                        {dict.adminRejectBtn}
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}

      {tab === 'orders-shipping' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <PackageCheck className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#18181B]">{dict.adminOrderLogisticsTitle}</h2>
            </div>
            {orders.length === 0 ? (
              <p className="text-xs text-[#52525B]">{dict.adminNoRecordedOrders}</p>
            ) : (
              <div className="space-y-3">
                {orders.map((ord) => (
                  <div key={ord.id} className="p-4 border border-[#E5E7EB] rounded-xl flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p dir="ltr" className="font-mono-tabular text-xs font-semibold text-[#18181B]">{ord.orderNumber}</p>
                      <p className="text-xs text-[#52525B]">
                        {ord.customerName} (<span dir="ltr">{ord.customerEmail}</span>) · {translateCountry(ord.shippingCountry, locale)} · {formatCurrency(ord.totalAmount, currency)}
                      </p>
                    </div>
                    <select
                      aria-label={`${dict.adminOrderLogisticsTitle} ${ord.orderNumber}`}
                      value={ord.status}
                      onChange={(e) => updateOrderStatus(ord.id, e.target.value as MarketplaceOrder['status'])}
                      className="px-3 py-1.5 border border-[#E5E7EB] rounded-lg text-xs bg-[#F8F7F4] text-[#18181B]"
                    >
                      <option value="pending_payment">{translateOrderStatus('pending_payment', dict)}</option>
                      <option value="confirmed">{translateOrderStatus('confirmed', dict)}</option>
                      <option value="preparing">{translateOrderStatus('preparing', dict)}</option>
                      <option value="shipped">{translateOrderStatus('shipped', dict)}</option>
                      <option value="delivered">{translateOrderStatus('delivered', dict)}</option>
                      <option value="cancelled">{translateOrderStatus('cancelled', dict)}</option>
                    </select>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Truck className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#18181B]">{dict.adminShippingRulesTitle}</h2>
            </div>
            <div className="space-y-2 text-xs text-[#52525B]">
              <p>{dict.adminShippingMorocco}</p>
              <p>{dict.adminShippingIntl}</p>
              <p>{dict.adminShippingFree}</p>
            </div>
          </div>
        </div>
      )}

      {tab === 'payments-cmi' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleSavePaymentConfig} className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-6">
            <div className="flex items-center gap-2">
              <CreditCard className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#18181B]">
                {dict.adminPaymentsTitle}
              </h2>
            </div>

            <p className="text-xs text-[#52525B]">
              {dict.adminPaymentsDesc}
            </p>

            {paymentSavedMsg && (
              <div className="p-3 bg-[#ECFDF5] border border-[#BBF7D0] rounded-lg text-xs text-[#15803D]">
                {paymentSavedMsg}
              </div>
            )}

            <div className="p-4 border border-[#E5E7EB] rounded-xl space-y-3 bg-[#FAFAFA]">
              <h3 className="text-sm font-semibold text-[#18181B]">{dict.adminCmiTitle}</h3>
              <div>
                <label htmlFor="adm-cmi-id" className="block text-xs text-[#52525B] mb-1">{dict.adminCmiIdLabel}</label>
                <input
                  id="adm-cmi-id"
                  dir="ltr"
                  value={cmiMerchantInput}
                  onChange={(e) => setCmiMerchantInput(e.target.value)}
                  placeholder={dict.adminCmiIdPlaceholder}
                  className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]"
                />
              </div>
              <label className="inline-flex items-center gap-2 text-xs text-[#18181B]">
                <input
                  type="checkbox"
                  checked={cmiStoreKeyProvided}
                  onChange={(e) => setCmiStoreKeyProvided(e.target.checked)}
                  className="accent-[#18181B]"
                />
                <span>{dict.adminCmiStoreKeyLabel}</span>
              </label>
            </div>

            <div>
              <label htmlFor="adm-iban" className="block text-xs font-medium text-[#52525B] mb-1">{dict.adminIbanLabel}</label>
              <input
                id="adm-iban"
                dir="ltr"
                value={ibanInput}
                onChange={(e) => setIbanInput(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]"
              />
            </div>

            <div>
              <label htmlFor="adm-cod" className="block text-xs font-medium text-[#52525B] mb-1">{dict.adminCodCountriesLabel}</label>
              <input
                id="adm-cod"
                value={codRegionsInput}
                onChange={(e) => setCodRegionsInput(e.target.value)}
                className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]"
              />
            </div>

            <button type="submit" className="px-5 py-2.5 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]">
              {dict.adminSavePaymentBtn}
            </button>
          </form>

          <div className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <h3 className="text-base font-semibold text-[#18181B]">{dict.adminReadinessTitle}</h3>
            <div className="divide-y divide-[#E5E7EB] text-xs">
              <div className="py-3 flex items-center justify-between gap-2">
                <span className="font-medium text-[#18181B]">{dict.adminWireTransfer}</span>
                <span className="font-semibold text-[#15803D]">{dict.adminActiveWord}</span>
              </div>
              <div className="py-3 flex items-center justify-between gap-2">
                <span className="font-medium text-[#18181B]">{dict.adminCodLabel}</span>
                <span className="font-semibold text-[#15803D]">
                  {dict.adminActiveWord} ({paymentConfig.codEnabledRegions.length} {dict.adminRegionsWord})
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-2">
                <span className="font-medium text-[#18181B]">{dict.adminCmiLabel}</span>
                <span className={paymentConfig.cmiConfigured ? 'font-semibold text-[#15803D]' : 'font-semibold text-[#9A6B2F]'}>
                  {paymentConfig.cmiConfigured ? `${dict.adminReadyWord} (${paymentConfig.cmiMerchantId})` : dict.adminAwaitingKey}
                </span>
              </div>
              <div className="py-3 flex items-center justify-between gap-2">
                <span className="font-medium text-[#18181B]">{dict.adminCardPaypal}</span>
                <span className="font-semibold text-[#9A6B2F]">{dict.adminAwaitingServerKeys}</span>
              </div>
            </div>
          </div>
        </div>
      )}

      {tab === 'coupons' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleAddCoupon} className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Tag className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#18181B]">{dict.adminCreateCouponTitle}</h2>
            </div>
            <div>
              <label htmlFor="cp-code" className="block text-xs text-[#52525B] mb-1">{dict.adminCouponCodeLabel}</label>
              <input id="cp-code" dir="ltr" required value={newCouponCode} onChange={(e) => setNewCouponCode(e.target.value)} placeholder="ROAST20" className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs uppercase font-mono-tabular text-[#18181B]" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label htmlFor="cp-pct" className="block text-xs text-[#52525B] mb-1">{dict.adminDiscountPctLabel}</label>
                <input id="cp-pct" type="number" min="1" max="90" value={newCouponPct} onChange={(e) => setNewCouponPct(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]" />
              </div>
              <div>
                <label htmlFor="cp-min" className="block text-xs text-[#52525B] mb-1">{dict.adminMinSubtotalLabel}</label>
                <input id="cp-min" type="number" min="0" value={newCouponMin} onChange={(e) => setNewCouponMin(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]" />
              </div>
            </div>
            <div>
              <label htmlFor="cp-desc" className="block text-xs text-[#52525B] mb-1">{dict.adminCouponDescLabel}</label>
              <input id="cp-desc" value={newCouponDesc} onChange={(e) => setNewCouponDesc(e.target.value)} placeholder={dict.adminCouponDescLabel} className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]" />
            </div>
            <button type="submit" className="inline-flex items-center gap-1.5 px-4 py-2.5 bg-[#18181B] hover:bg-[#27272A] text-white text-xs font-semibold rounded-lg">
              <Plus className="w-3.5 h-3.5" />
              <span>{dict.adminAddCouponBtn}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-3">
            <h2 className="text-base font-semibold text-[#18181B]">{dict.adminActiveCouponsTitle}</h2>
            {coupons.map((c) => (
              <div key={c.code} className="p-4 border border-[#E5E7EB] rounded-xl flex items-center justify-between gap-3">
                <div>
                  <p className="font-mono-tabular text-sm font-semibold text-[#18181B]">
                    <span dir="ltr">{c.code}</span> · {c.discountPct}% {dict.adminOffWord} ({dict.adminMinWord} <span dir="ltr">${c.minSubtotalUsd}</span>)
                  </p>
                  <p className="text-xs text-[#52525B]">{translateCouponDescription(c, locale)}</p>
                </div>
                <button
                  type="button"
                  onClick={() =>
                    setCoupons((prev) =>
                      prev.map((item) => (item.code === c.code ? { ...item, active: !item.active } : item))
                    )
                  }
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold ${
                    c.active ? 'bg-[#ECFDF5] text-[#15803D]' : 'bg-[#F8F7F4] text-[#52525B]'
                  }`}
                >
                  {c.active ? dict.adminActiveWord : dict.adminPausedWord}
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === 'analytics-seo' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 space-y-6">
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <Newspaper className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
                <h2 className="text-base font-semibold text-[#18181B]">{dict.adminNewsCmsTitle}</h2>
              </div>
              <form onSubmit={handleAddNews} className="space-y-3">
                <input
                  required
                  value={newsTitle}
                  onChange={(e) => setNewsTitle(e.target.value)}
                  placeholder={dict.adminArticleHeadlinePlaceholder}
                  aria-label={dict.adminArticleHeadlinePlaceholder}
                  className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]"
                />
                <input
                  value={newsCategory}
                  onChange={(e) => setNewsCategory(e.target.value)}
                  placeholder={dict.adminArticleCategoryPlaceholder}
                  aria-label={dict.adminArticleCategoryPlaceholder}
                  className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]"
                />
                <textarea
                  rows={2}
                  required
                  value={newsExcerpt}
                  onChange={(e) => setNewsExcerpt(e.target.value)}
                  placeholder={dict.adminArticleSummaryPlaceholder}
                  aria-label={dict.adminArticleSummaryPlaceholder}
                  className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]"
                />
                <button type="submit" className="px-4 py-2 bg-[#18181B] hover:bg-[#27272A] text-white text-xs font-semibold rounded-lg">
                  {dict.adminPublishBriefingBtn} ({newsArticles.length})
                </button>
              </form>
            </div>

            <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
              <div className="flex items-center gap-2">
                <BarChart3 className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
                <h2 className="text-base font-semibold text-[#18181B]">{dict.adminSeoTitle}</h2>
              </div>
              <div className="grid sm:grid-cols-2 gap-3">
                <div>
                  <label htmlFor="seo-ga" className="block text-xs text-[#52525B] mb-1">{dict.adminGaLabel}</label>
                  <input id="seo-ga" dir="ltr" value={gaMeasurementId} onChange={(e) => setGaMeasurementId(e.target.value)} placeholder="G-XXXXXXXXXX" className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]" />
                </div>
                <div>
                  <label htmlFor="seo-gsc" className="block text-xs text-[#52525B] mb-1">{dict.adminGscLabel}</label>
                  <input id="seo-gsc" dir="ltr" value={searchConsoleToken} onChange={(e) => setSearchConsoleToken(e.target.value)} placeholder="Verification meta token" className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]" />
                </div>
              </div>
              <div className="flex flex-wrap gap-3 text-xs pt-2">
                <a href="/sitemap.xml" target="_blank" rel="noreferrer" className="text-[#9A6B2F] underline inline-flex items-center gap-1">
                  <Globe className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{dict.adminInspectSitemap}</span>
                </a>
                <a href="/robots.txt" target="_blank" rel="noreferrer" className="text-[#9A6B2F] underline">
                  {dict.adminInspectRobots}
                </a>
                <a href="/ads.txt" target="_blank" rel="noreferrer" className="text-[#9A6B2F] underline">
                  {dict.footerAdsTxt}
                </a>
              </div>
            </div>
          </div>

          <div className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-3">
            <h2 className="text-base font-semibold text-[#18181B]">{dict.adminJsonLdTitle}</h2>
            <p className="text-xs text-[#52525B]">
              {dict.adminJsonLdDesc}
            </p>
            <pre dir="ltr" className="p-4 bg-[#F8F7F4] border border-[#E6E0D6] text-[#18181B] rounded-xl text-[11px] font-mono-tabular overflow-x-auto max-h-[420px]">
              {sampleJsonLdPreview}
            </pre>
          </div>
        </div>
      )}
    </div>
  );
};
