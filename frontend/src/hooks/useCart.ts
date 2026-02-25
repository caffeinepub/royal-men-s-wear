import { createContext, useContext, useState, useEffect, ReactNode, createElement } from 'react';

export interface CartCustomizations {
  spiceLevel?: string;
  portionSize?: string;
}

export interface CartItem {
  id: number;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
  customizations?: CartCustomizations;
}

interface CartContextType {
  items: CartItem[];
  addItem: (item: Omit<CartItem, 'quantity'> & { quantity?: number }) => void;
  updateQuantity: (id: number, customizations: CartCustomizations | undefined, quantity: number) => void;
  removeItem: (id: number, customizations?: CartCustomizations) => void;
  clearCart: () => void;
  totalItems: number;
  subtotal: number;
  deliveryFee: number;
  total: number;
}

const CartContext = createContext<CartContextType | null>(null);

const CART_KEY = 'quickbite_cart';

function itemKey(id: number, customizations?: CartCustomizations): string {
  return `${id}-${JSON.stringify(customizations ?? {})}`;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const stored = localStorage.getItem(CART_KEY);
      return stored ? JSON.parse(stored) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    localStorage.setItem(CART_KEY, JSON.stringify(items));
  }, [items]);

  const addItem = (newItem: Omit<CartItem, 'quantity'> & { quantity?: number }) => {
    setItems(prev => {
      const key = itemKey(newItem.id, newItem.customizations);
      const existing = prev.find(i => itemKey(i.id, i.customizations) === key);
      if (existing) {
        return prev.map(i =>
          itemKey(i.id, i.customizations) === key
            ? { ...i, quantity: i.quantity + (newItem.quantity ?? 1) }
            : i
        );
      }
      return [...prev, { ...newItem, quantity: newItem.quantity ?? 1 }];
    });
  };

  const updateQuantity = (id: number, customizations: CartCustomizations | undefined, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id, customizations);
      return;
    }
    setItems(prev =>
      prev.map(i =>
        itemKey(i.id, i.customizations) === itemKey(id, customizations)
          ? { ...i, quantity }
          : i
      )
    );
  };

  const removeItem = (id: number, customizations?: CartCustomizations) => {
    setItems(prev => prev.filter(i => itemKey(i.id, i.customizations) !== itemKey(id, customizations)));
  };

  const clearCart = () => setItems([]);

  const totalItems = items.reduce((sum, i) => sum + i.quantity, 0);
  const subtotal = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  const deliveryFee = subtotal === 0 ? 0 : subtotal >= 30 ? 0 : 5;
  const total = subtotal + deliveryFee;

  return createElement(CartContext.Provider, {
    value: { items, addItem, updateQuantity, removeItem, clearCart, totalItems, subtotal, deliveryFee, total },
    children,
  });
}

export function useCart(): CartContextType {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used within CartProvider');
  return ctx;
}
