import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Heart, ShoppingBag, Star } from 'lucide-react';
import { Product } from '../types/shop';
import { useStore } from '../context/StoreContext';
import { SmartImage } from './SmartImage';

interface ProductCardProps {
  product: Product;
  variant?: 'explore' | 'grid';
  featured?: boolean;
  index?: number;
}

export const ProductCard: React.FC<ProductCardProps> = ({
  product,
  variant = 'grid',
  featured = false,
  index = 0,
}) => {
  const navigate = useNavigate();
  const { addToCart, toggleWishlist, isInWishlist } = useStore();
  const wishlisted = isInWishlist(product.id);

  const handleBuyNow = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, { openDrawer: false });
    navigate('/checkout');
  };

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product, { openDrawer: false });
  };

  const handleWishlist = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    toggleWishlist(product.id);
  };

  if (variant === 'explore') {
    return (
      <motion.article
        initial={{ opacity: 0, y: 22 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.15 }}
        transition={{ duration: 0.5, delay: index * 0.08, ease: [0.16, 1, 0.3, 1] }}
        whileHover={{ y: -4 }}
        className={`group relative flex flex-col rounded-3xl bg-[#261A15] text-[#FAF6F0] overflow-hidden border border-[#FAF6F0]/10 transition-shadow duration-300 hover:shadow-[0_24px_50px_rgba(15,10,8,0.35)] ${
          featured ? 'lg:scale-[1.02] lg:shadow-[0_20px_44px_rgba(15,10,8,0.28)]' : ''
        }`}
      >
        <Link
          to={`/product/${product.slug}`}
          className="relative block overflow-hidden bg-[#1B120E] aspect-[4/5]"
        >
          <SmartImage
            src={product.image}
            alt={product.name}
            className={`w-full h-full object-cover ${product.imagePosition || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-105`}
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1E1410]/70 via-transparent to-transparent" />

          <motion.button
            type="button"
            whileTap={{ scale: 0.85 }}
            onClick={handleWishlist}
            aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
            className="absolute top-4 right-4 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#1E1410]/75 text-[#FAF6F0] backdrop-blur-md border border-[#FAF6F0]/15 transition-colors hover:bg-[#FAF6F0] hover:text-[#1E1410] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF6F0]"
          >
            <motion.span
              key={wishlisted ? 'filled' : 'empty'}
              initial={{ scale: 0.7 }}
              animate={{ scale: 1 }}
              transition={{ type: 'spring', stiffness: 450, damping: 18 }}
            >
              <Heart className={`h-4 w-4 ${wishlisted ? 'fill-[#B87D4B] text-[#B87D4B]' : ''}`} />
            </motion.span>
          </motion.button>

          {featured && (
            <span className="absolute top-4 left-4 text-[11px] font-medium tracking-[0.14em] uppercase text-[#FAF6F0]/90 bg-[#1E1410]/75 backdrop-blur-md px-3 py-1.5 rounded-lg border border-[#FAF6F0]/15">
              Signature Pick
            </span>
          )}
        </Link>

        <div className="flex flex-1 flex-col justify-between p-5 sm:p-6">
          <div>
            <div className="flex items-center justify-between gap-2 text-xs text-[#D6C8B8]">
              <span>{product.categoryLabel}</span>
              <span className="inline-flex items-center gap-1 tabular-nums">
                <Star className="h-3.5 w-3.5 fill-[#B87D4B] text-[#B87D4B]" />
                {product.rating.toFixed(1)}
              </span>
            </div>

            <div className="mt-2 flex items-baseline justify-between gap-3">
              <Link
                to={`/product/${product.slug}`}
                className="font-display text-xl sm:text-2xl font-medium tracking-tight text-[#FAF6F0] hover:text-[#D6C8B8] transition-colors line-clamp-1"
              >
                {product.name}
              </Link>
              <span className="text-base sm:text-lg font-semibold tabular-nums text-[#FAF6F0] shrink-0">
                ${product.price.toFixed(2)}
              </span>
            </div>
          </div>

          <div className="mt-5 grid grid-cols-2 gap-2.5">
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleBuyNow}
              className="h-11 rounded-xl bg-[#FAF6F0] text-[#1E1410] text-xs sm:text-sm font-semibold tracking-wide transition-colors hover:bg-[#E7DDD0] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF6F0]"
            >
              Buy Now
            </motion.button>
            <motion.button
              type="button"
              whileTap={{ scale: 0.97 }}
              onClick={handleAddToCart}
              className="h-11 rounded-xl border border-[#FAF6F0]/25 bg-transparent text-[#FAF6F0] text-xs sm:text-sm font-medium inline-flex items-center justify-center gap-1.5 transition-colors hover:bg-[#FAF6F0]/10 whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FAF6F0]"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              Add to Cart
            </motion.button>
          </div>
        </div>
      </motion.article>
    );
  }

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.45, delay: Math.min(index * 0.06, 0.3), ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -3 }}
      className="group flex flex-col rounded-2xl bg-[#FAF6F0] border border-[#1E1410]/10 overflow-hidden transition-shadow duration-300 hover:shadow-[0_18px_38px_rgba(30,20,16,0.08)]"
    >
      <Link to={`/product/${product.slug}`} className="relative block aspect-[4/5] bg-[#E5DDD2] overflow-hidden">
        <SmartImage
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover ${product.imagePosition || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-105`}
        />

        <motion.button
          type="button"
          whileTap={{ scale: 0.85 }}
          onClick={handleWishlist}
          aria-label={wishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          className="absolute top-3.5 right-3.5 z-10 flex h-10 w-10 items-center justify-center rounded-full bg-[#FAF6F0]/90 text-[#1E1410] backdrop-blur-sm border border-[#1E1410]/10 transition-colors hover:bg-[#1E1410] hover:text-[#FAF6F0] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1410]"
        >
          <Heart className={`h-4 w-4 ${wishlisted ? 'fill-[#B87D4B] text-[#B87D4B]' : ''}`} />
        </motion.button>
      </Link>

      <div className="flex flex-1 flex-col justify-between p-4 sm:p-5">
        <div>
          <div className="flex items-center justify-between gap-2 text-xs text-[#6E5E53]">
            <div className="flex items-center gap-1.5 truncate">
              <span>{product.categoryLabel}</span>
              {product.badge && (
                <>
                  <span aria-hidden="true">·</span>
                  <span className="font-semibold text-[#9A5B2A]">{product.badge}</span>
                </>
              )}
            </div>
            <span className="inline-flex items-center gap-1 tabular-nums text-[#1E1410] font-medium shrink-0">
              <Star className="h-3.5 w-3.5 fill-[#B87D4B] text-[#B87D4B]" />
              {product.rating.toFixed(1)}
            </span>
          </div>

          <Link
            to={`/product/${product.slug}`}
            className="mt-1.5 block text-base font-semibold text-[#1E1410] hover:text-[#6E5E53] transition-colors line-clamp-1"
          >
            {product.name}
          </Link>

          <div className="mt-1.5 flex items-baseline gap-2 tabular-nums">
            <span className="text-[15px] font-semibold text-[#1E1410]">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-xs text-[#6E5E53] line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>
        </div>

        <motion.button
          type="button"
          whileTap={{ scale: 0.97 }}
          onClick={handleAddToCart}
          className="mt-4 h-11 w-full rounded-xl bg-[#1E1410] text-[#FAF6F0] text-sm font-medium inline-flex items-center justify-center gap-2 transition-colors hover:bg-[#34241D] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1410]"
        >
          <ShoppingBag className="h-4 w-4" />
          Add to Cart
        </motion.button>
      </div>
    </motion.article>
  );
};
