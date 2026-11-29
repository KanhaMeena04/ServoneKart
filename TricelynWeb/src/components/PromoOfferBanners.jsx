import React, { useState, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';

import bannerProduce from '../assets/Fresh Groceries, Delivered Fast.png';
import bannerDairy from '../assets/banner_dairy_eggs.png';
import bannerStaples from '../assets/banner_kitchen_staples.png';
import bannerSnacks from '../assets/banner_snacks_drinks.png';
import bannerCleaning from '../assets/banner_cleaning_care.png';

const BANNER_SLIDES = [
  {
    id: 'slide-fresh-groceries',
    title: 'Fresh Groceries, Delivered Fast',
    subtitle: 'Delivery in minutes • Farm Fresh Daily',
    buttonText: 'Shop Now',
    image: bannerProduce,
    link: '/category/fruits-vegetables',
  },
  {
    id: 'slide-dairy-eggs',
    title: 'Pure Dairy & Farm Fresh Eggs',
    subtitle: 'Delivery in minutes • Fresh Daily Morning Speed',
    buttonText: 'Shop Dairy',
    image: bannerDairy,
    link: '/category/dairy-bread-eggs',
  },
  {
    id: 'slide-kitchen-staples',
    title: 'Kitchen Staples & Pure Ghee',
    subtitle: 'Delivery in minutes • Premium Rice, Atta & Oils',
    buttonText: 'Shop Staples',
    image: bannerStaples,
    link: '/category/atta-rice-dal',
  },
  {
    id: 'slide-snacks-drinks',
    title: 'Snacks, Munchies & Cold Drinks',
    subtitle: 'Delivery in minutes • Instant Midnight Cravings',
    buttonText: 'Grab Munchies',
    image: bannerSnacks,
    link: '/category/snacks-munchies',
  },
  {
    id: 'slide-home-cleaning',
    title: 'Home Cleaning & Personal Care',
    subtitle: 'Delivery in minutes • Everyday Savings On Essentials',
    buttonText: 'Explore Range',
    image: bannerCleaning,
    link: '/category/cleaning-essentials',
  },
];

const PromoOfferBanners = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const touchStartX = useRef(0);
  const touchEndX = useRef(0);

  // Auto-scroll effect: advances every 4 seconds when not hovered/touched
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused]);

  const handlePrev = (e) => {
    if (e) e.preventDefault();
    setCurrentIndex((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);
  };

  const handleNext = (e) => {
    if (e) e.preventDefault();
    setCurrentIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
  };

  const handleTouchStart = (e) => {
    setIsPaused(true);
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;
    if (Math.abs(diff) > 40) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }
    setTimeout(() => setIsPaused(false), 2000);
  };

  return (
    <section className="w-full">
      <div
        className="relative w-full h-[175px] sm:h-[205px] md:h-[230px] lg:h-[250px] overflow-hidden rounded-xl sm:rounded-2xl bg-[#07162E] shadow-sm group select-none border border-blue-950/40"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Slides Container */}
        {BANNER_SLIDES.map((slide, idx) => {
          let offset = idx - currentIndex;
          if (offset > BANNER_SLIDES.length / 2) {
            offset -= BANNER_SLIDES.length;
          } else if (offset < -BANNER_SLIDES.length / 2) {
            offset += BANNER_SLIDES.length;
          }

          const isVisible = Math.abs(offset) <= 1;

          return (
            <div
              key={slide.id || idx}
              className={`absolute inset-0 w-full h-full transition-transform duration-700 ease-in-out ${
                isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
              }`}
              style={{
                transform: `translateX(${offset * 100}%)`,
                zIndex: offset === 0 ? 10 : 5,
              }}
            >
              <Link
                to={slide.link}
                aria-label={slide.title}
                className="block w-full h-full relative overflow-hidden focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500 bg-[#07162E]"
              >
                {/* Background ambient lighting */}
                <div className="absolute top-0 right-1/4 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl pointer-events-none" />
                <div className="absolute bottom-0 right-0 w-64 h-64 bg-emerald-500/10 rounded-full blur-2xl pointer-events-none" />

                {/* Right Image: High-res produce / items seamlessly blended */}
                <div className="absolute right-0 top-0 bottom-0 w-[55%] sm:w-[50%] md:w-[48%] pointer-events-none overflow-hidden flex items-center justify-end">
                  <img
                    src={slide.image}
                    alt={slide.title}
                    className="w-full h-full object-cover object-right transition-transform duration-700 ease-out group-hover:scale-105"
                    style={{
                      maskImage: 'linear-gradient(to right, transparent 0%, black 35%, black 100%)',
                      WebkitMaskImage: 'linear-gradient(to right, transparent 0%, black 35%, black 100%)',
                    }}
                    loading={idx === 0 ? 'eager' : 'lazy'}
                    fetchPriority={idx === 0 ? 'high' : 'auto'}
                    decoding="async"
                  />
                </div>

                {/* Left Content: 100% crisp, unclipped text & button fitted into the box */}
                <div className="relative z-10 w-[65%] sm:w-[58%] md:w-[54%] h-full px-4 py-3 sm:px-7 sm:py-5 md:px-10 md:py-6 flex flex-col justify-center items-start">
                  <h2 className="text-base sm:text-xl md:text-2xl lg:text-[28px] font-black text-white leading-tight tracking-tight drop-shadow-xs">
                    {slide.title}
                  </h2>

                  <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-xs md:text-sm text-sky-200 font-medium line-clamp-1">
                    {slide.subtitle}
                  </p>

                  <div className="mt-2.5 sm:mt-3.5 inline-flex items-center gap-1.5 px-3.5 sm:px-5 py-1 sm:py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[11px] sm:text-xs md:text-sm shadow-md transition-transform active:scale-95">
                    <span>{slide.buttonText}</span>
                  </div>
                </div>
              </Link>
            </div>
          );
        })}

        {/* Left Arrow Button */}
        <button
          type="button"
          onClick={handlePrev}
          aria-label="Previous Banner"
          className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md active:scale-95 z-20 cursor-pointer"
        >
          <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Right Arrow Button */}
        <button
          type="button"
          onClick={handleNext}
          aria-label="Next Banner"
          className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md active:scale-95 z-20 cursor-pointer"
        >
          <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
        </button>

        {/* Indicator Dots */}
        <div className="absolute bottom-2 sm:bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 sm:gap-1.5 z-20">
          {BANNER_SLIDES.map((_, dotIdx) => (
            <button
              key={dotIdx}
              type="button"
              onClick={() => setCurrentIndex(dotIdx)}
              aria-label={`Go to slide ${dotIdx + 1}`}
              className={`h-1 sm:h-1.5 rounded-full transition-all duration-300 cursor-pointer ${
                currentIndex === dotIdx
                  ? 'w-5 sm:w-6 bg-white shadow-xs'
                  : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/70'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  );
};

export const GroceryHeroBanner = PromoOfferBanners;
export default PromoOfferBanners;
