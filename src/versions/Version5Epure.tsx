import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Car,
  Clock,
  Gift,
  Instagram,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Wand2,
  Banknote,
  ShieldCheck,
  ChevronRight,
  Box,
} from 'lucide-react';
import { HeroCanvas3D } from '../components/HeroCanvas3D';
import { Signature3DAtelier } from '../components/Signature3DAtelier';
import { GiftCard3D } from '../components/GiftCard3D';
import { DorianaTeamSection } from '../components/DorianaTeamSection';
import { DorianaFounderMedallion } from '../components/DorianaFounderMedallion';
import { InstagramReelShowcase } from '../components/InstagramReelShowcase';
import { ServicesMenu } from '../components/ServicesMenu';
import { LOOKBOOK_ITEMS, SALON_INFO, SERVICE_CATEGORIES, VERIFIED_REVIEWS } from '../data/salonData';

type V5Page = 'accueil' | 'equipe' | 'videos' | 'carte';

const V5_TABS: { id: V5Page; label: string }[] = [
  { id: 'accueil', label: 'Accueil' },
  { id: 'equipe', label: 'Doriana & son équipe' },
  { id: 'videos', label: 'Vidéos & Photos' },
  { id: 'carte', label: 'La Carte' },
];

interface Version5Props {
  onOpenBooking: (service?: string) => void;
  onOpenTryOn: () => void;
}

/**
 * Version 5 — "Épure Couture" (Inspiration Dior Beauty / Chanel Mobile & Desktop)
 * Engineered for spotless order on both iPhone (375–430px) and 4K Desktop:
 * - Strictly single-line fluid headings (zero awkward 2-line breaks)
 * - Clean multi-page tab navigation (zero dizzying fast scroll)
 * - Direct integrated Miroir Virtuel spotlight + 3D Ybera Paris showcase
 */
