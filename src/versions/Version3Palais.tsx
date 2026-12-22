import React, { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Car,
  Check,
  ChevronDown,
  Clock,
  Gift,
  Heart,
  Instagram,
  MapPin,
  Phone,
  Sparkles,
  Star,
  Wand2,
} from 'lucide-react';
import { QuartzOrbsCanvas3D } from '../components/QuartzOrbsCanvas3D';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { GiftCard3D } from '../components/GiftCard3D';
import { DorianaFounderMedallion } from '../components/DorianaFounderMedallion';
import { SALON_INFO, SERVICE_CATEGORIES, VERIFIED_REVIEWS } from '../data/salonData';

interface VersionProps {
  onOpenBooking: (service?: string) => void;
}

type GoalKey = 'lumiere' | 'ybera' | 'coupe' | 'chignon' | 'soin';
type LengthKey = 'courts' | 'milongs' | 'longs';

const DIAGNOSTIC_RESULTS: Record<
  GoalKey,
  {
    title: string;
    serviceName: string;
    price: string;
    image: string;
    why: string;
    tip: string;
  }
> = {
  lumiere: {
    title: 'Rituel Ombré & Balayage Lumière',
    serviceName: 'Ombré Couture / Balayage + Coulage + Brushing',
    price: 'À partir de 88 € — 135 €',
    image: 'images/lookbook-ombre.jpg',
    why: 'Un éclaircissement fondu sans démarcation qui illumine votre visage tout en préservant une repousse douce et naturelle.',
    tip: 'Ajoutez un masque spécifique (10 €) pour sceller les écailles et prolonger l’effet gloss.',
  },
  ybera: {
    title: 'Protocole Lissage Ybera Paris',
    serviceName: 'Lissage Ybera Paris + Brushing',
    price: 'À partir de 270 €',
    image: 'images/ybera-ritual.jpg',
    why: 'La discipline suprême : zéro frisottis, une brillance miroir liquide et une fibre nourrie pendant plusieurs mois.',
    tip: 'Idéal avant les vacances ou pour diviser par deux votre temps de coiffage chaque matin.',
  },
  coupe: {
    title: 'Coupe Architecturale & Brushing Signature',
    serviceName: 'Coupe + Brushing',
    price: 'À partir de 30 €',
    image: 'images/hero-couture.jpg',
    why: 'Une ligne pensée pour votre morphologie et votre texture naturelle, terminée par un brushing souple ou un wavy (+10 €).',
    tip: 'Disponible également pour vos enfants jusqu’à 12 ans dès 15 €.',
  },
  chignon: {
    title: 'Attache & Chignon Haute Couture',
    serviceName: 'Chignon Couture',
    price: 'À partir de 40 €',
    image: 'images/lookbook-chignon.jpg',
    why: 'Mariage, cérémonie ou soirée : un chignon bas sculptural ou bohème chic travaillé mèche par mèche pour une tenue parfaite.',
    tip: 'Pensez à réserver votre créneau Jeudi, Vendredi ou Samedi suffisamment à l’avance.',
  },
  soin: {
    title: 'Spa Capillaire Gommage & Nutrition',
    serviceName: 'Gommage cuir chevelu + Masque spécifique',
    price: 'À partir de 25 €',
    image: 'images/lookbook-soin.jpg',
    why: 'Un véritable rituel bien-être pour détoxifier le cuir chevelu, oxygéner les racines et redonner soyeux et légèreté.',
    tip: 'Parfait en duo avec un brushing signature (18 €) pour ressortir rayonnante.',
  },
};

/**
 * Version 3 — "Palais Sensoriel 3D & Diagnostic" (Gisou × Maison Eduardo Sánchez)
 * Symmetrical feminine boudoir hero with Three.js floating rose-quartz crystal orbs,
 * 3-arch 4K triptych, interactive 30-second Hair Diagnostic simulator, 2026 Luxury
 * Bento Grid, and clean interactive price accordion.
 */
