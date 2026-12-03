/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { AnimatePresence, MotionConfig, motion } from 'motion/react';
import { FLEET_VEHICLES, type PageId, type Vehicle } from './data/fleet';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { BookingModal, type ModalMode } from './components/BookingModal';
import type { SearchFilterState } from './components/SearchFilterBar';
import { HomePage } from './pages/HomePage';
import { FleetPage } from './pages/FleetPage';
import { AboutPage } from './pages/AboutPage';
import { ContactPage } from './pages/ContactPage';

function getDefaultDates() {
  const today = new Date();
  const start = new Date(today);
  start.setDate(today.getDate() + 2);
  const end = new Date(today);
  end.setDate(today.getDate() + 5);
  const fmt = (d: Date) => d.toISOString().split('T')[0];
  return { pickupDate: fmt(start), returnDate: fmt(end) };
}

const PAGE_VARIANTS = {
  initial: { opacity: 0, y: 12 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, y: -8 },
};

export default function App() {
  const initialDates = getDefaultDates();

  const [activePage, setActivePage] = useState<PageId>('home');
  const [filters, setFilters] = useState<SearchFilterState>({
    location: '',
    pickupDate: initialDates.pickupDate,
    returnDate: initialDates.returnDate,
    category: 'All',
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<ModalMode>('booking');
  const [selectedVehicle, setSelectedVehicle] = useState<Vehicle | null>(
    FLEET_VEHICLES[0]
  );

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleInspectVehicle = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setModalMode('details');
    setModalOpen(true);
  };

  const handleBookVehicle = (vehicle: Vehicle) => {
    setSelectedVehicle(vehicle);
    setModalMode('booking');
    setModalOpen(true);
  };

  const handleOpenQuickBooking = () => {
    if (!selectedVehicle) {
      setSelectedVehicle(FLEET_VEHICLES[0]);
    }
    setModalMode('booking');
    setModalOpen(true);
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#09090B] text-[#F5F5F2] flex flex-col">
        <Navbar
          activePage={activePage}
          onNavigate={handleNavigate}
          onOpenBooking={handleOpenQuickBooking}
        />

        <main className="flex-1">
          <AnimatePresence mode="wait">
            <motion.div
              key={activePage}
              variants={PAGE_VARIANTS}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              {activePage === 'home' && (
                <HomePage
                  filters={filters}
                  onFiltersChange={setFilters}
                  onNavigate={handleNavigate}
                  onInspectVehicle={handleInspectVehicle}
                  onBookVehicle={handleBookVehicle}
                />
              )}

              {activePage === 'fleet' && (
                <FleetPage
                  filters={filters}
                  onFiltersChange={setFilters}
                  onInspectVehicle={handleInspectVehicle}
                  onBookVehicle={handleBookVehicle}
                />
              )}

              {activePage === 'about' && (
                <AboutPage
                  onNavigate={handleNavigate}
                  onOpenBooking={handleOpenQuickBooking}
                />
              )}

              {activePage === 'contact' && <ContactPage />}
            </motion.div>
          </AnimatePresence>
        </main>

        <Footer onNavigate={handleNavigate} onOpenBooking={handleOpenQuickBooking} />

        <BookingModal
          isOpen={modalOpen}
          mode={modalMode}
          vehicle={selectedVehicle}
          defaultLocation={filters.location}
          defaultPickupDate={filters.pickupDate}
          defaultReturnDate={filters.returnDate}
          onClose={() => setModalOpen(false)}
          onSwitchMode={setModalMode}
          onSelectVehicle={setSelectedVehicle}
        />
      </div>
    </MotionConfig>
  );
}
