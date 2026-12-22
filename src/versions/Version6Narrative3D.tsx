import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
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
  Wand2,
  Banknote,
  ShieldCheck,
  ChevronDown,
  Award,
} from 'lucide-react';
import { NarrativeCanvas3D } from '../components/NarrativeCanvas3D';
import { ServicesMenu } from '../components/ServicesMenu';
import { GiftCard3D } from '../components/GiftCard3D';
import { Tilt3DCard } from '../components/Tilt3DCard';
import {
  REAL_SALON_GALLERY,
  SALON_INFO,
  SUPPLIER_BRANDS,
  VERIFIED_REVIEWS,
} from '../data/salonData';

gsap.registerPlugin(ScrollTrigger);

interface Version6Props {
  onOpenBooking: (service?: string) => void;
  onOpenTryOn: () => void;
}

const NARRATIVE_ACTS = [
  { id: 'act-1', code: '01', label: 'Ouverture' },
  { id: 'act-2', code: '02', label: 'Couleur' },
  { id: 'act-3', code: '03', label: 'Ybera' },
  { id: 'act-4', code: '04', label: 'Marques' },
  { id: 'act-5', code: '05', label: 'Le Salon' },
];

/**
 * Version 6 — "3D Narrative · tinyPod Motion"
 * Full scroll-choreographed 3D narrative experience:
 * - Pinned 3D WebGL Rose-Quartz & Rose-Gold Couture Flacon animating across 5 Acts in sync with scroll
 * - Scrubbed GSAP scroll parallax & kinetic typography movements
 * - 100% REAL photos of Le Salon by Doriana (salon interior + real client hair transformations)
 * - Official Color Plus Belgium supplier brands showcase (colorplus.be/fr/) + Ybera Paris
 * - Strict 1-line headings & spotless mobile + desktop order
 */
