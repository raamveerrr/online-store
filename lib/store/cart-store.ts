import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';

type CartItem = {
  id: string;
  productId: string;
  name: string;
  price: number;
  image: string;
  size: string;
  quantity: number;
  maxQuantity?: number;
};

type CartState = {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  removeItem: (id: string, size: string) => void;
  updateQuantity: (id: string, size: string, quantity: number) => void;
  clearCart: () => void;
  getItemCount: () => number;
  getTotalPrice: () => number;
};

// Create a custom storage object that handles SSR
const createServerStorage = () => {
  if (typeof window === 'undefined') {
    return {
      getItem: () => null,
      setItem: () => {},
      removeItem: () => {},
    };
  }
  return {
    getItem: (key: string) => localStorage.getItem(key),
    setItem: (key: string, value: string) => localStorage.setItem(key, value),
    removeItem: (key: string) => localStorage.removeItem(key),
  };
};

const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (item) =>
        set((state) => {
          console.log('addItem called with:', item);
          const itemQuantity = item.quantity ?? 1;
          const itemId = item.id || `${item.productId}-${item.size}`;
          
          // Find if item with same ID or (productId + size) exists
          const existingItemIndex = state.items.findIndex(
            (i) => (i.id === itemId || (i.productId === item.productId && i.size === item.size))
          );

          console.log('Existing item index:', existingItemIndex);
          console.log('Current items:', state.items);

          if (existingItemIndex > -1) {
            // Item exists, update quantity
            const newItems = [...state.items];
            const existingItem = newItems[existingItemIndex];
            const newQuantity = existingItem.quantity + itemQuantity;
            
            newItems[existingItemIndex] = {
              ...existingItem,
              ...item, // Update any changed fields
              quantity: existingItem.maxQuantity 
                ? Math.min(newQuantity, existingItem.maxQuantity) 
                : newQuantity
            };

            console.log('Updating existing item in cart:', newItems[existingItemIndex]);
            console.log('New cart state:', { items: newItems });
            return { items: newItems };
          }

          // New item
          const newItem = { ...item, id: itemId, quantity: itemQuantity };
          const updatedItems = [...state.items, newItem];
          console.log('Adding new item to cart:', newItem);
          console.log('New cart state:', { items: updatedItems });
          return {
            items: updatedItems,
          };
        }),

      removeItem: (id, size) =>
        set((state) => {
          console.log('removeItem called with:', id, size);
          return {
            items: state.items.filter(
              (item) => !(item.id === id && item.size === size)
            ),
          };
        }),

      updateQuantity: (id, size, quantity) =>
        set((state) => {
          console.log('updateQuantity called with:', id, size, quantity);
          const newItems = state.items.map((item) => {
            if (item.id === id && item.size === size) {
              const newQuantity = Math.max(1, quantity);
              return {
                ...item,
                quantity: item.maxQuantity 
                  ? Math.min(newQuantity, item.maxQuantity)
                  : newQuantity,
              };
            }
            return item;
          });
          return { items: newItems };
        }),

      clearCart: () => set({ items: [] }),
      
      getItemCount: () => 
        get().items.reduce((total, item) => total + item.quantity, 0),
        
      getTotalPrice: () =>
        get().items.reduce(
          (total, item) => total + item.price * item.quantity,
          0
        ),
    }),
    {
      name: 'cart-storage',
      storage: createJSONStorage(() => createServerStorage() as any), // Type assertion for now
    }
  )
);

export { useCartStore };
export default useCartStore;
