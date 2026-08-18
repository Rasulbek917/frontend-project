import { create } from "zustand";

export interface Product {
  id: string;
  name: string;
  price: number;
  imageUrl?: string | null;
  categoryId: string;
  isAvailable: boolean;
}

interface CartState {
  quantities: Record<string, number>;
  products: Record<string, Product>;
  setQuantity: (product: Product, qty: number) => void;
  increment: (product: Product) => void;
  decrement: (product: Product) => void;
  clear: () => void;
  totalItems: () => number;
  totalPrice: () => number;
  asOrderItems: () => { productId: string; quantity: number }[];
}

export const useCartStore = create<CartState>((set, get) => ({
  quantities: {},
  products: {},

  setQuantity: (product, qty) =>
    set((state) => {
      const quantities = { ...state.quantities };
      const products = { ...state.products };
      if (qty <= 0) {
        delete quantities[product.id];
        delete products[product.id];
      } else {
        quantities[product.id] = qty;
        products[product.id] = product;
      }
      return { quantities, products };
    }),

  increment: (product) => get().setQuantity(product, (get().quantities[product.id] ?? 0) + 1),
  decrement: (product) => get().setQuantity(product, (get().quantities[product.id] ?? 0) - 1),

  clear: () => set({ quantities: {}, products: {} }),

  totalItems: () => Object.values(get().quantities).reduce((a, b) => a + b, 0),

  totalPrice: () =>
    Object.entries(get().quantities).reduce((sum, [id, qty]) => sum + (get().products[id]?.price ?? 0) * qty, 0),

  asOrderItems: () => Object.entries(get().quantities).map(([productId, quantity]) => ({ productId, quantity })),
}));
