import { Coupon } from '../types/coupon';

export const INITIAL_COUPONS: Coupon[] = [
  {
    code: 'MUJIGAE1000',
    name: '무지개 오픈 1,000원 할인쿠폰',
    description: '전 메뉴 주문 시 1,000원 즉시 할인',
    discountType: 'fixed',
    discountValue: 1000,
    minOrderPrice: 10000,
    applicableOrderType: 'all',
  },
  {
    code: 'PICKUP2000',
    name: '픽업 전용 2,000원 할인쿠폰',
    description: '매장 픽업 주문 시 2,000원 특별 할인',
    discountType: 'fixed',
    discountValue: 2000,
    minOrderPrice: 15000,
    applicableOrderType: 'pickup',
  },
  {
    code: 'WELCOME10',
    name: '첫 주문 10% 감사 할인',
    description: '첫 주문 고객 10% 할인 (최대 3,000원)',
    discountType: 'percent',
    discountValue: 10,
    minOrderPrice: 12000,
    applicableOrderType: 'all',
  },
];
