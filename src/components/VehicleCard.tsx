import { motion } from 'motion/react';
import { ArrowUpRight, Star } from 'lucide-react';
import type { Vehicle } from '../data/fleet';
import { ResilientImage } from './ResilientImage';

interface VehicleCardProps {
  vehicle: Vehicle;
  onSelect: (vehicle: Vehicle) => void;
  onBook: (vehicle: Vehicle) => void;
  index?: number;
}

export function VehicleCard({ vehicle, onSelect, onBook, index = 0 }: VehicleCardProps) {
  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.97 }}
      transition={{
        duration: 0.28,
        delay: Math.min(index * 0.045, 0.24),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -5 }}
      className="group bg-[#121216] border border-white/[0.08] hover:border-[#DFBD69]/35 rounded-xl overflow-hidden flex flex-col transition-colors duration-200"
    >
      {/* Vehicle Media Frame */}
      <button
        type="button"
        onClick={() => onSelect(vehicle)}
        aria-label={`Inspect ${vehicle.brand} ${vehicle.model} specifications`}
        className="relative aspect-[4/3] w-full overflow-hidden bg-[#0D0D10] text-left cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#DFBD69]"
      >
        <ResilientImage
          src={vehicle.image}
          alt={`${vehicle.brand} ${vehicle.model} luxury rental vehicle`}
          fallbackLabel={`${vehicle.brand} ${vehicle.model}`}
          className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
        />
        {/* Subtle bottom scrim for seamless transition into obsidian card */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#121216] via-[#121216]/35 to-transparent"
        />
        {/* Subtle hover affordance */}
        <span
          aria-hidden="true"
          className="absolute top-3.5 right-3.5 w-8 h-8 rounded-lg bg-[#09090B]/70 backdrop-blur-sm border border-white/15 flex items-center justify-center text-zinc-200 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
        >
          <ArrowUpRight className="w-4 h-4 text-[#DFBD69]" />
        </span>
      </button>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col">
        {/* Clean Unboxed Metadata Row (Zero-Pill Discipline) */}
        <div className="flex items-center justify-between gap-2 text-xs text-zinc-400 mb-1.5">
          <div className="flex items-center gap-1.5 min-w-0 truncate">
            <span className="font-medium text-zinc-400 truncate">{vehicle.brand}</span>
            <span aria-hidden="true" className="text-zinc-600">·</span>
            <span className="text-[#DFBD69]/90 shrink-0">{vehicle.category}</span>
          </div>
          <div className="inline-flex items-center gap-1 text-zinc-300 tabular-nums shrink-0">
            <Star className="w-3.5 h-3.5 fill-[#DFBD69] text-[#DFBD69]" aria-hidden="true" />
            <span>{vehicle.rating.toFixed(1)}</span>
          </div>
        </div>

        {/* Model Heading */}
        <button
          type="button"
          onClick={() => onSelect(vehicle)}
          className="text-left group/title cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD69] rounded-sm"
        >
          <h3 className="font-serif text-xl font-semibold text-[#F5F5F2] group-hover/title:text-[#DFBD69] transition-colors tracking-tight truncate">
            {vehicle.model}
          </h3>
        </button>

        {/* Inline Spec Metadata */}
        <div className="mt-2.5 flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-zinc-400 tabular-nums">
          <span>{vehicle.seats} Seats</span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <span>{vehicle.fuel}</span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <span>{vehicle.transmission}</span>
          <span aria-hidden="true" className="text-zinc-600">·</span>
          <span>{vehicle.horsepower}</span>
        </div>

        {/* Hairline Divider & Action Footer */}
        <div className="mt-auto pt-5">
          <div className="pt-4 border-t border-white/[0.07] flex items-center justify-between gap-3">
            <div className="tabular-nums">
              <span className="font-serif text-2xl font-semibold text-[#DFBD69]">
                ${vehicle.pricePerDay.toLocaleString()}
              </span>
              <span className="text-xs text-zinc-400 ml-1">/ day</span>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              transition={{ duration: 0.14, ease: [0.16, 1, 0.3, 1] }}
              onClick={() => onBook(vehicle)}
              className="gold-gradient-bg text-[#09090B] text-xs font-semibold px-4 py-2.5 rounded-lg whitespace-nowrap shrink-0 cursor-pointer min-h-[40px] transition-shadow hover:shadow-[0_0_20px_rgba(223,189,105,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D78C]"
            >
              Book Now
            </motion.button>
          </div>
        </div>
      </div>
    </motion.article>
  );
}
