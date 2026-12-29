export type ActiveRoute =
  | 'home'
  | 'catalog'
  | 'product'
  | 'brands'
  | 'origins'
  | 'beverage-directory'
  | 'compare'
  | 'wishlist'
  | 'checkout'
  | 'orders'
  | 'seller'
  | 'admin'
  | 'about'
  | 'contact'
  | 'privacy-policy'
  | 'terms'
  | 'disclaimer'
  | 'blog'
  | 'hani-mohamed';

export interface ParsedLocationState {
  route: ActiveRoute;
  productId: string | null;
  blogSlug: string | null;
}

const STATIC_PATH_ROUTE_MAP: Record<string, ActiveRoute> = {
  '/about': 'about',
  '/contact': 'contact',
  '/privacy-policy': 'privacy-policy',
  '/terms': 'terms',
  '/disclaimer': 'disclaimer',
  '/blog': 'blog',
  '/hani-mohamed': 'hani-mohamed',
};

const VIEW_PARAM_ROUTE_MAP: Record<string, ActiveRoute> = {
  catalog: 'catalog',
  wholesale: 'catalog',
  brands: 'brands',
  origins: 'origins',
  'beverage-directory': 'beverage-directory',
  compare: 'compare',
  wishlist: 'wishlist',
  checkout: 'checkout',
  orders: 'orders',
  seller: 'seller',
  admin: 'admin',
  'hani-mohamed': 'hani-mohamed',
};

export function normalizePathname(pathname: string): string {
  const cleaned = pathname.trim().replace(/\/+$/, '');
  return cleaned === '' ? '/' : cleaned.toLowerCase();
}

export function parseLocationState(pathname: string, search: string): ParsedLocationState {
  const normPath = normalizePathname(pathname);
  const params = new URLSearchParams(search);
  const productParam = params.get('product');
  const viewParam = params.get('view')?.trim().toLowerCase() ?? '';

  if (normPath === '/blog') {
    return { route: 'blog', productId: null, blogSlug: null };
  }
  if (normPath.startsWith('/blog/')) {
    const slug = normPath.slice('/blog/'.length).replace(/\/+$/, '').trim();
    return {
      route: 'blog',
      productId: null,
      blogSlug: slug.length > 0 ? slug : null,
    };
  }

  const staticRoute = STATIC_PATH_ROUTE_MAP[normPath];
  if (staticRoute) {
    return { route: staticRoute, productId: null, blogSlug: null };
  }

  if (productParam) {
    return { route: 'product', productId: productParam, blogSlug: null };
  }

  const mappedView = VIEW_PARAM_ROUTE_MAP[viewParam];
  if (mappedView) {
    return { route: mappedView, productId: null, blogSlug: null };
  }

  return { route: 'home', productId: null, blogSlug: null };
}

export function buildPathForRoute(
  route: ActiveRoute,
  opts?: { productId?: string | null; blogSlug?: string | null; wholesaleOnly?: boolean }
): string {
  switch (route) {
    case 'about':
      return '/about';
    case 'contact':
      return '/contact';
    case 'privacy-policy':
      return '/privacy-policy';
    case 'terms':
      return '/terms';
    case 'disclaimer':
      return '/disclaimer';
    case 'blog':
      return opts?.blogSlug ? `/blog/${opts.blogSlug}` : '/blog';
    case 'hani-mohamed':
      return '/hani-mohamed';
    case 'product':
      return opts?.productId ? `/?product=${encodeURIComponent(opts.productId)}` : '/?view=catalog';
    case 'catalog':
      return opts?.wholesaleOnly ? '/?view=wholesale' : '/?view=catalog';
    case 'brands':
      return '/?view=brands';
    case 'origins':
      return '/?view=origins';
    case 'beverage-directory':
      return '/?view=beverage-directory';
    case 'compare':
      return '/?view=compare';
    case 'wishlist':
      return '/?view=wishlist';
    case 'checkout':
      return '/?view=checkout';
    case 'orders':
      return '/?view=orders';
    case 'seller':
      return '/?view=seller';
    case 'admin':
      return '/?view=admin';
    default:
      return '/';
  }
}
