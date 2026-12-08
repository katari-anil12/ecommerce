import React, { useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Heart, Menu, Search, ShoppingBag, User, X } from 'lucide-react';
import { useStore } from '../context/StoreContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/shop', label: 'Shop' },
  { to: '/categories', label: 'Category' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact Us' },
];

export const Navbar: React.FC = () => {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();
  const { cartCount, wishlistCount, cartBumpKey, setIsCartOpen, setIsSearchOpen, setIsProfileOpen } = useStore();

  const closeMobile = () => setMobileOpen(false);

  return (
    <header className="sticky top-0 z-40 w-full bg-[#EDE6DC]/90 backdrop-blur-md border-b border-[#1E1410]/10">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between gap-4 sm:gap-8 px-4 sm:px-8 lg:px-12">
        {/* Zone 1: Brand Title */}
        <Link
          to="/"
          onClick={closeMobile}
          className="font-display text-2xl sm:text-[28px] font-semibold tracking-[0.22em] text-[#1E1410] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1410] rounded-md"
        >
          NORA
        </Link>

        {/* Zone 2: Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className={({ isActive }) =>
                `relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors ${
                  isActive ? 'text-[#1E1410]' : 'text-[#5C4D43] hover:text-[#1E1410]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span>{item.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="nora-nav-underline"
                      className="absolute left-0 right-0 -bottom-0.5 h-[1.5px] bg-[#1E1410]"
                      transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        {/* Zone 3: Interactive Actions */}
        <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
          <button
            type="button"
            onClick={() => setIsSearchOpen(true)}
            aria-label="Search catalog"
            className="flex h-10 w-10 items-center justify-center rounded-full text-[#1E1410] transition-colors hover:bg-[#1E1410]/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1410]"
          >
            <Search className="h-[18px] w-[18px]" />
          </button>

          <Link
            to="/wishlist"
            aria-label={`Wishlist (${wishlistCount} saved items)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#1E1410] transition-colors hover:bg-[#1E1410]/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1410]"
          >
            <Heart className={`h-[18px] w-[18px] ${location.pathname === '/wishlist' ? 'fill-[#1E1410]' : ''}`} />
            {wishlistCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#B87D4B] px-1 text-[10px] font-bold tabular-nums text-[#FAF6F0]">
                {wishlistCount}
              </span>
            )}
          </Link>

          <motion.button
            key={cartBumpKey}
            type="button"
            initial={cartBumpKey > 0 ? { scale: 1.2 } : false}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 450, damping: 18 }}
            onClick={() => setIsCartOpen(true)}
            aria-label={`Shopping bag (${cartCount} items)`}
            className="relative flex h-10 w-10 items-center justify-center rounded-full text-[#1E1410] transition-colors hover:bg-[#1E1410]/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1410]"
          >
            <ShoppingBag className="h-[18px] w-[18px]" />
            {cartCount > 0 && (
              <span className="absolute top-1 right-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#1E1410] px-1 text-[10px] font-bold tabular-nums text-[#FAF6F0]">
                {cartCount}
              </span>
            )}
          </motion.button>

          <button
            type="button"
            onClick={() => setIsProfileOpen(true)}
            aria-label="Account and order history"
            className="hidden sm:flex h-10 w-10 items-center justify-center rounded-full text-[#1E1410] transition-colors hover:bg-[#1E1410]/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1410]"
          >
            <User className="h-[18px] w-[18px]" />
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            className="flex lg:hidden h-11 w-11 items-center justify-center rounded-full text-[#1E1410] transition-colors hover:bg-[#1E1410]/8 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1E1410]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            className="lg:hidden border-t border-[#1E1410]/10 bg-[#EDE6DC] px-4 py-5 shadow-xl"
          >
            <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  onClick={closeMobile}
                  className={({ isActive }) =>
                    `flex h-12 items-center justify-between rounded-xl px-4 text-base font-medium transition-colors ${
                      isActive ? 'bg-[#1E1410] text-[#FAF6F0]' : 'text-[#1E1410] hover:bg-[#1E1410]/6'
                    }`
                  }
                >
                  <span>{item.label}</span>
                </NavLink>
              ))}
              <button
                type="button"
                onClick={() => {
                  closeMobile();
                  setIsProfileOpen(true);
                }}
                className="flex h-12 items-center gap-3 rounded-xl px-4 text-base font-medium text-[#1E1410] hover:bg-[#1E1410]/6 text-left"
              >
                <User className="h-4 w-4" />
                <span>Account & Orders</span>
              </button>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
