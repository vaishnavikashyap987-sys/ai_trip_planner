import React from 'react';
import { Sun, Cloud, CloudRain, CloudSun } from 'lucide-react';

export default function WeatherForecast({ forecast, today }) {
  if (!forecast || !forecast.length) return null;

  const getWeatherIcon = (condition) => {
    const cond = condition.toLowerCase();
    if (cond.includes('rain') || cond.includes('shower')) return <CloudRain className="h-4.5 w-4.5 text-blue-500" />;
    if (cond.includes('cloudy')) return <Cloud className="h-4.5 w-4.5 text-slate-450" />;
    if (cond.includes('partly')) return <CloudSun className="h-4.5 w-4.5 text-amber-500" />;
    return <Sun className="h-4.5 w-4.5 text-amber-500 fill-amber-300" />;
  };

  return (
    <div className="glass-premium p-6 rounded-[24px] space-y-4 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight">Weather Outlook</h3>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider">Current: {today?.temp || '26°C'} • {today?.condition || 'Clear'}</p>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {forecast.map((fc, idx) => (
          <div key={idx} className="bg-white/20 dark:bg-slate-900/40 rounded-xl p-2 flex flex-col items-center justify-between border border-white/20 dark:border-slate-850">
            <span className="text-[10px] text-slate-400 dark:text-slate-500 font-bold">{fc.day}</span>
            <div className="my-2.5">
              {getWeatherIcon(fc.condition)}
            </div>
            <span className="text-xs font-black text-slate-800 dark:text-slate-205">{fc.temp}</span>
          </div>
        ))}
      </div>
    </div>
  );
}
