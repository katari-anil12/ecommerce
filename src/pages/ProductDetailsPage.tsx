import React, { useEffect, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  ChevronRight,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { getProductByIdOrSlug, PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';
import { ProductCard } from '../components/ProductCard';

export const ProductDetailsPage: React.FC = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const product = id ? getProductByIdOrSlug(id) : undefined;
  const { addToCart, toggleWishlist, isInWishlist } = useStore();

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedSize, setSelectedSize] = useState('');
  const [selectedColor, setSelectedColor] = useState('');
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (product) {
      setSelectedImage(0);
      setSelectedSize(product.sizes[0] ?? 'M');
      setSelectedColor(product.colors[0]?.name ?? 'Espresso');
      setQuantity(1);
    }
  }, [product]);

  if (!product) {
    return (
      <div className="mx-auto max-w-[1200px] px-4 sm:px-8 py-20 text-center">
        <h1 className="font-display text-4xl font-semibold text-[#1E1410]">Piece Not Found</h1>
        <p className="mt-3 text-sm text-[#5C4D43]">
          The requested item could not be located in the current archive.
        </p>
        <Link
          to="/shop"
          className="mt-6 inline-flex h-11 items-center gap-2 rounded-xl bg-[#1E1410] px-6 text-sm font-medium text-[#FAF6F0]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Return to Shop</span>
        </Link>
      </div>
    );
  }

  const wishlisted = isInWishlist(product.id);
  const related = PRODUCTS.filter((p) => p.id !== product.id).slice(0, 4);

  const handleAdd = () => {
    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
      openDrawer: true,
    });
  };

  const handleBuyNow = () => {
    addToCart(product, {
      size: selectedSize,
      color: selectedColor,
      quantity,
      openDrawer: false,
    });
    navigate('/checkout');
  };

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-8 sm:py-12">
      {/* Breadcrumb */}
      <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[#6E5E53]">
        <Link to="/" className="hover:text-[#1E1410]">
          Home
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <Link to={`/shop?category=${product.category}`} className="hover:text-[#1E1410]">
          {product.categoryLabel}
        </Link>
        <ChevronRight className="h-3.5 w-3.5" />
        <span className="font-medium text-[#1E1410] truncate">{product.name}</span>
      </nav>

      {/* Main Split Module */}
      <div className="mt-6 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
        {/* Left Gallery */}
        <div className="lg:col-span-7 space-y-4">
          <motion.div
            key={selectedImage}
            initial={{ opacity: 0.7 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.3 }}
            className="aspect-[4/5] overflow-hidden rounded-3xl bg-[#261A15]"
          >
            <SmartImage
              src={product.gallery[selectedImage] || product.image}
              alt={product.name}
              loading="eager"
              className="h-full w-full object-cover"
            />
          </motion.div>

          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {product.gallery.map((imgUrl, idx) => (
              <button
                key={`${imgUrl}-${idx}`}
                type="button"
                onClick={() => setSelectedImage(idx)}
                className={`aspect-[4/3] overflow-hidden rounded-2xl border-2 transition-all ${
                  selectedImage === idx ? 'border-[#1E1410] opacity-100' : 'border-transparent opacity-70 hover:opacity-100'
                }`}
              >
                <SmartImage src={imgUrl} alt={`${product.name} view ${idx + 1}`} className="h-full w-full object-cover" />
              </button>
            ))}
          </div>
        </div>

        {/* Right Contiguous Purchase Module */}
        <div className="lg:col-span-5 lg:sticky lg:top-24 rounded-3xl bg-[#FAF6F0] border border-[#1E1410]/10 p-6 sm:p-8">
          <div className="flex items-center justify-between gap-2 text-xs text-[#6E5E53]">
            <div className="flex items-center gap-2">
              <span>{product.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span>{product.inStock ? 'In Stock' : 'Waitlist'}</span>
            </div>
            <span className="inline-flex items-center gap-1 font-medium text-[#1E1410] tabular-nums">
              <Star className="h-3.5 w-3.5 fill-[#B87D4B] text-[#B87D4B]" />
              {product.rating.toFixed(1)} ({product.reviewCount})
            </span>
          </div>

          <h1 className="mt-2 font-display text-3xl sm:text-4xl font-semibold text-[#1E1410]">
            {product.name}
          </h1>

          <div className="mt-3 flex items-baseline gap-3 tabular-nums">
            <span className="text-2xl font-semibold text-[#1E1410]">${product.price.toFixed(2)}</span>
            {product.originalPrice && (
              <span className="text-base text-[#6E5E53] line-through">${product.originalPrice.toFixed(2)}</span>
            )}
          </div>

          <p className="mt-4 text-sm leading-relaxed text-[#5C4D43]">{product.description}</p>

          {/* Color Selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1E1410]">Color</span>
              <span className="text-[#6E5E53]">{selectedColor}</span>
            </div>
            <div className="mt-2.5 flex items-center gap-2.5">
              {product.colors.map((c) => (
                <button
                  key={c.name}
                  type="button"
                  onClick={() => setSelectedColor(c.name)}
                  aria-label={`Select color ${c.name}`}
                  className={`flex h-9 w-9 items-center justify-center rounded-full border-2 transition-transform ${
                    selectedColor === c.name ? 'border-[#1E1410] scale-105' : 'border-transparent'
                  }`}
                >
                  <span
                    className="h-6 w-6 rounded-full border border-[#1E1410]/15"
                    style={{ backgroundColor: c.hex }}
                  />
                </button>
              ))}
            </div>
          </div>

          {/* Size Selector */}
          <div className="mt-6">
            <div className="flex items-center justify-between text-xs">
              <span className="font-semibold text-[#1E1410]">Size</span>
              <span className="text-[#6E5E53]">Selected: {selectedSize}</span>
            </div>
            <div className="mt-2.5 flex flex-wrap gap-2">
              {product.sizes.map((sz) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setSelectedSize(sz)}
                  className={`min-w-[48px] h-10 rounded-xl px-3 text-xs font-semibold transition-colors ${
                    selectedSize === sz
                      ? 'bg-[#1E1410] text-[#FAF6F0]'
                      : 'border border-[#1E1410]/15 bg-white/70 text-[#1E1410] hover:border-[#1E1410]'
                  }`}
                >
                  {sz}
                </button>
              ))}
            </div>
          </div>

          {/* Quantity & Actions */}
          <div className="mt-7 space-y-3">
            <div className="flex items-center gap-3">
              <div className="inline-flex h-12 items-center rounded-xl border border-[#1E1410]/20 bg-white/70">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-12 w-11 items-center justify-center text-[#1E1410] hover:bg-[#1E1410]/5"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="flex h-12 w-11 items-center justify-center text-[#1E1410] hover:bg-[#1E1410]/5"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="flex-1 h-12 rounded-xl bg-[#1E1410] text-sm font-semibold text-[#FAF6F0] inline-flex items-center justify-center gap-2 hover:bg-[#34241D] transition-colors"
              >
                <ShoppingBag className="h-4 w-4" />
                <span>Add to Cart</span>
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(product.id)}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Save to wishlist'}
                className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#1E1410]/20 text-[#1E1410] hover:bg-[#1E1410]/6 transition-colors"
              >
                <Heart className={`h-5 w-5 ${wishlisted ? 'fill-[#B87D4B] text-[#B87D4B]' : ''}`} />
              </button>
            </div>

            <button
              type="button"
              onClick={handleBuyNow}
              className="h-12 w-full rounded-xl border border-[#1E1410] bg-transparent text-sm font-semibold text-[#1E1410] hover:bg-[#1E1410] hover:text-[#FAF6F0] transition-colors"
            >
              Buy Now
            </button>
          </div>

          {/* Materials & Guarantees */}
          <div className="mt-7 space-y-4 border-t border-[#1E1410]/12 pt-6">
            <div>
              <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-[#1E1410]">
                Materials & Construction
              </h2>
              <ul className="mt-2.5 space-y-1.5 text-xs text-[#5C4D43]">
                {product.materials.map((m) => (
                  <li key={m} className="flex items-center gap-2">
                    <Check className="h-3.5 w-3.5 text-[#9A5B2A] shrink-0" />
                    <span>{m}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-xs text-[#5C4D43]">
              <span className="font-semibold text-[#1E1410]">Care: </span>
              {product.care}
            </div>

            <div className="grid grid-cols-2 gap-3 pt-2 text-xs text-[#5C4D43]">
              <div className="flex items-center gap-2 rounded-xl bg-[#EDE6DC]/70 p-3">
                <Truck className="h-4 w-4 text-[#1E1410] shrink-0" />
                <span>Free delivery over $75</span>
              </div>
              <div className="flex items-center gap-2 rounded-xl bg-[#EDE6DC]/70 p-3">
                <ShieldCheck className="h-4 w-4 text-[#1E1410] shrink-0" />
                <span>7-day easy returns</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Related Pieces */}
      <section className="mt-20">
        <h2 className="font-display text-3xl sm:text-4xl font-semibold text-[#1E1410]">Complete the Look</h2>
        <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {related.map((item, idx) => (
            <ProductCard key={item.id} product={item} variant="grid" index={idx} />
          ))}
        </div>
      </section>
    </div>
  );
};
