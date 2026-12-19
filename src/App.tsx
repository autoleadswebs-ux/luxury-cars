/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useEffect, useMemo, useState } from 'react';
import { CollectionSection } from './components/CollectionSection';
import { EnquirySection } from './components/EnquirySection';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { ServicesSection } from './components/ServicesSection';
import { ShortlistDrawer } from './components/ShortlistDrawer';
import { VehicleModal } from './components/VehicleModal';
import { VEHICLE_SHOWCASE, type VehicleShowcase } from './data/dealership';

const SHORTLIST_STORAGE_KEY = 'premier_auto_gallery_shortlist_v1';

export default function App() {
  const [shortlistIds, setShortlistIds] = useState<string[]>(() => {
    try {
      const saved = window.localStorage.getItem(SHORTLIST_STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed.filter((id): id is string => typeof id === 'string') : [];
    } catch {
      return [];
    }
  });

  const [selectedVehicle, setSelectedVehicle] = useState<VehicleShowcase | null>(null);
  const [shortlistOpen, setShortlistOpen] = useState(false);

  useEffect(() => {
    try {
      window.localStorage.setItem(SHORTLIST_STORAGE_KEY, JSON.stringify(shortlistIds));
    } catch {
      // Ignore storage quota or restricted iframe errors
    }
  }, [shortlistIds]);

  const shortlistedVehicles = useMemo(
    () => VEHICLE_SHOWCASE.filter((vehicle) => shortlistIds.includes(vehicle.id)),
    [shortlistIds]
  );

  const handleToggleShortlist = (vehicleId: string) => {
    setShortlistIds((prev) =>
      prev.includes(vehicleId) ? prev.filter((id) => id !== vehicleId) : [...prev, vehicleId]
    );
  };

  return (
    <div className="min-h-screen bg-[#0A0A0B] text-[#F4F3EF]">
      <Header
        shortlistCount={shortlistIds.length}
        onOpenShortlist={() => setShortlistOpen(true)}
      />

      <main>
        <Hero />
        <CollectionSection
          shortlistIds={shortlistIds}
          onToggleShortlist={handleToggleShortlist}
          onSelectVehicle={(vehicle) => setSelectedVehicle(vehicle)}
          onOpenShortlist={() => setShortlistOpen(true)}
        />
        <ServicesSection />
        <EnquirySection />
      </main>

      <Footer />

      <VehicleModal
        vehicle={selectedVehicle}
        isSaved={selectedVehicle ? shortlistIds.includes(selectedVehicle.id) : false}
        onClose={() => setSelectedVehicle(null)}
        onToggleShortlist={handleToggleShortlist}
      />

      <ShortlistDrawer
        isOpen={shortlistOpen}
        vehicles={shortlistedVehicles}
        onClose={() => setShortlistOpen(false)}
        onRemove={handleToggleShortlist}
        onSelectVehicle={(vehicle) => setSelectedVehicle(vehicle)}
      />
    </div>
  );
}
