import React from 'react';
import { Download, Printer, Share2, Calendar, FileText } from 'lucide-react';
import { useTrip } from '../context/TripContext';

// Helper to parse time string like "09:00 AM" into hours and minutes
const parseTime = (timeStr) => {
  const match = timeStr.match(/(\d+):(\d+)\s*(AM|PM)/i);
  if (match) {
    let hours = parseInt(match[1], 10);
    const minutes = parseInt(match[2], 10);
    const ampm = match[3].toUpperCase();
    if (ampm === 'PM' && hours < 12) hours += 12;
    if (ampm === 'AM' && hours === 12) hours = 0;
    return { hours, minutes };
  }
  return { hours: 9, minutes: 0 }; // Default fallback
};

// Helper to parse duration string like "2 hours" or "45 mins" into minutes
const parseDuration = (durationStr) => {
  const hrsMatch = durationStr.match(/(\d+(\.\d+)?)\s*hour/i);
  if (hrsMatch) {
    return parseFloat(hrsMatch[1]) * 60; // in minutes
  }
  const minsMatch = durationStr.match(/(\d+)\s*min/i);
  if (minsMatch) {
    return parseInt(minsMatch[1], 10);
  }
  return 120; // Default 2 hours
};

// Format date into standard ICS format YYYYMMDDTHHMMSS
const formatICSDate = (date) => {
  const pad = (n) => n.toString().padStart(2, '0');
  return `${date.getFullYear()}${pad(date.getMonth() + 1)}${pad(date.getDate())}T${pad(date.getHours())}${pad(date.getMinutes())}00`;
};

// Escape text characters for ICS format
const escapeICSText = (str) => {
  return str
    .replace(/\\/g, '\\\\')
    .replace(/,/g, '\\,')
    .replace(/;/g, '\\;')
    .replace(/\n/g, '\\n');
};

export default function ExportPanel({ onPDFExport, onCopyLink, travelDate, showToast }) {
  const { currentItinerary } = useTrip();

  const handleCalendar = (platform) => {
    if (!currentItinerary) {
      if (showToast) showToast("No itinerary found to export!", "error");
      return;
    }

    try {
      let icsContent = [
        'BEGIN:VCALENDAR',
        'VERSION:2.0',
        'PRODID:-//Aventra//AI Trip Planner//EN',
        'CALSCALE:GREGORIAN',
        'METHOD:PUBLISH'
      ];

      currentItinerary.itinerary.forEach((day) => {
        const dayNumber = day.dayNumber;
        day.activities.forEach((act, idx) => {
          // Calculate dates based on travelDate
          const tripStartDate = new Date(travelDate);
          const eventDate = new Date(tripStartDate);
          eventDate.setDate(tripStartDate.getDate() + (dayNumber - 1));

          const { hours, minutes } = parseTime(act.time);
          const startDateTime = new Date(eventDate);
          startDateTime.setHours(hours, minutes, 0, 0);

          const durationMins = parseDuration(act.duration);
          const endDateTime = new Date(startDateTime.getTime() + durationMins * 60 * 1000);

          const summary = `${currentItinerary.destination} - Day ${dayNumber}: ${act.place}`;
          const description = `${act.description}\\n\\nCategory: ${act.category}\\nCost: ${act.cost === 0 ? 'Free' : `₹${act.cost}`}`;
          const uid = `event_${currentItinerary.id || 'trip'}_d${dayNumber}_a${idx}_${startDateTime.getTime()}@aventra.com`;

          icsContent.push('BEGIN:VEVENT');
          icsContent.push(`UID:${uid}`);
          icsContent.push(`DTSTAMP:${formatICSDate(new Date())}`);
          icsContent.push(`DTSTART:${formatICSDate(startDateTime)}`);
          icsContent.push(`DTEND:${formatICSDate(endDateTime)}`);
          icsContent.push(`SUMMARY:${escapeICSText(summary)}`);
          icsContent.push(`DESCRIPTION:${description}`);
          icsContent.push(`LOCATION:${escapeICSText(act.place)}`);
          icsContent.push('END:VEVENT');
        });
      });

      icsContent.push('END:VCALENDAR');
      
      const blob = new Blob([icsContent.join('\r\n')], { type: 'text/calendar;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.setAttribute('download', `${currentItinerary.destination.replace(/\s+/g, '_')}_itinerary.ics`);
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);

      if (showToast) {
        if (platform === 'Google Calendar') {
          showToast(".ics downloaded! Import it in Google Calendar Settings.", "success");
        } else {
          showToast(".ics downloaded! Open to add to Apple Calendar.", "success");
        }
      }
    } catch (err) {
      console.error(err);
      if (showToast) showToast("Failed to generate calendar file.", "error");
    }
  };

  return (
    <div className="glass-premium p-6 rounded-[24px] space-y-4 shadow-sm">
      <div>
        <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">Export & Integration</h3>
        <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider">Sync or download your travel plans</p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {/* PDF Download - Primary CTA */}
        <button
          onClick={onPDFExport}
          className="sm:col-span-2 flex items-center justify-center gap-2 py-3 px-4 bg-indigo-600 hover:bg-indigo-700 text-white rounded-xl text-xs font-black shadow-md shadow-indigo-650/10 active:scale-98 transition-all hover-lift"
        >
          <FileText className="h-4.5 w-4.5" /> Export PDF Document
        </button>

        {/* Share Link */}
        <button
          onClick={onCopyLink}
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/60 hover:bg-white/60 dark:hover:bg-slate-900/60 text-slate-705 dark:text-slate-300 rounded-xl text-xs font-bold transition-all shadow-sm hover-lift"
        >
          <Share2 className="h-4 w-4 text-slate-405" /> Copy Link
        </button>

        {/* Print */}
        <button
          onClick={() => window.print()}
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/60 hover:bg-white/60 dark:hover:bg-slate-900/60 text-slate-705 dark:text-slate-300 rounded-xl text-xs font-bold transition-all shadow-sm hover-lift"
        >
          <Printer className="h-4 w-4 text-slate-405" /> Print Plan
        </button>

        {/* Google Calendar */}
        <button
          onClick={() => handleCalendar('Google Calendar')}
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/60 hover:bg-white/60 dark:hover:bg-slate-900/60 text-slate-705 dark:text-slate-300 rounded-xl text-xs font-bold transition-all shadow-sm hover-lift"
        >
          <Calendar className="h-4 w-4 text-slate-450" /> Google Calendar
        </button>

        {/* Apple Calendar */}
        <button
          onClick={() => handleCalendar('Apple Calendar')}
          className="flex items-center justify-center gap-2 py-2.5 px-3 bg-white/40 dark:bg-slate-900/40 border border-white/50 dark:border-slate-800/60 hover:bg-white/60 dark:hover:bg-slate-900/60 text-slate-705 dark:text-slate-300 rounded-xl text-xs font-bold transition-all shadow-sm hover-lift"
        >
          <Calendar className="h-4 w-4 text-slate-450" /> Apple Calendar
        </button>
      </div>
    </div>
  );
}
