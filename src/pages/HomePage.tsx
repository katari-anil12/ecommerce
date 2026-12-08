import React, { useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ArrowRight, CheckCircle2, Sparkles } from 'lucide-react';
import { ASSETS, CATEGORIES, EXPLORE_PRODUCTS, TRENDING_PRODUCTS } from '../data/catalog';
import { useStore } from '../context/StoreContext';
import { SmartImage } from '../components/SmartImage';
import { ProductCard } from '../components/ProductCard';

const TRENDING_FILTERS = [
  { id: 'all', label: 'All' },
  { id: 'hoodies', label: 'Hoodies' },
  { id: 'jackets', label: 'Jackets' },
  { id: 'shoes', label: 'Shoes' },
  { id: 'accessories', label: 'Accessories' },
] as const;

export const HomePage: React.FC = () => {
  const carouselRef = useRef<HTMLDivElement>(null);
  const { applyPromoCode, promoCode, showToast, subscribeNewsletter, newsletterEmail } = useStore();

  const [trendingFilter, setTrendingFilter] = useState<string>('all');
  const [emailInput, setEmailInput] = useState('');
  const [emailError, setEmailError] = useState<string | null>(null);
  const [subscribedNow, setSubscribedNow] = useState(false);

  const filteredTrending = useMemo(() => {
    if (trendingFilter === 'all') return TRENDING_PRODUCTS.slice(0, 8);
    return TRENDING_PRODUCTS.filter((p) => p.category === trendingFilter);
  }, [trendingFilter]);

  const scrollCarousel = (direction: 'left' | 'right') => {
    if (!carouselRef.current) return;
    const distance = direction === 'left' ? -360 : 360;
    carouselRef.current.scrollBy({ left: distance, behavior: 'smooth' });
  };

  const handleClaimNewUserOffer = () => {
    const result = applyPromoCode('NORA10');
    showToast('Welcome Offer Ready', result.message);
  };

  const handleNewsletterSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = emailInput.trim();
    const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed);
    if (!valid) {
      setEmailError('Please enter a valid email address (e.g. name@domain.com).');
      return;
    }
    setEmailError(null);
    subscribeNewsletter(trimmed);
    setSubscribedNow(true);
    setEmailInput('');
  };

  return (
    <div className="pb-10">
      {/* 1. HERO SECTION */}
      <section className="mx-auto max-w-[1440px] px-3 sm:px-6 lg:px-10 pt-3 sm:pt-5">
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[26px] sm:rounded-[34px] bg-[#1E1410] text-[#FAF6F0] min-h-[580px] sm:min-h-[640px] lg:h-[calc(100vh-92px)] lg:max-h-[820px] flex flex-col justify-between"
        >
          {/* Subtle ambient radial movement */}
          <motion.div
            aria-hidden="true"
            animate={{ opacity: [0.32, 0.48, 0.32], scale: [1, 1.06, 1] }}
            transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 h-[520px] w-[720px] rounded-full bg-[#4A3125]/45 blur-3xl"
          />

          {/* Oversized FASHION display headline behind centered model */}
          <div className="relative z-10 pt-6 sm:pt-8 lg:pt-10 px-4 text-center">
            <motion.h1
              initial={{ opacity: 0, y: 28 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="font-sans font-extrabold uppercase tracking-[-0.045em] leading-[0.86] text-[clamp(4.1rem,16vw,13.2rem)] text-[#FAF6F0] select-none"
            >
              FASHION
            </motion.h1>
          </div>

          {/* Full-height centered model overlapping FASHION */}
          <motion.div
            initial={{ opacity: 0, scale: 1.05 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
            className="relative lg:absolute inset-x-0 bottom-0 z-10 mx-auto flex justify-center pointer-events-none h-[360px] sm:h-[440px] lg:h-[84%] -mt-6 sm:-mt-12 lg:mt-0"
          >
            <div className="relative h-full w-full max-w-[460px] sm:max-w-[520px] lg:max-w-[560px]">
              <SmartImage
                src={ASSETS.heroModel}
                alt="NORA winter campaign model wearing tailored dark espresso wool coat"
                loading="eager"
                className="h-full w-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#1E1410] via-transparent to-transparent opacity-85" />
              <div className="hidden lg:block absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#1E1410] to-transparent" />
              <div className="hidden lg:block absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#1E1410] to-transparent" />
            </div>
          </motion.div>

          {/* Bottom foreground overlay row: Left Promo Card + Right Editorial Headline & CTA */}
          <div className="relative z-20 flex flex-col lg:flex-row lg:items-end justify-between gap-5 px-5 sm:px-8 lg:px-12 pb-6 sm:pb-8 lg:pb-10 pt-2">
            {/* Left Promotional Card */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            >
              <motion.div
                animate={{ y: [0, -6, 0] }}
                transition={{ duration: 5.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-full sm:max-w-[270px] rounded-2xl bg-[#2B1D17]/88 backdrop-blur-md border border-[#FAF6F0]/15 p-5 shadow-2xl"
              >
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-3xl sm:text-4xl font-semibold tabular-nums text-[#FAF6F0]">
                    7 DAYS
                  </span>
                  <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#D6C8B8]">
                    Easy Returns
                  </span>
                </div>
                <p className="mt-2 text-sm text-[#FAF6F0]/90">Extra 10% Off For New Users.</p>
                <button
                  type="button"
                  onClick={handleClaimNewUserOffer}
                  className="mt-3.5 inline-flex items-center gap-1.5 text-xs font-semibold text-[#D6C8B8] underline underline-offset-4 hover:text-[#FAF6F0] transition-colors"
                >
                  <span>{promoCode === 'NORA10' ? 'Code NORA10 Applied' : 'Activate Code NORA10'}</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </motion.div>
            </motion.div>

            {/* Right-Side Headline & Discover More CTA */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.65, delay: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="lg:max-w-sm lg:text-right flex flex-col lg:items-end"
            >
              <h2 className="font-display text-3xl sm:text-4xl lg:text-[42px] font-medium leading-[1.06] text-[#FAF6F0]">
                Winter Gear That Actually Works.
              </h2>
              <p className="mt-2.5 text-sm text-[#D6C8B8] max-w-xs lg:text-right">
                Tailored outerwear, heavyweight fleece, and insulated footwear built for cold mornings.
              </p>
              <a
                href="#explore-collection"
                className="mt-5 inline-flex h-12 items-center gap-2.5 rounded-xl bg-[#FAF6F0] px-7 text-sm font-semibold text-[#1E1410] transition-transform duration-200 hover:bg-[#E7DDD0] active:scale-[0.98] whitespace-nowrap"
              >
                <span>Discover More</span>
                <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
          </div>
        </motion.div>
      </section>

      {/* 2. EXPLORE COLLECTION */}
      <section id="explore-collection" className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-16 sm:pt-20">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1410]">
              Explore Collection
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C4D43]">
              Warm, durable, and made for winter adventures.
            </p>
          </motion.div>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollCarousel('left')}
              aria-label="Previous collection items"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1E1410]/20 bg-[#FAF6F0] text-[#1E1410] hover:bg-[#1E1410] hover:text-[#FAF6F0] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollCarousel('right')}
              aria-label="Next collection items"
              className="flex h-11 w-11 items-center justify-center rounded-full border border-[#1E1410]/20 bg-[#FAF6F0] text-[#1E1410] hover:bg-[#1E1410] hover:text-[#FAF6F0] transition-colors"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Carousel with featured first card slightly larger */}
        <div
          ref={carouselRef}
          className="mt-8 flex gap-5 xl:gap-6 overflow-x-auto no-scrollbar pb-4 pt-2 snap-x snap-mandatory lg:overflow-visible items-stretch"
        >
          {EXPLORE_PRODUCTS.map((product, index) => {
            const isFeatured = Boolean(product.featured);
            return (
              <div
                key={product.id}
                className={`snap-start shrink-0 lg:shrink flex flex-col ${
                  isFeatured
                    ? 'w-[84%] sm:w-[54%] lg:w-auto lg:flex-[1.18]'
                    : 'w-[76%] sm:w-[46%] lg:w-auto lg:flex-1'
                }`}
              >
                <ProductCard product={product} variant="explore" featured={isFeatured} index={index} />
              </div>
            );
          })}
        </div>
      </section>

      {/* Wait: Let's inspect the Explore Collection 4-card grid alignment on xl:
         If we have 4 items: featured = 3.5/12 -> let's use a 13-col or flex-row on lg+!
         Actually, using flex on lg+ with flex-[1.22] for featured and flex-1 for the other 3 ensures ALL 4 cards sit cleanly on one balanced row with featured card slightly larger!
         Let's keep that in mind and refine right away in a quick follow-up or actually let's check how grid-cols-12 behaves: 4 + 2 + 2 + 2 = 10 cols leaving 2 empty! Good catch! Let's fix that cleanly right after writing or right now before closing. */}

      {/* 3. CATEGORIES */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-16 sm:pt-24">
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1410]">
              Curated Categories
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C4D43]">
              Explore silhouettes tailored by season, weight, and material.
            </p>
          </motion.div>

          <Link
            to="/categories"
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E1410] hover:text-[#6E5E53] transition-colors whitespace-nowrap"
          >
            <span>All Categories</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-8 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-5">
          {CATEGORIES.map((category, idx) => (
            <motion.div
              key={category.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.05, ease: [0.16, 1, 0.3, 1] }}
            >
              <Link
                to={`/shop?category=${category.id}`}
                className="group relative block aspect-[3/4] overflow-hidden rounded-2xl bg-[#1E1410]"
              >
                <SmartImage
                  src={category.image}
                  alt={category.title}
                  className={`h-full w-full object-cover ${category.imagePosition || 'object-center'} transition-transform duration-700 ease-out group-hover:scale-105`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#140D0A]/85 via-[#140D0A]/25 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 text-[#FAF6F0]">
                  <p className="text-[11px] text-[#D6C8B8] tabular-nums">{category.itemCount} Pieces</p>
                  <h3 className="mt-0.5 font-display text-xl font-semibold leading-tight">{category.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* 4. TRENDING PRODUCTS */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-16 sm:pt-24">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-5">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1410]">
              Trending Now
            </h2>
            <p className="mt-2 text-sm sm:text-base text-[#5C4D43]">
              Most-loved winter essentials from the current atelier release.
            </p>
          </motion.div>

          <div className="flex flex-wrap items-center gap-1.5 rounded-xl bg-[#E0D6C8]/70 p-1">
            {TRENDING_FILTERS.map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setTrendingFilter(tab.id)}
                className={`rounded-lg px-3.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  trendingFilter === tab.id
                    ? 'bg-[#1E1410] text-[#FAF6F0]'
                    : 'text-[#5C4D43] hover:text-[#1E1410]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {filteredTrending.map((product, index) => (
            <ProductCard key={product.id} product={product} variant="grid" index={index} />
          ))}
        </div>
      </section>

      {/* 5. PROMOTIONAL BANNER */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-16 sm:pt-24">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-[28px] sm:rounded-[34px] bg-[#1E1410] min-h-[380px] sm:min-h-[440px] flex items-center"
        >
          <SmartImage
            src={ASSETS.promoEditorial}
            alt="Redefine Your Winter Style — NORA editorial campaign"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#170F0C]/90 via-[#170F0C]/65 to-[#170F0C]/25" />

          <div className="relative z-10 max-w-xl px-7 sm:px-12 lg:px-16 py-12 text-[#FAF6F0]">
            <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8B8]">
              Winter Campaign 2026
            </p>
            <h2 className="mt-3 font-display text-4xl sm:text-5xl lg:text-6xl font-medium leading-[1.04]">
              Redefine Your Winter Style.
            </h2>
            <p className="mt-4 text-sm sm:text-base text-[#D6C8B8] leading-relaxed">
              Layered proportions, brushed natural fibers, and timeless dark chocolate tones designed to endure winter after winter.
            </p>
            <Link
              to="/shop"
              className="mt-7 inline-flex h-12 items-center gap-2.5 rounded-xl bg-[#FAF6F0] px-7 text-sm font-semibold text-[#1E1410] hover:bg-[#E7DDD0] transition-colors whitespace-nowrap"
            >
              <span>Explore Collection</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </motion.div>
      </section>

      {/* 6. ABOUT NORA */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-16 sm:pt-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch rounded-[28px] bg-[#261A15] text-[#FAF6F0] p-6 sm:p-10 lg:p-12 overflow-hidden">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-7 flex flex-col justify-between space-y-6"
          >
            <div>
              <p className="text-xs font-medium uppercase tracking-[0.2em] text-[#D6C8B8]">About NORA</p>
              <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-medium leading-[1.1]">
                Quiet Luxury Forged for Sub-Zero Mornings.
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#D6C8B8] max-w-2xl">
                Founded on the belief that cold-weather essentials should never ask you to choose between insulation and silhouette, NORA pairs architectural tailoring with tactile organic fleece, virgin wool, and weather-tested footwear.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 border-t border-[#FAF6F0]/12 pt-6">
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold tabular-nums">480gsm</p>
                <p className="mt-1 text-xs text-[#D6C8B8]">Organic brushed winter fleece</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold tabular-nums">7 Days</p>
                <p className="mt-1 text-xs text-[#D6C8B8]">Complimentary hassle-free returns</p>
              </div>
              <div>
                <p className="font-display text-2xl sm:text-3xl font-semibold tabular-nums">100%</p>
                <p className="mt-1 text-xs text-[#D6C8B8]">Traceable wool & natural leather</p>
              </div>
            </div>

            <div>
              <Link
                to="/about"
                className="inline-flex h-11 items-center gap-2 rounded-xl border border-[#FAF6F0]/25 px-6 text-sm font-medium text-[#FAF6F0] hover:bg-[#FAF6F0] hover:text-[#1E1410] transition-colors"
              >
                <span>Our Craft Philosophy</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5 relative min-h-[280px] rounded-2xl overflow-hidden bg-[#1E1410]"
          >
            <SmartImage
              src={ASSETS.warmNestHoodie}
              alt="NORA brushed espresso fleece texture"
              className="h-full w-full object-cover"
            />
          </motion.div>
        </div>
      </section>

      {/* 7. NEWSLETTER */}
      <section className="mx-auto max-w-[1440px] px-4 sm:px-8 lg:px-12 pt-16 sm:pt-20">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-[28px] bg-[#FAF6F0] border border-[#1E1410]/10 px-6 py-10 sm:px-12 sm:py-14 text-center"
        >
          <div className="mx-auto max-w-xl">
            <Sparkles className="mx-auto h-5 w-5 text-[#B87D4B]" />
            <h2 className="mt-3 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#1E1410]">
              Stay Ahead of the Trends.
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#5C4D43]">
              Receive early access to seasonal capsule drops, private atelier invitations, and winter care notes.
            </p>

            {subscribedNow || newsletterEmail ? (
              <div className="mt-6 inline-flex items-center gap-2.5 rounded-xl bg-[#EDE6DC] px-5 py-3.5 text-sm font-medium text-[#1E1410]">
                <CheckCircle2 className="h-4 w-4 text-[#9A5B2A]" />
                <span>
                  Subscribed with <strong className="font-semibold">{newsletterEmail}</strong>
                </span>
              </div>
            ) : (
              <form onSubmit={handleNewsletterSubmit} noValidate className="mt-7">
                <div className="flex flex-col sm:flex-row gap-3">
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    value={emailInput}
                    onChange={(e) => {
                      setEmailInput(e.target.value);
                      if (emailError) setEmailError(null);
                    }}
                    placeholder="Enter your email address"
                    className="h-12 flex-1 rounded-xl border border-[#1E1410]/20 bg-white/80 px-4 text-sm text-[#1E1410] placeholder:text-[#6E5E53] focus:border-[#1E1410] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="h-12 rounded-xl bg-[#1E1410] px-7 text-sm font-semibold text-[#FAF6F0] hover:bg-[#34241D] transition-colors whitespace-nowrap"
                  >
                    Subscribe
                  </button>
                </div>
                {emailError && (
                  <p className="mt-2.5 text-left text-xs font-medium text-[#9B2C2C]">{emailError}</p>
                )}
              </form>
            )}
          </div>
        </motion.div>
      </section>
    </div>
  );
};
