import React, { useState, useEffect } from 'react';
import { TripProvider, useTrip } from './context/TripContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import MapSection from './components/MapSection';
import ItineraryOverview from './components/ItineraryOverview';
import ItineraryDay from './components/ItineraryDay';
import RefinementBar from './components/RefinementBar';
import SavedTripsDrawer from './components/SavedTripsDrawer';
import HowItWorks from './components/HowItWorks';
import PopularDestinations from './components/PopularDestinations';
import TrendingItineraries from './components/TrendingItineraries';
import WhyAventra from './components/WhyAventra';
import TravelCategories from './components/TravelCategories';
import Statistics from './components/Statistics';
import Testimonials from './components/Testimonials';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import ShareExportBar from './components/ShareExportBar';
import Logo from './components/Logo';
import HotelRecommendations from './components/HotelRecommendations';
import FlightInformation from './components/FlightInformation';
import BudgetBreakdown from './components/BudgetBreakdown';
import WeatherForecast from './components/WeatherForecast';
import PhotoGallery from './components/PhotoGallery';
import ExportPanel from './components/ExportPanel';
import AuthModal from './components/AuthModal';
import TravelTips from './components/TravelTips';
import RestaurantRecommendations from './components/RestaurantRecommendations';
import TransitGuide from './components/TransitGuide';
import TravelDictionary from './components/TravelDictionary';
import TravelScrapbook from './components/TravelScrapbook';
import { getPremiumDetails, generateBudgetBreakdown } from './utils/premiumDataGenerator';
import { 
  Sun, Moon, Laptop, Plane, Sparkles, Copy, Share2, Download, Printer, 
  ChevronLeft, AlertTriangle, Compass, CheckCircle2, MapPin, Map, HelpCircle, FileText,
  Calendar, Users, LogOut, Cloud, User
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import confetti from 'canvas-confetti';
import { jsPDF } from 'jspdf';

// List of travel facts to cycle through during loading
const TRAVEL_FACTS = [
  "Udaipur is known as the 'City of Lakes' and the 'Venice of the East'.",
  "Goa is India's smallest state by area but is famous worldwide for its beaches and history.",
  "Tokyo has the most Michelin-starred restaurants of any city in the world.",
  "Paris was originally a Roman city called Lutetia.",
  "The Eiffel Tower can be 15 cm taller during the summer due to thermal expansion.",
  "Himachal Pradesh translates to 'Land of Snowy Mountains'.",
  "Delhi has the largest spice market in Asia, Khari Baoli."
];

function MainContent() {
  const { 
    currentItinerary, 
    setCurrentItinerary,
    loading, 
    error, 
    generateTrip, 
    getProgress,
    user,
    setUser,
    showAuthModal,
    setShowAuthModal
  } = useTrip();

  const { theme, setTheme } = useTheme();
  const [prompt, setPrompt] = useState('');
  const [toast, setToast] = useState(null);
  const [factIndex, setFactIndex] = useState(0);
  const [travelDate, setTravelDate] = useState(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 15);
    return tomorrow.toISOString().split('T')[0];
  });
  const [guestCount, setGuestCount] = useState(2);

  const isDarkMode = theme === 'dark' || (theme === 'system' && typeof window !== 'undefined' && window.matchMedia('(prefers-color-scheme: dark)').matches);
  const fadeColor = isDarkMode ? '15, 23, 42' : '248, 250, 252';

  const heroBgStyle = {
    backgroundImage: `
      linear-gradient(
        90deg,
        rgba(${fadeColor}, 0.15) 0%,
        rgba(${fadeColor}, 0.08) 25%,
        rgba(${fadeColor}, 0.03) 50%,
        transparent 100%
      ),
      radial-gradient(
        circle at top right,
        rgba(139, 92, 246, 0.08),
        transparent 55%
      ),
      radial-gradient(
        circle at bottom left,
        rgba(99, 102, 241, 0.06),
        transparent 60%
      ),
      url('/bgg.png')
    `,
    backgroundSize: 'cover',
    backgroundPosition: 'center right',
    backgroundRepeat: 'no-repeat',
    minHeight: '100vh'
  };


  // Cycle facts during loading
  useEffect(() => {
    let interval;
    if (loading) {
      interval = setInterval(() => {
        setFactIndex(prev => (prev + 1) % TRAVEL_FACTS.length);
      }, 4000);
    }
    return () => clearInterval(interval);
  }, [loading]);

  // Celebratory confetti when trip hits 100%
  const tripProgress = getProgress();
  const hasTriggeredConfetti = React.useRef(false);
  useEffect(() => {
    if (tripProgress === 100 && !hasTriggeredConfetti.current && currentItinerary) {
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 }
      });
      showToast("Congratulations! You completed your trip checklist!", "success");
      hasTriggeredConfetti.current = true;
    } else if (tripProgress < 100) {
      hasTriggeredConfetti.current = false;
    }
  }, [tripProgress, currentItinerary]);

  // Custom Toast helper
  const showToast = (message, type = 'info') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 4000);
  };

  const handleLogout = () => {
    localStorage.removeItem('aventra_user');
    localStorage.removeItem('aventra_auth_token');
    setUser(null);
    showToast("Logged out successfully.", "info");
  };

  const handleGenerate = (e) => {
    e.preventDefault();
    if (!prompt.trim() || loading) return;
    generateTrip(prompt.trim());
  };

  // Copy Itinerary Text to Clipboard
  const handleCopyItinerary = () => {
    if (!currentItinerary) return;
    
    let txt = `TRIP ITINERARY: ${currentItinerary.destination.toUpperCase()}\n`;
    txt += `Style: ${currentItinerary.tripType} | Budget: ${currentItinerary.estimatedBudget}\n`;
    txt += `Summary: ${currentItinerary.summary}\n\n`;

    currentItinerary.itinerary.forEach(day => {
      txt += `DAY ${day.dayNumber}: ${day.theme}\n`;
      day.activities.forEach((act, idx) => {
        txt += `  [ ] ${act.time} - ${act.place} (${act.category})\n`;
        txt += `      ${act.description}\n`;
        txt += `      Cost: ${act.cost === 0 ? 'Free' : `₹${act.cost}`} | Duration: ${act.duration}\n\n`;
      });
    });

    navigator.clipboard.writeText(txt);
    showToast("Itinerary copied to clipboard!", "success");
  };

  // Share Link (copies URL with a simulated share tag)
  const handleShare = () => {
    const url = window.location.href + `?share=${currentItinerary.id}`;
    navigator.clipboard.writeText(url);
    showToast("Shareable link copied to clipboard!", "success");
  };

  // PDF Export using jsPDF
  const handlePDFExport = () => {
    if (!currentItinerary) return;

    try {
      const doc = new jsPDF();
      let pageNumber = 1;

      // Header top line accent (Indigo color banner) and Footer
      const drawPageHeaderAndFooter = (docRef, pageNum) => {
        // Draw top accent banner line
        docRef.setFillColor(79, 70, 229); // Indigo 600
        docRef.rect(0, 0, 210, 4, 'F');

        // Draw footer bar
        docRef.setFont("Helvetica", "bold");
        docRef.setFontSize(8);
        docRef.setTextColor(156, 163, 175); // Slate 400
        docRef.text("Aventra AI Travel Planner", 15, 290);
        docRef.text(`Page ${pageNum}`, 195, 290, { align: 'right' });
      };

      drawPageHeaderAndFooter(doc, pageNumber);

      let yOffset = 18;

      // Title
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(24);
      doc.setTextColor(15, 23, 42); // Slate 900
      doc.text(currentItinerary.destination.toUpperCase(), 15, yOffset);
      yOffset += 8;

      // Subtitle
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(10);
      doc.setTextColor(79, 70, 229); // Indigo
      doc.text("AI-POWERED TAILORED TRAVEL AGENDA", 15, yOffset);
      yOffset += 8;

      // Info Card Gray Box
      doc.setFillColor(248, 250, 252); // Slate 50
      doc.setDrawColor(226, 232, 240); // Slate 200
      doc.rect(15, yOffset, 180, 18, 'FD');

      doc.setFont("Helvetica", "bold");
      doc.setFontSize(9);
      doc.setTextColor(71, 85, 105); // Slate 600
      doc.text("DURATION", 20, yOffset + 6);
      doc.text("TRIP STYLE", 65, yOffset + 6);
      doc.text("ESTIMATED BUDGET", 120, yOffset + 6);

      doc.setFont("Helvetica", "normal");
      doc.setFontSize(9);
      doc.setTextColor(15, 23, 42);
      doc.text(`${currentItinerary.duration} Days`, 20, yOffset + 12);
      doc.text(currentItinerary.tripType, 65, yOffset + 12);
      doc.text(currentItinerary.estimatedBudget, 120, yOffset + 12);
      yOffset += 26;

      // Summary Header
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(11);
      doc.setTextColor(15, 23, 42);
      doc.text("TRIP SUMMARY", 15, yOffset);
      yOffset += 5;

      // Summary text
      doc.setFont("Helvetica", "normal");
      doc.setFontSize(9.5);
      doc.setTextColor(71, 85, 105);
      const splitSummary = doc.splitTextToSize(currentItinerary.summary, 180);
      doc.text(splitSummary, 15, yOffset);
      yOffset += splitSummary.length * 4.5 + 10;

      // Itinerary Days
      currentItinerary.itinerary.forEach((day) => {
        // Page break logic for Day titles
        if (yOffset > 240) {
          doc.addPage();
          pageNumber++;
          drawPageHeaderAndFooter(doc, pageNumber);
          yOffset = 18;
        }

        // Day Banner Background
        doc.setFillColor(238, 242, 255); // Indigo 50
        doc.rect(15, yOffset, 180, 8, 'F');

        doc.setFont("Helvetica", "bold");
        doc.setFontSize(11);
        doc.setTextColor(79, 70, 229); // Indigo 600
        doc.text(`DAY ${day.dayNumber}: ${day.theme.toUpperCase()}`, 18, yOffset + 6);
        yOffset += 14;

        day.activities.forEach((act) => {
          const splitDesc = doc.splitTextToSize(act.description, 175);
          const actHeight = splitDesc.length * 4.5 + 15;

          // Page break logic for activities
          if (yOffset + actHeight > 270) {
            doc.addPage();
            pageNumber++;
            drawPageHeaderAndFooter(doc, pageNumber);
            yOffset = 18;
          }

          // Bullet accent indicator
          doc.setFillColor(79, 70, 229);
          doc.circle(18, yOffset + 1, 1.2, 'F');

          // Activity Title
          doc.setFont("Helvetica", "bold");
          doc.setFontSize(10.5);
          doc.setTextColor(15, 23, 42);
          doc.text(`${act.time} - ${act.place}`, 24, yOffset + 2);
          
          // Activity Meta Details
          doc.setFont("Helvetica", "normal");
          doc.setFontSize(8.5);
          doc.setTextColor(100, 116, 139); // Slate 500
          doc.text(`Category: ${act.category}  |  Cost: ${act.cost === 0 ? 'Free' : `₹${act.cost}`}  |  Duration: ${act.duration}`, 24, yOffset + 6.5);
          
          // Activity Description
          doc.setFont("Helvetica", "normal");
          doc.setFontSize(9);
          doc.setTextColor(71, 85, 105);
          doc.text(splitDesc, 24, yOffset + 11);
          
          yOffset += actHeight;
        });

        yOffset += 4;
      });

      doc.save(`${currentItinerary.destination.replace(/\s+/g, '_')}_itinerary.pdf`);
      showToast("Premium PDF Itinerary downloaded!", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to generate PDF. Try copying instead.", "error");
    }
  };

  return (
    <div className="relative min-h-screen text-slate-850 dark:text-slate-100 font-sans antialiased pb-12 transition-colors duration-300">
      {/* Dynamic Page-wide Background */}
      <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none overflow-hidden bg-gradient-to-tr from-pink-100/30 via-slate-50 to-indigo-50/30 dark:bg-gradient-to-tr dark:from-slate-950 dark:via-slate-950 dark:to-rose-950/20 transition-colors duration-300">
        
        {/* Soft premium baby pink blurred blob */}
        <div className="absolute top-[25%] left-[20%] w-[45%] h-[45%] rounded-full bg-pink-300/10 dark:bg-rose-950/5 blur-[130px] animate-float-slow" />

        {/* Soft premium purple/blue blurred blobs */}
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[55%] rounded-full bg-indigo-500/5 dark:bg-indigo-950/10 blur-[140px] animate-float-slow" />
        <div className="absolute bottom-[5%] right-[-10%] w-[45%] h-[50%] rounded-full bg-purple-500/5 dark:bg-purple-950/8 blur-[120px] animate-float-medium" />
        
        {/* 3-5% world map watermark overlay */}
        <div className="absolute inset-0 opacity-[0.035] dark:opacity-[0.025] bg-[url('https://images.unsplash.com/photo-1524661135-423995f22d0b?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center mix-blend-overlay" />
      </div>

      {/* Floating Header */}
      <header className="sticky top-0 z-50 glass-nav border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Logo className="h-9 w-auto" />

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-[11px] font-bold tracking-wider text-slate-550 dark:text-slate-350">
            <button 
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setCurrentItinerary(null);
              }}
              className="hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors uppercase cursor-pointer"
            >
              Home
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('destinations-section');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors uppercase cursor-pointer"
            >
              Destinations
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('trending-section');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors uppercase cursor-pointer"
            >
              Popular Trips
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('categories-section');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors uppercase cursor-pointer"
            >
              Explore
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('why-aventra');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
              }}
              className="hover:text-indigo-650 dark:hover:text-indigo-400 transition-colors uppercase cursor-pointer"
            >
              About
            </button>
          </nav>

          <div className="flex items-center space-x-3">
            {/* Theme Toggle dropdown/buttons */}
            <div className="flex items-center bg-slate-100 dark:bg-slate-900 rounded-xl p-1 border border-slate-200/40 dark:border-slate-850">
              <button
                onClick={() => setTheme('light')}
                className={`p-1.5 rounded-lg transition-all ${theme === 'light' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                title="Light Mode"
              >
                <Sun className="h-4.5 w-4.5" />
              </button>
              <button
                onClick={() => setTheme('dark')}
                className={`p-1.5 rounded-lg transition-all ${theme === 'dark' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                title="Dark Mode"
              >
                <Moon className="h-4.5 w-4.5" />
              </button>
            </div>

            {/* User Auth controls */}
            {user ? (
              <div className="relative group">
                <button className="flex items-center gap-1.5 p-1 bg-slate-100 dark:bg-slate-900 border border-slate-200/40 dark:border-slate-850 rounded-xl text-xs font-black transition-all active:scale-95 cursor-pointer">
                  <div className="h-7 w-7 rounded-lg bg-gradient-to-tr from-pink-400 to-indigo-500 text-white flex items-center justify-center font-black text-[11px] uppercase shadow-sm">
                    {user.name[0]}
                  </div>
                  <span className="hidden sm:inline text-slate-700 dark:text-slate-200 pr-2">{user.name.split(' ')[0]}</span>
                </button>
                {/* Dropdown menu */}
                <div className="absolute right-0 mt-2 w-48 bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200/50 dark:border-slate-800 rounded-2xl p-1.5 shadow-xl opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200 transform translate-y-1 group-hover:translate-y-0 z-50 text-[11px] font-bold text-slate-655 dark:text-slate-350">
                  <div className="px-3 py-2 border-b border-slate-100 dark:border-slate-800/80 mb-1">
                    <p className="text-slate-850 dark:text-white text-xs font-black truncate">{user.name}</p>
                    <p className="text-[9px] text-slate-400 dark:text-slate-500 truncate">{user.email}</p>
                  </div>
                  <button 
                    onClick={handleLogout}
                    className="w-full text-left px-3 py-2 hover:bg-rose-500/10 hover:text-rose-500 rounded-xl transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <LogOut className="h-3.5 w-3.5" /> Log Out
                  </button>
                </div>
              </div>
            ) : (
              <button
                onClick={() => setShowAuthModal(true)}
                className="flex items-center gap-1.5 px-3 py-2 bg-indigo-600 hover:bg-indigo-700 text-white border border-indigo-500/10 rounded-xl text-[10px] font-black uppercase tracking-wider transition-all active:scale-95 cursor-pointer shadow-sm shadow-indigo-650/10"
              >
                <User className="h-3.5 w-3.5" /> Get Started
              </button>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="w-full relative z-10">
        
        {/* Loading Overlay */}
        <AnimatePresence>
          {loading && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-white/85 dark:bg-slate-950/85 backdrop-blur-md px-4"
            >
              <div className="text-center space-y-6 max-w-md">
                <div className="relative inline-block">
                  <div className="h-16 w-16 rounded-2xl bg-indigo-600 text-white flex items-center justify-center shadow-lg shadow-indigo-600/35 relative z-10">
                    <Plane className="h-8 w-8 animate-flight" />
                  </div>
                  <div className="absolute inset-0 bg-indigo-500 rounded-2xl blur-md scale-95 opacity-60 animate-ping" />
                </div>
                
                <h3 className="text-xl font-bold text-slate-900 dark:text-white">Mapping your adventure...</h3>
                
                {/* Fact carousel */}
                <div className="min-h-[60px]">
                  <p className="text-[10px] uppercase font-bold tracking-widest text-indigo-600 dark:text-indigo-400">Travel Trivia</p>
                  <p className="text-sm text-slate-500 dark:text-slate-400 italic mt-1 leading-normal">
                    "{TRAVEL_FACTS[factIndex]}"
                  </p>
                </div>

                {/* Skeletons block */}
                <div className="space-y-2.5 pt-4 w-64 mx-auto animate-pulse">
                  <div className="h-4 bg-slate-200 dark:bg-slate-800 rounded-full w-full" />
                  <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-full w-5/6 mx-auto" />
                  <div className="h-3 bg-slate-200 dark:bg-slate-800 rounded-full w-4/5 mx-auto" />
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Error Banner */}
        {error && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8">
            <div className="mb-6 p-4 bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-900/60 rounded-2xl flex items-start gap-3">
              <AlertTriangle className="h-5 w-5 text-rose-500 shrink-0 mt-0.5" />
              <div className="flex-1">
                <h4 className="font-bold text-rose-900 dark:text-rose-450 text-sm">Failed to generate itinerary</h4>
                <p className="text-xs text-rose-700 dark:text-rose-300 mt-0.5 leading-normal">{error}</p>
              </div>
              <button
                onClick={() => generateTrip(prompt || "Goa trip")}
                className="px-3.5 py-1.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-semibold shadow-sm transition-all"
              >
                Retry
              </button>
            </div>
          </div>
        )}

        {/* LANDING PAGE (No itinerary generated yet) */}
        {!currentItinerary ? (
          <div className="w-full space-y-0">
            {/* World-Class Hero Section Background Wrapper */}
            <div style={heroBgStyle} className="w-full flex items-center transition-colors duration-300">
              {/* World-Class Hero Section */}
              <div className="pt-8 pb-20 w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                
                {/* Left Side Content & Large Glass Search Box */}
                <div className="lg:col-span-6 space-y-8">

                  {/* Headline */}
                  <h1 className="text-5xl sm:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.08] font-sans">
                    Your next journey,<br/>
                    <span className="bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 bg-clip-text text-transparent">drawn in seconds.</span>
                  </h1>

                  {/* Description */}
                  <p className="text-base sm:text-lg text-slate-800 dark:text-slate-105 leading-relaxed font-bold">
                    Specify your destination, style, and budget limits, and watch Aventra build a day-by-day interactive map and activities outline.
                  </p>

                  {/* Large Glassmorphism Search Area */}
                  <div className="bg-white/90 dark:bg-slate-900/90 backdrop-blur-xl p-6 rounded-[28px] border border-slate-200/80 dark:border-slate-800/80 shadow-2xl shadow-slate-950/15 space-y-4">
                    <form onSubmit={handleGenerate} className="space-y-4">
                      <div className="relative">
                        <textarea
                          rows="4"
                          value={prompt}
                          onChange={(e) => setPrompt(e.target.value)}
                          placeholder="Tell us about your dream trip... (e.g. Plan a 5-day budget trip to Goa with friends under ₹20,000, or a family vacation to Kashmir)"
                          className="w-full p-4 bg-white dark:bg-slate-950 border border-slate-200/80 dark:border-slate-800/80 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-650 text-slate-900 dark:text-slate-100 text-xs sm:text-sm leading-relaxed placeholder-slate-500 dark:placeholder-slate-400 resize-none font-semibold shadow-inner"
                        />
                        <div className="absolute right-3.5 bottom-3 text-[10px] text-slate-400 font-bold select-none">
                          {prompt.length} / 300
                        </div>
                      </div>

                      {/* Example prompts */}
                      <div className="space-y-2">
                        <p className="text-[10px] font-extrabold text-slate-500 dark:text-slate-400 uppercase tracking-widest">Example Prompts</p>
                        <div className="flex flex-wrap gap-1.5">
                          {[
                            "🏖️ 5 days Bali beach adventure under ₹40k", 
                            "🏔️ 6 days Swiss Alps glacier tour", 
                            "🏰 7 days historical Paris culture trip"
                          ].map((chipPrompt, idx) => (
                            <button
                              key={idx}
                              type="button"
                              onClick={() => setPrompt(chipPrompt)}
                              className="px-3 py-1.5 bg-slate-100 dark:bg-slate-950/80 hover:bg-indigo-50 dark:hover:bg-indigo-950/40 border border-slate-200/50 dark:border-slate-800 text-[10px] font-bold text-slate-800 dark:text-slate-200 rounded-xl transition-all cursor-pointer shadow-sm select-none"
                            >
                              {chipPrompt}
                            </button>
                          ))}
                        </div>
                      </div>

                      {/* Footer bar inside card */}
                      <div className="flex items-center justify-between flex-wrap gap-4 pt-4 border-t border-slate-100 dark:border-slate-800/80">
                        <div className="flex items-center gap-1.5 text-xs text-slate-700 dark:text-slate-300 font-bold">
                          <CheckCircle2 className="h-4.5 w-4.5 text-indigo-500" />
                          <span>Draggable schedules & maps.</span>
                        </div>

                        <button
                          type="submit"
                          disabled={!prompt.trim() || loading}
                          className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-2xl text-xs font-bold flex items-center gap-1.5 shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-98 transition-all cursor-pointer"
                        >
                          <Sparkles className="h-4 w-4" /> Create My Itinerary
                        </button>
                      </div>
                    </form>
                  </div>
                </div>

                {/* Right Side Cinematic visual animations */}
                <div className="lg:col-span-6 relative h-[500px] flex items-center justify-center">
                  
                  {/* Cinematic real travel photo */}
                  <div className="relative w-full max-w-[420px] h-[380px] rounded-[36px] overflow-hidden shadow-2xl border border-slate-200/25 dark:border-slate-800/40 z-10 group bg-slate-100 dark:bg-slate-900">
                    <img
                      src="https://images.unsplash.com/photo-1533105079780-92b9be482077?auto=format&fit=crop&w=800&q=80"
                      alt="Cinematic Santorini scenery"
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/45 to-transparent pointer-events-none" />
                  </div>

                  {/* Flight route animated path */}
                  <svg className="absolute inset-0 w-full h-full pointer-events-none z-20" viewBox="0 0 500 500">
                    {/* Dotted Bezier path */}
                    <path
                      d="M 60 410 Q 250 80 430 180"
                      fill="none"
                      stroke="#8B7BFF"
                      strokeWidth="2.5"
                      strokeDasharray="6 5"
                      className="opacity-75"
                    />
                    
                    {/* Glowing Start Pin */}
                    <circle cx="60" cy="410" r="5" fill="#5B5FEF" className="animate-pulse" />
                    <circle cx="60" cy="410" r="11" stroke="#5B5FEF" strokeWidth="1.5" fill="none" className="animate-ping" />
                    
                    {/* Glowing End Pin */}
                    <circle cx="430" cy="180" r="5" fill="#FF5E8E" className="animate-pulse" />
                    <circle cx="430" cy="180" r="11" stroke="#FF5E8E" strokeWidth="1.5" fill="none" className="animate-ping" />

                    {/* Airplane following dotted path */}
                    <motion.g
                      animate={{ 
                        x: [60, 160, 260, 360, 430], 
                        y: [410, 220, 120, 140, 180], 
                        rotate: [-65, -35, 10, 25, 45] 
                      }}
                      transition={{ repeat: Infinity, duration: 8, ease: "easeInOut" }}
                    >
                      <g transform="translate(-10, -10)">
                        <Plane className="h-5 w-5 text-indigo-600 fill-indigo-650" />
                      </g>
                    </motion.g>
                  </svg>

                  {/* Location label: Start */}
                  <div className="absolute left-6 bottom-[115px] z-20 bg-slate-900/90 text-white text-[9px] font-bold px-2.5 py-1.2 rounded-xl shadow-md uppercase tracking-wider">
                    New Delhi (DEL)
                  </div>
                  
                  {/* Location label: End */}
                  <div className="absolute right-4 top-[135px] z-20 bg-slate-900/90 text-white text-[9px] font-bold px-2.5 py-1.2 rounded-xl shadow-md uppercase tracking-wider">
                    Paris (CDG)
                  </div>

                  {/* Floating Destination card (Top Left) */}
                  <motion.div
                    animate={{ y: [0, -10, 0] }}
                    transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                    className="absolute left-2 top-[30px] z-20 glass px-4 py-2.5 rounded-2xl border border-white/20 dark:border-slate-800/40 shadow-lg flex items-center gap-2"
                  >
                    <span className="text-base">🏖️</span>
                    <div>
                      <h4 className="text-[10px] font-black text-slate-800 dark:text-white uppercase tracking-wider leading-none">Bali, Indonesia</h4>
                      <p className="text-[8px] text-slate-400 font-bold mt-0.5">5 Days Escape</p>
                    </div>
                  </motion.div>

                  {/* Floating Weather widget (Bottom Right) */}
                  <motion.div
                    animate={{ y: [0, -12, 0] }}
                    transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
                    className="absolute right-2 bottom-[30px] z-20 glass px-4 py-2.5 rounded-2xl border border-white/20 dark:border-slate-800/40 shadow-lg flex items-center gap-2.5"
                  >
                    <Sun className="h-4.5 w-4.5 text-amber-500 fill-amber-400" />
                    <div>
                      <h4 className="text-[10px] font-black text-slate-800 dark:text-white uppercase tracking-wider leading-none">Santorini</h4>
                      <p className="text-[8px] text-slate-400 font-bold mt-0.5">Sunny • 26°C</p>
                    </div>
                  </motion.div>

                  {/* Floating Travel score card (Top Right) */}
                  <motion.div
                    animate={{ y: [0, -8, 0] }}
                    transition={{ repeat: Infinity, duration: 3.5, ease: "easeInOut", delay: 0.8 }}
                    className="absolute right-6 top-[20px] z-20 glass px-4 py-2.5 rounded-2xl border border-white/20 dark:border-slate-800/40 shadow-lg flex items-center gap-2.5"
                  >
                    <span className="h-4 w-4 rounded-full bg-emerald-500/10 text-emerald-600 dark:text-emerald-450 border border-emerald-500/25 flex items-center justify-center text-[8px] font-bold animate-pulse">✓</span>
                    <div>
                      <h4 className="text-[10px] font-black text-slate-800 dark:text-white uppercase tracking-wider leading-none">Match Score</h4>
                      <p className="text-[8px] text-emerald-500 dark:text-emerald-450 font-black mt-0.5">9.8/10 Match</p>
                    </div>
                  </motion.div>

                  {/* Floating Budget Card (Bottom Left) */}
                  <motion.div
                    animate={{ y: [0, -9, 0] }}
                    transition={{ repeat: Infinity, duration: 3.8, ease: "easeInOut", delay: 0.3 }}
                    className="absolute left-6 bottom-[25px] z-20 glass px-4 py-2.5 rounded-2xl border border-white/20 dark:border-slate-800/40 shadow-lg space-y-1.5"
                  >
                    <div className="flex justify-between items-center gap-6">
                      <span className="text-[9px] font-bold text-slate-400 uppercase tracking-wider">Estimated Budget</span>
                      <span className="text-[9px] font-black text-slate-850 dark:text-white leading-none">₹35,000</span>
                    </div>
                    <div className="h-1.2 w-28 bg-slate-200 dark:bg-slate-800 rounded-full overflow-hidden">
                      <div className="h-full w-[65%] bg-indigo-500 rounded-full" />
                    </div>
                  </motion.div>
                </div>

              </div>
            </div>
            </div>

            {/* Section 1: Popular Destinations */}
            <PopularDestinations onSelectPrompt={(promptText) => {
              setPrompt(promptText);
              const el = document.querySelector('textarea');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.focus();
              }
              showToast("Loaded collection! Ready to plan.", "success");
            }} />

            {/* How It Works Section */}
            <HowItWorks />

            {/* Section 2: Trending Itineraries (Horizontal carousel) */}
            <TrendingItineraries onSelectPrompt={(promptText) => {
              setPrompt(promptText);
              const el = document.querySelector('textarea');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.focus();
              }
              showToast("Loaded popular trip! Ready to plan.", "success");
            }} />

            {/* Section 3: Why Travelers Love Aventra */}
            <WhyAventra />

            {/* Section 4: Travel Categories (Asymmetrical layout) */}
            <TravelCategories onSelectPrompt={(promptText) => {
              setPrompt(promptText);
              const el = document.querySelector('textarea');
              if (el) {
                el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                el.focus();
              }
              showToast("Loaded style recommendation! Ready to plan.", "success");
            }} />



            {/* Section 6: Testimonials (3 realistic user cards) */}
            <Testimonials />

            {/* Section 7: FAQ (modern accordion) */}
            <FAQ />

            {/* Saved Trips Drawer if any exist */}
            <div id="saved-trips-section" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <SavedTripsDrawer />
            </div>

          </div>
        ) : (
          /* ITINERARY VIEWER DASHBOARD (Trip generated!) */
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 space-y-6">
            
            {/* Top Toolbar Actions */}
            <div className="flex flex-col sm:flex-row gap-4 items-center justify-between border-b border-slate-200/50 dark:border-slate-800/50 pb-5">
              <button
                onClick={() => setCurrentItinerary(null)}
                className="flex items-center gap-1 text-slate-500 hover:text-slate-850 dark:hover:text-white text-xs font-semibold transition-all focus:outline-none"
              >
                <ChevronLeft className="h-4 w-4" /> Plan Another Trip
              </button>

              <div className="flex flex-wrap items-center gap-2">
                <button
                  onClick={handleCopyItinerary}
                  className="px-3.5 py-2 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all focus:outline-none"
                >
                  <Copy className="h-4 w-4 text-slate-400" /> Copy Text
                </button>
                
                <button
                  onClick={handleShare}
                  className="px-3.5 py-2 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all focus:outline-none"
                >
                  <Share2 className="h-4 w-4 text-slate-400" /> Share
                </button>
                
                <button
                  onClick={handlePDFExport}
                  className="px-3.5 py-2 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all focus:outline-none"
                >
                  <Download className="h-4 w-4 text-slate-400" /> Export PDF
                </button>

                <button
                  onClick={() => window.print()}
                  className="px-3.5 py-2 bg-white dark:bg-slate-900 hover:bg-slate-100 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-800 text-slate-700 dark:text-slate-300 rounded-xl text-xs font-semibold flex items-center gap-1.5 shadow-sm transition-all focus:outline-none sm:flex hidden"
                >
                  <Printer className="h-4 w-4 text-slate-400" /> Print
                </button>
              </div>
            </div>

            {/* Split Screen 2-column Dashboard */}
            {(() => {
              const details = getPremiumDetails(currentItinerary.destination);
              const breakdown = generateBudgetBreakdown(currentItinerary.estimatedBudget);
              
              return (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
                  {/* Left Column - Scrollable Schedule list (8 Cols) */}
                  <div className="lg:col-span-8 space-y-6">
                    <ItineraryOverview />
                    <ItineraryDay />
                    <HotelRecommendations hotels={details.hotels} destination={currentItinerary.destination} travelDate={travelDate} guestCount={guestCount} />
                    <RestaurantRecommendations showToast={showToast} />
                    <TravelScrapbook />
                    <FlightInformation flights={details.flights} destination={currentItinerary.destination} travelDate={travelDate} guestCount={guestCount} />
                    <PhotoGallery photos={details.gallery} destination={currentItinerary.destination} />
                  </div>

                  {/* Right Column - Sticky Map & Saved Trip list (4 Cols) */}
                  <div className="lg:col-span-4 space-y-6 lg:sticky lg:top-20">
                    <div className="h-[380px] w-full">
                      <MapSection />
                    </div>
                    <WeatherForecast forecast={details.weatherForecast} today={details.weatherToday} destination={currentItinerary.destination} />
                    <BudgetBreakdown 
                      breakdown={breakdown} 
                      travelDate={travelDate} 
                    />
                    <ExportPanel 
                      onPDFExport={handlePDFExport} 
                      onCopyLink={handleShare} 
                      travelDate={travelDate} 
                      showToast={showToast} 
                    />
                    <TravelTips />
                    <TransitGuide />
                    <TravelDictionary />
                    <RefinementBar />
                    <SavedTripsDrawer />
                  </div>
                </div>
              );
            })()}

          </div>
        )}

        {/* Global Floating Toast Popup */}
        <AnimatePresence>
          {toast && (
            <motion.div
              initial={{ opacity: 0, y: 50, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 20, scale: 0.9 }}
              className={`fixed bottom-5 right-5 z-[9999] px-4.5 py-3 rounded-2xl shadow-lg border text-xs font-medium flex items-center gap-2 ${
                toast.type === 'success'
                  ? 'bg-emerald-500 text-white border-emerald-400/40'
                  : toast.type === 'error'
                  ? 'bg-rose-500 text-white border-rose-400/40'
                  : 'bg-indigo-600 text-white border-indigo-500/40'
              }`}
            >
              <CheckCircle2 className="h-4.5 w-4.5 shrink-0" />
              <span>{toast.message}</span>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Global Auth Modal popup */}
        <AnimatePresence>
          {showAuthModal && <AuthModal showToast={showToast} />}
        </AnimatePresence>

      </main>
      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <TripProvider>
        <MainContent />
      </TripProvider>
    </ThemeProvider>
  );
}
