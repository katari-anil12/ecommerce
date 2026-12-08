import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Search, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { CATEGORIES, PRODUCTS } from '../data/catalog';
import { SmartImage } from './SmartImage';

export const SearchOverlay: React.FC = () => {
  const { isSearchOpen, setIsSearchOpen } = useStore();
  const [query, setQuery] = useState('');
  const navigate = useNavigate();

  const matches = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.shortDescription.toLowerCase().includes(q)
    ).slice(0, 6);
  }, [query]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSearchOpen(false);
    navigate(`/shop${query.trim() ? `?q=${encodeURIComponent(query.trim())}` : ''}`);
  };

  return (
    <AnimatePresence>
      {isSearchOpen && (
        <div className="fixed inset-0 z-50 flex flex-col" role="dialog" aria-modal="true" aria-label="Search NORA">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsSearchOpen(false)}
            className="fixed inset-0 bg-[#120C09]/65 backdrop-blur-xs"
          />

          <motion.div
            initial={{ opacity: 0, y: -24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -24 }}
            transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full bg-[#FAF6F0] text-[#1E1410] border-b border-[#1E1410]/15 shadow-2xl"
          >
            <div className="mx-auto max-w-[1200px] px-4 sm:px-8 py-6">
              <form onSubmit={handleSubmit} className="flex items-center gap-3 border-b border-[#1E1410]/20 pb-3">
                <Search className="h-5 w-5 text-[#6E5E53] shrink-0" />
                <input
                  type="search"
                  autoFocus
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search hoodies, wool coats, insulated boots..."
                  className="w-full bg-transparent text-base sm:text-lg text-[#1E1410] placeholder:text-[#6E5E53]/70 focus:outline-none"
                />
                <button
                  type="submit"
                  className="hidden sm:inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#1E1410] px-4 text-xs font-medium text-[#FAF6F0] hover:bg-[#34241D] whitespace-nowrap"
                >
                  <span>View Results</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <button
                  type="button"
                  onClick={() => setIsSearchOpen(false)}
                  aria-label="Close search"
                  className="flex h-10 w-10 items-center justify-center rounded-full hover:bg-[#1E1410]/8"
                >
                  <X className="h-5 w-5" />
                </button>
              </form>

              <div className="mt-5 flex flex-wrap items-center gap-2">
                <span className="text-xs font-medium text-[#6E5E53] mr-1">Popular Categories:</span>
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => {
                      setIsSearchOpen(false);
                      navigate(`/shop?category=${cat.id}`);
                    }}
                    className="rounded-lg border border-[#1E1410]/15 px-3 py-1.5 text-xs font-medium text-[#1E1410] hover:bg-[#1E1410] hover:text-[#FAF6F0] transition-colors"
                  >
                    {cat.title}
                  </button>
                ))}
              </div>

              <div className="mt-6">
                <p className="text-xs font-medium text-[#6E5E53] mb-3">
                  {query.trim() ? `Matches (${matches.length})` : 'Curated Pieces'}
                </p>
                {matches.length === 0 ? (
                  <p className="py-6 text-sm text-[#6E5E53]">
                    No products matched “{query}”. Try searching for “Hoodie”, “Parka”, or “Shoes”.
                  </p>
                ) : (
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                    {matches.map((p) => (
                      <Link
                        key={p.id}
                        to={`/product/${p.slug}`}
                        onClick={() => setIsSearchOpen(false)}
                        className="group flex flex-col rounded-xl bg-[#EDE6DC]/60 p-2.5 hover:bg-[#EDE6DC] transition-colors"
                      >
                        <div className="aspect-[4/3] overflow-hidden rounded-lg bg-[#E0D6C8]">
                          <SmartImage
                            src={p.image}
                            alt={p.name}
                            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                          />
                        </div>
                        <span className="mt-2.5 text-sm font-semibold text-[#1E1410] line-clamp-1">{p.name}</span>
                        <span className="text-xs font-medium tabular-nums text-[#5C4D43]">${p.price.toFixed(2)}</span>
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
