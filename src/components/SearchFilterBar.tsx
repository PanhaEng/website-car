import { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Calendar, MapPin, Search, SlidersHorizontal } from 'lucide-react';
import {
  POPULAR_LOCATIONS,
  VEHICLE_CATEGORIES,
  type VehicleCategory,
} from '../data/fleet';

export interface SearchFilterState {
  location: string;
  pickupDate: string;
  returnDate: string;
  category: VehicleCategory;
}

interface SearchFilterBarProps {
  filters: SearchFilterState;
  onChange: (next: SearchFilterState) => void;
  onSearch: () => void;
  layoutNamespace: string;
}

export function SearchFilterBar({
  filters,
  onChange,
  onSearch,
  layoutNamespace,
}: SearchFilterBarProps) {
  const [showSuggestions, setShowSuggestions] = useState(false);
  const locationWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handleOutside = (event: MouseEvent) => {
      if (
        locationWrapperRef.current &&
        !locationWrapperRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const filteredLocations = POPULAR_LOCATIONS.filter((loc) =>
    loc.toLowerCase().includes(filters.location.trim().toLowerCase())
  );

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setShowSuggestions(false);
    onSearch();
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="bg-[#121216] border border-white/[0.08] rounded-xl p-4 sm:p-6 shadow-[0_24px_60px_rgba(0,0,0,0.45)]"
    >
      {/* Top Row: Pickup Location, Pickup Date, Return Date */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-5 border-b border-white/[0.07]">
        {/* Pickup Location */}
        <div ref={locationWrapperRef} className="relative">
          <label
            htmlFor={`${layoutNamespace}-location`}
            className="block text-xs font-medium tracking-wide text-zinc-400 mb-2"
          >
            Pickup Location
          </label>
          <div className="relative">
            <MapPin
              className="w-4 h-4 text-[#DFBD69] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={`${layoutNamespace}-location`}
              type="text"
              value={filters.location}
              onFocus={() => setShowSuggestions(true)}
              onChange={(e) => {
                onChange({ ...filters, location: e.target.value });
                setShowSuggestions(true);
              }}
              placeholder="City or Airport"
              autoComplete="off"
              className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#0B0B0E] border border-white/[0.09] text-sm text-[#F5F5F2] placeholder:text-zinc-500 focus:outline-none focus:border-[#DFBD69]/70 focus:ring-1 focus:ring-[#DFBD69]/40 transition-colors"
            />
          </div>

          <AnimatePresence>
            {showSuggestions && filteredLocations.length > 0 && (
              <motion.ul
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 4 }}
                transition={{ duration: 0.15 }}
                className="absolute z-30 left-0 right-0 mt-1.5 bg-[#17171D] border border-white/10 rounded-lg py-1.5 shadow-2xl max-h-52 overflow-y-auto"
              >
                {filteredLocations.map((loc) => (
                  <li key={loc}>
                    <button
                      type="button"
                      onClick={() => {
                        onChange({ ...filters, location: loc });
                        setShowSuggestions(false);
                      }}
                      className="w-full text-left px-3.5 py-2.5 text-sm text-zinc-200 hover:bg-[#DFBD69]/12 hover:text-[#DFBD69] transition-colors flex items-center gap-2.5 cursor-pointer"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#DFBD69]/80 shrink-0" />
                      <span className="truncate">{loc}</span>
                    </button>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {/* Pickup Date */}
        <div>
          <label
            htmlFor={`${layoutNamespace}-pickup`}
            className="block text-xs font-medium tracking-wide text-zinc-400 mb-2"
          >
            Pickup Date
          </label>
          <div className="relative">
            <Calendar
              className="w-4 h-4 text-[#DFBD69] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={`${layoutNamespace}-pickup`}
              type="date"
              value={filters.pickupDate}
              onChange={(e) => {
                const nextPickup = e.target.value;
                const nextReturn =
                  filters.returnDate && nextPickup > filters.returnDate
                    ? nextPickup
                    : filters.returnDate;
                onChange({ ...filters, pickupDate: nextPickup, returnDate: nextReturn });
              }}
              className="w-full h-11 pl-10 pr-3 rounded-lg bg-[#0B0B0E] border border-white/[0.09] text-sm text-[#F5F5F2] tabular-nums focus:outline-none focus:border-[#DFBD69]/70 focus:ring-1 focus:ring-[#DFBD69]/40 transition-colors"
            />
          </div>
        </div>

        {/* Return Date */}
        <div>
          <label
            htmlFor={`${layoutNamespace}-return`}
            className="block text-xs font-medium tracking-wide text-zinc-400 mb-2"
          >
            Return Date
          </label>
          <div className="relative">
            <Calendar
              className="w-4 h-4 text-[#DFBD69] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            />
            <input
              id={`${layoutNamespace}-return`}
              type="date"
              min={filters.pickupDate || undefined}
              value={filters.returnDate}
              onChange={(e) => onChange({ ...filters, returnDate: e.target.value })}
              className="w-full h-11 pl-10 pr-3 rounded-lg bg-[#0B0B0E] border border-white/[0.09] text-sm text-[#F5F5F2] tabular-nums focus:outline-none focus:border-[#DFBD69]/70 focus:ring-1 focus:ring-[#DFBD69]/40 transition-colors"
            />
          </div>
        </div>
      </div>

      {/* Bottom Row: Category Segmented Filter Buttons + Search CTA */}
      <div className="pt-4 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div className="flex items-center gap-2 overflow-x-auto pb-1 lg:pb-0 no-scrollbar">
          <SlidersHorizontal
            className="w-4 h-4 text-zinc-500 shrink-0 mr-1 hidden sm:block"
            aria-hidden="true"
          />
          <div
            role="tablist"
            aria-label="Filter vehicles by category"
            className="flex items-center gap-1.5"
          >
            {VEHICLE_CATEGORIES.map((category) => {
              const isSelected = filters.category === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => onChange({ ...filters, category })}
                  className={`relative px-3.5 py-2 rounded-md text-xs font-semibold tracking-wide whitespace-nowrap shrink-0 cursor-pointer transition-colors min-h-[40px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD69] ${
                    isSelected
                      ? 'text-[#09090B]'
                      : 'text-zinc-400 hover:text-white bg-white/[0.03] border border-white/[0.07]'
                  }`}
                >
                  {isSelected && (
                    <motion.span
                      layoutId={`${layoutNamespace}-category-active`}
                      transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
                      className="absolute inset-0 rounded-md gold-gradient-bg"
                    />
                  )}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        <motion.button
          type="submit"
          whileHover={{ y: -1 }}
          whileTap={{ scale: 0.98 }}
          transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
          className="gold-gradient-bg text-[#09090B] h-11 px-6 rounded-lg text-sm font-semibold inline-flex items-center justify-center gap-2 whitespace-nowrap shrink-0 cursor-pointer transition-shadow hover:shadow-[0_0_24px_rgba(223,189,105,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D78C]"
        >
          <Search className="w-4 h-4" strokeWidth={2.2} aria-hidden="true" />
          <span>Search Fleet</span>
        </motion.button>
      </div>
    </form>
  );
}
