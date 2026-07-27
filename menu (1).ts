import { MenuItem, MenuOption } from './menu';

export interface SelectedOptionGroup {
  groupId: string;
  groupName: string;
  selectedOptions: MenuOption[];
}

export interface CartItem {
  id: string; // unique cart item id generated from menu item id + options combination
  menuItem: MenuItem;
  quantity: number;
  selectedOptions: SelectedOptionGroup[];
  specialRequest?: string;
  unitPrice: number; // base price + selected options price
  totalPrice: number; // unitPrice * quantity
}

export interface CartState {
  items: CartItem[];
  couponCode?: string;
  discountAmount: number;
  orderType: 'pickup' | 'delivery';
}
