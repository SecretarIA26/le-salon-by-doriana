import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Preloader } from './components/Preloader';
import { BookingModal } from './components/BookingModal';
import { VirtualTryOnStudio } from './components/VirtualTryOnStudio';
import { VersionSwitcher, type VersionId } from './components/VersionSwitcher';
import { type PaletteId } from './components/PaletteSwitcher';
import { Version1Atelier } from './versions/Version1Atelier';
import { Version2Vogue } from './versions/Version2Vogue';
import { Version3Palais } from './versions/Version3Palais';
import { Version4Joaillerie } from './versions/Version4Joaillerie';
import { Version5Epure } from './versions/Version5Epure';
import { Version6Narrative3D } from './versions/Version6Narrative3D';

gsap.registerPlugin(ScrollTrigger);

function getInitialVersion(): VersionId {
  if (typeof window === 'undefined') return 6;
  const params = new URLSearchParams(window.location.search);
  const v = Number(params.get('v'));
  if (v === 1 || v === 2 || v === 3 || v === 4 || v === 5 || v === 6) return v;
  return 6;
}

function getInitialMirrorOpen(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('miroir') === '1' || params.get('tryon') === '1';
}

export const App: React.FC = () => {
  const [activeVersion, setActiveVersion] = useState<VersionId>(getInitialVersion);
  const [activePalette, setActivePalette] = useState<PaletteId>('noir-rose');
  const [bookingOpen, setBookingOpen] = useState(false);
  const [tryOnOpen, setTryOnOpen] = useState<boolean>(getInitialMirrorOpen);
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

  useEffect(() => {
    document.documentElement.dataset.palette = activePalette;
  }, [activePalette]);

  const openBooking = (service?: string) => {
    setSelectedService(service);
    setBookingOpen(true);
  };

  const handleSelectVersion = (id: VersionId) => {
    if (id === activeVersion) return;
    setActiveVersion(id);
    const url = new URL(window.location.href);
    url.searchParams.set('v', String(id));
    window.history.replaceState({}, '', url.toString());
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  useEffect(() => {
    const lenis = new Lenis({
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const tickerFn = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tickerFn);
    gsap.ticker.lagSmoothing(0);

    const refreshTimer = window.setTimeout(() => ScrollTrigger.refresh(), 160);

    return () => {
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
    };
  }, [activeVersion]);

  return (
    <div className="relative min-h-screen bg-[var(--bg-page)]">
      <Preloader />

      {activeVersion === 6 && (
        <Version6Narrative3D
          onOpenBooking={openBooking}
          onOpenTryOn={() => setTryOnOpen(true)}
          activePalette={activePalette}
          onChangePalette={setActivePalette}
        />
      )}
      {activeVersion === 5 && (
        <Version5Epure onOpenBooking={openBooking} onOpenTryOn={() => setTryOnOpen(true)} />
      )}
      {activeVersion === 1 && <Version1Atelier onOpenBooking={openBooking} />}
      {activeVersion === 2 && <Version2Vogue onOpenBooking={openBooking} />}
      {activeVersion === 3 && <Version3Palais onOpenBooking={openBooking} />}
      {activeVersion === 4 && <Version4Joaillerie onOpenBooking={openBooking} />}

      <VersionSwitcher
        activeVersion={activeVersion}
        onSelect={handleSelectVersion}
        onOpenTryOn={() => setTryOnOpen(true)}
      />

      <VirtualTryOnStudio
        open={tryOnOpen}
        onClose={() => setTryOnOpen(false)}
        onBookLook={(serviceLabel) => openBooking(serviceLabel)}
      />

      <BookingModal
        open={bookingOpen}
        initialService={selectedService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
};

export default App;
