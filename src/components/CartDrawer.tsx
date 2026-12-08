import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductByIdOrSlug } from '../data/catalog';
import { SmartImage } from './SmartImage';

export const CartDrawer: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    isCartOpen,
    setIsCartOpen,
    updateCartQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    promoCode,
  } = useStore();

  const freeShippingRemaining = Math.max(0, 75 - (subtotal - discountAmount));

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end" role="dialog" aria-modal="true" aria-label="Shopping Bag">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={() => setIsCartOpen(false)}
            className="fixed inset-0 bg-[#120C09]/60 backdrop-blur-xs"
          />

          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.32, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[#FAF6F0] text-[#1E1410] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[#1E1410]/10 px-6 py-5">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5" />
                <h2 className="font-display text-2xl font-semibold">Your Bag</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsCartOpen(false)}
                aria-label="Close bag"
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#1E1410]/8 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {cart.length > 0 && (
              <div className="border-b border-[#1E1410]/10 bg-[#EDE6DC]/60 px-6 py-3 text-xs text-[#5C4D43]">
                {freeShippingRemaining === 0 ? (
                  <p className="font-medium text-[#1E1410]">Complimentary winter express shipping unlocked.</p>
                ) : (
                  <p>
                    Add <span className="font-semibold tabular-nums text-[#1E1410]">${freeShippingRemaining.toFixed(2)}</span>{' '}
                    more for complimentary shipping.
                  </p>
                )}
              </div>
            )}

            <div className="flex-1 overflow-y-auto px-6 py-5">
              {cart.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center text-center py-12">
                  <div className="flex h-16 w-16 items-center justify-center rounded-full bg-[#EDE6DC] text-[#5C4D43]">
                    <ShoppingBag className="h-7 w-7" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-semibold">Your bag is empty</h3>
                  <p className="mt-2 max-w-xs text-sm text-[#6E5E53]">
                    Explore brushed winter hoodies, tailored wool outerwear, and insulated boots.
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/shop');
                    }}
                    className="mt-6 h-11 rounded-xl bg-[#1E1410] px-6 text-sm font-medium text-[#FAF6F0] hover:bg-[#34241D] transition-colors"
                  >
                    Browse Collection
                  </button>
                </div>
              ) : (
                <ul className="divide-y divide-[#1E1410]/10">
                  {cart.map((item) => {
                    const product = getProductByIdOrSlug(item.productId);
                    if (!product) return null;
                    return (
                      <li key={`${item.productId}-${item.size}-${item.color}`} className="flex gap-4 py-4">
                        <Link
                          to={`/product/${product.slug}`}
                          onClick={() => setIsCartOpen(false)}
                          className="h-24 w-20 shrink-0 overflow-hidden rounded-xl bg-[#E5DDD2]"
                        >
                          <SmartImage
                            src={product.image}
                            alt={product.name}
                            className="h-full w-full object-cover"
                          />
                        </Link>

                        <div className="flex flex-1 flex-col justify-between">
                          <div className="flex items-start justify-between gap-2">
                            <div>
                              <Link
                                to={`/product/${product.slug}`}
                                onClick={() => setIsCartOpen(false)}
                                className="text-sm font-semibold text-[#1E1410] hover:underline"
                              >
                                {product.name}
                              </Link>
                              <p className="mt-0.5 text-xs text-[#6E5E53]">
                                Size {item.size} · {item.color}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromCart(item.productId, item.size, item.color)}
                              aria-label={`Remove ${product.name}`}
                              className="text-[#6E5E53] hover:text-[#1E1410] p-1"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>

                          <div className="mt-3 flex items-center justify-between">
                            <div className="inline-flex items-center rounded-lg border border-[#1E1410]/15 bg-[#EDE6DC]/40">
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(item.productId, item.size, item.color, item.quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="flex h-8 w-8 items-center justify-center text-[#1E1410] hover:bg-[#1E1410]/8"
                              >
                                <Minus className="h-3.5 w-3.5" />
                              </button>
                              <span className="w-8 text-center text-xs font-semibold tabular-nums">
                                {item.quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateCartQuantity(item.productId, item.size, item.color, item.quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="flex h-8 w-8 items-center justify-center text-[#1E1410] hover:bg-[#1E1410]/8"
                              >
                                <Plus className="h-3.5 w-3.5" />
                              </button>
                            </div>

                            <span className="text-sm font-semibold tabular-nums">
                              ${(product.price * item.quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              )}
            </div>

            {cart.length > 0 && (
              <div className="border-t border-[#1E1410]/10 bg-[#EDE6DC]/50 px-6 py-5 space-y-3">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[#5C4D43]">
                    <span>Subtotal</span>
                    <span className="tabular-nums font-medium text-[#1E1410]">${subtotal.toFixed(2)}</span>
                  </div>
                  {promoCode && discountAmount > 0 && (
                    <div className="flex justify-between text-[#9A5B2A]">
                      <span>Promo ({promoCode})</span>
                      <span className="tabular-nums font-medium">-${discountAmount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#5C4D43]">
                    <span>Shipping</span>
                    <span className="tabular-nums font-medium text-[#1E1410]">
                      {shippingFee === 0 ? 'Complimentary' : `$${shippingFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between border-t border-[#1E1410]/10 pt-2 text-base font-semibold">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">${total.toFixed(2)}</span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-1">
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/cart');
                    }}
                    className="h-11 rounded-xl border border-[#1E1410]/20 bg-transparent text-sm font-medium text-[#1E1410] hover:bg-[#1E1410]/6 transition-colors"
                  >
                    View Bag
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      setIsCartOpen(false);
                      navigate('/checkout');
                    }}
                    className="h-11 rounded-xl bg-[#1E1410] text-sm font-medium text-[#FAF6F0] inline-flex items-center justify-center gap-1.5 hover:bg-[#34241D] transition-colors"
                  >
                    <span>Checkout</span>
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