export const Version5Epure: React.FC<Version5Props> = ({ onOpenBooking, onOpenTryOn }) => {
  const [activeCatId, setActiveCatId] = useState<string>(SERVICE_CATEGORIES[0].id);
  const [show3DFlacon, setShow3DFlacon] = useState<boolean>(false);
  const [activePage, setActivePage] = useState<V5Page>('accueil');

  const navigateToPage = (page: V5Page) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior });
  };

  const activeCategory =
    SERVICE_CATEGORIES.find((c) => c.id === activeCatId) ?? SERVICE_CATEGORIES[0];

  return (
    <div id="top" className="relative min-h-screen bg-[#FAF7F5] text-[#4A423D] pb-24">
      {/* 1. ULTRA-PURE 58px DIOR-STYLE HEADER WITH DEDICATED PAGE TABS */}
      <header className="sticky top-0 z-50 border-b border-[#C99384]/20 bg-[#FAF7F5]/94 backdrop-blur-xl">
        <div className="mx-auto flex h-14 sm:h-16 max-w-6xl items-center justify-between px-4 sm:px-8">
          <button
            type="button"
            onClick={() => navigateToPage('accueil')}
            className="flex items-center gap-2.5 shrink-0 cursor-pointer"
          >
            <span className="font-brand text-[11px] sm:text-[13px] font-medium tracking-[0.26em] text-[#4A423D] whitespace-nowrap">
              LE SALON BY DORIANA
            </span>
          </button>

          <nav className="hidden items-center gap-2 font-brand text-[10px] font-medium uppercase tracking-[0.18em] text-[#6C625B] lg:flex">
            {V5_TABS.map((tab) => {
              const isActive = activePage === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => navigateToPage(tab.id)}
                  className={`rounded-full px-3.5 py-1.5 whitespace-nowrap transition cursor-pointer ${
                    isActive
                      ? 'bg-[var(--rose-vivid)] font-semibold text-white'
                      : tab.id === 'equipe'
                        ? 'bg-[var(--bg-soft)] font-semibold text-[var(--rose-vivid)] hover:bg-[var(--rose-vivid)] hover:text-white'
                        : 'hover:bg-white hover:text-[#9C6B5E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
            <button
              type="button"
              onClick={onOpenTryOn}
              className="rounded-full px-3.5 py-1.5 hover:bg-white hover:text-[#9C6B5E] transition whitespace-nowrap cursor-pointer"
            >
              Miroir
            </button>
          </nav>

          <button
            onClick={() => onOpenBooking()}
            className="btn-couture inline-flex shrink-0 items-center gap-1.5 rounded-full bg-[#4A423D] px-4 py-2 font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
          >
            <span>Réserver</span>
            <ArrowUpRight className="h-3 w-3 text-[#E7C3B7]" />
          </button>
        </div>

        <nav className="no-scrollbar flex items-center gap-2 overflow-x-auto border-t border-[#C99384]/15 bg-[#FAF7F5]/95 px-4 py-2 lg:hidden">
          {V5_TABS.map((tab) => {
            const isActive = activePage === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => navigateToPage(tab.id)}
                className={`shrink-0 rounded-full px-3.5 py-1 font-brand text-[9px] uppercase tracking-[0.15em] whitespace-nowrap cursor-pointer ${
                  isActive
                    ? 'bg-[var(--rose-vivid)] font-semibold text-white'
                    : 'border border-[#C99384]/35 bg-white font-medium text-[#6C625B]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </nav>
      </header>

      {activePage !== 'accueil' ? (
        <main className="min-h-[82vh]">
          <div className="border-b border-[#C99384]/20 bg-white/80">
            <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-3 sm:px-8">
              <button
                type="button"
                onClick={() => navigateToPage('accueil')}
                className="inline-flex items-center gap-1.5 rounded-full border border-[#C99384]/40 bg-white px-4 py-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A423D] transition hover:border-[var(--rose-vivid)] hover:text-[var(--rose-vivid)] whitespace-nowrap cursor-pointer"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Retour à l’Accueil
              </button>
              <span className="font-brand text-[9px] uppercase tracking-[0.22em] text-[#8E837C] whitespace-nowrap">
                {V5_TABS.find((t) => t.id === activePage)?.label}
              </span>
            </div>
          </div>
          {activePage === 'equipe' && <DorianaTeamSection onOpenBooking={onOpenBooking} />}
          {activePage === 'videos' && (
            <InstagramReelShowcase onBookLook={(title) => onOpenBooking(title)} />
          )}
          {activePage === 'carte' && (
            <ServicesMenu onSelectService={(name) => onOpenBooking(name)} />
          )}
        </main>
      ) : (
        <>

      {/* 2. HERO — ORDERED, LUMINOUS, ZERO CLUTTER ON MOBILE & DESKTOP */}
      <section className="relative overflow-hidden bg-blush-marble marble-veins border-b border-[#C99384]/25">
        <div className="opacity-25 sm:opacity-75">
          <HeroCanvas3D />
        </div>

        <div className="relative z-10 mx-auto max-w-6xl px-4 py-10 sm:px-8 sm:py-20">
          <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
            {/* Editorial Copy Block */}
            <div className="min-w-0 lg:col-span-6 text-center lg:text-left">
              <div className="flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
                <div className="inline-flex items-center gap-2 rounded-full border border-[#C99384]/35 bg-white/80 px-3.5 py-1.5 backdrop-blur-md">
                  <Star className="h-3 w-3 fill-[#C99384] text-[#C99384]" />
                  <span className="font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] text-[#5C544E] whitespace-nowrap">
                    Baudour · {SALON_INFO.rating}/5 ({SALON_INFO.reviewCount} Avis)
                  </span>
                </div>
                <DorianaFounderMedallion
                  variant="pill"
                  onAction={() => navigateToPage('equipe')}
                />
              </div>

              {/* Strictly 1-line monumental headline + script signature */}
              <h1 className="mt-5 font-serif-editorial text-[clamp(2.1rem,8.4vw,4.35rem)] font-light leading-[1.06] tracking-[-0.01em] text-[#4A423D] whitespace-nowrap">
                Haute <span className="italic text-rosegold-metallic font-normal">Coiffure</span>
              </h1>
              <p className="mt-1 font-script text-[clamp(1.9rem,7vw,3.1rem)] leading-tight text-[#9C6B5E] whitespace-nowrap">
                Le Salon by Doriana
              </p>

              <p className="mx-auto mt-4 max-w-md text-xs sm:text-base leading-relaxed text-[#6C625B] lg:mx-0">
                Ombré lumineux, Balayage sur-mesure &amp; Lissage <strong>Ybera Paris</strong> dans un écrin doux et lumineux à Baudour.
              </p>

              {/* Clean Ordered Action Row */}
              <div className="mt-7 grid grid-cols-1 gap-2.5 sm:flex sm:flex-row sm:justify-center lg:justify-start">
                <button
                  onClick={() => onOpenBooking()}
                  className="btn-couture inline-flex items-center justify-center gap-2 rounded-full bg-[#4A423D] px-7 py-3.5 font-brand text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#E7C3B7]" />
                  <span>Prendre Rendez-vous</span>
                </button>

                <button
                  onClick={onOpenTryOn}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-[#C99384]/55 bg-white/85 px-6 py-3.5 font-brand text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A423D] backdrop-blur-md transition hover:bg-white whitespace-nowrap cursor-pointer"
                >
                  <Wand2 className="h-3.5 w-3.5 text-[#C99384]" />
                  <span>Miroir Virtuel</span>
                </button>
              </div>
            </div>

            {/* Clean Unobstructed 4K Portrait Frame (zero overlapping badges!) */}
            <div className="min-w-0 lg:col-span-6 flex justify-center lg:justify-end">
              <div className="w-full max-w-[440px] rounded-[28px] border-2 border-white/90 bg-white p-2 shadow-[0_30px_70px_-24px_rgba(116,78,68,0.28)]">
                <div className="relative aspect-[4/4.6] sm:aspect-[4/5] w-full overflow-hidden rounded-[22px] bg-[#F4E3E6]">
                  <img
                    src="images/hero-couture.jpg"
                    alt="Le Salon by Doriana — Haute Coiffure"
                    className="h-full w-full object-cover object-[33%_center]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#3A302C]/65 via-transparent to-transparent p-5 text-[#FAF7F5]">
                    <p className="font-brand text-[9px] uppercase tracking-[0.26em] text-[#F2D5CA] whitespace-nowrap">
                      Coiffure Femme &amp; Enfant · Sur RDV
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Clean 3-Metric Calm Trust Bar */}
          <div className="mt-8 sm:mt-14 grid grid-cols-3 divide-x divide-[#C99384]/25 rounded-2xl border border-white/85 bg-white/78 py-4 text-center backdrop-blur-md">
            <div className="px-2">
              <p className="font-serif-editorial text-xl sm:text-3xl font-medium text-[#4A423D] whitespace-nowrap">4,9 / 5</p>
              <p className="mt-0.5 font-brand text-[8px] sm:text-[9px] uppercase tracking-[0.16em] text-[#8E837C] whitespace-nowrap">
                72 Avis Salonkee
              </p>
            </div>
            <div className="px-2">
              <p className="font-serif-editorial text-xl sm:text-3xl font-medium text-[#4A423D] whitespace-nowrap">Ybera</p>
              <p className="mt-0.5 font-brand text-[8px] sm:text-[9px] uppercase tracking-[0.16em] text-[#8E837C] whitespace-nowrap">
                Lissage Paris
              </p>
            </div>
            <div className="px-2">
              <p className="font-serif-editorial text-xl sm:text-3xl font-medium text-[#4A423D] whitespace-nowrap">Gratuit</p>
              <p className="mt-0.5 font-brand text-[8px] sm:text-[9px] uppercase tracking-[0.16em] text-[#8E837C] whitespace-nowrap">
                Parking Privé
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. NOS SIGNATURES — SWIPE CAROUSEL ON MOBILE, 4-COL GRID ON DESKTOP */}
      <section id="v5-signatures" className="py-14 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E] whitespace-nowrap">
                Savoir-Faire 4K
              </p>
              <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.75rem,6vw,3.25rem)] font-light text-[#4A423D] whitespace-nowrap">
                Nos <span className="italic text-[#9C6B5E]">Signatures</span>
              </h2>
            </div>
            <span className="font-brand text-[9px] uppercase tracking-[0.2em] text-[#8E837C] whitespace-nowrap sm:hidden">
              Glisser →
            </span>
          </div>

          <div className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:overflow-visible lg:grid-cols-4">
            {LOOKBOOK_ITEMS.map((item) => (
              <article
                key={item.id}
                onClick={() => onOpenBooking(item.title)}
                className="group w-[76vw] max-w-[290px] shrink-0 snap-start overflow-hidden rounded-[22px] border border-[#C99384]/25 bg-white p-2 shadow-sm transition hover:border-[#C99384]/60 hover:shadow-lg sm:w-auto sm:max-w-none cursor-pointer"
              >
                <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[16px] bg-[#F4E3E6]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="px-2 pb-2 pt-3">
                  <p className="font-brand text-[8px] uppercase tracking-[0.24em] text-[#9C6B5E] whitespace-nowrap">
                    {item.category}
                  </p>
                  <h3 className="mt-1 font-serif-editorial text-xl font-medium text-[#4A423D] truncate">
                    {item.title}
                  </h3>
                  <div className="mt-2 flex items-center justify-between border-t border-[#C99384]/15 pt-2 text-xs">
                    <span className="font-medium text-[#6C625B] whitespace-nowrap">{item.priceHint}</span>
                    <span className="inline-flex items-center gap-0.5 font-brand text-[9px] uppercase tracking-[0.16em] text-[#9C6B5E] whitespace-nowrap">
                      Réserver <ChevronRight className="h-3 w-3" />
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3B. DORIANA & SON ÉQUIPE — VIDÉO DE PRÉSENTATION + PHOTO */}
      <DorianaTeamSection id="doriana-equipe" onOpenBooking={onOpenBooking} />

      {/* 3C. VIDÉO INSTAGRAM & VRAIES RÉALISATIONS */}
      <InstagramReelShowcase id="v5-video" onBookLook={(title) => onOpenBooking(title)} />

      {/* 4. LA CARTE DES SOINS — ULTRA-ORDONNÉE SUR MOBILE & DESKTOP */}
      <section id="v5-carte" className="border-y border-[#C99384]/20 bg-white py-14 sm:py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-8">
          <div className="text-center">
            <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E] whitespace-nowrap">
              Tarifs Officiels Salonkee
            </p>
            <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.75rem,6vw,3.25rem)] font-light text-[#4A423D] whitespace-nowrap">
              La Carte des <span className="italic text-[#9C6B5E]">Soins</span>
            </h2>
          </div>

          {/* Single-row swipeable category pills */}
          <div className="no-scrollbar mt-7 flex flex-nowrap gap-2 overflow-x-auto pb-2 sm:flex-wrap sm:justify-center sm:overflow-visible">
            {SERVICE_CATEGORIES.map((cat) => {
              const active = cat.id === activeCatId;
              return (
                <button
                  key={cat.id}
                  onClick={() => setActiveCatId(cat.id)}
                  className={`shrink-0 rounded-full px-4 py-2 font-brand text-[10px] font-medium uppercase tracking-[0.16em] whitespace-nowrap transition cursor-pointer ${
                    active
                      ? 'bg-[#4A423D] text-[#FAF7F5]'
                      : 'border border-[#C99384]/35 bg-[#FAF7F5] text-[#5C544E] hover:border-[#9C6B5E]'
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Clean Hairline List */}
          <div className="mt-7 divide-y divide-[#C99384]/20 rounded-[24px] border border-[#C99384]/25 bg-[#FAF7F5]/65 px-5 sm:px-8">
            {activeCategory.items.map((item) => (
              <div
                key={item.id}
                onClick={() => onOpenBooking(item.name)}
                className="group flex items-center justify-between gap-4 py-4 sm:py-5 cursor-pointer"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <h3 className="font-serif-editorial text-lg sm:text-2xl font-medium text-[#4A423D] group-hover:text-[#9C6B5E] transition truncate">
                      {item.name}
                    </h3>
                    {item.badge && (
                      <span className="hidden sm:inline-block shrink-0 rounded-full bg-[#F5E6E8] px-2.5 py-0.5 font-brand text-[8px] font-semibold uppercase tracking-[0.18em] text-[#9C6B5E]">
                        {item.badge}
                      </span>
                    )}
                  </div>
                  <p className="mt-0.5 text-xs text-[#7D726B] line-clamp-2">{item.description}</p>
                </div>

                <div className="flex shrink-0 items-center gap-3">
                  <div className="text-right">
                    {item.prefix && (
                      <span className="block font-brand text-[8px] uppercase tracking-[0.14em] text-[#8E837C] whitespace-nowrap">
                        {item.prefix}
                      </span>
                    )}
                    <span className="font-serif-editorial text-xl sm:text-2xl font-semibold text-[#4A423D] whitespace-nowrap">
                      {item.price}
                    </span>
                  </div>
                  <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[#C99384]/40 bg-white text-[#4A423D] transition group-hover:bg-[#4A423D] group-hover:text-white">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. MIROIR VIRTUEL & ATELIER 3D YBERA */}
      <section id="v5-miroir" className="bg-blush-marble marble-veins py-14 sm:py-24 border-b border-[#C99384]/20">
        <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-8">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            {/* Mirror Card */}
            <div className="min-w-0 lg:col-span-6 rounded-[28px] border border-white/85 bg-white/85 p-6 sm:p-8 backdrop-blur-md shadow-sm">
              <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E] whitespace-nowrap">
                <Wand2 className="h-3.5 w-3.5" />
                Exclusivité Digitale
              </p>
              <h2 className="mt-2 font-serif-editorial text-[clamp(1.75rem,6vw,3rem)] font-light text-[#4A423D] whitespace-nowrap">
                Miroir <span className="italic text-[#9C6B5E]">Virtuel</span>
              </h2>
              <p className="mt-3 text-xs sm:text-sm leading-relaxed text-[#6C625B]">
                Importez votre photo, faites un selfie ou utilisez nos modèles démo pour projeter en direct votre <strong>Ombré</strong>, <strong>Balayage</strong> ou <strong>Lissage Ybera Paris</strong> avec curseur Avant / Après.
              </p>

              <div className="mt-5 flex items-center gap-4">
                <img
                  src="images/demo-portrait.jpg"
                  alt="Aperçu Miroir Virtuel"
                  className="h-20 w-16 shrink-0 rounded-2xl border border-[#C99384]/35 object-cover"
                />
                <div className="space-y-1 text-xs text-[#6C625B]">
                  <p className="font-semibold text-[#4A423D]">6 Rituels · 6 Nuances · Avant / Après</p>
                  <p>100 % confidentiel sur votre téléphone.</p>
                </div>
              </div>

              <button
                onClick={onOpenTryOn}
                className="btn-couture mt-6 flex w-full items-center justify-center gap-2 rounded-full bg-[#4A423D] py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
              >
                <Sparkles className="h-3.5 w-3.5 text-[#E7C3B7]" />
                Ouvrir le Miroir Virtuel
              </button>
            </div>

            {/* Ybera Paris 3D Card */}
            <div className="min-w-0 lg:col-span-6 rounded-[28px] border border-white/85 bg-white/85 p-5 sm:p-6 backdrop-blur-md shadow-sm">
              <div className="flex items-center justify-between gap-2 pb-3">
                <div>
                  <p className="font-brand text-[9px] font-semibold uppercase tracking-[0.26em] text-[#9C6B5E] whitespace-nowrap">
                    Rituel Star · Dès 270 €
                  </p>
                  <h3 className="font-serif-editorial text-2xl sm:text-3xl font-light text-[#4A423D] whitespace-nowrap">
                    Lissage <span className="italic text-[#9C6B5E]">Ybera Paris</span>
                  </h3>
                </div>
                <button
                  onClick={() => setShow3DFlacon(!show3DFlacon)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#C99384]/45 bg-[#FAF7F5] px-3.5 py-1.5 font-brand text-[9px] uppercase tracking-[0.18em] text-[#4A423D] whitespace-nowrap cursor-pointer"
                >
                  <Box className="h-3 w-3 text-[#C99384]" />
                  {show3DFlacon ? 'Voir Photo 4K' : 'Flacon 3D'}
                </button>
              </div>

              {show3DFlacon ? (
                <Signature3DAtelier />
              ) : (
                <div className="overflow-hidden rounded-[20px]">
                  <img
                    src="images/ybera-ritual.jpg"
                    alt="Lissage Ybera Paris"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* 6. AVIS VÉRIFIÉS — SWIPEABLE MOBILE / GRID DESKTOP */}
      <section id="v5-avis" className="py-14 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E] whitespace-nowrap">
                69 Avis 5★ sur 72
              </p>
              <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.75rem,6vw,3.25rem)] font-light text-[#4A423D] whitespace-nowrap">
                Avis <span className="italic text-[#9C6B5E]">Vérifiés</span>
              </h2>
            </div>
            <span className="font-brand text-[9px] uppercase tracking-[0.2em] text-[#8E837C] whitespace-nowrap sm:hidden">
              Glisser →
            </span>
          </div>

          <div className="no-scrollbar mt-7 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible">
            {VERIFIED_REVIEWS.map((rev) => (
              <article
                key={rev.id}
                className="flex w-[82vw] max-w-[340px] shrink-0 snap-start flex-col justify-between rounded-[22px] border border-[#C99384]/25 bg-white p-6 md:w-auto md:max-w-none"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex gap-0.5 text-[#C99384]">
                      {[...Array(5)].map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-[#C99384]" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#8E837C] whitespace-nowrap">
                      <ShieldCheck className="h-3 w-3 text-[#C99384]" />
                      Salonkee
                    </span>
                  </div>
                  <p className="mt-4 text-xs sm:text-sm leading-relaxed text-[#5C544E]">
                    « {rev.quote} »
                  </p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#C99384]/15 pt-3 text-xs">
                  <span className="font-brand text-[10px] font-semibold uppercase tracking-[0.18em] text-[#4A423D]">
                    {rev.author}
                  </span>
                  <span className="text-[#8E837C]">{rev.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BON CADEAU & ACCÈS BAUDOUR */}
      <section id="v5-contact" className="border-t border-[#C99384]/20 bg-[#F7ECEE]/60 py-14 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="text-center mb-10">
            <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E] whitespace-nowrap">
              Rendez-vous &amp; Bons Cadeaux
            </p>
            <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.75rem,6vw,3.25rem)] font-light text-[#4A423D] whitespace-nowrap">
              Le Salon à <span className="italic text-[#9C6B5E]">Baudour</span>
            </h2>
          </div>

          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <GiftCard3D />
            </div>

            <div className="min-w-0 lg:col-span-6 rounded-[26px] border border-[#C99384]/30 bg-white p-6 sm:p-8 space-y-5">
              <div className="space-y-3.5 text-sm text-[#5C544E]">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#C99384]" />
                  <div>
                    <p className="font-medium text-[#4A423D]">{SALON_INFO.addressLine1}</p>
                    <p className="text-xs text-[#7D726B]">{SALON_INFO.addressLine2}</p>
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#C99384]" />
                  <a href={`tel:${SALON_INFO.phoneRaw}`} className="font-medium text-[#4A423D]">
                    {SALON_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-start gap-3">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#C99384]" />
                  <p className="text-xs sm:text-sm">Jeudi &amp; Vendredi 09:00–18:00 · Samedi 09:00–17:00</p>
                </div>
                <div className="flex items-center gap-3 text-xs text-[#7D726B]">
                  <Car className="h-4 w-4 shrink-0 text-[#C99384]" />
                  <span>Parking gratuit devant le salon</span>
                </div>
                <div className="flex items-center gap-3 text-xs text-[#7D726B]">
                  <Banknote className="h-4 w-4 shrink-0 text-[#C99384]" />
                  <span>Règlement espèces · Préavis 48h · TVA {SALON_INFO.vat}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-2">
                <button
                  onClick={() => onOpenBooking()}
                  className="btn-couture col-span-2 rounded-full bg-[#4A423D] py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
                >
                  Réserver sur Salonkee
                </button>
                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C99384]/45 py-2.5 font-brand text-[9px] uppercase tracking-[0.18em] text-[#4A423D] whitespace-nowrap"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#C99384]" />
                  Itinéraire
                </a>
                <a
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#C99384]/45 py-2.5 font-brand text-[9px] uppercase tracking-[0.18em] text-[#4A423D] whitespace-nowrap"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#C99384]" />
                  Instagram
                </a>
              </div>
            </div>
          </div>

          <p className="mt-10 text-center text-[11px] text-[#8E837C]">
            © {new Date().getFullYear()} {SALON_INFO.name} · <Gift className="inline h-3 w-3 text-[#C99384]" /> Bons cadeaux sur Salonkee
          </p>
        </div>
      </section>
        </>
      )}
    </div>
  );
};
