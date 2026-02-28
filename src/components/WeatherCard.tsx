import React from 'react';
import { motion } from 'motion/react';
import { 
  Cloud, 
  CloudDrizzle, 
  CloudFog, 
  CloudLightning, 
  CloudRain, 
  CloudSnow, 
  CloudSun, 
  Sun, 
  Wind, 
  Droplets,
  Navigation
} from 'lucide-react';
import { WeatherResponse, getWeatherDescription } from '../services/weatherService';
import { format } from 'date-fns';

interface WeatherCardProps {
  data: WeatherResponse;
  cityName: string;
}

const WeatherIcon = ({ code, isDay, size = 48 }: { code: number; isDay: boolean; size?: number }) => {
  if (code === 0) return <Sun size={size} className="text-yellow-400" />;
  if (code <= 3) return <CloudSun size={size} className="text-zinc-400" />;
  if (code === 45 || code === 48) return <CloudFog size={size} className="text-zinc-500" />;
  if (code <= 55) return <CloudDrizzle size={size} className="text-blue-400" />;
  if (code <= 65) return <CloudRain size={size} className="text-blue-500" />;
  if (code <= 75) return <CloudSnow size={size} className="text-zinc-100" />;
  if (code <= 82) return <CloudRain size={size} className="text-blue-600" />;
  if (code >= 95) return <CloudLightning size={size} className="text-purple-500" />;
  return <Cloud size={size} className="text-zinc-400" />;
};

export const WeatherCard: React.FC<WeatherCardProps> = ({ data, cityName }) => {
  const { current_weather, daily } = data;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="w-full max-w-2xl mx-auto overflow-hidden rounded-[2.5rem] bg-zinc-900 border border-zinc-800 shadow-2xl"
    >
      {/* Hero Section */}
      <div className="relative p-8 md:p-12 bg-gradient-to-br from-zinc-900 to-zinc-950">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
          <div className="space-y-2">
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter text-white">
              {cityName}
            </h2>
            <p className="text-zinc-500 font-medium flex items-center gap-2">
              {format(new Date(), 'EEEE, d MMMM')}
              <span className="w-1 h-1 rounded-full bg-zinc-700" />
              {getWeatherDescription(current_weather.weathercode)}
            </p>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="text-right">
              <div className="text-6xl md:text-8xl font-light tracking-tighter text-white flex">
                {Math.round(current_weather.temperature)}
                <span className="text-3xl md:text-4xl mt-2 font-medium text-emerald-500">°C</span>
              </div>
            </div>
            <WeatherIcon code={current_weather.weathercode} isDay={current_weather.is_day === 1} size={80} />
          </div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-3 gap-4 mt-12">
          <div className="bg-zinc-800/30 border border-zinc-800/50 rounded-2xl p-4 flex flex-col items-center justify-center gap-2">
            <Wind size={20} className="text-zinc-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Wind</span>
            <span className="text-lg font-mono text-zinc-200">{current_weather.windspeed} <span className="text-xs opacity-50">km/h</span></span>
          </div>
          <div className="bg-zinc-800/30 border border-zinc-800/50 rounded-2xl p-4 flex flex-col items-center justify-center gap-2">
            <Navigation size={20} className="text-zinc-500" style={{ transform: `rotate(${current_weather.winddirection}deg)` }} />
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Direction</span>
            <span className="text-lg font-mono text-zinc-200">{current_weather.winddirection}°</span>
          </div>
          <div className="bg-zinc-800/30 border border-zinc-800/50 rounded-2xl p-4 flex flex-col items-center justify-center gap-2">
            <Droplets size={20} className="text-zinc-500" />
            <span className="text-xs font-semibold uppercase tracking-widest text-zinc-500">Status</span>
            <span className="text-lg font-mono text-zinc-200">{current_weather.is_day ? 'Day' : 'Night'}</span>
          </div>
        </div>
      </div>

      {/* Forecast Section */}
      <div className="bg-zinc-950 p-8 border-t border-zinc-800">
        <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-zinc-600 mb-6">7-Day Forecast</h3>
        <div className="grid grid-cols-2 md:grid-cols-7 gap-4">
          {daily.time.map((time, i) => (
            <div key={time} className="flex flex-col items-center gap-3 p-3 rounded-xl hover:bg-zinc-900 transition-colors">
              <span className="text-xs font-medium text-zinc-500">
                {i === 0 ? 'Today' : format(new Date(time), 'EEE')}
              </span>
              <WeatherIcon code={daily.weathercode[i]} isDay={true} size={24} />
              <div className="flex flex-col items-center">
                <span className="text-sm font-bold text-zinc-200">{Math.round(daily.temperature_2m_max[i])}°</span>
                <span className="text-[10px] font-medium text-zinc-600">{Math.round(daily.temperature_2m_min[i])}°</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </motion.div>
  );
};
