import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Star, Sparkles, ArrowRight, MapPin } from 'lucide-react';

const ITINERARIES = [
  {
    id: "bali",
    name: "Bali",
    duration: "5 Days",
    subtitle: "Luxury Escape",
    budget: "From ₹45,000",
    rating: 4.9,
    image: "/bali.jpg",
    badge: "Indonesia",
    categories: ["Luxury", "International", "Beach"],
    prompt: "Plan a 5-day luxury escape to Bali with beautiful beaches, private villa resort stays, sightseeing, and cultural highlights."
  },
  {
    id: "goa",
    name: "Goa",
    duration: "3 Nights",
    subtitle: "Beach Vacation",
    budget: "From ₹12,000",
    rating: 4.7,
    image: "/goa.jpg",
    badge: "India",
    categories: ["Beach", "Adventure"],
    prompt: "Plan a 3-night budget-friendly trip to Goa with beaches, nightlife, water sports, and local food."
  },
  {
    id: "kerala",
    name: "Kerala",
    duration: "4 Days",
    subtitle: "Backwaters",
    budget: "From ₹15,000",
    rating: 4.8,
    image: "/kerala.jpg",
    badge: "India",
    categories: ["Beach", "Mountains", "Luxury"],
    prompt: "Plan a 4-day backwaters trip to Kerala including houseboat stays, tea gardens in Munnar, and local spice tours."
  },
  {
    id: "thailand",
    name: "Thailand",
    duration: "7 Days",
    subtitle: "Island Adventure",
    budget: "From ₹35,000",
    rating: 4.8,
    image: "/thailand.jpg",
    badge: "Thailand",
    categories: ["Beach", "Adventure", "International"],
    prompt: "Plan a 7-day island adventure to Thailand covering Bangkok, Phuket, island hopping, and local street food."
  },
  {
    id: "manali",
    name: "Manali",
    duration: "5 Days",
    subtitle: "Mountain Escape",
    budget: "From ₹18,000",
    rating: 4.6,
    image: "/manali.jpg",
    badge: "India",
    categories: ["Mountains", "Adventure"],
    prompt: "Plan a 5-day mountain escape to Manali featuring paragliding, scenic valley hikes, Solang Valley snow activities, and cozy cafe visits."
  },
  {
    id: "dubai",
    name: "Dubai",
    duration: "4 Days",
    subtitle: "Luxury City",
    budget: "From ₹55,000",
    rating: 4.9,
    image: "/dubai.jpg",
    badge: "UAE",
    categories: ["Cities", "Luxury", "International"],
    prompt: "Plan a 4-day luxury city tour of Dubai including visiting Burj Khalifa, a desert safari, premium shopping, and high-end dining."
  },
  {
    id: "rajasthan",
    name: "Rajasthan",
    duration: "6 Days",
    subtitle: "Heritage Tour",
    budget: "From ₹22,000",
    rating: 4.8,
    image: "/rajasthan.jpg",
    badge: "India",
    categories: ["Heritage", "Luxury"],
    prompt: "Plan a 6-day heritage tour of Rajasthan covering Jaipur, Jodhpur, historic palaces, desert safaris, and traditional folk dances."
  },
  {
    id: "vietnam",
    name: "Vietnam",
    duration: "8 Days",
    subtitle: "Budget Backpacking",
    budget: "From ₹28,000",
    rating: 4.7,
    image: "/vietnam.jpg",
    badge: "Vietnam",
    categories: ["Cities", "Heritage", "Adventure", "International"],
    prompt: "Plan an 8-day budget backpacking trip to Vietnam visiting Hanoi, Halong Bay, and Ho Chi Minh City on a budget."
  },
  {
    id: "maldives",
    name: "Maldives",
    duration: "4 Days",
    subtitle: "Tropical Luxury",
    budget: "From ₹60,000",
    rating: 4.9,
    image: "/maldives.jpg",
    badge: "Maldives",
    categories: ["Beach", "Luxury", "International"],
    prompt: "Plan a 4-day premium overwater villa stay in the Maldives, including sunset cruises, snorkeling, and spa packages."
  },
  {
    id: "andaman",
    name: "Andaman Islands",
    duration: "5 Days",
    subtitle: "Island Adventure",
    budget: "From ₹25,000",
    rating: 4.8,
    image: "/andaman.jpg",
    badge: "India",
    categories: ["Beach", "Adventure"],
    prompt: "Plan a 5-day adventure to the Andaman and Nicobar Islands, visiting Radhanagar Beach, scuba diving in Havelock, and light show at Cellular Jail."
  },
  {
    id: "swissalps",
    name: "Swiss Alps",
    duration: "6 Days",
    subtitle: "Alpine Luxury",
    budget: "From ₹95,000",
    rating: 4.9,
    image: "/swissalps.jpg",
    badge: "Switzerland",
    categories: ["Mountains", "Luxury", "International"],
    prompt: "Plan a 6-day luxury tour of the Swiss Alps, including stay in Interlaken, cable car rides, and dining in revolving restaurants."
  },
  {
    id: "ladakh",
    name: "Leh Ladakh",
    duration: "7 Days",
    subtitle: "Mountain Adventure",
    budget: "From ₹30,000",
    rating: 4.8,
    image: "/ladakh.jpg",
    badge: "India",
    categories: ["Mountains", "Adventure"],
    prompt: "Plan a 7-day road trip to Leh Ladakh, including biking through Khardung La pass, camping at Pangong Lake, and visiting monasteries."
  },
  {
    id: "nepal",
    name: "Nepal",
    duration: "5 Days",
    subtitle: "Himalayan Trekking",
    budget: "From ₹20,000",
    rating: 4.7,
    image: "/nepal.jpg",
    badge: "Nepal",
    categories: ["Mountains", "Adventure", "International"],
    prompt: "Plan a 5-day trekking and sightseeing trip to Nepal, visiting Kathmandu temples, Pokhara lakes, and trekking to Annapurna foothills."
  },
  {
    id: "kyoto",
    name: "Kyoto",
    duration: "5 Days",
    subtitle: "Cultural Heritage",
    budget: "From ₹50,000",
    rating: 4.9,
    image: "/kyoto.jpg",
    badge: "Japan",
    categories: ["Heritage", "Cities", "International"],
    prompt: "Plan a 5-day cultural heritage tour of Kyoto, visiting Kinkaku-ji, Fushimi Inari Shrine, bamboo forests, and traditional tea ceremonies."
  },
  {
    id: "paris",
    name: "Paris",
    duration: "5 Days",
    subtitle: "Romantic Art",
    budget: "From ₹75,000",
    rating: 4.9,
    image: "/paris.jpg",
    badge: "France",
    categories: ["Cities", "Luxury", "International", "Heritage"],
    prompt: "Plan a 5-day luxury culture trip to Paris, visiting the Eiffel Tower, Louvre Museum, Notre-Dame, and dining in Michelin-star restaurants."
  },
  {
    id: "tokyo",
    name: "Tokyo",
    duration: "6 Days",
    subtitle: "Tech & Traditions",
    budget: "From ₹68,000",
    rating: 4.8,
    image: "/tokyo.jpg",
    badge: "Japan",
    categories: ["Cities", "International", "Heritage"],
    prompt: "Plan a 6-day exploration of Tokyo, visiting historic Senso-ji temple, bustling Shibuya Crossing, futuristic Akihabara, and Mount Fuji day tour."
  },
  {
    id: "rome",
    name: "Rome",
    duration: "4 Days",
    subtitle: "Ancient History",
    budget: "From ₹58,000",
    rating: 4.9,
    image: "/rome.jpg",
    badge: "Italy",
    categories: ["Cities", "Heritage", "International"],
    prompt: "Plan a 4-day historical walk in Rome, visiting the Colosseum, Vatican City, Pantheon, and enjoying local Italian gelato."
  },
  {
    id: "singapore",
    name: "Singapore",
    duration: "4 Days",
    subtitle: "Modern City",
    budget: "From ₹48,000",
    rating: 4.8,
    image: "/singapore.jpg",
    badge: "Singapore",
    categories: ["Cities", "Luxury", "International"],
    prompt: "Plan a 4-day premium trip to Singapore, exploring Marina Bay Sands, Gardens by the Bay, Universal Studios, and shopping at Orchard Road."
  },
  {
    id: "newyork",
    name: "New York",
    duration: "5 Days",
    subtitle: "The Big Apple",
    budget: "From ₹70,000",
    rating: 4.7,
    image: "/newyork.jpg",
    badge: "USA",
    categories: ["Cities", "International"],
    prompt: "Plan a 5-day trip to New York City, visiting Times Square, Central Park, Statue of Liberty, and watching a Broadway show."
  },
  {
    id: "london",
    name: "London",
    duration: "5 Days",
    subtitle: "Royal Heritage",
    budget: "From ₹65,000",
    rating: 4.8,
    image: "/london.jpg",
    badge: "UK",
    categories: ["Cities", "International", "Heritage"],
    prompt: "Plan a 5-day cultural trip to London, visiting Tower Bridge, British Museum, Big Ben, and Buckingham Palace."
  },
  {
    id: "hampi",
    name: "Hampi",
    duration: "3 Days",
    subtitle: "Lost Empire",
    budget: "From ₹10,000",
    rating: 4.7,
    image: "/hampi ruins.png",
    badge: "India",
    categories: ["Heritage", "Adventure"],
    prompt: "Plan a 3-day exploration of Hampi historical ruins, boulders, and ancient temples on a budget."
  },
  {
    id: "kashmir",
    name: "Kashmir",
    duration: "5 Days",
    subtitle: "Heaven on Earth",
    budget: "From ₹25,000",
    rating: 4.9,
    image: "/kashmir.jpg",
    badge: "India",
    categories: ["Mountains", "Luxury"],
    prompt: "Plan a 5-day luxury getaway to Kashmir, staying in houseboats on Dal Lake, visiting Gulmarg gondolas, and Mughal Gardens."
  },
  {
    id: "hawaii",
    name: "Hawaii",
    duration: "6 Days",
    subtitle: "Volcanic Beaches",
    budget: "From ₹80,000",
    rating: 4.8,
    image: "/hawaii.jpg",
    badge: "USA",
    categories: ["Beach", "Adventure", "International"],
    prompt: "Plan a 6-day tropical vacation to Hawaii, including beach resorts, volcano tours, and local surfing lessons."
  },
  {
    id: "shimla",
    name: "Shimla",
    duration: "3 Days",
    subtitle: "Colonial Hills",
    budget: "From ₹11,000",
    rating: 4.6,
    image: "/shimla.jpg",
    badge: "India",
    categories: ["Mountains", "Heritage"],
    prompt: "Plan a 3-day weekend trip to Shimla, visiting Mall Road, Jakhoo temple, and toy train rides."
  }
];

