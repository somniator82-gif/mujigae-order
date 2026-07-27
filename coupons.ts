import { CartItem } from './cart';

export type OrderStatus = 'received' | 'confirmed' | 'cooking' | 'ready' | 'completed' | 'cancelled';

export type OrderType = 'pickup' | 'delivery';

export type PaymentMethod = 
  | 'store_card'        // 매장 카드결제
  | 'delivery_card'     // 만나서 카드결제
  | 'bank_transfer'     // 계좌이체
  | 'online_pending';   // 온라인 결제 (준비 중)

export interface CustomerInfo {
  name: string;
  phone: string;
}

export interface PickupInfo {
  date: string;       // YYYY-MM-DD
  time: string;       // HH:mm
  specialNote?: string;
  location: string;   // e.g. "무지개 온천천카페거리점 카운터"
}

export interface DeliveryInfo {
  zipcode?: string;
  address: string;
  detailAddress: string;
  entranceMethod?: string; // 공동현관 출입방법
  deliveryNote?: string;
}

export interface Order {
  id: string; // MJG-YYYYMMDD-001
  createdAt: string; // ISO String
  type: OrderType;
  status: OrderStatus;
  customer: CustomerInfo;
  pickupInfo?: PickupInfo;
  deliveryInfo?: DeliveryInfo;
  items: CartItem[];
  itemsPrice: number;
  deliveryFee: number;
  discountPrice: number;
  couponCode?: string;
  totalPrice: number;
  paymentMethod: PaymentMethod;
  paymentStatus: 'pending' | 'paid' | 'cancelled';
  estimatedPrepTimeMinutes: number;
}
