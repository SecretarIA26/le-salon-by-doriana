import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Car,
  Clock,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Wand2,
  Banknote,
  ShieldCheck,
  ChevronDown,
  Award,
} from 'lucide-react';
import { NarrativeCanvas3D } from '../components/NarrativeCanvas3D';
import { Gallery3DCarousel } from '../components/Gallery3DCarousel';
import { InstagramReelShowcase } from '../components/InstagramReelShowcase';
import { DorianaTeamSection } from '../components/DorianaTeamSection';
import { DorianaFounderMedallion } from '../components/DorianaFounderMedallion';
import { PartnerBrandsShowcase } from '../components/PartnerBrandsShowcase';
import { PaletteSwitcher, type PaletteId } from '../components/PaletteSwitcher';
import { ServicesMenu } from '../components/ServicesMenu';
import { GiftCard3D } from '../components/GiftCard3D';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { useSalonCms } from '../context/SalonCmsContext';
import { SUPPLIER_BRANDS, VERIFIED_REVIEWS } from '../data/salonData';

gsap.registerPlugin(ScrollTrigger);

type V6Page = 'accueil' | 'equipe' | 'videos' | 'galerie' | 'carte';

interface Version6Props {
  onOpenBooking: (service?: string) => void;
  onOpenTryOn: () => void;
  onOpenAdmin: () => void;
  activePalette: PaletteId;
  onChangePalette: (id: PaletteId) => void;
}

const NARRATIVE_ACTS = [
  { id: 'act-1', code: '01', label: 'Ouverture' },
  { id: 'act-2', code: '02', label: 'Couleur' },
  { id: 'act-3', code: '03', label: 'Ybera' },
  { id: 'act-4', code: '04', label: 'Marques' },
  { id: 'act-5', code: '05', label: 'Le Salon' },
];

const NAV_TABS: { id: V6Page; label: string; mobileLabel: string }[] = [
  { id: 'accueil', label: 'Accueil', mobileLabel: 'Accueil' },
  { id: 'equipe', label: 'Doriana & son équipe', mobileLabel: 'Doriana & son équipe' },
  { id: 'videos', label: 'Vidéos', mobileLabel: 'Vidéo & Photos' },
  { id: 'galerie', label: 'Galerie 3D', mobileLabel: 'Galerie 3D' },
  { id: 'carte', label: 'La Carte', mobileLabel: 'La Carte' },
];

function getInitialV6Page(): V6Page {
  if (typeof window === 'undefined') return 'accueil';
  const tab = new URLSearchParams(window.location.search).get('tab');
  if (tab === 'equipe' || tab === 'videos' || tab === 'galerie' || tab === 'carte') return tab;
  if (window.location.hash === '#doriana-equipe') return 'equipe';
  return 'accueil';
}

