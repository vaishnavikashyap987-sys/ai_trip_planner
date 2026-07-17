import React, { useState } from 'react';
import { Download, Share2, Link2, X, Mail } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const SOCIAL_PLATFORMS = [
  {
    id: 'whatsapp',
    label: 'WhatsApp',
    color: '#25D366',
    hoverColor: '#128C7E',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/>
      </svg>
    ),
    getUrl: (text, url) => `https://wa.me/?text=${encodeURIComponent(text + '\n' + url)}`
  },
  {
    id: 'twitter',
    label: 'Twitter / X',
    color: '#000000',
    hoverColor: '#333333',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.744l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
      </svg>
    ),
    getUrl: (text, url) => `https://twitter.com/intent/tweet?text=${encodeURIComponent(text)}&url=${encodeURIComponent(url)}`
  },
  {
    id: 'facebook',
    label: 'Facebook',
    color: '#1877F2',
    hoverColor: '#1557b0',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
    getUrl: (text, url) => `https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}&quote=${encodeURIComponent(text)}`
  },
  {
    id: 'telegram',
    label: 'Telegram',
    color: '#2AABEE',
    hoverColor: '#1a8cbf',
    icon: (
      <svg className="h-5 w-5" viewBox="0 0 24 24" fill="currentColor">
        <path d="M11.944 0A12 12 0 0 0 0 12a12 12 0 0 0 12 12 12 12 0 0 0 12-12A12 12 0 0 0 12 0a12 12 0 0 0-.056 0zm4.962 7.224c.1-.002.321.023.465.14a.506.506 0 0 1 .171.325c.016.093.036.306.02.472-.18 1.898-.962 6.502-1.36 8.627-.168.9-.499 1.201-.82 1.23-.696.065-1.225-.46-1.9-.902-1.056-.693-1.653-1.124-2.678-1.8-1.185-.78-.417-1.21.258-1.91.177-.184 3.247-2.977 3.307-3.23.007-.032.014-.15-.056-.212s-.174-.041-.249-.024c-.106.024-1.793 1.14-5.061 3.345-.48.33-.913.49-1.302.48-.428-.008-1.252-.241-1.865-.44-.752-.245-1.349-.374-1.297-.789.027-.216.325-.437.893-.663 3.498-1.524 5.83-2.529 6.998-3.014 3.332-1.386 4.025-1.627 4.476-1.635z"/>
      </svg>
    ),
    getUrl: (text, url) => `https://t.me/share/url?url=${encodeURIComponent(url)}&text=${encodeURIComponent(text)}`
  },
  {
    id: 'email',
    label: 'Email',
    color: '#6366f1',
    hoverColor: '#4f46e5',
    icon: <Mail className="h-5 w-5" />,
    getUrl: (text, url) => `mailto:?subject=${encodeURIComponent('Check out my trip itinerary!')}&body=${encodeURIComponent(text + '\n\n' + url)}`
  },
  {
    id: 'copy',
    label: 'Copy Link',
    color: '#64748b',
    hoverColor: '#475569',
    icon: <Link2 className="h-5 w-5" />,
    getUrl: null // handled separately
  }
];

