import React from 'react';

export default function PhotoGallery({ photos, destination }) {
  if (!photos || !photos.length) return null;

  return (
    <div className="glass-premium p-6 rounded-[24px] space-y-4 shadow-sm">
      <div>
        <h3 className="font-bold text-lg text-slate-900 dark:text-white tracking-tight">Destination Gallery</h3>
        <p className="text-xs text-slate-400 dark:text-slate-500">Visual highlights of {destination || 'your destination'}</p>
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
        {photos.slice(0, 4).map((url, index) => (
          <div
            key={index}
            className="h-28 sm:h-36 rounded-2xl overflow-hidden border border-white/40 dark:border-slate-850 group relative cursor-pointer shadow-sm hover-lift"
          >
            <img
              src={url}
              onError={(e) => {
                e.target.onerror = null;
                const fallbacks = [
                  'https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?auto=format&fit=crop&w=600&q=80',
                  'https://images.unsplash.com/photo-1476514525535-07fb3b4ae5f1?auto=format&fit=crop&w=600&q=80',
                  'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=600&q=80',
                  'https://images.unsplash.com/photo-1506744038136-46273834b3fb?auto=format&fit=crop&w=600&q=80'
                ];
                e.target.src = fallbacks[index % fallbacks.length];
              }}
              alt={`${destination || 'Travel'} Scene ${index + 1}`}
              className="w-full h-full object-cover group-hover:scale-108 transition-transform duration-500"
            />
            <div className="absolute inset-0 bg-black/10 group-hover:bg-transparent transition-colors duration-300" />
          </div>
        ))}
      </div>
    </div>
  );
}
