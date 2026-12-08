import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, CheckCircle2, Info, Lock, PackageCheck } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { getProductByIdOrSlug } from '../data/catalog';
import { OrderRecord, ShippingDetails } from '../types/shop';
import { SmartImage } from '../components/SmartImage';

export const CheckoutPage: React.FC = () => {
  const { cart, subtotal, discountAmount, shippingFee, placeOrder, promoCode } = useStore();

  const [details, setDetails] = useState<ShippingDetails>({
    fullName: '',
    email: '',
    phone: '',
    address: '',
    city: '',
    postalCode: '',
    country: 'Denmark',
    deliveryMethod: 'standard',
    paymentMethod: 'card-preview',
  });
  const [error, setError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null);

  const expressFee = details.deliveryMethod === 'express' ? 14 : 0;
  const finalShipping = subtotal <= 0 ? 0 : shippingFee + expressFee;
  const finalTotal = Math.max(0, Number((subtotal - discountAmount + finalShipping).toFixed(2)));

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (
      !details.fullName.trim() ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(details.email.trim()) ||
      !details.phone.trim() ||
      !details.address.trim() ||
      !details.city.trim() ||
      !details.postalCode.trim()
    ) {
      setError('Please complete all required shipping and contact fields.');
      return;
    }
    setError(null);
    const order = placeOrder(details);
    setConfirmedOrder(order);
  };

  if (confirmedOrder) {
    return (
      <div className="mx-auto max-w-3xl px-4 sm:px-8 py-12 sm:py-16">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#1E1410] text-[#FAF6F0] p-7 sm:p-10 space-y-6"
        >
          <div className="flex items-center gap-3">
            <CheckCircle2 className="h-8 w-8 text-[#B87D4B] shrink-0" />
            <div>
              <p className="text-xs uppercase tracking-[0.18em] text-[#D6C8B8]">Order Confirmed</p>
              <h1 className="font-display text-3xl sm:text-4xl font-medium">
                Order #{confirmedOrder.orderNumber} — Preparing Shipment
              </h1>
            </div>
          </div>

          <p className="text-sm text-[#D6C8B8]">
            Confirmation details have been saved to your NORA Member Order History for{' '}
            <strong className="text-[#FAF6F0]">{confirmedOrder.shippingDetails.email}</strong>. (Preview storefront
            checkout — no payment was charged.)
          </p>

          <div className="rounded-2xl bg-[#2B1D17] p-5 space-y-3 border border-[#FAF6F0]/10">
            <h2 className="text-xs font-semibold uppercase tracking-[0.15em] text-[#D6C8B8]">Receipt Summary</h2>
            <ul className="divide-y divide-[#FAF6F0]/10 text-sm">
              {confirmedOrder.items.map((item) => (
                <li key={`${item.productId}-${item.size}-${item.color}`} className="flex justify-between py-2.5">
                  <span>
                    {item.name} × {item.quantity} ({item.size})
                  </span>
                  <span className="tabular-nums font-semibold">${(item.price * item.quantity).toFixed(2)}</span>
                </li>
              ))}
            </ul>
            <div className="border-t border-[#FAF6F0]/12 pt-3 flex justify-between text-base font-semibold">
              <span>Total</span>
              <span className="tabular-nums">${confirmedOrder.total.toFixed(2)}</span>
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-2">
            <Link
              to="/shop"
              className="inline-flex h-11 items-center rounded-xl bg-[#FAF6F0] px-6 text-sm font-semibold text-[#1E1410] hover:bg-[#E7DDD0]"
            >
              Continue Shopping
            </Link>
            <Link
              to="/"
              className="inline-flex h-11 items-center rounded-xl border border-[#FAF6F0]/25 px-6 text-sm font-medium text-[#FAF6F0] hover:bg-[#FAF6F0]/10"
            >
              Return Home
            </Link>
          </div>
        </motion.div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 sm:px-8 py-16 text-center">
        <PackageCheck className="mx-auto h-10 w-10 text-[#6E5E53]" />
        <h1 className="mt-4 font-display text-4xl font-semibold text-[#1E1410]">Nothing to Checkout</h1>
        <p className="mt-2 text-sm text-[#5C4D43]">Add pieces to your bag before proceeding to checkout.</p>
        <Link
          to="/shop"
          className="mt-6 inline-flex h-11 items-center rounded-xl bg-[#1E1410] px-6 text-sm font-medium text-[#FAF6F0]"
        >
          Browse Collection
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
      <Link to="/cart" className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5C4D43] hover:text-[#1E1410]">
        <ArrowLeft className="h-3.5 w-3.5" />
        <span>Back to Shopping Bag</span>
      </Link>

      <h1 className="mt-3 font-display text-4xl sm:text-5xl font-semibold text-[#1E1410]">Checkout</h1>

      <div className="mt-4 flex items-center gap-2.5 rounded-2xl bg-[#FAF6F0] border border-[#1E1410]/12 px-4 py-3 text-xs text-[#5C4D43]">
        <Info className="h-4 w-4 text-[#B87D4B] shrink-0" />
        <span>
          Frontend Storefront Preview: Complete the shipping flow below to generate a simulated order receipt saved locally. No real payment is processed.
        </span>
      </div>

      <form onSubmit={handleSubmit} noValidate className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        <div className="lg:col-span-7 space-y-6 rounded-3xl bg-[#FAF6F0] border border-[#1E1410]/10 p-6 sm:p-8">
          <h2 className="font-display text-2xl font-semibold text-[#1E1410]">1. Contact & Shipping Address</h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="sm:col-span-2">
              <label htmlFor="chk-name" className="block text-xs font-semibold mb-1.5">
                Full Name
              </label>
              <input
                id="chk-name"
                type="text"
                value={details.fullName}
                onChange={(e) => setDetails({ ...details, fullName: e.target.value })}
                placeholder="Soren Kierkegaard"
                className="h-11 w-full rounded-xl border border-[#1E1410]/20 bg-white/80 px-4 text-sm focus:border-[#1E1410] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="chk-email" className="block text-xs font-semibold mb-1.5">
                Email Address
              </label>
              <input
                id="chk-email"
                type="email"
                value={details.email}
                onChange={(e) => setDetails({ ...details, email: e.target.value })}
                placeholder="soren@domain.com"
                className="h-11 w-full rounded-xl border border-[#1E1410]/20 bg-white/80 px-4 text-sm focus:border-[#1E1410] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="chk-phone" className="block text-xs font-semibold mb-1.5">
                Phone Number
              </label>
              <input
                id="chk-phone"
                type="tel"
                value={details.phone}
                onChange={(e) => setDetails({ ...details, phone: e.target.value })}
                placeholder="+45 20 14 88 90"
                className="h-11 w-full rounded-xl border border-[#1E1410]/20 bg-white/80 px-4 text-sm focus:border-[#1E1410] focus:outline-none"
              />
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="chk-address" className="block text-xs font-semibold mb-1.5">
                Street Address
              </label>
              <input
                id="chk-address"
                type="text"
                value={details.address}
                onChange={(e) => setDetails({ ...details, address: e.target.value })}
                placeholder="Bredgade 45, 2. tv"
                className="h-11 w-full rounded-xl border border-[#1E1410]/20 bg-white/80 px-4 text-sm focus:border-[#1E1410] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="chk-city" className="block text-xs font-semibold mb-1.5">
                City
              </label>
              <input
                id="chk-city"
                type="text"
                value={details.city}
                onChange={(e) => setDetails({ ...details, city: e.target.value })}
                placeholder="Copenhagen"
                className="h-11 w-full rounded-xl border border-[#1E1410]/20 bg-white/80 px-4 text-sm focus:border-[#1E1410] focus:outline-none"
              />
            </div>

            <div>
              <label htmlFor="chk-zip" className="block text-xs font-semibold mb-1.5">
                Postal Code
              </label>
              <input
                id="chk-zip"
                type="text"
                value={details.postalCode}
                onChange={(e) => setDetails({ ...details, postalCode: e.target.value })}
                placeholder="1260"
                className="h-11 w-full rounded-xl border border-[#1E1410]/20 bg-white/80 px-4 text-sm focus:border-[#1E1410] focus:outline-none"
              />
            </div>
          </div>

          <h2 className="pt-4 font-display text-2xl font-semibold text-[#1E1410] border-t border-[#1E1410]/10">
            2. Delivery Method
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setDetails({ ...details, deliveryMethod: 'standard' })}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                details.deliveryMethod === 'standard'
                  ? 'border-[#1E1410] bg-[#EDE6DC]/80'
                  : 'border-[#1E1410]/15 bg-white/50'
              }`}
            >
              <div className="flex justify-between text-sm font-semibold">
                <span>Standard Courier</span>
                <span className="tabular-nums">{shippingFee === 0 ? 'Free' : `$${shippingFee.toFixed(2)}`}</span>
              </div>
              <p className="mt-1 text-xs text-[#6E5E53]">3–5 business days</p>
            </button>

            <button
              type="button"
              onClick={() => setDetails({ ...details, deliveryMethod: 'express' })}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                details.deliveryMethod === 'express'
                  ? 'border-[#1E1410] bg-[#EDE6DC]/80'
                  : 'border-[#1E1410]/15 bg-white/50'
              }`}
            >
              <div className="flex justify-between text-sm font-semibold">
                <span>Express Winter Air</span>
                <span className="tabular-nums">+$14.00</span>
              </div>
              <p className="mt-1 text-xs text-[#6E5E53]">1–2 business days</p>
            </button>
          </div>

          <h2 className="pt-4 font-display text-2xl font-semibold text-[#1E1410] border-t border-[#1E1410]/10">
            3. Payment Selection (Preview Only)
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <button
              type="button"
              onClick={() => setDetails({ ...details, paymentMethod: 'card-preview' })}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                details.paymentMethod === 'card-preview'
                  ? 'border-[#1E1410] bg-[#EDE6DC]/80'
                  : 'border-[#1E1410]/15 bg-white/50'
              }`}
            >
              <p className="text-sm font-semibold">Simulated Card Checkout</p>
              <p className="mt-1 text-xs text-[#6E5E53]">Generates local confirmation receipt</p>
            </button>

            <button
              type="button"
              onClick={() => setDetails({ ...details, paymentMethod: 'cod-preview' })}
              className={`rounded-2xl border p-4 text-left transition-colors ${
                details.paymentMethod === 'cod-preview'
                  ? 'border-[#1E1410] bg-[#EDE6DC]/80'
                  : 'border-[#1E1410]/15 bg-white/50'
              }`}
            >
              <p className="text-sm font-semibold">Pay on Delivery (Preview)</p>
              <p className="mt-1 text-xs text-[#6E5E53]">Verify order upon courier arrival</p>
            </button>
          </div>

          {error && <p className="text-xs font-medium text-[#9B2C2C]">{error}</p>}
        </div>

        {/* Order Review Sidebar */}
        <aside className="lg:col-span-5 rounded-3xl bg-[#1E1410] text-[#FAF6F0] p-6 sm:p-8 space-y-6">
          <h2 className="font-display text-3xl font-medium">Order Review</h2>

          <ul className="divide-y divide-[#FAF6F0]/12 max-h-72 overflow-y-auto pr-1">
            {cart.map((item) => {
              const p = getProductByIdOrSlug(item.productId);
              if (!p) return null;
              return (
                <li key={`${item.productId}-${item.size}-${item.color}`} className="flex items-center gap-3 py-3">
                  <div className="h-14 w-12 shrink-0 overflow-hidden rounded-lg bg-[#2B1D17]">
                    <SmartImage src={p.image} alt={p.name} className="h-full w-full object-cover" />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-sm font-medium truncate">{p.name}</p>
                    <p className="text-xs text-[#D6C8B8]">
                      Qty {item.quantity} · {item.size}
                    </p>
                  </div>
                  <span className="text-sm font-semibold tabular-nums">${(p.price * item.quantity).toFixed(2)}</span>
                </li>
              );
            })}
          </ul>

          <div className="space-y-2 border-t border-[#FAF6F0]/15 pt-4 text-sm">
            <div className="flex justify-between text-[#D6C8B8]">
              <span>Subtotal</span>
              <span className="tabular-nums text-[#FAF6F0]">${subtotal.toFixed(2)}</span>
            </div>
            {promoCode && discountAmount > 0 && (
              <div className="flex justify-between text-[#D6C8B8]">
                <span>Promo ({promoCode})</span>
                <span className="tabular-nums text-[#B87D4B]">-${discountAmount.toFixed(2)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#D6C8B8]">
              <span>Shipping</span>
              <span className="tabular-nums text-[#FAF6F0]">
                {finalShipping === 0 ? 'Complimentary' : `$${finalShipping.toFixed(2)}`}
              </span>
            </div>
            <div className="flex justify-between border-t border-[#FAF6F0]/15 pt-3 text-lg font-semibold">
              <span>Total</span>
              <span className="tabular-nums">${finalTotal.toFixed(2)}</span>
            </div>
          </div>

          <button
            type="submit"
            className="h-12 w-full rounded-xl bg-[#FAF6F0] text-sm font-semibold text-[#1E1410] inline-flex items-center justify-center gap-2 hover:bg-[#E7DDD0] transition-colors"
          >
            <Lock className="h-4 w-4" />
            <span>Place Preview Order</span>
          </button>
        </aside>
      </form>
    </div>
  );
};
