import { useState } from "react";
import { CartContext } from "./cartContext";
import type { CartItem } from "@/types/cart";

export const CartProvider = ({ children }: { children: React.ReactNode }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [loading, setLoading] = useState(false);

  const addToCart = (item: CartItem) => {
    setLoading(true);
    setCartItems((prev) => {
      const existing = prev.find((p) => p.id === item.id);
      if (existing) {
        return prev.map((p) =>
          p.id === item.id ? { ...p, quantity: p.quantity + 1 } : p
        );
      }
      return [...prev, { ...item, quantity: 1 }];
    });
    setTimeout(() => setLoading(false), 500);
  };

  const updateQuantity = (id: number, quantity: number) => {
    setLoading(true);
    setCartItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity } : item))
    );
    setTimeout(() => setLoading(false), 500);
  };

  const removeItem = (id: number) => {
    setLoading(true);
    setCartItems((prev) => prev.filter((item) => item.id !== id));
    setTimeout(() => setLoading(false), 500);
  };

  return (
    <CartContext.Provider
      value={{ cartItems, addToCart, updateQuantity, removeItem, loading }}
    >
      {children}
    </CartContext.Provider>
  );
};
