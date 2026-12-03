import { useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  Calendar,
  Check,
  CheckCircle2,
  MapPin,
  ShieldCheck,
  Star,
  X,
} from 'lucide-react';
import {
  FLEET_VEHICLES,
  POPULAR_LOCATIONS,
  type Vehicle,
} from '../data/fleet';
import { ResilientImage } from './ResilientImage';

export type ModalMode = 'details' | 'booking';

interface BookingModalProps {
  isOpen: boolean;
  mode: ModalMode;
  vehicle: Vehicle | null;
  defaultLocation: string;
  defaultPickupDate: string;
  defaultReturnDate: string;
  onClose: () => void;
  onSwitchMode: (mode: ModalMode) => void;
  onSelectVehicle: (vehicle: Vehicle) => void;
}

const ADDONS = [
  { id: 'chauffeur', label: 'Private Executive Chauffeur', pricePerDay: 180 },
  { id: 'tarmac', label: 'Airport Tarmac / FBO Delivery', flatPrice: 150 },
  { id: 'coverage', label: 'Zero-Deductible Protection Plan', pricePerDay: 95 },
] as const;

function calculateDays(start: string, end: string): number {
  if (!start || !end) return 3;
  const s = new Date(start);
  const e = new Date(end);
  const diff = Math.round((e.getTime() - s.getTime()) / (1000 * 60 * 60 * 24));
  return diff >= 1 ? diff : 1;
}