export const Version6Narrative3D: React.FC<Version6Props> = ({
  onOpenBooking,
  onOpenTryOn,
  onOpenAdmin,
  activePalette,
  onChangePalette,
}) => {
  const { data } = useSalonCms();
  const SALON_INFO = data.salonInfo;
  const rootRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const [activeAct, setActiveAct] = useState<number>(0);
  const [activePage, setActivePage] = useState<V6Page>(getInitialV6Page);

  const navigateToPage = (page: V6Page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
    const url = new URL(window.location.href);
    if (page === 'accueil') {
      url.searchParams.delete('tab');
    } else {
      url.searchParams.set('tab', page);
    }
    window.history.replaceState({}, '', url.pathname + url.search);
  };

  useEffect(() => {
    if (activePage !== 'accueil') return;
    const ctx = gsap.context(() => {
      if (storyRef.current) {
        ScrollTrigger.create({
          trigger: storyRef.current,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
          onUpdate: (self) => {
            progressRef.current = self.progress;
            const idx = Math.min(4, Math.floor(self.progress * 5));
            setActiveAct(idx);
          },
        });
      }

      gsap.utils.toArray<HTMLElement>('.scrub-rise').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 54, opacity: 0.15, scale: 0.97 },
          {
            y: 0,
            opacity: 1,
            scale: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top 92%',
              end: 'top 46%',
              scrub: 0.8,
            },
          }
        );
      });

      const brandRowA = rootRef.current?.querySelector('.brand-drift-left');
      const brandRowB = rootRef.current?.querySelector('.brand-drift-right');
      if (brandRowA) {
        gsap.fromTo(
          brandRowA,
          { xPercent: 0 },
          {
            xPercent: -18,
            ease: 'none',
            scrollTrigger: {
              trigger: brandRowA,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }
      if (brandRowB) {
        gsap.fromTo(
          brandRowB,
          { xPercent: -18 },
          {
            xPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: brandRowB,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      }
    }, rootRef);

    const timer = window.setTimeout(() => ScrollTrigger.refresh(), 120);
    return () => {
      window.clearTimeout(timer);
      ctx.revert();
    };
  }, [activePage]);

  return (
    <div
      ref={rootRef}
      id="top"
      className="relative min-h-screen bg-[var(--bg-page)] text-[var(--ink-primary)] pb-24"
    >
      {/* Crisp High-Contrast Couture Header with Dedicated Multi-Page Tabs */}
      <header className="sticky top-0 z-50 border-b border-[var(--border-accent)] bg-white/94 backdrop-blur-xl">
        <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <button
            type="button"
            onClick={() => navigateToPage('accueil')}
            className="shrink-0 text-left cursor-pointer"
          >
            <span className="font-brand text-[11px] sm:text-[13px] font-semibold tracking-[0.26em] text-[var(--ink-primary)] whitespace-nowrap">
              LE SALON BY DORIANA
            </span>
          </button>

          <nav className="hidden items-center gap-2 font-brand text-[10px] font-medium uppercase tracking-[0.16em] text-[var(--ink-secondary)] lg:flex">
            {NAV_TABS.map((tab) => {
              const isActive = activePage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigateToPage(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-[var(--rose-vivid)] font-semibold text-white shadow-xs'
                      : tab.id === 'equipe'
                        ? 'bg-[var(--bg-soft)] font-semibold text-[var(--rose-vivid)] hover:bg-[var(--rose-vivid)] hover:text-white'
                        : 'hover:bg-[var(--bg-soft)] hover:text-[var(--rose-vivid)]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={onOpenTryOn}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[var(--rose-vivid)]/40 bg-[var(--bg-soft)] px-4 py-2 font-brand text-[9px] font-semibold uppercase tracking-[0.18em] text-[var(--rose-vivid)] whitespace-nowrap transition hover:bg-[var(--rose-vivid)] hover:text-white cursor-pointer"
            >
              <Wand2 className="h-3 w-3" />
              Miroir Virtuel
            </button>
            <button
              onClick={() => onOpenBooking()}
              className="btn-couture inline-flex items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-4 py-2 font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-white whitespace-nowrap cursor-pointer"
            >
              <span>Réserver</span>
              <ArrowUpRight className="h-3 w-3 text-[var(--rose-bright)]" />
            </button>
          </div>
        </div>

        {/* Clean 1-line Mobile Page Tab Strip (opens clean dedicated pages without dizzying scroll) */}
        <nav className="no-scrollbar flex items-center gap-2 overflow-x-auto border-t border-[var(--border-accent)]/50 bg-white/95 px-4 py-2 lg:hidden">
          {NAV_TABS.map((tab) => {
            const isActive = activePage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigateToPage(tab.id)}
                className={`shrink-0 rounded-full px-3.5 py-1 font-brand text-[9px] uppercase tracking-[0.15em] whitespace-nowrap transition cursor-pointer ${
                  isActive
                    ? 'bg-[var(--rose-vivid)] font-semibold text-white shadow-xs'
                    : 'border border-[var(--border-accent)] bg-white font-medium text-[var(--ink-secondary)]'
                }`}
              >
                {tab.mobileLabel}
              </button>
            );
          })}
        </nav>
      </header>

      {/* ===================================================================== */}
      {/* DEDICATED FULL-PAGE TAB VIEWS (Instant, calm, zero dizzying scroll)   */}
      {/* ===================================================================== */}
      {activePage !== 'accueil' ? (
        <main className="min-h-[82vh] animate-[fadeIn_0.35s_ease-out]">
          {/* Calm Page Return Bar */}
          <div className="border-b border-[var(--border-accent)] bg-[var(--bg-soft)]/70">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
              <button
                type="button"
                onClick={() => navigateToPage('accueil')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-white px-4 py-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-primary)] transition hover:border-[var(--rose-vivid)] hover:text-[var(--rose-vivid)] whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Retour à l’Accueil
              </button>
              <span className="font-brand text-[9px] uppercase tracking-[0.22em] text-[var(--ink-muted)] whitespace-nowrap">
                {NAV_TABS.find((t) => t.id === activePage)?.label}
              </span>
            </div>
          </div>

          {activePage === 'equipe' && <DorianaTeamSection onOpenBooking={onOpenBooking} />}
          {activePage === 'videos' && (
            <InstagramReelShowcase onBookLook={(title) => onOpenBooking(title)} />
          )}
          {activePage === 'galerie' && (
            <Gallery3DCarousel onBookLook={(title) => onOpenBooking(title)} />
          )}
          {activePage === 'carte' && (
            <ServicesMenu onSelectService={(name) => onOpenBooking(name)} />
          )}
        </main>
      ) : (
        <>
          {/* ===================================================================== */}
          {/* 5-ACT TINYPOD-STYLE 3D NARRATIVE SCROLL STAGE                         */}
          {/* ===================================================================== */}
      <div ref={storyRef} className="relative bg-blush-marble marble-veins">
        <div className="pointer-events-none sticky top-14 sm:top-16 z-10 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] w-full overflow-hidden">
          <NarrativeCanvas3D progressRef={progressRef} />

          {/* Right Vertical Chapter Progress Rail (Desktop) */}
          <div className="pointer-events-auto hidden xl:flex fixed right-7 top-1/2 z-40 -translate-y-1/2 flex-col gap-3 rounded-full border border-[var(--border-accent)] bg-white/80 px-2.5 py-4 backdrop-blur-md shadow-sm">
            {NARRATIVE_ACTS.map((act, idx) => (
              <a
                key={act.id}
                href={`#${act.id}`}
                title={act.label}
                className="group flex flex-col items-center gap-1"
              >
                <span
                  className={`h-2 w-2 rounded-full transition-all duration-300 ${
                    activeAct === idx
                      ? 'scale-125 bg-[var(--rose-vivid)] ring-4 ring-[var(--rose-soft)]'
                      : 'bg-[var(--rose-vivid)]/30 group-hover:bg-[var(--rose-vivid)]'
                  }`}
                />
              </a>
            ))}
          </div>
        </div>

        {/* Scrolling Narrative Chapters */}
        <div className="relative z-20 -mt-[calc(100vh-3.5rem)] sm:-mt-[calc(100vh-4rem)]">
          {/* ACTE 01 — OUVERTURE VIBRANTE + SÉLECTEUR DE PALETTES ROSE */}
          <section
            id="act-1"
            className="relative mx-auto flex min-h-[calc(100svh-6.5rem)] sm:min-h-[calc(100vh-4.5rem)] max-w-6xl flex-col items-center justify-between px-4 pt-5 pb-20 text-center sm:px-8 sm:pt-8 sm:pb-24"
          >
            {/* Discreet Arched Portrait Signature of Doriana (Desktop Left Margin) */}
            <div className="hidden lg:block absolute left-6 xl:left-4 top-1/2 -translate-y-1/2 z-30">
              <DorianaFounderMedallion
                variant="arch-card"
                onAction={() => navigateToPage('equipe')}
              />
            </div>

            <div className="flex flex-col items-center space-y-2.5">
              {/* Live 3 Vibrant Rose Palette Switcher */}
              <PaletteSwitcher activePalette={activePalette} onChange={onChangePalette} />

              <h1 className="pt-2 font-serif-editorial text-[clamp(2.2rem,8.4vw,5.4rem)] font-light leading-[1.02] tracking-[-0.015em] text-[var(--ink-primary)] whitespace-nowrap">
                Haute <span className="italic text-rosegold-metallic font-normal">Coiffure</span>
              </h1>
              <p className="font-script text-[clamp(1.85rem,6.5vw,3.1rem)] text-[var(--rose-vivid)] whitespace-nowrap">
                Le Salon by Doriana
              </p>
            </div>

            <div className="w-full max-w-xl space-y-3.5">
              <div className="flex flex-wrap items-center justify-center gap-2">
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-accent)] bg-white/88 px-4 py-1.5 backdrop-blur-md shadow-sm">
                  <Star className="h-3.5 w-3.5 fill-[var(--rose-vivid)] text-[var(--rose-vivid)]" />
                  <span className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.22em] text-[var(--ink-primary)] whitespace-nowrap">
                    Baudour · {SALON_INFO.rating}/5 ({SALON_INFO.reviewCount} Avis)
                  </span>
                </div>
                <div className="lg:hidden">
                  <DorianaFounderMedallion
                    variant="pill"
                    onAction={() => navigateToPage('equipe')}
                  />
                </div>
              </div>

              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                <button
                  onClick={() => onOpenBooking()}
                  className="btn-couture inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[var(--ink-primary)] px-7 py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-white whitespace-nowrap cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5 text-[var(--rose-bright)]" />
                  Prendre Rendez-vous
                </button>
                <button
                  type="button"
                  onClick={() => navigateToPage('galerie')}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[var(--rose-vivid)]/45 bg-white/90 px-6 py-3.5 font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-[var(--ink-primary)] backdrop-blur-md whitespace-nowrap transition hover:border-[var(--rose-vivid)] cursor-pointer"
                >
                  <Sparkles className="h-3.5 w-3.5 text-[var(--rose-vivid)]" />
                  Galerie Photo 3D
                </button>
              </div>
              <div className="flex items-center justify-center gap-1.5 font-brand text-[9px] uppercase tracking-[0.26em] text-[var(--ink-secondary)]">
                <span>Défiler</span>
                <ChevronDown className="h-3.5 w-3.5 text-[var(--rose-vivid)] animate-bounce" />
              </div>
            </div>
          </section>

          {/* ACTE 02 — COULEUR & LUMIÈRE */}
          <section
            id="act-2"
            className="mx-auto flex min-h-[95vh] max-w-7xl items-center px-4 py-16 sm:px-8"
          >
            <div className="grid w-full items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-6 scrub-rise">
                <div className="glass-pearl rounded-[28px] p-6 sm:p-9 space-y-5">
                  <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.3em] text-[var(--rose-vivid)] whitespace-nowrap">
                    Acte 02 · L’Art de la Couleur
                  </p>
                  <h2 className="font-serif-editorial text-[clamp(1.8rem,6.5vw,3.4rem)] font-light leading-tight text-[var(--ink-primary)] whitespace-nowrap">
                    Ombré &amp; <span className="italic text-rosegold-metallic">Balayage</span>
                  </h2>
                  <p className="text-xs sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                    Chaque nuance est formulée sur-mesure en salon : <strong>Ombré wavy caramel</strong>, <strong>Blond polaire perlé</strong> ou <strong>Cuivré miroir</strong>, pour un fondu lumineux sans démarcation.
                  </p>

                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {[
                      { src: 'images/real/insta-1.jpg', label: 'Blond & Frange' },
                      { src: 'images/real/insta-2.jpg', label: 'Duo Lumière' },
                      { src: 'images/real/real-5.jpg', label: 'Ombré Wavy' },
                    ].map((ph) => (
                      <div key={ph.label} className="overflow-hidden rounded-2xl border border-white bg-white p-1 shadow-sm">
                        <img src={ph.src} alt={ph.label} className="aspect-[3/4] w-full rounded-xl object-cover" />
                        <p className="mt-1.5 text-center font-brand text-[8px] font-medium uppercase tracking-[0.14em] text-[var(--ink-secondary)] truncate">
                          {ph.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-[var(--border-accent)] pt-4">
                    <div>
                      <span className="block font-brand text-[9px] uppercase tracking-[0.2em] text-[var(--ink-muted)]">
                        Balayage &amp; Ombré
                      </span>
                      <span className="font-serif-editorial text-2xl font-medium text-[var(--ink-primary)]">
                        Dès 88 € — 135 €
                      </span>
                    </div>
                    <button
                      onClick={() => onOpenBooking('Ombré Couture / Balayage')}
                      className="btn-couture rounded-full bg-[var(--ink-primary)] px-5 py-2.5 font-brand text-[9px] uppercase tracking-[0.2em] text-white whitespace-nowrap cursor-pointer"
                    >
                      Réserver →
                    </button>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block lg:col-span-6" />
            </div>
          </section>

          {/* ACTE 03 — LISSAGE YBERA PARIS */}
          <section
            id="act-3"
            className="mx-auto flex min-h-[95vh] max-w-7xl items-center justify-center px-4 py-16 sm:px-8"
          >
            <div className="grid w-full items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5 scrub-rise">
                <div className="glass-pearl rounded-[28px] p-6 sm:p-8 space-y-4">
                  <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--rose-vivid)] whitespace-nowrap">
                    <Sparkles className="h-3.5 w-3.5" />
                    Acte 03 · Brillance Miroir
                  </p>
                  <h2 className="font-serif-editorial text-[clamp(1.85rem,6.5vw,3.3rem)] font-light text-[var(--ink-primary)] whitespace-nowrap">
                    Lissage <span className="italic text-rosegold-metallic">Ybera Paris</span>
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                    Notre protocole haute couture : zéro frisottis, réparation profonde de la fibre et brillance liquide miroir pendant plusieurs mois.
                  </p>
                  <div className="flex items-center justify-between border-t border-[var(--border-accent)] pt-4">
                    <span className="font-serif-editorial text-3xl font-medium text-[var(--ink-primary)]">Dès 270 €</span>
                    <button
                      onClick={() => onOpenBooking('Lissage Ybera Paris + Brushing')}
                      className="btn-couture rounded-full bg-[var(--ink-primary)] px-5 py-2.5 font-brand text-[9px] uppercase tracking-[0.2em] text-white whitespace-nowrap cursor-pointer"
                    >
                      Réserver →
                    </button>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block lg:col-span-2" />

              <div className="min-w-0 lg:col-span-5 scrub-rise">
                <Tilt3DCard maxTilt={6} className="rounded-[28px] border-2 border-white bg-white p-2.5 shadow-xl">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px]">
                    <img
                      src="images/real/real-8.jpg"
                      alt="Vrai résultat Lissage Miroir — Le Salon by Doriana"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#171215]/80 via-transparent to-transparent p-4 text-white">
                      <p className="font-brand text-[9px] uppercase tracking-[0.24em] text-[#ffd0e2] whitespace-nowrap">
                        Vrai Résultat en Salon
                      </p>
                      <p className="font-serif-editorial text-xl">Effet Miroir Liquide · Ybera</p>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            </div>
          </section>

          {/* ACTE 04 — NOS MARQUES PARTENAIRES COLORPLUS.BE */}
          <section
            id="act-4"
            className="mx-auto flex min-h-[95vh] max-w-7xl items-center px-4 py-16 sm:px-8"
          >
            <div className="grid w-full items-center gap-8 lg:grid-cols-12">
              <div className="hidden lg:block lg:col-span-5" />
              <div className="min-w-0 lg:col-span-7 scrub-rise">
                <div className="glass-pearl rounded-[28px] p-6 sm:p-9 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--rose-vivid)] whitespace-nowrap">
                      <Award className="h-3.5 w-3.5" />
                      Acte 04 · Partenaire Color Plus Belgique
                    </p>
                    <a
                      href={SALON_INFO.supplierUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-brand text-[9px] uppercase tracking-[0.2em] text-[var(--ink-secondary)] underline underline-offset-4 hover:text-[var(--rose-vivid)] whitespace-nowrap"
                    >
                      colorplus.be ↗
                    </a>
                  </div>

                  <h2 className="font-serif-editorial text-[clamp(1.8rem,6.5vw,3.3rem)] font-light text-[var(--ink-primary)] whitespace-nowrap">
                    Nos Marques <span className="italic text-rosegold-metallic">Pro</span>
                  </h2>

                  <p className="text-xs sm:text-base leading-relaxed text-[var(--ink-secondary)]">
                    Pour sublimer et protéger vos cheveux, nous travaillons avec les grandes maisons professionnelles sélectionnées chez notre fournisseur belge <strong>Color Plus</strong> ainsi que <strong>Ybera Paris</strong>.
                  </p>

                  <PartnerBrandsShowcase />
                </div>
              </div>
            </div>
          </section>

          {/* ACTE 05 — LE VRAI SALON À BAUDOUR */}
          <section
            id="act-5"
            className="mx-auto flex min-h-[80vh] max-w-6xl items-center justify-center px-4 py-14 sm:px-8"
          >
            <div className="scrub-rise w-full rounded-[30px] border-2 border-white bg-white/92 p-4 sm:p-7 backdrop-blur-xl shadow-2xl">
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7 overflow-hidden rounded-[22px]">
                  <img
                    src="images/real/real-cover.jpg"
                    alt="Intérieur réel de Le Salon by Doriana à Baudour"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="min-w-0 lg:col-span-5 space-y-4 px-2">
                  <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--rose-vivid)] whitespace-nowrap">
                    Acte 05 · Votre Écrin Réel
                  </p>
                  <h2 className="font-serif-editorial text-[clamp(1.75rem,6vw,2.9rem)] font-light text-[var(--ink-primary)] whitespace-nowrap">
                    Le Salon à <span className="italic text-rosegold-metallic">Baudour</span>
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                    Nos murs rose poudré, nos grands miroirs en arche et notre accueil chaleureux vous attendent au <strong>60 Rue Chêne Hayette</strong> avec parking privé gratuit juste devant la porte.
                  </p>
                  <button
                    onClick={() => onOpenBooking()}
                    className="btn-couture inline-flex w-full items-center justify-center gap-2 rounded-full bg-[var(--ink-primary)] py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-white whitespace-nowrap cursor-pointer"
                  >
                    Prendre Rendez-vous · Salonkee
                    <ArrowUpRight className="h-3.5 w-3.5 text-[var(--rose-bright)]" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* SCROLL-LINKED DUAL BRAND RIBBON */}
      <section className="overflow-hidden border-y border-[var(--border-accent)] bg-[var(--ink-primary)] py-6 space-y-3 text-white">
        <div className="brand-drift-left flex items-center gap-8 whitespace-nowrap">
          {[...SUPPLIER_BRANDS, ...SUPPLIER_BRANDS].map((b, i) => (
            <span key={i} className="inline-flex items-center gap-8">
              <span className="font-serif-editorial text-2xl sm:text-3xl font-light tracking-[0.06em] text-white">
                {b.name}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[var(--rose-bright)]" />
            </span>
          ))}
        </div>
        <div className="brand-drift-right flex items-center gap-8 whitespace-nowrap">
          {[...SUPPLIER_BRANDS.slice().reverse(), ...SUPPLIER_BRANDS.slice().reverse()].map((b, i) => (
            <span key={i} className="inline-flex items-center gap-8">
              <span className="font-brand text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#ffd0e2]">
                {b.specialty}
              </span>
              <span className="h-1 w-1 rounded-full bg-[var(--gold-light)]" />
            </span>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* DORIANA & SON ÉQUIPE — VIDÉO DE PRÉSENTATION + PHOTO ÉQUIPE           */}
      {/* ===================================================================== */}
      <DorianaTeamSection id="doriana-equipe" onOpenBooking={onOpenBooking} />

      {/* ===================================================================== */}
      {/* VIDÉO INSTAGRAM COIFFURES & 2 VRAIES RÉALISATIONS                     */}
      {/* ===================================================================== */}
      <InstagramReelShowcase id="v6-video" onBookLook={(title) => onOpenBooking(title)} />

      {/* ===================================================================== */}
      {/* INTERACTIVE 3D PHOTO GALLERY (CARROUSEL 3D CYLINDRIQUE)               */}
      {/* ===================================================================== */}
      <Gallery3DCarousel onBookLook={(title) => onOpenBooking(title)} />

      {/* ===================================================================== */}
      {/* LA CARTE DES PRESTATIONS                                              */}
      {/* ===================================================================== */}
      <ServicesMenu onSelectService={(name) => onOpenBooking(name)} />

      {/* ===================================================================== */}
      {/* AVIS VÉRIFIÉS 4,9★ + BON CADEAU 3D + ACCÈS                            */}
      {/* ===================================================================== */}
      <section className="border-t border-[var(--border-accent)] bg-blush-marble py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="text-center mb-10">
            <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[var(--rose-vivid)] whitespace-nowrap">
              {SALON_INFO.fiveStarCount} Avis 5★ sur {SALON_INFO.reviewCount} · Salonkee
            </p>
            <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.8rem,6.5vw,3.3rem)] font-light text-[var(--ink-primary)] whitespace-nowrap">
              Avis <span className="italic text-rosegold-metallic">Vérifiés</span>
            </h2>
          </div>

          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible">
            {VERIFIED_REVIEWS.map((rev) => (
              <article
                key={rev.id}
                className="flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-[22px] border border-[var(--border-accent)] bg-white p-6 md:w-auto md:max-w-none shadow-sm"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-[var(--rose-vivid)]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[var(--rose-vivid)]" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-[var(--ink-muted)]">
                      <ShieldCheck className="h-3 w-3 text-[var(--rose-vivid)]" />
                      Vérifié
                    </span>
                  </div>
                  <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
                    « {rev.quote} »
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[var(--border-accent)] pt-3 text-xs">
                  <span className="font-brand text-[10px] font-semibold uppercase tracking-[0.18em] text-[var(--ink-primary)]">
                    {rev.author}
                  </span>
                  <span className="text-[var(--ink-muted)]">{rev.date}</span>
                </div>
              </article>
            ))}
          </div>

          {/* Gift Card 3D + Practical Info */}
          <div className="mt-14 grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <GiftCard3D />
            </div>

            <div className="min-w-0 lg:col-span-6 rounded-[26px] border border-[var(--border-accent)] bg-white p-6 sm:p-8 space-y-4 shadow-sm">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-serif-editorial text-3xl font-light text-[var(--ink-primary)] whitespace-nowrap">
                  Nous <span className="italic text-rosegold-metallic">Trouver</span>
                </h3>
                <button
                  onClick={onOpenAdmin}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-accent)] bg-[var(--bg-soft)] px-3 py-1 font-brand text-[9px] font-semibold uppercase tracking-[0.16em] text-[var(--rose-vivid)] whitespace-nowrap transition hover:bg-[var(--rose-vivid)] hover:text-white cursor-pointer"
                >
                  Espace Doriana
                </button>
              </div>
              <div className="space-y-3 text-xs sm:text-sm text-[var(--ink-secondary)]">
                <p className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[var(--rose-vivid)]" />
                  {SALON_INFO.addressLine1}, {SALON_INFO.addressLine2}
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[var(--rose-vivid)]" />
                  <a href={`tel:${SALON_INFO.phoneRaw}`} className="font-semibold text-[var(--ink-primary)]">
                    {SALON_INFO.phoneDisplay}
                  </a>
                </p>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--rose-vivid)]" />
                  <div className="w-full space-y-1">
                    {SALON_INFO.hours.map((h, i) => (
                      <div key={i} className="flex justify-between gap-2 text-xs">
                        <span>{h.days}</span>
                        <span className={h.open ? 'font-semibold text-[var(--ink-primary)]' : 'text-[var(--ink-muted)]'}>
                          {h.time}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
                <p className="flex items-center gap-3 text-xs text-[var(--ink-muted)]">
                  <Car className="h-4 w-4 shrink-0 text-[var(--rose-vivid)]" />
                  {SALON_INFO.essentials[0]?.title} — {SALON_INFO.essentials[0]?.detail}
                </p>
                <p className="flex items-center gap-3 text-xs text-[var(--ink-muted)]">
                  <Banknote className="h-4 w-4 shrink-0 text-[var(--rose-vivid)]" />
                  {SALON_INFO.essentials[3]?.title} · {SALON_INFO.essentials[2]?.title} · TVA {SALON_INFO.vat}
                </p>
              </div>
              <button
                onClick={() => onOpenBooking()}
                className="btn-couture mt-2 w-full rounded-full bg-[var(--ink-primary)] py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-white whitespace-nowrap cursor-pointer"
              >
                Prendre Rendez-vous sur Salonkee
              </button>
            </div>
          </div>
        </div>
      </section>
        </>
      )}
    </div>
  );
};
