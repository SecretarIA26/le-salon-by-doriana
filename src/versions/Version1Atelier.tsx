import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  ArrowUpRight,
  Calendar,
  Car,
  Clock,
  Heart,
  Instagram,
  MapPin,
  Phone,
  Sparkles,
  Star,
  CheckCircle2,
  Banknote,
  ShieldCheck,
  Gift,
  Eye,
  Box,
} from 'lucide-react';
import { HeroCanvas3D } from '../components/HeroCanvas3D';
import { Signature3DAtelier } from '../components/Signature3DAtelier';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { GiftCard3D } from '../components/GiftCard3D';
import { DorianaFounderMedallion } from '../components/DorianaFounderMedallion';
import { Navbar } from '../components/Navbar';
import { ServicesMenu } from '../components/ServicesMenu';
import { LOOKBOOK_ITEMS, SALON_INFO, VERIFIED_REVIEWS } from '../data/salonData';

gsap.registerPlugin(ScrollTrigger);

const MARQUEE_WORDS = [
  'LISSAGE YBERA PARIS',
  'OMBRÉ & BALAYAGE COUTURE',
  'COIFFURE FEMME & ENFANT',
  'CHIGNONS D’EXCEPTION',
  'NOTÉ 4,9★ SUR SALONKEE',
  'BAUDOUR · SAINT-GHISLAIN',
  'SUR RENDEZ-VOUS',
];

interface VersionProps {
  onOpenBooking: (service?: string) => void;
}