export function BookingModal({
  isOpen,
  mode,
  vehicle,
  defaultLocation,
  defaultPickupDate,
  defaultReturnDate,
  onClose,
  onSwitchMode,
  onSelectVehicle,
}: BookingModalProps) {
  const activeVehicle = vehicle ?? FLEET_VEHICLES[0];

  const [location, setLocation] = useState(defaultLocation || POPULAR_LOCATIONS[0]);
  const [pickupDate, setPickupDate] = useState(defaultPickupDate);
  const [returnDate, setReturnDate] = useState(defaultReturnDate);
  const [selectedAddons, setSelectedAddons] = useState<string[]>(['coverage']);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState('');
  const [confirmedRef, setConfirmedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setLocation(defaultLocation || POPULAR_LOCATIONS[0]);
      setPickupDate(defaultPickupDate);
      setReturnDate(defaultReturnDate);
      setErrorMsg('');
      setConfirmedRef(null);
    }
  }, [isOpen, defaultLocation, defaultPickupDate, defaultReturnDate, activeVehicle.id]);

  useEffect(() => {
    if (!isOpen) return;
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKey);
    };
  }, [isOpen, onClose]);

  const rentalDays = useMemo(
    () => calculateDays(pickupDate, returnDate),
    [pickupDate, returnDate]
  );

  const pricing = useMemo(() => {
    const baseTotal = activeVehicle.pricePerDay * rentalDays;
    let addonsTotal = 0;
    for (const addon of ADDONS) {
      if (selectedAddons.includes(addon.id)) {
        if ('pricePerDay' in addon) {
          addonsTotal += addon.pricePerDay * rentalDays;
        } else {
          addonsTotal += addon.flatPrice;
        }
      }
    }
    return {
      baseTotal,
      addonsTotal,
      grandTotal: baseTotal + addonsTotal,
    };
  }, [activeVehicle.pricePerDay, rentalDays, selectedAddons]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const handleConfirmBooking = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim()) {
      setErrorMsg('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setErrorMsg('Please enter a valid email address.');
      return;
    }
    if (phone.trim().replace(/\D/g, '').length < 7) {
      setErrorMsg('Please enter a valid contact phone number.');
      return;
    }
    setErrorMsg('');
    const code = `UP-${Math.floor(100000 + Math.random() * 900000)}`;
    setConfirmedRef(code);
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-heading"
          className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6"
        >
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm"
          />

          {/* Modal Surface */}
          <motion.div
            initial={{ opacity: 0, scale: 0.96, y: 14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="relative z-10 w-full max-w-4xl max-h-[92vh] overflow-y-auto bg-[#111115] border border-white/12 rounded-2xl shadow-[0_32px_90px_rgba(0,0,0,0.75)]"
          >
            {/* Top Bar inside Modal */}
            <div className="sticky top-0 z-20 flex items-center justify-between gap-4 px-5 sm:px-7 py-4 bg-[#111115]/95 backdrop-blur-md border-b border-white/[0.08]">
              <div className="flex items-center gap-3 min-w-0">
                <span className="text-xs font-medium text-[#DFBD69] whitespace-nowrap">
                  {confirmedRef
                    ? 'Reservation Confirmed'
                    : mode === 'details'
                    ? 'Vehicle Specifications'
                    : 'Private Reservation'}
                </span>
                <span aria-hidden="true" className="text-zinc-600">·</span>
                <h2
                  id="modal-heading"
                  className="font-serif text-base sm:text-lg font-semibold text-[#F5F5F2] truncate"
                >
                  {activeVehicle.brand} {activeVehicle.model}
                </h2>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close modal"
                className="w-10 h-10 rounded-lg border border-white/10 text-zinc-300 hover:text-white hover:border-white/25 inline-flex items-center justify-center shrink-0 cursor-pointer transition-colors"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Modal Content */}
            <div className="p-5 sm:p-7">
              {confirmedRef ? (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="py-8 text-center max-w-lg mx-auto"
                >
                  <div className="w-14 h-14 rounded-full bg-[#DFBD69]/15 border border-[#DFBD69]/40 flex items-center justify-center mx-auto mb-5">
                    <CheckCircle2 className="w-7 h-7 text-[#DFBD69]" />
                  </div>
                  <p className="text-xs font-medium tracking-wider text-[#DFBD69] mb-2">
                    Reference {confirmedRef}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-[#F5F5F2] mb-3 text-balance">
                    Your {activeVehicle.brand} {activeVehicle.model} Is Reserved
                  </h3>
                  <p className="text-sm text-zinc-400 leading-relaxed mb-6">
                    Our concierge desk has sent a detailed dossier to{' '}
                    <span className="text-zinc-200">{email}</span> and will reach out on{' '}
                    <span className="text-zinc-200 tabular-nums">{phone}</span> to finalize
                    delivery to {location}.
                  </p>

                  <div className="bg-[#0B0B0E] border border-white/[0.08] rounded-xl p-4 text-left space-y-2.5 text-sm mb-7 tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Driver</span>
                      <span className="text-zinc-100 font-medium">{fullName}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Duration</span>
                      <span className="text-zinc-100 font-medium">
                        {rentalDays} {rentalDays === 1 ? 'Day' : 'Days'} ({pickupDate} to{' '}
                        {returnDate})
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-zinc-400">Handover Location</span>
                      <span className="text-zinc-100 font-medium">{location}</span>
                    </div>
                    <div className="flex justify-between pt-2.5 border-t border-white/[0.07]">
                      <span className="text-zinc-300 font-medium">Estimated Total</span>
                      <span className="font-serif text-lg font-semibold text-[#DFBD69]">
                        ${pricing.grandTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={onClose}
                    className="gold-gradient-bg text-[#09090B] font-semibold text-sm px-7 py-3 rounded-lg cursor-pointer"
                  >
                    Return to Showroom
                  </button>
                </motion.div>
              ) : mode === 'details' ? (
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
                  {/* Left: Hero Media & Technical Specs */}
                  <div className="lg:col-span-7 space-y-5">
                    <div className="aspect-[16/10] rounded-xl overflow-hidden border border-white/[0.08] bg-[#09090B]">
                      <ResilientImage
                        src={activeVehicle.image}
                        alt={`${activeVehicle.brand} ${activeVehicle.model}`}
                        className="w-full h-full object-cover"
                      />
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                      {[
                        { label: 'Output', value: activeVehicle.horsepower },
                        { label: '0–60 mph', value: activeVehicle.zeroToSixty },
                        { label: 'Top Speed', value: activeVehicle.topSpeed },
                        { label: 'Drivetrain', value: activeVehicle.drivetrain },
                      ].map((spec) => (
                        <div
                          key={spec.label}
                          className="bg-[#0B0B0E] border border-white/[0.07] rounded-lg p-3.5"
                        >
                          <p className="text-xs text-zinc-500 mb-1">{spec.label}</p>
                          <p className="text-sm font-semibold text-[#F5F5F2] tabular-nums">
                            {spec.value}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Right: Narrative, Highlights & Primary CTA */}
                  <div className="lg:col-span-5 flex flex-col">
                    <div className="flex items-center gap-2 text-xs text-zinc-400 mb-2">
                      <span>{activeVehicle.year} Model</span>
                      <span aria-hidden="true">·</span>
                      <span className="text-[#DFBD69]">{activeVehicle.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="inline-flex items-center gap-1 text-zinc-200 tabular-nums">
                        <Star className="w-3.5 h-3.5 fill-[#DFBD69] text-[#DFBD69]" />
                        {activeVehicle.rating.toFixed(1)}
                      </span>
                    </div>

                    <h3 className="font-serif text-3xl font-semibold text-[#F5F5F2] mb-2">
                      {activeVehicle.brand} {activeVehicle.model}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed mb-5">
                      {activeVehicle.description}
                    </p>

                    <div className="space-y-2.5 pb-5 border-b border-white/[0.08]">
                      <p className="text-xs font-semibold tracking-wider text-zinc-400">
                        Included Specifications
                      </p>
                      <ul className="space-y-2">
                        {activeVehicle.highlights.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-zinc-300"
                          >
                            <Check className="w-4 h-4 text-[#DFBD69] shrink-0 mt-0.5" />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="pt-5 flex items-center justify-between gap-4">
                      <div className="tabular-nums">
                        <span className="block text-xs text-zinc-400">Daily Rate</span>
                        <span className="font-serif text-3xl font-semibold text-[#DFBD69]">
                          ${activeVehicle.pricePerDay.toLocaleString()}
                        </span>
                        <span className="text-xs text-zinc-400 ml-1">/ day</span>
                      </div>

                      <motion.button
                        type="button"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => onSwitchMode('booking')}
                        className="gold-gradient-bg text-[#09090B] font-semibold text-sm px-6 py-3 rounded-lg cursor-pointer whitespace-nowrap"
                      >
                        Proceed to Reserve
                      </motion.button>
                    </div>
                  </div>
                </div>
              ) : (
                <form
                  onSubmit={handleConfirmBooking}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-7"
                >
                  {/* Left: Configuration & Driver Details */}
                  <div className="lg:col-span-7 space-y-5">
                    {/* Vehicle Selector */}
                    <div>
                      <label
                        htmlFor="booking-vehicle-select"
                        className="block text-xs font-medium text-zinc-400 mb-2"
                      >
                        Selected Vehicle
                      </label>
                      <select
                        id="booking-vehicle-select"
                        value={activeVehicle.id}
                        onChange={(e) => {
                          const found = FLEET_VEHICLES.find((v) => v.id === e.target.value);
                          if (found) onSelectVehicle(found);
                        }}
                        className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] focus:outline-none focus:border-[#DFBD69]"
                      >
                        {FLEET_VEHICLES.map((v) => (
                          <option key={v.id} value={v.id} className="bg-[#111115]">
                            {v.brand} {v.model} — ${v.pricePerDay.toLocaleString()}/day
                          </option>
                        ))}
                      </select>
                    </div>

                    {/* Location & Dates */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="booking-location"
                          className="block text-xs font-medium text-zinc-400 mb-2"
                        >
                          Pickup &amp; Handover Location
                        </label>
                        <div className="relative">
                          <MapPin className="w-4 h-4 text-[#DFBD69] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <select
                            id="booking-location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="w-full h-11 pl-10 pr-4 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] focus:outline-none focus:border-[#DFBD69]"
                          >
                            {POPULAR_LOCATIONS.map((loc) => (
                              <option key={loc} value={loc} className="bg-[#111115]">
                                {loc}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-pickup"
                          className="block text-xs font-medium text-zinc-400 mb-2"
                        >
                          Pickup Date
                        </label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-[#DFBD69] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="booking-pickup"
                            type="date"
                            required
                            value={pickupDate}
                            onChange={(e) => setPickupDate(e.target.value)}
                            className="w-full h-11 pl-10 pr-3 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] tabular-nums focus:outline-none focus:border-[#DFBD69]"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="booking-return"
                          className="block text-xs font-medium text-zinc-400 mb-2"
                        >
                          Return Date
                        </label>
                        <div className="relative">
                          <Calendar className="w-4 h-4 text-[#DFBD69] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
                          <input
                            id="booking-return"
                            type="date"
                            required
                            min={pickupDate || undefined}
                            value={returnDate}
                            onChange={(e) => setReturnDate(e.target.value)}
                            className="w-full h-11 pl-10 pr-3 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] tabular-nums focus:outline-none focus:border-[#DFBD69]"
                          />
                        </div>
                      </div>
                    </div>

                    {/* Concierge Add-ons */}
                    <div>
                      <p className="text-xs font-medium text-zinc-400 mb-2.5">
                        Concierge Enhancements
                      </p>
                      <div className="space-y-2">
                        {ADDONS.map((addon) => {
                          const checked = selectedAddons.includes(addon.id);
                          return (
                            <label
                              key={addon.id}
                              className={`flex items-center justify-between gap-3 px-4 py-3 rounded-lg border cursor-pointer transition-colors ${
                                checked
                                  ? 'bg-[#DFBD69]/10 border-[#DFBD69]/45 text-[#F5F5F2]'
                                  : 'bg-[#0B0B0E] border-white/[0.08] text-zinc-300 hover:border-white/20'
                              }`}
                            >
                              <div className="flex items-center gap-3">
                                <input
                                  type="checkbox"
                                  checked={checked}
                                  onChange={() => toggleAddon(addon.id)}
                                  className="accent-[#DFBD69] w-4 h-4 rounded"
                                />
                                <span className="text-sm">{addon.label}</span>
                              </div>
                              <span className="text-xs font-medium text-[#DFBD69] tabular-nums whitespace-nowrap">
                                {'pricePerDay' in addon
                                  ? `+$${addon.pricePerDay}/day`
                                  : `+$${addon.flatPrice} flat`}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>

                    {/* Driver Information */}
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-white/[0.07]">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="booking-name"
                          className="block text-xs font-medium text-zinc-400 mb-2"
                        >
                          Full Name
                        </label>
                        <input
                          id="booking-name"
                          type="text"
                          required
                          placeholder="Alexander Vance"
                          value={fullName}
                          onChange={(e) => setFullName(e.target.value)}
                          className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] placeholder:text-zinc-500 focus:outline-none focus:border-[#DFBD69]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-email"
                          className="block text-xs font-medium text-zinc-400 mb-2"
                        >
                          Email Address
                        </label>
                        <input
                          id="booking-email"
                          type="email"
                          required
                          placeholder="alex@company.com"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] placeholder:text-zinc-500 focus:outline-none focus:border-[#DFBD69]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="booking-phone"
                          className="block text-xs font-medium text-zinc-400 mb-2"
                        >
                          Mobile Phone
                        </label>
                        <input
                          id="booking-phone"
                          type="tel"
                          required
                          placeholder="+1 (310) 555-0194"
                          value={phone}
                          onChange={(e) => setPhone(e.target.value)}
                          className="w-full h-11 px-3.5 rounded-lg bg-[#0B0B0E] border border-white/10 text-sm text-[#F5F5F2] placeholder:text-zinc-500 focus:outline-none focus:border-[#DFBD69]"
                        />
                      </div>
                    </div>

                    {errorMsg && (
                      <p role="alert" className="text-xs font-medium text-rose-400">
                        {errorMsg}
                      </p>
                    )}
                  </div>

                  {/* Right: Live Price Summary */}
                  <div className="lg:col-span-5">
                    <div className="bg-[#0B0B0E] border border-white/[0.08] rounded-xl p-5 space-y-5">
                      <div className="flex items-center gap-4">
                        <div className="w-24 h-16 rounded-lg overflow-hidden shrink-0 border border-white/10">
                          <ResilientImage
                            src={activeVehicle.image}
                            alt={`${activeVehicle.brand} ${activeVehicle.model}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                        <div className="min-w-0">
                          <p className="text-xs text-zinc-400">{activeVehicle.brand}</p>
                          <h4 className="font-serif text-lg font-semibold text-[#F5F5F2] truncate">
                            {activeVehicle.model}
                          </h4>
                          <p className="text-xs text-[#DFBD69] tabular-nums">
                            ${activeVehicle.pricePerDay.toLocaleString()} / day
                          </p>
                        </div>
                      </div>

                      <div className="space-y-2.5 pt-4 border-t border-white/[0.07] text-sm tabular-nums">
                        <div className="flex justify-between text-zinc-300">
                          <span>
                            Rental ({rentalDays} {rentalDays === 1 ? 'day' : 'days'})
                          </span>
                          <span>${pricing.baseTotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-zinc-300">
                          <span>Concierge Add-ons</span>
                          <span>${pricing.addonsTotal.toLocaleString()}</span>
                        </div>
                        <div className="flex justify-between text-zinc-400 text-xs">
                          <span>24-Hour Free Cancellation</span>
                          <span className="text-[#DFBD69]">Included</span>
                        </div>
                        <div className="flex justify-between items-baseline pt-3.5 border-t border-white/[0.08]">
                          <span className="font-medium text-[#F5F5F2]">Estimated Total</span>
                          <span className="font-serif text-2xl font-semibold text-[#DFBD69]">
                            ${pricing.grandTotal.toLocaleString()}
                          </span>
                        </div>
                      </div>

                      <motion.button
                        type="submit"
                        whileHover={{ y: -1 }}
                        whileTap={{ scale: 0.98 }}
                        className="w-full gold-gradient-bg text-[#09090B] font-semibold text-sm h-12 rounded-lg cursor-pointer transition-shadow hover:shadow-[0_0_24px_rgba(223,189,105,0.28)]"
                      >
                        Confirm Reservation Request
                      </motion.button>

                      <div className="flex items-start gap-2.5 text-xs text-zinc-400 leading-relaxed">
                        <ShieldCheck className="w-4 h-4 text-[#DFBD69] shrink-0 mt-0.5" />
                        <span>
                          No charge today. Our concierge confirms availability and delivery
                          timing within 15 minutes.
                        </span>
                      </div>
                    </div>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
