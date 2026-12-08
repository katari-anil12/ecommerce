import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { ASSETS } from '../data/catalog';
import { SmartImage } from '../components/SmartImage';

export const AboutPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-10 sm:py-14 space-y-16">
      <motion.section
        initial={{ opacity: 0, y: 18 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch rounded-[32px] bg-[#1E1410] text-[#FAF6F0] p-6 sm:p-10 lg:p-14"
      >
        <div className="lg:col-span-6 flex flex-col justify-center space-y-5">
          <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8B8]">Our Atelier</p>
          <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.06]">
            Architectural Winter Wear Without Excess.
          </h1>
          <p className="text-sm sm:text-base leading-relaxed text-[#D6C8B8]">
            NORA was established in Copenhagen with one focused ambition: build cold-weather garments that honor both Nordic utility and quiet editorial poise. Every seam, collar height, and fabric weight is tested in coastal winter wind before entering our collection.
          </p>
          <div className="pt-2">
            <Link
              to="/shop"
              className="inline-flex h-12 items-center gap-2 rounded-xl bg-[#FAF6F0] px-7 text-sm font-semibold text-[#1E1410] hover:bg-[#E7DDD0] transition-colors"
            >
              <span>Explore the Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>

        <div className="lg:col-span-6 aspect-[4/3] lg:aspect-auto min-h-[340px] overflow-hidden rounded-2xl bg-[#261A15]">
          <SmartImage
            src={ASSETS.promoEditorial}
            alt="NORA winter atelier campaign"
            loading="eager"
            className="h-full w-full object-cover"
          />
        </div>
      </motion.section>

      <section id="materials" className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="rounded-3xl bg-[#FAF6F0] border border-[#1E1410]/10 p-7">
          <p className="font-display text-4xl font-semibold text-[#1E1410]">01.</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-[#1E1410]">Dense Organic Fleece</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C4D43]">
            Our hoodies are milled from 480gsm long-staple organic cotton, double-brushed on the interior so warmth stays close while the exterior maintains crisp structure.
          </p>
        </div>

        <div className="rounded-3xl bg-[#FAF6F0] border border-[#1E1410]/10 p-7">
          <p className="font-display text-4xl font-semibold text-[#1E1410]">02.</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-[#1E1410]">Responsible Wool & Suede</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C4D43]">
            We partner exclusively with traceable European mills for our virgin wool overcoats and weather-treated Italian suede boots.
          </p>
        </div>

        <div className="rounded-3xl bg-[#FAF6F0] border border-[#1E1410]/10 p-7">
          <p className="font-display text-4xl font-semibold text-[#1E1410]">03.</p>
          <h2 className="mt-3 font-display text-2xl font-semibold text-[#1E1410]">7-Day Return Promise</h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[#5C4D43]">
            Every piece should feel right from the first morning you put it on. Enjoy seven days of effortless returns and exchanges on every order.
          </p>
        </div>
      </section>
    </div>
  );
};
