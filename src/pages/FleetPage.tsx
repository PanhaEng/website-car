import { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpDown } from 'lucide-react';
import { FLEET_VEHICLES, type Vehicle } from '../data/fleet';
import {
  SearchFilterBar,
  type SearchFilterState,
} from '../components/SearchFilterBar';
import { VehicleCard } from '../components/VehicleCard';

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating-desc';

interface FleetPageProps {
  filters: SearchFilterState;
  onFiltersChange: (next: SearchFilterState) => void;
  onInspectVehicle: (vehicle: Vehicle) => void;
  onBookVehicle: (vehicle: Vehicle) => void;
}

export function FleetPage({
  filters,
  onFiltersChange,
  onInspectVehicle,
  onBookVehicle,
}: FleetPageProps) {
  const [sortBy, setSortBy] = useState<SortOption>('featured');

  const vehicles = useMemo(() => {
    const filtered = FLEET_VEHICLES.filter((vehicle) => {
      const matchesCategory =
        filters.category === 'All' || vehicle.category === filters.category;
      const q = filters.location.trim().toLowerCase();
      const matchesQuery =
        !q ||
        vehicle.locations.some((loc) => loc.toLowerCase().includes(q)) ||
        vehicle.brand.toLowerCase().includes(q) ||
        vehicle.model.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });

    const sorted = [...filtered];
    if (sortBy === 'price-asc') {
      sorted.sort((a, b) => a.pricePerDay - b.pricePerDay);
    } else if (sortBy === 'price-desc') {
      sorted.sort((a, b) => b.pricePerDay - a.pricePerDay);
    } else if (sortBy === 'rating-desc') {
      sorted.sort((a, b) => b.rating - a.rating);
    }
    return sorted;
  }, [filters.category, filters.location, sortBy]);

  return (
    <div className="pt-28 pb-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
      {/* Header */}
      <div className="max-w-2xl mb-10">
        <p className="text-xs font-medium tracking-[0.2em] text-[#DFBD69] mb-3">
          Complete Showroom
        </p>
        <h1 className="font-serif text-[clamp(2.25rem,4vw,3.5rem)] font-semibold leading-[1.08] text-[#F5F5F2] text-balance">
          Explore the <span className="gold-text-gradient">Curated Fleet</span>
        </h1>
        <p className="mt-4 text-sm sm:text-base text-zinc-400 leading-relaxed">
          Select your preferred delivery location, dates, and category. Click any vehicle to
          inspect full performance telemetry or reserve directly.
        </p>
      </div>

      {/* Filter Panel */}
      <div className="mb-8">
        <SearchFilterBar
          filters={filters}
          onChange={onFiltersChange}
          onSearch={() => {}}
          layoutNamespace="fleet-page"
        />
      </div>

      {/* Results Toolbar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6 pb-4 border-b border-white/[0.08]">
        <p className="text-sm text-zinc-400 tabular-nums">
          Showing <span className="text-[#F5F5F2] font-semibold">{vehicles.length}</span>{' '}
          {vehicles.length === 1 ? 'vehicle' : 'vehicles'}
          {filters.category !== 'All' && (
            <>
              {' '}
              in <span className="text-[#DFBD69]">{filters.category}</span>
            </>
          )}
        </p>

        <div className="flex items-center gap-2.5">
          <ArrowUpDown className="w-4 h-4 text-zinc-500" aria-hidden="true" />
          <label htmlFor="fleet-sort" className="text-xs text-zinc-400 whitespace-nowrap">
            Sort by
          </label>
          <select
            id="fleet-sort"
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortOption)}
            className="h-10 px-3 rounded-lg bg-[#121216] border border-white/10 text-sm text-[#F5F5F2] focus:outline-none focus:border-[#DFBD69] cursor-pointer"
          >
            <option value="featured" className="bg-[#121216]">
              Featured Curations
            </option>
            <option value="price-asc" className="bg-[#121216]">
              Price: Low to High
            </option>
            <option value="price-desc" className="bg-[#121216]">
              Price: High to Low
            </option>
            <option value="rating-desc" className="bg-[#121216]">
              Highest Rated
            </option>
          </select>
        </div>
      </div>

      {/* Results Grid */}
      {vehicles.length === 0 ? (
        <div className="bg-[#121216] border border-white/[0.08] rounded-xl p-12 text-center">
          <p className="font-serif text-xl text-[#F5F5F2] mb-2">
            No matching vehicles found
          </p>
          <p className="text-sm text-zinc-400 mb-6">
            Adjust your pickup city or switch back to all categories to view our available
            models.
          </p>
          <button
            type="button"
            onClick={() =>
              onFiltersChange({ ...filters, location: '', category: 'All' })
            }
            className="gold-gradient-bg text-[#09090B] text-sm font-semibold px-5 py-2.5 rounded-lg cursor-pointer"
          >
            Show All Vehicles
          </button>
        </div>
      ) : (
        <motion.div
          layout
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
        >
          <AnimatePresence mode="popLayout">
            {vehicles.map((vehicle, index) => (
              <VehicleCard
                key={vehicle.id}
                vehicle={vehicle}
                index={index}
                onSelect={onInspectVehicle}
                onBook={onBookVehicle}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      )}
    </div>
  );
}
