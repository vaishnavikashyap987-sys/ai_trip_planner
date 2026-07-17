
import React from 'react';

export default function Logo({ className = "h-10 w-auto" }) {
  return (
    <svg 
      viewBox="0 0 500 150" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} text-slate-900 dark:text-slate-100 transition-colors`}
    >
      <defs>
        {/* Gradient for circular icon and letter V */}
        <linearGradient id="gradientIcon" x1="20" y1="20" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#A78BFA" /> {/* violet-400 */}
          <stop offset="50%" stop-color="#60A5FA" /> {/* blue-400 */}
          <stop offset="100%" stop-color="#3B82F6" /> {/* blue-500 */}
        </linearGradient>
        <linearGradient id="mountainPurple" x1="45" y1="85" x2="70" y2="60" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#8B5CF6" />
          <stop offset="100%" stop-color="#C084FC" />
        </linearGradient>
        <linearGradient id="mountainBlue" x1="65" y1="85" x2="90" y2="65" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#2563EB" />
          <stop offset="100%" stop-color="#93C5FD" />
        </linearGradient>
        <linearGradient id="riverGrad" x1="68" y1="65" x2="70" y2="85" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#FFFFFF" />
          <stop offset="100%" stop-color="#E2E8F0" />
        </linearGradient>
        <linearGradient id="lineGradL" x1="20" y1="110" x2="135" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#A78BFA" stop-opacity="0.1" />
          <stop offset="100%" stop-color="#A78BFA" />
        </linearGradient>
        <linearGradient id="lineGradR" x1="395" y1="110" x2="480" y2="110" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stop-color="#60A5FA" />
          <stop offset="100%" stop-color="#60A5FA" stop-opacity="0.1" />
        </linearGradient>
      </defs>

      {/* ICON GROUP (Centered on left) */}
      <g transform="translate(15, 10)">
        {/* Outer Circle Arc (open at top-right) */}
        <path d="M 102, 60 A 45, 45 0 1, 1 82, 22" fill="none" stroke="url(#gradientIcon)" stroke-width="5" stroke-linecap="round" />

        {/* A Shape (responsive using currentColor) */}
        <path d="M 45, 85 L 68, 32 L 91, 85" stroke="currentColor" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" />
        
        {/* Mountains inside the base of A */}
        <path d="M 42, 85 L 58, 68 L 74, 85 Z" fill="url(#mountainPurple)" opacity="0.95" />
        <path d="M 64, 85 L 80, 66 L 94, 85 Z" fill="url(#mountainBlue)" opacity="0.95" />
        <path d="M 52, 85 L 69, 60 L 86, 85 Z" fill="#6D28D9" opacity="0.8" />

        {/* River winding down */}
        <path d="M 69, 65 Q 63, 75 73, 80 T 67, 85" fill="none" stroke="url(#riverGrad)" stroke-width="3" stroke-linecap="round" />

        {/* Airplane and jet trail */}
        <path d="M 69, 60 Q 90, 52 100, 32 T 115, 22" fill="none" stroke="url(#gradientIcon)" stroke-width="3" stroke-linecap="round" />
        
        {/* Small Plane shape */}
        <g transform="translate(113, 23) rotate(42)">
          <path d="M -5,0 L 5,0 L 2,-1 L 2,-6 L 0.8,-6 L 0.8,-1.5 L -2.5,-1.5 L -4,-3.5 L -5,-3.5 L -4.5,-1 L -5,0 Z" fill="currentColor" />
          <path d="M -1,-1 L 0,-8 L 2,-8 L 1,-1 Z" fill="currentColor" />
          <path d="M -1,1 L 0,8 L 2,8 L 1,1 Z" fill="currentColor" />
        </g>

        {/* Star sparkles */}
        <path d="M 45, 30 Q 48, 30 48, 27 Q 48, 30 51, 30 Q 48, 30 48, 33 Q 48, 30 45, 30 Z" fill="#A78BFA" />
        <path d="M 56, 42 Q 58, 42 58, 40 Q 58, 42 60, 42 Q 58, 42 58, 44 Q 58, 42 56, 42 Z" fill="#60A5FA" opacity="0.8" />
      </g>

      {/* TEXT GROUP (AVENTRA) */}
      <g transform="translate(155, 30)">
        {/* A */}
        <path d="M 12, 50 L 26, 12 L 40, 50" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 19, 38 H 33" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" />

        {/* V */}
        <path d="M 52, 12 L 66, 50 L 80, 12" stroke="url(#gradientIcon)" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />

        {/* E (Three horizontal lines) */}
        <line x1="92" y1="16" x2="118" y2="16" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
        <line x1="92" y1="31" x2="114" y2="31" stroke="currentColor" stroke-width="5" stroke-linecap="round" />
        <line x1="92" y1="46" x2="118" y2="46" stroke="currentColor" stroke-width="6" stroke-linecap="round" />

        {/* N */}
        <path d="M 130, 50 V 12 L 156, 50 V 12" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />

        {/* T */}
        <line x1="168" y1="15" x2="198" y2="15" stroke="currentColor" stroke-width="6" stroke-linecap="round" />
        <line x1="183" y1="15" x2="183" y2="50" stroke="currentColor" stroke-width="6" stroke-linecap="round" />

        {/* R */}
        <path d="M 210, 50 V 12 H 228 C 238, 12 244, 18 244, 27 C 244, 35 238, 39 228, 39 H 210" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 226, 39 L 244, 50" stroke="currentColor" stroke-width="6" stroke-linecap="round" />

        {/* A */}
        <path d="M 256, 50 L 270, 12 L 284, 50" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" />
        <path d="M 263, 38 H 277" stroke="currentColor" stroke-width="4.5" stroke-linecap="round" />
      </g>

      {/* TAGLINE & LINES */}
      <line x1="20" y1="110" x2="135" y2="110" stroke="url(#lineGradL)" stroke-width="2" />
      <text x="148" y="114" fill="currentColor" font-family="'Inter', system-ui, sans-serif" font-size="11" font-weight="700" letter-spacing="4.5">PLAN SMART. TRAVEL FARTHER.</text>
      <line x1="395" y1="110" x2="480" y2="110" stroke="url(#lineGradR)" stroke-width="2" />
    </svg>
  );
}
