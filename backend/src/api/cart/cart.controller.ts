import { Request, Response } from 'express';
import { CartModel, CartItem } from '../../models/Cart';
import { validationResult } from 'express-validator';

const getSessionId = (req: Request): string => {
  // In a real app, you might get this from a session or JWT
  return req.cookies?.sessionId || req.headers['x-session-id'] as string || 'default-session';
};

export const getCart = async (req: Request, res: Response) => {
  try {
    const sessionId = getSessionId(req);
    const cartItems = await CartModel.getCartWithProducts(sessionId);
    
    // Calculate total
    const total = cartItems.reduce((sum: number, item: any) => {
      return sum + (item.products.price * item.quantity);
    }, 0);

    res.json({ items: cartItems, total });
  } catch (error) {
    console.error('Error fetching cart:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const addToCart = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const sessionId = getSessionId(req);
    const { productId, quantity = 1, size } = req.body;

    if (!productId || !size) {
      return res.status(400).json({ message: 'Product ID and size are required' });
    }

    const cartItem = await CartModel.addItem(
      sessionId,
      productId,
      parseInt(quantity, 10),
      size
    );

    const cartItems = await CartModel.getCartWithProducts(sessionId);
    res.status(201).json(cartItems);
  } catch (error: any) {
    console.error('Error adding to cart:', error);
    res.status(500).json({ 
      message: error.message || 'Server error',
      code: error.code
    });
  }
};

export const updateCartItem = async (req: Request, res: Response) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }

  try {
    const { quantity } = req.body;
    const { itemId } = req.params;

    if (isNaN(quantity) || quantity < 0) {
      return res.status(400).json({ message: 'Invalid quantity' });
    }

    await CartModel.updateItem(itemId, parseInt(quantity, 10));
    
    const sessionId = getSessionId(req);
    const cartItems = await CartModel.getCartWithProducts(sessionId);
    
    res.json(cartItems);
  } catch (error: any) {
    if (error.message === 'Item removed from cart') {
      const sessionId = getSessionId(req);
      const cartItems = await CartModel.getCartWithProducts(sessionId);
      return res.json(cartItems);
    }
    
    console.error('Error updating cart item:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const removeFromCart = async (req: Request, res: Response) => {
  try {
    const { itemId } = req.params;
    const success = await CartModel.removeItem(itemId);
    
    if (!success) {
      return res.status(404).json({ message: 'Item not found in cart' });
    }

    const sessionId = getSessionId(req);
    const cartItems = await CartModel.getCartWithProducts(sessionId);
    
    res.json(cartItems);
  } catch (error) {
    console.error('Error removing from cart:', error);
    res.status(500).json({ message: 'Server error' });
  }
};

export const clearCart = async (req: Request, res: Response) => {
  try {
    const sessionId = getSessionId(req);
    await CartModel.clearCart(sessionId);
    res.json({ message: 'Cart cleared successfully' });
  } catch (error) {
    console.error('Error clearing cart:', error);
    res.status(500).json({ message: 'Server error' });
  }
};
