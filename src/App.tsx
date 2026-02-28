/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Cloud, Globe, Loader2, AlertCircle, MapPin } from 'lucide-react';
import { ICity } from 'country-state-city';
import { LocationSelector } from './components/LocationSelector';
import { WeatherCard } from './components/WeatherCard';
import { fetchWeather, WeatherResponse } from './services/weatherService';

export default function App() {
  const [selectedCity, setSelectedCity] = useState<ICity | { name: string; latitude: string; longitude: string } | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherResponse | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleLocationSelect = async (city: ICity | { name: string; latitude: string; longitude: string }) => {
    setSelectedCity(city);
    setLoading(true);
    setError(null);
    try {
      const data = await fetchWeather(parseFloat(city.latitude), parseFloat(city.longitude));
      setWeatherData(data);
    } catch (err) {
      setError('Could not fetch weather data. Please try again.');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  const handleGetCurrentLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation is not supported by your browser.');
      return;
    }

    setLoading(true);
    setError(null);
    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        try {
          const data = await fetchWeather(latitude, longitude);
          setWeatherData(data);
          setSelectedCity({
            name: 'Your Location',
            latitude: latitude.toString(),
            longitude: longitude.toString()
          });
        } catch (err) {
          setError('Could not fetch weather for your location.');
          console.error(err);
        } finally {
          setLoading(false);
        }
      },
      (err) => {
        setError('Permission to access location was denied.');
        setLoading(false);
        console.error(err);
      }
    );
  };

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-100 selection:bg-emerald-500/30">
      {/* Background Decoration */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-emerald-500/10 blur-[120px] rounded-full" />
        <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-blue-500/10 blur-[120px] rounded-full" />
      </div>

      <main className="relative z-10 container mx-auto px-4 py-12 md:py-24 max-w-5xl">
        {/* Header */}
        <header className="text-center mb-16 space-y-4">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-zinc-900 border border-zinc-800 mb-4"
          >
            <Cloud className="text-emerald-500" size={32} />
          </motion.div>
          <motion.h1 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            className="text-5xl md:text-7xl font-bold tracking-tighter"
          >
            Yanayi<span className="text-emerald-500">App</span>
          </motion.h1>
          <motion.p 
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.1 }}
            className="text-zinc-500 text-lg max-w-md mx-auto"
          >
            Real-time weather insights for every corner of the globe.
          </motion.p>
        </header>

        <div className="grid gap-12">
          {/* Selector Section */}
          <section className="flex flex-col items-center gap-6">
            <LocationSelector onLocationSelect={handleLocationSelect} />
            
            <div className="flex items-center gap-4 w-full max-w-md">
              <div className="h-px bg-zinc-800 flex-1" />
              <span className="text-xs font-bold text-zinc-600 uppercase tracking-widest">or</span>
              <div className="h-px bg-zinc-800 flex-1" />
            </div>

            <button
              onClick={handleGetCurrentLocation}
              className="flex items-center gap-2 px-6 py-3 bg-zinc-900 hover:bg-zinc-800 border border-zinc-800 rounded-2xl text-zinc-300 hover:text-white transition-all active:scale-95 group"
            >
              <MapPin size={18} className="text-emerald-500 group-hover:animate-bounce" />
              <span className="font-medium">Use My Current Location</span>
            </button>
          </section>

          {/* Results Section */}
          <section className="min-h-[400px] flex items-center justify-center">
            <AnimatePresence mode="wait">
              {loading ? (
                <motion.div
                  key="loading"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-4"
                >
                  <Loader2 className="animate-spin text-emerald-500" size={48} />
                  <p className="text-zinc-500 font-medium animate-pulse">Consulting the atmosphere...</p>
                </motion.div>
              ) : error ? (
                <motion.div
                  key="error"
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9 }}
                  className="flex flex-col items-center gap-4 p-8 rounded-3xl bg-red-500/10 border border-red-500/20 text-red-400"
                >
                  <AlertCircle size={48} />
                  <p className="font-medium">{error}</p>
                </motion.div>
              ) : weatherData && selectedCity ? (
                <WeatherCard 
                  key="weather"
                  data={weatherData} 
                  cityName={selectedCity.name} 
                />
              ) : (
                <motion.div
                  key="empty"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex flex-col items-center gap-6 text-center"
                >
                  <div className="w-24 h-24 rounded-full bg-zinc-900 border border-zinc-800 flex items-center justify-center text-zinc-700">
                    <Globe size={48} />
                  </div>
                  <div className="space-y-2">
                    <h3 className="text-xl font-semibold text-zinc-300">No city selected</h3>
                    <p className="text-zinc-500 max-w-xs">
                      Choose a country and city from the list above to view current weather conditions.
                    </p>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </section>
        </div>

        {/* Footer */}
        <footer className="mt-24 pt-12 border-t border-zinc-900 text-center">
          <p className="text-zinc-600 text-sm flex items-center justify-center gap-2">
            Powered by <a href="https://open-meteo.com/" target="_blank" rel="noreferrer" className="text-zinc-400 hover:text-emerald-500 transition-colors underline underline-offset-4">Open-Meteo</a>
            <span className="w-1 h-1 rounded-full bg-zinc-800" />
            Built with Gemini
          </p>
        </footer>
      </main>
    </div>
  );
}
