import { create } from 'zustand';
import { supabase } from '@/lib/supabase/client';
import { getSessionId } from '@/lib/utils/session';
import { CartItem, Product } from '@/types/cart';

interface CartState {
  items: CartItem[];
  isLoading: boolean;
  error: string | null;
  fetchCart: () => Promise<void>;
  addItem: (product: Product, size?: string) => Promise<void>;
  removeItem: (itemId: string) => Promise<void>;
  updateQuantity: (itemId: string, quantity: number) => Promise<void>;
  clearCart: () => Promise<void>;
  getTotalItems: () => number;
  getTotalPrice: () => number;
}

export const useCartStore = create<CartState>((set, get) => ({
  items: [],
  isLoading: false,
  error: null,

  fetchCart: async () => {
    set({ isLoading: true, error: null });
    try {
      const sessionId = getSessionId();
      const { data, error } = await supabase
        .from('cart_items')
        .select(`
          id,
          product_id,
          quantity,
          size,
          products (
            id,
            title,
            price,
            compare_at_price,
            images
          )
        `)
        .eq('session_id', sessionId);

      if (error) throw error;

      const items = data.map(item => ({
        ...item,
        product: item.products,
      }));

      set({ items, isLoading: false });
    } catch (error) {
      console.error('Error fetching cart:', error);
      set({ error: 'Failed to load cart', isLoading: false });
    }
  },

  addItem: async (product, size) => {
    const { items } = get();
    const sessionId = getSessionId();
    
    // Check if item with same product and size already exists
    const existingItem = items.find(
      item => item.product_id === product.id && item.size === size
    );

    try {
      if (existingItem) {
        // Update quantity if item exists
        await get().updateQuantity(existingItem.id, existingItem.quantity + 1);
      } else {
        // Add new item
        const { data, error } = await supabase
          .from('cart_items')
          .insert([
            {
              product_id: product.id,
              session_id: sessionId,
              quantity: 1,
              size,
            },
          ])
          .select()
          .single();

        if (error) throw error;

        // Add the new item to the local state with product details
        set(state => ({
          items: [
            ...state.items,
            {
              ...data,
              product: {
                id: product.id,
                title: product.title,
                price: product.price,
                compare_at_price: product.compare_at_price,
                image: product.images?.[0],
              },
            },
          ],
        }));
      }
    } catch (error) {
      console.error('Error adding item to cart:', error);
      throw new Error('Failed to add item to cart');
    }
  },

  removeItem: async (itemId: string) => {
    try {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('id', itemId);

      if (error) throw error;

      set(state => ({
        items: state.items.filter(item => item.id !== itemId),
      }));
    } catch (error) {
      console.error('Error removing item from cart:', error);
      throw new Error('Failed to remove item from cart');
    }
  },

  updateQuantity: async (itemId: string, quantity: number) => {
    if (quantity < 1) {
      await get().removeItem(itemId);
      return;
    }

    try {
      const { error } = await supabase
        .from('cart_items')
        .update({ quantity })
        .eq('id', itemId);

      if (error) throw error;

      set(state => ({
        items: state.items.map(item =>
          item.id === itemId ? { ...item, quantity } : item
        ),
      }));
    } catch (error) {
      console.error('Error updating item quantity:', error);
      throw new Error('Failed to update item quantity');
    }
  },

  clearCart: async () => {
    const sessionId = getSessionId();
    try {
      const { error } = await supabase
        .from('cart_items')
        .delete()
        .eq('session_id', sessionId);

      if (error) throw error;

      set({ items: [] });
    } catch (error) {
      console.error('Error clearing cart:', error);
      throw new Error('Failed to clear cart');
    }
  },

  getTotalItems: () => {
    return get().items.reduce((total, item) => total + item.quantity, 0);
  },

  getTotalPrice: () => {
    return get().items.reduce(
      (total, item) => total + item.product.price * item.quantity,
      0
    );
  },
}));
