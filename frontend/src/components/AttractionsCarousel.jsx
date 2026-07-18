import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight, Compass } from 'lucide-react';

const ATTRACTIONS = [
  {
    name: "Brahma Sarovar",
    location: "Kurukshetra, Haryana",
    image: "/brahmasarovar.jpg",
    prompt: "Plan a 3-day spiritual and heritage trip to Kurukshetra visiting Brahma Sarovar and Jyotisar."
  },
  {
    name: "Hawa Mahal",
    location: "Jaipur, Rajasthan",
    image: "/hawa mahal.png",
    prompt: "Plan a 3-day historical and shopping weekend trip to Jaipur, visiting Hawa Mahal, Amer Fort, and local bazaars."
  },
  {
    name: "Har Ki Pauri",
    location: "Haridwar, Uttarakhand",
    image: "/harkipauri.png",
    prompt: "Plan a 4-day yoga and spiritual retreat in Haridwar and Rishikesh, visiting Har Ki Pauri for Ganga Aarti."
  },
  {
    name: "Taj Mahal",
    location: "Agra, Uttar Pradesh",
    image: "/tajmahal.jpg",
    prompt: "Plan a 2-day heritage trip to Agra to see the Taj Mahal at sunrise and explore Agra Fort."
  },
  {
    name: "Golden Temple",
    location: "Amritsar, Punjab",
    image: "/goldentemple.jpg",
    prompt: "Plan a 3-day food and culture trip to Amritsar, visiting the Golden Temple and Wagah Border."
  },
  {
    name: "Varanasi Ghats",
    location: "Varanasi, Uttar Pradesh",
    image: "/varanasi.png",
    prompt: "Plan a 4-day spiritual exploration of Varanasi, including boat rides at sunset and local temple tours."
  },
  {
    name: "Munnar Tea Gardens",
    location: "Munnar, Kerala",
    image: "/munnarteagardens.jpg",
    prompt: "Plan a 5-day nature and relaxation getaway to Munnar, Kerala, exploring tea plantations and waterfalls."
  },
  {
    name: "Meenakshi Temple",
    location: "Madurai, Tamil Nadu",
    image: "/meenakshitemple.jpg",
    prompt: "Plan a 3-day cultural and temple architecture tour of Madurai and Rameshwaram."
  },
  {
    name: "Qutub Minar",
    location: "Delhi",
    image: "/qutubminar.jpg",
    prompt: "Plan a 3-day historical heritage tour of Delhi, visiting Qutub Minar, Red Fort, and Humayun's Tomb."
  },
  {
    name: "Ajanta & Ellora Caves",
    location: "Aurangabad, Maharashtra",
    image: "/ajantanellora.png",
    prompt: "Plan a 4-day archaeological exploration of Ajanta and Ellora Caves in Aurangabad."
  },
  {
    name: "Dal Lake",
    location: "Srinagar, Jammu & Kashmir",
    image: "/dal lake.png",
    prompt: "Plan a 5-day scenic and relaxing tour of Srinagar, including Shikara rides on Dal Lake and Mughal Gardens."
  },
  {
    name: "Hampi Ruins",
    location: "Hampi, Karnataka",
    image: "/hampi ruins.png",
    prompt: "Plan a 3-day exploration of the historical ruins and boulders of Hampi."
  },
  {
    name: "Jaisalmer Fort",
    location: "Jaisalmer, Rajasthan",
    image: "/jaisalmerfort.jpg",
    prompt: "Plan a 4-day desert safari and golden fort exploration in Jaisalmer."
  },
  {
    name: "Alleppey Houseboats",
    location: "Alleppey, Kerala",
    image: "/apllepey.png",
    prompt: "Plan a 3-day relaxing trip in the backwaters of Alleppey, staying in a luxury houseboat."
  },
  {
    name: "Valley of Flowers",
    location: "Chamoli, Uttarakhand",
    image: "/valleyofflowers.jpg",
    prompt: "Plan a 6-day trekking expedition to the Valley of Flowers national park in Uttarakhand."
  }
];