export const Version1Atelier: React.FC<VersionProps> = ({ onOpenBooking }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [yberaView, setYberaView] = useState<'3d' | 'photo'>('3d');

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.hero-stagger', {
        y: 32,
        opacity: 0,
        duration: 0.95,
        stagger: 0.1,
        ease: 'power3.out',
        delay: 0.15,
      });

      gsap.utils.toArray<HTMLElement>('.reveal-up').forEach((el) => {
        gsap.from(el, {
          y: 40,
          opacity: 0,
          duration: 0.9,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: el,
            start: 'top 88%',
            once: true,
          },
        });
      });

      gsap.utils.toArray<HTMLElement>('.parallax-img').forEach((img) => {
        gsap.to(img, {
          yPercent: -8,
          ease: 'none',
          scrollTrigger: {
            trigger: img,
            start: 'top bottom',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    }, rootRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} id="top" className="relative min-h-screen bg-[#FAF7F5] text-[#4A423D] pb-20">
      <Navbar onOpenBooking={onOpenBooking} />

      {/* 1. HERO — MONUMENTAL SLOW LUXURY 4K + REAL-TIME 3D WEBGL ROSE GOLD */}
      <section className="relative min-h-screen overflow-hidden bg-blush-marble marble-veins pt-28 pb-0 sm:pt-32 flex flex-col justify-between">
        <HeroCanvas3D />

        <div
          className="pointer-events-none absolute -top-24 left-1/2 h-[640px] w-[640px] -translate-x-1/2 rounded-full opacity-55 blur-3xl"
          style={{
            background:
              'radial-gradient(circle, rgba(255,252,251,0.95) 0%, rgba(235,204,210,0.45) 55%, transparent 75%)',
          }}
        />

        <div className="relative z-10 mx-auto grid w-full max-w-7xl flex-1 items-center gap-12 px-4 py-8 sm:px-6 lg:grid-cols-12 lg:gap-10 lg:px-8 lg:py-12">
          <div className="min-w-0 lg:col-span-6 text-center lg:text-left">
            <div className="hero-stagger flex flex-wrap items-center justify-center gap-2.5 lg:justify-start">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C99384]/40 bg-white/80 px-3.5 py-1.5 backdrop-blur-md shadow-sm">
                <span className="flex h-2 w-2 rounded-full bg-[#C99384]" />
                <span className="font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.22em] text-[#6C625B] whitespace-nowrap">
                  Baudour · Saint-Ghislain
                </span>
              </div>
              <DorianaFounderMedallion variant="pill" />
            </div>

            <h1 className="hero-stagger mt-5 font-serif-editorial text-[clamp(2.1rem,8vw,4.5rem)] font-light leading-[1.06] tracking-[-0.01em] text-[#4A423D] whitespace-nowrap">
              L’Art de la <span className="italic text-rosegold-metallic font-normal">Lumière</span>
            </h1>

            <p className="hero-stagger mt-1.5 font-script text-[clamp(1.8rem,6.5vw,2.75rem)] text-[#9C6B5E] whitespace-nowrap">
              Le Salon by Doriana
            </p>

            <p className="hero-stagger mx-auto mt-4 max-w-xl text-xs sm:text-base leading-relaxed text-[#6C625B] lg:mx-0">
              Un écrin lumineux dédié à la beauté du cheveu féminin. Spécialistes de l’<strong>Ombré lumineux</strong>, du <strong>Balayage couture</strong> et du <strong>Lissage d’exception Ybera Paris</strong>.
            </p>

            <div className="hero-stagger mt-7 flex flex-col items-center justify-center gap-3 sm:flex-row lg:justify-start">
              <button
                onClick={() => onOpenBooking()}
                className="btn-couture inline-flex w-full sm:w-auto items-center justify-center gap-2.5 rounded-full bg-[#4A423D] px-7 py-3.5 font-brand text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5] whitespace-nowrap shadow-[0_20px_45px_-14px_rgba(74,66,61,0.45)] cursor-pointer"
              >
                <Calendar className="h-4 w-4 text-[#E7C3B7]" />
                Réserver sur Salonkee
                <ArrowUpRight className="h-4 w-4" />
              </button>

              <a
                href="#carte"
                className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#C99384]/55 bg-white/80 px-7 py-3.5 font-brand text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A423D] whitespace-nowrap backdrop-blur-md transition hover:border-[#4A423D] hover:bg-white"
              >
                Découvrir la Carte
              </a>
            </div>

            <div className="hero-stagger mt-8 flex flex-wrap items-center justify-center gap-4 lg:justify-start">
              <div className="flex items-center gap-3 rounded-2xl border border-white/80 bg-white/75 px-4 py-2.5 backdrop-blur-md shadow-sm">
                <div className="flex items-center gap-0.5 text-[#C99384]">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="h-3.5 w-3.5 fill-[#C99384]" />
                  ))}
                </div>
                <div className="text-left">
                  <p className="text-xs font-semibold text-[#4A423D] whitespace-nowrap">
                    {SALON_INFO.rating} / 5 <span className="font-normal text-[#7D726B]">Salonkee</span>
                  </p>
                  <p className="text-[9px] tracking-[0.12em] uppercase text-[#9C6B5E] whitespace-nowrap">
                    {SALON_INFO.reviewCount} Avis Vérifiés
                  </p>
                </div>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs text-[#6C625B] whitespace-nowrap">
                <Car className="h-4 w-4 text-[#C99384]" />
                <span>Parking gratuit devant le salon</span>
              </div>
            </div>
          </div>

          <div className="min-w-0 hero-stagger relative lg:col-span-6 flex justify-center lg:justify-end">
            <div className="relative w-full max-w-[460px]">
              <div className="hidden sm:block pointer-events-none absolute -right-4 -top-4 h-full w-full rounded-t-[260px] rounded-b-[32px] border border-[#C99384]/50" />

              <Tilt3DCard
                maxTilt={7}
                className="relative rounded-t-[240px] rounded-b-[28px] border-2 border-white/85 bg-white p-2 shadow-[0_38px_90px_-28px_rgba(116,78,68,0.34)]"
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden rounded-t-[232px] rounded-b-[22px] bg-[#F4E3E6]">
                  <img
                    src="images/hero-couture.jpg"
                    alt="Le Salon by Doriana — Haute Coiffure Ombré & Lumière"
                    className="h-full w-full object-cover object-[33%_center] transition-transform duration-1000 hover:scale-105"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#4A423D]/35 via-transparent to-transparent" />
                </div>
              </Tilt3DCard>

              <a
                href="#ybera"
                className="hidden sm:flex animate-float-slow glass-pearl absolute -left-8 bottom-10 z-20 items-center gap-3.5 rounded-2xl px-4 py-3.5"
              >
                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-rosegold-metallic text-white shadow-md">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <p className="font-brand text-[9px] font-semibold uppercase tracking-[0.26em] text-[#9C6B5E] whitespace-nowrap">
                    Soin Signature 2026
                  </p>
                  <p className="font-serif-editorial text-lg font-medium text-[#4A423D] whitespace-nowrap">
                    Lissage Ybera Paris
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="relative z-10 mt-10 border-y border-[#C99384]/30 bg-white/65 py-4 backdrop-blur-md overflow-hidden">
          <div className="animate-marquee flex items-center gap-10">
            {[...MARQUEE_WORDS, ...MARQUEE_WORDS].map((word, idx) => (
              <div key={idx} className="flex items-center gap-10 whitespace-nowrap">
                <span className="font-brand text-[11px] font-medium tracking-[0.34em] text-[#5C544E]">
                  {word}
                </span>
                <span className="h-1.5 w-1.5 rotate-45 bg-[#C99384]" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. LA MAISON */}
      <section id="maison" className="relative py-24 sm:py-36 bg-[#FAF7F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-14 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6 reveal-up">
              <div className="relative">
                <div className="overflow-hidden rounded-[28px] border border-[#C99384]/30 bg-[#F5E6E8] shadow-[0_32px_80px_-28px_rgba(92,84,78,0.22)]">
                  <img
                    src="images/real/real-cover.jpg"
                    alt="Intérieur authentique de Le Salon by Doriana à Baudour"
                    className="parallax-img aspect-[16/11] w-full scale-110 object-cover"
                  />
                </div>
                <div className="glass-pearl -mt-10 ml-auto mr-4 relative z-10 max-w-xs rounded-2xl p-5 sm:-mt-14 sm:mr-6">
                  <p className="font-brand text-[9px] font-semibold uppercase tracking-[0.3em] text-[#9C6B5E]">
                    Esprit de la Maison
                  </p>
                  <p className="mt-1.5 font-serif-editorial text-xl italic text-[#4A423D]">
                    « Une parenthèse lumineuse où la technique haute coiffure rencontre la chaleur humaine. »
                  </p>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6 reveal-up">
              <p className="font-brand text-[11px] font-medium uppercase tracking-[0.34em] text-[#9C6B5E]">
                La Maison Doriana
              </p>
              <h2 className="mt-4 font-serif-editorial text-4xl sm:text-5xl lg:text-[54px] font-light leading-[1.08] text-[#4A423D]">
                Le Luxe de Prendre le Temps, <span className="italic text-[#9C6B5E]">rien que pour Vous</span>
              </h2>
              <p className="mt-6 text-sm sm:text-base leading-relaxed text-[#6C625B]">
                Installé Rue Chêne Hayette 60 à Baudour (Saint-Ghislain), <strong>Le Salon by Doriana</strong> a été pensé comme un boudoir contemporain : lumineux, apaisant et résolument féminin. Ici, chaque cliente bénéficie d’une écoute sincère, d’une maîtrise colorimétrique exigeante et de protocoles respectueux de la santé capillaire.
              </p>

              <div className="mt-9 grid gap-5 sm:grid-cols-3">
                {[
                  {
                    num: '01',
                    title: 'Diagnostic Sur-Mesure',
                    desc: 'Analyse de votre fibre, de votre carnation et de vos envies avant chaque geste.',
                  },
                  {
                    num: '02',
                    title: 'Savoir-Faire Lumière',
                    desc: 'Fondus ombrés sans démarcation, balayages solaires et brillance miroir.',
                  },
                  {
                    num: '03',
                    title: 'Accueil Chaleureux',
                    desc: 'Bonne humeur, sourires et moment de détente plébiscités dans 72 avis vérifiés.',
                  },
                ].map((pillar) => (
                  <div
                    key={pillar.num}
                    className="rounded-2xl border border-[#C99384]/25 bg-white p-5 transition hover:border-[#C99384]/60"
                  >
                    <span className="font-serif-editorial text-2xl italic text-[#C99384]">
                      {pillar.num}
                    </span>
                    <h3 className="mt-2 font-brand text-xs font-semibold uppercase tracking-[0.16em] text-[#4A423D]">
                      {pillar.title}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#7D726B]">{pillar.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SIGNATURE 3D ATELIER — YBERA PARIS */}
      <section
        id="ybera"
        className="relative overflow-hidden bg-blush-marble marble-veins py-24 sm:py-36 border-y border-[#C99384]/25"
      >
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6 reveal-up">
              <div className="glass-pearl relative overflow-hidden rounded-[32px] p-4 sm:p-6">
                <div className="relative z-20 flex items-center justify-between gap-2 pb-3">
                  <span className="font-brand text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E]">
                    Expérience Atelier 3D
                  </span>
                  <div className="inline-flex rounded-full border border-[#C99384]/35 bg-white/85 p-1">
                    <button
                      onClick={() => setYberaView('3d')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-brand text-[10px] uppercase tracking-[0.18em] transition cursor-pointer ${
                        yberaView === '3d'
                          ? 'bg-[#4A423D] text-[#FAF7F5]'
                          : 'text-[#6C625B] hover:text-[#4A423D]'
                      }`}
                    >
                      <Box className="h-3 w-3" />
                      Flacon 3D
                    </button>
                    <button
                      onClick={() => setYberaView('photo')}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 font-brand text-[10px] uppercase tracking-[0.18em] transition cursor-pointer ${
                        yberaView === 'photo'
                          ? 'bg-[#4A423D] text-[#FAF7F5]'
                          : 'text-[#6C625B] hover:text-[#4A423D]'
                      }`}
                    >
                      <Eye className="h-3 w-3" />
                      Éditorial 4K
                    </button>
                  </div>
                </div>

                {yberaView === '3d' ? (
                  <Signature3DAtelier />
                ) : (
                  <div className="relative h-[460px] sm:h-[540px] w-full overflow-hidden rounded-[24px]">
                    <img
                      src="images/ybera-ritual.jpg"
                      alt="Lissage Ybera Paris — Brillance Miroir 4K"
                      className="h-full w-full object-cover"
                    />
                  </div>
                )}
              </div>
            </div>

            <div className="min-w-0 lg:col-span-6 reveal-up">
              <p className="inline-flex items-center gap-2 font-brand text-[11px] font-medium uppercase tracking-[0.34em] text-[#9C6B5E]">
                <Sparkles className="h-3.5 w-3.5" />
                Rituel d’Exception
              </p>
              <h2 className="mt-4 font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.05] text-[#4A423D]">
                Lissage <span className="italic text-rosegold-metallic">Ybera Paris</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#5C544E]">
                Le sommet du soin lissant haute technologie. Inspiré de la haute cosmétique capillaire, le protocole <strong>Ybera Paris</strong> discipline les frisottis, répare la fibre en profondeur et révèle une <strong>brillance miroir liquide</strong> tout en préservant la souplesse naturelle de vos cheveux.
              </p>

              <div className="mt-8 grid gap-3.5 sm:grid-cols-2">
                {[
                  'Brillance miroir & toucher soie immédiat',
                  'Coiffage divisé par deux au quotidien',
                  'Respect profond de la fibre capillaire',
                  'Brushing finition couture inclus',
                ].map((benefit) => (
                  <div
                    key={benefit}
                    className="flex items-start gap-3 rounded-2xl border border-white/80 bg-white/70 p-4 backdrop-blur-sm"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#C99384]" />
                    <span className="text-xs sm:text-sm font-medium text-[#4A423D]">{benefit}</span>
                  </div>
                ))}
              </div>

              <div className="mt-9 flex flex-wrap items-center gap-6 border-t border-[#C99384]/30 pt-7">
                <div>
                  <span className="block font-brand text-[10px] uppercase tracking-[0.24em] text-[#8E837C]">
                    Lissage + Brushing · À partir de
                  </span>
                  <span className="font-serif-editorial text-4xl font-medium text-[#4A423D]">
                    270 €
                  </span>
                </div>

                <button
                  onClick={() => onOpenBooking('Lissage Ybera Paris + Brushing')}
                  className="btn-couture inline-flex items-center gap-2.5 rounded-full bg-[#4A423D] px-8 py-4 font-brand text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5] cursor-pointer"
                >
                  Réserver mon Rituel Ybera
                  <ArrowUpRight className="h-4 w-4 text-[#E7C3B7]" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. CARTE DES PRESTATIONS */}
      <ServicesMenu onSelectService={(name) => onOpenBooking(name)} />

      {/* 5. LOOKBOOK 4K */}
      <section
        id="lookbook"
        className="relative py-24 sm:py-32 bg-gradient-to-b from-[#FAF7F5] via-[#F7EAEC]/60 to-[#FAF7F5]"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-end reveal-up">
            <div>
              <p className="font-brand text-[11px] font-medium uppercase tracking-[0.34em] text-[#9C6B5E]">
                Galerie Éditoriale 4K
              </p>
              <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-light text-[#4A423D]">
                Inspirations &amp; <span className="italic text-[#9C6B5E]">Signatures</span>
              </h2>
            </div>

            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2.5 rounded-full border border-[#C99384]/50 bg-white px-6 py-3 font-brand text-[11px] font-medium uppercase tracking-[0.2em] text-[#4A423D] transition hover:border-[#4A423D] hover:bg-[#4A423D] hover:text-[#FAF7F5]"
            >
              <Instagram className="h-4 w-4 text-[#C99384]" />
              {SALON_INFO.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="mt-14 grid gap-7 sm:grid-cols-2 lg:grid-cols-4">
            {LOOKBOOK_ITEMS.map((item, idx) => (
              <div key={item.id} className={`reveal-up ${idx % 2 === 1 ? 'lg:mt-10' : ''}`}>
                <Tilt3DCard
                  maxTilt={9}
                  className="group rounded-[26px] border border-[#C99384]/30 bg-white p-2.5 shadow-[0_24px_60px_-24px_rgba(116,78,68,0.22)]"
                >
                  <div className="relative aspect-[3/4] w-full overflow-hidden rounded-[20px] bg-[#F4E3E6]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#3B322E]/75 via-[#3B322E]/10 to-transparent opacity-85 transition-opacity group-hover:opacity-95" />
                    <div className="absolute bottom-5 left-5 right-5 text-[#FAF7F5]">
                      <p className="font-brand text-[9px] uppercase tracking-[0.28em] text-[#F0D4CA]">
                        {item.category}
                      </p>
                      <h3 className="mt-1 font-serif-editorial text-2xl font-light leading-tight">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-xs text-[#FAF7F5]/80">{item.note}</p>
                      <div className="mt-3 flex items-center justify-between border-t border-white/20 pt-2.5">
                        <span className="font-brand text-[10px] tracking-[0.16em] text-[#F0D4CA]">
                          {item.priceHint}
                        </span>
                        <button
                          onClick={() => onOpenBooking(item.title)}
                          className="text-[10px] font-brand uppercase tracking-[0.2em] underline underline-offset-4 hover:text-[#F0D4CA] cursor-pointer"
                        >
                          Réserver
                        </button>
                      </div>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6. AVIS VÉRIFIÉS */}
      <section id="avis" className="relative py-24 sm:py-32 bg-[#FAF7F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-3xl text-center reveal-up">
            <div className="inline-flex items-center gap-2 rounded-full border border-[#C99384]/35 bg-[#F7EAEC] px-4 py-1.5">
              <Heart className="h-3.5 w-3.5 fill-[#C99384] text-[#C99384]" />
              <span className="font-brand text-[10px] font-semibold uppercase tracking-[0.26em] text-[#9C6B5E]">
                {SALON_INFO.fiveStarCount} Avis 5 Étoiles sur {SALON_INFO.reviewCount} · Salonkee
              </span>
            </div>
            <h2 className="mt-5 font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-light text-[#4A423D]">
              La Confiance de <span className="italic text-[#9C6B5E]">Nos Clientes</span>
            </h2>
            <p className="mt-3 text-sm text-[#7D726B]">
              Note moyenne certifiée de <strong className="text-[#4A423D]">{SALON_INFO.rating} / 5</strong> sur Salonkee Belgique.
            </p>
          </div>

          <div className="mt-14 grid gap-6 md:grid-cols-2">
            {VERIFIED_REVIEWS.map((rev) => (
              <article
                key={rev.id}
                className="reveal-up flex flex-col justify-between rounded-[26px] border border-[#C99384]/25 bg-white p-7 sm:p-8 shadow-[0_18px_45px_-26px_rgba(74,66,61,0.16)] transition hover:border-[#C99384]/60"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1 text-[#C99384]">
                      {[...Array(rev.rating)].map((_, i) => (
                        <Star key={i} className="h-4 w-4 fill-[#C99384]" />
                      ))}
                    </div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FAF7F5] px-3 py-1 font-brand text-[9px] font-medium uppercase tracking-[0.2em] text-[#8E837C]">
                      <ShieldCheck className="h-3 w-3 text-[#C99384]" />
                      Avis vérifié
                    </span>
                  </div>

                  <h3 className="mt-5 font-serif-editorial text-2xl italic text-[#4A423D]">
                    {rev.highlight}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#6C625B]">« {rev.quote} »</p>
                </div>

                <div className="mt-6 flex items-center justify-between border-t border-[#C99384]/20 pt-4">
                  <span className="font-brand text-xs font-semibold uppercase tracking-[0.2em] text-[#4A423D]">
                    {rev.author}
                  </span>
                  <span className="text-xs text-[#8E837C]">{rev.date}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 7. BON CADEAU 3D */}
      <section
        id="cadeau"
        className="relative overflow-hidden bg-blush-marble marble-veins py-24 sm:py-32 border-y border-[#C99384]/25"
      >
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5 reveal-up text-center lg:text-left">
              <p className="inline-flex items-center gap-2 font-brand text-[11px] font-medium uppercase tracking-[0.34em] text-[#9C6B5E]">
                <Gift className="h-3.5 w-3.5" />
                L’Art d’Offrir
              </p>
              <h2 className="mt-4 font-serif-editorial text-4xl sm:text-5xl font-light text-[#4A423D]">
                Offrez un Instant <span className="italic text-[#9C6B5E]">Haute Coiffure</span>
              </h2>
              <p className="mt-5 text-sm sm:text-base leading-relaxed text-[#6C625B]">
                Anniversaire, fête des mères ou délicate attention : commandez votre <strong>Bon Cadeau Le Salon by Doriana</strong> en ligne sur Salonkee pour offrir un brushing, un ombré couture ou un rituel Ybera Paris.
              </p>
              <a
                href={SALON_INFO.salonkeeGiftUrl}
                target="_blank"
                rel="noreferrer"
                className="btn-couture mt-8 inline-flex items-center gap-2.5 rounded-full bg-[#4A423D] px-8 py-4 font-brand text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5]"
              >
                Commander un Bon Cadeau
                <ArrowUpRight className="h-4 w-4 text-[#E7C3B7]" />
              </a>
            </div>

            <div className="min-w-0 lg:col-span-7 reveal-up">
              <GiftCard3D />
            </div>
          </div>
        </div>
      </section>

      {/* 8. CONTACT & ACCÈS */}
      <section id="contact" className="relative py-24 sm:py-32 bg-[#FAF7F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-5 reveal-up space-y-6">
              <div>
                <p className="font-brand text-[11px] font-medium uppercase tracking-[0.34em] text-[#9C6B5E]">
                  Nous Rendre Visite
                </p>
                <h2 className="mt-3 font-serif-editorial text-4xl sm:text-5xl font-light text-[#4A423D]">
                  Le Salon à <span className="italic text-[#9C6B5E]">Baudour</span>
                </h2>
              </div>

              <div className="space-y-4 rounded-[26px] border border-[#C99384]/30 bg-white p-7 shadow-sm">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 h-5 w-5 shrink-0 text-[#C99384]" />
                  <div>
                    <p className="font-brand text-[10px] uppercase tracking-[0.24em] text-[#8E837C]">Adresse</p>
                    <p className="mt-1 font-medium text-[#4A423D]">{SALON_INFO.addressLine1}</p>
                    <p className="text-sm text-[#6C625B]">{SALON_INFO.addressLine2}</p>
                    <a
                      href={SALON_INFO.mapsUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="mt-2 inline-flex items-center gap-1 text-xs font-medium text-[#9C6B5E] underline underline-offset-4 hover:text-[#4A423D]"
                    >
                      Ouvrir l’itinéraire Google Maps <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#C99384]/20 pt-4 flex items-start gap-4">
                  <Phone className="mt-1 h-5 w-5 shrink-0 text-[#C99384]" />
                  <div>
                    <p className="font-brand text-[10px] uppercase tracking-[0.24em] text-[#8E837C]">
                      Téléphone · Sur Rendez-vous
                    </p>
                    <a
                      href={`tel:${SALON_INFO.phoneRaw}`}
                      className="mt-1 block font-serif-editorial text-2xl text-[#4A423D] hover:text-[#9C6B5E]"
                    >
                      {SALON_INFO.phoneDisplay}
                    </a>
                  </div>
                </div>

                <div className="border-t border-[#C99384]/20 pt-4 flex items-start gap-4">
                  <Clock className="mt-1 h-5 w-5 shrink-0 text-[#C99384]" />
                  <div className="w-full">
                    <p className="font-brand text-[10px] uppercase tracking-[0.24em] text-[#8E837C]">
                      Horaires d’Ouverture
                    </p>
                    <ul className="mt-2 space-y-2 text-sm">
                      {SALON_INFO.hours.map((h) => (
                        <li key={h.days} className="flex items-center justify-between">
                          <span className="text-[#6C625B]">{h.days}</span>
                          <span className={`font-medium ${h.open ? 'text-[#4A423D]' : 'text-[#A69C95]'}`}>
                            {h.time}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>

            <div className="min-w-0 lg:col-span-7 reveal-up flex flex-col justify-between gap-6">
              <div className="grid gap-4 sm:grid-cols-2">
                {SALON_INFO.essentials.map((e, idx) => {
                  const Icon = [Car, Calendar, Clock, Banknote][idx] ?? Sparkles;
                  return (
                    <div
                      key={e.title}
                      className="rounded-[24px] border border-[#C99384]/25 bg-white p-6 transition hover:border-[#C99384]/60"
                    >
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-[#F7EAEC] text-[#9C6B5E]">
                        <Icon className="h-4 w-4" />
                      </div>
                      <h3 className="mt-4 font-serif-editorial text-2xl font-medium text-[#4A423D]">
                        {e.title}
                      </h3>
                      <p className="mt-2 text-xs sm:text-sm leading-relaxed text-[#7D726B]">{e.detail}</p>
                    </div>
                  );
                })}
              </div>

              <div className="bg-blush-marble marble-veins relative overflow-hidden rounded-[28px] border border-[#C99384]/40 p-8 sm:p-10">
                <div className="relative z-10 flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
                  <div>
                    <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9C6B5E]">
                      Réservation Instantanée 24h/24
                    </p>
                    <h3 className="mt-2 font-serif-editorial text-3xl sm:text-4xl font-light text-[#4A423D]">
                      Prête à sublimer <span className="italic">vos cheveux</span> ?
                    </h3>
                  </div>
                  <button
                    onClick={() => onOpenBooking()}
                    className="btn-couture inline-flex shrink-0 items-center gap-2.5 rounded-full bg-[#4A423D] px-7 py-4 font-brand text-[11px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5] cursor-pointer"
                  >
                    Prendre RDV
                    <ArrowUpRight className="h-4 w-4 text-[#E7C3B7]" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. FOOTER */}
      <footer className="border-t border-[#C99384]/25 bg-[#F5EEEC] py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col items-center justify-between gap-8 md:flex-row">
            <div className="text-center md:text-left">
              <p className="font-brand text-xl font-medium tracking-[0.3em] text-[#4A423D]">LE SALON</p>
              <p className="mt-1 font-brand text-[10px] tracking-[0.36em] text-[#9C6B5E]">— BY DORIANA —</p>
              <p className="mt-2 font-script text-2xl text-[#6C625B]">Coiffure Femme &amp; enfant</p>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 font-brand text-[10px] uppercase tracking-[0.22em] text-[#6C625B]">
              <a href={SALON_INFO.salonkeeUrl} target="_blank" rel="noreferrer" className="transition hover:text-[#9C6B5E]">
                Salonkee
              </a>
              <a href={SALON_INFO.instagramUrl} target="_blank" rel="noreferrer" className="transition hover:text-[#9C6B5E]">
                Instagram · {SALON_INFO.instagramHandle}
              </a>
              <a href={SALON_INFO.facebookUrl} target="_blank" rel="noreferrer" className="transition hover:text-[#9C6B5E]">
                Facebook · {SALON_INFO.facebookLabel}
              </a>
            </div>
          </div>

          <div className="mt-10 flex flex-col items-center justify-between gap-3 border-t border-[#C99384]/20 pt-6 text-[11px] text-[#8E837C] sm:flex-row">
            <p>
              © {new Date().getFullYear()} {SALON_INFO.name} · {SALON_INFO.addressLine1}, {SALON_INFO.addressLine2}
            </p>
            <p>TVA {SALON_INFO.vat} · Tél. {SALON_INFO.phoneDisplay}</p>
          </div>
        </div>
      </footer>
    </div>
  );
};
