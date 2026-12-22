import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Megaphone } from 'lucide-react';
import { SalonCmsProvider, useSalonCms } from './context/SalonCmsContext';
import { Preloader } from './components/Preloader';
import { ChristmasGiftReveal } from './components/ChristmasGiftReveal';
import { BookingModal } from './components/BookingModal';
import { VirtualTryOnStudio } from './components/VirtualTryOnStudio';
import { AdminConsoleModal } from './components/AdminConsoleModal';
import { VersionSwitcher, type VersionId } from './components/VersionSwitcher';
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

function getInitialFlag(keys: string[]): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return keys.some((k) => params.get(k) === '1');
}

function isChristmasGiftMode(): boolean {
  if (typeof window === 'undefined') return false;
  const params = new URLSearchParams(window.location.search);
  return params.get('cadeau') === 'noel' || params.get('noel') === '1' || params.get('surprise') === '1';
}

const SalonExperience: React.FC = () => {
  const { data, setPalette } = useSalonCms();
  const [activeVersion, setActiveVersion] = useState<VersionId>(getInitialVersion);
  const [christmasMode] = useState<boolean>(isChristmasGiftMode);
  const [bookingOpen, setBookingOpen] = useState(false);
  const [tryOnOpen, setTryOnOpen] = useState<boolean>(() => getInitialFlag(['miroir', 'tryon']));
  const [adminOpen, setAdminOpen] = useState<boolean>(() => getInitialFlag(['admin', 'doriana']));
  const [selectedService, setSelectedService] = useState<string | undefined>(undefined);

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

    const handleAnchorClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement | null)?.closest('a[href^="#"]') as HTMLAnchorElement | null;
      if (!target) return;
      const hash = target.getAttribute('href');
      if (!hash || hash === '#') return;
      const dest = document.querySelector(hash) as HTMLElement | null;
      if (!dest) return;
      e.preventDefault();
      lenis.scrollTo(dest, { offset: -92, duration: 1.05 });
      window.history.replaceState({}, '', `${window.location.pathname}${window.location.search}${hash}`);
    };
    document.addEventListener('click', handleAnchorClick);

    const refreshTimer = window.setTimeout(() => {
      ScrollTrigger.refresh();
      const params = new URLSearchParams(window.location.search);
      const hash = window.location.hash;
      const targetSelector =
        params.get('tab') === 'equipe'
          ? '#doriana-equipe'
          : params.get('tab') === 'video'
            ? '#v6-video'
            : hash && hash.length > 1
              ? hash
              : null;
      if (targetSelector) {
        const dest = document.querySelector(targetSelector) as HTMLElement | null;
        if (dest) {
          const top = dest.getBoundingClientRect().top + window.scrollY - 92;
          lenis.scrollTo(top, { immediate: true, force: true });
        }
      }
    }, 320);

    return () => {
      document.removeEventListener('click', handleAnchorClick);
      window.clearTimeout(refreshTimer);
      gsap.ticker.remove(tickerFn);
      lenis.destroy();
    };
  }, [activeVersion]);

  return (
    <div className="relative min-h-screen bg-[var(--bg-page)]">
      {!christmasMode && <Preloader />}
      <ChristmasGiftReveal enabled={christmasMode} />

      {/* Live Announcement Flash Bar controlled by Doriana from Admin Console */}
      {data.announcement.enabled && data.announcement.text.trim() && (
        <div className="relative z-[60] flex items-center justify-center gap-2 bg-[var(--rose-vivid)] px-4 py-2 text-center text-[11px] sm:text-xs font-medium text-white">
          <Megaphone className="h-3.5 w-3.5 shrink-0" />
          <span>{data.announcement.text}</span>
        </div>
      )}

      {activeVersion === 6 && (
        <Version6Narrative3D
          onOpenBooking={openBooking}
          onOpenTryOn={() => setTryOnOpen(true)}
          onOpenAdmin={() => setAdminOpen(true)}
          activePalette={data.palette}
          onChangePalette={setPalette}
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
        onOpenAdmin={() => setAdminOpen(true)}
      />

      <VirtualTryOnStudio
        open={tryOnOpen}
        onClose={() => setTryOnOpen(false)}
        onBookLook={(serviceLabel) => openBooking(serviceLabel)}
      />

      <AdminConsoleModal open={adminOpen} onClose={() => setAdminOpen(false)} />

      <BookingModal
        open={bookingOpen}
        initialService={selectedService}
        onClose={() => setBookingOpen(false)}
      />
    </div>
  );
};

export const App: React.FC = () => (
  <SalonCmsProvider>
    <SalonExperience />
  </SalonCmsProvider>
);

export default App;