export default function AttractionsCarousel({ onSelectPrompt }) {
  const [startIndex, setStartIndex] = useState(0);
  const [hoveredIndex, setHoveredIndex] = useState(null);
  const timerRef = useRef(null);

  // Auto-scroll logic: move one-by-one every 10 seconds
  const startTimer = () => {
    stopTimer();
    timerRef.current = setInterval(() => {
      setStartIndex((prev) => (prev + 1) % ATTRACTIONS.length);
    }, 10000); // 10 seconds
  };

  const stopTimer = () => {
    if (timerRef.current) {
      clearInterval(timerRef.current);
    }
  };

  useEffect(() => {
    startTimer();
    return () => stopTimer();
  }, []);

  const handleNext = () => {
    stopTimer();
    setStartIndex((prev) => (prev + 1) % ATTRACTIONS.length);
    startTimer();
  };

  const handlePrev = () => {
    stopTimer();
    setStartIndex((prev) => (prev - 1 + ATTRACTIONS.length) % ATTRACTIONS.length);
    startTimer();
  };

  // Get current 4 visible items (looping back to start if index overflows)
  const getVisibleAttractions = () => {
    const visible = [];
    for (let i = 0; i < 4; i++) {
      const idx = (startIndex + i) % ATTRACTIONS.length;
      visible.push({ ...ATTRACTIONS[idx], originalIndex: idx });
    }
    return visible;
  };

  const visibleItems = getVisibleAttractions();

  return (
    <div className="space-y-6 select-none mt-12 py-6 overflow-hidden">
      {/* Premium Header Layout */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 dark:from-white dark:via-indigo-100 dark:to-slate-200 bg-clip-text text-transparent leading-none">
          Explore Iconic Attractions
        </h2>
        <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 max-w-xl mx-auto leading-relaxed">
          From historic marvels to serene lakes, discover places that tell a thousand stories.
        </p>
      </div>

      {/* Sliding Carousel Deck */}
      <div className="relative group/carousel max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Navigation Buttons */}
        <button
          onClick={handlePrev}
          className="absolute left-6 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-white/80 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-white rounded-full shadow-lg border border-slate-200/50 dark:border-slate-800 transition-all opacity-0 group-hover/carousel:opacity-100 focus:outline-none"
        >
          <ChevronLeft className="h-5 w-5" />
        </button>

        <button
          onClick={handleNext}
          className="absolute right-6 top-1/2 -translate-y-1/2 z-20 p-2.5 bg-white/80 dark:bg-slate-900/80 hover:bg-white dark:hover:bg-slate-800 text-slate-800 dark:text-white rounded-full shadow-lg border border-slate-200/50 dark:border-slate-800 transition-all opacity-0 group-hover/carousel:opacity-100 focus:outline-none"
        >
          <ChevronRight className="h-5 w-5" />
        </button>

        {/* Carousel Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-5 min-h-[350px]">
          <AnimatePresence mode="popLayout">
            {visibleItems.map((item, idx) => {
              const isHovered = hoveredIndex === idx;
              
              return (
                <motion.div
                  key={`${item.name}-${item.originalIndex}`}
                  layout
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.5, ease: "easeInOut" }}
                  onMouseEnter={() => setHoveredIndex(idx)}
                  onMouseLeave={() => setHoveredIndex(null)}
                  className="relative h-[360px] rounded-2xl overflow-hidden shadow-lg border border-slate-200/40 dark:border-slate-800 cursor-pointer group flex flex-col justify-end p-5 text-white"
                >
                  {/* Background Image */}
                  <img
                    src={item.image}
                    onError={(e) => {
                      e.target.onerror = null;
                      e.target.src = 'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80';
                    }}
                    alt={item.name}
                    className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 pointer-events-none"
                  />

                  {/* Dark Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent pointer-events-none" />

                  {/* Text & Button Layer */}
                  <div className="relative z-10 space-y-3.5 text-center">
                    <div>
                      <h3 className="font-extrabold text-lg sm:text-xl tracking-tight text-white drop-shadow-md">
                        {item.name}
                      </h3>
                      <p className="text-[10px] text-slate-300 font-medium tracking-wide flex items-center justify-center gap-1 mt-0.5">
                        <Compass className="h-3 w-3 text-sky-400" /> {item.location}
                      </p>
                    </div>

                    {/* Explore button visible on card hover */}
                    <div className="h-10 overflow-hidden flex items-center justify-center">
                      <AnimatePresence>
                        {isHovered && (
                          <motion.button
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            exit={{ y: 20, opacity: 0 }}
                            transition={{ duration: 0.2 }}
                            onClick={() => onSelectPrompt(item.prompt)}
                            className="px-5 py-2 bg-red-600 hover:bg-red-750 text-white rounded-full text-xs font-bold shadow-md hover:shadow-red-600/20 focus:outline-none transition-colors"
                          >
                            Explore
                          </motion.button>
                        )}
                      </AnimatePresence>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </AnimatePresence>
        </div>

        {/* Carousel Pagination Dots */}
        <div className="flex justify-center space-x-1.5 mt-5">
          {ATTRACTIONS.map((_, index) => {
            // Highlight active 4 dots
            let isActive = false;
            for (let i = 0; i < 4; i++) {
              if ((startIndex + i) % ATTRACTIONS.length === index) {
                isActive = true;
                break;
              }
            }

            return (
              <span
                key={index}
                className={`h-1.5 rounded-full transition-all duration-300 ${
                  isActive ? 'w-4 bg-sky-500' : 'w-1.5 bg-slate-300 dark:bg-slate-800'
                }`}
              />
            );
          })}
        </div>

      </div>
    </div>
  );
}
