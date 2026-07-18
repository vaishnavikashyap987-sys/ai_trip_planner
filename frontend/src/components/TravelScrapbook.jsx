import React, { useState, useEffect } from 'react';
import { useTrip } from '../context/TripContext';
import { Camera, Image as ImageIcon, Plus, Trash2, Heart, Award } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MOCK_SCRAPBOOK_IMAGES = {
  goa: [
    { url: "https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80", caption: "Sunset at Vagator Beach" },
    { url: "https://images.unsplash.com/photo-1506929562872-bb421503ef21?auto=format&fit=crop&w=600&q=80", caption: "Cruising down palm tree lanes" }
  ],
  paris: [
    { url: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=600&q=80", caption: "Eiffel Tower glittering at midnight" },
    { url: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?auto=format&fit=crop&w=600&q=80", caption: "Croissants walk in Montmartre" }
  ],
  tokyo: [
    { url: "https://images.unsplash.com/photo-1503899036084-c55cdd92da26?auto=format&fit=crop&w=600&q=80", caption: "Bustling neon streets of Shinjuku" },
    { url: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=600&q=80", caption: "Peaceful shrines in Asakusa" }
  ],
  swiss: [
    { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80", caption: "Waking up to the Matterhorn views" },
    { url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80", caption: "Cruising clear lakes in Lucerne" }
  ],
  switzerland: [
    { url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=600&q=80", caption: "Waking up to the Matterhorn views" },
    { url: "https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80", caption: "Cruising clear lakes in Lucerne" }
  ]
};

const DEFAULT_MOCKS = [
  { url: "https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80", caption: "Packing bags for the adventure" },
  { url: "https://images.unsplash.com/photo-1501504905252-473c47e087f8?auto=format&fit=crop&w=600&q=80", caption: "Plotting route pins on map board" }
];

export default function TravelScrapbook() {
  const { currentItinerary } = useTrip();
  const tripId = currentItinerary?.id || 'default';
  const localStorageKey = `aventra_scrapbook_${tripId}`;

  const [memories, setMemories] = useState([]);
  const [caption, setCaption] = useState('');
  const [imgUrl, setImgUrl] = useState('');
  const [fileBase64, setFileBase64] = useState('');
  const [showAddForm, setShowAddForm] = useState(false);

  // Load scrapbook items on mount/trip change
  useEffect(() => {
    try {
      const stored = localStorage.getItem(localStorageKey);
      if (stored) {
        setMemories(JSON.parse(stored));
      } else {
        const destName = currentItinerary?.destination?.toLowerCase() || '';
        let initialMocks = DEFAULT_MOCKS;

        for (const [key, value] of Object.entries(MOCK_SCRAPBOOK_IMAGES)) {
          if (destName.includes(key)) {
            initialMocks = value;
            break;
          }
        }
        
        const initial = initialMocks.map((m, idx) => ({
          id: `initial_${idx}`,
          url: m.url,
          caption: m.caption,
          date: new Date().toLocaleDateString(),
          likes: Math.floor(Math.random() * 12) + 2
        }));

        setMemories(initial);
        localStorage.setItem(localStorageKey, JSON.stringify(initial));
      }
    } catch (e) {
      console.error(e);
    }
  }, [tripId, currentItinerary?.destination]);

  // Sync to local storage on change
  const syncMemories = (updated) => {
    setMemories(updated);
    localStorage.setItem(localStorageKey, JSON.stringify(updated));
  };

  // Convert uploaded file to base64
  const handleFileUpload = (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onloadend = () => {
      setFileBase64(reader.result);
      setImgUrl(''); // Clear URL if file is selected
    };
    reader.readAsDataURL(file);
  };

  const handleAddMemory = (e) => {
    e.preventDefault();
    const finalUrl = fileBase64 || imgUrl || 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80';
    const finalCaption = caption.trim() || 'A beautiful memory';

    const newMemory = {
      id: `user_${Date.now()}`,
      url: finalUrl,
      caption: finalCaption,
      date: new Date().toLocaleDateString(),
      likes: 0
    };

    const updated = [newMemory, ...memories];
    syncMemories(updated);

    // Reset inputs
    setCaption('');
    setImgUrl('');
    setFileBase64('');
    setShowAddForm(false);
  };

  const handleDelete = (id) => {
    const updated = memories.filter(m => m.id !== id);
    syncMemories(updated);
  };

  const handleLike = (id) => {
    const updated = memories.map(m => {
      if (m.id === id) {
        return { ...m, likes: m.likes + 1 };
      }
      return m;
    });
    syncMemories(updated);
  };

  if (!currentItinerary) return null;

  return (
    <div className="glass-premium p-6 rounded-[28px] space-y-5 shadow-sm border border-white/20 dark:border-slate-800/40">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800/80 pb-3.5">
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Camera className="h-5 w-5 text-indigo-500 shrink-0" />
            Travel Scrapbook & Memories
          </h3>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider mt-0.5">Capture your polaroid timeline of {currentItinerary.destination}</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="flex items-center gap-1.5 px-3 py-1.8 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider transition-all shadow-sm cursor-pointer"
        >
          <Plus className="h-3.5 w-3.5" />
          Add Memory
        </button>
      </div>

      {/* Add Memory Form Accordion */}
      <AnimatePresence>
        {showAddForm && (
          <motion.form
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            onSubmit={handleAddMemory}
            className="p-4 bg-slate-50/50 dark:bg-slate-950/20 border border-slate-150/40 dark:border-slate-850 rounded-[22px] space-y-3.5 overflow-hidden"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {/* File upload */}
              <div className="space-y-1.5">
                <span className="text-[10px] text-slate-455 font-bold uppercase block tracking-wider">Option 1: Upload Photo</span>
                <label className="flex flex-col items-center justify-center h-[90px] border border-dashed border-slate-200 dark:border-slate-800 rounded-xl cursor-pointer hover:bg-slate-100/50 dark:hover:bg-slate-900 transition-colors">
                  <ImageIcon className="h-5 w-5 text-slate-400" />
                  <span className="text-[10px] font-bold text-slate-500 dark:text-slate-450 mt-1">
                    {fileBase64 ? 'Photo Selected!' : 'Choose Image File'}
                  </span>
                  <input 
                    type="file" 
                    accept="image/*" 
                    onChange={handleFileUpload} 
                    className="hidden" 
                  />
                </label>
              </div>

              {/* URL upload */}
              <div className="space-y-1.5 flex flex-col justify-between">
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-455 font-bold uppercase block tracking-wider">Option 2: Image URL</span>
                  <input
                    type="text"
                    placeholder="Paste unspash or web image link..."
                    value={imgUrl}
                    onChange={(e) => {
                      setImgUrl(e.target.value);
                      setFileBase64(''); // Clear uploaded file
                    }}
                    className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 rounded-xl text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold"
                  />
                </div>
                
                <div className="space-y-1.5">
                  <span className="text-[10px] text-slate-455 font-bold uppercase block tracking-wider">Caption Note</span>
                  <input
                    type="text"
                    placeholder="Write a sweet memory memory caption..."
                    value={caption}
                    onChange={(e) => setCaption(e.target.value)}
                    required
                    className="w-full px-3 py-2 text-xs bg-white dark:bg-slate-950 border border-slate-200/50 dark:border-slate-850 rounded-xl text-slate-800 dark:text-slate-200 focus:outline-none focus:ring-1 focus:ring-indigo-500 font-semibold"
                  />
                </div>
              </div>
            </div>

            <div className="flex gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowAddForm(false)}
                className="flex-1 py-2 text-center border border-slate-200 dark:border-slate-800 rounded-xl text-[10px] font-black uppercase tracking-wider text-slate-500 dark:text-slate-400 cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="flex-1 py-2 text-center bg-indigo-650 hover:bg-indigo-700 text-white rounded-xl text-[10px] font-black uppercase tracking-wider cursor-pointer"
              >
                Pin to Scrapbook
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>

      {/* Polaroid Gallery Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <AnimatePresence>
          {memories.map((mem) => (
            <motion.div
              key={mem.id}
              layout
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.9 }}
              className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-850 rounded-xl p-3 shadow-md rotate-[-1deg] hover:rotate-[1deg] transition-transform duration-300 hover:shadow-lg flex flex-col justify-between space-y-3.5 group/card"
            >
              {/* Image box */}
              <div className="aspect-[4/3] w-full rounded-lg overflow-hidden relative bg-slate-100 dark:bg-slate-950 border border-slate-100/50 dark:border-slate-800/40">
                <img 
                  src={mem.url} 
                  onError={(e) => {
                    e.target.onerror = null;
                    e.target.src = 'https://images.unsplash.com/photo-1488646953014-85cb44e25828?auto=format&fit=crop&w=600&q=80';
                  }}
                  alt={mem.caption} 
                  className="h-full w-full object-cover"
                />
                
                {/* Delete button floating overlay */}
                <button
                  onClick={() => handleDelete(mem.id)}
                  className="absolute top-2 right-2 p-1.5 bg-slate-950/70 hover:bg-rose-600 text-white rounded-lg opacity-0 group-hover/card:opacity-100 transition-all cursor-pointer shadow-md"
                  title="Delete memory"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>

              {/* Caption & Footer text */}
              <div className="px-1 space-y-2.5">
                <p className="text-[11.5px] font-black text-slate-800 dark:text-slate-200 leading-normal italic">
                  "{mem.caption}"
                </p>
                
                <div className="flex justify-between items-center text-[9px] font-bold text-slate-400 dark:text-slate-500 uppercase tracking-wider">
                  <span>Pin: {mem.date}</span>
                  
                  {/* Likes counter link */}
                  <button
                    onClick={() => handleLike(mem.id)}
                    className="flex items-center gap-1 hover:text-rose-500 transition-colors cursor-pointer group/like"
                  >
                    <Heart className={`h-3.5 w-3.5 ${mem.likes > 0 ? 'fill-rose-500 text-rose-500' : 'text-slate-400 group-hover/like:fill-rose-500'}`} />
                    <span>{mem.likes} Likes</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* No memories block */}
      {memories.length === 0 && (
        <p className="text-xs text-slate-455 italic text-center py-6">Your travel scrapbook is empty. Add a memory above!</p>
      )}
    </div>
  );
}
