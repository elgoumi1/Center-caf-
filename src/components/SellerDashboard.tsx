import React, { useMemo, useState } from 'react';
import {
  Building2,
  CheckCircle2,
  Download,
  FileSpreadsheet,
  Package,
  Plus,
  ShieldCheck,
  Trash2,
  Upload,
} from 'lucide-react';
import * as XLSX from 'xlsx';
import { useMarketplace } from '../context/MarketplaceContext';
import {
  translateCategoryName,
  translateCountry,
  translateOrderStatus,
  translateProduct,
  translateRfqStatus,
  translateSubcategory,
  translateVendorStatus,
  translateVendorType,
} from '../i18n';
import { ORIGIN_COUNTRIES } from '../data/brandsAndOrigins';
import { PRODUCT_CATEGORIES } from '../data/categories';
import { MarketplaceOrder, Product, RfqRequest, VendorApplication } from '../types/marketplace';
import {
  exportProductsToCsv,
  formatCurrency,
  parseCsvRowsToProducts,
  parseRecordsToProducts,
} from '../utils/marketplaceEngine';

type SellerTab = 'overview' | 'products' | 'orders' | 'rfqs' | 'bulk' | 'verification';

const LOCAL_STUDIO_IMAGES = [
  { label: 'Ethiopia Yirgacheffe Bag', url: '/assets/aistudio/1797519086902_e772f866.jpg' },
  { label: 'Single-Origin Roasted Macro Beans', url: '/assets/aistudio/1797518978729_0171fde2.jpg' },
  { label: 'Dark Roast Espresso Beans', url: '/assets/aistudio/1797518974402_b027aa98.jpg' },
  { label: 'Heritage Single-Origin Tin Collection', url: '/assets/aistudio/1797519095391_792a79b7.jpg' },
  { label: 'Nespresso Aluminum Capsules Pack', url: '/src/assets/images/product_nespresso_capsules_pack_1797521746796.jpg' },
  { label: 'Commercial Espresso Machine', url: '/assets/aistudio/1797519087927_0420e24e.jpg' },
  { label: 'Prosumer E61 Walnut Espresso Shot', url: '/src/assets/images/product_prosumer_espresso_shot_1797521746855.jpg' },
  { label: 'Commercial On-Demand Flat-Burr Grinder', url: '/src/assets/images/product_commercial_burr_grinder_1797521748725.jpg' },
  { label: 'V60 Pour-Over Kettle & Digital Scale', url: '/src/assets/images/product_pourover_v60_kettle_1797521749640.jpg' },
  { label: 'Grinder & Barista Calibration Kit', url: '/assets/aistudio/1797519089209_c8346627.jpg' },
  { label: 'Industrial Drum Roaster', url: '/assets/aistudio/1797519093515_42c3eed7.jpg' },
  { label: 'Jute Green Coffee Sack', url: '/assets/aistudio/1797519031234_8d647031.jpg' },
  { label: 'Chocolate Barista Syrup', url: '/assets/aistudio/1797519091273_02beeeb9.jpg' },
  { label: 'Cold Brew Coffee Concentrate', url: '/assets/aistudio/1797519000217_1f71d8e8.jpg' },
  { label: 'Matcha & Specialty Cold Brew Tea', url: '/assets/images/cat_matcha_cold_brew_tea.jpg' },
  { label: 'Syrups & Non-Alcoholic Espresso Mocktails', url: '/assets/images/cat_syrups_mocktails_bar.jpg' },
  { label: 'Specialty Café Drinks & Bar', url: '/assets/images/panel_specialty_drinks_bar.jpg' },
  { label: 'Café Bistro Furniture & Takeaway Cups', url: '/src/assets/images/product_cafe_furniture_cups_1797521749139.jpg' },
  { label: 'Copper Turkish Coffee & Finjan Set', url: '/assets/aistudio/1797519001455_493e6b2d.jpg' },
  { label: 'Titanium Burrs, Pump & Spare Parts Kit', url: '/src/assets/images/product_espresso_spare_parts_1797521747975.jpg' },
];

