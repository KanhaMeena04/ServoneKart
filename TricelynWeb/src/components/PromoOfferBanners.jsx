// import React, { useState, useEffect, useRef } from 'react';
// import { Link } from 'react-router-dom';
// import { ChevronLeft, ChevronRight } from 'lucide-react';

// import bannerProduce from '../assets/Fresh Groceries, Delivered Fast.png';
// import bannerDairy from '../assets/banner_dairy_eggs.png';
// import bannerStaples from '../assets/banner_kitchen_staples.png';
// import bannerSnacks from '../assets/banner_snacks_drinks.png';
// import bannerCleaning from '../assets/banner_cleaning_care.png';

// const BANNER_SLIDES = [
//   {
//     id: 'slide-fresh-groceries',
//     title: 'Fresh Groceries, Delivered Fast',
//     subtitle: 'Delivery in minutes • Farm Fresh Daily',
//     buttonText: 'Shop Now',
//     image: bannerProduce,
//     link: '/category/fruits-vegetables',
//   },
//   {
//     id: 'slide-dairy-eggs',
//     title: 'Pure Dairy & Farm Fresh Eggs',
//     subtitle: 'Delivery in minutes • Fresh Daily Morning Speed',
//     buttonText: 'Shop Dairy',
//     image: bannerDairy,
//     link: '/category/dairy-bread-eggs',
//   },
//   {
//     id: 'slide-kitchen-staples',
//     title: 'Kitchen Staples & Pure Ghee',
//     subtitle: 'Delivery in minutes • Premium Rice, Atta & Oils',
//     buttonText: 'Shop Staples',
//     image: bannerStaples,
//     link: '/category/atta-rice-dal',
//   },
//   {
//     id: 'slide-snacks-drinks',
//     title: 'Snacks, Munchies & Cold Drinks',
//     subtitle: 'Delivery in minutes • Instant Midnight Cravings',
//     buttonText: 'Grab Munchies',
//     image: bannerSnacks,
//     link: '/category/snacks-munchies',
//   },
//   {
//     id: 'slide-home-cleaning',
//     title: 'Home Cleaning & Personal Care',
//     subtitle: 'Delivery in minutes • Everyday Savings On Essentials',
//     buttonText: 'Explore Range',
//     image: bannerCleaning,
//     link: '/category/cleaning-essentials',
//   },
// ];

// const PromoOfferBanners = () => {
//   const [currentIndex, setCurrentIndex] = useState(0);
//   const [isPaused, setIsPaused] = useState(false);
//   const touchStartX = useRef(0);
//   const touchEndX = useRef(0);

//   // Auto-scroll effect: advances every 4 seconds when not hovered/touched
//   useEffect(() => {
//     if (isPaused) return;

//     const timer = setInterval(() => {
//       setCurrentIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
//     }, 4000);

//     return () => clearInterval(timer);
//   }, [isPaused]);

//   const handlePrev = (e) => {
//     if (e) e.preventDefault();
//     setCurrentIndex((prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length);
//   };

//   const handleNext = (e) => {
//     if (e) e.preventDefault();
//     setCurrentIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
//   };

//   const handleTouchStart = (e) => {
//     setIsPaused(true);
//     touchStartX.current = e.touches[0].clientX;
//   };

//   const handleTouchMove = (e) => {
//     touchEndX.current = e.touches[0].clientX;
//   };

//   const handleTouchEnd = () => {
//     const diff = touchStartX.current - touchEndX.current;
//     if (Math.abs(diff) > 40) {
//       if (diff > 0) {
//         handleNext();
//       } else {
//         handlePrev();
//       }
//     }
//     setTimeout(() => setIsPaused(false), 2000);
//   };

//   return (
//     <section className="w-full">
//       <div
//         className="relative w-full aspect-[2.6/1] sm:aspect-[3.2/1] md:aspect-[3.6/1] lg:aspect-[4.0/1] max-h-[310px] overflow-hidden rounded-xl sm:rounded-2xl bg-[#07162E] shadow-sm group select-none border border-blue-950/40"
//         onMouseEnter={() => setIsPaused(true)}
//         onMouseLeave={() => setIsPaused(false)}
//         onTouchStart={handleTouchStart}
//         onTouchMove={handleTouchMove}
//         onTouchEnd={handleTouchEnd}
//       >
//         {/* Slides Container */}
//         {BANNER_SLIDES.map((slide, idx) => {
//           let offset = idx - currentIndex;
//           if (offset > BANNER_SLIDES.length / 2) {
//             offset -= BANNER_SLIDES.length;
//           } else if (offset < -BANNER_SLIDES.length / 2) {
//             offset += BANNER_SLIDES.length;
//           }

//           const isVisible = Math.abs(offset) <= 1;

