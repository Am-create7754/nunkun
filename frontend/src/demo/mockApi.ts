import type { AxiosResponse, InternalAxiosRequestConfig } from 'axios';
import { demoProducts, DEMO_COUPON } from './mockData';

// In-browser stand-in for the Express API, used by the prototype build.
// State lives in localStorage so favourites and orders survive a refresh.

const read = <T,>(key: string, fallback: T): T => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};
const write = (key: string, value: unknown) => {
  try { localStorage.setItem(key, JSON.stringify(value)); } catch { /* private mode */ }
};

const hoursAgo = (h: number) => new Date(Date.now() - h * 3600_000).toISOString();

// A past order and one in the oven, so Account and Track Order have something to show
const seedOrders = () => [
  {
    _id: 'NK2049',
    createdAt: hoursAgo(1),
    totalPrice: 860,
    status: 'Baking',
    paymentMethod: 'UPI',
    orderItems: [
      { name: 'Almond Croissant', quantity: 2, price: 280, image: '/images/croissants.jpg', product: 'demo-croissant' },
      { name: 'Ceremonial Matcha Latte', quantity: 1, price: 320, image: '/images/polaroid-1.jpg', product: 'demo-matcha' },
    ],
  },
  {
    _id: 'NK1987',
    createdAt: hoursAgo(24 * 6),
    totalPrice: 680,
    status: 'Delivered',
    paymentMethod: 'COD',
    orderItems: [
      { name: 'Country Sourdough', quantity: 1, price: 380, image: '/images/sourdough.jpg', product: 'demo-sourdough' },
      { name: 'Sea Salt Fudge Brownie', quantity: 1, price: 250, image: '/images/brownies.jpg', product: 'demo-brownie' },
    ],
  },
];

const getOrders = () => read<any[]>('demo_orders', seedOrders());
const getFavorites = () => read<string[]>('demo_favorites', ['demo-sourdough', 'demo-brownie']);

const cakePrice = ({ tiers, shape, flavor, toppings = [] }: any) => {
  const tierPrice: Record<number, number> = { 1: 1200, 2: 2000, 3: 3500 };
  const shapePrice: Record<string, number> = { Square: 200, Heart: 300 };
  const flavorPrice: Record<string, number> = {
    'Pistachio Rose': 400, Matcha: 400, 'Coffee Caramel': 300, 'Dark Chocolate': 200, 'Red Velvet': 200,
  };
  return (tierPrice[tiers] || 1200) + (shapePrice[shape] || 0) + (flavorPrice[flavor] || 0) + toppings.length * 150;
};

class MockError extends Error {
  response: { status: number; data: { message: string } };
  isAxiosError = true;
  constructor(status: number, message: string) {
    super(message);
    this.response = { status, data: { message } };
  }
}

const handle = (method: string, path: string, query: URLSearchParams, body: any): [number, any] => {
  const userName = localStorage.getItem('userName') || 'Guest';

  if (path.startsWith('/auth/')) {
    if (path === '/auth/me') {
      return [200, { _id: 'demo-user', name: userName, email: 'guest@nunkun.demo', points: 240, favorites: getFavorites() }];
    }
    // login / register / google all succeed in the prototype
    const name = body?.name || (body?.email ? String(body.email).split('@')[0] : 'Guest');
    return [200, { _id: 'demo-user', name, email: body?.email || 'guest@nunkun.demo', token: 'demo-token' }];
  }

  if (path === '/products' && method === 'get') {
    const keyword = (query.get('keyword') || '').toLowerCase();
    const products = demoProducts.filter(p => p.name.toLowerCase().includes(keyword));
    return [200, { products, page: 1, pages: 1 }];
  }
  if (/^\/products\/[^/]+\/reviews$/.test(path)) return [201, { message: 'Review added' }];

  if (path === '/users/favorites') {
    if (method === 'get') return [200, demoProducts.filter(p => getFavorites().includes(p._id))];
    const favs = getFavorites();
    const next = favs.includes(body.productId) ? favs.filter(id => id !== body.productId) : [...favs, body.productId];
    write('demo_favorites', next);
    return [200, { favorites: next }];
  }

  if (path === '/coupons/validate') {
    if (String(body?.code || '').trim().toUpperCase() === DEMO_COUPON.code) return [200, DEMO_COUPON];
    throw new MockError(400, `Invalid coupon. Try ${DEMO_COUPON.code} in this preview.`);
  }

  if (path === '/custom-cakes' && method === 'post') {
    return [201, { _id: `cake${Date.now()}`, ...body, price: cakePrice(body) }];
  }

  if (path === '/orders/user') return [200, getOrders()];
  if (path === '/orders/verify-payment') return [200, { message: 'Payment verified successfully' }];
  if (path === '/orders' && method === 'post') {
    const items = (body.orderItems || []).map((i: any) => ({ ...i, product: i.product }));
    const order = {
      _id: `NK${Math.floor(2100 + Math.random() * 7000)}`,
      createdAt: new Date().toISOString(),
      totalPrice: body.totalPrice,
      status: 'Baking',
      paymentMethod: body.paymentMethod,
      deliveryDate: body.deliveryDate,
      orderItems: items,
    };
    write('demo_orders', [order, ...getOrders()]);
    // No razorpayOrder: checkout skips the payment popup in the prototype
    return [201, order];
  }

  throw new MockError(404, 'Not available in the prototype');
};

export const mockAdapter = async (config: InternalAxiosRequestConfig): Promise<AxiosResponse> => {
  const url = new URL(config.url || '/', 'http://demo.local');
  const body = typeof config.data === 'string' ? JSON.parse(config.data || '{}') : config.data;
  await new Promise(r => setTimeout(r, 250)); // feel like a real network call
  const [status, data] = handle((config.method || 'get').toLowerCase(), url.pathname, url.searchParams, body);
  return { data, status, statusText: 'OK', headers: {}, config };
};