export default function ShareExportBar({ itinerary, onPDFExport, onCopyLink, onToast }) {
  const [showShareMenu, setShowShareMenu] = useState(false);

  if (!itinerary) return null;

  const shareText = `✈️ Check out my ${itinerary.duration}-day trip to ${itinerary.destination}! Planned with Aventra AI — ${itinerary.tripType} | Budget: ${itinerary.estimatedBudget}`;
  const shareUrl = window.location.href;

  const handlePlatformShare = (platform) => {
    if (platform.id === 'copy') {
      navigator.clipboard.writeText(shareUrl);
      onToast?.('Link copied to clipboard!', 'success');
      setShowShareMenu(false);
      return;
    }
    const url = platform.getUrl(shareText, shareUrl);
    window.open(url, '_blank', 'noopener,noreferrer,width=600,height=500');
    setShowShareMenu(false);
  };

  return (
    <div className="relative mt-6">
      {/* Main action bar */}
      <div className="bg-white/35 dark:bg-slate-900/35 backdrop-blur-2xl border border-white/35 dark:border-slate-800/40 rounded-[24px] p-5 shadow-sm flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Left: Context text */}
        <div className="text-center sm:text-left">
          <p className="text-xs font-extrabold text-slate-800 dark:text-slate-200 tracking-tight">
            Trip to <span className="text-indigo-600 dark:text-indigo-400">{itinerary.destination}</span> ready!
          </p>
          <p className="text-[10px] text-slate-450 dark:text-slate-500 font-semibold mt-0.5">
            Download a PDF copy or share it with friends
          </p>
        </div>

        {/* Right: Action buttons */}
        <div className="flex items-center gap-2.5 flex-wrap justify-center sm:justify-end">

          {/* PDF Download Button */}
          <button
            onClick={onPDFExport}
            className="group flex items-center gap-2 px-4 py-2.5 bg-indigo-600 hover:bg-indigo-700 active:scale-95 text-white rounded-2xl text-xs font-bold shadow-md shadow-indigo-600/15 hover:shadow-indigo-600/25 transition-all duration-200 cursor-pointer"
          >
            <Download className="h-3.5 w-3.5 group-hover:translate-y-0.5 transition-transform" />
            Download PDF
          </button>

          {/* Share Button */}
          <button
            onClick={() => setShowShareMenu(prev => !prev)}
            className="group flex items-center gap-2 px-4 py-2.5 bg-white dark:bg-slate-900 hover:bg-slate-50 dark:hover:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 rounded-2xl text-xs font-bold shadow-sm transition-all duration-200 cursor-pointer"
          >
            <Share2 className="h-3.5 w-3.5 text-indigo-500 group-hover:scale-110 transition-transform" />
            Share Trip
          </button>

        </div>
      </div>

      {/* Social Share Dropdown Panel */}
      <AnimatePresence>
        {showShareMenu && (
          <>
            {/* Backdrop */}
            <div
              className="fixed inset-0 z-[40]"
              onClick={() => setShowShareMenu(false)}
            />

            <motion.div
              initial={{ opacity: 0, y: 12, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 8, scale: 0.96 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="absolute bottom-full mb-3 right-0 z-[50] w-full sm:w-[360px] bg-white/95 dark:bg-slate-900/95 backdrop-blur-xl border border-slate-200/60 dark:border-slate-800/60 rounded-[24px] shadow-2xl p-4"
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-4">
                <div>
                  <p className="text-xs font-extrabold text-slate-900 dark:text-white">Share your trip</p>
                  <p className="text-[10px] text-slate-400 dark:text-slate-500 font-medium mt-0.5 truncate max-w-[220px]">{itinerary.destination} · {itinerary.duration} Days</p>
                </div>
                <button
                  onClick={() => setShowShareMenu(false)}
                  className="p-1.5 rounded-xl hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
                >
                  <X className="h-3.5 w-3.5 text-slate-400" />
                </button>
              </div>

              {/* Share preview text */}
              <div className="bg-slate-50 dark:bg-slate-800/50 rounded-xl px-3 py-2.5 mb-4 border border-slate-100 dark:border-slate-800/50">
                <p className="text-[10px] text-slate-600 dark:text-slate-400 leading-relaxed font-medium line-clamp-2">
                  {shareText}
                </p>
              </div>

              {/* Platform buttons grid */}
              <div className="grid grid-cols-3 gap-2">
                {SOCIAL_PLATFORMS.map(platform => (
                  <button
                    key={platform.id}
                    onClick={() => handlePlatformShare(platform)}
                    className="flex flex-col items-center gap-1.5 p-3 rounded-2xl border border-slate-100 dark:border-slate-800/60 hover:border-transparent transition-all duration-200 cursor-pointer group"
                    style={{
                      '--hover-bg': platform.color + '15',
                      '--hover-color': platform.color
                    }}
                    onMouseEnter={e => {
                      e.currentTarget.style.backgroundColor = platform.color + '12';
                      e.currentTarget.style.borderColor = platform.color + '30';
                    }}
                    onMouseLeave={e => {
                      e.currentTarget.style.backgroundColor = '';
                      e.currentTarget.style.borderColor = '';
                    }}
                  >
                    <span
                      className="flex items-center justify-center w-9 h-9 rounded-xl text-white transition-all"
                      style={{ backgroundColor: platform.color }}
                    >
                      {platform.icon}
                    </span>
                    <span className="text-[9px] font-bold text-slate-600 dark:text-slate-400 text-center leading-tight">{platform.label}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
