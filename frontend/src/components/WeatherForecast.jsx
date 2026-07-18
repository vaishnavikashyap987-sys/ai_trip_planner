import React, { useState, useEffect } from 'react';
import { Sun, Cloud, CloudRain, CloudSun, Loader2, CloudSnow, CloudLightning } from 'lucide-react';

// Map WMO codes to conditions
const mapWeatherCode = (code) => {
  if (code === 0) return "Sunny";
  if (code >= 1 && code <= 3) return "Partly Cloudy";
  if (code === 45 || code === 48) return "Foggy";
  if (code >= 51 && code <= 55) return "Light Drizzle";
  if (code >= 61 && code <= 65) return "Rainy";
  if (code >= 71 && code <= 75) return "Snowy";
  if (code >= 80 && code <= 82) return "Showers";
  if (code >= 95 && code <= 99) return "Thunderstorm";
  return "Clear";
};

// Map day name from date string
const getDayName = (dateStr) => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', { weekday: 'short' });
};

export default function WeatherForecast({ forecast, today, destination }) {
  const [liveWeather, setLiveWeather] = useState(null);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!destination) return;

    setLoading(true);
    // Geocode destination name using free OpenStreetMap Nominatim
    fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(destination)}&limit=1`)
      .then(res => res.json())
      .then(geocodeData => {
        if (geocodeData && geocodeData[0]) {
          const lat = parseFloat(geocodeData[0].lat);
          const lon = parseFloat(geocodeData[0].lon);
          // Fetch weather from keyless Open-Meteo API
          return fetch(`https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lon}&current_weather=true&daily=temperature_2m_max,temperature_2m_min,weathercode&timezone=auto`);
        }
        throw new Error("Location not found");
      })
      .then(res => res.json())
      .then(weatherData => {
        if (weatherData && weatherData.current_weather && weatherData.daily) {
          const current = weatherData.current_weather;
          const daily = weatherData.daily;

          const formattedToday = {
            temp: `${Math.round(current.temperature)}°C`,
            condition: mapWeatherCode(current.weathercode)
          };

          const formattedForecast = daily.time.map((time, idx) => {
            const avgTemp = Math.round((daily.temperature_2m_max[idx] + daily.temperature_2m_min[idx]) / 2);
            return {
              day: getDayName(time),
              temp: `${avgTemp}°C`,
              condition: mapWeatherCode(daily.weathercode[idx])
            };
          });

          setLiveWeather({ today: formattedToday, forecast: formattedForecast });
        }
      })
      .catch(err => {
        console.error("Failed to fetch live weather, falling back to mock:", err);
        setLiveWeather(null); // Triggers fallback to props
      })
      .finally(() => {
        setLoading(false);
      });
  }, [destination]);

  // Determine active data (live or fallback props)
  const activeToday = liveWeather?.today || today;
  const activeForecast = liveWeather?.forecast || forecast;

  if (!activeForecast || !activeForecast.length) return null;

  const getWeatherIcon = (condition) => {
    const cond = condition.toLowerCase();
    if (cond.includes('rain') || cond.includes('shower') || cond.includes('drizzle')) return <CloudRain className="h-4.5 w-4.5 text-blue-500" />;
    if (cond.includes('cloudy')) return <Cloud className="h-4.5 w-4.5 text-slate-450" />;
    if (cond.includes('partly')) return <CloudSun className="h-4.5 w-4.5 text-amber-500" />;
    if (cond.includes('snow')) return <CloudSnow className="h-4.5 w-4.5 text-sky-300" />;
    if (cond.includes('thunder')) return <CloudLightning className="h-4.5 w-4.5 text-purple-500" />;
    return <Sun className="h-4.5 w-4.5 text-amber-500 fill-amber-300" />;
  };

  return (
    <div className="glass-premium p-6 rounded-[24px] space-y-4 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <h3 className="font-bold text-base text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            Weather Outlook
            {loading && <Loader2 className="h-3.5 w-3.5 text-indigo-500 animate-spin" />}
            {!loading && liveWeather && (
              <span className="text-[8px] bg-emerald-500/10 text-emerald-600 border border-emerald-500/20 px-1.5 py-0.2 rounded-md font-bold uppercase tracking-wider">Live</span>
            )}
          </h3>
          <p className="text-[10px] text-slate-400 dark:text-slate-500 uppercase font-black tracking-wider">
            Current: {activeToday?.temp || '26°C'} • {activeToday?.condition || 'Clear'}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-7 gap-1 sm:gap-2">
        {activeForecast.map((fc, idx) => (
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
