import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { CATEGORIES } from '../data/catalog';
import { SmartImage } from '../components/SmartImage';

export const CategoriesPage: React.FC = () => {
  return (
    <div className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 py-10 sm:py-14">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
        className="max-w-2xl"
      >
        <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#6E5E53]">Collections Directory</p>
        <h1 className="mt-2 font-display text-4xl sm:text-5xl lg:text-6xl font-semibold text-[#1E1410]">
          Winter Categories
        </h1>
        <p className="mt-3 text-sm sm:text-base text-[#5C4D43]">
          Browse every NORA department engineered for cold climates—from heavy brushed fleece to weather-sealed outerwear and lug-sole footwear.
        </p>
      </motion.div>

      <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
        {CATEGORIES.map((category, idx) => (
          <motion.div
            key={category.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45, delay: idx * 0.06, ease: [0.16, 1, 0.3, 1] }}
          >
            <Link
              to={`/shop?category=${category.id}`}
              className="group flex flex-col overflow-hidden rounded-3xl bg-[#1E1410] text-[#FAF6F0] border border-[#1E1410]/10"
            >
              <div className="relative aspect-[4/3] overflow-hidden bg-[#261A15]">
                <SmartImage
                  src={category.image}
                  alt={category.title}
                  className={`h-full w-full object-cover ${category.imagePosition || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#1E1410]/80 via-transparent to-transparent" />
              </div>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <div className="flex items-center justify-between text-xs text-[#D6C8B8]">
                    <span>{category.subtitle}</span>
                    <span className="tabular-nums">{category.itemCount} Pieces</span>
                  </div>
                  <h2 className="mt-2 font-display text-3xl font-medium">{category.title}</h2>
                  <p className="mt-2 text-sm text-[#D6C8B8]/90 leading-relaxed">{category.editorialNote}</p>
                </div>

                <div className="mt-5 inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] text-[#FAF6F0] group-hover:text-[#D6C8B8] transition-colors">
                  <span>Shop {category.title}</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  );
};
