import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Minus, Plus, ShoppingBag, Tag, Trash2, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductByIdOrSlug } from '../data/catalog';
import { SmartImage } from '../components/SmartImage';

export const CartPage: React.FC = () => {
  const navigate = useNavigate();
  const {
    cart,
    updateCartQuantity,
    removeFromCart,
    subtotal,
    discountAmount,
    shippingFee,
    total,
    promoCode,
    applyPromoCode,
    removePromoCode,
  } = useStore();

  const [codeInput, setCodeInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<{ ok: boolean; message: string } | null>(null);

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    if (!codeInput.trim()) return;
    const res = applyPromoCode(codeInput);
    setPromoFeedback(res);
    if (res.ok) setCodeInput('');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="border-b border-[#1E1410]/12 pb-6"
      >
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E5E53]">Review Selection</p>
        <h1 className="mt-1 font-display text-4xl sm:text-5xl font-semibold text-[#1E1410]">Shopping Bag</h1>
      </motion.div>

      {cart.length === 0 ? (
        <div className="mt-12 rounded-3xl bg-[#FAF6F0] border border-[#1E1410]/10 px-6 py-16 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#EDE6DC] text-[#5C4D43]">
            <ShoppingBag className="h-7 w-7" />
          </div>
          <h2 className="mt-5 font-display text-3xl font-semibold text-[#1E1410]">Your shopping bag is empty</h2>
          <p className="mt-2 max-w-md mx-auto text-sm text-[#6E5E53]">
            Discover our IceBreeze Comfort Hoodie, WarmNest fleece layers, and HeatSole winter boots.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#1E1410] px-6 text-sm font-medium text-[#FAF6F0] hover:bg-[#34241D]"
          >
            <span>Start Shopping</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Items List */}
          <div className="lg:col-span-8 rounded-3xl bg-[#FAF6F0] border border-[#1E1410]/10 p-5 sm:p-8">
            <ul className="divide-y divide-[#1E1410]/10">
              {cart.map((item) => {
                const product = getProductByIdOrSlug(item.productId);
                if (!product) return null;

                return (
                  <li
                    key={`${item.productId}-${item.size}-${item.color}`}
                    className="flex flex-col sm:flex-row sm:items-center gap-5 py-5 first:pt-0 last:pb-0"
                  >
                    <Link
                      to={`/product/${product.slug}`}
                      className="h-28 w-24 shrink-0 overflow-hidden rounded-2xl bg-[#E5DDD2]"
                    >
                      <SmartImage src={product.image} alt={product.name} className="h-full w-full object-cover" />
                    </Link>

                    <div className="flex flex-1 flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div>
                        <p className="text-xs text-[#6E5E53]">{product.categoryLabel}</p>
                        <Link
                          to={`/product/${product.slug}`}
                          className="mt-0.5 block font-display text-2xl font-semibold text-[#1E1410] hover:underline"
                        >
                          {product.name}
                        </Link>
                        <p className="mt-1 text-xs text-[#5C4D43]">
                          Size {item.size} · {item.color} ·{' '}
                          <span className="tabular-nums font-medium">${product.price.toFixed(2)} each</span>
                        </p>
                      </div>

                      <div className="flex items-center justify-between sm:justify-end gap-5">
                        <div className="inline-flex items-center rounded-xl border border-[#1E1410]/15 bg-[#EDE6DC]/50">
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.size, item.color, item.quantity - 1)
                            }
                            aria-label="Decrease quantity"
                            className="flex h-10 w-10 items-center justify-center hover:bg-[#1E1410]/8"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="w-9 text-center text-sm font-semibold tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateCartQuantity(item.productId, item.size, item.color, item.quantity + 1)
                            }
                            aria-label="Increase quantity"
                            className="flex h-10 w-10 items-center justify-center hover:bg-[#1E1410]/8"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <span className="w-20 text-right text-base font-semibold tabular-nums">
                          ${(product.price * item.quantity).toFixed(2)}
                        </span>

                        <button
                          type="button"
                          onClick={() => removeFromCart(item.productId, item.size, item.color)}
                          aria-label={`Remove ${product.name}`}
                          className="p-2 text-[#6E5E53] hover:text-[#1E1410]"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Summary */}
          <aside className="lg:col-span-4 rounded-3xl bg-[#1E1410] text-[#FAF6F0] p-6 sm:p-8 space-y-6">
            <h2 className="font-display text-3xl font-medium">Order Summary</h2>

            {/* Promo Code */}
            <form onSubmit={handleApplyPromo} className="space-y-2">
              <label htmlFor="promo-code" className="block text-xs text-[#D6C8B8]">
                Promo Code (Try NORA10 for 10% off)
              </label>
              <div className="flex gap-2">
                <input
                  id="promo-code"
                  type="text"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                  placeholder="NORA10"
                  className="h-10 flex-1 rounded-xl border border-[#FAF6F0]/20 bg-[#2B1D17] px-3.5 text-sm text-[#FAF6F0] placeholder:text-[#D6C8B8]/50 focus:border-[#FAF6F0] focus:outline-none"
                />
                <button
                  type="submit"
                  className="h-10 rounded-xl bg-[#FAF6F0] px-4 text-xs font-semibold text-[#1E1410] hover:bg-[#E7DDD0]"
                >
                  Apply
                </button>
              </div>
              {promoCode && (
                <div className="flex items-center justify-between rounded-lg bg-[#2B1D17] px-3 py-2 text-xs text-[#D6C8B8]">
                  <span className="inline-flex items-center gap-1.5">
                    <Tag className="h-3.5 w-3.5 text-[#B87D4B]" />
                    Code <strong className="text-[#FAF6F0]">{promoCode}</strong> active
                  </span>
                  <button
                    type="button"
                    onClick={removePromoCode}
                    aria-label="Remove promo code"
                    className="hover:text-[#FAF6F0]"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>
              )}
              {promoFeedback && !promoFeedback.ok && (
                <p className="text-xs text-[#E8A598]">{promoFeedback.message}</p>
              )}
            </form>

            <div className="space-y-2.5 border-t border-[#FAF6F0]/15 pt-5 text-sm">
              <div className="flex justify-between text-[#D6C8B8]">
                <span>Subtotal</span>
                <span className="tabular-nums font-medium text-[#FAF6F0]">${subtotal.toFixed(2)}</span>
              </div>
              {discountAmount > 0 && (
                <div className="flex justify-between text-[#D6C8B8]">
                  <span>Welcome Discount (10%)</span>
                  <span className="tabular-nums font-medium text-[#B87D4B]">-${discountAmount.toFixed(2)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#D6C8B8]">
                <span>Shipping</span>
                <span className="tabular-nums font-medium text-[#FAF6F0]">
                  {shippingFee === 0 ? 'Complimentary' : `$${shippingFee.toFixed(2)}`}
                </span>
              </div>
              <div className="flex justify-between border-t border-[#FAF6F0]/15 pt-3 text-lg font-semibold">
                <span>Total</span>
                <span className="tabular-nums">${total.toFixed(2)}</span>
              </div>
            </div>

            <button
              type="button"
              onClick={() => navigate('/checkout')}
              className="h-12 w-full rounded-xl bg-[#FAF6F0] text-sm font-semibold text-[#1E1410] inline-flex items-center justify-center gap-2 hover:bg-[#E7DDD0] transition-colors"
            >
              <span>Proceed to Checkout</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </aside>
        </div>
      )}
    </div>
  );
};
