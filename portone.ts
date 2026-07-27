import { CartItem } from '../types/cart';
import { Coupon } from '../types/coupon';
import { MenuItem } from '../types/menu';

export function calculateItemUnitPrice(
  menuItem: MenuItem,
  selectedOptionsGroups: { groupId: string; groupName: string; selectedOptions: { id: string; name: string; price: number }[] }[]
): number {
  let basePrice = menuItem.price;
  let optionsPrice = 0;

  selectedOptionsGroups.forEach((group) => {
    group.selectedOptions.forEach((opt) => {
      optionsPrice += opt.price;
    });
  });

  return basePrice + optionsPrice;
}

export function calculateCartTotals(
  items: CartItem[],
  appliedCoupon?: Coupon | null,
  orderType: 'pickup' | 'delivery' = 'pickup',
  baseDeliveryFee: number = 3000
) {
  const itemsPrice = items.reduce((sum, item) => sum + item.totalPrice, 0);
  
  let deliveryFee = 0;
  if (orderType === 'delivery' && items.length > 0) {
    deliveryFee = baseDeliveryFee;
  }

  let discountPrice = 0;
  if (appliedCoupon && itemsPrice >= appliedCoupon.minOrderPrice) {
    if (!appliedCoupon.applicableOrderType || appliedCoupon.applicableOrderType === 'all' || appliedCoupon.applicableOrderType === orderType) {
      if (appliedCoupon.discountType === 'fixed') {
        discountPrice = appliedCoupon.discountValue;
      } else if (appliedCoupon.discountType === 'percent') {
        discountPrice = Math.min(Math.floor((itemsPrice * appliedCoupon.discountValue) / 100), 3000);
      }
    }
  }

  const finalPrice = Math.max(0, itemsPrice + deliveryFee - discountPrice);

  return {
    itemsPrice,
    deliveryFee,
    discountPrice,
    finalPrice,
  };
}
