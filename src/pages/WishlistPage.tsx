import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Heart } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { PRODUCTS } from '../data/catalog';
import { ProductCard } from '../components/ProductCard';

export const WishlistPage: React.FC = () => {
  const { wishlist, addToCart, showToast } = useStore();
  const savedProducts = PRODUCTS.filter((p) => wishlist.includes(p.id));

  const handleMoveAllToBag = () => {
    savedProducts.forEach((p) => addToCart(p, { openDrawer: false }));
    showToast('Moved Wishlist to Bag', `${savedProducts.length} items added.`);
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
        className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 border-b border-[#1E1410]/12 pb-6"
      >
        <div>
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E5E53]">Saved Pieces</p>
          <h1 className="mt-1 font-display text-4xl sm:text-5xl font-semibold text-[#1E1410]">Your Wishlist</h1>
        </div>
        {savedProducts.length > 0 && (
          <button
            type="button"
            onClick={handleMoveAllToBag}
            className="h-11 rounded-xl bg-[#1E1410] px-6 text-sm font-medium text-[#FAF6F0] hover:bg-[#34241D] transition-colors whitespace-nowrap"
          >
            Add All to Bag ({savedProducts.length})
          </button>
        )}
      </motion.div>

      {savedProducts.length === 0 ? (
        <div className="mt-12 rounded-3xl bg-[#FAF6F0] border border-[#1E1410]/10 px-6 py-16 text-center">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-[#EDE6DC] text-[#5C4D43]">
            <Heart className="h-6 w-6" />
          </div>
          <h2 className="mt-4 font-display text-3xl font-semibold text-[#1E1410]">No saved pieces yet</h2>
          <p className="mt-2 max-w-md mx-auto text-sm text-[#6E5E53]">
            Tap the heart icon on any hoodie, overcoat, or winter boot to curate your personal wishlist.
          </p>
          <Link
            to="/shop"
            className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#1E1410] px-6 text-sm font-medium text-[#FAF6F0] hover:bg-[#34241D] transition-colors"
          >
            <span>Explore Winter Shop</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {savedProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} variant="grid" index={index} />
          ))}
        </div>
      )}
    </div>
  );
};
