import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Car,
  Clock,
  Instagram,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Banknote,
} from 'lucide-react';
import { CrystalFacetCanvas3D } from '../components/CrystalFacetCanvas3D';
import { GiftCard3D } from '../components/GiftCard3D';
import { DorianaFounderMedallion } from '../components/DorianaFounderMedallion';
import { SALON_INFO, SERVICE_CATEGORIES, VERIFIED_REVIEWS } from '../data/salonData';

interface VersionProps {
  onOpenBooking: (service?: string) => void;
}

const SIGNATURES = [
  {
    code: '01',
    name: 'Ombré & Balayage Lumière',
    subtitle: 'Fondu haute précision sans démarcation',
    price: 'Dès 88 €',
    image: 'images/lookbook-ombre.jpg',
  },
  {
    code: '02',
    name: 'Lissage Ybera Paris',
    subtitle: 'Protocole miroir liquide & réparation profonde',
    price: 'Dès 270 €',
    image: 'images/ybera-ritual.jpg',
  },
  {
    code: '03',
    name: 'Chignon Haute Couture',
    subtitle: 'Mariages, cérémonies & attaches sculpturales',
    price: 'Dès 40 €',
    image: 'images/lookbook-chignon.jpg',
  },
  {
    code: '04',
    name: 'Spa & Gommage Capillaire',
    subtitle: 'Oxygénation du cuir chevelu & masques ciblés',
    price: 'Dès 25 €',
    image: 'images/lookbook-soin.jpg',
  },
];

/**
 * Version 4 — "Galerie Haute Joaillerie & Avant-Garde" (Mistretta Awwwards × Swiss Couture)
 * Architectural 50/50 split-screen hero with Three.js faceted rose-quartz prism &
 * brushed rose-gold gyro rings, real-time salon open/closed status badge, hover-to-reveal
 * interactive signature gallery, and fine-jewelry precision pricing ledger.
 */