export const Version6Narrative3D: React.FC<Version6Props> = ({
  onOpenBooking,
  onOpenTryOn,
}) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const storyRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<number>(0);
  const [activeAct, setActiveAct] = useState<number>(0);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // 1. Bind 3D Narrative Canvas scroll progress (0 -> 1) across the 5-Act story container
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

      // 2. Scrubbed kinetic movement on narrative text cards (tinyPod scroll feel)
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

      // 3. Scrubbed opposing parallax rails on real salon gallery cards
      gsap.utils.toArray<HTMLElement>('.scrub-float-up').forEach((el) => {
        gsap.fromTo(
          el,
          { y: 36 },
          {
            y: -28,
            ease: 'none',
            scrollTrigger: {
              trigger: el,
              start: 'top bottom',
              end: 'bottom top',
              scrub: 1,
            },
          }
        );
      });

      // 4. Scrubbed horizontal brand marquee drift on scroll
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

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} id="top" className="relative min-h-screen bg-[#FAF7F5] text-[#4A423D] pb-24">
      {/* Ultra-pure Single-Line Floating Header */}
      <header className="sticky top-0 z-50 border-b border-[#C99384]/25 bg-[#FAF7F5]/90 backdrop-blur-xl">
        <div className="mx-auto flex h-14 sm:h-16 max-w-7xl items-center justify-between px-4 sm:px-8">
          <a href="#top" className="shrink-0">
            <span className="font-brand text-[11px] sm:text-[13px] font-medium tracking-[0.26em] text-[#4A423D] whitespace-nowrap">
              LE SALON BY DORIANA
            </span>
          </a>

          <nav className="hidden items-center gap-6 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-[#6C625B] lg:flex">
            <a href="#act-2" className="hover:text-[#9C6B5E] transition whitespace-nowrap">Réalisations</a>
            <a href="#act-3" className="hover:text-[#9C6B5E] transition whitespace-nowrap">Ybera Paris</a>
            <a href="#act-4" className="hover:text-[#9C6B5E] transition whitespace-nowrap">Nos Marques</a>
            <a href="#v6-galerie" className="hover:text-[#9C6B5E] transition whitespace-nowrap">Le Salon</a>
            <a href="#carte" className="hover:text-[#9C6B5E] transition whitespace-nowrap">La Carte</a>
          </nav>

          <div className="flex shrink-0 items-center gap-2">
            <button
              onClick={onOpenTryOn}
              className="hidden sm:inline-flex items-center gap-1.5 rounded-full border border-[#C99384]/50 bg-white/85 px-4 py-2 font-brand text-[9px] font-medium uppercase tracking-[0.18em] text-[#4A423D] whitespace-nowrap transition hover:border-[#4A423D] cursor-pointer"
            >
              <Wand2 className="h-3 w-3 text-[#C99384]" />
              Miroir Virtuel
            </button>
            <button
              onClick={() => onOpenBooking()}
              className="btn-couture inline-flex items-center gap-1.5 rounded-full bg-[#4A423D] px-4 py-2 font-brand text-[9px] sm:text-[10px] font-medium uppercase tracking-[0.2em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
            >
              <span>Réserver</span>
              <ArrowUpRight className="h-3 w-3 text-[#E7C3B7]" />
            </button>
          </div>
        </div>
      </header>

      {/* ===================================================================== */}
      {/* 5-ACT TINYPOD-STYLE 3D NARRATIVE SCROLL STAGE                         */}
      {/* ===================================================================== */}
      <div ref={storyRef} className="relative bg-blush-marble marble-veins">
        {/* Sticky Fullscreen 3D Canvas — travels & transforms across all 5 Acts! */}
        <div className="pointer-events-none sticky top-14 sm:top-16 z-10 h-[calc(100vh-3.5rem)] sm:h-[calc(100vh-4rem)] w-full overflow-hidden">
          <NarrativeCanvas3D progressRef={progressRef} />

          {/* Right Vertical Chapter Progress Rail (Desktop — tinyPod / Apple style) */}
          <div className="pointer-events-auto hidden xl:flex fixed right-7 top-1/2 z-40 -translate-y-1/2 flex-col gap-3 rounded-full border border-[#C99384]/30 bg-white/70 px-2.5 py-4 backdrop-blur-md shadow-sm">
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
                      ? 'scale-125 bg-[#9C6B5E] ring-4 ring-[#C99384]/25'
                      : 'bg-[#C99384]/40 group-hover:bg-[#9C6B5E]'
                  }`}
                />
              </a>
            ))}
          </div>
        </div>

        {/* Scrolling Narrative Chapters layered gracefully over the sticky 3D stage */}
        <div className="relative z-20 -mt-[calc(100vh-3.5rem)] sm:-mt-[calc(100vh-4rem)]">
          {/* ACTE 01 — OUVERTURE MONUMENTALE */}
          <section
            id="act-1"
            className="mx-auto flex min-h-[92vh] max-w-6xl flex-col items-center justify-between px-4 py-10 text-center sm:px-8 sm:py-14"
          >
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#C99384]/40 bg-white/80 px-4 py-1.5 backdrop-blur-md">
                <Star className="h-3 w-3 fill-[#C99384] text-[#C99384]" />
                <span className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.24em] text-[#5C544E] whitespace-nowrap">
                  Baudour · {SALON_INFO.rating}/5 ({SALON_INFO.reviewCount} Avis)
                </span>
              </div>

              <h1 className="font-serif-editorial text-[clamp(2.15rem,8.4vw,5.4rem)] font-light leading-[1.02] tracking-[-0.015em] text-[#4A423D] whitespace-nowrap">
                Haute <span className="italic text-rosegold-metallic font-normal">Coiffure</span>
              </h1>
              <p className="font-script text-[clamp(1.85rem,6.5vw,3.1rem)] text-[#9C6B5E] whitespace-nowrap">
                Le Salon by Doriana
              </p>
            </div>

            {/* Bottom glass cue leaving center completely open for the floating 3D sculpture! */}
            <div className="w-full max-w-xl space-y-4">
              <p className="mx-auto max-w-md rounded-2xl border border-white/85 bg-white/72 px-5 py-3 text-xs sm:text-sm text-[#5C544E] backdrop-blur-md shadow-sm">
                Faites défiler pour découvrir notre univers <strong>3D Narrative</strong>, nos vraies réalisations et les marques professionnelles <strong>Color Plus</strong>.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-2.5">
                <button
                  onClick={() => onOpenBooking()}
                  className="btn-couture inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full bg-[#4A423D] px-7 py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
                >
                  <Calendar className="h-3.5 w-3.5 text-[#E7C3B7]" />
                  Prendre Rendez-vous
                </button>
                <button
                  onClick={onOpenTryOn}
                  className="inline-flex w-full sm:w-auto items-center justify-center gap-2 rounded-full border border-[#C99384]/55 bg-white/85 px-6 py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.2em] text-[#4A423D] backdrop-blur-md whitespace-nowrap cursor-pointer"
                >
                  <Wand2 className="h-3.5 w-3.5 text-[#C99384]" />
                  Miroir Virtuel 4K
                </button>
              </div>
              <div className="flex items-center justify-center gap-1.5 pt-1 font-brand text-[9px] uppercase tracking-[0.26em] text-[#8E675C]">
                <span>Défiler</span>
                <ChevronDown className="h-3.5 w-3.5 animate-bounce" />
              </div>
            </div>
          </section>

          {/* ACTE 02 — COULEUR & LUMIÈRE (3D object slides right + cap explodes!) */}
          <section
            id="act-2"
            className="mx-auto flex min-h-[95vh] max-w-7xl items-center px-4 py-16 sm:px-8"
          >
            <div className="grid w-full items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-6 scrub-rise">
                <div className="glass-pearl rounded-[28px] p-6 sm:p-9 space-y-5">
                  <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.3em] text-[#9C6B5E] whitespace-nowrap">
                    Acte 02 · L’Art de la Couleur
                  </p>
                  <h2 className="font-serif-editorial text-[clamp(1.8rem,6.5vw,3.4rem)] font-light leading-tight text-[#4A423D] whitespace-nowrap">
                    Ombré &amp; <span className="italic text-[#9C6B5E]">Balayage</span>
                  </h2>
                  <p className="text-xs sm:text-base leading-relaxed text-[#5C544E]">
                    Chaque nuance est formulée sur-mesure en salon : <strong>Ombré wavy caramel</strong>, <strong>Blond polaire perlé</strong> ou <strong>Cuivré miroir</strong>, pour un fondu lumineux sans démarcation.
                  </p>

                  {/* 3 Real Portfolio Mini-Frames directly from Doriana's salon */}
                  <div className="grid grid-cols-3 gap-2.5 pt-1">
                    {[
                      { src: 'images/real/real-5.jpg', label: 'Ombré Wavy' },
                      { src: 'images/real/real-6.jpg', label: 'Blond Polaire' },
                      { src: 'images/real/real-4.jpg', label: 'Cuivré Miroir' },
                    ].map((ph) => (
                      <div key={ph.label} className="overflow-hidden rounded-2xl border border-white bg-white p-1 shadow-sm">
                        <img src={ph.src} alt={ph.label} className="aspect-[3/4] w-full rounded-xl object-cover" />
                        <p className="mt-1.5 text-center font-brand text-[8px] uppercase tracking-[0.14em] text-[#6C625B] truncate">
                          {ph.label}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="flex items-center justify-between border-t border-[#C99384]/25 pt-4">
                    <div>
                      <span className="block font-brand text-[9px] uppercase tracking-[0.2em] text-[#8E837C]">
                        Balayage &amp; Ombré
                      </span>
                      <span className="font-serif-editorial text-2xl font-medium text-[#4A423D]">
                        Dès 88 € — 135 €
                      </span>
                    </div>
                    <button
                      onClick={() => onOpenBooking('Ombré Couture / Balayage')}
                      className="btn-couture rounded-full bg-[#4A423D] px-5 py-2.5 font-brand text-[9px] uppercase tracking-[0.2em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
                    >
                      Réserver →
                    </button>
                  </div>
                </div>
              </div>
              <div className="hidden lg:block lg:col-span-6" />
            </div>
          </section>

          {/* ACTE 03 — LISSAGE YBERA PARIS (3D camera macro close-up & spinning halos!) */}
          <section
            id="act-3"
            className="mx-auto flex min-h-[95vh] max-w-7xl items-center justify-center px-4 py-16 sm:px-8"
          >
            <div className="grid w-full items-center gap-8 lg:grid-cols-12">
              <div className="min-w-0 lg:col-span-5 scrub-rise">
                <div className="glass-pearl rounded-[28px] p-6 sm:p-8 space-y-4">
                  <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E] whitespace-nowrap">
                    <Sparkles className="h-3.5 w-3.5" />
                    Acte 03 · Brillance Miroir
                  </p>
                  <h2 className="font-serif-editorial text-[clamp(1.85rem,6.5vw,3.3rem)] font-light text-[#4A423D] whitespace-nowrap">
                    Lissage <span className="italic text-[#9C6B5E]">Ybera Paris</span>
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#5C544E]">
                    Notre protocole haute couture : zéro frisottis, réparation profonde de la fibre et brillance liquide miroir pendant plusieurs mois.
                  </p>
                  <div className="flex items-center justify-between border-t border-[#C99384]/25 pt-4">
                    <span className="font-serif-editorial text-3xl font-medium text-[#4A423D]">Dès 270 €</span>
                    <button
                      onClick={() => onOpenBooking('Lissage Ybera Paris + Brushing')}
                      className="btn-couture rounded-full bg-[#4A423D] px-5 py-2.5 font-brand text-[9px] uppercase tracking-[0.2em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
                    >
                      Réserver →
                    </button>
                  </div>
                </div>
              </div>

              <div className="hidden lg:block lg:col-span-2" />

              {/* Real Ybera Result Photo from Doriana's Salon */}
              <div className="min-w-0 lg:col-span-5 scrub-rise">
                <Tilt3DCard maxTilt={6} className="rounded-[28px] border-2 border-white bg-white p-2.5 shadow-xl">
                  <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[22px]">
                    <img
                      src="images/real/real-8.jpg"
                      alt="Vrai résultat Lissage Miroir — Le Salon by Doriana"
                      className="h-full w-full object-cover"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#362C28]/75 via-transparent to-transparent p-4 text-white">
                      <p className="font-brand text-[9px] uppercase tracking-[0.24em] text-[#F2D5CA] whitespace-nowrap">
                        Vrai Résultat en Salon
                      </p>
                      <p className="font-serif-editorial text-xl">Effet Miroir Liquide · Ybera</p>
                    </div>
                  </div>
                </Tilt3DCard>
              </div>
            </div>
          </section>

          {/* ACTE 04 — NOS MARQUES PARTENAIRES COLORPLUS.BE (3D slides left + snaps cap!) */}
          <section
            id="act-4"
            className="mx-auto flex min-h-[95vh] max-w-7xl items-center px-4 py-16 sm:px-8"
          >
            <div className="grid w-full items-center gap-8 lg:grid-cols-12">
              <div className="hidden lg:block lg:col-span-5" />
              <div className="min-w-0 lg:col-span-7 scrub-rise">
                <div className="glass-pearl rounded-[28px] p-6 sm:p-9 space-y-6">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="inline-flex items-center gap-1.5 font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E] whitespace-nowrap">
                      <Award className="h-3.5 w-3.5" />
                      Acte 04 · Partenaire Color Plus Belgique
                    </p>
                    <a
                      href={SALON_INFO.supplierUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="font-brand text-[9px] uppercase tracking-[0.2em] text-[#7D726B] underline underline-offset-4 hover:text-[#4A423D] whitespace-nowrap"
                    >
                      colorplus.be ↗
                    </a>
                  </div>

                  <h2 className="font-serif-editorial text-[clamp(1.8rem,6.5vw,3.3rem)] font-light text-[#4A423D] whitespace-nowrap">
                    Nos Marques <span className="italic text-[#9C6B5E]">Pro</span>
                  </h2>

                  <p className="text-xs sm:text-base leading-relaxed text-[#5C544E]">
                    Pour sublimer et protéger vos cheveux, nous travaillons avec les grandes maisons professionnelles sélectionnées chez notre fournisseur belge <strong>Color Plus</strong> ainsi que <strong>Ybera Paris</strong>.
                  </p>

                  {/* Authentic Supplier Brands Grid */}
                  <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3">
                    {SUPPLIER_BRANDS.map((brand) => (
                      <div
                        key={brand.name}
                        className="rounded-2xl border border-[#C99384]/25 bg-white/90 px-3.5 py-3 transition hover:border-[#9C6B5E] hover:bg-white"
                      >
                        <p className="font-brand text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.14em] text-[#4A423D] truncate">
                          {brand.name}
                        </p>
                        <p className="mt-0.5 text-[10px] text-[#8E837C] truncate">{brand.specialty}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* ACTE 05 — LE VRAI SALON À BAUDOUR */}
          <section
            id="act-5"
            className="mx-auto flex min-h-[82vh] max-w-6xl items-center justify-center px-4 py-16 sm:px-8"
          >
            <div className="scrub-rise w-full rounded-[30px] border-2 border-white/90 bg-white/85 p-4 sm:p-7 backdrop-blur-xl shadow-2xl">
              <div className="grid items-center gap-6 lg:grid-cols-12">
                <div className="min-w-0 lg:col-span-7 overflow-hidden rounded-[22px]">
                  <img
                    src="images/real/real-cover.jpg"
                    alt="Intérieur réel de Le Salon by Doriana à Baudour"
                    className="aspect-[16/10] w-full object-cover"
                  />
                </div>
                <div className="min-w-0 lg:col-span-5 space-y-4 px-2">
                  <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E] whitespace-nowrap">
                    Acte 05 · Votre Écrin Réel
                  </p>
                  <h2 className="font-serif-editorial text-[clamp(1.75rem,6vw,2.9rem)] font-light text-[#4A423D] whitespace-nowrap">
                    Le Salon à <span className="italic text-[#9C6B5E]">Baudour</span>
                  </h2>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#5C544E]">
                    Nos murs rose poudré, nos grands miroirs en arche et notre accueil chaleureux vous attendent au <strong>60 Rue Chêne Hayette</strong> avec parking privé gratuit juste devant la porte.
                  </p>
                  <button
                    onClick={() => onOpenBooking()}
                    className="btn-couture inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#4A423D] py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
                  >
                    Prendre Rendez-vous · Salonkee
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#E7C3B7]" />
                  </button>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>

      {/* ===================================================================== */}
      {/* SCROLL-LINKED DUAL BRAND RIBBON (COLOR PLUS + YBERA)                  */}
      {/* ===================================================================== */}
      <section className="overflow-hidden border-y border-[#C99384]/25 bg-white py-6 space-y-3">
        <div className="brand-drift-left flex items-center gap-8 whitespace-nowrap">
          {[...SUPPLIER_BRANDS, ...SUPPLIER_BRANDS].map((b, i) => (
            <span key={i} className="inline-flex items-center gap-8">
              <span className="font-serif-editorial text-2xl sm:text-3xl font-light tracking-[0.06em] text-[#4A423D]">
                {b.name}
              </span>
              <span className="h-1.5 w-1.5 rotate-45 bg-[#C99384]" />
            </span>
          ))}
        </div>
        <div className="brand-drift-right flex items-center gap-8 whitespace-nowrap">
          {[...SUPPLIER_BRANDS.slice().reverse(), ...SUPPLIER_BRANDS.slice().reverse()].map((b, i) => (
            <span key={i} className="inline-flex items-center gap-8">
              <span className="font-brand text-[10px] sm:text-xs font-medium uppercase tracking-[0.28em] text-[#9C6B5E]">
                {b.specialty}
              </span>
              <span className="h-1 w-1 rounded-full bg-[#C99384]/60" />
            </span>
          ))}
        </div>
      </section>

      {/* ===================================================================== */}
      {/* VRAIE GALERIE DU SALON & INSTAGRAM @LESALONBYDORIANA                  */}
      {/* ===================================================================== */}
      <section id="v6-galerie" className="py-16 sm:py-28 bg-[#FAF7F5]">
        <div className="mx-auto max-w-7xl px-4 sm:px-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E] whitespace-nowrap">
                Photos Authentiques du Salon
              </p>
              <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.8rem,6.5vw,3.5rem)] font-light text-[#4A423D] whitespace-nowrap">
                Nos <span className="italic text-[#9C6B5E]">Réalisations</span>
              </h2>
            </div>

            <a
              href={SALON_INFO.instagramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-[#C99384]/50 bg-white px-5 py-2.5 font-brand text-[10px] font-medium uppercase tracking-[0.18em] text-[#4A423D] whitespace-nowrap transition hover:border-[#4A423D] hover:bg-[#4A423D] hover:text-white"
            >
              <Instagram className="h-3.5 w-3.5 text-[#C99384]" />
              {SALON_INFO.instagramHandle}
              <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>

          {/* Swipeable on mobile, parallax editorial grid on desktop */}
          <div className="no-scrollbar mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 sm:grid sm:grid-cols-2 sm:gap-6 sm:overflow-visible lg:grid-cols-4">
            {REAL_SALON_GALLERY.map((photo, idx) => (
              <article
                key={photo.id}
                onClick={() => onOpenBooking(photo.title)}
                className={`group w-[76vw] max-w-[300px] shrink-0 snap-start overflow-hidden rounded-[24px] border border-[#C99384]/25 bg-white p-2 shadow-sm transition hover:border-[#C99384]/65 hover:shadow-xl sm:w-auto sm:max-w-none cursor-pointer ${
                  idx % 2 === 1 ? 'lg:scrub-float-up lg:mt-6' : ''
                }`}
              >
                <div className="relative aspect-[4/4.6] w-full overflow-hidden rounded-[18px] bg-[#F4E3E6]">
                  <img
                    src={photo.image}
                    alt={photo.title}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <div className="px-2 pb-2 pt-3">
                  <p className="font-brand text-[8px] uppercase tracking-[0.22em] text-[#9C6B5E] whitespace-nowrap">
                    {photo.category}
                  </p>
                  <h3 className="mt-1 font-serif-editorial text-xl font-medium text-[#4A423D] truncate">
                    {photo.title}
                  </h3>
                  <div className="mt-2 flex items-center justify-between border-t border-[#C99384]/15 pt-2 text-xs">
                    <span className="text-[#6C625B] whitespace-nowrap">{photo.priceHint}</span>
                    <span className="font-brand text-[9px] uppercase tracking-[0.16em] text-[#9C6B5E] whitespace-nowrap">
                      Réserver →
                    </span>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ===================================================================== */}
      {/* LA CARTE DES PRESTATIONS (REAL SALONKEE PRICES)                       */}
      {/* ===================================================================== */}
      <ServicesMenu onSelectService={(name) => onOpenBooking(name)} />

      {/* ===================================================================== */}
      {/* AVIS VÉRIFIÉS 4,9★ + BON CADEAU 3D + ACCÈS                            */}
      {/* ===================================================================== */}
      <section className="border-t border-[#C99384]/20 bg-[#F7ECEE]/60 py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4 sm:px-8">
          <div className="text-center mb-10">
            <p className="font-brand text-[9px] sm:text-[10px] font-semibold uppercase tracking-[0.28em] text-[#9C6B5E] whitespace-nowrap">
              {SALON_INFO.fiveStarCount} Avis 5★ sur {SALON_INFO.reviewCount} · Salonkee
            </p>
            <h2 className="mt-1.5 font-serif-editorial text-[clamp(1.8rem,6.5vw,3.3rem)] font-light text-[#4A423D] whitespace-nowrap">
              Avis <span className="italic text-[#9C6B5E]">Vérifiés</span>
            </h2>
          </div>

          <div className="no-scrollbar flex snap-x snap-mandatory gap-4 overflow-x-auto pb-2 md:grid md:grid-cols-2 md:overflow-visible">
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
                    <span className="inline-flex items-center gap-1 text-[10px] text-[#8E837C]">
                      <ShieldCheck className="h-3 w-3 text-[#C99384]" />
                      Vérifié
                    </span>
                  </div>
                  <p className="mt-3.5 text-xs sm:text-sm leading-relaxed text-[#5C544E]">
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

          {/* Gift Card 3D + Practical Info */}
          <div className="mt-14 grid items-center gap-8 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-6">
              <GiftCard3D />
            </div>

            <div className="min-w-0 lg:col-span-6 rounded-[26px] border border-[#C99384]/30 bg-white p-6 sm:p-8 space-y-4">
              <h3 className="font-serif-editorial text-3xl font-light text-[#4A423D] whitespace-nowrap">
                Nous <span className="italic text-[#9C6B5E]">Trouver</span>
              </h3>
              <div className="space-y-3 text-xs sm:text-sm text-[#5C544E]">
                <p className="flex items-center gap-3">
                  <MapPin className="h-4 w-4 shrink-0 text-[#C99384]" />
                  {SALON_INFO.addressLine1}, {SALON_INFO.addressLine2}
                </p>
                <p className="flex items-center gap-3">
                  <Phone className="h-4 w-4 shrink-0 text-[#C99384]" />
                  <a href={`tel:${SALON_INFO.phoneRaw}`} className="font-medium text-[#4A423D]">
                    {SALON_INFO.phoneDisplay}
                  </a>
                </p>
                <p className="flex items-center gap-3">
                  <Clock className="h-4 w-4 shrink-0 text-[#C99384]" />
                  Jeu–Ven 09:00–18:00 · Samedi 09:00–17:00
                </p>
                <p className="flex items-center gap-3 text-xs text-[#7D726B]">
                  <Car className="h-4 w-4 shrink-0 text-[#C99384]" />
                  Parking privé gratuit devant le salon
                </p>
                <p className="flex items-center gap-3 text-xs text-[#7D726B]">
                  <Banknote className="h-4 w-4 shrink-0 text-[#C99384]" />
                  Règlement espèces · Préavis 48h · TVA {SALON_INFO.vat}
                </p>
              </div>
              <button
                onClick={() => onOpenBooking()}
                className="btn-couture mt-2 w-full rounded-full bg-[#4A423D] py-3.5 font-brand text-[10px] font-medium uppercase tracking-[0.22em] text-[#FAF7F5] whitespace-nowrap cursor-pointer"
              >
                Prendre Rendez-vous sur Salonkee
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
