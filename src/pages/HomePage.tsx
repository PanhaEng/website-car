import { useMemo, useRef } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowRight, ChevronDown } from 'lucide-react';
import {
  ABOUT_IMAGE,
  CLIENT_TESTIMONIALS,
  FLEET_VEHICLES,
  HERO_IMAGE,
  HERO_METRICS,
  SERVICE_STANDARDS,
  type PageId,
  type Vehicle,
} from '../data/fleet';
import { ResilientImage } from '../components/ResilientImage';
import {
  SearchFilterBar,
  type SearchFilterState,
} from '../components/SearchFilterBar';
import { VehicleCard } from '../components/VehicleCard';

interface HomePageProps {
  filters: SearchFilterState;
  onFiltersChange: (next: SearchFilterState) => void;
  onNavigate: (page: PageId) => void;
  onInspectVehicle: (vehicle: Vehicle) => void;
  onBookVehicle: (vehicle: Vehicle) => void;
}

export function HomePage({
  filters,
  onFiltersChange,
  onNavigate,
  onInspectVehicle,
  onBookVehicle,
}: HomePageProps) {
  const fleetSectionRef = useRef<HTMLElement>(null);

  const filteredVehicles = useMemo(() => {
    return FLEET_VEHICLES.filter((vehicle) => {
      const matchesCategory =
        filters.category === 'All' || vehicle.category === filters.category;
      const locQuery = filters.location.trim().toLowerCase();
      const matchesLocation =
        !locQuery ||
        vehicle.locations.some((loc) => loc.toLowerCase().includes(locQuery)) ||
        vehicle.brand.toLowerCase().includes(locQuery) ||
        vehicle.model.toLowerCase().includes(locQuery);
      return matchesCategory && matchesLocation;
    });
  }, [filters.category, filters.location]);

  const scrollToFleet = () => {
    fleetSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative min-h-[88vh] lg:min-h-[92vh] flex items-center pt-24 pb-16 overflow-hidden">
        {/* Full-Bleed Dramatic Hypercar Backdrop */}
        <div aria-hidden="true" className="absolute inset-0 z-0">
          <ResilientImage
            src={HERO_IMAGE}
            alt="Pearl-white exotic hypercar in dark obsidian studio"
            className="w-full h-full object-cover object-[68%_center] sm:object-center scale-[1.02]"
          />
          {/* Measured contrast scrims guaranteeing >10:1 legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-[#09090B] via-[#09090B]/78 to-[#09090B]/30" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#09090B] via-transparent to-[#09090B]/55" />
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
          <div className="max-w-2xl">
            <motion.p
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
              className="text-xs sm:text-sm font-medium tracking-[0.18em] text-[#DFBD69] mb-5"
            >
              Premium Car Rental Experience
            </motion.p>

            <motion.h1
              initial={{ opacity: 0, y: 18 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="font-serif font-semibold text-[clamp(2.65rem,5.2vw,4.5rem)] leading-[1.06] tracking-tight text-[#F5F5F2] text-balance"
            >
              Drive The{' '}
              <span className="block gold-text-gradient">Extraordinary</span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
              className="mt-6 text-base sm:text-lg text-zinc-300 leading-relaxed max-w-xl"
            >
              Discover our curated fleet of luxury and exotic vehicles. From sleek
              executive sedans to commanding SUVs and hypercars — every journey deserves
              to be unforgettable.
            </motion.p>

            {/* Hero Actions */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.42, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
              className="mt-9 flex flex-wrap items-center gap-4"
            >
              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                onClick={scrollToFleet}
                className="gold-gradient-bg text-[#09090B] font-semibold text-sm px-7 py-3.5 rounded-lg inline-flex items-center gap-2 whitespace-nowrap cursor-pointer transition-shadow hover:shadow-[0_0_28px_rgba(223,189,105,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F0D78C]"
              >
                <span>Explore Our Fleet</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </motion.button>

              <motion.button
                type="button"
                whileHover={{ y: -2 }}
                whileTap={{ scale: 0.98 }}
                transition={{ duration: 0.15, ease: [0.16, 1, 0.3, 1] }}
                onClick={() => onNavigate('about')}
                className="px-6 py-3.5 rounded-lg border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] hover:border-white/30 text-sm font-medium text-[#F5F5F2] whitespace-nowrap cursor-pointer transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#DFBD69]"
              >
                Learn More
              </motion.button>
            </motion.div>

            {/* Quantified Key Metrics Row */}
            <motion.div
              initial={{ opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
              className="mt-14 pt-8 border-t border-white/[0.1] grid grid-cols-3 gap-6 max-w-md"
            >
              {HERO_METRICS.map((metric) => (
                <div key={metric.label} className="tabular-nums">
                  <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#DFBD69]">
                    {metric.value}
                  </p>
                  <p className="mt-1 text-xs text-zinc-400">{metric.label}</p>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll Cue */}
        <motion.button
          type="button"
          onClick={scrollToFleet}
          aria-label="Scroll to fleet section"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="hidden sm:flex flex-col items-center gap-1.5 absolute bottom-6 left-1/2 -translate-x-1/2 z-10 text-zinc-400 hover:text-[#DFBD69] transition-colors cursor-pointer"
        >
          <span className="text-[11px] tracking-[0.2em]">Scroll</span>
          <motion.span
            animate={{ y: [0, 5, 0] }}
            transition={{ repeat: Infinity, duration: 2.2, ease: 'easeInOut' }}
          >
            <ChevronDown className="w-4 h-4" />
          </motion.span>
        </motion.button>
      </section>

      {/* 2. OUR FLEET — CHOOSE YOUR PERFECT RIDE */}
      <section
        ref={fleetSectionRef}
        id="fleet-section"
        className="py-20 sm:py-24 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 scroll-mt-16"
      >
        <div className="text-center max-w-2xl mx-auto mb-10">
          <p className="text-xs font-medium tracking-[0.2em] text-[#DFBD69] mb-3">
            Our Fleet
          </p>
          <h2 className="font-serif text-[clamp(2rem,3.4vw,3rem)] font-semibold text-[#F5F5F2] tracking-tight text-balance">
            Choose Your <span className="gold-text-gradient">Perfect Ride</span>
          </h2>
          <p className="mt-3.5 text-sm sm:text-base text-zinc-400 leading-relaxed">
            From elegant sedans to roaring supercars — every vehicle in our fleet is
            meticulously maintained to deliver an unparalleled driving experience.
          </p>
        </div>

        {/* Interactive Search & Category Filter Panel */}
        <div className="mb-10">
          <SearchFilterBar
            filters={filters}
            onChange={onFiltersChange}
            onSearch={scrollToFleet}
            layoutNamespace="home-fleet"
          />
        </div>

        {/* Fleet Grid */}
        {filteredVehicles.length === 0 ? (
          <div className="bg-[#121216] border border-white/[0.08] rounded-xl p-12 text-center">
            <p className="font-serif text-xl text-[#F5F5F2] mb-2">
              No vehicles match your current filter
            </p>
            <p className="text-sm text-zinc-400 mb-6">
              Try clearing your location search or selecting another vehicle class.
            </p>
            <button
              type="button"
              onClick={() =>
                onFiltersChange({ ...filters, location: '', category: 'All' })
              }
              className="gold-gradient-bg text-[#09090B] text-sm font-semibold px-5 py-2.5 rounded-lg cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredVehicles.map((vehicle, index) => (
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

        <div className="mt-10 flex justify-center">
          <motion.button
            type="button"
            whileHover={{ y: -1 }}
            whileTap={{ scale: 0.98 }}
            onClick={() => onNavigate('fleet')}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-lg border border-white/12 hover:border-[#DFBD69]/50 text-sm font-medium text-zinc-200 hover:text-[#DFBD69] transition-colors cursor-pointer"
          >
            <span>Open Full Fleet &amp; Spec Comparison</span>
            <ArrowRight className="w-4 h-4" />
          </motion.button>
        </div>
      </section>

      {/* 3. ABOUT US — REDEFINING THE LUXURY RENTAL EXPERIENCE */}
      <section className="py-20 sm:py-24 border-t border-white/[0.07] bg-[#0C0C0F]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
            {/* Editorial Photography Frame */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 relative rounded-2xl overflow-hidden border border-white/[0.08] min-h-[320px] sm:min-h-[420px]"
            >
              <ResilientImage
                src={ABOUT_IMAGE}
                alt="Unique Plus luxury flagship Mercedes-Benz S-Class parked at twilight"
                className="w-full h-full lg:h-full object-cover"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-[#09090B]/85 via-transparent to-transparent"
              />
              <div className="absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                <div>
                  <p className="text-xs text-[#DFBD69] font-medium">
                    Beverly Hills · Miami · Monaco · Dubai
                  </p>
                  <p className="font-serif text-lg text-[#F5F5F2] mt-0.5">
                    Hand-Inspected Before Every Key Handover
                  </p>
                </div>
              </div>
            </motion.div>

            {/* Editorial Narrative & Numbered Service Standards */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.45, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
              className="lg:col-span-6 flex flex-col justify-center"
            >
              <p className="text-xs font-medium tracking-[0.2em] text-[#DFBD69] mb-3">
                About Us
              </p>
              <h2 className="font-serif text-[clamp(2rem,3.2vw,2.85rem)] font-semibold leading-[1.12] text-[#F5F5F2] text-balance">
                Redefining the{' '}
                <span className="gold-text-gradient">Luxury</span> Rental Experience
              </h2>
              <p className="mt-5 text-sm sm:text-base text-zinc-400 leading-relaxed">
                Founded with a passion for exceptional automotive craftsmanship, Unique Plus
                Rent has grown into a trusted private mobility partner for executives,
                collectors, and discerning travelers. We believe every journey should be as
                remarkable as the destination.
              </p>

              <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-5">
                {SERVICE_STANDARDS.map((item) => (
                  <div
                    key={item.index}
                    className="pt-4 border-t border-white/[0.08]"
                  >
                    <p className="text-xs font-medium text-[#DFBD69] tabular-nums mb-1.5">
                      {item.index}.
                    </p>
                    <h3 className="text-sm font-semibold text-[#F5F5F2] mb-1.5">
                      {item.title}
                    </h3>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {item.description}
                    </p>
                  </div>
                ))}
              </div>

              <div className="mt-8">
                <button
                  type="button"
                  onClick={() => onNavigate('about')}
                  className="inline-flex items-center gap-2 text-sm font-semibold text-[#DFBD69] hover:text-[#F0D78C] transition-colors cursor-pointer"
                >
                  <span>Read Our Story &amp; Standards</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. CLIENT PROOF (ADJACENT TO SERVICE CLAIMS) */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <p className="text-xs font-medium tracking-[0.2em] text-[#DFBD69] mb-2.5">
              Client Stories
            </p>
            <h2 className="font-serif text-[clamp(1.75rem,3vw,2.5rem)] font-semibold text-[#F5F5F2] text-balance">
              Trusted by Founders, Collectors &amp; Executives
            </h2>
          </div>
          <p className="text-sm text-zinc-400 max-w-md">
            98.6% on-time tarmac delivery rate across more than 15,000 private bookings
            completed since 2016.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {CLIENT_TESTIMONIALS.map((item, i) => (
            <motion.blockquote
              key={item.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.35, delay: i * 0.06, ease: [0.16, 1, 0.3, 1] }}
              className="bg-[#121216] border border-white/[0.08] rounded-xl p-6 flex flex-col justify-between"
            >
              <p className="text-sm text-zinc-300 leading-relaxed">
                &ldquo;{item.quote}&rdquo;
              </p>
              <footer className="mt-6 pt-4 border-t border-white/[0.07]">
                <p className="text-sm font-semibold text-[#F5F5F2]">{item.name}</p>
                <p className="text-xs text-zinc-400 mt-0.5">
                  {item.role}, {item.organization}
                </p>
                <p className="text-xs text-[#DFBD69] mt-1.5">
                  Driven: {item.vehicleDriven}
                </p>
              </footer>
            </motion.blockquote>
          ))}
        </div>
      </section>
    </div>
  );
}
