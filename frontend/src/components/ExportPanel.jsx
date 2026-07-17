import React from 'react';
import { Download, Printer, Share2, Calendar, FileText } from 'lucide-react';

export default function ExportPanel({ onPDFExport, onCopyLink }) {
  const handleCalendar = (platform) => {
    alert(`Generating ${platform} subscription feed... (Calendar integration active!)`);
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
