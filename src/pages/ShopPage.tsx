import React, { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, SlidersHorizontal, X } from 'lucide-react';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { CategorySlug } from '../types/shop';
import { ProductCard } from '../components/ProductCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export const ShopPage: React.FC = () => {
  const [searchParams, setSearchParams] = useSearchParams();
  const initialCategory = (searchParams.get('category') as CategorySlug) || 'all';
  const initialQuery = searchParams.get('q') || '';

  const [selectedCategory, setSelectedCategory] = useState<CategorySlug>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialQuery);
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  useEffect(() => {
    const urlCat = (searchParams.get('category') as CategorySlug) || 'all';
    const urlQuery = searchParams.get('q') || '';
    setSelectedCategory(urlCat);
    setSearchQuery(urlQuery);
  }, [searchParams]);

  const handleCategoryChange = (cat: CategorySlug) => {
    setSelectedCategory(cat);
    const next = new URLSearchParams(searchParams);
    if (cat === 'all') next.delete('category');
    else next.set('category', cat);
    setSearchParams(next, { replace: true });
  };

  const handleQueryChange = (val: string) => {
    setSearchQuery(val);
    const next = new URLSearchParams(searchParams);
    if (!val.trim()) next.delete('q');
    else next.set('q', val);
    setSearchParams(next, { replace: true });
  };

  const resetFilters = () => {
    setSelectedCategory('all');
    setSearchQuery('');
    setSortBy('featured');
    setSearchParams({}, { replace: true });
  };

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    const list = PRODUCTS.filter((product) => {
      const catMatch =
        selectedCategory === 'all' ||
        product.category === selectedCategory ||
        (selectedCategory === 'mens-fashion' && product.collections.includes('mens')) ||
        (selectedCategory === 'womens-fashion' && product.collections.includes('womens'));

      if (!catMatch) return false;
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.categoryLabel.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q)
      );
    });

    if (sortBy === 'price-asc') return [...list].sort((a, b) => a.price - b.price);
    if (sortBy === 'price-desc') return [...list].sort((a, b) => b.price - a.price);
    if (sortBy === 'rating') return [...list].sort((a, b) => b.rating - a.rating);
    return list;
  }, [selectedCategory, searchQuery, sortBy]);

  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="rounded-[28px] bg-[#1E1410] text-[#FAF6F0] px-6 py-10 sm:px-10 sm:py-12"
      >
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8B8]">Winter Archive</p>
        <div className="mt-2 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
          <div>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium">
              Shop NORA Collection
            </h1>
            <p className="mt-2.5 max-w-xl text-sm sm:text-base text-[#D6C8B8]">
              Explore brushed winter hoodies, wool overcoats, technical parkas, and cold-weather leather footwear.
            </p>
          </div>
          <p className="text-xs sm:text-sm tabular-nums text-[#D6C8B8]">
            Showing <strong className="text-[#FAF6F0]">{filteredProducts.length}</strong> of {PRODUCTS.length} pieces
          </p>
        </div>
      </motion.div>

      {/* Filter & Search Toolbar */}
      <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-[#1E1410]/12 pb-6">
        <div className="flex flex-wrap items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleCategoryChange('all')}
            className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
              selectedCategory === 'all'
                ? 'bg-[#1E1410] text-[#FAF6F0]'
                : 'bg-[#FAF6F0] text-[#5C4D43] border border-[#1E1410]/10 hover:text-[#1E1410]'
            }`}
          >
            All Pieces
          </button>
          {CATEGORIES.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => handleCategoryChange(cat.id)}
              className={`rounded-xl px-4 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                selectedCategory === cat.id
                  ? 'bg-[#1E1410] text-[#FAF6F0]'
                  : 'bg-[#FAF6F0] text-[#5C4D43] border border-[#1E1410]/10 hover:text-[#1E1410]'
              }`}
            >
              {cat.title}
            </button>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
          <div className="relative flex-1 sm:w-64">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6E5E53]" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => handleQueryChange(e.target.value)}
              placeholder="Filter by keyword..."
              aria-label="Filter products by keyword"
              className="h-10 w-full rounded-xl border border-[#1E1410]/15 bg-[#FAF6F0] pl-10 pr-8 text-sm text-[#1E1410] placeholder:text-[#6E5E53] focus:border-[#1E1410] focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => handleQueryChange('')}
                aria-label="Clear search"
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#6E5E53] hover:text-[#1E1410]"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>

          <div className="relative flex items-center">
            <SlidersHorizontal className="pointer-events-none absolute left-3.5 h-4 w-4 text-[#6E5E53]" />
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort products"
              className="h-10 rounded-xl border border-[#1E1410]/15 bg-[#FAF6F0] pl-10 pr-4 text-sm font-medium text-[#1E1410] focus:border-[#1E1410] focus:outline-none"
            >
              <option value="featured">Sort: Featured</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Top Rated</option>
            </select>
          </div>
        </div>
      </div>

      {/* Results */}
      {filteredProducts.length === 0 ? (
        <div className="mt-12 rounded-3xl bg-[#FAF6F0] border border-[#1E1410]/10 px-6 py-16 text-center">
          <h2 className="font-display text-3xl font-semibold text-[#1E1410]">No matching pieces found</h2>
          <p className="mt-2 text-sm text-[#6E5E53]">
            Try clearing your search term or exploring another winter category.
          </p>
          <button
            type="button"
            onClick={resetFilters}
            className="mt-6 h-11 rounded-xl bg-[#1E1410] px-6 text-sm font-medium text-[#FAF6F0] hover:bg-[#34241D] transition-colors"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredProducts.map((product, index) => (
            <ProductCard key={product.id} product={product} variant="grid" index={index} />
          ))}
        </div>
      )}
    </div>
  );
};
