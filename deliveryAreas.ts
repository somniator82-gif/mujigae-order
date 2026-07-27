export interface StoreInfo {
  name: string;
  branchName: string;
  address: string;
  phone: string;
  isOpen: boolean;
  businessHoursText: string;
  openTime: string; // e.g. "11:30"
  closeTime: string; // e.g. "21:00"
  lastOrderTime: string; // e.g. "20:30"
  notice: string;
  features: string[];
  naverMapUrl: string;
  defaultPrepTimeMinutes: number;
  deliveryMinOrderPrice: number;
  deliveryBaseFee: number;
}
