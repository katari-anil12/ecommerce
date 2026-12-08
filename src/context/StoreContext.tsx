import React, { createContext, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { getProductByIdOrSlug, PRODUCTS } from '../data/catalog';
import { CartItem, OrderRecord, Product, ShippingDetails } from '../types/shop';

interface ToastState {
  id: number;
  message: string;
  subtext?: string;
}

interface StoreContextValue {
  cart: CartItem[];
  wishlist: string[];
  orders: OrderRecord[];
  promoCode: string | null;
  newsletterEmail: string | null;
  cartCount: number;
  wishlistCount: number;
  subtotal: number;
  discountAmount: number;
  shippingFee: number;
  total: number;
  cartBumpKey: number;
  isCartOpen: boolean;
  isSearchOpen: boolean;
  isProfileOpen: boolean;
  toast: ToastState | null;
  setIsCartOpen: (open: boolean) => void;
  setIsSearchOpen: (open: boolean) => void;
  setIsProfileOpen: (open: boolean) => void;
  addToCart: (product: Product, options?: { size?: string; color?: string; quantity?: number; openDrawer?: boolean }) => void;
  removeFromCart: (productId: string, size: string, color: string) => void;
  updateCartQuantity: (productId: string, size: string, color: string, quantity: number) => void;
  clearCart: () => void;
  toggleWishlist: (productId: string) => void;
  isInWishlist: (productId: string) => boolean;
  applyPromoCode: (code: string) => { ok: boolean; message: string };
  removePromoCode: () => void;
  subscribeNewsletter: (email: string) => void;
  placeOrder: (details: ShippingDetails) => OrderRecord;
  showToast: (message: string, subtext?: string) => void;
  dismissToast: () => void;
}

const STORAGE_KEYS = {
  cart: 'nora_cart_v1',
  wishlist: 'nora_wishlist_v1',
  orders: 'nora_orders_v1',
  promo: 'nora_promo_v1',
  newsletter: 'nora_newsletter_v1',
} as const;

const StoreContext = createContext<StoreContextValue | null>(null);

function safeReadStorage<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export const StoreProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [cart, setCart] = useState<CartItem[]>(() => safeReadStorage<CartItem[]>(STORAGE_KEYS.cart, []));
  const [wishlist, setWishlist] = useState<string[]>(() => safeReadStorage<string[]>(STORAGE_KEYS.wishlist, []));
  const [orders, setOrders] = useState<OrderRecord[]>(() => safeReadStorage<OrderRecord[]>(STORAGE_KEYS.orders, []));
  const [promoCode, setPromoCode] = useState<string | null>(() =>
    safeReadStorage<string | null>(STORAGE_KEYS.promo, null)
  );
  const [newsletterEmail, setNewsletterEmail] = useState<string | null>(() =>
    safeReadStorage<string | null>(STORAGE_KEYS.newsletter, null)
  );

  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [cartBumpKey, setCartBumpKey] = useState(0);
  const [toast, setToast] = useState<ToastState | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [cart]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [wishlist]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [orders]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.promo, JSON.stringify(promoCode));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [promoCode]);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEYS.newsletter, JSON.stringify(newsletterEmail));
    } catch {
      // Ignore storage quota errors cleanly
    }
  }, [newsletterEmail]);

  const showToast = useCallback((message: string, subtext?: string) => {
    setToast({ id: Date.now(), message, subtext });
  }, []);

  const dismissToast = useCallback(() => {
    setToast(null);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast(null);
    }, 3200);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const addToCart = useCallback(
    (
      product: Product,
      options?: { size?: string; color?: string; quantity?: number; openDrawer?: boolean }
    ) => {
      const size = options?.size ?? product.sizes[0] ?? 'M';
      const color = options?.color ?? product.colors[0]?.name ?? 'Espresso';
      const qty = Math.max(1, options?.quantity ?? 1);

      setCart((prev) => {
        const index = prev.findIndex(
          (item) => item.productId === product.id && item.size === size && item.color === color
        );
        if (index > -1) {
          const updated = [...prev];
          updated[index] = { ...updated[index], quantity: updated[index].quantity + qty };
          return updated;
        }
        return [...prev, { productId: product.id, quantity: qty, size, color }];
      });

      setCartBumpKey((k) => k + 1);
      if (options?.openDrawer) {
        setIsCartOpen(true);
      } else {
        showToast('Added to Bag', `${product.name} · Size ${size}`);
      }
    },
    [showToast]
  );

  const removeFromCart = useCallback((productId: string, size: string, color: string) => {
    setCart((prev) =>
      prev.filter((item) => !(item.productId === productId && item.size === size && item.color === color))
    );
  }, []);

  const updateCartQuantity = useCallback(
    (productId: string, size: string, color: string, quantity: number) => {
      if (quantity <= 0) {
        removeFromCart(productId, size, color);
        return;
      }
      setCart((prev) =>
        prev.map((item) =>
          item.productId === productId && item.size === size && item.color === color
            ? { ...item, quantity }
            : item
        )
      );
    },
    [removeFromCart]
  );

  const clearCart = useCallback(() => {
    setCart([]);
  }, []);

  const toggleWishlist = useCallback(
    (productId: string) => {
      const product = PRODUCTS.find((p) => p.id === productId);
      setWishlist((prev) => {
        const exists = prev.includes(productId);
        if (exists) {
          showToast('Removed from Wishlist', product?.name);
          return prev.filter((id) => id !== productId);
        }
        showToast('Saved to Wishlist', product?.name);
        return [...prev, productId];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback((productId: string) => wishlist.includes(productId), [wishlist]);

  const applyPromoCode = useCallback((code: string) => {
    const normalized = code.trim().toUpperCase();
    if (normalized === 'NORA10' || normalized === 'WINTER10') {
      setPromoCode(normalized);
      return { ok: true, message: `${normalized} applied — 10% welcome discount active.` };
    }
    return { ok: false, message: 'Code not recognized. Try NORA10 for 10% off.' };
  }, []);

  const removePromoCode = useCallback(() => {
    setPromoCode(null);
  }, []);

  const subscribeNewsletter = useCallback(
    (email: string) => {
      setNewsletterEmail(email.trim());
      showToast('Subscribed to NORA', 'You will receive seasonal releases and private previews.');
    },
    [showToast]
  );

  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);
  const wishlistCount = wishlist.length;

  const subtotal = useMemo(() => {
    return cart.reduce((sum, item) => {
      const product = getProductByIdOrSlug(item.productId);
      return sum + (product ? product.price * item.quantity : 0);
    }, 0);
  }, [cart]);

  const discountAmount = useMemo(() => {
    if (!promoCode || subtotal <= 0) return 0;
    return Number((subtotal * 0.1).toFixed(2));
  }, [promoCode, subtotal]);

  const shippingFee = useMemo(() => {
    if (subtotal <= 0) return 0;
    return subtotal - discountAmount >= 75 ? 0 : 8;
  }, [subtotal, discountAmount]);

  const total = useMemo(() => {
    return Math.max(0, Number((subtotal - discountAmount + shippingFee).toFixed(2)));
  }, [subtotal, discountAmount, shippingFee]);

  const placeOrder = useCallback(
    (details: ShippingDetails): OrderRecord => {
      const expressExtra = details.deliveryMethod === 'express' ? 14 : 0;
      const orderShipping = subtotal <= 0 ? 0 : shippingFee + expressExtra;
      const orderTotal = Math.max(0, Number((subtotal - discountAmount + orderShipping).toFixed(2)));

      const order: OrderRecord = {
        orderNumber: `NR-${Math.floor(100000 + Math.random() * 900000)}`,
        createdAt: new Date().toISOString(),
        items: cart
          .map((item) => {
            const p = getProductByIdOrSlug(item.productId);
            if (!p) return null;
            return {
              productId: p.id,
              name: p.name,
              price: p.price,
              quantity: item.quantity,
              size: item.size,
              color: item.color,
              image: p.image,
            };
          })
          .filter((x): x is NonNullable<typeof x> => x !== null),
        subtotal,
        discount: discountAmount,
        shipping: orderShipping,
        total: orderTotal,
        shippingDetails: details,
        status: 'Confirmed — Preparing Shipment',
      };

      setOrders((prev) => [order, ...prev]);
      setCart([]);
      setPromoCode(null);
      return order;
    },
    [cart, subtotal, discountAmount, shippingFee]
  );

  const value: StoreContextValue = {
    cart,
    wishlist,
    orders,
    promoCode,
    newsletterEmail,
    cartCount,
    wishlistCount,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    cartBumpKey,
    isCartOpen,
    isSearchOpen,
    isProfileOpen,
    toast,
    setIsCartOpen,
    setIsSearchOpen,
    setIsProfileOpen,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    clearCart,
    toggleWishlist,
    isInWishlist,
    applyPromoCode,
    removePromoCode,
    subscribeNewsletter,
    placeOrder,
    showToast,
    dismissToast,
  };

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
};

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error('useStore must be used inside StoreProvider');
  return ctx;
}
