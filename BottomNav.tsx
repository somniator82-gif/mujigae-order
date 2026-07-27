/**
 * Supabase Data Adapter Framework
 * 
 * This service provides the abstraction layer for database operations.
 * Currently backed by localStorage for local development and zero-config deployment.
 * To connect Supabase:
 * 1. npm install @supabase/supabase-js
 * 2. Define NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY in .env
 * 3. Replace local storage calls inside these adapter methods with supabase client queries.
 * 
 * Recommended Supabase Schema DDL:
 * 
 * -- Menus
 * CREATE TABLE public.menus (
 *   id TEXT PRIMARY KEY,
 *   name TEXT NOT NULL,
 *   english_name TEXT,
 *   category TEXT NOT NULL,
 *   price INTEGER NOT NULL,
 *   description TEXT,
 *   image TEXT,
 *   is_popular BOOLEAN DEFAULT false,
 *   is_new BOOLEAN DEFAULT false,
 *   is_sold_out BOOLEAN DEFAULT false,
 *   preparation_time INTEGER DEFAULT 15,
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
 * );
 * 
 * -- Orders
 * CREATE TABLE public.orders (
 *   id TEXT PRIMARY KEY,
 *   type TEXT NOT NULL, -- 'pickup' | 'delivery'
 *   status TEXT NOT NULL, -- 'received' | 'confirmed' | 'cooking' | 'ready' | 'completed' | 'cancelled'
 *   customer_name TEXT NOT NULL,
 *   customer_phone TEXT NOT NULL,
 *   pickup_info JSONB,
 *   delivery_info JSONB,
 *   items_price INTEGER NOT NULL,
 *   delivery_fee INTEGER DEFAULT 0,
 *   discount_price INTEGER DEFAULT 0,
 *   coupon_code TEXT,
 *   total_price INTEGER NOT NULL,
 *   payment_method TEXT NOT NULL,
 *   payment_status TEXT DEFAULT 'pending',
 *   created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
 * );
 * 
 * -- Order Items
 * CREATE TABLE public.order_items (
 *   id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
 *   order_id TEXT REFERENCES public.orders(id) ON DELETE CASCADE,
 *   menu_id TEXT REFERENCES public.menus(id),
 *   quantity INTEGER NOT NULL,
 *   unit_price INTEGER NOT NULL,
 *   total_price INTEGER NOT NULL,
 *   selected_options JSONB,
 *   special_request TEXT
 * );
 */

import { MenuItem } from '../types/menu';
import { Order, OrderStatus } from '../types/order';
import { getStoredMenuItems, saveStoredMenuItems, getStoredOrders, addStoredOrder, saveStoredOrders } from './storage';

export const SupabaseAdapter = {
  // Menus
  async getMenus(): Promise<MenuItem[]> {
    return getStoredMenuItems();
  },

  async updateMenuSoldOut(menuId: string, isSoldOut: boolean): Promise<boolean> {
    const items = getStoredMenuItems();
    const idx = items.findIndex((item) => item.id === menuId);
    if (idx !== -1) {
      items[idx].isSoldOut = isSoldOut;
      saveStoredMenuItems(items);
      return true;
    }
    return false;
  },

  // Orders
  async createOrder(orderData: Order): Promise<Order> {
    addStoredOrder(orderData);
    return orderData;
  },

  async getOrderById(orderId: string): Promise<Order | null> {
    const orders = getStoredOrders();
    const found = orders.find((o) => o.id.trim().toUpperCase() === orderId.trim().toUpperCase());
    return found || null;
  },

  async getOrdersByPhoneLast4(phoneLast4: string): Promise<Order[]> {
    const orders = getStoredOrders();
    const digits = phoneLast4.replace(/\D/g, '');
    if (digits.length < 4) return [];
    return orders.filter((o) => o.customer.phone.replace(/\D/g, '').endsWith(digits));
  },

  async getAllOrders(): Promise<Order[]> {
    return getStoredOrders();
  },

  async updateOrderStatus(orderId: string, status: OrderStatus): Promise<boolean> {
    const orders = getStoredOrders();
    const idx = orders.findIndex((o) => o.id === orderId);
    if (idx !== -1) {
      orders[idx].status = status;
      saveStoredOrders(orders);
      return true;
    }
    return false;
  },
};
