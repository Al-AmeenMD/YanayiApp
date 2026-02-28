import React, { useState, useEffect } from 'react';
import { Country, City, ICountry, ICity } from 'country-state-city';
import { Search, MapPin, ChevronDown } from 'lucide-react';
import { cn } from '../lib/utils';

interface LocationSelectorProps {
  onLocationSelect: (city: ICity) => void;
}

export const LocationSelector: React.FC<LocationSelectorProps> = ({ onLocationSelect }) => {
  const [countries] = useState<ICountry[]>(Country.getAllCountries());
  const [selectedCountry, setSelectedCountry] = useState<string>('');
  const [cities, setCities] = useState<ICity[]>([]);
  const [selectedCity, setSelectedCity] = useState<string>('');
  const [search, setSearch] = useState('');

  useEffect(() => {
    if (selectedCountry) {
      setCities(City.getCitiesOfCountry(selectedCountry) || []);
      setSelectedCity('');
    } else {
      setCities([]);
    }
  }, [selectedCountry]);

  const filteredCountries = countries.filter(c => 
    c.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="space-y-6 w-full max-w-md mx-auto p-6 bg-zinc-900/50 border border-zinc-800 rounded-3xl backdrop-blur-xl">
      <div className="space-y-2">
        <label className="text-xs font-medium uppercase tracking-widest text-zinc-500 flex items-center gap-2">
          <Search size={12} /> Select Country
        </label>
        <div className="relative group">
          <select
            value={selectedCountry}
            onChange={(e) => setSelectedCountry(e.target.value)}
            className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all cursor-pointer text-zinc-200"
          >
            <option value="">Choose a country...</option>
            {countries.map((country) => (
              <option key={country.isoCode} value={country.isoCode}>
                {country.flag} {country.name}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none group-focus-within:rotate-180 transition-transform" size={16} />
        </div>
      </div>

      {selectedCountry && (
        <div className="space-y-2 animate-in fade-in slide-in-from-top-2 duration-500">
          <label className="text-xs font-medium uppercase tracking-widest text-zinc-500 flex items-center gap-2">
            <MapPin size={12} /> Select City
          </label>
          <div className="relative group">
            <select
              value={selectedCity}
              onChange={(e) => {
                const city = cities.find(c => c.name === e.target.value);
                if (city) {
                  setSelectedCity(city.name);
                  onLocationSelect(city);
                }
              }}
              className="w-full bg-zinc-950 border border-zinc-800 rounded-xl px-4 py-3 appearance-none focus:outline-none focus:ring-2 focus:ring-emerald-500/20 focus:border-emerald-500/50 transition-all cursor-pointer text-zinc-200"
            >
              <option value="">Choose a city...</option>
              {cities.map((city) => (
                <option key={`${city.name}-${city.latitude}`} value={city.name}>
                  {city.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-zinc-500 pointer-events-none group-focus-within:rotate-180 transition-transform" size={16} />
          </div>
        </div>
      )}
    </div>
  );
};
