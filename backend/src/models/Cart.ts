import { supabase } from '../lib/supabase/client';

export interface CartItem {
  id: string;
  session_id: string;
  product_id: string;
  quantity: number;
  size: string;
  created_at: string;
  updated_at: string;
}

export const CartModel = {
  async findBySessionId(sessionId: string): Promise<CartItem[]> {
    const { data, error } = await supabase
      .from('cart_items')
      .select('*')
      .eq('session_id', sessionId)
      .order('created_at', { ascending: true });

    if (error) throw error;
    return data || [];
  },

  async addItem(
    sessionId: string,
    productId: string,
    quantity: number,
    size: string
  ): Promise<CartItem> {
    // Check if item already exists in cart
    const { data: existingItem } = await supabase
      .from('cart_items')
      .select('*')
      .eq('session_id', sessionId)
      .eq('product_id', productId)
      .eq('size', size)
      .single();

    if (existingItem) {
      // Update quantity if item exists
      return this.updateItem(
        existingItem.id,
        existingItem.quantity + quantity
      );
    }

    // Add new item
    const { data, error } = await supabase
      .from('cart_items')
      .insert([
        {
          session_id: sessionId,
          product_id: productId,
          quantity,
          size,
        },
      ])
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async updateItem(
    itemId: string,
    quantity: number
  ): Promise<CartItem> {
    if (quantity <= 0) {
      await this.removeItem(itemId);
      throw new Error('Item removed from cart');
    }

    const { data, error } = await supabase
      .from('cart_items')
      .update({ quantity })
      .eq('id', itemId)
      .select()
      .single();

    if (error) throw error;
    return data;
  },

  async removeItem(itemId: string): Promise<boolean> {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('id', itemId);

    return !error;
  },

  async clearCart(sessionId: string): Promise<boolean> {
    const { error } = await supabase
      .from('cart_items')
      .delete()
      .eq('session_id', sessionId);

    return !error;
  },

  async getCartWithProducts(sessionId: string) {
    const { data, error } = await supabase
      .from('cart_items')
      .select(
        `
        id,
        quantity,
        size,
        products (
          id,
          title,
          price,
          compare_at_price,
          images
        )
      `
      )
      .eq('session_id', sessionId);

    if (error) throw error;
    return data || [];
  },
};
