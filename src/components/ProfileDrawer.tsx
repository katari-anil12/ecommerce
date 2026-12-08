import React from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Package, ShoppingBag, Tag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const ProfileDrawer: React.FC = () => {
  const navigate = useNavigate();
  const {
    isProfileOpen,
    setIsProfileOpen,
    orders,
    wishlistCount,
    cartCount,
    promoCode,
    applyPromoCode,
    showToast,
  } = useStore();

  const handleActivateOffer = () => {
    const res = applyPromoCode('NORA10');
    showToast('Welcome Offer Applied', res.message);
  };

  return (
    <AnimatePresence>
      {isProfileOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Account and Order History"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsProfileOpen(false)}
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
                <User className="h-5 w-5" />
                <h2 className="font-display text-2xl font-semibold">NORA Member</h2>
              </div>
              <button
                type="button"
                onClick={() => setIsProfileOpen(false)}
                aria-label="Close account drawer"
                className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#1E1410]/8 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto px-6 py-6 space-y-6">
              <div className="rounded-2xl bg-[#1E1410] text-[#FAF6F0] p-5">
                <p className="text-xs text-[#D6C8B8]">New Member Privilege</p>
                <p className="mt-1 font-display text-2xl font-semibold">Extra 10% Off Winter Collection</p>
                <p className="mt-1.5 text-xs text-[#D6C8B8]/85">
                  Includes 7-day complimentary returns on all hoodies, coats, and footwear.
                </p>
                <button
                  type="button"
                  onClick={handleActivateOffer}
                  className="mt-4 inline-flex h-10 items-center gap-2 rounded-xl bg-[#FAF6F0] px-4 text-xs font-semibold text-[#1E1410] hover:bg-[#E7DDD0] transition-colors"
                >
                  <Tag className="h-3.5 w-3.5" />
                  <span>{promoCode === 'NORA10' ? 'NORA10 Active in Bag' : 'Apply Code NORA10'}</span>
                </button>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate('/wishlist');
                  }}
                  className="flex flex-col items-start rounded-2xl border border-[#1E1410]/12 bg-[#EDE6DC]/60 p-4 text-left hover:bg-[#EDE6DC] transition-colors"
                >
                  <Heart className="h-4 w-4 text-[#1E1410]" />
                  <span className="mt-3 text-lg font-semibold tabular-nums">{wishlistCount}</span>
                  <span className="text-xs text-[#6E5E53]">Saved Wishlist Items</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setIsProfileOpen(false);
                    navigate('/cart');
                  }}
                  className="flex flex-col items-start rounded-2xl border border-[#1E1410]/12 bg-[#EDE6DC]/60 p-4 text-left hover:bg-[#EDE6DC] transition-colors"
                >
                  <ShoppingBag className="h-4 w-4 text-[#1E1410]" />
                  <span className="mt-3 text-lg font-semibold tabular-nums">{cartCount}</span>
                  <span className="text-xs text-[#6E5E53]">Items in Bag</span>
                </button>
              </div>

              <div>
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-sm font-semibold">Recent Orders</h3>
                  <span className="text-xs text-[#6E5E53] tabular-nums">{orders.length} total</span>
                </div>

                {orders.length === 0 ? (
                  <div className="rounded-2xl border border-[#1E1410]/10 p-5 text-center">
                    <Package className="mx-auto h-6 w-6 text-[#6E5E53]" />
                    <p className="mt-2 text-sm font-medium">No orders placed yet</p>
                    <p className="mt-1 text-xs text-[#6E5E53]">
                      Completed orders from checkout appear here with full tracking summaries.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {orders.map((order) => (
                      <div
                        key={order.orderNumber}
                        className="rounded-2xl border border-[#1E1410]/12 bg-[#EDE6DC]/40 p-4 space-y-2"
                      >
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-semibold tabular-nums">{order.orderNumber}</span>
                          <span className="text-[#9A5B2A] font-medium">{order.status}</span>
                        </div>
                        <p className="text-xs text-[#6E5E53]">
                          {new Date(order.createdAt).toLocaleDateString()} · {order.items.length}{' '}
                          {order.items.length === 1 ? 'item' : 'items'}
                        </p>
                        <div className="flex items-center justify-between pt-1 border-t border-[#1E1410]/10 text-sm font-semibold tabular-nums">
                          <span>Total</span>
                          <span>${order.total.toFixed(2)}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