//           return (
//             <div
//               key={slide.id || idx}
//               className={`absolute inset-0 w-full h-full transition-transform duration-700 ease-in-out ${isVisible ? 'opacity-100' : 'opacity-0 pointer-events-none'
//                 }`}
//               style={{
//                 transform: `translateX(${offset * 100}%)`,
//                 zIndex: offset === 0 ? 10 : 5,
//               }}
//             >
//               <Link
//                 to={slide.link}
//                 aria-label={slide.title}
//                 className="block w-full h-full focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-blue-500"
//               >
//                 <img
//                   src={slide.image}
//                   alt={slide.title}
//                   className="w-full h-full object-cover object-center block"
//                   loading={idx === 0 ? 'eager' : 'lazy'}
//                   fetchPriority={idx === 0 ? 'high' : 'auto'}
//                   decoding="async"
//                 />
//               </Link>
//             </div>
//           );
//         })}

//         {/* Left Arrow Button */}
//         <button
//           type="button"
//           onClick={handlePrev}
//           aria-label="Previous Banner"
//           className="absolute left-2 sm:left-3 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md active:scale-95 z-20 cursor-pointer"
//         >
//           <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
//         </button>

//         {/* Right Arrow Button */}
//         <button
//           type="button"
//           onClick={handleNext}
//           aria-label="Next Banner"
//           className="absolute right-2 sm:right-3 top-1/2 -translate-y-1/2 w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-black/40 hover:bg-black/70 text-white backdrop-blur-md border border-white/20 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 shadow-md active:scale-95 z-20 cursor-pointer"
//         >
//           <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
//         </button>

//         {/* Indicator Dots */}
//         <div className="absolute bottom-2 sm:bottom-2.5 left-1/2 -translate-x-1/2 flex items-center gap-1 sm:gap-1.5 z-20">
//           {BANNER_SLIDES.map((_, dotIdx) => (
//             <button
//               key={dotIdx}
//               type="button"
//               onClick={() => setCurrentIndex(dotIdx)}
//               aria-label={`Go to slide ${dotIdx + 1}`}
//               className={`h-1 sm:h-1.5 rounded-full transition-all duration-300 cursor-pointer ${currentIndex === dotIdx
//                 ? 'w-5 sm:w-6 bg-white shadow-xs'
//                 : 'w-1.5 sm:w-2 bg-white/40 hover:bg-white/70'
//                 }`}
//             />
//           ))}
//         </div>
//       </div>
//     </section>
//   );
// };

// export const GroceryHeroBanner = PromoOfferBanners;
// export default PromoOfferBanners;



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

const PromoOfferBanners = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  const touchStartX = useRef(0);
  const touchEndX = useRef(0);
  const resumeTimer = useRef(null);

  // Auto Slide
  useEffect(() => {
    if (isPaused) return;

    const timer = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 4000);

    return () => clearInterval(timer);
  }, [isPaused]);

  // Cleanup
  useEffect(() => {
    return () => clearTimeout(resumeTimer.current);
  }, []);

  // Previous Slide
  const handlePrev = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + BANNER_SLIDES.length) % BANNER_SLIDES.length
    );
  };

  // Next Slide
  const handleNext = () => {
    setCurrentIndex(
      (prev) => (prev + 1) % BANNER_SLIDES.length
    );
  };

  // Touch Start
  const handleTouchStart = (e) => {
    clearTimeout(resumeTimer.current);
    setIsPaused(true);

    touchStartX.current = e.touches[0].clientX;
    touchEndX.current = e.touches[0].clientX;
  };

  // Touch Move
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };

  // Touch End
  const handleTouchEnd = () => {
    const diff = touchStartX.current - touchEndX.current;

    if (Math.abs(diff) > 40) {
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
          w-full
          aspect-[2.6/1]
          sm:aspect-[3.2/1]
          md:aspect-[3.6/1]
          lg:aspect-[4/1]
          max-h-[310px]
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
              key={slide.id}
              className={`
                absolute inset-0
                w-full h-full
                transition-transform
                duration-700
                ease-in-out
                ${
                  isVisible
                    ? 'opacity-100'
                    : 'opacity-0 pointer-events-none'
                }
              `}
              style={{
                transform: `translateX(${offset * 100}%)`,
                zIndex: offset === 0 ? 10 : 5,
              }}
            >

              <Link
                to={slide.link}
                aria-label={slide.title}
                tabIndex={offset === 0 ? 0 : -1}
                className="block w-full h-full overflow-hidden"
              >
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
                    ${slide.imageClass}
                  `}
                  loading={idx === 0 ? 'eager' : 'lazy'}
                  fetchPriority={idx === 0 ? 'high' : 'auto'}
                  decoding="async"
                  draggable="false"
                />
              </Link>

            </div>
          );
        })}

        {/* Previous Arrow */}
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

        {/* Next Arrow */}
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

        {/* Indicator Dots */}
        <div
          className="
            absolute bottom-2 sm:bottom-2.5
            left-1/2 -translate-x-1/2
            flex items-center gap-1 sm:gap-1.5
            z-20
          "
        >
          {BANNER_SLIDES.map((_, dotIdx) => (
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

      </div>
    </section>
  );
};

export const GroceryHeroBanner = PromoOfferBanners;
export default PromoOfferBanners;
