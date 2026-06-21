import React, { useState, useEffect, useRef } from 'react';
import { Star, ChevronLeft, ChevronRight, Quote } from 'lucide-react';

interface Testimonial {
  id: number;
  name: string;
  role: string;
  rating: number;
  text: string;
  location: string;
  color: string;
  avatarInitial: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: 'Amit Kumar Roy',
    role: 'Primary School Teacher',
    rating: 5,
    text: 'Very knowledgeable doctors and a smooth booking process. I visited Dr. Pramanik for my diabetic father and saw great improvement. The prescription module is very precise.',
    location: 'Nandakumar',
    color: 'bg-teal-500 text-white',
    avatarInitial: 'AR'
  },
  {
    id: 2,
    name: 'Sneha Datta',
    role: 'IT Professional',
    rating: 5,
    text: 'The clinic is extremely clean and the staff is compassionate. Finding an ENT specialist who actually listens was tough until I met Dr. Sanchari Nandi at Carepoint.',
    location: 'Haldia',
    color: 'bg-[#0d9488]/90 text-white',
    avatarInitial: 'SD'
  },
  {
    id: 3,
    name: 'Priyanka Midya',
    role: 'Homemaker',
    rating: 5,
    text: 'Highly recommend Dr. Tufan for gynecological complaints. The privacy, supportive nurses, and absolute professionalism maintained in Nandakumar are commendable.',
    location: 'Tamluk',
    color: 'bg-[#0f766e] text-white',
    avatarInitial: 'PM'
  },
  {
    id: 4,
    name: 'Rajesh Bhowmik',
    role: 'Local Agriculturist',
    rating: 5,
    text: 'Emergency reception is speedy. Dr. Sau attended to my sudden abdominal pain with care on a crowded Saturday. Getting lab requests processed offline was surprisingly fast.',
    location: 'Chorasta',
    color: 'bg-[#115e59] text-white',
    avatarInitial: 'RB'
  }
];