const FILTER_CHIPS = ["All", "Beach", "Mountains", "Cities", "Heritage", "Luxury", "Adventure", "International"];

export default function PopularItineraries({ onSelectPrompt }) {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredItineraries = activeFilter === "All"
    ? ITINERARIES
    : ITINERARIES.filter(item => item.categories.includes(activeFilter));

  const handleCardClick = (promptText) => {
    onSelectPrompt(promptText);
  };

  return (
    <div className="space-y-8 select-none py-8 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header section */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div className="space-y-2">
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-slate-900 dark:text-white font-sans">
            Popular Itineraries
          </h2>
          <p className="text-xs sm:text-sm text-slate-500 dark:text-slate-400 leading-normal max-w-xl">
            Discover AI-curated travel plans loved by thousands of travelers. Choose one to instantly generate your personalized itinerary.
          </p>
        </div>

        <button 
          onClick={() => handleCardClick("Plan a premium luxury vacation with international itineraries and city highlights")}
          className="text-xs text-indigo-600 dark:text-indigo-400 font-bold hover:underline border border-indigo-200 dark:border-indigo-900/50 px-4 py-2 rounded-xl bg-white dark:bg-slate-900 shadow-sm flex items-center gap-1 self-start md:self-auto cursor-pointer"
        >
          Explore More Destinations <ArrowRight className="h-3.5 w-3.5" />
        </button>
      </div>

      {/* Filter Chips */}
      <div className="flex gap-2 overflow-x-auto no-scrollbar py-1 scroll-smooth">
        {FILTER_CHIPS.map(chip => {
          const isSelected = activeFilter === chip;
          return (
            <button
              key={chip}
              onClick={() => setActiveFilter(chip)}
              className={`relative px-4 py-2 rounded-xl text-xs font-bold tracking-wide transition-all duration-300 cursor-pointer overflow-hidden border ${
                isSelected
                  ? "bg-indigo-600 border-indigo-600 text-white shadow-md shadow-indigo-600/25"
                  : "bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 text-slate-650 dark:text-slate-350 hover:bg-slate-50 dark:hover:bg-slate-800"
              }`}
            >
              <span className="relative z-10">{chip}</span>
              {isSelected && (
                <motion.div
                  layoutId="activeFilterBg"
                  className="absolute inset-0 bg-indigo-600"
                  transition={{ type: "spring", stiffness: 380, damping: 30 }}
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Itineraries Grid */}
      <motion.div 
        layout 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.6 }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
      >
        <AnimatePresence mode="popLayout">
          {filteredItineraries.map((item) => (
            <ItineraryCard 
              key={item.id} 
              item={item} 
              onClick={() => handleCardClick(item.prompt)}
            />
          ))}
        </AnimatePresence>
      </motion.div>
    </div>
  );
}

function ItineraryCard({ item, onClick }) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.4, type: "spring", stiffness: 300, damping: 25 }}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={onClick}
      className="relative h-[340px] rounded-3xl overflow-hidden cursor-pointer shadow-sm hover:shadow-xl border border-slate-200/20 dark:border-slate-800/40 select-none group"
    >
      {/* Background Image Container */}
      <div className="absolute inset-0 w-full h-full overflow-hidden">
        <motion.img 
          src={item.image} 
          alt={item.name} 
          animate={{ scale: isHovered ? 1.08 : 1 }}
          transition={{ duration: 0.5, ease: "easeOut" }}
          className="w-full h-full object-cover"
        />
      </div>

      {/* Dark gradient overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/40 to-transparent pointer-events-none" />

      {/* Glassmorphism Badge top-right */}
      <div className="absolute top-4 right-4 glass px-3 py-1.5 rounded-full text-[10px] font-bold text-slate-900 dark:text-white tracking-widest uppercase shadow-sm">
        {item.badge}
      </div>

      {/* Bottom Content Area */}
      <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between gap-4 z-10">
        <div className="space-y-1.5 flex-1 min-w-0">
          {/* Star Rating and Duration */}
          <div className="flex items-center gap-3">
            <span className="flex items-center gap-0.5 text-amber-400 font-bold text-xs">
              <Star className="h-3.5 w-3.5 fill-amber-400 text-amber-400" /> {item.rating}
            </span>
            <span className="text-[10px] text-slate-200 font-bold uppercase tracking-wider bg-white/10 dark:bg-black/20 px-2 py-0.5 rounded-md">
              {item.duration}
            </span>
          </div>

          {/* Destination Header */}
          <h3 className="text-white font-extrabold text-lg sm:text-xl tracking-tight leading-tight flex items-center gap-1 mt-1">
            <MapPin className="h-4.5 w-4.5 text-indigo-400 shrink-0" />
            {item.name}
          </h3>

          {/* Subtitle / Trip Style */}
          <p className="text-slate-200 dark:text-slate-300 text-xs font-semibold mt-0.5">
            {item.subtitle}
          </p>

          {/* Budget */}
          <p className="text-white font-extrabold text-sm pt-0.5">
            {item.budget}
          </p>
        </div>

        {/* Hover View Itinerary Button */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: isHovered ? 1 : 0, y: isHovered ? 0 : 10 }}
          transition={{ duration: 0.25, ease: "easeOut" }}
          className="bg-white/10 hover:bg-white/20 border border-white/20 backdrop-blur-md text-white px-3.5 py-2 rounded-xl text-xs font-bold flex items-center gap-1.5 shadow-md select-none shrink-0"
        >
          View Itinerary <ArrowRight className="h-3 w-3" />
        </motion.div>
      </div>
    </motion.div>
  );
}
