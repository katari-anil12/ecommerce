import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, Mail, MapPin, Phone, Youtube } from 'lucide-react';
import { useStore } from '../context/StoreContext';

export const Footer: React.FC = () => {
  const { showToast } = useStore();

  return (
    <footer className="mt-16 bg-[#1E1410] text-[#FAF6F0]">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-14 sm:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          <div className="lg:col-span-4 space-y-4">
            <Link to="/" className="font-display text-3xl font-semibold tracking-[0.22em] text-[#FAF6F0]">
              NORA
            </Link>
            <p className="max-w-sm text-sm leading-relaxed text-[#D6C8B8]">
              Architectural winter silhouettes crafted in brushed organic fleece, double-faced virgin wool, and cold-weather leather. Designed for quiet warmth.
            </p>
            <div className="flex items-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => showToast('NORA Instagram', '@nora.atelier — Winter 2026 lookbook live.')}
                aria-label="NORA on Instagram"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF6F0]/20 text-[#FAF6F0] hover:bg-[#FAF6F0] hover:text-[#1E1410] transition-colors"
              >
                <Instagram className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => showToast('NORA Film Journal', 'Campaign films streaming on NORA Studio.')}
                aria-label="NORA on YouTube"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF6F0]/20 text-[#FAF6F0] hover:bg-[#FAF6F0] hover:text-[#1E1410] transition-colors"
              >
                <Youtube className="h-4 w-4" />
              </button>
              <Link
                to="/contact"
                aria-label="Email NORA Support"
                className="flex h-10 w-10 items-center justify-center rounded-full border border-[#FAF6F0]/20 text-[#FAF6F0] hover:bg-[#FAF6F0] hover:text-[#1E1410] transition-colors"
              >
                <Mail className="h-4 w-4" />
              </Link>
            </div>
          </div>

          <div className="lg:col-span-2 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6C8B8]">About</h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6F0]/85">
              <li>
                <Link to="/about" className="hover:text-[#FAF6F0] hover:underline">
                  Our Story
                </Link>
              </li>
              <li>
                <Link to="/about#materials" className="hover:text-[#FAF6F0] hover:underline">
                  Materials & Craft
                </Link>
              </li>
              <li>
                <Link to="/categories" className="hover:text-[#FAF6F0] hover:underline">
                  Winter Lookbook
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#FAF6F0] hover:underline">
                  Atelier Locations
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6C8B8]">Shopping</h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6F0]/85">
              <li>
                <Link to="/shop" className="hover:text-[#FAF6F0] hover:underline">
                  All Winter Pieces
                </Link>
              </li>
              <li>
                <Link to="/shop?category=hoodies" className="hover:text-[#FAF6F0] hover:underline">
                  Heavyweight Hoodies
                </Link>
              </li>
              <li>
                <Link to="/shop?category=jackets" className="hover:text-[#FAF6F0] hover:underline">
                  Tailored Jackets
                </Link>
              </li>
              <li>
                <Link to="/shop?category=shoes" className="hover:text-[#FAF6F0] hover:underline">
                  Insulated Footwear
                </Link>
              </li>
              <li>
                <Link to="/wishlist" className="hover:text-[#FAF6F0] hover:underline">
                  Saved Wishlist
                </Link>
              </li>
            </ul>
          </div>

          <div className="lg:col-span-3 space-y-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#D6C8B8]">
              Customer Support
            </h3>
            <ul className="space-y-2.5 text-sm text-[#FAF6F0]/85">
              <li>
                <Link to="/contact" className="hover:text-[#FAF6F0] hover:underline">
                  7-Day Easy Returns
                </Link>
              </li>
              <li>
                <Link to="/cart" className="hover:text-[#FAF6F0] hover:underline">
                  Shipping & Bag
                </Link>
              </li>
              <li className="flex items-center gap-2 text-[#D6C8B8]">
                <MapPin className="h-3.5 w-3.5 shrink-0" />
                <span>42 Kronprinsensgade, Copenhagen</span>
              </li>
              <li className="flex items-center gap-2 text-[#D6C8B8]">
                <Phone className="h-3.5 w-3.5 shrink-0" />
                <span className="tabular-nums">+45 33 14 82 90</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-[#FAF6F0]/12 pt-6 text-xs text-[#D6C8B8]/80">
          <p>© {new Date().getFullYear()} NORA Studio. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <Link to="/contact" className="hover:text-[#FAF6F0]">
              Privacy & Terms
            </Link>
            <Link to="/about" className="hover:text-[#FAF6F0]">
              Sustainability
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
};
