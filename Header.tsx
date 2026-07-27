import { Order, OrderStatus } from '../types/order';
import { getStoredOrders, saveStoredOrders, addStoredOrder } from './storage';

export function generateOrderId(): string {
  const today = new Date();
  const year = today.getFullYear();
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  const datePrefix = `${year}${month}${day}`;

  const existingOrders = getStoredOrders();
  const todayOrders = existingOrders.filter((o) => o.id.startsWith(`MJG-${datePrefix}`));

  let maxSeq = 0;
  for (const o of todayOrders) {
    const parts = o.id.split('-');
    if (parts.length >= 3) {
      const seqNum = parseInt(parts[2], 10);
      if (!isNaN(seqNum) && seqNum > maxSeq) {
        maxSeq = seqNum;
      }
    }
  }

  let nextSeq = maxSeq + 1;
  let newId = `MJG-${datePrefix}-${String(nextSeq).padStart(3, '0')}`;

  while (existingOrders.some((o) => o.id === newId)) {
    nextSeq++;
    newId = `MJG-${datePrefix}-${String(nextSeq).padStart(3, '0')}`;
  }

  return newId;
}

export function createOrder(orderData: Omit<Order, 'id' | 'createdAt'>): Order {
  const newOrder: Order = {
    ...orderData,
    id: generateOrderId(),
    createdAt: new Date().toISOString(),
  };

  addStoredOrder(newOrder);
  return newOrder;
}

export function getOrderById(orderId: string): Order | undefined {
  const orders = getStoredOrders();
  return orders.find((o) => o.id.trim().toUpperCase() === orderId.trim().toUpperCase());
}

export function getOrdersByPhoneLast4(phoneLast4: string): Order[] {
  const orders = getStoredOrders();
  const digitsOnly = phoneLast4.replace(/\D/g, '');
  if (digitsOnly.length < 4) return [];

  return orders.filter((o) => {
    const cleanPhone = o.customer.phone.replace(/\D/g, '');
    return cleanPhone.endsWith(digitsOnly);
  });
}

export function updateOrderStatus(orderId: string, status: OrderStatus): boolean {
  const orders = getStoredOrders();
  const index = orders.findIndex((o) => o.id === orderId);
  if (index === -1) return false;

  orders[index].status = status;
  saveStoredOrders(orders);
  return true;
}
