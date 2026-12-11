import React, { useState, useEffect, useRef, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { groceryService } from '../services/api';
import socketService from '../services/socket';

import bannerProduce from '../assets/Fresh Groceries, Delivered Fast.png';
import bannerDairy from '../assets/banner_dairy_eggs.png';
import bannerStaples from '../assets/banner_kitchen_staples.png';
import bannerSnacks from '../assets/banner_snacks_drinks.png';
import bannerCleaning from '../assets/banner_cleaning_care.png';

const DEFAULT_BANNER_SLIDES = [
  {
    id: 'slide-fresh-groceries',
    title: 'Fresh Groceries, Delivered Fast',
    image: bannerProduce,
    link: '/category/fruits-vegetables',
    imageClass: 'scale-[1.05] -translate-x-[4.5%]',
  },
  {
    id: 'slide-dairy-eggs',
    title: 'Pure Dairy & Farm Fresh Eggs',
    image: bannerDairy,
    link: '/category/dairy-bread-eggs',
    imageClass: '',
  },
  {
    id: 'slide-kitchen-staples',
    title: 'Kitchen Staples & Pure Ghee',
    image: bannerStaples,
    link: '/category/atta-rice-dal',
    imageClass: '',
  },
  {
    id: 'slide-snacks-drinks',
    title: 'Snacks, Munchies & Cold Drinks',
    image: bannerSnacks,
    link: '/category/snacks-munchies',
    imageClass: '',
  },
  {
    id: 'slide-home-cleaning',
    title: 'Home Cleaning & Personal Care',
    image: bannerCleaning,
    link: '/category/cleaning-essentials',
    imageClass: 'scale-[1.05] -translate-x-[3%]',
  },
];

const mapAdminSlides = (list = []) =>
  list
    .filter((item) => item && item.image)
    .map((item, idx) => ({
      id: item.id || item._id || `promo-slide-${idx}`,
      title: item.title || 'Special Offer',
      subtitle: item.subtitle || '',
      badge: item.badge || '',
      buttonText: item.buttonText || 'Explore Range',
      image: item.image,
      link: item.link || '/categories',
      showTextOverlay: item.showTextOverlay === true,
      imageClass: '',
    }));

const PromoOfferBanners = ({ bannersData = null, showPromoBanner = true }) => {
  const [fetchedPayload, setFetchedPayload] = useState(null);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const resumeTimer = useRef(null);

  // Self-fetch when rendered standalone without bannersData prop, and listen for live admin updates
  useEffect(() => {
    if (bannersData !== null) return undefined;

    let isMounted = true;
    const fetchPromoBanners = async () => {
      try {
        const res = await groceryService.getBanners();
        if (isMounted && res?.data) {
          setFetchedPayload(res.data);
        }
      } catch (err) {
        console.warn('Using default promo banners:', err.message);
      }
    };

    fetchPromoBanners();
    const unsub = socketService.onBannersUpdate(fetchPromoBanners);

    return () => {
      isMounted = false;
      if (typeof unsub === 'function') unsub();
    };
  }, [bannersData]);

  const effectiveData = bannersData ?? fetchedPayload;

  const isVisibleSetting =
    showPromoBanner !== false && effectiveData?.showPromoBanner !== false;

  const slides = useMemo(() => {
    if (
      effectiveData?.promoBanners &&
      Array.isArray(effectiveData.promoBanners) &&
      effectiveData.promoBanners.length > 0
    ) {
      const mapped = mapAdminSlides(effectiveData.promoBanners);
      if (mapped.length > 0) return mapped;
    }
    return DEFAULT_BANNER_SLIDES;
  }, [effectiveData]);

  useEffect(() => {
    if (currentIndex >= slides.length) {
      setCurrentIndex(0);
    }
  }, [slides.length, currentIndex]);

  // Auto Slide
  useEffect(() => {
    if (isPaused || slides.length <= 1) return undefined;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % slides.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused, slides.length]);

  // Cleanup
  useEffect(() => {
    return () => clearTimeout(resumeTimer.current);
  }, []);

  if (!isVisibleSetting || slides.length === 0) return null;

  const handlePrev = () => {
    setCurrentIndex((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const handleNext = () => {
    setCurrentIndex((prev) => (prev + 1) % slides.length);
  };

  const handleTouchStart = (e) => {
    clearTimeout(resumeTimer.current);
    setIsPaused(true);

    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;

    if (Math.abs(diff) > 40 && slides.length > 1) {
      if (diff > 0) {
        handleNext();
      } else {
        handlePrev();
      }
    }

    resumeTimer.current = setTimeout(() => {
      setIsPaused(false);
    }, 2000);
  };

  return (
    <section className="w-full min-w-0">
      <div
        className="
          relative
          w-[94%] sm:w-[90%] md:w-[86%] lg:w-[82%]
          max-w-[980px]
          mx-auto
          aspect-[2.6/1]
          sm:aspect-[3.2/1]
          md:aspect-[3.6/1]
          lg:aspect-[4/1]
          max-h-[260px]
          overflow-hidden
          rounded-xl sm:rounded-2xl
          bg-[#07162E]
          shadow-sm
          border border-blue-950/40
          group
          select-none
        "
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        {/* Banner Slides */}
        {slides.map((slide, idx) => {
          let offset = idx - currentIndex;

          if (slides.length > 2) {
            if (offset > slides.length / 2) {
              offset -= slides.length;
            } else if (offset < -slides.length / 2) {
              offset += slides.length;
            }
          }

          const isVisible = slides.length === 1 ? true : Math.abs(offset) <= 1;
          const isExternal = /^https?:\/\//i.test(slide.link || '');

          const slideContent = (
            <div className="relative w-full h-full overflow-hidden">
              <img
                src={slide.image}
                alt={slide.title}
                className={`
                  block
                  w-full
                  h-full
                  object-cover
                  object-center
                  transition-none
                  ${slide.imageClass || ''}
                `}
                loading={idx === 0 ? 'eager' : 'lazy'}
                fetchPriority={idx === 0 ? 'high' : 'auto'}
                decoding="async"
                draggable="false"
              />
              {slide.showTextOverlay && (
                <div className="absolute inset-0 bg-gradient-to-r from-[#07162E]/90 via-[#07162E]/55 to-transparent px-5 sm:px-8 md:px-10 flex flex-col justify-center items-start text-white">
                  {slide.badge && (
                    <span className="inline-block px-2.5 py-0.5 rounded-full text-[9px] sm:text-[10px] font-black uppercase tracking-wider bg-white/20 border border-white/30 mb-1.5">
                      {slide.badge}
                    </span>
                  )}
                  <h2 className="text-base sm:text-xl md:text-2xl lg:text-3xl font-black leading-tight tracking-tight max-w-[65%] line-clamp-2">
                    {slide.title}
                  </h2>
                  {slide.subtitle && (
                    <p className="mt-1 text-[11px] sm:text-xs md:text-sm text-white/85 max-w-[58%] line-clamp-1">
                      {slide.subtitle}
                    </p>
                  )}
                  {slide.buttonText && (
                    <span className="mt-2.5 sm:mt-3 inline-flex items-center px-4 sm:px-5 py-1.5 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold text-[11px] sm:text-xs md:text-sm shadow-md">
                      {slide.buttonText}
                    </span>
                  )}
                </div>
              )}
            </div>
          );

          return (
            <div
              key={slide.id}
              className={`
                absolute inset-0
                w-full h-full
                transition-transform
                duration-700
                ease-in-out
                ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'}
              `}
              style={{
                transform: `translateX(${offset * 100}%)`,
                zIndex: offset === 0 ? 10 : 5,
              }}
            >
              {isExternal ? (
                <a
                  href={slide.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={slide.title}
                  tabIndex={offset === 0 ? 0 : -1}
                  className="block w-full h-full overflow-hidden"
                >
                  {slideContent}
                </a>
              ) : (
                <Link
                  to={slide.link || '/categories'}
                  aria-label={slide.title}
                  tabIndex={offset === 0 ? 0 : -1}
                  className="block w-full h-full overflow-hidden"
                >
                  {slideContent}
                </Link>
              )}
            </div>
          );
        })}

        {/* Navigation & Indicator Dots (shown when > 1 slide) */}
        {slides.length > 1 && (
          <>
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous Banner"
              className="
                absolute left-2 sm:left-3
                top-1/2 -translate-y-1/2
                w-8 h-8 sm:w-9 sm:h-9
                rounded-full
                bg-black/40 hover:bg-black/70
                text-white
                backdrop-blur-md
                border border-white/20
                flex items-center justify-center
                opacity-0 group-hover:opacity-100
                transition-all duration-300
                shadow-md active:scale-95
                z-20 cursor-pointer
              "
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={handleNext}
              aria-label="Next Banner"
              className="
                absolute right-2 sm:right-3
                top-1/2 -translate-y-1/2
                w-8 h-8 sm:w-9 sm:h-9
                rounded-full
                bg-black/40 hover:bg-black/70
                text-white
                backdrop-blur-md
                border border-white/20
                flex items-center justify-center
                opacity-0 group-hover:opacity-100
                transition-all duration-300
                shadow-md active:scale-95
                z-20 cursor-pointer
              "
            >
              <ChevronRight className="w-5 h-5" />
            </button>

            <div
              className="
                absolute bottom-2 sm:bottom-2.5
                left-1/2 -translate-x-1/2
                flex items-center gap-1 sm:gap-1.5
                z-20
              "
            >
              {slides.map((_, dotIdx) => (
                <button
                  key={dotIdx}
                  type="button"
                  onClick={() => setCurrentIndex(dotIdx)}
                  aria-label={`Go to slide ${dotIdx + 1}`}
                  className={`
                    h-1.5 rounded-full
                    transition-all duration-300
                    cursor-pointer
                    ${
                      currentIndex === dotIdx
                        ? 'w-6 bg-white shadow-sm'
                        : 'w-2 bg-white/40 hover:bg-white/70'
                    }
                  `}
                />
              ))}
            </div>
          </>
        )}
      </div>
    </section>
  );
};

export const GroceryHeroBanner = PromoOfferBanners;
export default PromoOfferBanners;
