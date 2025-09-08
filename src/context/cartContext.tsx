import { createContext } from "react";
import type { CartItem } from "@/types/cart";

export interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: CartItem) => void;
  updateQuantity: (id: number, quantity: number) => void;
  removeItem: (id: number) => void;
  loading: boolean;
}

export const CartContext = createContext<CartContextType | undefined>(
  undefined
);
