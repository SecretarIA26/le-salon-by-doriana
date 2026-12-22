import React, { useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  MapPin,
  Phone,
  Star,
  Instagram,
  Sparkles,
  ChevronRight,
  Gift,
} from 'lucide-react';
import { SilkShaderCanvas3D } from '../components/SilkShaderCanvas3D';
import { Tilt3DCard } from '../components/Tilt3DCard';
import { GiftCard3D } from '../components/GiftCard3D';
import { DorianaFounderMedallion } from '../components/DorianaFounderMedallion';
import { LOOKBOOK_ITEMS, SALON_INFO, SERVICE_CATEGORIES, VERIFIED_REVIEWS } from '../data/salonData';

interface VersionProps {
  onOpenBooking: (service?: string) => void;
}

/**
 * Version 2 — "Éditorial Vogue Paris" (David Mallett × Magazine Haute Couture)
 * Full-bleed luxury magazine masthead, live GLSL liquid blush-silk shader,
 * Roman-numeral chapters, dotted Parisian couture service ledger with live hover
 * editorial preview, and panoramic horizontal lookbook strip.
 */
export const Version2Vogue: React.FC<VersionProps> = ({ onOpenBooking }) => {
  const [hoveredImage, setHoveredImage] = useState<string>('images/lookbook-ombre.jpg');
  const [hoveredTitle, setHoveredTitle] = useState<string>('Ombré & Balayage Lumière');
  const [activeReview, setActiveReview] = useState<number>(0);

  return (
    <div id="top" className="relative min-h-screen bg-[#FAF7F5] text-[#4A423D] pb-24">
      {/* Ultra-minimal Couture Top Masthead Bar */}
      <header className="sticky top-0 z-50 border-b border-[#C99384]/25 bg-[#FAF7F5]/88 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-8">
          <div className="hidden items-center gap-7 font-brand text-[10px] font-medium uppercase tracking-[0.24em] text-[#6C625B] md:flex">
            <a href="#v2-manifeste" className="hover:text-[#9C6B5E] transition">I. Manifeste</a>
            <a href="#v2-carte" className="hover:text-[#9C6B5E] transition">II. La Carte</a>
            <a href="#v2-edition" className="hover:text-[#9C6B5E] transition">III. Édition</a>
          </div>

          <a href="#top" className="text-center">
            <span className="block font-serif-editorial text-2xl sm:text-3xl font-normal tracking-[0.18em] text-[#4A423D]">
              LE SALON
            </span>
            <span className="block font-brand text-[9px] tracking-[0.38em] text-[#9C6B5E]">
              BY DORIANA · BAUDOUR
            </span>
          </a>

          <div className="flex items-center gap-5">
            <a
              href="#v2-salon"
              className="hidden font-brand text-[10px] font-medium uppercase tracking-[0.24em] text-[#6C625B] hover:text-[#9C6B5E] transition md:inline"
            >
              IV. Le Salon
            </a>
            <button
              onClick={() => onOpenBooking()}
              className="btn-couture inline-flex items-center gap-2 border border-[#4A423D] bg-[#4A423D] px-5 py-2.5 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5] cursor-pointer"
            >
              <span>Réserver</span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#E7C3B7]" />
            </button>
          </div>
        </div>
      </header>

      {/* 1. VOGUE MAGAZINE COVER HERO + LIVE GLSL LIQUID BLUSH SILK SHADER */}
      <section className="relative overflow-hidden border-b border-[#C99384]/25">
        <SilkShaderCanvas3D />

        <div className="relative z-10 mx-auto max-w-7xl px-4 pb-16 pt-10 sm:px-8 sm:pt-14 sm:pb-24">
          {/* Magazine Issue Line */}
          <div className="flex items-center justify-between gap-2 border-b border-[#4A423D]/15 pb-3 font-brand text-[9px] sm:text-[10px] uppercase tracking-[0.22em] text-[#7D726B]">
            <span className="whitespace-nowrap">Édition 2026</span>
            <span className="text-[#9C6B5E] font-semibold whitespace-nowrap">★ {SALON_INFO.rating}/5 Salonkee</span>
            <span className="hidden sm:inline whitespace-nowrap">Baudour · Saint-Ghislain</span>
          </div>

          {/* Giant Editorial Headline — strictly 1 clean line */}
          <div className="mt-6 sm:mt-8 text-center">
            <p className="font-script text-[clamp(1.75rem,6vw,3rem)] text-[#9C6B5E] whitespace-nowrap">
              Coiffure Femme &amp; enfant
            </p>
            <h1 className="mt-1 font-serif-editorial text-[clamp(1.95rem,7.8vw,6.8rem)] font-light leading-[0.98] tracking-[-0.02em] text-[#4A423D] whitespace-nowrap">
              LE SALON <span className="italic font-light text-rosegold-metallic">by</span> DORIANA
            </h1>
          </div>

          {/* Full-Width Panoramic 4K Editorial Cover Frame */}
          <div className="relative mt-10 overflow-hidden border border-white/80 bg-white p-2 sm:p-3 shadow-[0_40px_100px_-30px_rgba(92,68,62,0.3)]">
            <div className="relative aspect-[16/10] sm:aspect-[21/10] w-full overflow-hidden bg-[#F3E2E5]">
              <img
                src="images/hero-couture.jpg"
                alt="Couverture Vogue — Le Salon by Doriana"
                className="h-full w-full object-cover object-[center_26%]"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#3B302C]/60 via-transparent to-transparent" />

              {/* Editorial Cover Captions */}
              <div className="absolute bottom-5 left-5 right-5 flex flex-col justify-between gap-5 sm:bottom-9 sm:left-10 sm:right-10 sm:flex-row sm:items-end text-[#FAF7F5]">
                <div className="max-w-lg">
                  <p className="font-brand text-[10px] uppercase tracking-[0.34em] text-[#F2D5CA]">
                    À la Une · Saison Lumière
                  </p>
                  <p className="mt-2 font-serif-editorial text-2xl sm:text-4xl font-light italic leading-tight">
                    Ombré fondu, Lissage Ybera Paris &amp; Chignons haute couture.
                  </p>
                </div>

                <div className="flex flex-wrap gap-3">
                  <button
                    onClick={() => onOpenBooking()}
                    className="btn-couture inline-flex items-center gap-2.5 bg-[#FAF7F5] px-7 py-3.5 font-brand text-[10px] font-semibold uppercase tracking-[0.24em] text-[#4A423D] cursor-pointer"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[#9C6B5E]" />
                    Prendre Rendez-vous
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CHAPITRE I — MANIFESTE ASYMÉTRIQUE */}
      <section id="v2-manifeste" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="grid gap-14 lg:grid-cols-12 items-center">
            <div className="min-w-0 lg:col-span-5 space-y-6">
              <div className="flex flex-wrap items-center gap-3">
                <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9C6B5E]">
                  Chapitre I · Le Manifeste
                </p>
                <DorianaFounderMedallion variant="pill" />
              </div>
              <h2 className="font-serif-editorial text-4xl sm:text-5xl lg:text-6xl font-light leading-[1.06]">
                Une allure <span className="italic text-[#9C6B5E]">parisiennement</span> lumineuse, au cœur de Baudour.
              </h2>
              <p className="text-sm sm:text-base leading-relaxed text-[#6C625B]">
                <span className="float-left mr-3 font-serif-editorial text-6xl leading-[0.8] text-[#C99384]">
                  C
                </span>
                hez <strong>Le Salon by Doriana</strong>, la coiffure est pensée comme un art éditorial : chaque nuance de blond, chaque reflet miel, chaque lissage Ybera Paris est dosé avec la précision d’une maison de couture. Sans précipitation, sur rendez-vous exclusivement, avec la complicité et le sourire qui font notre signature depuis des années.
              </p>

              <div className="grid grid-cols-3 gap-4 border-y border-[#C99384]/30 py-6 text-center">
                <div>
                  <p className="font-serif-editorial text-3xl sm:text-4xl text-[#4A423D]">4,9<span className="text-lg text-[#C99384]">/5</span></p>
                  <p className="mt-1 font-brand text-[9px] uppercase tracking-[0.2em] text-[#8E837C]">Note Salonkee</p>
                </div>
                <div className="border-x border-[#C99384]/25">
                  <p className="font-serif-editorial text-3xl sm:text-4xl text-[#4A423D]">72</p>
                  <p className="mt-1 font-brand text-[9px] uppercase tracking-[0.2em] text-[#8E837C]">Avis Vérifiés</p>
                </div>
                <div>
                  <p className="font-serif-editorial text-3xl sm:text-4xl text-[#4A423D]">Ybera</p>
                  <p className="mt-1 font-brand text-[9px] uppercase tracking-[0.2em] text-[#8E837C]">Paris Officiel</p>
                </div>
              </div>
            </div>

            {/* Double Staggered Magazine Photo Spread */}
            <div className="min-w-0 lg:col-span-7 grid grid-cols-12 gap-4 sm:gap-6 items-end">
              <div className="col-span-7">
                <div className="overflow-hidden border border-[#C99384]/30 bg-white p-2 shadow-xl">
                  <img
                    src="images/real/real-cover.jpg"
                    alt="Intérieur réel — Le Salon by Doriana à Baudour"
                    className="aspect-[4/5] w-full object-cover object-[40%_center]"
                  />
                </div>
                <p className="mt-2.5 font-brand text-[9px] uppercase tracking-[0.26em] text-[#8E837C]">
                  Fig. 01 — Le Salon by Doriana · Miroirs en Arche &amp; Rose Poudré
                </p>
              </div>
              <div className="col-span-5 -mb-8">
                <div className="overflow-hidden border border-[#C99384]/30 bg-white p-2 shadow-xl">
                  <img
                    src="images/ybera-ritual.jpg"
                    alt="Rituel Ybera Paris"
                    className="aspect-[3/4] w-full object-cover"
                  />
                </div>
                <p className="mt-2.5 font-brand text-[9px] uppercase tracking-[0.26em] text-[#8E837C]">
                  Fig. 02 — Lissage Ybera Paris
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. CHAPITRE II — LA CARTE FAÇON LIVRE DE MAISON (STYLE DAVID MALLETT PARIS) */}
      <section id="v2-carte" className="bg-blush-marble marble-veins border-y border-[#C99384]/30 py-24 sm:py-32">
        <div className="relative z-10 mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-4 border-b border-[#4A423D]/15 pb-8 md:flex-row md:items-end">
            <div>
              <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9C6B5E]">
                Chapitre II · Le Livre des Soins
              </p>
              <h2 className="mt-3 font-serif-editorial text-4xl sm:text-6xl font-light text-[#4A423D]">
                La Carte <span className="italic text-[#9C6B5E]">Complète</span>
              </h2>
            </div>
            <p className="max-w-md text-xs sm:text-sm text-[#6C625B]">
              Survolez une catégorie pour découvrir son univers éditorial, et cliquez sur n’importe quel soin pour réserver votre séance sur Salonkee.
            </p>
          </div>

          <div className="mt-12 grid gap-12 lg:grid-cols-12 items-start">
            {/* Left Sticky Live Preview Portrait */}
            <div className="min-w-0 hidden lg:block lg:col-span-4 lg:sticky lg:top-28">
              <div className="border border-white/80 bg-white/85 p-3 shadow-2xl backdrop-blur-md">
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#F4E3E6]">
                  <img
                    key={hoveredImage}
                    src={hoveredImage}
                    alt={hoveredTitle}
                    className="h-full w-full object-cover transition-all duration-500"
                  />
                </div>
                <div className="flex items-center justify-between pt-3 px-1">
                  <span className="font-serif-editorial text-xl italic text-[#4A423D]">{hoveredTitle}</span>
                  <Sparkles className="h-4 w-4 text-[#C99384]" />
                </div>
              </div>
            </div>

            {/* Right Couture Dotted Price Ledger */}
            <div className="min-w-0 lg:col-span-8 space-y-10">
              {SERVICE_CATEGORIES.map((cat, cIdx) => (
                <div
                  key={cat.id}
                  onMouseEnter={() => {
                    setHoveredImage(cat.previewImage);
                    setHoveredTitle(cat.label);
                  }}
                  className="bg-white/75 backdrop-blur-md border border-[#C99384]/25 p-6 sm:p-8"
                >
                  <div className="flex items-baseline justify-between border-b border-[#C99384]/30 pb-3">
                    <h3 className="font-serif-editorial text-3xl font-normal text-[#4A423D]">
                      <span className="mr-3 text-lg italic text-[#C99384]">0{cIdx + 1}.</span>
                      {cat.label}
                    </h3>
                    <span className="hidden sm:inline font-brand text-[9px] uppercase tracking-[0.24em] text-[#9C6B5E]">
                      {cat.items.length} prestation{cat.items.length > 1 ? 's' : ''}
                    </span>
                  </div>

                  <div className="mt-5 divide-y divide-[#C99384]/15">
                    {cat.items.map((item) => (
                      <button
                        key={item.id}
                        onClick={() => onOpenBooking(item.name)}
                        className="group flex w-full items-baseline justify-between gap-4 py-3.5 text-left transition hover:pl-2 cursor-pointer"
                      >
                        <div className="flex-1">
                          <div className="flex items-center gap-2">
                            <span className="font-serif-editorial text-xl sm:text-2xl text-[#4A423D] group-hover:text-[#9C6B5E] transition">
                              {item.name}
                            </span>
                            {item.badge && (
                              <span className="border border-[#C99384]/45 px-2 py-0.5 font-brand text-[8px] uppercase tracking-[0.2em] text-[#9C6B5E]">
                                {item.badge}
                              </span>
                            )}
                          </div>
                          <p className="mt-0.5 text-xs text-[#7D726B]">{item.description}</p>
                        </div>

                        <div className="hidden sm:block flex-grow border-b border-dotted border-[#C99384]/45 mx-2" />

                        <div className="flex shrink-0 items-center gap-3">
                          <div className="text-right">
                            {item.prefix && (
                              <span className="block font-brand text-[9px] uppercase tracking-[0.16em] text-[#8E837C]">
                                {item.prefix}
                              </span>
                            )}
                            <span className="font-serif-editorial text-2xl font-medium text-[#4A423D]">
                              {item.price}
                            </span>
                          </div>
                          <ChevronRight className="h-4 w-4 text-[#C99384] opacity-0 transition group-hover:opacity-100" />
                        </div>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 4. CHAPITRE III — ÉDITION LOOKBOOK 4K */}
      <section id="v2-edition" className="py-24 sm:py-32">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col justify-between gap-6 sm:flex-row sm:items-end">
            <div>
              <p className="font-brand text-[10px] font-semibold uppercase tracking-[0.34em] text-[#9C6B5E]">
                Chapitre III · Portfolio 4K
              </p>
              <h2 className="mt-3 font-serif-editorial text-4xl sm:text-6xl font-light">
                L’Édition <span className="italic text-[#9C6B5E]">Lookbook</span>
              </h2>
            </div>
            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 border-b border-[#4A423D] pb-1 font-brand text-[10px] uppercase tracking-[0.24em] text-[#4A423D] hover:border-[#9C6B5E] hover:text-[#9C6B5E]"
            >
              <Instagram className="h-3.5 w-3.5" />
              Suivre {SALON_INFO.instagramHandle}
            </a>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-2 lg:grid-cols-4">
            {LOOKBOOK_ITEMS.map((item, idx) => (
              <Tilt3DCard key={item.id} maxTilt={6} className="group border border-[#C99384]/25 bg-white p-3">
                <div className="aspect-[3/4] overflow-hidden bg-[#F5E6E8]">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="pt-4 pb-2">
                  <p className="font-brand text-[9px] uppercase tracking-[0.26em] text-[#9C6B5E]">
                    Look N°0{idx + 1} · {item.category}
                  </p>
                  <h3 className="mt-1 font-serif-editorial text-2xl text-[#4A423D]">{item.title}</h3>
                  <div className="mt-3 flex items-center justify-between border-t border-[#C99384]/20 pt-2.5 text-xs">
                    <span className="text-[#7D726B]">{item.priceHint}</span>
                    <button
                      onClick={() => onOpenBooking(item.title)}
                      className="font-brand text-[9px] font-semibold uppercase tracking-[0.2em] text-[#4A423D] hover:text-[#9C6B5E] cursor-pointer"
                    >
                      Réserver →
                    </button>
                  </div>
                </div>
              </Tilt3DCard>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CHAPITRE IV — GRANDE CITATION CLIENTE + BON CADEAU + CONTACT */}
      <section id="v2-salon" className="border-t border-[#C99384]/25 bg-[#F7ECEE]/70 py-24">
        <div className="mx-auto max-w-5xl px-4 text-center sm:px-8">
          <div className="flex justify-center gap-1 text-[#C99384]">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="h-4 w-4 fill-[#C99384]" />
            ))}
          </div>
          <p className="mt-3 font-brand text-[10px] uppercase tracking-[0.3em] text-[#9C6B5E]">
            Avis Vérifié Salonkee · {SALON_INFO.rating}/5 sur {SALON_INFO.reviewCount} Avis
          </p>

          <blockquote className="mt-8 font-serif-editorial text-3xl sm:text-5xl font-light italic leading-[1.2] text-[#4A423D]">
            « {VERIFIED_REVIEWS[activeReview].quote} »
          </blockquote>
          <p className="mt-6 font-brand text-xs uppercase tracking-[0.26em] text-[#6C625B]">
            — {VERIFIED_REVIEWS[activeReview].author} · {VERIFIED_REVIEWS[activeReview].date}
          </p>

          <div className="mt-7 flex justify-center gap-2.5">
            {VERIFIED_REVIEWS.map((r, idx) => (
              <button
                key={r.id}
                onClick={() => setActiveReview(idx)}
                className={`px-3.5 py-1.5 font-brand text-[10px] uppercase tracking-[0.18em] transition cursor-pointer ${
                  idx === activeReview
                    ? 'bg-[#4A423D] text-[#FAF7F5]'
                    : 'border border-[#C99384]/40 bg-white/70 text-[#6C625B] hover:border-[#4A423D]'
                }`}
              >
                {r.author}
              </button>
            ))}
          </div>
        </div>

        {/* Gift Card + Visit Bar */}
        <div className="mx-auto mt-20 grid max-w-7xl items-center gap-12 px-4 sm:px-8 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-6">
            <GiftCard3D />
          </div>

          <div className="min-w-0 lg:col-span-6 border border-[#C99384]/30 bg-white p-8 sm:p-10 space-y-6">
            <p className="inline-flex items-center gap-2 font-brand text-[10px] font-semibold uppercase tracking-[0.32em] text-[#9C6B5E]">
              <Gift className="h-3.5 w-3.5" />
              Informations &amp; Accès Baudour
            </p>
            <h3 className="font-serif-editorial text-4xl font-light text-[#4A423D]">
              Vous accueillir <span className="italic">sur rendez-vous</span>
            </h3>
            <div className="grid gap-4 sm:grid-cols-2 text-sm text-[#6C625B]">
              <div className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 text-[#C99384] shrink-0" />
                <div>
                  <p className="font-medium text-[#4A423D]">{SALON_INFO.addressLine1}</p>
                  <p>{SALON_INFO.addressLine2}</p>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 text-[#C99384] shrink-0" />
                <div>
                  <p className="font-medium text-[#4A423D]">{SALON_INFO.phoneDisplay}</p>
                  <p className="text-xs">Jeu–Ven 9h–18h · Sam 9h–17h</p>
                </div>
              </div>
            </div>
            <p className="border-t border-[#C99384]/20 pt-4 text-xs text-[#7D726B] leading-relaxed">
              Parking gratuit devant le salon · Préavis d’annulation 48h · Règlement en espèces uniquement (pas de Bancontact) · TVA {SALON_INFO.vat}.
            </p>
            <button
              onClick={() => onOpenBooking()}
              className="btn-couture w-full bg-[#4A423D] py-4 font-brand text-[11px] font-medium uppercase tracking-[0.24em] text-[#FAF7F5] cursor-pointer"
            >
              Réserver en Ligne sur Salonkee →
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