export default function TestimonialsSection() {
  const [visibleCards, setVisibleCards] = useState(4);
  const [currentIndex, setCurrentIndex] = useState(4); // initialized based on visibleCards
  const [isTransitioning, setIsTransitioning] = useState(true);
  const [isPaused, setIsPaused] = useState(false);
  const timerRef = useRef<NodeJS.Timeout | null>(null);

  // Responsively update the number of visible cards
  useEffect(() => {
    const updateVisibleCards = () => {
      let cards = 4;
      if (window.innerWidth >= 1024) {
        cards = 4;
      } else if (window.innerWidth >= 768) {
        cards = 2;
      } else {
        cards = 1;
      }
      setVisibleCards(cards);
      setCurrentIndex(cards); // Aligns the carousel index offset with screen mode
    };

    updateVisibleCards();
    window.addEventListener('resize', updateVisibleCards);
    return () => window.removeEventListener('resize', updateVisibleCards);
  }, []);

  // Duplicate items dynamically matching the visible card count for seedless loop transitions
  const prependItems = TESTIMONIALS.slice(-visibleCards);
  const appendItems = TESTIMONIALS.slice(0, visibleCards);
  const extendedTestimonials = [...prependItems, ...TESTIMONIALS, ...appendItems];

  // Auto-scrolling interval logic
  useEffect(() => {
    if (isPaused) {
      if (timerRef.current) clearInterval(timerRef.current);
      return;
    }

    timerRef.current = setInterval(() => {
      handleNext();
    }, 5000);

    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [currentIndex, isPaused, visibleCards]);

  const handleNext = () => {
    if (!isTransitioning) return;
    setCurrentIndex((prev) => prev + 1);
  };

  const handlePrev = () => {
    if (!isTransitioning) return;
    setCurrentIndex((prev) => prev - 1);
  };

  // Seamless jump without animation at ends of cloned buffers
  const handleTransitionEnd = () => {
    if (currentIndex === 0) {
      setIsTransitioning(false);
      setCurrentIndex(TESTIMONIALS.length);
    } else if (currentIndex === TESTIMONIALS.length + visibleCards) {
      setIsTransitioning(false);
      setCurrentIndex(visibleCards);
    }
  };

  // Turn smooth transition state back on dynamically
  useEffect(() => {
    if (!isTransitioning) {
      const raf = requestAnimationFrame(() => {
        setIsTransitioning(true);
      });
      return () => cancelAnimationFrame(raf);
    }
  }, [isTransitioning]);

  const selectDot = (testimonialIndex: number) => {
    setCurrentIndex(visibleCards + testimonialIndex);
  };

  // Calculate mathematically robust active dot status
  const rawIdx = currentIndex - visibleCards;
  const realActiveIdx = ((rawIdx % TESTIMONIALS.length) + TESTIMONIALS.length) % TESTIMONIALS.length;

  return (
    <section 
      id="testimonials-carousel"
      className="py-20 bg-[#f0fdfa]/40 border-t border-b border-[#c2c6d4]/30 relative overflow-hidden font-sans"
      onMouseEnter={() => setIsPaused(true)}
      onMouseLeave={() => setIsPaused(false)}
    >
      {/* Absolute Decorative Background Graphic Blobs */}
      <div className="absolute top-0 left-0 w-80 h-80 bg-teal-200/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-emerald-200/10 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-6 md:px-10">
        
        {/* Header Section - Centered */}
        <div className="text-center max-w-2xl mx-auto mb-16 select-none">
          <span className="text-xs font-bold text-[#0d9488] uppercase tracking-widest bg-[#f0fdfa] border border-[#ccfbf1] px-4 py-1.5 rounded-full">
            Heartwarming Patient Words
          </span>
          <h2 className="text-3xl md:text-4xl font-extrabold text-[#0b1c30] mt-4 tracking-tight">
            Patient Testimonials
          </h2>
          <p className="text-xs sm:text-sm text-gray-500 mt-2.5">
            Verified clinical experiences and healing testimonials shared by families at Tamluk, Haldia, & Nandakumar.
          </p>
        </div>

        {/* Carousel Slider Window Container */}
        <div className="relative w-full">
          <div className="overflow-hidden rounded-2xl">
            <div 
              className="flex transition-transform duration-500 ease-out items-stretch"
              style={{ 
                transform: `translateX(-${currentIndex * (100 / visibleCards)}%)`,
                transition: isTransitioning ? 'transform 500ms cubic-bezier(0.16, 1, 0.3, 1)' : 'none'
              }}
              onTransitionEnd={handleTransitionEnd}
            >
              {extendedTestimonials.map((testimonial, slideIdx) => {
                return (
                  <div 
                    key={`${testimonial.id}-${slideIdx}`} 
                    className="flex-shrink-0 px-3"
                    style={{ 
                      minWidth: `${100 / visibleCards}%`, 
                      width: `${100 / visibleCards}%` 
                    }}
                  >
                    <div className="h-full bg-white border border-[#c2c6d4]/30 rounded-2xl p-6 shadow-xs relative overflow-hidden hover:border-[#0d9488]/20 hover:shadow-md transition-all duration-300 flex flex-col justify-between">
                      
                      {/* Top Row: Info and Rating */}
                      <div>
                        {/* Rating block & avatar details */}
                        <div className="flex justify-between items-start mb-5">
                          <div className="flex items-center gap-3">
                            <div className={`w-11 h-11 rounded-full ${testimonial.color} font-bold text-sm flex items-center justify-center shadow-inner select-none`}>
                              {testimonial.avatarInitial}
                            </div>
                            <div>
                              <h4 className="font-bold text-[#0b1c30] text-sm tracking-tight leading-none select-none">
                                {testimonial.name}
                              </h4>
                              <span className="inline-block text-[9px] bg-teal-50 text-[#0d9488] px-1.5 py-0.5 rounded-md font-bold uppercase tracking-wider mt-1 select-none">
                                {testimonial.location}
                              </span>
                            </div>
                          </div>

                          <div className="flex text-[#FFB400] gap-0.5">
                            {[...Array(5)].map((_, i) => (
                              <Star 
                                key={i} 
                                className="w-3.5 h-3.5 fill-current" 
                              />
                            ))}
                          </div>
                        </div>

                        {/* Testimonial Quote text */}
                        <p className="text-gray-600 text-xs sm:text-sm leading-relaxed mb-6 italic relative z-10">
                          "{testimonial.text}"
                        </p>
                      </div>

                      {/* Bottom row: verification badge and metadata */}
                      <div className="pt-4 border-t border-gray-100 flex items-center justify-between mt-auto">
                        <span className="text-[10px] text-gray-500 font-medium">
                          {testimonial.role}
                        </span>
                        <span className="text-[8px] sm:text-[9px] text-[#0d9488] font-extrabold tracking-wider uppercase bg-teal-50 px-2 py-0.5 rounded select-none">
                          ✓ Verified
                        </span>
                      </div>

                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>

        {/* Navigation Indicator Dots & Arrow Buttons */}
        <div className="flex justify-center items-center gap-6 mt-10 select-none">
          <button
            onClick={handlePrev}
            className="w-9 h-9 rounded-xl bg-white hover:bg-teal-50 border border-[#c2c6d4]/40 hover:border-[#0d9488]/40 shadow-xs flex items-center justify-center text-[#0d9488] transition-all active:scale-95 cursor-pointer focus:outline-none"
            aria-label="Previous Testimonials"
          >
            <ChevronLeft className="w-4 h-4 stroke-[2.5]" />
          </button>
          
          {/* Dynamic Dots */}
          <div className="flex items-center gap-2">
            {TESTIMONIALS.map((_, idx) => {
              const isActive = idx === realActiveIdx;
              return (
                <button
                  key={idx}
                  onClick={() => selectDot(idx)}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${
                    isActive 
                      ? 'w-6 h-1.5 bg-[#0d9488]' 
                      : 'w-1.5 h-1.5 bg-[#c2c6d4] hover:bg-[#0d9488]/50'
                  }`}
                  aria-label={`Go to testimonial group ${idx + 1}`}
                />
              );
            })}
          </div>

          <button
            onClick={handleNext}
            className="w-9 h-9 rounded-xl bg-white hover:bg-teal-50 border border-[#c2c6d4]/40 hover:border-[#0d9488]/40 shadow-xs flex items-center justify-center text-[#0d9488] transition-all active:scale-95 cursor-pointer focus:outline-none"
            aria-label="Next Testimonials"
          >
            <ChevronRight className="w-4 h-4 stroke-[2.5]" />
          </button>
        </div>

      </div>
    </section>
  );
}
