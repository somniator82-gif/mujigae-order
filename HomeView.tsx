/**
 * Portone (formerly Iamport) Payment Interface Adapter
 * 
 * Future integration guide:
 * 1. Add Portone SDK script to index.html
 * 2. Set PORTONE_STORE_ID in environment variables
 * 3. Call PortOne.requestPayment(paymentConfig)
 */

export interface PortonePaymentRequest {
  storeId: string;
  channelKey: string;
  paymentId: string;
  orderName: string;
  totalAmount: number;
  currency: 'CURRENCY_KRW';
  payMethod: 'CARD' | 'TRANSFER' | 'EASY_PAY';
}

export const PortonePaymentService = {
  isAvailable(): boolean {
    return false; // Disabled in demo MVP mode
  },

  async requestPayment(_request: PortonePaymentRequest): Promise<void> {
    throw new Error('온라인 결제 서비스 준비 중입니다. 매장 현장결제 또는 계좌이체를 이용해 주세요.');
  },
};
