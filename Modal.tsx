/**
 * Toss Payments Interface Adapter
 * 
 * Future integration guide:
 * 1. npm install @tosspayments/payment-sdk
 * 2. Set NEXT_PUBLIC_TOSS_CLIENT_KEY in environment variables
 * 3. Call loadTossPayments(clientKey).requestPayment('카드', paymentConfig)
 */

export interface TossPaymentRequest {
  amount: number;
  orderId: string;
  orderName: string;
  customerName: string;
  customerEmail?: string;
  successUrl: string;
  failUrl: string;
}

export const TossPaymentService = {
  isAvailable(): boolean {
    return false; // Disabled in demo MVP mode
  },

  async requestPayment(_request: TossPaymentRequest): Promise<void> {
    throw new Error('온라인 결제 서비스는 현재 오픈 준비 중입니다. 현장결제 또는 계좌이체를 이용해 주세요.');
  },
};