export const SellerDashboard: React.FC = () => {
  const {
    products,
    addOrUpdateProduct,
    bulkImportProducts,
    deleteProductById,
    orders,
    updateOrderStatus,
    rfqs,
    updateRfqStatus,
    vendorApplications,
    submitVendorApplication,
    currency,
    dict,
    locale,
    firebaseUser,
    userProfile,
    signIn,
    navigate,
  } = useMarketplace();

  const [tab, setTab] = useState<SellerTab>('overview');
  const [editingId, setEditingId] = useState<string | null>(null);
  const [sku, setSku] = useState('');
  const [name, setName] = useState('');
  const [brand, setBrand] = useState('');
  const [manufacturer, setManufacturer] = useState('');
  const [category, setCategory] = useState(PRODUCT_CATEGORIES[0].name);
  const [subcategory, setSubcategory] = useState(PRODUCT_CATEGORIES[0].subcategories[0]);
  const [originCountry, setOriginCountry] = useState('Ethiopia');
  const [priceUsd, setPriceUsd] = useState('24.00');
  const [wholesalePriceUsd, setWholesalePriceUsd] = useState('17.50');
  const [wholesaleMinQty, setWholesaleMinQty] = useState('12');
  const [stock, setStock] = useState('40');
  const [unitWeightGrams, setUnitWeightGrams] = useState('500');
  const [dimensionsCm, setDimensionsCm] = useState('22 x 12 x 8 cm');
  const [imageUrl, setImageUrl] = useState(LOCAL_STUDIO_IMAGES[0].url);
  const [description, setDescription] = useState('');
  const [productSavedMsg, setProductSavedMsg] = useState<string | null>(null);

  // Bulk import state
  const [csvText, setCsvText] = useState('');
  const [importPreview, setImportPreview] = useState<Product[]>([]);
  const [importErrors, setImportErrors] = useState<string[]>([]);
  const [importCommittedMsg, setImportCommittedMsg] = useState<string | null>(null);

  // Vendor application state
  const [companyName, setCompanyName] = useState('');
  const [vendorType, setVendorType] = useState<VendorApplication['vendorType']>('manufacturer');
  const [vendorCountry, setVendorCountry] = useState('Morocco');
  const [registrationNumber, setRegistrationNumber] = useState('');
  const [vendorSubmittedMsg, setVendorSubmittedMsg] = useState<string | null>(null);

  const selectedCategoryObj = useMemo(
    () => PRODUCT_CATEGORIES.find((c) => c.name === category) || PRODUCT_CATEGORIES[0],
    [category]
  );

  const lowStockCount = useMemo(() => products.filter((p) => p.stock <= 10).length, [products]);
  const totalOrderVolumeUsd = useMemo(
    () => orders.reduce((acc, o) => acc + o.totalAmount, 0),
    [orders]
  );

  const sellerId = firebaseUser?.uid || 'local-seller-workspace';
  const sellerDisplayName = userProfile?.companyName || userProfile?.displayName || 'Independent Seller Workspace';

  const loadProductForEdit = (p: Product) => {
    setEditingId(p.id);
    setSku(p.sku);
    setName(p.name);
    setBrand(p.brand);
    setManufacturer(p.manufacturer);
    setCategory(p.category);
    setSubcategory(p.subcategory);
    setOriginCountry(p.originCountry);
    setPriceUsd(String(p.priceUsd));
    setWholesalePriceUsd(p.wholesalePriceUsd !== undefined ? String(p.wholesalePriceUsd) : '');
    setWholesaleMinQty(p.wholesaleMinQty !== undefined ? String(p.wholesaleMinQty) : '10');
    setStock(String(p.stock));
    setUnitWeightGrams(String(p.unitWeightGrams ?? 500));
    setDimensionsCm(p.dimensionsCm ?? '20 x 12 x 8 cm');
    setImageUrl(p.imageUrl);
    setDescription(p.description);
    setProductSavedMsg(null);
    setTab('products');
  };

  const resetProductForm = () => {
    setEditingId(null);
    setSku('');
    setName('');
    setBrand('');
    setManufacturer('');
    setPriceUsd('24.00');
    setWholesalePriceUsd('17.50');
    setWholesaleMinQty('12');
    setStock('40');
    setDescription('');
  };

  const handleSaveProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Number(priceUsd);
    const numericWholesale = wholesalePriceUsd ? Number(wholesalePriceUsd) : undefined;
    const numericMoq = wholesaleMinQty ? Number(wholesaleMinQty) : undefined;
    const numericStock = Math.max(0, Math.floor(Number(stock) || 0));
    const numericWeight = Math.max(50, Math.floor(Number(unitWeightGrams) || 500));
    const id = editingId || `sl-${Date.now()}`;

    const newProduct: Product = {
      id,
      sku: sku.trim(),
      name: name.trim(),
      slug: `${name.trim().toLowerCase().replace(/[^a-z0-9]+/g, '-')}-${id}`,
      brand: brand.trim(),
      manufacturer: manufacturer.trim() || brand.trim(),
      category,
      subcategory,
      originCountry,
      description: description.trim() || `${name.trim()} listed by ${sellerDisplayName}.`,
      priceUsd: Number.isFinite(numericPrice) ? Number(numericPrice.toFixed(2)) : 0,
      wholesalePriceUsd:
        numericWholesale !== undefined && Number.isFinite(numericWholesale)
          ? Number(numericWholesale.toFixed(2))
          : undefined,
      wholesaleMinQty:
        numericMoq !== undefined && Number.isFinite(numericMoq) ? Math.max(1, Math.floor(numericMoq)) : undefined,
      stock: numericStock,
      unitWeightGrams: numericWeight,
      dimensionsCm: dimensionsCm.trim() || 'Standard Carton',
      imageUrl: imageUrl.trim() || LOCAL_STUDIO_IMAGES[0].url,
      dataOrigin: 'seller_listed',
      sourceReference: 'Seller Dashboard Listing',
      sellerId,
      sellerName: sellerDisplayName,
      published: true,
      ratingAvg: 0,
      reviewCount: 0,
      shippingSummary: 'Global tracked parcel & pallet dispatch',
      specs: [
        { label: 'Origin', value: originCountry },
        { label: 'Manufacturer', value: manufacturer.trim() || brand.trim() },
        { label: 'Weight', value: `${numericWeight} g` },
      ],
    };

    await addOrUpdateProduct(newProduct);
    setProductSavedMsg(`${dict.sellerSavedListingMsg} "${newProduct.name}" (${newProduct.sku}).`);
    resetProductForm();
  };

  const handleSpreadsheetUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setImportCommittedMsg(null);
    const buffer = await file.arrayBuffer();
    const workbook = XLSX.read(buffer, { type: 'array' });
    const firstSheet = workbook.SheetNames[0];
    const records = XLSX.utils.sheet_to_json<Record<string, unknown>>(workbook.Sheets[firstSheet]);
    const res = parseRecordsToProducts(records, sellerId, sellerDisplayName);
    setImportPreview(res.products);
    setImportErrors(res.errors);
  };

  const handleParseCsvText = () => {
    setImportCommittedMsg(null);
    const res = parseCsvRowsToProducts(csvText, sellerId, sellerDisplayName);
    setImportPreview(res.products);
    setImportErrors(res.errors);
  };

  const handleCommitImport = async () => {
    if (importPreview.length === 0) return;
    await bulkImportProducts(importPreview);
    setImportCommittedMsg(
      `${dict.sellerImportedMsgPrefix} ${importPreview.length} ${dict.sellerImportedMsgSuffix}`
    );
    setImportPreview([]);
  };

  const handleDownloadCsv = () => {
    const csv = exportProductsToCsv(products);
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'med-caffe-catalog.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleDownloadXlsx = () => {
    const rows = products.map((p) => ({
      sku: p.sku,
      name: p.name,
      brand: p.brand,
      manufacturer: p.manufacturer,
      category: p.category,
      subcategory: p.subcategory,
      originCountry: p.originCountry,
      priceUsd: p.priceUsd,
      wholesalePriceUsd: p.wholesalePriceUsd ?? '',
      wholesaleMinQty: p.wholesaleMinQty ?? '',
      stock: p.stock,
      unitWeightGrams: p.unitWeightGrams ?? 500,
      dataOrigin: p.dataOrigin,
    }));
    const sheet = XLSX.utils.json_to_sheet(rows);
    const wb = XLSX.utils.book_new();
    XLSX.utils.book_append_sheet(wb, sheet, 'Catalog');
    XLSX.writeFile(wb, 'med-caffe-catalog.xlsx');
  };

  const handleLoadSampleCsv = () => {
    setCsvText(
      [
        'sku,name,brand,manufacturer,category,subcategory,originCountry,priceUsd,wholesalePriceUsd,wholesaleMinQty,stock,unitWeightGrams,description',
        'HC-BULK-KEN-1KG,Kenya AA Nyeri Washed 1kg Bag,Aurum Roasters,Highland Millers Ltd,Coffee Beans,Single-Origin Coffee,Kenya,34.50,24.00,15,80,1000,Washed SL28 and SL34 high-elevation Kenyan beans with blackcurrant acidity.',
        'HC-BULK-MAHL-E65,Mahlkönig E65S GbW Espresso Grinder,Mahlkönig,Mahlkönig GmbH,Coffee Grinders,Commercial Grinders,Germany,2890.00,2490.00,2,6,11200,Gravimetric commercial espresso grinder with 65mm steel burrs.',
      ].join('\n')
    );
  };

  const handleSubmitVendorApp = async (e: React.FormEvent) => {
    e.preventDefault();
    await submitVendorApplication({
      companyName: companyName.trim(),
      vendorType,
      country: vendorCountry,
      registrationNumber: registrationNumber.trim(),
    });
    setVendorSubmittedMsg(`${dict.sellerVendorSubmittedMsg} ${companyName.trim()}.`);
    setCompanyName('');
    setRegistrationNumber('');
  };

  const tabs: { id: SellerTab; label: string }[] = [
    { id: 'overview', label: dict.sellerTabOverview },
    { id: 'products', label: dict.sellerTabProducts },
    { id: 'orders', label: `${dict.sellerTabOrders} (${orders.length})` },
    { id: 'rfqs', label: `${dict.sellerTabRfqs} (${rfqs.length})` },
    { id: 'bulk', label: dict.sellerTabBulk },
    { id: 'verification', label: dict.sellerTabVerification },
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-8">
      <div className="flex flex-wrap items-end justify-between gap-4 pb-6 border-b border-[#E5E7EB]">
        <div>
          <p className="text-xs uppercase tracking-wider font-semibold text-[#9A6B2F]">
            {dict.sellerEyebrow}
          </p>
          <h1 className="mt-1 font-display text-3xl sm:text-4xl font-semibold text-[#1F1A17]">
            {dict.sellerTitle}
          </h1>
          <p className="mt-1 text-xs text-[#52525B]">
            {dict.sellerWorkspaceLabel}{' '}
            <strong className="text-[#18181B]">{sellerDisplayName}</strong> ·{' '}
            {firebaseUser ? dict.sellerSignedInAuth : dict.sellerGuestPreview}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {!firebaseUser && (
            <button
              type="button"
              onClick={signIn}
              className="px-4 py-2 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]"
            >
              {dict.sellerSignInSync}
            </button>
          )}
          <button
            type="button"
            onClick={() => navigate('admin')}
            className="px-4 py-2 bg-white border border-[#E5E7EB] text-[#18181B] text-xs font-semibold rounded-lg hover:bg-[#F8F7F4]"
          >
            {dict.sellerOpenAdmin}
          </button>
        </div>
      </div>

      {/* Sub-navigation */}
      <div className="flex flex-wrap gap-2 border-b border-[#E5E7EB] pb-3">
        {tabs.map((t) => (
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

      {tab === 'overview' && (
        <div className="space-y-6">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
              <p className="text-xs text-[#52525B]">{dict.sellerKpiSkus}</p>
              <p className="mt-2 font-mono-tabular text-3xl font-semibold text-[#18181B]">
                {products.length}
              </p>
              <p className="mt-1 text-[11px] text-[#52525B]">{dict.sellerKpiSkusSub}</p>
            </div>
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
              <p className="text-xs text-[#52525B]">{dict.sellerKpiVolume}</p>
              <p className="mt-2 font-mono-tabular text-3xl font-semibold text-[#18181B]">
                {formatCurrency(totalOrderVolumeUsd, currency)}
              </p>
              <p className="mt-1 text-[11px] text-[#52525B]">
                {orders.length} {dict.sellerKpiOrdersSub}
              </p>
            </div>
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
              <p className="text-xs text-[#52525B]">{dict.sellerKpiRfqs}</p>
              <p className="mt-2 font-mono-tabular text-3xl font-semibold text-[#18181B]">
                {rfqs.length}
              </p>
              <p className="mt-1 text-[11px] text-[#52525B]">{dict.sellerKpiRfqsSub}</p>
            </div>
            <div className="bg-white border border-[#E5E7EB] rounded-xl p-5">
              <p className="text-xs text-[#52525B]">{dict.sellerKpiLowStock}</p>
              <p className="mt-2 font-mono-tabular text-3xl font-semibold text-[#9A2E2E]">
                {lowStockCount}
              </p>
              <p className="mt-1 text-[11px] text-[#52525B]">{dict.sellerKpiLowStockSub}</p>
            </div>
          </div>

          <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <h2 className="font-display text-2xl font-semibold text-[#18181B]">
                {dict.sellerTransparencyTitle}
              </h2>
              <p className="mt-1 text-xs text-[#52525B] max-w-2xl">
                {dict.sellerTransparencyDesc}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setTab('verification')}
              className="px-4 py-2.5 bg-[#9A6B2F] text-white text-xs font-semibold rounded-lg hover:bg-[#7E5522]"
            >
              {dict.sellerSubmitVerifBtn}
            </button>
          </div>
        </div>
      )}

      {tab === 'products' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleSaveProduct} className="lg:col-span-5 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <div className="flex items-center justify-between">
              <h2 className="text-base font-semibold text-[#18181B]">
                {editingId ? dict.sellerEditListing : dict.sellerAddNewProduct}
              </h2>
              {editingId && (
                <button type="button" onClick={resetProductForm} className="text-xs text-[#9A6B2F] underline">
                  {dict.sellerCancelEdit}
                </button>
              )}
            </div>

            {productSavedMsg && (
              <div className="p-3 bg-[#ECFDF5] border border-[#BBF7D0] rounded-lg text-xs text-[#15803D] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{productSavedMsg}</span>
              </div>
            )}

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="sd-sku" className="block text-xs text-[#52525B] mb-1">{dict.skuLabel}</label>
                <input id="sd-sku" dir="ltr" required value={sku} onChange={(e) => setSku(e.target.value)} placeholder="HC-ETH-500" className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]" />
              </div>
              <div>
                <label htmlFor="sd-origin" className="block text-xs text-[#52525B] mb-1">{dict.originCountryLabel}</label>
                <select id="sd-origin" value={originCountry} onChange={(e) => setOriginCountry(e.target.value)} className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg text-xs bg-white text-[#18181B]">
                  {ORIGIN_COUNTRIES.map((o) => (
                    <option key={o.id} value={o.name}>
                      {translateCountry(o.name, locale)}
                    </option>
                  ))}
                  <option value="Italy">{translateCountry('Italy', locale)}</option>
                  <option value="Germany">{translateCountry('Germany', locale)}</option>
                  <option value="Switzerland">{translateCountry('Switzerland', locale)}</option>
                </select>
              </div>
            </div>

            <div>
              <label htmlFor="sd-name" className="block text-xs text-[#52525B] mb-1">{dict.sellerProductNameLabel}</label>
              <input id="sd-name" required value={name} onChange={(e) => setName(e.target.value)} placeholder="Sidama Natural Anaerobic 500g" className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]" />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="sd-brand" className="block text-xs text-[#52525B] mb-1">{dict.brandLabel}</label>
                <input id="sd-brand" required value={brand} onChange={(e) => setBrand(e.target.value)} placeholder="Aurum Roasters" className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]" />
              </div>
              <div>
                <label htmlFor="sd-mfg" className="block text-xs text-[#52525B] mb-1">{dict.sellerManufacturerLabel}</label>
                <input id="sd-mfg" value={manufacturer} onChange={(e) => setManufacturer(e.target.value)} placeholder={dict.sellerManufacturerLabel} className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="sd-cat" className="block text-xs text-[#52525B] mb-1">{dict.categoryLabel}</label>
                <select
                  id="sd-cat"
                  value={category}
                  onChange={(e) => {
                    const nextCat = e.target.value;
                    setCategory(nextCat);
                    const found = PRODUCT_CATEGORIES.find((c) => c.name === nextCat);
                    if (found) setSubcategory(found.subcategories[0]);
                  }}
                  className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg text-xs bg-white text-[#18181B]"
                >
                  {PRODUCT_CATEGORIES.map((c) => (
                    <option key={c.id} value={c.name}>
                      {translateCategoryName(c.name, locale)}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="sd-subcat" className="block text-xs text-[#52525B] mb-1">{dict.subcategoryLabel}</label>
                <select id="sd-subcat" value={subcategory} onChange={(e) => setSubcategory(e.target.value)} className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg text-xs bg-white text-[#18181B]">
                  {selectedCategoryObj.subcategories.map((sub) => (
                    <option key={sub} value={sub}>
                      {translateSubcategory(sub, locale)}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              <div>
                <label htmlFor="sd-price" className="block text-[11px] text-[#52525B] mb-1">{dict.sellerRetailUsdLabel}</label>
                <input id="sd-price" type="number" step="0.01" min="0" required value={priceUsd} onChange={(e) => setPriceUsd(e.target.value)} className="w-full px-2.5 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]" />
              </div>
              <div>
                <label htmlFor="sd-wprice" className="block text-[11px] text-[#52525B] mb-1">{dict.sellerB2bUsdLabel}</label>
                <input id="sd-wprice" type="number" step="0.01" min="0" value={wholesalePriceUsd} onChange={(e) => setWholesalePriceUsd(e.target.value)} className="w-full px-2.5 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]" />
              </div>
              <div>
                <label htmlFor="sd-moq" className="block text-[11px] text-[#52525B] mb-1">{dict.sellerMoqLabel}</label>
                <input id="sd-moq" type="number" min="1" value={wholesaleMinQty} onChange={(e) => setWholesaleMinQty(e.target.value)} className="w-full px-2.5 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]" />
              </div>
              <div>
                <label htmlFor="sd-stock" className="block text-[11px] text-[#52525B] mb-1">{dict.sellerStockLabel}</label>
                <input id="sd-stock" type="number" min="0" required value={stock} onChange={(e) => setStock(e.target.value)} className="w-full px-2.5 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]" />
              </div>
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="sd-weight" className="block text-xs text-[#52525B] mb-1">{dict.sellerUnitWeightLabel}</label>
                <input id="sd-weight" type="number" min="1" value={unitWeightGrams} onChange={(e) => setUnitWeightGrams(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]" />
              </div>
              <div>
                <label htmlFor="sd-dim" className="block text-xs text-[#52525B] mb-1">{dict.sellerDimensionsLabel}</label>
                <input id="sd-dim" dir="ltr" value={dimensionsCm} onChange={(e) => setDimensionsCm(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]" />
              </div>
            </div>

            <div>
              <label htmlFor="sd-img" className="block text-xs text-[#52525B] mb-1">{dict.sellerImageAssetLabel}</label>
              <select id="sd-img" value={imageUrl} onChange={(e) => setImageUrl(e.target.value)} className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg text-xs bg-white text-[#18181B]">
                {LOCAL_STUDIO_IMAGES.map((img) => <option key={img.url} value={img.url}>{img.label}</option>)}
              </select>
            </div>

            <div>
              <label htmlFor="sd-desc" className="block text-xs text-[#52525B] mb-1">{dict.sellerTechDescLabel}</label>
              <textarea id="sd-desc" rows={3} value={description} onChange={(e) => setDescription(e.target.value)} placeholder={dict.sellerTechDescPlaceholder} className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]" />
            </div>

            <button type="submit" className="w-full inline-flex items-center justify-center gap-2 py-2.5 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]">
              <Plus className="w-4 h-4" />
              <span>{editingId ? dict.sellerUpdateListingBtn : dict.sellerPublishProductBtn}</span>
            </button>
          </form>

          <div className="lg:col-span-7 bg-white border border-[#E5E7EB] rounded-xl overflow-hidden">
            <div className="px-5 py-4 border-b border-[#E5E7EB] flex items-center justify-between">
              <h2 className="text-sm font-semibold text-[#18181B]">
                {dict.sellerCatalogInventory} ({products.length})
              </h2>
            </div>
            <div className="divide-y divide-[#E5E7EB] max-h-[680px] overflow-y-auto">
              {products.map((p) => {
                const localized = translateProduct(p, locale);
                return (
                  <div key={p.id} className="p-4 flex items-center justify-between gap-4 hover:bg-[#F8F7F4]">
                    <div className="flex items-center gap-3 min-w-0">
                      <img src={p.imageUrl} alt={localized.name} referrerPolicy="no-referrer" className="w-12 h-12 rounded-lg object-cover bg-[#F8F7F4] border border-[#E5E7EB] shrink-0" />
                      <div className="min-w-0">
                        <p className="text-xs font-semibold text-[#18181B] truncate">{localized.name}</p>
                        <p className="text-[11px] text-[#52525B] font-mono-tabular">
                          <span dir="ltr">{p.sku}</span> · {localized.category} · {dict.sellerStockShort} {p.stock} · {formatCurrency(p.priceUsd, currency)}
                        </p>
                      </div>
                    </div>
                    <div className="flex items-center gap-2 shrink-0">
                      <button type="button" onClick={() => loadProductForEdit(p)} className="px-2.5 py-1 border border-[#E5E7EB] rounded-md text-xs text-[#18181B] hover:bg-[#F8F7F4]">
                        {dict.sellerEditBtn}
                      </button>
                      <button type="button" onClick={() => deleteProductById(p.id)} aria-label={`${dict.sellerDeletePrefix} ${localized.name}`} className="p-1.5 text-[#52525B] hover:text-[#9A2E2E]">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      )}

      {tab === 'orders' && (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#18181B]">{dict.sellerFulfillmentQueue}</h2>
          {orders.length === 0 ? (
            <p className="text-xs text-[#52525B]">{dict.sellerNoOrders}</p>
          ) : (
            <div className="space-y-3">
              {orders.map((ord) => (
                <div key={ord.id} className="p-4 border border-[#E5E7EB] rounded-xl flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p dir="ltr" className="font-mono-tabular text-sm font-semibold text-[#18181B]">{ord.orderNumber}</p>
                    <p className="text-xs text-[#52525B]">
                      {ord.customerName} · {translateCountry(ord.shippingCountry, locale)} · {formatCurrency(ord.totalAmount, currency)}
                    </p>
                  </div>
                  <div className="flex items-center gap-2">
                    <label htmlFor={`ord-status-${ord.id}`} className="text-xs text-[#52525B]">{dict.sellerFulfillmentLabel}</label>
                    <select
                      id={`ord-status-${ord.id}`}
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
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'rfqs' && (
        <div className="bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
          <h2 className="font-display text-2xl font-semibold text-[#18181B]">{dict.sellerRfqQueueTitle}</h2>
          {rfqs.length === 0 ? (
            <p className="text-xs text-[#52525B]">
              {dict.sellerNoRfqs}
            </p>
          ) : (
            <div className="space-y-3">
              {rfqs.map((r) => (
                <div key={r.id} className="p-4 border border-[#E5E7EB] rounded-xl flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold text-[#18181B]">{r.buyerCompany} — {r.productName}</p>
                    <p className="text-xs text-[#52525B]">
                      {dict.sellerQtyShort} <strong className="font-mono-tabular">{r.quantity}</strong> · {dict.sellerDestinationShort} {translateCountry(r.destinationCountry, locale)}
                      {r.notes ? ` · "${r.notes}"` : ''}
                    </p>
                  </div>
                  <select
                    aria-label={`${dict.sellerRfqQueueTitle}: ${r.buyerCompany}`}
                    value={r.status}
                    onChange={(e) => updateRfqStatus(r.id, e.target.value as RfqRequest['status'])}
                    className="px-3 py-1.5 border border-[#E5E7EB] rounded-lg text-xs bg-[#F8F7F4] text-[#18181B]"
                  >
                    <option value="submitted">{translateRfqStatus('submitted', dict)}</option>
                    <option value="quoted">{translateRfqStatus('quoted', dict)}</option>
                    <option value="accepted">{translateRfqStatus('accepted', dict)}</option>
                    <option value="closed">{translateRfqStatus('closed', dict)}</option>
                  </select>
                </div>
              ))}
            </div>
          )}
        </div>
      )}

      {tab === 'bulk' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#18181B]">{dict.sellerCsvTitle}</h2>
            </div>
            <p className="text-xs text-[#52525B]">
              {dict.sellerCsvDesc}
            </p>

            <div className="flex flex-wrap gap-3">
              <label className="inline-flex items-center gap-2 px-4 py-2 bg-[#18181B] text-white text-xs font-semibold rounded-lg cursor-pointer hover:bg-[#27272A]">
                <Upload className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.sellerUploadCsvBtn}</span>
                <input type="file" accept=".csv,.xlsx,.xls" onChange={handleSpreadsheetUpload} className="sr-only" />
              </label>

              <button type="button" onClick={handleLoadSampleCsv} className="px-3.5 py-2 border border-[#E5E7EB] text-[#18181B] text-xs font-semibold rounded-lg hover:bg-[#F8F7F4]">
                {dict.sellerLoadSampleCsvBtn}
              </button>
            </div>

            <div>
              <label htmlFor="sd-csv-paste" className="block text-xs text-[#52525B] mb-1">{dict.sellerPasteCsvLabel}</label>
              <textarea
                id="sd-csv-paste"
                dir="ltr"
                rows={5}
                value={csvText}
                onChange={(e) => setCsvText(e.target.value)}
                placeholder="sku,name,brand,category,originCountry,priceUsd,stock..."
                className="w-full p-3 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]"
              />
              <button
                type="button"
                onClick={handleParseCsvText}
                disabled={!csvText.trim()}
                className="mt-2 px-4 py-2 bg-[#F8F7F4] border border-[#E6E0D6] text-[#18181B] text-xs font-semibold rounded-lg disabled:opacity-40"
              >
                {dict.sellerValidateCsvBtn}
              </button>
            </div>

            {importErrors.length > 0 && (
              <div className="p-3 bg-[#FEF2F2] border border-[#FECACA] rounded-lg text-xs text-[#991B1B] space-y-1">
                {importErrors.map((err) => <p key={err}>{err}</p>)}
              </div>
            )}

            {importPreview.length > 0 && (
              <div className="p-4 bg-[#F8F7F4] border border-[#E6E0D6] rounded-lg space-y-3">
                <p className="text-xs font-semibold text-[#18181B]">
                  {dict.sellerValidatedPrefix} {importPreview.length} {dict.sellerValidatedSuffix}
                </p>
                <ul className="text-xs text-[#52525B] space-y-1">
                  {importPreview.map((p) => (
                    <li key={p.id} className="font-mono-tabular">
                      <span dir="ltr">{p.sku}</span> — {p.name} (<span dir="ltr">${p.priceUsd}</span> · {dict.sellerStockShort} {p.stock})
                    </li>
                  ))}
                </ul>
                <button
                  type="button"
                  onClick={handleCommitImport}
                  className="px-4 py-2 bg-[#15803D] text-white text-xs font-semibold rounded-lg hover:bg-[#166534]"
                >
                  {dict.sellerCommitImportBtn}
                </button>
              </div>
            )}

            {importCommittedMsg && (
              <p className="text-xs text-[#15803D] font-semibold">{importCommittedMsg}</p>
            )}
          </div>

          <div className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Download className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#18181B]">{dict.sellerExportTitle}</h2>
            </div>
            <p className="text-xs text-[#52525B]">
              {dict.sellerExportDescPrefix} {products.length} {dict.sellerExportDescSuffix}
            </p>
            <div className="flex flex-wrap gap-3">
              <button
                type="button"
                onClick={handleDownloadCsv}
                className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]"
              >
                <Download className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.sellerExportCsvBtn}</span>
              </button>
              <button
                type="button"
                onClick={handleDownloadXlsx}
                className="inline-flex items-center gap-2 px-4 py-2.5 border border-[#E5E7EB] text-[#18181B] text-xs font-semibold rounded-lg hover:bg-[#F8F7F4]"
              >
                <FileSpreadsheet className="w-3.5 h-3.5" aria-hidden="true" />
                <span>{dict.sellerExportXlsxBtn}</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {tab === 'verification' && (
        <div className="grid lg:grid-cols-12 gap-8 items-start">
          <form onSubmit={handleSubmitVendorApp} className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <div className="flex items-center gap-2">
              <Building2 className="w-5 h-5 text-[#9A6B2F]" aria-hidden="true" />
              <h2 className="text-base font-semibold text-[#18181B]">{dict.sellerVerifTitle}</h2>
            </div>
            <p className="text-xs text-[#52525B]">
              {dict.sellerVerifDesc}
            </p>

            {vendorSubmittedMsg && (
              <div className="p-3 bg-[#ECFDF5] border border-[#BBF7D0] rounded-lg text-xs text-[#15803D]">
                {vendorSubmittedMsg}
              </div>
            )}

            <div>
              <label htmlFor="va-company" className="block text-xs text-[#52525B] mb-1">{dict.sellerCompanyLegalLabel}</label>
              <input id="va-company" required value={companyName} onChange={(e) => setCompanyName(e.target.value)} placeholder="Atlas Specialty Coffee Roasters SARL" className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]" />
            </div>

            <div className="grid sm:grid-cols-2 gap-3">
              <div>
                <label htmlFor="va-type" className="block text-xs text-[#52525B] mb-1">{dict.sellerPartnerRoleLabel}</label>
                <select id="va-type" value={vendorType} onChange={(e) => setVendorType(e.target.value as VendorApplication['vendorType'])} className="w-full px-3 py-2 border border-[#E5E7EB] rounded-lg text-xs bg-white text-[#18181B]">
                  <option value="manufacturer">{dict.sellerRoleManufacturer}</option>
                  <option value="wholesaler">{dict.sellerRoleWholesaler}</option>
                  <option value="retail_seller">{dict.sellerRoleRetail}</option>
                </select>
              </div>
              <div>
                <label htmlFor="va-country" className="block text-xs text-[#52525B] mb-1">{dict.sellerCountryRegLabel}</label>
                <input id="va-country" required value={vendorCountry} onChange={(e) => setVendorCountry(e.target.value)} className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs text-[#18181B]" />
              </div>
            </div>

            <div>
              <label htmlFor="va-reg" className="block text-xs text-[#52525B] mb-1">{dict.sellerTaxRegLabel}</label>
              <input id="va-reg" dir="ltr" required value={registrationNumber} onChange={(e) => setRegistrationNumber(e.target.value)} placeholder="RC-CAS-409281" className="w-full px-3 py-2 bg-white border border-[#E5E7EB] rounded-lg text-xs font-mono-tabular text-[#18181B]" />
            </div>

            <button type="submit" className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#18181B] text-white text-xs font-semibold rounded-lg hover:bg-[#27272A]">
              <ShieldCheck className="w-4 h-4" aria-hidden="true" />
              <span>{dict.sellerSubmitVerifReqBtn}</span>
            </button>
          </form>

          <div className="lg:col-span-6 bg-white border border-[#E5E7EB] rounded-xl p-6 space-y-4">
            <h2 className="text-base font-semibold text-[#18181B]">
              {dict.sellerSubmittedAppsTitle} ({vendorApplications.length})
            </h2>
            {vendorApplications.length === 0 ? (
              <p className="text-xs text-[#52525B]">{dict.sellerNoAppsYet}</p>
            ) : (
              <div className="space-y-3">
                {vendorApplications.map((app) => (
                  <div key={app.id} className="p-4 border border-[#E5E7EB] rounded-lg flex items-center justify-between gap-3">
                    <div>
                      <p className="text-xs font-semibold text-[#18181B]">{app.companyName}</p>
                      <p className="text-[11px] text-[#52525B]">
                        {translateVendorType(app.vendorType, dict)} · {translateCountry(app.country, locale)} · <span dir="ltr">{app.registrationNumber}</span>
                      </p>
                    </div>
                    <span className="text-xs font-semibold uppercase tracking-wider text-[#9A6B2F]">
                      {translateVendorStatus(app.status, dict)}
                    </span>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