export const Version3Palais: React.FC<VersionProps> = ({ onOpenBooking }) => {
  const [goal, setGoal] = useState<GoalKey>('lumiere');
  const [length, setLength] = useState<LengthKey>('milongs');
  const [openCat, setOpenCat] = useState<string>('coloration');

  const reco = DIAGNOSTIC_RESULTS[goal];

  return (
    <div id="top" className="relative min-h-screen bg-[#FAF7F5] text-[#4A423D] pb-24">
      {/* Centered Floating Pill Navigation */}
      <header className="sticky top-0 z-50 px-4 py-4">
        <div className="mx-auto flex max-w-6xl items-center justify-between rounded-full border border-[#C99384]/35 bg-white/80 px-5 py-3 shadow-[0_14px_40px_-18px_rgba(145,98,86,0.22)] backdrop-blur-xl sm:px-8">
          <a href="#top" className="flex items-center gap-3">
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-blush-marble border border-[#C99384]/40 font-serif-editorial text-base italic text-[#9C6B5E]">
              D
            </span>
            <div className="leading-none">
              <span className="block font-brand text-xs sm:text-sm font-medium tracking-[0.26em] text-[#4A423D]">
                LE SALON BY DORIANA
              </span>
              <span className="mt-0.5 block text-[9px] tracking-[0.22em] uppercase text-[#9C6B5E]">
                Baudour · 4,9★ Salonkee
              </span>
            </div>
          </a>

          <nav className="hidden items-center gap-6 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-[#6C625B] lg:flex">
            <a href="#v3-diagnostic" className="hover:text-[#9C6B5E] transition">Diagnostic</a>
            <a href="#v3-bento" className="hover:text-[#9C6B5E] transition">Univers</a>
            <a href="#v3-tarifs" className="hover:text-[#9C6B5E] transition">Tarifs</a>
            <a href="#v3-visite" className="hover:text-[#9C6B5E] transition">Accès</a>
          </nav>

          <button
            onClick={() => onOpenBooking()}
            className="btn-couture inline-flex items-center gap-2 rounded-full bg-rosegold-metallic px-5 py-2.5 font-brand text-[10px] font-semibold uppercase tracking-[0.2em] text-[#3A2D28] cursor-pointer"
          >
            <Calendar className="h-3.5 w-3.5" />
            <span>Réserver</span>
          </button>
        </div>
      </header>

      {/* 1. SYMMETRICAL BOUDOIR HERO + 3D ROSE QUARTZ ORBS + 3-ARCH 4K TRIPTYCH */}
      <section className="relative overflow-hidden bg-blush-marble marble-veins pt-10 pb-24 sm:pt-14 sm:pb-28">
        <QuartzOrbsCanvas3D />

        <div className="relative z-10 mx-auto max-w-7xl px-4 text-center sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/90 bg-white/80 px-3.5 py-1.5 backdrop-blur-md shadow-sm">
              <Sparkles className="h-3.5 w-3.5 text-[#C99384]" />
              <span className="font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] text-[#6C625B] whitespace-nowrap">
                Boudoir Femme &amp; Enfant · Baudour
              </span>
            </div>
            <DorianaFounderMedallion variant="pill" />
          </div>

          <h1 className="mx-auto mt-5 font-serif-editorial text-[clamp(2rem,7.8vw,4.6rem)] font-light leading-[1.04] text-[#4A423D] whitespace-nowrap">
            Beauté <span className="italic text-rosegold-metallic">Capillaire</span>
          </h1>
          <p className="mt-1.5 font-script text-[clamp(1.8rem,6.5vw,3rem)] text-[#9C6B5E] whitespace-nowrap">
            Le Salon by Doriana
          </p>
          <p className="mx-auto mt-3 max-w-xl text-xs sm:text-base leading-relaxed text-[#6C625B]">
            Ombrés sur-mesure, Lissage Ybera Paris &amp; chignons couture — plébiscité <strong>4,9/5 sur 72 avis vérifiés</strong>.
          </p>

          <div className="mt-7 flex flex-col sm:flex-row items-center justify-center gap-3">
            <a
              href="#v3-diagnostic"
              className="btn-couture inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#4A423D] px-7 py-3.5 font-brand text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#FAF7F5] whitespace-nowrap"
            >
              <Wand2 className="h-4 w-4 text-[#E7C3B7]" />
              Diagnostic 30 secondes
            </a>
            <button
              onClick={() => onOpenBooking()}
              className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#C99384]/55 bg-white/85 px-7 py-3.5 font-brand text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A423D] backdrop-blur-md transition hover:bg-white whitespace-nowrap cursor-pointer"
            >
              Réserver sur Salonkee
              <ArrowUpRight className="h-4 w-4 text-[#C99384]" />
            </button>
          </div>

          {/* 3-Arch 4K Couture Triptych — swipe carousel on mobile, 3-col on desktop */}
          <div className="no-scrollbar mx-auto mt-10 sm:mt-14 flex max-w-5xl snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-3 sm:items-end sm:gap-6 sm:overflow-visible">
            <Tilt3DCard maxTilt={8} className="w-[72vw] max-w-[270px] shrink-0 snap-center sm:w-auto sm:max-w-none rounded-t-[180px] rounded-b-[28px] border-2 border-white/85 bg-white p-2 shadow-xl sm:mb-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[172px] rounded-b-[22px]">
                <img src="images/lookbook-ombre.jpg" alt="Ombré Lumière" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B322E]/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-left text-white">
                  <p className="font-brand text-[9px] uppercase tracking-[0.24em] text-[#F2D5CA] whitespace-nowrap">Dès 90 €</p>
                  <p className="font-serif-editorial text-2xl font-light whitespace-nowrap">Ombré Couture</p>
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard maxTilt={8} className="w-[72vw] max-w-[270px] shrink-0 snap-center sm:w-auto sm:max-w-none rounded-t-[200px] rounded-b-[28px] border-2 border-white bg-white p-2.5 shadow-[0_36px_80px_-24px_rgba(145,98,86,0.38)]">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[190px] rounded-b-[22px]">
                <img src="images/ybera-ritual.jpg" alt="Lissage Ybera Paris" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B322E]/65 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-left text-white">
                  <p className="font-brand text-[9px] uppercase tracking-[0.24em] text-[#F2D5CA] whitespace-nowrap">Dès 270 €</p>
                  <p className="font-serif-editorial text-2xl sm:text-3xl font-light whitespace-nowrap">Ybera Paris</p>
                </div>
              </div>
            </Tilt3DCard>

            <Tilt3DCard maxTilt={8} className="w-[72vw] max-w-[270px] shrink-0 snap-center sm:w-auto sm:max-w-none rounded-t-[180px] rounded-b-[28px] border-2 border-white/85 bg-white p-2 shadow-xl sm:mb-4">
              <div className="relative aspect-[3/4] overflow-hidden rounded-t-[172px] rounded-b-[22px]">
                <img src="images/lookbook-chignon.jpg" alt="Chignons Couture" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B322E]/65 via-transparent to-transparent" />
                <div className="absolute bottom-4 left-4 right-4 text-left text-white">
                  <p className="font-brand text-[9px] uppercase tracking-[0.24em] text-[#F2D5CA] whitespace-nowrap">Dès 40 €</p>
                  <p className="font-serif-editorial text-2xl font-light whitespace-nowrap">Chignons</p>
                </div>
              </div>
            </Tilt3DCard>
          </div>
        </div>
      </section>

      {/* 2. DIAGNOSTIC CAPILLAIRE INTERACTIF SUR-MESURE */}
      <section id="v3-diagnostic" className="py-24 sm:py-32">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9C6B5E]">
              Conseil Personnalisé Instantané
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-light">
              Trouvez Votre <span className="italic text-[#9C6B5E]">Rituel Idéal</span>
            </h2>
          </div>

          <div className="mt-12 grid gap-8 rounded-[32px] border border-[#C99384]/35 bg-white p-6 shadow-[0_30px_80px_-30px_rgba(120,84,74,0.22)] sm:p-10 lg:grid-cols-12">
            {/* Interactive Controls */}
            <div className="min-w-0 lg:col-span-7 space-y-8">
              <div>
                <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9C6B5E]">
                  Étape 01 · Quelle est votre envie du moment ?
                </p>
                <div className="mt-3.5 grid gap-2.5 sm:grid-cols-2">
                  {(
                    [
                      { key: 'lumiere', label: 'Illuminer · Ombré / Balayage' },
                      { key: 'ybera', label: 'Lisser & Réparer · Ybera Paris' },
                      { key: 'coupe', label: 'Sublimer · Coupe & Brushing' },
                      { key: 'chignon', label: 'Événement · Chignon Couture' },
                      { key: 'soin', label: 'Détox & Nutrition · Spa Capillaire' },
                    ] as const
                  ).map((opt) => (
                    <button
                      key={opt.key}
                      onClick={() => setGoal(opt.key)}
                      className={`flex items-center justify-between rounded-2xl border px-4 py-3.5 text-left text-xs sm:text-sm font-medium transition cursor-pointer ${
                        goal === opt.key
                          ? 'border-[#4A423D] bg-[#4A423D] text-[#FAF7F5] shadow-md'
                          : 'border-[#C99384]/30 bg-[#FAF7F5] text-[#4A423D] hover:border-[#9C6B5E]'
                      }`}
                    >
                      <span>{opt.label}</span>
                      {goal === opt.key && <Check className="h-4 w-4 text-[#E7C3B7]" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9C6B5E]">
                  Étape 02 · Votre longueur de cheveux
                </p>
                <div className="mt-3.5 grid grid-cols-3 gap-2.5">
                  {(
                    [
                      { key: 'courts', label: 'Courts' },
                      { key: 'milongs', label: 'Mi-longs' },
                      { key: 'longs', label: 'Longs / Épais' },
                    ] as const
                  ).map((len) => (
                    <button
                      key={len.key}
                      onClick={() => setLength(len.key)}
                      className={`rounded-2xl border py-3 text-xs sm:text-sm font-medium transition cursor-pointer ${
                        length === len.key
                          ? 'border-[#C99384] bg-[#F5E6E8] text-[#4A423D]'
                          : 'border-[#C99384]/25 bg-white text-[#6C625B] hover:border-[#C99384]'
                      }`}
                    >
                      {len.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* Recommendation Detail Box */}
              <div className="rounded-2xl border border-[#C99384]/30 bg-[#FAF7F5] p-5 space-y-2.5">
                <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.24em] text-[#9C6B5E]">
                  Recommandation de Doriana · Cheveux {length === 'courts' ? 'Courts' : length === 'milongs' ? 'Mi-longs' : 'Longs'}
                </p>
                <h3 className="font-serif-editorial text-3xl text-[#4A423D]">{reco.title}</h3>
                <p className="text-sm leading-relaxed text-[#6C625B]">{reco.why}</p>
                <p className="text-xs italic text-[#9C6B5E]">✨ Conseil atelier : {reco.tip}</p>
              </div>
            </div>

            {/* Live Recommendation Card */}
            <div className="min-w-0 lg:col-span-5 flex flex-col justify-between overflow-hidden rounded-[24px] bg-blush-marble marble-veins border border-[#C99384]/35 p-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-[18px] bg-white">
                <img
                  key={reco.image}
                  src={reco.image}
                  alt={reco.title}
                  className={`h-full w-full object-cover ${
                    reco.image.includes('hero-couture') ? 'object-[33%_center]' : 'object-center'
                  }`}
                />
              </div>

              <div className="mt-5 space-y-4">
                <div className="flex items-end justify-between">
                  <div>
                    <p className="font-brand text-[9px] uppercase tracking-[0.22em] text-[#8E675C]">
                      Tarif Salonkee
                    </p>
                    <p className="font-serif-editorial text-3xl font-medium text-[#4A423D]">
                      {reco.price}
                    </p>
                  </div>
                  <span className="rounded-full bg-white/80 px-3 py-1 text-[10px] font-medium text-[#6C625B]">
                    Sur RDV
                  </span>
                </div>

                <button
                  onClick={() => onOpenBooking(reco.serviceName)}
                  className="btn-couture flex w-full items-center justify-center gap-2 rounded-full bg-[#4A423D] py-4 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5] cursor-pointer"
                >
                  Réserver mon Rituel Conseillé
                  <ArrowUpRight className="h-4 w-4 text-[#E7C3B7]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. BENTO GRID LUXE 2026 */}
      <section id="v3-bento" className="bg-[#F7ECEE]/65 border-y border-[#C99384]/25 py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-12 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9C6B5E]">
                L’Expérience Doriana en un Coup d’Œil
              </p>
              <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl font-light">
                L’Univers <span className="italic text-[#9C6B5E]">du Salon</span>
              </h2>
            </div>
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-white px-5 py-2.5 font-brand text-[10px] uppercase tracking-[0.2em] text-[#4A423D] border border-[#C99384]/35 hover:border-[#4A423D]"
            >
              <Instagram className="h-3.5 w-3.5 text-[#C99384]" />
              {SALON_INFO.instagramHandle}
            </a>
          </div>

          <div className="grid gap-5 md:grid-cols-12">
            {/* Large Salon Photo Tile */}
            <div className="md:col-span-7 overflow-hidden rounded-[28px] border border-white bg-white p-2.5 shadow-lg">
              <div className="relative h-full min-h-[300px] overflow-hidden rounded-[22px]">
                <img src="images/real/real-1.jpg" alt="Intérieur réel de Le Salon by Doriana" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B322E]/65 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white">
                  <p className="font-brand text-[9px] uppercase tracking-[0.28em] text-[#F2D5CA]">Baudour · Saint-Ghislain</p>
                  <h3 className="mt-1 font-serif-editorial text-3xl font-light">Un cocon lumineux pensé pour vous chouchouter</h3>
                </div>
              </div>
            </div>

            {/* 4.9 Rating + Verified Review Tile */}
            <div className="md:col-span-5 flex flex-col justify-between rounded-[28px] border border-[#C99384]/35 bg-white p-7 shadow-lg">
              <div>
                <div className="flex items-center justify-between">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F7EAEC] px-3 py-1 font-brand text-[9px] font-semibold uppercase tracking-[0.2em] text-[#9C6B5E]">
                    <Heart className="h-3 w-3 fill-[#C99384] text-[#C99384]" />
                    Salonkee Vérifié
                  </span>
                  <div className="flex gap-0.5 text-[#C99384]">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="h-4 w-4 fill-[#C99384]" />
                    ))}
                  </div>
                </div>
                <p className="mt-5 font-serif-editorial text-6xl font-light text-[#4A423D]">
                  4,9<span className="text-2xl text-[#C99384]"> / 5</span>
                </p>
                <p className="text-xs uppercase tracking-[0.2em] text-[#8E837C]">
                  {SALON_INFO.fiveStarCount} avis 5 étoiles sur {SALON_INFO.reviewCount}
                </p>
                <p className="mt-5 font-serif-editorial text-xl italic text-[#5C544E] leading-snug">
                  « {VERIFIED_REVIEWS[0].quote.slice(0, 170)}... »
                </p>
              </div>
              <p className="mt-4 font-brand text-[10px] uppercase tracking-[0.22em] text-[#9C6B5E]">
                — {VERIFIED_REVIEWS[0].author} · Cliente fidèle
              </p>
            </div>

            {/* Parking + Practicals Tile */}
            <div className="md:col-span-4 rounded-[28px] border border-[#C99384]/30 bg-blush-marble marble-veins p-7 flex flex-col justify-between">
              <div>
                <Car className="h-7 w-7 text-[#9C6B5E]" />
                <h3 className="mt-4 font-serif-editorial text-3xl text-[#4A423D]">Parking Privé Gratuit</h3>
                <p className="mt-2 text-sm text-[#6C625B]">
                  Stationnez sereinement juste devant le salon au 60 Rue Chêne Hayette.
                </p>
              </div>
              <p className="mt-6 border-t border-[#C99384]/30 pt-4 text-xs text-[#6C625B]">
                Règlement en espèces uniquement · Annulation min. 48h à l’avance.
              </p>
            </div>

            {/* Spa Soin Tile */}
            <div className="md:col-span-4 overflow-hidden rounded-[28px] border border-white bg-white p-2.5 shadow-md">
              <div className="relative h-64 md:h-full overflow-hidden rounded-[22px]">
                <img src="images/lookbook-soin.jpg" alt="Soin & Gommage" className="h-full w-full object-cover" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#3B322E]/65 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white">
                  <p className="font-brand text-[9px] uppercase tracking-[0.26em] text-[#F2D5CA]">Dès 25 €</p>
                  <p className="font-serif-editorial text-2xl">Gommage &amp; Masques</p>
                </div>
              </div>
            </div>

            {/* Gift Card Quick Tile */}
            <div className="md:col-span-4 rounded-[28px] border border-[#C99384]/35 bg-[#4A423D] p-7 text-[#FAF7F5] flex flex-col justify-between">
              <div>
                <Gift className="h-7 w-7 text-[#E7C3B7]" />
                <h3 className="mt-4 font-serif-editorial text-3xl font-light">
                  Offrir un <span className="italic text-[#E7C3B7]">Bon Cadeau</span>
                </h3>
                <p className="mt-2 text-sm text-[#E9DFDC]">
                  Faites plaisir avec une invitation beauté personnalisée, disponible en ligne en 2 minutes sur Salonkee.
                </p>
              </div>
              <a
                href={SALON_INFO.salonkeeGiftUrl}
                target="_blank"
                rel="noreferrer"
                className="mt-6 inline-flex items-center justify-center gap-2 rounded-full bg-rosegold-metallic py-3.5 font-brand text-[10px] font-semibold uppercase tracking-[0.22em] text-[#3A2D28]"
              >
                Commander en ligne <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 4. ACCORDÉON TARIFS FLUIDE & COMPLET */}
      <section id="v3-tarifs" className="py-24">
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <div className="text-center">
            <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9C6B5E]">
              Grille Officielle Salonkee
            </p>
            <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl font-light">
              Toutes Nos <span className="italic text-[#9C6B5E]">Prestations</span>
            </h2>
          </div>

          <div className="mt-12 space-y-3.5">
            {SERVICE_CATEGORIES.map((cat) => {
              const isOpen = openCat === cat.id;
              return (
                <div
                  key={cat.id}
                  className="overflow-hidden rounded-[24px] border border-[#C99384]/30 bg-white shadow-sm"
                >
                  <button
                    onClick={() => setOpenCat(isOpen ? '' : cat.id)}
                    className="flex w-full items-center justify-between px-6 py-5 text-left transition hover:bg-[#FAF7F5] cursor-pointer"
                  >
                    <div>
                      <h3 className="font-serif-editorial text-2xl sm:text-3xl text-[#4A423D]">{cat.label}</h3>
                      <p className="text-xs text-[#8E837C]">{cat.subtitle}</p>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 text-[#C99384] transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="border-t border-[#C99384]/20 bg-[#FAF7F5]/65 px-6 py-4 divide-y divide-[#C99384]/15">
                      {cat.items.map((item) => (
                        <div key={item.id} className="flex flex-col gap-3 py-4 sm:flex-row sm:items-center sm:justify-between">
                          <div>
                            <p className="font-serif-editorial text-xl font-medium text-[#4A423D]">{item.name}</p>
                            <p className="text-xs text-[#7D726B]">{item.description}</p>
                          </div>
                          <div className="flex items-center justify-between gap-4 sm:justify-end">
                            <span className="font-serif-editorial text-2xl text-[#4A423D] whitespace-nowrap">
                              {item.prefix ? `${item.prefix} ` : ''}
                              <strong>{item.price}</strong>
                            </span>
                            <button
                              onClick={() => onOpenBooking(item.name)}
                              className="rounded-full bg-[#4A423D] px-4 py-2 font-brand text-[9px] uppercase tracking-[0.2em] text-white hover:bg-[#9C6B5E] cursor-pointer"
                            >
                              Réserver
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BON CADEAU 3D & ACCÈS */}
      <section id="v3-visite" className="border-t border-[#C99384]/25 bg-blush-marble marble-veins py-20">
        <div className="relative z-10 mx-auto grid max-w-6xl items-center gap-12 px-4 sm:px-6 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <GiftCard3D />
          </div>
          <div className="min-w-0 lg:col-span-6 rounded-[28px] border border-white/85 bg-white/85 p-8 backdrop-blur-md space-y-5">
            <h3 className="font-serif-editorial text-4xl font-light text-[#4A423D]">
              Rendez-vous à <span className="italic text-[#9C6B5E]">Baudour</span>
            </h3>
            <div className="space-y-3 text-sm text-[#6C625B]">
              <p className="flex items-center gap-3">
                <MapPin className="h-4 w-4 text-[#C99384]" />
                {SALON_INFO.addressLine1}, {SALON_INFO.addressLine2}
              </p>
              <p className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#C99384]" />
                {SALON_INFO.phoneDisplay}
              </p>
              <p className="flex items-center gap-3">
                <Clock className="h-4 w-4 text-[#C99384]" />
                Jeudi &amp; Vendredi 09:00–18:00 · Samedi 09:00–17:00
              </p>
            </div>
            <button
              onClick={() => onOpenBooking()}
              className="btn-couture w-full rounded-full bg-[#4A423D] py-4 font-brand text-[11px] font-medium uppercase tracking-[0.22em] text-white cursor-pointer"
            >
              Prendre Rendez-vous sur Salonkee
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
