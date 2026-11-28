import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import { CartItem, Product, User } from '@/types';
import { CLIENT_PRODUCTS } from '@/lib/mockClientData';

export interface ToastMessage {
  id: string;
  type: 'success' | 'info' | 'warning' | 'error';
  title: string;
  description?: string;
}

interface CartState {
  items: CartItem[];
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isQuoteModalOpen: boolean;
  quoteProduct: Product | null;
  quickViewProduct: Product | null;
  compareList: Product[];
  isCompareOpen: boolean;
  recentlyViewed: Product[];
  toasts: ToastMessage[];

  // Cart actions
  openCart: () => void;
  closeCart: () => void;
  addItem: (product: Product, quantity?: number) => void;
  addToCart: (product: any, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  getTotal: () => number;
  getCount: () => number;

  // Search actions
  openSearch: () => void;
  closeSearch: () => void;

  // Quote modal
  openQuoteModal: (product?: Product) => void;
  closeQuoteModal: () => void;

  // Quick view modal
  openQuickView: (product: Product) => void;
  closeQuickView: () => void;

  // Comparison
  addToCompare: (product: Product) => void;
  removeFromCompare: (productId: string) => void;
  clearCompare: () => void;
  openCompare: () => void;
  closeCompare: () => void;

  // Recently Viewed
  addRecentlyViewed: (product: Product) => void;

  // Toasts
  addToast: (toastOrTitle: string | Omit<ToastMessage, 'id'>, type?: ToastMessage['type']) => void;
  removeToast: (id: string) => void;
}

interface AuthState {
  user: User | null;
  token: string | null;
  setAuth: (user: User, token: string) => void;
  logout: () => void;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      isCartOpen: false,
      isSearchOpen: false,
      isQuoteModalOpen: false,
      quoteProduct: null,
      quickViewProduct: null,
      compareList: [],
      isCompareOpen: false,
      recentlyViewed: [],
      toasts: [],

      openCart: () => set({ isCartOpen: true }),
      closeCart: () => set({ isCartOpen: false }),
      openSearch: () => set({ isSearchOpen: true }),
      closeSearch: () => set({ isSearchOpen: false }),

      openQuoteModal: (product?: Product) =>
        set({ isQuoteModalOpen: true, quoteProduct: product || null }),
      closeQuoteModal: () => set({ isQuoteModalOpen: false, quoteProduct: null }),

      openQuickView: (product: Product) => {
        get().addRecentlyViewed(product);
        set({ quickViewProduct: product });
      },
      closeQuickView: () => set({ quickViewProduct: null }),

      addToCompare: (product: Product) => {
        const list = get().compareList;
        if (list.some((p) => p.id === product.id)) return;
        if (list.length >= 4) {
          get().addToast({
            type: 'warning',
            title: 'Comparison limit reached',
            description: 'You can compare up to 4 formulations at a time.',
          });
          return;
        }
        set({ compareList: [...list, product] });
        get().addToast({
          type: 'success',
          title: 'Added to comparison',
          description: `${product.name} is ready for side-by-side evaluation.`,
        });
      },

      removeFromCompare: (productId: string) => {
        set({ compareList: get().compareList.filter((p) => p.id !== productId) });
      },

      clearCompare: () => set({ compareList: [], isCompareOpen: false }),
      openCompare: () => set({ isCompareOpen: true }),
      closeCompare: () => set({ isCompareOpen: false }),

      addRecentlyViewed: (product: Product) => {
        const list = get().recentlyViewed.filter((p) => p.id !== product.id);
        set({ recentlyViewed: [product, ...list].slice(0, 8) });
      },

      addItem: (product: Product, quantity = 1) => {
        const currentItems = get().items;
        const existingIndex = currentItems.findIndex((item) => item.product.id === product.id);

        if (existingIndex > -1) {
          const updated = [...currentItems];
          updated[existingIndex].quantity += quantity;
          set({ items: updated, isCartOpen: true });
        } else {
          set({
            items: [...currentItems, { product, quantity }],
            isCartOpen: true,
          });
        }

        get().addToast({
          type: 'success',
          title: 'Added to Healing Bag',
          description: `${quantity} × ${product.name}`,
        });
      },

      addToCart: (product: any, quantity = 1) => {
        get().addItem(product as Product, quantity);
      },

      removeItem: (productId: string) => {
        set({
          items: get().items.filter((item) => item.product.id !== productId),
        });
      },

      updateQuantity: (productId: string, quantity: number) => {
        if (quantity <= 0) {
          get().removeItem(productId);
          return;
        }
        set({
          items: get().items.map((item) =>
            item.product.id === productId ? { ...item, quantity } : item
          ),
        });
      },

      clearCart: () => set({ items: [] }),

      getTotal: () => {
        return get().items.reduce((total, item) => total + item.product.price * item.quantity, 0);
      },

      getCount: () => {
        return get().items.reduce((count, item) => count + item.quantity, 0);
      },

      addToast: (toastOrTitle, type = 'info') => {
        const id = `${Date.now()}-${Math.random()}`;
        const toastObj: ToastMessage =
          typeof toastOrTitle === 'string'
            ? { id, title: toastOrTitle, type }
            : { ...toastOrTitle, id };
        set({ toasts: [...get().toasts, toastObj] });
        setTimeout(() => {
          get().removeToast(id);
        }, 4000);
      },

      removeToast: (id: string) => {
        set({ toasts: get().toasts.filter((t) => t.id !== id) });
      },
    }),
    {
      name: 'aarv_cart_storage',
      storage: createJSONStorage(() => localStorage),
      partialize: (state) => ({
        items: state.items,
        recentlyViewed: state.recentlyViewed,
      }),
    }
  )
);

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      user: null,
      token: null,
      setAuth: (user, token) => set({ user, token }),
      logout: () => set({ user: null, token: null }),
    }),
    {
      name: 'aarv_auth_storage',
      storage: createJSONStorage(() => localStorage),
    }
  )
);

export interface ProductState {
  products: Product[];
  addProduct: (product: Product) => void;
  updateProduct: (id: string, updated: Partial<Product>) => void;
  deleteProduct: (id: string) => void;
  resetToDefault: () => void;
}

export const useProductStore = create<ProductState>()(
  persist(
    (set) => ({
      products: CLIENT_PRODUCTS,
      addProduct: (product: Product) =>
        set((state) => ({ products: [product, ...state.products] })),
      updateProduct: (id: string, updated: Partial<Product>) =>
        set((state) => ({
          products: state.products.map((p) =>
            p.id === id ? { ...p, ...updated } : p
          ),
        })),
      deleteProduct: (id: string) =>
        set((state) => ({
          products: state.products.filter((p) => p.id !== id),
        })),
      resetToDefault: () => set({ products: CLIENT_PRODUCTS }),
    }),
    {
      name: 'aarv_products_storage_v2',
      storage: createJSONStorage(() => localStorage),
    }
  )
);
