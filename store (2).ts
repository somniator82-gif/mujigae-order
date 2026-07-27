export interface Coupon {
  code: string;
  name: string;
  description: string;
  discountType: 'fixed' | 'percent';
  discountValue: number;
  minOrderPrice: number;
  applicableOrderType?: 'pickup' | 'delivery' | 'all';
}
