import { create } from 'zustand';

export const useCartStore = create((set, get) => ({
  items: [],
  wishlist: [],

  addToCart: (product, selectedColor = null) => {
    const items = get().items;
    const existing = items.find(
      (i) => i.id === product.id && i.selectedColor === selectedColor
    );
    if (existing) {
      set({
        items: items.map((i) =>
          i.id === product.id && i.selectedColor === selectedColor
            ? { ...i, quantity: i.quantity + 1 }
            : i
        ),
      });
    } else {
      set({ items: [...items, { ...product, quantity: 1, selectedColor }] });
    }
  },

  removeFromCart: (id, selectedColor) => {
    set({
      items: get().items.filter(
        (i) => !(i.id === id && i.selectedColor === selectedColor)
      ),
    });
  },

  updateQuantity: (id, selectedColor, qty) => {
    if (qty < 1) {
      get().removeFromCart(id, selectedColor);
      return;
    }
    set({
      items: get().items.map((i) =>
        i.id === id && i.selectedColor === selectedColor
          ? { ...i, quantity: qty }
          : i
      ),
    });
  },

  clearCart: () => set({ items: [] }),

  toggleWishlist: (product) => {
    const wishlist = get().wishlist;
    const exists = wishlist.find((p) => p.id === product.id);
    if (exists) {
      set({ wishlist: wishlist.filter((p) => p.id !== product.id) });
    } else {
      set({ wishlist: [...wishlist, product] });
    }
  },

  isInWishlist: (id) => get().wishlist.some((p) => p.id === id),

  getTotalItems: () => get().items.reduce((acc, i) => acc + i.quantity, 0),

  getTotalPrice: () =>
    get().items.reduce((acc, i) => acc + i.price * i.quantity, 0),
}));