export const Version4Joaillerie: React.FC<VersionProps> = ({ onOpenBooking }) => {
  const [activeSig, setActiveSig] = useState<number>(0);
  const [filterCat, setFilterCat] = useState<string>('all');

  // Compute live opening status according to Doriana's real schedule (Thu–Fri 9-18, Sat 9-17)
  const liveStatus = useMemo(() => {
    const now = new Date();
    const day = now.getDay(); // 0 Sun ... 4 Thu, 5 Fri, 6 Sat
    const hour = now.getHours() + now.getMinutes() / 60;
    const isOpen =
      ((day === 4 || day === 5) && hour >= 9 && hour < 18) ||
      (day === 6 && hour >= 9 && hour < 17);
    return isOpen
      ? { open: true, label: 'Ouvert aujourd’hui · Sur RDV' }
      : { open: false, label: 'Ouvert Jeu–Sam · Réservation 24h/24' };
  }, []);

  const visibleCategories =
    filterCat === 'all'
      ? SERVICE_CATEGORIES
      : SERVICE_CATEGORIES.filter((c) => c.id === filterCat);

  return (
    <div id="top" className="relative min-h-screen bg-[#FCF9F7] text-[#4A423D] pb-24">
      {/* Precision Architectural Top Bar */}
      <header className="sticky top-0 z-50 border-b border-[#C99384]/30 bg-[#FCF9F7]/92 backdrop-blur-xl">
        <div className="mx-auto flex max-w-[1440px] items-center justify-between px-4 py-3.5 lg:grid lg:grid-cols-3 lg:px-10">
          <div className="hidden items-center gap-3 lg:flex">
            <span
              className={`h-2 w-2 rounded-full ${
                liveStatus.open ? 'bg-emerald-500' : 'bg-[#C99384]'
              }`}
            />
            <span className="font-brand text-[10px] uppercase tracking-[0.22em] text-[#7D726B] whitespace-nowrap">
              {liveStatus.label}
            </span>
          </div>

          <a href="#top" className="text-left lg:text-center shrink-0">
            <span className="block font-brand text-[12px] sm:text-base font-medium tracking-[0.28em] text-[#4A423D] whitespace-nowrap">
              LE SALON
            </span>
            <span className="block font-brand text-[8px] sm:text-[9px] tracking-[0.34em] text-[#9C6B5E] whitespace-nowrap">
              — BY DORIANA —
            </span>
          </a>

          <div className="flex items-center justify-end gap-5">
            <nav className="hidden items-center gap-6 font-brand text-[10px] uppercase tracking-[0.22em] text-[#6C625B] xl:flex">
              <a href="#v4-signatures" className="hover:text-[#9C6B5E] whitespace-nowrap">Signatures</a>
              <a href="#v4-catalogue" className="hover:text-[#9C6B5E] whitespace-nowrap">Catalogue</a>
              <a href="#v4-salon" className="hover:text-[#9C6B5E] whitespace-nowrap">Atelier</a>
            </nav>
            <button
              onClick={() => onOpenBooking()}
              className="btn-couture inline-flex items-center gap-1.5 border border-[#4A423D] bg-[#4A423D] px-4 py-2 font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-[#FCF9F7] whitespace-nowrap cursor-pointer"
            >
              <span>Réserver</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E7C3B7]" />
            </button>
          </div>
        </div>
      </header>

      {/* 1. 50/50 ARCHITECTURAL SPLIT-SCREEN HERO + 3D ROSE-QUARTZ CRYSTAL PRISM */}
      <section className="grid border-b border-[#C99384]/30 lg:min-h-[calc(100vh-73px)] lg:grid-cols-12">
        {/* Left Half — Pure Blush Marble Typography Architecture */}
        <div className="min-w-0 bg-blush-marble marble-veins relative flex flex-col justify-between border-b border-[#C99384]/30 px-5 py-10 sm:px-12 lg:col-span-6 lg:border-b-0 lg:border-r lg:py-16">
          <div className="relative z-10 flex items-center justify-between font-brand text-[9px] sm:text-[10px] uppercase tracking-[0.24em] text-[#8E675C]">
            <span className="whitespace-nowrap">60 Rue Chêne Hayette</span>
            <span className="whitespace-nowrap">7331 Baudour</span>
          </div>

          <div className="relative z-10 my-8 sm:my-12">
            <div className="mb-4">
              <DorianaFounderMedallion variant="pill" />
            </div>
            <p className="font-script text-[clamp(1.75rem,6vw,2.6rem)] text-[#9C6B5E] whitespace-nowrap">
              Haute Coiffure Femme &amp; enfant
            </p>
            <h1 className="mt-2 font-serif-editorial text-[clamp(2rem,7.8vw,4.4rem)] font-light leading-[1.06] tracking-[-0.015em] text-[#4A423D] whitespace-nowrap">
              Précision <span className="italic text-rosegold-metallic">Joaillière</span>
            </h1>
            <p className="mt-4 max-w-md text-xs sm:text-base leading-relaxed text-[#6C625B]">
              Ombrés fondus au millimètre, lissage miroir <strong>Ybera Paris</strong> et écoute sincère sur rendez-vous.
            </p>

            <div className="mt-7 flex flex-col sm:flex-row gap-3">
              <button
                onClick={() => onOpenBooking()}
                className="btn-couture inline-flex items-center justify-center gap-2.5 bg-[#4A423D] px-7 py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-[#FCF9F7] whitespace-nowrap cursor-pointer"
              >
                <Calendar className="h-3.5 w-3.5 text-[#E7C3B7]" />
                Réserver sur Salonkee
              </button>
              <a
                href="#v4-catalogue"
                className="inline-flex items-center justify-center gap-2 border border-[#4A423D]/30 bg-white/70 px-6 py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A423D] whitespace-nowrap transition hover:border-[#4A423D] hover:bg-white"
              >
                Voir le Catalogue
              </a>
            </div>
          </div>

          <div className="relative z-10 grid grid-cols-3 border-t border-[#C99384]/35 pt-5 text-center sm:text-left">
            <div>
              <p className="font-serif-editorial text-2xl sm:text-3xl text-[#4A423D] whitespace-nowrap">4,9★</p>
              <p className="font-brand text-[8px] sm:text-[9px] uppercase tracking-[0.16em] text-[#8E675C] whitespace-nowrap">72 Avis</p>
            </div>
            <div>
              <p className="font-serif-editorial text-2xl sm:text-3xl text-[#4A423D] whitespace-nowrap">Ybera</p>
              <p className="font-brand text-[8px] sm:text-[9px] uppercase tracking-[0.16em] text-[#8E675C] whitespace-nowrap">Lissage Paris</p>
            </div>
            <div>
              <p className="font-serif-editorial text-2xl sm:text-3xl text-[#4A423D] whitespace-nowrap">Gratuit</p>
              <p className="font-brand text-[8px] sm:text-[9px] uppercase tracking-[0.16em] text-[#8E675C] whitespace-nowrap">Parking Privé</p>
            </div>
          </div>
        </div>

        {/* Right Half — Interactive 3D Crystal Prism + 4K Backdrop */}
        <div className="min-w-0 relative flex flex-col justify-between overflow-hidden bg-[#F9F3F1] lg:col-span-6">
          {/* Subtle Architectural Grid Lines */}
          <div
            className="pointer-events-none absolute inset-0 opacity-30"
            style={{
              backgroundImage:
                'linear-gradient(to right, rgba(201,147,132,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(201,147,132,0.22) 1px, transparent 1px)',
              backgroundSize: '72px 72px',
            }}
          />

          {/* Centered Three.js 3D Faceted Rose Quartz Prism + Gyro Rings */}
          <div className="relative z-10 flex flex-1 items-center justify-center min-h-[420px]">
            <div className="h-[430px] w-full max-w-[520px] sm:h-[520px]">
              <CrystalFacetCanvas3D />
            </div>

            {/* Subtle Corner Editorial Miniature */}
            <div className="hidden sm:block absolute right-7 top-7 w-36 border border-white bg-white p-1.5 shadow-xl">
              <img
                src="images/hero-couture.jpg"
                alt="Portrait Doriana"
                className="aspect-[3/4] w-full object-cover object-[33%_center]"
              />
              <p className="mt-1.5 text-center font-brand text-[8px] uppercase tracking-[0.24em] text-[#8E837C]">
                Éclat 4K
              </p>
            </div>
          </div>

          {/* Bottom Strip */}
          <div className="relative z-10 flex items-center justify-between border-t border-[#C99384]/25 bg-white/80 px-7 py-4 backdrop-blur-md">
            <span className="inline-flex items-center gap-2 font-brand text-[10px] uppercase tracking-[0.26em] text-[#9C6B5E]">
              <Sparkles className="h-3.5 w-3.5" />
              Prisme Quartz Rose 3D · Temps Réel
            </span>
            <a
              href="#v4-signatures"
              className="font-brand text-[10px] uppercase tracking-[0.22em] text-[#4A423D] hover:text-[#9C6B5E]"
            >
              Explorer ↓
            </a>
          </div>
        </div>
      </section>

      {/* 2. HOVER-TO-REVEAL INTERACTIVE SIGNATURES GALLERY (AWWWARDS STYLE) */}
      <section id="v4-signatures" className="border-b border-[#C99384]/25 py-24 sm:py-32">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="mb-14 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9C6B5E]">
                Galerie Interactive
              </p>
              <h2 className="mt-3 font-serif-editorial text-4xl sm:text-6xl font-light">
                Quatre <span className="italic text-[#9C6B5E]">Signatures</span> de la Maison
              </h2>
            </div>
            <p className="max-w-sm text-xs sm:text-sm text-[#7D726B]">
              Survolez ou touchez une signature pour dévoiler son shooting éditorial 4K.
            </p>
          </div>

          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Left Interactive List */}
            <div className="min-w-0 lg:col-span-7 divide-y divide-[#C99384]/30 border-y border-[#C99384]/30">
              {SIGNATURES.map((sig, idx) => {
                const isActive = idx === activeSig;
                return (
                  <div
                    key={sig.code}
                    onMouseEnter={() => setActiveSig(idx)}
                    onClick={() => setActiveSig(idx)}
                    className={`group flex flex-col justify-between gap-4 py-7 transition-all sm:flex-row sm:items-center cursor-pointer ${
                      isActive ? 'bg-[#F7ECEE]/70 px-5' : 'px-2 hover:bg-[#FAF5F4]'
                    }`}
                  >
                    <div className="flex items-baseline gap-5">
                      <span className="font-serif-editorial text-2xl italic text-[#C99384]">
                        {sig.code}
                      </span>
                      <div>
                        <h3 className="font-serif-editorial text-3xl sm:text-4xl font-light text-[#4A423D] group-hover:text-[#9C6B5E] transition">
                          {sig.name}
                        </h3>
                        <p className="mt-1 text-xs sm:text-sm text-[#7D726B]">{sig.subtitle}</p>
                      </div>
                    </div>

                    <div className="flex items-center gap-5 pl-11 sm:pl-0">
                      <span className="font-brand text-xs font-medium tracking-[0.18em] text-[#4A423D]">
                        {sig.price}
                      </span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          onOpenBooking(sig.name);
                        }}
                        className="inline-flex h-10 w-10 items-center justify-center border border-[#C99384]/50 bg-white text-[#4A423D] transition hover:border-[#4A423D] hover:bg-[#4A423D] hover:text-white cursor-pointer"
                        aria-label={`Réserver ${sig.name}`}
                      >
                        <ArrowUpRight className="h-4 w-4" />
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Right Framed 4K Live Viewport */}
            <div className="min-w-0 lg:col-span-5">
              <div className="relative border border-[#C99384]/35 bg-white p-3 shadow-[0_32px_80px_-28px_rgba(92,68,62,0.28)]">
                <div className="relative aspect-[4/5] w-full overflow-hidden bg-[#F5E6E8]">
                  <img
                    key={SIGNATURES[activeSig].image}
                    src={SIGNATURES[activeSig].image}
                    alt={SIGNATURES[activeSig].name}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#3B302C]/65 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 flex items-end justify-between text-white">
                    <div>
                      <p className="font-brand text-[9px] uppercase tracking-[0.3em] text-[#F2D5CA]">
                        Signature N°{SIGNATURES[activeSig].code}
                      </p>
                      <p className="mt-1 font-serif-editorial text-3xl font-light">
                        {SIGNATURES[activeSig].name}
                      </p>
                    </div>
                    <span className="border border-white/40 px-3 py-1 font-brand text-[10px] tracking-[0.2em]">
                      {SIGNATURES[activeSig].price}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. ARCHITECTURAL FINE-JEWELRY PRICING CATALOGUE */}
      <section id="v4-catalogue" className="bg-[#FAF5F4] border-b border-[#C99384]/25 py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
            <div>
              <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9C6B5E]">
                Catalogue Officiel
              </p>
              <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl font-light">
                Tarifs &amp; <span className="italic text-[#9C6B5E]">Prestations</span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => setFilterCat('all')}
                className={`px-4 py-2 font-brand text-[10px] uppercase tracking-[0.2em] transition cursor-pointer ${
                  filterCat === 'all'
                    ? 'bg-[#4A423D] text-white'
                    : 'border border-[#C99384]/35 bg-white text-[#6C625B] hover:border-[#4A423D]'
                }`}
              >
                Tout voir
              </button>
              {SERVICE_CATEGORIES.map((c) => (
                <button
                  key={c.id}
                  onClick={() => setFilterCat(c.id)}
                  className={`px-4 py-2 font-brand text-[10px] uppercase tracking-[0.2em] transition cursor-pointer ${
                    filterCat === c.id
                      ? 'bg-[#4A423D] text-white'
                      : 'border border-[#C99384]/35 bg-white text-[#6C625B] hover:border-[#4A423D]'
                  }`}
                >
                  {c.label}
                </button>
              ))}
            </div>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2">
            {visibleCategories.map((cat) => (
              <div key={cat.id} className="border border-[#C99384]/30 bg-white p-7">
                <div className="flex items-center justify-between border-b border-[#C99384]/30 pb-4">
                  <h3 className="font-serif-editorial text-3xl font-light text-[#4A423D]">{cat.label}</h3>
                  <span className="font-brand text-[9px] uppercase tracking-[0.24em] text-[#9C6B5E]">
                    Salonkee
                  </span>
                </div>
                <div className="mt-4 divide-y divide-[#C99384]/15">
                  {cat.items.map((item) => (
                    <div key={item.id} className="flex items-center justify-between gap-4 py-3.5">
                      <div>
                        <p className="font-medium text-sm text-[#4A423D]">{item.name}</p>
                        <p className="text-xs text-[#8E837C]">{item.description}</p>
                      </div>
                      <div className="flex shrink-0 items-center gap-3">
                        <span className="font-serif-editorial text-2xl text-[#4A423D]">
                          {item.prefix ? <span className="text-[11px] font-sans text-[#8E837C] mr-1">dès</span> : null}
                          {item.price}
                        </span>
                        <button
                          onClick={() => onOpenBooking(item.name)}
                          className="border border-[#C99384]/45 px-3 py-1.5 font-brand text-[9px] uppercase tracking-[0.18em] text-[#4A423D] hover:bg-[#4A423D] hover:text-white transition cursor-pointer"
                        >
                          RDV
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. ATELIER ARCHITECTURAL, AVIS 4,9★ & BON CADEAU */}
      <section id="v4-salon" className="py-24">
        <div className="mx-auto max-w-[1440px] px-5 lg:px-10">
          {/* Reviews 4-column Architectural Strip */}
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {VERIFIED_REVIEWS.map((r) => (
              <div key={r.id} className="border border-[#C99384]/30 bg-white p-6 flex flex-col justify-between">
                <div>
                  <div className="flex gap-0.5 text-[#C99384]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-3.5 w-3.5 fill-[#C99384]" />
                    ))}
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-[#5C544E]">« {r.quote} »</p>
                </div>
                <div className="mt-5 flex items-center justify-between border-t border-[#C99384]/20 pt-3 font-brand text-[10px] uppercase tracking-[0.2em]">
                  <span className="text-[#4A423D] font-semibold">{r.author}</span>
                  <span className="text-[#9C6B5E]">{r.date}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Gift Card + Precision Info Block */}
          <div className="mt-16 grid items-center gap-10 border border-[#C99384]/35 bg-blush-marble marble-veins p-7 sm:p-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <GiftCard3D />
            </div>

            <div className="min-w-0 lg:col-span-6 bg-white/90 border border-white p-8 space-y-6">
              <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.32em] text-[#9C6B5E]">
                Le Salon by Doriana · Accès &amp; Infos
              </p>
              <h3 className="font-serif-editorial text-4xl font-light text-[#4A423D]">
                Rue Chêne Hayette 60, <span className="italic">7331 Baudour</span>
              </h3>

              <div className="grid gap-4 sm:grid-cols-2 text-xs text-[#6C625B]">
                <div className="flex items-start gap-2.5">
                  <Clock className="h-4 w-4 text-[#C99384] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#4A423D]">Jeu–Ven : 09:00–18:00</p>
                    <p>Samedi : 09:00–17:00</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-[#C99384] shrink-0" />
                  <div>
                    <p className="font-semibold text-[#4A423D]">{SALON_INFO.phoneDisplay}</p>
                    <p>TVA {SALON_INFO.vat}</p>
                  </div>
                </div>
                <div className="flex items-start gap-2.5">
                  <Car className="h-4 w-4 text-[#C99384] shrink-0" />
                  <p>Parking gratuit juste devant le salon</p>
                </div>
                <div className="flex items-start gap-2.5">
                  <Banknote className="h-4 w-4 text-[#C99384] shrink-0" />
                  <p>Espèces uniquement · Préavis 48h</p>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <button
                  onClick={() => onOpenBooking()}
                  className="btn-couture flex-1 bg-[#4A423D] px-6 py-4 font-brand text-[10px] font-medium uppercase tracking-[0.24em] text-white cursor-pointer"
                >
                  Réserver sur Salonkee
                </button>
                <a
                  href={SALON_INFO.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#4A423D]/25 bg-white px-5 py-4 font-brand text-[10px] uppercase tracking-[0.2em] text-[#4A423D] hover:border-[#4A423D]"
                >
                  <Instagram className="h-3.5 w-3.5 text-[#C99384]" />
                  Instagram
                </a>
                <a
                  href={SALON_INFO.mapsUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-[#4A423D]/25 bg-white px-5 py-4 font-brand text-[10px] uppercase tracking-[0.2em] text-[#4A423D] hover:border-[#4A423D]"
                >
                  <MapPin className="h-3.5 w-3.5 text-[#C99384]" />
                  Maps
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
