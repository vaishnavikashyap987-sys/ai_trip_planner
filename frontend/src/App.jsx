import React, { useState, useEffect } from 'react';
import { TripProvider, useTrip } from './context/TripContext';
import { ThemeProvider, useTheme } from './context/ThemeContext';
import MapSection from './components/MapSection';
import ItineraryOverview from './components/ItineraryOverview';
import ItineraryDay from './components/ItineraryDay';
import RefinementBar from './components/RefinementBar';
import SavedTripsDrawer from './components/SavedTripsDrawer';
import AttractionsCarousel from './components/AttractionsCarousel';
import PopularItineraries from './components/PopularItineraries';
import ValuePropSection from './components/ValuePropSection';
import HowItWorks from './components/HowItWorks';
import Footer from './components/Footer';
import Logo from './components/Logo';
import { 
  Sun, Moon, Laptop, Plane, Sparkles, Copy, Share2, Download, Printer, 
  ChevronLeft, AlertTriangle, Compass, CheckCircle2, MapPin, Map, HelpCircle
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
    getProgress 
  } = useTrip();

  const { theme, setTheme } = useTheme();
  const [prompt, setPrompt] = useState('');
  const [toast, setToast] = useState(null);
  const [factIndex, setFactIndex] = useState(0);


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
      let yOffset = 15;

      // Title
      doc.setFont("Helvetica", "bold");
      doc.setFontSize(22);
      doc.text(currentItinerary.destination, 15, yOffset);
      yOffset += 8;

      // Meta
      doc.setFontSize(11);
      doc.setFont("Helvetica", "normal");
      doc.text(`Duration: ${currentItinerary.duration} Days | Style: ${currentItinerary.tripType}`, 15, yOffset);
      yOffset += 6;
      doc.text(`Estimated Budget: ${currentItinerary.estimatedBudget} | Estimated Total Cost: ${currentItinerary.totalCost}`, 15, yOffset);
      yOffset += 10;

      // Summary
      doc.setFont("Helvetica", "oblique");
      doc.setFontSize(10);
      const splitSummary = doc.splitTextToSize(currentItinerary.summary, 180);
      doc.text(splitSummary, 15, yOffset);
      yOffset += splitSummary.length * 5 + 6;

      // Itinerary Days
      currentItinerary.itinerary.forEach(day => {
        if (yOffset > 250) {
          doc.addPage();
          yOffset = 15;
        }

        doc.setFont("Helvetica", "bold");
        doc.setFontSize(14);
        doc.text(`Day ${day.dayNumber}: ${day.theme}`, 15, yOffset);
        yOffset += 8;

        day.activities.forEach(act => {
          if (yOffset > 260) {
            doc.addPage();
            yOffset = 15;
          }

          doc.setFont("Helvetica", "bold");
          doc.setFontSize(11);
          doc.text(`${act.time} - ${act.place}`, 15, yOffset);
          
          doc.setFont("Helvetica", "normal");
          doc.setFontSize(10);
          doc.text(`Category: ${act.category} | Cost: ${act.cost === 0 ? 'Free' : `₹${act.cost}`} | Duration: ${act.duration}`, 15, yOffset + 4.5);
          
          const splitDesc = doc.splitTextToSize(act.description, 180);
          doc.text(splitDesc, 15, yOffset + 9);
          
          yOffset += splitDesc.length * 4.5 + 13;
        });

        yOffset += 4;
      });

      doc.save(`${currentItinerary.destination.replace(/\s+/g, '_')}_itinerary.pdf`);
      showToast("PDF Itinerary downloaded!", "success");
    } catch (err) {
      console.error(err);
      showToast("Failed to generate PDF. Try copying instead.", "error");
    }
  };

  return (
    <div className="relative min-h-screen text-slate-850 dark:text-slate-100 font-sans antialiased pb-12 transition-colors duration-300">
      {/* Full-screen Background Image spanning edge-to-edge */}
      <div className="fixed inset-0 w-full h-full -z-10 pointer-events-none overflow-hidden">
        <img 
          src="/footer.png" 
          alt="Travel Landscape Background" 
          className="w-full h-full object-cover object-center" 
        />
        {/* Soft responsive overlay, no blur to keep background photo crisp */}
        <div className="absolute inset-0 bg-white/35 dark:bg-slate-950/65 pointer-events-none" />
      </div>

      {/* Floating Header */}
      <header className="sticky top-0 z-50 glass-nav border-b border-slate-200/50 dark:border-slate-800/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          <Logo className="h-9 w-auto" />

          {/* Desktop Navigation Links */}
          <nav className="hidden md:flex items-center space-x-8 text-[11px] font-bold tracking-wider text-slate-650 dark:text-slate-300">
            <button 
              onClick={() => {
                window.scrollTo({ top: 0, behavior: 'smooth' });
                setCurrentItinerary(null);
              }}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors uppercase"
            >
              Plan Trip
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('how-it-works-section');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors uppercase"
            >
              How It Works
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('explore-section');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors uppercase"
            >
              Explore
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('attractions-section');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors uppercase"
            >
              Attractions
            </button>
            <button 
              onClick={() => {
                const el = document.getElementById('saved-trips-section') || document.querySelector('[class*="SavedTrips"]');
                if (el) el.scrollIntoView({ behavior: 'smooth', block: 'center' });
              }}
              className="hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors uppercase"
            >
              Saved Trips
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
              <button
                onClick={() => setTheme('system')}
                className={`p-1.5 rounded-lg transition-all ${theme === 'system' ? 'bg-white dark:bg-slate-800 text-indigo-600 dark:text-indigo-400 shadow-sm' : 'text-slate-400 hover:text-slate-600'}`}
                title="System Theme"
              >
                <Laptop className="h-4.5 w-4.5" />
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 relative z-10">
        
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
        )}

        {/* LANDING PAGE (No itinerary generated yet) */}
        {!currentItinerary ? (
          <div className="space-y-12 py-8 max-w-4xl mx-auto px-6">
            {/* Travel Hero Header */}
            <div className="text-center space-y-4">

              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.15 }}
                className="text-4xl sm:text-6xl font-extrabold tracking-tight bg-gradient-to-r from-slate-900 via-indigo-950 to-slate-900 dark:from-white dark:via-indigo-100 dark:to-slate-200 bg-clip-text text-transparent leading-none font-sans"
              >
                Your next journey,<br/>drawn in seconds.
              </motion.h1>

              <motion.p
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.6, delay: 0.3 }}
                className="text-base sm:text-lg text-slate-700 dark:text-slate-350 max-w-xl mx-auto leading-relaxed font-semibold"
              >
                Specify your destination, style, and budget limits, and watch AventraAI build a day-by-day interactive map and activities outline.
              </motion.p>
            </div>

            {/* Main Prompt Form */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="bg-white/70 dark:bg-slate-900/70 backdrop-blur-md p-6 rounded-3xl border border-slate-200/50 dark:border-slate-800/50 shadow-2xl"
            >
              <form onSubmit={handleGenerate} className="space-y-4">
                <div className="relative">
                  <textarea
                    rows="4"
                    value={prompt}
                    onChange={(e) => setPrompt(e.target.value)}
                    placeholder="Tell us about your dream trip... (e.g. Plan a 5-day budget trip to Goa with friends under ₹20,000, or a family vacation to Himachal)"
                    className="w-full p-4 bg-white/40 dark:bg-slate-950/40 border border-slate-200 dark:border-slate-850 rounded-2xl focus:outline-none focus:ring-2 focus:ring-indigo-500 text-slate-850 dark:text-slate-100 text-sm leading-relaxed placeholder-slate-500 resize-none"
                  />
                  <div className="absolute right-3.5 bottom-3 text-[10px] text-slate-400 select-none">
                    {prompt.length} characters
                  </div>
                </div>

                <div className="flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-1.5 text-xs text-slate-550 dark:text-slate-400">
                    <CheckCircle2 className="h-4 w-4 text-indigo-500" />
                    <span>Always returns structured, interactive plans.</span>
                  </div>

                  <button
                    type="submit"
                    disabled={!prompt.trim() || loading}
                    className="px-6 py-3 bg-indigo-600 hover:bg-indigo-700 disabled:opacity-50 text-white rounded-2xl text-sm font-bold flex items-center gap-1.5 shadow-md shadow-indigo-600/10 hover:shadow-indigo-600/20 active:scale-98 transition-all"
                  >
                    <Sparkles className="h-4 w-4" /> Create My Itinerary
                  </button>
                </div>
              </form>
            </motion.div>

            {/* Centered Boxed Content (Value Prop, Popular, Attractions) */}
            <div className="max-w-4xl mx-auto space-y-12 px-6">
              {/* Value Proposition Section */}
              <ValuePropSection />

              {/* How It Works Section */}
              <HowItWorks />

              {/* Popular Itineraries Section */}
              <div id="explore-section">
                <PopularItineraries onSelectPrompt={(promptText) => {
                  setPrompt(promptText);
                  const el = document.querySelector('textarea');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                    el.focus();
                  }
                  showToast("Loaded popular itinerary! Ready to generate.", "success");
                }} />
              </div>

              {/* Attractions Carousel Section */}
              <div id="attractions-section">
                <AttractionsCarousel onSelectPrompt={(promptText) => {
                  setPrompt(promptText);
                  const el = document.querySelector('textarea');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth', block: 'center' });
                  }
                  showToast("Loaded attraction recommendation! Ready to generate.", "success");
                }} />
              </div>
            </div>

            {/* Saved Trips section if any exist */}
            <div id="saved-trips-section">
              <SavedTripsDrawer />
            </div>
          </div>
        ) : (
          /* ITINERARY VIEWER DASHBOARD (Trip generated!) */
          <div className="space-y-6">
            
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
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              
              {/* Left Column - Scrollable Schedule list (7 Cols) */}
              <div className="lg:col-span-7 space-y-6">
                <ItineraryOverview />
                <ItineraryDay />
                <RefinementBar />
              </div>

              {/* Right Column - Sticky Map & Saved Trip list (5 Cols) */}
              <div className="lg:col-span-5 space-y-6 lg:sticky lg:top-24">
                <div className="h-[400px] w-full">
                  <MapSection />
                </div>
                <SavedTripsDrawer />
              </div>

            </div>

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
