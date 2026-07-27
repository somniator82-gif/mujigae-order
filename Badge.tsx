import { CartItem } from '../types/cart';
import { Order } from '../types/order';
import { MenuItem } from '../types/menu';
import { INITIAL_MENU_ITEMS } from '../data/menu';

const CART_KEY = 'mujigae_cart_v1';
const ORDERS_KEY = 'mujigae_orders_v1';
const ADMIN_MENU_KEY = 'mujigae_admin_menu_v1';

// Seed demo initial order so order lookup works immediately
const INITIAL_DEMO_ORDERS: Order[] = [
  {
    id: 'MJG-20260727-001',
    createdAt: new Date(Date.now() - 35 * 60 * 1000).toISOString(),
    type: 'pickup',
    status: 'cooking',
    customer: {
      name: '김온천',
      phone: '010-3277-1234',
    },
    pickupInfo: {
      date: '2026-07-27',
      time: '12:30',
      location: '무지개 온천천카페거리점 카운터',
      specialNote: '버거 피클 빼주세요.',
    },
    items: [
      {
        id: 'cart_demo_1',
        menuItem: INITIAL_MENU_ITEMS[1], // 도쿄버거
        quantity: 1,
        selectedOptions: [
          {
            groupId: 'burger_set',
            groupName: '세트 선택',
            selectedOptions: [{ id: 'set_fries_drink', name: '감자튀김 · 음료 세트 (+4,500원)', price: 4500 }],
          },
          {
            groupId: 'drink_choice',
            groupName: '음료 선택',
            selectedOptions: [{ id: 'drink_zero', name: '제로콜라', price: 0 }],
          },
        ],
        unitPrice: 15500,
        totalPrice: 15500,
      },
      {
        id: 'cart_demo_2',
        menuItem: INITIAL_MENU_ITEMS[7], // 피넛 치킨 크림 파스타
        quantity: 1,
        selectedOptions: [
          {
            groupId: 'pasta_spiciness',
            groupName: '맵기 선택',
            selectedOptions: [{ id: 'spicy_normal', name: '기본 맵기', price: 0 }],
          },
        ],
        unitPrice: 13000,
        totalPrice: 13000,
      },
    ],
    itemsPrice: 28500,
    deliveryFee: 0,
    discountPrice: 2000,
    couponCode: 'PICKUP2000',
    totalPrice: 26500,
    paymentMethod: 'store_card',
    paymentStatus: 'pending',
    estimatedPrepTimeMinutes: 15,
  },
  {
    id: 'MJG-20260727-002',
    createdAt: new Date(Date.now() - 10 * 60 * 1000).toISOString(),
    type: 'delivery',
    status: 'received',
    customer: {
      name: '박부산',
      phone: '010-8888-5678',
    },
    deliveryInfo: {
      zipcode: '47712',
      address: '부산 동래구 안락동 420-1',
      detailAddress: '101동 502호',
      entranceMethod: '공동현관 1234#',
      deliveryNote: '문 앞에 놓고 벨 눌러주세요.',
    },
    items: [
      {
        id: 'cart_demo_3',
        menuItem: INITIAL_MENU_ITEMS[0], // 치즈폭포 버거
        quantity: 1,
        selectedOptions: [
          {
            groupId: 'burger_set',
            groupName: '세트 선택',
            selectedOptions: [{ id: 'set_none', name: '단품', price: 0 }],
          },
        ],
        unitPrice: 13500,
        totalPrice: 13500,
      },
    ],
    itemsPrice: 13500,
    deliveryFee: 3000,
    discountPrice: 1000,
    couponCode: 'MUJIGAE1000',
    totalPrice: 15500,
    paymentMethod: 'delivery_card',
    paymentStatus: 'pending',
    estimatedPrepTimeMinutes: 20,
  },
];

// CART STORAGE
export function getStoredCart(): CartItem[] {
  try {
    const data = localStorage.getItem(CART_KEY);
    return data ? JSON.parse(data) : [];
  } catch (e) {
    console.error('Failed to load cart from localStorage', e);
    return [];
  }
}

export function saveStoredCart(items: CartItem[]): void {
  try {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save cart to localStorage', e);
  }
}

export function clearStoredCart(): void {
  try {
    localStorage.removeItem(CART_KEY);
  } catch (e) {
    console.error('Failed to clear cart', e);
  }
}

// ORDERS STORAGE
export function getStoredOrders(): Order[] {
  try {
    const data = localStorage.getItem(ORDERS_KEY);
    if (!data) {
      localStorage.setItem(ORDERS_KEY, JSON.stringify(INITIAL_DEMO_ORDERS));
      return INITIAL_DEMO_ORDERS;
    }
    return JSON.parse(data);
  } catch (e) {
    console.error('Failed to load orders from localStorage', e);
    return INITIAL_DEMO_ORDERS;
  }
}

export function saveStoredOrders(orders: Order[]): void {
  try {
    localStorage.setItem(ORDERS_KEY, JSON.stringify(orders));
  } catch (e) {
    console.error('Failed to save orders', e);
  }
}

export function addStoredOrder(order: Order): void {
  const current = getStoredOrders();
  const updated = [order, ...current];
  saveStoredOrders(updated);
}

// ADMIN MENU SOLD OUT & OVERRIDES STORAGE
export function getStoredMenuItems(): MenuItem[] {
  try {
    const data = localStorage.getItem(ADMIN_MENU_KEY);
    return data ? JSON.parse(data) : INITIAL_MENU_ITEMS;
  } catch (e) {
    return INITIAL_MENU_ITEMS;
  }
}

export function saveStoredMenuItems(items: MenuItem[]): void {
  try {
    localStorage.setItem(ADMIN_MENU_KEY, JSON.stringify(items));
  } catch (e) {
    console.error('Failed to save menu items', e);
  }
}
